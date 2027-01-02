'use strict';
// valuation_v2.js - PROTOTIPO EM PARALELO (02/01/2027, card 03). NAO grava em premissas.json, valuation.ps1, motor_aporte.js nem carteira_dados.json.
// Le os arquivos do repositorio e grava so saida/valuation_v2_acoes_p<premio>_j<janela>.json e saida/memoria_calculo_v2.json.
// Uso: node valuation_v2.js [premio=0.04] [janela=10]      (o calculo em si esta em valuation_v2_motor.js)
const fs = require('fs'), path = require('path');
const M = require('./valuation_v2_motor.js');
const R = __dirname;
const J = f => JSON.parse(fs.readFileSync(path.join(R, f), 'utf8'));
const V = x => (x && typeof x === 'object' && 'v' in x) ? x.v : x;

// ---------- FOLHA MACRO UNICA (igual a do card 04, 31_fiis_v2.md) ----------
const MACRO = {
  ntnbReal: 0.072,   // NTN-B longa real, Tesouro Transparente base 28/12/2026 (conferido em 30/12: IPCA+ 2045 = 7,22%). E REAL
  ipcaLongo: 0.04,   // Focus 18/12/2026, IPCA 2029 (conferido em 24/12: 4,00%)
  selic: 0.1375, irRendaFixa: 0.15, prefixado2035: 0.139
};
MACRO.rfNominal = (1 + MACRO.ntnbReal) * (1 + MACRO.ipcaLongo) - 1;   // real -> nominal: Ke e g do valuation sao NOMINAIS
// argumentos de linha de comando so valem quando este arquivo roda sozinho (como modulo, process.argv pertence a quem chamou: era o caminho do carteira_dados.json e virava NaN)
const CLI = require.main === module;
const PREMIO = CLI && process.argv[2] !== undefined && isFinite(+process.argv[2]) ? +process.argv[2] : 0.04, JANELA = CLI && process.argv[3] !== undefined && isFinite(+process.argv[3]) ? +process.argv[3] : 10;
const KE_MIN = 0.135, KE_MAX = 0.18;
const TIPO = { KLBN4: 'commodity', VALE3: 'commodity', PETR4: 'commodity', BBAS3: 'banco', BBDC3: 'banco', ITSA4: 'holding', PSSA3: 'seguradora', BBSE3: 'seguradora', CMIG4: 'eletrica', EGIE3: 'eletrica', ALUP4: 'eletrica', SAPR4: 'saneamento', WEGE3: 'industria', ABEV3: 'consumo', FLRY3: 'saude' };
const PERFIL = { KLBN4: 'ciclica', VALE3: 'ciclica', PETR4: 'ciclica', BBAS3: 'ciclica', CMIG4: 'pagadora', ABEV3: 'pagadora', BBDC3: 'pagadora', EGIE3: 'pagadora', FLRY3: 'pagadora', PSSA3: 'pagadora', BBSE3: 'pagadora', SAPR4: 'pagadora', WEGE3: 'crescimento', ITSA4: 'crescimento', ALUP4: 'crescimento' };
const ADJ_SETOR = { commodity: 0.005, banco: 0.003, holding: 0.003, seguradora: 0, eletrica: -0.003, saneamento: -0.003, consumo: -0.003, industria: 0, saude: 0 };
const FINANCEIRO = new Set(['banco', 'seguradora', 'holding']);
const SPREAD_MOAT = { Forte: 0.10, Medio: 0.05, Fraco: 0.02 };
const SEM_BAZIN_NO_TETO = new Set(['BBAS3']);        // payout de 25% e retencao de capital, nao sinal de preco
const DPA_EM_REVISAO = new Set(['SAPR4']);
const ALERTA_CONTABIL = { BBAS3: { pontos: 20, motivo: '93% do lucro liquido 9M26 e credito de imposto (CVM conta 3.05 x 3.07; achado do 02)' } };
const P = J('premissas.json'), C = J('carteira_dados.json');
const PROJ = (() => { try { return J('projecoes_v2.json'); } catch (e) { return {}; } })();

const pct = (a, q) => { const s = [...a].sort((x, y) => x - y), i = (s.length - 1) * q, l = Math.floor(i), h = Math.ceil(i); return s[l] + (s[h] - s[l]) * (i - l); };
function margemAtual(a) { if (a.notaBuffett == null) return 0.20; if (a.perfil === 'ciclica') return 0.25; if (a.notaBuffett >= 8.5 && a.moatClasse === 'Forte') return 0.10; if (a.notaBuffett >= 7 && a.moatClasse !== 'Fraco') return 0.15; return 0.20; }
function dcfAtual(a) { // valuation.ps1 DcfAcao, so para reproduzir o "atual"
  const roe = a.lpa / a.vpa; let l = a.lpa, pv = 0;
  for (let t = 1; t <= 10; t++) { const gt = t <= 5 ? a.gIni : a.gIni + (a.g - a.gIni) * (t - 5) / 5; l *= 1 + gt; pv += Math.max(0, l * (1 - gt / roe)) / Math.pow(1 + a.ke, t); }
  const f = l * (1 + a.g) * (1 - a.g / roe); return pv + f / (a.ke - a.g) / Math.pow(1 + a.ke, 10);
}
function nota17(a, preco, maxC) { const bits = a.cerrado.split('').map(c => c === '1'); bits[0] = a.roe5a > 0.15; bits.push(preco / a.lpa < 15 && preco / a.vpa < 2); bits.push(preco <= maxC); return Math.round(bits.filter(Boolean).length / 17 * 100) / 10; }
function irrImplicito(fn, g, preco) { let lo = g + 0.005, hi = 0.6; if (fn(lo) < preco) return null; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (fn(m) > preco) lo = m; else hi = m; } return (lo + hi) / 2; }
const escalaOverride = (ov, f) => ov && ov.anos ? { ...ov, anos: ov.anos.map(x => ({ ...x, roe: x.roe != null ? x.roe * f : x.roe })) } : ov;

function calcular(a, cur, opc = {}) {
  const t = a.ticker, F = J('fundamentos/' + t + '.json'), preco = a.preco, tipo = TIPO[t], perfil = PERFIL[t], moat = a.moatClasse || 'Medio', par = M.PARAMETROS;
  const anos = F.anos.filter(y => V(y.roe) != null && y.ano >= 2025 - JANELA + 1).map(y => ({ ano: y.ano, roe: V(y.roe), payout: V(y.payout) }));
  const roes = anos.map(y => y.roe), pays = anos.map(y => y.payout).filter(x => x != null && x > 0 && x <= 1.2);
  const roeNorm = roes.length ? pct(roes, 0.5) : null, roeP25 = roes.length ? pct(roes, 0.25) : null, roeP75 = roes.length ? pct(roes, 0.75) : null;
  const payCVM = pays.length >= 5, payNorm = payCVM ? pct(pays, 0.5) : (a.dpa > 0 ? a.dpa / a.lpa : null);
  const roe12 = a.lpa / a.vpa, usaNorm = perfil === 'ciclica' && t !== 'BBAS3';
  const projecoes = opc.proj !== undefined ? opc.proj : PROJ;
  const ov = projecoes[t] && projecoes[t].anos ? projecoes[t] : null;
  const dle = FINANCEIRO.has(tipo) ? null : V(F.ttm.divLiqEbitda);
  const adjAlav = dle == null ? 0 : dle > 3 ? 0.005 : dle > 2 ? 0.0025 : dle < 0 ? -0.002 : 0;
  const ke = Math.min(KE_MAX, Math.max(KE_MIN, MACRO.rfNominal + (opc.premio != null ? opc.premio : PREMIO) + ADJ_SETOR[tipo] + adjAlav));
  const cap = FINANCEIRO.has(tipo) ? 9 : par.roeTetoNaoFinanceira, sp = SPREAD_MOAT[moat] || 0.05;
  const roeBase = usaNorm ? roeNorm : roe12;
  const roeS = ov ? ov.anos[0].roe : Math.max(par.roePiso, Math.min(roeBase, a.roe5a, cap));
  const roeSfinal = ov ? ov.anos[ov.anos.length - 1].roe : roeS;
  const roeT = Math.min(roeSfinal, ke + sp);
  const gi = Math.min(a.gIni, roeSfinal - par.folgaGxRoe), g = Math.min(a.g, par.gMax, roeT - par.folgaGxRoe);
  const vpaUso = t === 'BBAS3' ? V(F.ttm.vpa) : a.vpa;   // BBAS3: VPA da CVM (PL 186,15 bi / 5,709 bi acoes = 32,61), nao o 31,63 do cadastro (achado do 02)
  const mk = (over = {}) => ({ vpa: vpaUso, roeY: roeS, roeT, ke, gi, g, override: ov, ipcaLongo: MACRO.ipcaLongo, ...over });
  const base = M.livro(mk());
  // ---- cenarios: pessimista = o menor entre os candidatos e o base; otimista = o maior (a faixa sai SEMPRE em ordem) ----
  // quando o ROE terminal e menor que o Ke, crescer DESTROI valor: g menor ajudaria. O cenario adverso nao mexe no g nesse caso.
  const cresceAjuda = roeT >= ke;
  const pessP = { ke: ke + par.pessKeMais, g: cresceAjuda ? Math.max(0, g - par.pessGMenos) : g, gi: cresceAjuda ? gi * par.pessGiFator : gi };
  const cand = { pess: [], otim: [] };
  const roePess = r => Math.max(par.roePiso, r * par.pessLucro);
  cand.pess.push(M.livro(mk({ ...pessP, roeY: ov ? roeS * par.pessLucro : roePess(roeS), roeT: Math.min(roePess(roeSfinal), pessP.ke + sp / 2), override: escalaOverride(ov, par.pessLucro) })).valor);
  let semNormalizar = null;
  if (usaNorm) {
    const rAtual = Math.max(par.roePiso, Math.min(roe12, a.roe5a, cap));
    semNormalizar = M.livro(mk({ roeY: rAtual, roeT: Math.min(rAtual, ke + sp) })).valor;   // informacao: o lucro de hoje, sem ciclo
    const r25 = Math.max(par.roePiso, Math.min(roeP25, cap));
    cand.pess.push(M.livro(mk({ ...pessP, roeY: r25, roeT: Math.min(r25, pessP.ke + sp / 2) })).valor);
    const r75 = Math.min(roeP75, roeS * par.otimTetoCiclica);
    cand.otim.push(M.livro(mk({ roeY: r75, roeT: Math.min(r75, ke + sp) })).valor);
  }
  const roeO = Math.min((ov ? roeSfinal : roeS) * par.otimLucro, cap);
  cand.otim.push(M.livro(mk({ ke: ke - par.otimKeMenos, g: cresceAjuda ? Math.min(par.gMax, g + par.otimGMais) : g, gi: cresceAjuda ? Math.min(gi * par.otimGiFator, roeO - 0.01) : gi, roeY: ov ? roeS : roeO, roeT: Math.min(roeO, ke + sp), override: escalaOverride(ov, par.otimLucro) })).valor);
  const vB = base.valor, vP = Math.min(vB, ...cand.pess), vO = Math.max(vB, ...cand.otim);
  const disp = vB > 0 ? (vO - vP) / vB : 9;
  const addon = disp > par.dispAddon10 ? 0.10 : disp > par.dispAddon5 ? 0.05 : 0;
  const m0 = perfil === 'ciclica' ? Math.max(margemAtual(a), 0.25) : margemAtual(a), m = Math.min(par.margemMax, m0 + addon);   // ciclica no v2 = margem de ciclica (06), inclusive BBAS3
  const yB = perfil === 'ciclica' ? 0.08 : 0.06;
  const dpaBase = usaNorm ? (payNorm != null ? payNorm * roeS * vpaUso : null) : a.dpa;
  const bazin = (dpaBase != null && !DPA_EM_REVISAO.has(t)) ? dpaBase / yB : null;
  const maxC = Math.round(vB * 100) / 100 * (1 - m);
  const teto = (perfil === 'crescimento' || SEM_BAZIN_NO_TETO.has(t) || bazin == null) ? maxC : Math.min(bazin, maxC);
  const irr = irrImplicito(k => M.livro(mk({ ke: k })).valor, g, preco);
  const hurdle = ((1 + MACRO.ntnbReal) * (1 + MACRO.ipcaLongo) - 1) * (1 - MACRO.irRendaFixa);
  // ---- confianca do dado (regra declarada, nao estatistica) ----
  let conf = 100; const motivosConf = []; const fontes = String(a.fontes || '') + ' ' + String(a.alertaDados || '');
  if (a.naoConfirmado) { conf -= 20; motivosConf.push('cadastro naoConfirmado'); } if (a.alertaDados) { conf -= 15; motivosConf.push('alertaDados'); }
  const nnc = (fontes.match(/N[AÃ]O CONFIRMADO/gi) || []).length; if (nnc) { conf -= Math.min(25, 5 * nnc); motivosConf.push(nnc + 'x NAO CONFIRMADO'); }
  if (disp > par.dispAddon10) { conf -= 20; motivosConf.push('faixa muito larga'); } else if (disp > par.dispAddon5) { conf -= 10; motivosConf.push('faixa larga'); }
  if (perfil === 'ciclica') { conf -= 10; motivosConf.push('depende de normalizacao de ciclo'); }
  if (DPA_EM_REVISAO.has(t)) { conf -= 25; motivosConf.push('DPA 12m em revisao'); }
  if (tipo === 'eletrica' || tipo === 'saneamento') { conf -= 10; motivosConf.push('sem concessao/RAP/capex'); }
  if (ALERTA_CONTABIL[t]) { conf -= ALERTA_CONTABIL[t].pontos; motivosConf.push(ALERTA_CONTABIL[t].motivo); }
  if (t === 'ITSA4') { conf -= 15; motivosConf.push('sem soma das partes'); }
  conf = Math.max(0, conf);
  const notaV2 = nota17(a, preco, maxC), mot = [];
  if (notaV2 < 7) mot.push('nota<7'); if (perfil !== 'crescimento' && !SEM_BAZIN_NO_TETO.has(t) && bazin != null && preco > bazin) mot.push('>Bazin'); if (preco > maxC) mot.push('>DCF-margem'); if (a.status && a.status !== 'Saudável') mot.push('status');
  const tetoOk = isFinite(teto) && teto > 0;
  // COMPRAR so com teto numerico e cotacao <= teto; sem teto numerico = SEM TETO (nunca COMPRAR)
  const verV2 = !tetoOk ? 'SEM TETO' : DPA_EM_REVISAO.has(t) ? 'EM REVISAO (dado)' : (mot.length || preco > teto) ? (notaV2 >= 7 ? 'MANTER' : 'MANTER-OBS') : 'COMPRAR';
  const gSust = M.gSustentavel(roeS, payNorm);
  return { t, tipo, perfil, moat, preco, ke_atual: a.ke, ke_v2: ke, adj: { rfNominal: MACRO.rfNominal, premio: opc.premio != null ? opc.premio : PREMIO, setor: ADJ_SETOR[tipo], alav: adjAlav, divLiqEbitda: dle },
    roe12, roeNorm, roeP25, roeP75, payNorm, roeS, roeSfinal, roeT, gi, g, gSustentavel: gSust, gSustAlerta: gSust != null && g > gSust + 0.005, projecaoIndividual: !!ov,
    dcfAtual: dcfAtual(a), vPess: vP, vBase: vB, vOtim: vO, semNormalizar, disp, margemAtual: m0, addon, margemV2: m, bazinAtual: cur.bazin, bazinV2: bazin,
    tetoAtual: cur.teto, tetoV2: teto, precoSobreTetoAtual: cur.teto > 0 ? preco / cur.teto : null, precoSobreTetoV2: preco / teto, verAtual: cur.val.veredito, verV2, notaV2, motivos: mot,
    irr, excessoSobreKe: irr == null ? null : irr - ke, hurdleNtnbLiq: hurdle, conf, motivosConf, pesoVt: base.pesoVt, auditoria: base.auditoria, vpa: vpaUso,
    memoria: { linhas: base.linhas, terminal: base.terminal, vt: base.vt, pvVt: base.pvVt, pvFluxos: base.pvFluxos, justo: vB, margem: m, tetoDcf: maxC, riValor: base.riValor } };
}

const out = P.acoes.map(a => calcular(a, C.ativos.find(x => x.ticker === a.ticker)));
if (require.main === module) {
  fs.mkdirSync(path.join(R, 'saida'), { recursive: true });
  fs.writeFileSync(path.join(R, 'saida', 'valuation_v2_acoes_p' + PREMIO + '_j' + JANELA + '.json'), JSON.stringify({ geradoEm: new Date().toISOString(), macro: MACRO, taxas: 'Ke e g NOMINAIS (g inclui inflacao); NTN-B real convertida por (1+real)x(1+IPCA)-1', premio: PREMIO, janela: JANELA, parametros: M.PARAMETROS, acoes: out.map(o => ({ ...o, memoria: undefined })) }, null, 1));
  if (PREMIO === 0.04 && JANELA === 10) fs.writeFileSync(path.join(R, 'saida', 'memoria_calculo_v2.json'), JSON.stringify(out.map(o => ({ t: o.t, ke: o.ke_v2, vpa: o.vpa, ...o.memoria, margemAtual: o.margemAtual, auditoria: o.auditoria })), null, 1));
  const f = (x, d = 2) => x == null ? '-' : (+x).toFixed(d);
  for (const o of out) console.log([o.t, o.perfil, 'ke ' + f(o.ke_v2 * 100, 1), 'roeS/T ' + f(o.roeS * 100, 1) + '/' + f(o.roeT * 100, 1), 'DCFatual ' + f(o.dcfAtual), 'v2 [' + f(o.vPess) + ' ' + f(o.vBase) + ' ' + f(o.vOtim) + ']', 'marg ' + f(o.margemV2, 2), 'teto ' + f(o.tetoAtual) + '>' + f(o.tetoV2), 'P/teto ' + f(o.precoSobreTetoV2), o.verAtual + '>' + o.verV2, 'conf ' + o.conf, 'VT ' + f(o.pesoVt * 100, 0) + '%', o.auditoria.length ? 'AUD:' + o.auditoria.length : ''].join(' | '));
}
module.exports = { out, MACRO, calcular, irrImplicito, dcfAtual };
