'use strict';
(() => {
const KEY = 'hpp_state_v1';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d = 2) => Number(v).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const brl = v => 'R$ ' + nf(v);
const pc = v => nf(v, 1) + '%';
const fin = (v, d = 4) => (v == null || !Number.isFinite(v)) ? '' : Number(v).toLocaleString('pt-BR', { maximumFractionDigits: d, useGrouping: false });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const iso = d => { if (!d) return null; const m = String(d).match(/^\d{4}-\d{2}-\d{2}/); if (m) return m[0]; const x = new Date(d); return isNaN(x) ? null : x.toISOString().slice(0, 10); };
const addMonths = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setMonth(d.getMonth() + n); return d.toISOString().slice(0, 10); };
const dBR = s => s && s !== '—' ? s.split('-').reverse().join('/') : '—';
const daysTo = s => Math.round((new Date(s + 'T12:00:00') - new Date(today() + 'T12:00:00')) / 864e5);
const isAcao = a => a.classe === 'acoes', isFII = a => a.classe === 'fiis';
// página completa: ações, FIIs, ETFs fora do radar e Bitcoin (pedido do dono, 26/12/2026)
const temPagina = a => isAcao(a) || isFII(a) || (a.classe === 'etfs' && !a.radar) || a.classe === 'cripto';
// ── CAMPOS CANÔNICOS ────────────────────────────────────────────────────────────────────────
// REGRA DA CASA: todo número de valuation (P/L, P/VP, DCF, preço máx., Bazin, Graham, DY, ROE, cobertura...) é calculado
// UMA ÚNICA VEZ pelo valuation.ps1 e lido daqui de carteira_dados.json (a.val). O frontend NUNCA recalcula nem sobrescreve
// esses campos (nem com cotações da Brapi). Ativo sem a.val (ex.: lista-alvo manual) mostra "—".
const KV = a => (a.val && typeof a.val === 'object') ? a.val : {};
const KP = a => KV(a).premissas || {};
const pvEf = a => KV(a).pvp ?? null;
const perfilOf = a => a.perfil || (a.setor === 'Commodity' ? 'ciclica' : 'perene');
const yAlvo = a => KP(a).yBazin ?? (perfilOf(a) === 'ciclica' ? S.settings.bazinCic : S.settings.bazinPer);
const bazinOf = a => isAcao(a) ? (KV(a).bazin ?? null) : null;
// Motor novo (dono, 02/01/2027): teto das acoes = a.val.v2 (valuation_v2_aplicar.js, gravado pelo valuation.ps1). Sem v2 = teto antigo.
// FII: o preco de conforto e referencia, nao teto (acima dele o motor so reduz o peso pelo fator), por isso tetoEf = null nos FIIs com v2.
const V2 = a => (a && a.val && a.val.v2) || null;
const tetoEf = a => { const m = V2(a); if (m && m.tipo === 'acao') return m.teto > 0 && !m.emRevisao ? m.teto : null; if (m && m.tipo === 'fii') return null; return a.teto ?? null; };
const tetoTela = a => { const m = V2(a); if (m && m.tipo === 'acao') return m.teto > 0 && !m.emRevisao ? m.teto : null; if (m && m.tipo === 'fii') return m.precoConforto > 0 ? m.precoConforto : null; return a.teto ?? null; };
const grahamMg = a => isAcao(a) ? (KV(a).margemGraham ?? null) : null;
// FIIs: recorrência + duplo P/VP (tudo vem pronto do motor)
const rendPago = a => a.rendPago ?? KP(a).pagoMensal ?? null;
const yRec = a => KV(a).dyRec ?? null;
const pFFO = a => KV(a).pffo ?? null;
const cobertura = a => KV(a).cobertura != null ? KV(a).cobertura / 100 : null;
const descoberto = a => KV(a).coberto === false;
// Preço: a.preco = base do Comitê (é o preço usado em TODO o valuation). a.precoVivo = cotação ao vivo, só p/ patrimônio e variação do dia.
const px = a => (a.precoVivo > 0 ? a.precoVivo : a.preco);
const highGrade = a => a.nota != null && a.nota / (a.notaMax || 13) >= 11 / 13;
const tipoFII = a => a.tipoF || (a.setor === 'Papel' ? 'Papel' : 'Tijolo');
function num(s) {
  if (typeof s === 'number') return Number.isFinite(s) ? s : null;
  s = String(s ?? '').replace(/[R$US\s%]/g, '');
  if (!s) return null;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}
const ST = ['Saudável', 'Quarentena', 'Perda de Fundamento — Avaliar Venda'];
const stCls = s => s === ST[1] ? 'st-q' : s === ST[2] ? 'st-p' : '';
const COR = { acoes: '#3b6fd8', fiis: '#7c5cd6', tesouro: '#14a38b', etfs: '#d6558f', cripto: '#e08a1e', caixa: '#94A3B8' };
// ── Logos dos ativos: SVG guardado no próprio app (logos/), sem depender de rede; sem logo = iniciais ──
const LOGOS = new Set(["ABEV3","AFHI11","ALUP4","BBAS3","BBDC3","BBSE3","BTLG11","CDII11","CMIG4","EGIE3","FLRY3","GOLD11","GPUS11","HGBS11","HGCR11","HGLG11","HGRE11","IFRI11","ITSA4","JSRE11","JURO11","KLBN4","KNCR11","KNRI11","KNSC11","LVBI11","MUND11","PETR4","PMLL11","PSSA3","RBVA11","SAPR4","VALE3","WEGE3","XPML11"]);
const corIni = t => { let h = 0; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) % 360; return 'hsl(' + h + ' 42% 46%)'; };
function logoHTML(tk, cls = '') {
  tk = String(tk || '').toUpperCase();
  if (LOGOS.has(tk)) return `<span class="lg-at ${cls}" style="background-image:url(logos/${tk}.svg)" aria-hidden="true"></span>`;
  const ini = tk === 'BTC' ? '₿' : /^TESOURO/.test(tk) ? 'TD' : tk.replace(/\d+$/, '').slice(0, 4);
  return `<span class="lg-at ${cls}" style="background:${corIni(tk)};color:#fff;box-shadow:none">${esc(ini)}</span>`;
}
// ── Tema: claro (padrão) / escuro / automático, guardado no aparelho ──
const TEMA_K = 'hpp-tema';
function aplicarTema(t) {
  t = t || localStorage.getItem(TEMA_K) || 'claro';
  const esc2 = t === 'escuro' || (t === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = esc2 ? 'dark' : 'light';
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = esc2 ? '#15181d' : '#ffffff';
}

// ───────────────────────── ESTADO INICIAL ─────────────────────────
// Fallback offline: posição BTG de 01/12/2026. Ao abrir online, carteira_dados.json (gerado pelo valuation.ps1) sobrescreve tudo.
const SPH = 55.84, VOOv = 25.78; // valores em US$
const FX0 = 5.5803;
function mk(ticker, classe, setor, qtd, valor, nota, notaMax = 10, ex = {}) {
  return { id: ticker, ticker, classe, setor, qtd, preco: qtd ? valor / qtd : null, nota, notaMax, teto: null, pvp: null, status: ST[0], moeda: 'BRL', pm: null, prev: null, pvpAuto: null, bazin: null, graham: null, justo: null, dy: null, divs: [], ...ex };
}
function seed() {
  const acoes = [['KLBN4', 'Papel e Celulose', 130, 436.80, 3.52], ['CMIG4', 'Energia Elétrica', 30, 343.20, 9.99], ['BBAS3', 'Bancos', 20, 340.80, 16.92], ['WEGE3', 'Bens de Capital', 6, 300.66, 46.13],
    ['ITSA4', 'Bancos', 6, 85.68, 14.66], ['ABEV3', 'Bebidas', 5, 80.05, 15.59], ['BBDC3', 'Bancos', 5, 72.45, 16.71], ['VALE3', 'Mineração', 1, 58.19, 61.80],
    ['EGIE3', 'Energia Elétrica', 2, 53.50, 29.80], ['FLRY3', 'Saúde', 2, 47.92, 23.98], ['PSSA3', 'Seguros', 1, 44.77, 48.29], ['PETR4', 'Petróleo e Gás', 1, 42.04, 52.70],
    ['BBSE3', 'Seguros', 1, 37.22, 41.20], ['SAPR4', 'Saneamento', 5, 34.30, 6.70], ['ALUP4', 'Energia Elétrica', 2, 22.20, 10.77]];
  const fiis = [['RBVA11', 'Renda Urbana', 20, 161.20, 8.59], ['KNRI11', 'Híbrido', 1, 152.32, 156.06], ['HGLG11', 'Logística', 1, 145.50, 147.17], ['JSRE11', 'Lajes Corporativas', 2, 119.90, 62.52],
    ['HGRE11', 'Lajes Corporativas', 1, 114.21, 117.79], ['LVBI11', 'Logística', 1, 102.43, 97.05], ['BTLG11', 'Logística', 1, 99.38, 99.38], ['PMLL11', 'Shoppings', 1, 98.26, 105.00],
    ['HSLG11', 'Logística', 1, 76.21, 83.02], ['HGBS11', 'Shoppings', 4, 70.96, 18.19], ['ALZR11', 'Renda Urbana', 4, 39.80, 9.95]];
  const cic = new Set(['KLBN4', 'VALE3', 'PETR4']);
  const at = [
    ...acoes.map(a => mk(a[0], 'acoes', a[1], a[2], a[3], null, 10, { pm: a[4], perfil: cic.has(a[0]) ? 'ciclica' : 'perene' })),
    ...fiis.map(a => mk(a[0], 'fiis', a[1], a[2], a[3], null, 13, { pm: a[4] })),
    mk('Tesouro IPCA+ 2032', 'tesouro', '—', 0.23, 726.98, null, 10, { id: 'TD-IPCA2032', pm: 713.05 / 0.23 }),
    mk('SPHQ', 'etfs', '—', 0.67138758, SPH, null, 10, { moeda: 'USD', pm: 58 / 0.67138758 }), mk('VOO', 'etfs', '—', 0.03814158, VOOv, null, 10, { moeda: 'USD', pm: 28 / 0.03814158 }),
    mk('BTC', 'cripto', '—', 0.0002158, 73.17, null, 10, { pm: 97.03 / 0.0002158 }),
    mk('Caixa BTG', 'caixa', '—', 1, 267.28, null, 10, { id: 'CAIXA' }), mk('Proventos em trânsito', 'caixa', '—', 1, 10.84, null, 10, { id: 'TRANSITO' })
  ];
  return {
    v: 1, fx: FX0,
    classes: [
      { id: 'acoes', nome: 'Ações BR', meta: 30, min: 25, max: 35 }, { id: 'tesouro', nome: 'Renda Fixa', meta: 25, min: 20, max: 30 },
      { id: 'etfs', nome: 'Internacional', meta: 22, min: 17, max: 27 }, { id: 'fiis', nome: 'FIIs', meta: 20, min: 16, max: 24 },
      { id: 'cripto', nome: 'Bitcoin', meta: 3, min: 2, max: 4 }, { id: 'caixa', nome: 'Caixa / Trânsito', meta: 0, min: 0, max: 10 }],
    ativos: at, ops: [], lancApl: [], pareceres: [], custom: [], notified: {}, proventos: [], eventos: [],
    lembretes: [{ id: 'l1', texto: 'Conferir notas BTG', dia: 5, ult: null }],
    settings: { capSetor: 15, capAtivo: 10, minNota: 7, aporte: 1000, url: '', key: '', token: '', bazinPer: 6, bazinCic: 8 }
  };
}
let S;
function load() {
  try { const r = localStorage.getItem(KEY); if (r) { const j = JSON.parse(r); if (j && j.classes && j.ativos) { if (!Array.isArray(j.ops)) j.ops = []; if (!Array.isArray(j.lancApl)) j.lancApl = []; return j; } } } catch (e) {}
  return seed();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2400); }

// ───────────────────────── CÁLCULOS ─────────────────────────
const vAt = a => (a.qtd || 0) * (px(a) || 0) * (a.moeda === 'USD' ? S.fx : 1);
const pBRL = a => (px(a) || 0) * (a.moeda === 'USD' ? S.fx : 1);
const nNorm = a => a.nota == null ? null : a.nota / (a.notaMax || 10) * 10;
function resumo() {
  const classes = S.classes.map(c => ({ c, val: 0, pct: 0, st: '' }));
  const byId = Object.fromEntries(classes.map(x => [x.c.id, x]));
  // mapas sem protótipo: setor chamado "constructor"/"__proto__" não herda nada; setor normalizado para texto uma vez
  const setores = Object.create(null), det = { acoes: Object.create(null), fiis: Object.create(null) }; let total = 0;
  for (const a of S.ativos) {
    const v = vAt(a); total += v;
    if (byId[a.classe]) byId[a.classe].val += v;
    const st = grpOk(a.setor);
    if (st) setores[st] = (setores[st] || 0) + v;
    if ((a.classe === 'acoes' || a.classe === 'fiis') && st && v > 0) {   // detalhe por classe → setor → ativos (Ações e FIIs NUNCA misturados na exibição)
      const g = det[a.classe][st] || (det[a.classe][st] = { val: 0, ativos: [] });
      g.val += v; g.ativos.push({ a, v });
    }
  }
  for (const x of classes) { x.pct = total ? x.val / total * 100 : 0; x.st = x.pct < x.c.min ? 'abaixo' : x.pct > x.c.max ? 'acima' : 'dentro'; }
  return { total, classes, setores, byId, det };
}
const stColor = st => st === 'dentro' ? 'ok' : st === 'abaixo' ? 'warn' : 'bad';
const stTxt = st => st === 'dentro' ? 'dentro da banda' : st === 'abaixo' ? 'abaixo da banda' : 'acima da banda';

function fill(list, w, lim, rem) {
  let act = list.filter(x => w(x) > 0 && lim(x) - x.got > 0.005), g = 0;
  while (rem > 0.005 && act.length && g++ < 60) {
    const sw = act.reduce((s, x) => s + w(x), 0); let sp = 0;
    for (const x of act) { const s = Math.min(rem * w(x) / sw, lim(x) - x.got); x.got += s; sp += s; }
    rem -= sp; act = act.filter(x => lim(x) - x.got > 0.005);
  }
  return rem;
}
function magicRanks() { // Greenblatt: ROIC alto + EV/EBIT baixo (entre ações com os dois dados)
  const l = S.ativos.filter(a => isAcao(a) && a.roic > 0 && a.evebit > 0); if (l.length < 3) return {};
  const rE = [...l].sort((x, y) => x.evebit - y.evebit).map(a => a.id), rR = [...l].sort((x, y) => y.roic - x.roic).map(a => a.id);
  const comb = l.map(a => ({ id: a.id, v: rE.indexOf(a.id) + rR.indexOf(a.id) })).sort((x, y) => x.v - y.v), out = {};
  comb.forEach((c, k) => out[c.id] = { pos: k + 1, n: l.length, bonus: (1 - k / (l.length - 1)) * 10 }); return out;
}
function scoreAcao(a, mr) {
  let v = nNorm(a) * 10; const gm = grahamMg(a), pv = pvEf(a), t = tetoEf(a);
  if (gm != null) v += clamp(gm / 2, -15, 15);                       // Graham: margem de segurança
  if (pv != null) v += clamp((1.5 - pv) * 10, -15, 10);              // Graham: P/VP
  if (t) v += clamp((t - a.preco) / t * 20, 0, 10);                  // Bazin/Barsi: folga sob o teto
  v += { Forte: 8, 'Médio': 3, Fraco: -8 }[a.fisher] || 0;           // Fisher: moat/gestão
  v += mr[a.id] ? mr[a.id].bonus : 0;                                // Greenblatt
  return v;
}
function scoreFII(a) {
  let v = nNorm(a) * 10; const pv = pvEf(a), y = yRec(a), c = cobertura(a);
  if (pv != null) v += clamp((1.05 - pv) * 40, -20, 15);             // P/VP real
  if (y != null) v += clamp((y - 8) * 2, -10, 10); else v -= 5;      // yield recorrente
  if (c != null) v += c >= 1 ? 10 : -20;                             // dividendo coberto pelo recorrente
  if (highGrade(a)) v += 10;                                         // High Grade (≥ 11/13)
  return v;
}
function escolas(a) {
  const o = [];
  if (isAcao(a)) { const g = grahamMg(a); if (g != null) o.push('Graham ' + nf(g, 0) + '%'); const t = tetoEf(a); if (t) o.push('teto ' + nf(t)); if (a.fisher) o.push('moat ' + a.fisher); if (a.roic && a.evebit) o.push('ROIC ' + nf(a.roic, 0) + '%/EV-EBIT ' + nf(a.evebit, 1)); }
  else if (isFII(a)) { const y = yRec(a), c = cobertura(a); o.push((highGrade(a) ? 'High Grade ' : '') + tipoFII(a)); if (a.vp > 0) o.push('P/VP real ' + nf(pvEf(a))); if (y != null) o.push('yield rec. ' + nf(y, 1) + '%'); if (pFFO(a)) o.push('P/FFO ' + nf(pFFO(a), 1)); if (c != null) o.push('cobertura ' + nf(c * 100, 0) + '%'); }
  return o.join(' · ');
}
function nivelTxt(n, a) { return a && a.val && a.val.pesoFixo ? 'Divisão fixa (nota AUVP)' : n === 1 ? (a && a.classe === 'fiis' ? 'Nível 1 (P/VP ≤ 1,00)' : 'Nível 1 (Abaixo do Teto)') : n === 2 ? 'Nível 2 (Qualidade Plausível)' : 'Bloqueio total (Nível 0)'; }
function consTxt(a) { const c = a.val && a.val.consenso; return c && c.racional ? `Comitê: teto ${nf(c.tetoExposicaoPct != null ? c.tetoExposicaoPct : (S.settings.capAtivo || 10), 1)}% — ${c.racional}` : ''; }
// Caixa livre informado pelo dono na tela de aporte. So a base oficial decide se ele foi aceito (caixaDecididos).
function caixaServidor() { const a = S.ativos.find(k => k.id === 'CAIXA'); return a ? vAt(a) : 0; }
const caixaDecisao = c => (c && S.caixaDec && S.caixaDec[c.cid]) || null;
function caixaInformado() {
  const c = S.settings.caixaReal; if (!c || !(c.valor >= 0)) return null;
  const d = caixaDecisao(c);
  if (!c.cid || d === 'aplicado' || d === 'substituido') { delete S.settings.caixaReal; save(); return null; }
  if (d === 'conflito' || Math.abs(caixaServidor() - c.base) > 0.005) return null; // a base mudou: vale o oficial
  return c;
}
function ativosComCaixa() {
  const c = caixaInformado(); if (!c) return S.ativos;
  return S.ativos.map(a => a.id === 'CAIXA' ? { ...a, qtd: 1, preco: c.valor, precoVivo: null } : a.id === 'TRANSITO' ? { ...a, qtd: 0 } : a);
}
// oportunidade.json (oportunidade_dados.js, Prumo, 29/12/2026): lucro 4T x 4T anteriores (CVM) + EBIT + cotacao 12m; sem arquivo = sem oportunidade
let OPO = null;
async function carregarOportunidade() { try { const j = await getJSON('oportunidade.json?t=' + Date.now(), 12000); if (j && j.ativos) OPO = j; } catch (e) { /* sem dado = sem oportunidade */ } }
function opBox(P) { // resumo da oportunidade (motor_aporte.js -> auditoria.oportunidade); o app so mostra
  const o = P.auditoria && P.auditoria.oportunidade; if (!o || !o.ligada) return '';
  const at = (o.ativos || []).map(x => x.ticker);
  return '<div class="alert info" style="margin-bottom:8px"><div><span>' + (at.length ? '<b>Oportunidades de hoje (dado oficial):</b> ' + esc(at.join(', ')) + '. Entram logo depois do piso da banda, antes de completar as metas, e podem levar a classe acima da meta até o máximo da banda.' : 'Nenhuma oportunidade real hoje: o aporte completa as metas.') + (OPO ? '' : ' (dado de oportunidade não carregado)') + '</span></div></div>';
}
function plan(A, cx) { // fonte unica: motor_aporte.js (pos-aporte: piso da banda, oportunidade ate o maximo da banda, meta); o app so renderiza
  // cx = saldo livre digitado na tela do aporte: vale ele e so ele (proventos em transito ainda nao recebidos nao entram na verba, 29/12/2026)
  const at = cx == null ? ativosComCaixa() : S.ativos.map(a => a.id === 'CAIXA' ? { ...a, qtd: 1, preco: cx, precoVivo: null } : a.id === 'TRANSITO' ? { ...a, qtd: 0 } : a);
  return MotorAporte.planoAporte({ ativos: at, classes: S.classes, fx: S.fx, settings: S.settings, aporte: A, estrito: !!S.settings.estrito, oportunidade: OPO });
}
// ───────────────────────── PROVENTOS v2 (proventos_eventos.json + ProvRegras) ─────────────────────────
// Regra da casa (09/12/2026): DY, YoC, IR, texto de pagamento, classificação e texto do aviso vêm SÓ de proventos_regras.js
// (window.ProvRegras). Total recebido/a receber só pelo livro proventos_carteira.js (quantidade NA DATA-COM, conferida com o extrato
// da B3; desde 25/12/2026); o app nunca estima pela média, nunca anualiza provento isolado, nunca diz "paga em N dias"
// sem data confirmada e NÃO dispara notificação do sistema para anúncio (o push de anúncio é do servidor, via ntfy).
const PR = (typeof window !== 'undefined' && window.ProvRegras) || null;
// <PROV-PURO> funções puras (sem DOM/estado); testes/app_proventos.test.js extrai e testa este bloco
const TIPO_NOME = { DIVIDENDO: 'Dividendo', JCP: 'JCP', RENDIMENTO: 'Rendimento', AMORTIZACAO: 'Amortização', OUTRO: 'Provento' };
const nomeTipo = t => TIPO_NOME[(PR && PR.normalizarTipo(t)) || 'OUTRO'] || 'Provento';
const unidadeEv = ev => (ev.classeAtivo === 'fiis' || /^(RENDIMENTO|AMORTIZACAO)$/.test((PR && PR.normalizarTipo(ev.tipo)) || '')) ? 'cota' : 'ação';
const ultimoHist = ev => Array.isArray(ev.historico) && ev.historico.length ? ev.historico[ev.historico.length - 1] : null;
const mudancasEv = ev => { const h = ultimoHist(ev); return h && Array.isArray(h.mudancas) ? h.mudancas : []; };
const diaMenos = (dia, n) => new Date(Date.parse(dia + 'T12:00:00Z') - n * 864e5).toISOString().slice(0, 10);
// revisão = valor + pagamento + situação (a mesma ideia do robô); o robô pode mandar a sua em ev.revisao
function revisaoEv(ev) {
  if (ev.revisao != null) return String(ev.revisao);
  const p = ev.pagamento || {}, s = [ev.valor, ev.valorLiquido, p.tipo, p.data, p.mes, ev.situacao].join('|');
  let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return 'h' + (h >>> 0).toString(36);
}
// histórico importado em silêncio (sem mudança) não conta como notificação
const relevante = ev => !(ev.classe === 'historico' && !mudancasEv(ev).length);
const lidaEv = (ev, L) => !relevante(ev) || (L || {})[ev.chave] === revisaoEv(ev);
function situacaoPag(ev) {
  if (ev.situacao === 'cancelado') return 'cancelado';
  if (ev.situacao === 'pago') return 'pago';
  const t = ev.pagamento && ev.pagamento.tipo;
  return ['confirmado', 'informado', 'ate', 'previsao', 'indefinido'].includes(t) ? t : 'indefinido';
}
// rótulo do evento na central: novo/hoje/ontem, atraso, atualização, confirmação, cancelamento, histórico
function categoriaEv(ev, agora) {
  const muds = mudancasEv(ev), tem = t => muds.some(m => m && m.tipo === t);
  if (ev.situacao === 'cancelado' || tem('cancelamento')) return { cod: 'cancelamento', rotulo: 'Cancelamento', cor: 'bad' };
  if (tem('confirmacao_pagamento')) return { cod: 'confirmacao', rotulo: 'Confirmação de pagamento', cor: 'ok' };
  if (muds.length) return { cod: 'atualizacao', rotulo: 'Atualização', cor: 'info' };
  if (ev.classe === 'historico') return { cod: 'historico', rotulo: 'Histórico', cor: '' };
  if (ev.classe === 'atrasado') return { cod: 'atrasado', rotulo: 'Identificado com atraso', cor: 'warn' };
  const an = PR.anuncioOficial(ev, agora);
  if (ev.classe === 'sem_data_oficial' || !an) return { cod: 'sem_data', rotulo: 'Data do anúncio não confirmada', cor: 'warn' };
  const d = PR.diasEntre(an.dia, PR.hojeBR(agora));
  if (d === 0) return { cod: 'novo', rotulo: 'Hoje', cor: 'ok' };
  if (d === 1) return { cod: 'novo', rotulo: 'Ontem', cor: 'ok' };
  if (d <= PR.CONFIG.NOVO_ATE_DIAS) return { cod: 'novo', rotulo: 'Novo', cor: 'ok' };
  return { cod: 'anuncio', rotulo: 'Anúncio', cor: 'info' };   // foi novo quando chegou; hoje já não é novidade
}
// ordem = data OFICIAL do anúncio (Brasília); sem data oficial vai para o fim
function ordemEv(ev, agora) {
  const an = PR.anuncioOficial(ev, agora);
  return an ? an.dia + ' ' + (an.inst ? PR.partesBR(an.inst).hora : '--:--') : '';
}
// dia mais recente entre o anúncio oficial e a última atualização (para o filtro de período)
function diaReferencia(ev, agora) {
  const an = PR.anuncioOficial(ev, agora), h = ultimoHist(ev), ih = h && h.em ? PR.instante(h.em) : null;
  return [an && an.dia, ih && PR.partesBR(ih).dia].filter(Boolean).sort().pop() || null;
}
// f = { tk, tipo, per (dias), pag, cat, lida: ''|'nao'|'sim' }
function filtrarEventos(evs, f, L, agora) {
  const hoje = PR.hojeBR(agora), lim = f.per ? diaMenos(hoje, +f.per) : null;
  return evs.filter(ev => {
    if (f.tk && ev.ticker !== f.tk) return false;
    if (f.tipo && (PR.normalizarTipo(ev.tipo) || 'OUTRO') !== f.tipo) return false;
    if (f.pag && situacaoPag(ev) !== f.pag) return false;
    if (f.cat && categoriaEv(ev, agora).cod !== f.cat) return false;
    if (lim) { const d = diaReferencia(ev, agora); if (!d || d < lim) return false; }
    if (f.lida === 'nao' && lidaEv(ev, L)) return false;
    if (f.lida === 'sim' && !lidaEv(ev, L)) return false;
    return true;
  }).map(ev => ({ ev, k: ordemEv(ev, agora) })).sort((a, b) => b.k.localeCompare(a.k) || String(a.ev.ticker).localeCompare(String(b.ev.ticker))).map(x => x.ev);
}
// 1ª abertura da versão nova: tudo vira lido, menos novo/atrasado/atualização detectado nos últimos 3 dias
function migracaoLidas(evs, agora) {
  const lim = agora.getTime() - 3 * 864e5, lidas = {}; let historicos = 0, novos = 0;
  for (const ev of evs) {
    const recente = [ev.detectadoEm, ev.atualizadoEm].some(x => { const d = x && PR.instante(x); return !!d && d.getTime() >= lim && d.getTime() <= agora.getTime() + 3e5; });
    const novidade = ['novo', 'atrasado', 'sem_data_oficial'].includes(ev.classe) || mudancasEv(ev).length > 0;
    if (recente && novidade) { novos++; continue; }
    lidas[ev.chave] = revisaoEv(ev); historicos++;
  }
  return { lidas, historicos, novos };
}
// próximos pagamentos (agenda) dos ativos em carteira: data confirmada/informada/até futura, previsão do mês em diante,
// ou data indefinida com anúncio recente (180 dias). Nunca inventa data.
function agendaEventos(evs, held, agora) {
  const hoje = PR.hojeBR(agora), mes = hoje.slice(0, 7), lim = diaMenos(hoje, 180);
  const chave = ev => { const p = ev.pagamento || {}; return PR.ehDia(p.data) ? p.data : p.mes ? p.mes + '-99' : '9999'; };
  return evs.filter(ev => held.has(ev.ticker) && !['cancelado', 'pago', 'substituido', 'nao_localizado'].includes(ev.situacao)).filter(ev => {
    const p = ev.pagamento || {};
    if (['confirmado', 'informado', 'ate'].includes(p.tipo) && PR.ehDia(p.data)) return p.data >= hoje;
    if (p.tipo === 'previsao') return String(p.mes || p.data || '').slice(0, 7) >= mes;
    const an = PR.anuncioOficial(ev, agora), ref = (an && an.dia) || ev.dataCom || ev.aprovadoEm;
    return !!ref && ref >= lim;
  }).sort((a, b) => chave(a).localeCompare(chave(b)));
}
// pagamentos que já deveriam ter caído (últimos 60 dias), para o dono registrar o valor REAL do extrato
function conferirEventos(evs, held, agora) {
  const hoje = PR.hojeBR(agora), lim = diaMenos(hoje, 60);
  return evs.filter(ev => {
    const p = ev.pagamento || {};
    return held.has(ev.ticker) && ev.situacao !== 'cancelado' && PR.ehDia(p.data) && (p.tipo === 'confirmado' || p.tipo === 'informado' || ev.situacao === 'pago') && p.data < hoje && p.data >= lim;
  });
}
// pagamento CONFIRMADO entre dois dias (inclusive): única base do lembrete de pagamento
function pagConfirmados(evs, held, de, ate) {
  return evs.filter(ev => held.has(ev.ticker) && !['cancelado', 'pago', 'substituido', 'nao_localizado'].includes(ev.situacao) && ev.pagamento && ev.pagamento.tipo === 'confirmado' && PR.ehDia(ev.pagamento.data) && ev.pagamento.data >= de && ev.pagamento.data <= ate)
    .sort((a, b) => a.pagamento.data.localeCompare(b.pagamento.data));
}
// texto do lembrete: valor POR AÇÃO/COTA, nunca total; prazo relativo calculado no dia informado
function textoAvisoPagamento(ev, dia) {
  const un = unidadeEv(ev), base = ev.valorBase === 'liquido' ? 'líquido informado pela fonte' : 'bruto';
  return { titulo: `${ev.ticker}: ${nomeTipo(ev.tipo)} — pagamento confirmado`, corpo: [...PR.textoPagamento(ev, dia), `Valor: R$ ${PR.nfValor(ev.valor)} por ${un} (${base}).`].join('\n') };
}
// status do robô: o do arquivo, corrigido pela idade da última execução (atraso > 2h em dia útil 9h-23h; > 26h = inativo),
// a menos que a próxima execução prevista ainda não tenha chegado. Campo ausente nunca vira número inventado.
const ROT_STATUS = { atualizado: 'Atualizado nas fontes monitoradas', parcial: 'Parcialmente atualizado', atrasado: 'Atualização atrasada', fonte_indisponivel: 'Fonte indisponível', falha: 'Falha de sincronização', inativo: 'Robô inativo' };
const fmtDiaSemana = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short' });
function horarioUtil(agora) { const w = fmtDiaSemana.format(agora), h = PR.partesBR(agora).hora; return w !== 'Sat' && w !== 'Sun' && h >= '09:00' && h < '23:00'; }
function statusMonitor(sd, agora) {
  if (!sd || typeof sd !== 'object') return { cod: 'sem', rotulo: 'Monitoramento ainda não publicado', idadeH: null, ajustado: false };
  let cod = ROT_STATUS[sd.status] ? sd.status : (sd.status === 'indisponivel' ? 'fonte_indisponivel' : null);
  const ult = sd.ultimaExecucao ? PR.instante(sd.ultimaExecucao) : null, prox = sd.proximaExecucaoPrevista ? PR.instante(sd.proximaExecucaoPrevista) : null;
  const idadeH = ult ? (agora - ult) / 36e5 : null, noPrazo = !!prox && agora.getTime() <= prox.getTime() + 36e5;
  let ajustado = false;
  if (idadeH != null && !noPrazo) {
    if (idadeH > 26 && cod !== 'inativo') { cod = 'inativo'; ajustado = true; }
    else if (idadeH > 2 && horarioUtil(agora) && !['falha', 'inativo', 'atrasado'].includes(cod)) { cod = 'atrasado'; ajustado = true; }
  }
  return { cod: cod || 'desconhecido', rotulo: cod ? ROT_STATUS[cod] : (sd.rotulo ? String(sd.rotulo) : '—'), idadeH, ajustado };
}
// </PROV-PURO>

let PE = null, PEst = 'carregando', PEerr = '', PEts = 0;          // proventos_eventos.json (memória; o sw guarda cópia offline)
const LIDAS_KEY = 'hpp_prov_lidas', MIG_KEY = 'hpp_prov_mig_v2', AV_KEY = 'hpp_avisos_v2';
const lerLS = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const gravarLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const eventosPE = () => (PE && Array.isArray(PE.eventos) ? PE.eventos.filter(e => e && typeof e === 'object' && e.chave && e.ticker) : []);
const lidasLS = () => lerLS(LIDAS_KEY, {});
function marcarLidas(evs) { const L = lidasLS(); evs.forEach(ev => { L[ev.chave] = revisaoEv(ev); }); gravarLS(LIDAS_KEY, L); }
const naoLidas = () => { if (!PR || PEst !== 'ok') return 0; const L = lidasLS(); return eventosPE().filter(ev => !lidaEv(ev, L)).length; };
const heldSet = () => new Set(S.ativos.filter(a => a.qtd > 0).map(a => a.ticker));
const posDe = tk => S.ativos.find(a => a.ticker === tk) || null;
// cotação para o DY: só preço ao vivo com horário de mercado (cotacoes.json "t"); sem horário, ProvRegras não calcula
const cotDe = a => (a && a.moeda !== 'USD' && a.precoVivo > 0 ? { preco: a.precoVivo, em: a.precoVivoEm || null } : null);
const fmtInst = s => { const d = PR && typeof s === 'string' ? PR.instante(s) : null; if (!d) return '—'; const p = PR.partesBR(d); return PR.dataBR(p.dia) + ' ' + p.hora; };
function avisoDe(ev) {
  const a = posDe(ev.ticker), pm = a && a.moeda !== 'USD' && Number.isFinite(a.pm) && a.pm > 0 ? a.pm : null;  // YoC = preço médio individual; inválido = omitido
  return PR.montarAviso(ev, { precoMedio: pm, classe: (a && a.classe) || ev.classeAtivo }, cotDe(a), new Date(), { classe: ev.classe }, mudancasEv(ev));
}
async function carregarProventos(manual) {
  try {
    const r = await fetch('proventos_eventos.json?t=' + Date.now(), { cache: 'no-store' });
    if (r.status === 404) { if (!PE) PEst = 'ausente'; }
    else {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      if (!j || typeof j !== 'object' || !Array.isArray(j.eventos)) throw new Error('formato inválido');
      PE = j; PEst = 'ok'; PEerr = ''; migrarLidasV2();
    }
    PEts = Date.now();
    if (manual) toast(PEst === 'ok' ? 'Monitoramento de proventos atualizado' : 'Monitoramento ainda não publicado');
  } catch (e) { PEerr = e.message || String(e); if (!PE) PEst = 'erro'; if (manual) toast('Falha ao ler proventos_eventos.json: ' + PEerr); }
  refreshHeader(); if (tab === 1) rProv(); if (tab === 4) r4(); pushAlertsToSW();
}
// sincronização silenciosa: roda uma vez (por aparelho) quando o arquivo aparece pela 1ª vez nesta versão
function migrarLidasV2() {
  if (!PR || PEst !== 'ok' || lerLS(MIG_KEY, null)) return;
  const r = migracaoLidas(eventosPE(), new Date());
  gravarLS(LIDAS_KEY, { ...r.lidas, ...lidasLS() });
  gravarLS(MIG_KEY, { em: new Date().toISOString(), historicos: r.historicos, novos: r.novos });
  toast(`Sincronização concluída: ${r.historicos} registros históricos, ${r.novos} novos anúncios`);
}
// registro de avisos do sistema compartilhado entre abas: reivindica ANTES de notificar (melhor faltar do que repetir)
function lerAv() { const o = lerLS(AV_KEY, {}); return o && typeof o === 'object' ? o : {}; }
async function reivindicar(k) {
  const tok = Math.random().toString(36).slice(2);
  let av = lerAv(); if (av[k]) return false;
  const lim = Date.now() - 45 * 864e5; for (const x of Object.keys(av)) if (!(av[x] && av[x].ts > lim)) delete av[x];
  av[k] = { ts: Date.now(), tok }; gravarLS(AV_KEY, av);
  await new Promise(r => setTimeout(r, 60 + Math.random() * 90));   // outra aba que gravou depois vence; esta desiste
  av = lerAv(); return !!av[k] && av[k].tok === tok;
}
async function jaMostradoSW(k) {
  try { if (!('caches' in window)) return false; const r = await (await caches.open('hpp-data')).match('/__shown'); if (!r) return false; const j = await r.json(); return !!(j && j[k]); } catch (e) { return false; }
}
function avisarSW(k) { try { if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage({ type: 'shown', key: k }); } catch (e) {} }

// ───────────────────────── ALERTAS ─────────────────────────
function gerarAlertas() {
  const R = resumo(), out = [];
  for (const x of R.classes) {
    if (x.st === 'abaixo') out.push({ id: 'b-' + x.c.id, n: 'warn', t: `${x.c.nome} em ${pc(x.pct)} — abaixo da banda de ${x.c.min}%`, d: `Prioridade de aporte (meta ${x.c.meta}%).` });
    if (x.st === 'acima') out.push({ id: 'a-' + x.c.id, n: 'danger', t: `${x.c.nome} em ${pc(x.pct)} — acima da banda de ${x.c.max}%`, d: 'Segurar aporte nesta classe.' });
  }
  const cap = S.settings.capSetor;
  for (const [s, v] of Object.entries(R.setores)) {
    const p = v / R.total * 100;
    if (p > cap) out.push({ id: 's-' + s, n: 'danger', t: `Setor ${s} em ${pc(p)} — ultrapassa o teto de ${cap}%`, d: 'Não aportar mais neste setor.' });
    else if (p > cap * 0.85) out.push({ id: 's-' + s, n: 'info', t: `Setor ${s} em ${pc(p)} — perto do teto de ${cap}%`, d: '' });
  }
  const capA = S.settings.capAtivo > 0 ? S.settings.capAtivo : 100;
  for (const a of S.ativos) {
    if ((a.classe === 'acoes' || a.classe === 'fiis') && R.total > 0) {
      const p = vAt(a) / R.total * 100;
      if (p > capA) out.push({ id: 'ca-' + a.id, n: 'danger', t: `${a.ticker} em ${pc(p)} — acima do teto de ${capA}% por ativo`, d: 'Não aportar mais neste ativo.' });
      else if (p > capA * 0.85) out.push({ id: 'ca-' + a.id, n: 'info', t: `${a.ticker} em ${pc(p)} — perto do teto de ${capA}% por ativo`, d: '' });
    }
    if (a.status === ST[2]) out.push({ id: 'f-' + a.id, n: 'danger', t: `${a.ticker}: Perda de Fundamento — Avaliar Venda`, d: 'Peça parecer Bull vs Bear ao Comitê.' });
    else if (a.status === ST[1]) out.push({ id: 'q-' + a.id, n: 'warn', t: `${a.ticker} em Quarentena`, d: 'Bloqueio total: risco real (quebra, fraude, prejuízo crônico ou governança terminal) até o Comitê revisar.' });
    if (tetoEf(a) && a.preco > tetoEf(a)) out.push({ id: 't-' + a.id, n: 'warn', t: `${a.ticker} acima do preço-teto`, d: `Preço ${nf(a.preco)} > teto ${nf(tetoEf(a))}. O motor reduz o peso dele no aporte.` });
    if (isFII(a) && a.qtd > 0 && descoberto(a)) out.push({ id: 'c-' + a.id, n: 'warn', t: `${a.ticker}: dividendo não coberto pelo recorrente (${nf(cobertura(a) * 100, 0)}%)`, d: 'Parte do rendimento é não recorrente (ganho de capital/giro de CRI).' });
    if (a.nota == null && (a.qtd > 0 && (a.classe === 'acoes' || a.classe === 'fiis'))) out.push({ id: 'n-' + a.id, n: 'info', t: `${a.ticker}: sem Nota do Cerrado`, d: 'Preencha na aba Análise para entrar no ranking.' });
  }
  const PV = provCalc();
  // Proventos: anúncio NÃO vira alerta nem notificação do sistema aqui (o push é do servidor, ntfy); fica na Central (aba 2).
  // Lembrete só para pagamento CONFIRMADO (data firme), texto recalculado a cada exibição, valor por ação/cota.
  if (PR && PEst === 'ok') {
    const hoje = PR.hojeBR(), ag = new Date();
    const meus = chavesMinhas();
    for (const ev of pagConfirmados(eventosPE(), heldSet(), hoje, diaMenos(hoje, -3)).filter(ev => !meus || meus.has(ev.chave))) {
      const tx = textoAvisoPagamento(ev, hoje);
      out.push({ id: 'pg:' + ev.chave + '|' + ev.pagamento.data, n: 'ok', pg: true, notif: ev.pagamento.data === hoje, t: tx.titulo, d: tx.corpo });
    }
    const st = statusMonitor(PE.saude, ag);
    if (['atrasado', 'inativo', 'falha', 'fonte_indisponivel'].includes(st.cod)) out.push({ id: 'mon-' + st.cod, n: st.cod === 'atrasado' || st.cod === 'fonte_indisponivel' ? 'info' : 'warn', t: `Monitoramento de proventos: ${st.rotulo}`, d: 'Aba Proventos → painel “Monitoramento de mercado”.' });
    const nl = naoLidas(); if (nl) out.push({ id: 'pnl', n: 'info', t: `${nl} notificação(ões) de proventos não lida(s)`, d: 'Aba Proventos → Central de proventos.' });
  }
  if (PV.conf.length) out.push({ id: 'p-conf', n: 'info', t: `${PV.conf.length} provento(s) para conferir no extrato`, d: 'Aba Proventos → registre o valor que caiu no BTG.' });
  for (const ev of S.eventos) { const dd = daysTo(ev.data); if (dd >= 0 && dd <= 7) out.push({ id: 'e-' + ev.id, n: dd <= 2 ? 'warn' : 'info', notif: dd <= 2, t: `${ev.ticker}: ${ev.titulo || 'Balanço'} ${dd === 0 ? 'hoje' : 'em ' + dd + ' dia(s)'}`, d: 'Aba Alertas → Abrir Webcast.' }); }
  const d = new Date().getDate();
  for (const l of S.lembretes) out.push({ id: 'l-' + l.id, n: d === l.dia ? 'warn' : 'info', notif: d === l.dia, t: `Lembrete: ${l.texto}`, d: d === l.dia ? 'É hoje!' : `Todo dia ${l.dia} do mês.` });
  const rk = { danger: 0, warn: 1, info: 2, ok: 3 };
  return out.sort((a, b) => rk[a.n] - rk[b.n]);
}

// ───────────────────────── UI BASE ─────────────────────────
const TABS = [
  ['Carteira', 'M4 20V10M10 20V4M16 20v-8M22 20H2'],
  ['Proventos', 'M12 3v18M16 7.5c0-1.7-1.8-2.5-4-2.5s-4 1-4 2.8 1.8 2.4 4 3 4 1.3 4 3.2-1.8 2.9-4 2.9-4-.9-4-2.5'],
  ['Aporte', 'M12 5v14M5 12h14'],
  ['Análise', 'M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6'],
  ['Alertas', 'M6 9a6 6 0 0 1 12 0c0 6 3 7 3 7H3s3-1 3-7M10 20a2 2 0 0 0 4 0']];
let tab = 0;
// ── Apresentação: ícones SVG (traço) e cartões de alerta com manchete em linguagem simples. Nada aqui calcula ou decide. ──
const ICP = {
  refresh: 'M20 12a8 8 0 1 1-2.3-5.6M20 4v4.5h-4.5', plus: 'M12 5v14M5 12h14', copy: 'M9 9h10v10H9zM5 15V5h10', check: 'M5 12.5l4.5 4.5L19 7.5',
  trash: 'M4 7h16M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5', down: 'M12 4v11M7.5 10.5 12 15l4.5-4.5M5 20h14', up: 'M12 15V4M7.5 8.5 12 4l4.5 4.5M5 20h14',
  edit: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4', bell: 'M6 9a6 6 0 0 1 12 0c0 6 3 7 3 7H3s3-1 3-7M10 20a2 2 0 0 0 4 0', play: 'M8 5.5v13l10.5-6.5z',
  x: 'M6 6l12 12M18 6 6 18', sync: 'M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5', gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  danger: 'M12 3.5 21 20H3zM12 10v4.5M12 17.2v.01', warn: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5v5.5M12 16.4v.01',
  info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5.5M12 7.6v.01', ok: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.3l2.8 2.8L16.2 9.6'
};
const svgI = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICP[n] || ICP.info}"/></svg>`;
const TOM_EB = { danger: 'Risco · pede ação', warn: 'Atenção', info: 'Para saber', ok: 'Boa notícia' };
// manchete: o que aconteceu (bom ou ruim) em uma frase; o texto técnico original vira o detalhe
function manchete(a) {
  const id = String(a.id || ''), at = k => (S.ativos.find(x => x.id === k) || {}).ticker || k, cl = k => (S.classes.find(c => c.id === k) || {}).nome || k;
  const tkT = String(a.t || '').split(/[:\s]/)[0];
  if (a.custom) return { eb: a.n === 'danger' ? 'Alerta do Comitê' : a.n === 'warn' ? 'Atenção · Comitê' : a.n === 'ok' ? 'Boa notícia · Comitê' : 'Informe do Comitê', h: a.t, det: a.d };
  const P = [
    ['b-', () => ({ eb: 'Oportunidade de aporte', h: `Falta ${cl(id.slice(2))} na carteira: priorize no próximo aporte`, go: 2, gl: 'Simular aporte' })],
    ['a-', () => ({ eb: 'Excesso na classe', h: `${cl(id.slice(2))} acima do limite: segure novos aportes aqui`, go: 2, gl: 'Ver aporte' })],
    ['s-', () => a.n === 'danger' ? { eb: 'Concentração', h: `Setor ${id.slice(2)} pesado demais: não aporte mais nele` } : { eb: 'Para saber', h: `Setor ${id.slice(2)} chegando perto do limite` }],
    ['ca-', () => a.n === 'danger' ? { eb: 'Concentração', h: `${at(id.slice(3))} já pesa demais na carteira: não compre mais` } : { eb: 'Para saber', h: `${at(id.slice(3))} chegando perto do limite por ativo` }],
    ['f-', () => ({ eb: 'Risco · fundamentos', h: `${at(id.slice(2))}: os fundamentos pioraram — avaliar venda com o Comitê`, go: 3, gl: 'Abrir Análise' })],
    ['q-', () => ({ eb: 'Quarentena', h: `${at(id.slice(2))} em quarentena: compras suspensas até o Comitê revisar`, go: 3, gl: 'Abrir Análise' })],
    ['t-', () => ({ eb: 'Preço esticado', h: `${at(id.slice(2))} está caro agora: não compre acima do preço-teto` })],
    ['c-', () => ({ eb: 'Atenção', h: `${at(id.slice(2))}: parte do rendimento não se repete todo mês` })],
    ['n-', () => ({ eb: 'Pendência', h: `${at(id.slice(2))} ainda sem nota do Cerrado`, go: 3, gl: 'Abrir Análise' })],
    ['pg:', () => ({ eb: 'Boa notícia', h: `Provento confirmado: ${tkT} vai pagar`, go: 1, gl: 'Abrir Proventos' })],
    ['mon-', () => ({ eb: 'Monitoramento', h: 'O robô de proventos está com problema', go: 1, gl: 'Ver painel' })],
    ['pnl', () => ({ eb: 'Novidades', h: 'Há novidades de proventos para você ler', go: 1, gl: 'Abrir Central' })],
    ['p-conf', () => ({ eb: 'Conferir extrato', h: 'Proventos que já deveriam ter caído no BTG', go: 1, gl: 'Conferir' })],
    ['e-', () => ({ eb: 'Agenda', h: a.t, det: a.d, go: 4 })],
    ['l-', () => ({ eb: 'Lembrete', h: String(a.t || '').replace(/^Lembrete:\s*/, ''), det: a.d })]
  ];
  for (const [p, f] of P) if (id.startsWith(p)) { const r = f(); return { ...r, det: r.det !== undefined ? r.det : [a.t, a.d].filter(Boolean).join('\n') }; }
  return { eb: TOM_EB[a.n] || 'Para saber', h: a.t, det: a.d };
}
function avisoHTML(a) {   // aviso recebido no celular: titulo, hora e o comeco do texto; toque abre inteiro
  return `<div class="alert info" data-aviso="${esc(a.id)}" style="cursor:pointer"><span class="al-ic">${svgI('bell', '')}</span><div><span class="al-eb">${esc(quandoBR(a.em))}</span><span class="al-h">${esc(a.t)}</span><p class="al-d clamp" style="margin:3px 0 0">${esc(String(a.d || '').slice(0, 220))}</p></div></div>`;
}
function alertaHTML(a, extra = '') {
  const m = manchete(a), det = String(m.det || ''), longo = det.length > 170 || (det.match(/\n/g) || []).length > 2;
  const icn = { danger: 'danger', warn: 'warn', ok: 'ok' }[a.n] || 'info';
  return `<div class="alert ${esc(a.n || 'info')}"><span class="al-ic">${svgI(icn, '')}</span><div><span class="al-eb">${esc(m.eb)}</span><span class="al-h">${esc(m.h)}</span>${det ? `<p class="al-d${longo ? ' clamp' : ''}" style="margin:3px 0 0">${esc(det)}</p>` : ''}${a.custom ? `<span class="al-src">Robô CIO / Maestri · ${esc(new Date(a.ts).toLocaleString('pt-BR'))}</span>` : ''}${longo || m.go != null ? `<div class="al-act">${m.go != null && m.go !== tab ? `<button class="al-go" data-go="${m.go}">${esc(m.gl || 'Abrir')}</button>` : ''}${longo ? '<button class="al-more">Ler tudo</button>' : ''}</div>` : ''}${extra}</div>${a.custom ? `<button class="x" data-c="${a.id}" aria-label="Dispensar">${svgI('x', '')}</button>` : ''}</div>`;
}
function presClick(e) {   // cliques só de apresentação: "Ler tudo" e atalhos para a aba certa
  const m = e.target.closest('.al-more');
  if (m) { const d = m.closest('.alert').querySelector('.al-d'); if (d) { const ab = d.classList.toggle('clamp'); m.textContent = ab ? 'Ler tudo' : 'Mostrar menos'; } return; }
  const g = e.target.closest('[data-go]'); if (g) go(+g.dataset.go);
}
function buildNav() {
  $('#nav').innerHTML = TABS.map((t, i) => `<button data-i="${i}" class="${i === tab ? 'on' : ''}" aria-label="Aba ${i + 1}: ${t[0]}"><span class="ico"><svg viewBox="0 0 24 24"><path d="${t[1]}"/></svg></span>${t[0]}<span class="bd" hidden></span></button>`).join('');
  $$('#nav button').forEach(b => b.onclick = () => go(+b.dataset.i));
  if (!buildNav.pres) { buildNav.pres = true; document.addEventListener('click', presClick); }
}
function go(i) {
  tab = i; try { localStorage.setItem('hpp_tab', i); } catch (e) {}
  $$('.tab').forEach((s, k) => s.hidden = k !== i); $$('#nav button').forEach((b, k) => b.classList.toggle('on', k === i));
  window.scrollTo(0, 0); renderTab(i);
  const sec = $$('.tab')[i]; $$('.tab.entering').forEach(s => s.classList.remove('entering')); if (sec) { void sec.offsetWidth; sec.classList.add('entering'); clearTimeout(go.t); go.t = setTimeout(() => sec.classList.remove('entering'), 700); }
}
function renderTab(i) { [r1, rProv, r2, r3, r4][i](); }
function refreshHeader() {
  const R = resumo(); $('#hTotal').textContent = brl(R.total);
  const n = gerarAlertas().filter(a => a.n === 'danger' || a.n === 'warn').length + S.custom.length;
  const bd = $$('#nav .bd')[4]; if (bd) { bd.hidden = !n; bd.textContent = n; }
  const np = naoLidas(), bp = $$('#nav .bd')[1]; if (bp) { bp.hidden = !np; bp.textContent = np > 99 ? '99+' : np; }
}
// onSave ausente = folha só de leitura (botão Fechar)
function sheet(title, body, onSave) {
  const el = $('#sheet');
  el.innerHTML = `<div class="sheet-bg" data-x></div><div class="sheet-box" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="sheet-h"><b>${esc(title)}</b><button class="x" data-x aria-label="Fechar">${svgI('x')}</button></div><div class="sheet-b">${body}</div><div class="sheet-f">${onSave ? '<button class="btn ghost" data-x>Cancelar</button><button class="btn" data-save>Salvar</button>' : '<button class="btn ghost" data-x>Fechar</button>'}</div></div>`;
  el.classList.remove('closing'); el.hidden = false;
  const tok = sheet.tok = (sheet.tok || 0) + 1;   // animação de saída: só esconde se nenhuma outra folha abriu no meio
  const close = () => {
    if (el.hidden || sheet.tok !== tok) return;
    const fim = () => { if (sheet.tok !== tok) return; el.hidden = true; el.innerHTML = ''; el.classList.remove('closing'); };
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return fim();
    el.classList.add('closing'); setTimeout(fim, 190);
  };
  $$('[data-x]', el).forEach(b => b.onclick = close);
  if (onSave) $('[data-save]', el).onclick = () => { if (el.classList.contains('closing') || sheet.tok !== tok) return; if (onSave(el) !== false) close(); };
  return el;
}
const changed = () => { save(); renderTab(tab); refreshHeader(); pushAlertsToSW(); };
// atualização automática: com campo em foco, grava e atualiza o topo agora e redesenha a tela quando o dono sair do campo
function changedAuto() {
  const ae = document.activeElement;
  if (!(ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))) return changed();
  save(); refreshHeader(); const q = $('#qSt'); if (q) q.innerHTML = cotStatus();
  if (!changedAuto.pend) { changedAuto.pend = true; ae.addEventListener('blur', () => { changedAuto.pend = false; setTimeout(changedAuto, 0); }, { once: true }); }
}

// ───────────────────────── ABA 1 ─────────────────────────
// ── Alocação interativa: geral (classes) ⇄ classe (ativos). Toque na fatia ou no nome abre a classe; "‹ Carteira" ou o voltar do celular retorna. ──
// Só soma vAt() (o mesmo valor da lista de ativos); nada de valuation aqui.
const PAL_AT = ['#3b6fd8', '#e08a1e', '#14a38b', '#d6558f', '#7c5cd6', '#c9a227', '#2a9fd6', '#d4553a', '#5aa63e', '#8c6d4f', '#b569c7', '#4c5a78', '#e2a46b', '#3fb3a5', '#9aa7c7', '#a8577a', '#6f8f2f', '#c77d3a', '#5d6fd8', '#b0466a'];
let alocSel = null, alocAt = null;
function donutSVG(segs, cen, selK) {
  const tot = segs.reduce((s, x) => s + x.val, 0) || 1; let off = 0, seg = '';
  for (const x of segs) {
    const p = x.val / tot * 100, len = p > 1.2 ? p - .5 : Math.max(p * .6, .15);
    seg += `<circle class="sg${x.k === selK ? ' on' : ''}" r="15.9155" cx="21" cy="21" fill="none" stroke="${x.cor}" stroke-width="6" stroke-dasharray="${len} ${100 - len}" stroke-dashoffset="${-off}"/>`;
    x.ini = off; x.fim = off + p; off += p;
  }
  return `<div class="donut" data-donut role="img" aria-label="Gráfico de alocação"><svg viewBox="0 0 42 42"${selK ? ' class="sel"' : ''}><circle r="15.9155" cx="21" cy="21" fill="none" style="stroke:var(--track)" stroke-width="6"/>${seg}</svg><div>${cen}</div></div>`;
}
function alocItens(R, id) {
  const T = R.total || 0, cl = R.byId[id], tc = cl ? cl.val : 0;
  const it = S.ativos.filter(a => a.classe === id && vAt(a) > 0).map(a => ({ a, k: a.id, val: vAt(a) })).sort((x, y) => y.val - x.val);
  it.forEach((x, i) => { x.cor = PAL_AT[i % PAL_AT.length]; x.pCl = tc ? x.val / tc * 100 : 0; x.pT = T ? x.val / T * 100 : 0; });
  return { it, tc, T, cl };
}
function alocHTML(R) {
  if (alocSel && !(R.byId[alocSel] && alocItens(R, alocSel).it.length)) alocSel = null;
  if (!alocSel) {
    const cls = R.classes.filter(x => x.val > 0);
    const segs = cls.map(x => ({ k: x.c.id, cor: COR[x.c.id] || '#888', val: x.val }));
    const leg = cls.map(x => {
      const st = x.c.id === 'caixa' ? '' : x.st, ic = st === 'acima' ? '▲' : st === 'abaixo' ? '▼' : st ? '●' : '';
      const sub = x.c.id === 'caixa' ? 'munição do próximo aporte' : `meta ${x.c.meta}%${st ? ` · <span class="st-${stColor(st)}">${ic} ${stTxt(st)}</span>` : ''}`;
      return `<button class="alr" data-cl="${x.c.id}"><i style="background:${COR[x.c.id]}"></i><span class="alr-n"><b>${esc(x.c.nome)}</b><small>${sub}</small></span><span class="alr-v"><b>${pc(x.pct)}</b><small>${brl(x.val)}</small></span><span class="alr-c">›</span></button>`;
    }).join('');
    return `<div class="al-h"><h2>Alocação</h2><span class="sm mut">toque numa classe</span></div>
      <div class="aloc al-in">${donutSVG(segs, `<span>Total</span><b>${brl(R.total)}</b>`)}<div class="legs">${leg}</div></div>`;
  }
  const { it, tc, T, cl } = alocItens(R, alocSel);
  if (!it.some(x => x.k === alocAt)) alocAt = null;
  const sx = it.find(x => x.k === alocAt);
  const cen = sx ? `<span>${esc(sx.a.ticker)}</span><b>${brl(sx.val)}</b><small>${pc(sx.pCl)} da classe</small>` : `<span>${esc(cl.c.nome)}</span><b>${brl(tc)}</b><small>${pc(T ? tc / T * 100 : 0)} da carteira</small>`;
  const leg = it.map(x => `<button class="alr at${x.k === alocAt ? ' on' : ''}" data-at="${esc(x.k)}"><i style="background:${x.cor}"></i>${logoHTML(x.a.ticker, 'sm')}<span class="alr-n"><b>${esc(x.a.ticker)}</b><small>${brl(x.val)}</small></span><span class="alr-v"><b>${pc(x.pCl)}</b><small>${pc(x.pT)} da carteira</small></span><span class="alr-c">›</span></button>`).join('');
  return `<div class="al-h"><button class="al-back" data-alback aria-label="Voltar para a carteira">‹ Carteira</button><span class="sm mut">${esc(cl.c.nome)} · ${it.length} ativo${it.length > 1 ? 's' : ''}</span></div>
    <div class="aloc al-in">${donutSVG(it, cen, alocAt)}<div class="legs">${leg}</div></div>
    <div class="al-ft"><span>Soma dos ${it.length} ativos</span><b>${brl(it.reduce((s, x) => s + x.val, 0))}</b></div>`;
}
// Qual fatia foi tocada: ângulo do toque a partir do topo, no sentido horário (independe de o traço tracejado ser clicável).
function alocFatia(ev, el, segs) {
  const r = el.getBoundingClientRect(), dx = ev.clientX - (r.left + r.width / 2), dy = ev.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy) / (r.width / 2);
  if (d < .5 || d > 1.08) return null;
  let a = Math.atan2(dx, -dy); if (a < 0) a += 2 * Math.PI;
  const p = a / (2 * Math.PI) * 100, tot = segs.reduce((s, x) => s + x.val, 0) || 1; let off = 0;
  for (const x of segs) { const q = x.val / tot * 100; if (p >= off && p < off + q) return x.k; off += q; }
  return null;
}
function alocIr(id) {
  if (id && !alocSel) navPush(() => { alocSel = null; alocAt = null; alocRender(); });
  alocSel = id; alocAt = null; alocRender();
}
function alocVoltar() {
  navBack();
}
function alocRender(anim = true) {
  const box = $('#alocBox'); if (!box) return;
  const R = resumo(); box.innerHTML = alocHTML(R);
  if (!anim) $$('.al-in', box).forEach(e => e.classList.remove('al-in'));   // trocar só a fatia destacada não reanima o cartão
  const bd = $('#alocBands'); if (bd) bd.hidden = !!alocSel;
  alocBind(R);
}
function alocBind(R) {
  const box = $('#alocBox'); if (!box) return;
  const dn = $('[data-donut]', box);
  if (!alocSel) {
    const segs = R.classes.filter(x => x.val > 0).map(x => ({ k: x.c.id, val: x.val }));
    $$('[data-cl]', box).forEach(b => b.onclick = () => alocIr(b.dataset.cl));
    if (dn) dn.onclick = e => { const k = alocFatia(e, dn, segs); if (k) alocIr(k); };
  } else {
    const { it } = alocItens(R, alocSel);
    $('[data-alback]', box).onclick = alocVoltar;
    $$('[data-at]', box).forEach(b => b.onclick = () => abrirAtivo(b.dataset.at));
    if (dn) dn.onclick = e => { const k = alocFatia(e, dn, it); if (!k) return; if (k === alocAt) return abrirAtivo(k); alocAt = k; alocRender(false); };
  }
}
// Exposição por setor, SEPARADA por classe (Ações × FIIs). Toque no setor para ver os ativos e as porcentagens.
// Dois limites: teto do SETOR (capSetor, % do patrimônio total; a política soma Ações+FIIs do mesmo setor) e teto por ATIVO (capAtivo, % do patrimônio total).
function setorCard(R, cls, titulo) {
  const capS = S.settings.capSetor, capA = S.settings.capAtivo > 0 ? S.settings.capAtivo : 100, T = R.total || 1;
  const cor = (p, lim) => p > lim ? 'bad' : p > lim * .85 ? 'warn' : 'ok';
  const bar = (p, lim, max) => `<div class="track" style="height:10px"><div class="fill c-${cor(p, lim)}" style="top:2px;bottom:2px;width:${clamp(p / max * 100, 0, 100)}%"></div><div class="cap" style="left:${clamp(lim / max * 100, 0, 100)}%"></div></div>`;
  const classe = R.classes.find(x => x.c.id === cls), totCl = classe ? classe.val : 0;
  const lista = Object.entries(R.det[cls]).sort((x, y) => y[1].val - x[1].val);
  const body = lista.map(([s, g]) => {
    const pS = (R.setores[s] || g.val) / T * 100;          // regra da política: soma de Ações + FIIs do mesmo setor
    const pCl = g.val / T * 100;                            // só desta classe
    const nota = Math.abs(pS - pCl) > 0.05 ? ` <span class="mut sm">(com a outra classe: ${pc(pS)})</span>` : '';
    const ativos = g.ativos.slice().sort((x, y) => y.v - x.v).map(({ a, v }) => {
      const p = v / T * 100;
      return `<div style="padding:6px 0;border-top:1px solid var(--line)"><div class="row sp sm"><span><b>${esc(a.ticker)}</b> <span class="mut">${brl(v)} · ${pc(v / g.val * 100)} do setor</span></span><span class="chip ${cor(p, capA)}">${pc(p)} <small>/ teto ${capA}%</small></span></div>${bar(p, capA, Math.max(capA * 1.6, p * 1.1))}</div>`;
    }).join('');
    return `<details style="margin-bottom:8px"><summary style="cursor:pointer;list-style:none"><div class="bar" style="margin:0"><div class="bh"><span>${esc(s)} <small class="mut">· ${g.ativos.length} ativo(s) ▾</small></span><span class="chip ${cor(pS, capS)}">${pc(pCl)} <small>/ teto ${capS}%</small></span></div>${bar(pS, capS, 20)}</div></summary>
      <div style="margin:6px 0 2px 6px">${ativos}<div class="sm mut" style="margin-top:6px">Setor: ${brl(g.val)} (${pc(pCl)} do patrimônio total)${nota}</div></div></details>`;
  }).join('');
  return `<div class="card"><div class="row sp"><h2>${titulo}</h2><span class="chip info">${brl(totCl)} · ${pc(totCl / T * 100)}</span></div>
    <div class="sm mut" style="margin-bottom:8px">Teto do setor ${capS}% · teto por ativo ${capA}% do patrimônio · linha = teto · toque no setor para ver os ativos</div>${body || '<p class="mut sm">Sem posições.</p>'}</div>`;
}
// Carteira no estilo "painel de investidor": resumo no topo, alocação em gráfico, lista de ativos limpa. Nada aqui calcula valuation.
let filtroCl = 'todos';
const custoAt = a => { const q = a.qtd || 0; if (!(q > 0)) return 0; const pm = a.pm > 0 ? a.pm : null; return pm == null ? vAt(a) : q * pm * (a.moeda === 'USD' ? S.fx : 1); };
const sinal = v => (v > 0.004 ? '+' : v < -0.004 ? '−' : '');
const varCls = v => v > 0.004 ? 'up' : v < -0.004 ? 'dn' : 'eq';
function ativoLinha(a, T) {
  const v = vAt(a), c = custoAt(a), r = c > 0 ? (v / c - 1) * 100 : 0, moeda = a.moeda === 'USD' ? 'US$ ' : 'R$ ';
  const un = a.classe === 'tesouro' || a.classe === 'cripto' || a.moeda === 'USD' ? fin(a.qtd, a.classe === 'cripto' ? 8 : 4) : fin(a.qtd, 2);
  return `<div class="ativo" data-at="${esc(a.id)}" role="button" tabindex="0">${logoHTML(a.ticker)}<div class="at-l"><div class="at-t"><b>${esc(a.ticker)}</b></div>
    <div class="at-s">${un} · ${pc(T ? v / T * 100 : 0)} da carteira</div></div>
    <div class="at-r"><b>${brl(v)}</b><span class="at-pill ${varCls(r)}">${c > 0 ? sinal(r) + nf(Math.abs(r), 2) + '%' : '—'}</span></div></div>`;
}
// Detalhe completo do ativo (folha): posição, resultado, valuation do Comitê, proventos recebidos. Só lê campos canônicos.
// ───────── Detalhes da posição (modelo "Detalhes da posição" do BTG Trader, pedido do dono 26/12/2026) ─────────
// Só lê: posição (vAt/custoAt), movimentos da base oficial, lançamentos pendentes, livro de proventos e historico.json.
// Preço médio depois de cada evento: o da fonte (pmApos, ex.: eventos de PM do BTG) ou, se todos os preços anteriores
// forem conhecidos, a média ponderada com custos; senão "sem dado". Nada estimado.
function detEventos(a) {
  const opId = {}; for (const o of S.ops) opId[o.id] = o;
  const M = ((S.dados && S.dados.movimentos) || []).filter(m => lancUp(m.papel) === lancUp(a.ticker)).map(m => (m.ref && opId[m.ref] && !(m.preco > 0) && opId[m.ref].preco > 0 ? { ...m, preco: +opId[m.ref].preco, taxas: m.taxas != null ? m.taxas : (+opId[m.ref].taxas || 0) } : m)).map(m => ({
    data: String(m.data).slice(0, 10), q: (m.tipo === 'venda' ? -Math.abs(+m.qtd || 0) : +m.qtd || 0), tipo: m.tipo === 'incorporacao' ? 'incorporacao' : (m.tipo === 'venda' || +m.qtd < 0 ? 'venda' : 'compra'),
    preco: m.preco > 0 ? +m.preco : (m.total > 0 && m.qtd ? m.total / Math.abs(m.qtd) : null), taxas: +m.taxas || 0, pmApos: m.pmApos > 0 ? +m.pmApos : null, fonte: m.fonte || '', fontePm: m.fontePm || '', oficial: true }));
  const man = {}; for (const x of (S.dados && S.dados.lancManuais) || []) if (x && x.ref) man[x.ref] = x;
  ((S.dados && S.dados.movimentos) || []).forEach((m, i) => { if (m.papel === a.ticker && m.ref && man[m.ref] && !(m.preco > 0)) { const e = M.find(x => x.data === String(m.data).slice(0, 10) && x.q === +m.qtd && !x.preco); if (e) e.preco = +man[m.ref].preco; } });
  for (const o of S.ops) if (lancUp(o.ticker) === lancUp(a.ticker) && !o.aplicado && !o.cancelando && !o.conciliar && !o.erro) M.push({ data: o.data, q: o.tipo === 'venda' ? -Math.abs(+o.qtd) : Math.abs(+o.qtd), tipo: o.tipo, preco: o.preco, taxas: o.taxas || 0, pmApos: null, fonte: 'lançamento pendente deste aparelho', oficial: false });
  M.forEach((e, i) => { e.ord = i; }); M.sort((x, y) => x.data.localeCompare(y.data) || x.ord - y.ord);   // mesmo dia: ordem de execução (extrato / criação), nunca reordena venda × compra
  let qtd = 0, pm = 0, conhecido = true, inicio = null;
  for (const e of M) {
    const q0 = qtd;
    if (e.tipo === 'venda') { qtd = Math.max(0, qtd + e.q); e.liq = e.preco && pm > 0 && conhecido ? (-e.q) * (e.preco - pm) - e.taxas : null; }
    else if (e.tipo === 'incorporacao') { qtd += e.q; conhecido = false; }
    else { if (e.preco && conhecido) pm = (q0 * pm + e.q * e.preco + e.taxas) / (q0 + e.q); else conhecido = false; qtd += e.q; }
    if (e.pmApos) { pm = e.pmApos; conhecido = true; }
    e.qtdApos = Math.round(qtd * 1e8) / 1e8; e.pmCalc = conhecido && qtd > 0 ? pm : null;
    if (q0 <= 1e-9 && qtd > 0) inicio = e.data; if (qtd <= 1e-9) { inicio = null; pm = 0; conhecido = true; }
  }
  let ant = null; for (const e of M) { e.pmDe = ant; ant = e.pmCalc; }
  return { ev: M, inicio };
}
function detEvRow(e, mo) {
  const qf = x => fin(x, 8).replace(/(,\d*?)0+$/, '$1').replace(/,$/, '');
  return `<div class="pe-i"><i></i><div class="pe-c"><div class="row sp"><b>${dBR(e.data)}</b><span class="lselo ${e.tipo === 'venda' ? 'v' : e.tipo === 'incorporacao' ? 'i' : 'c'}">${e.tipo === 'venda' ? 'VENDA' : e.tipo === 'incorporacao' ? 'INCORP.' : 'COMPRA'}</span></div>
      <small>${e.q < 0 ? '−' : '+'}${qf(Math.abs(e.q))} ${e.preco ? 'a ' + mo + nf(e.preco, e.preco < 1 ? 4 : 2) : '· preço sem dado'}${e.taxas ? ' · custos ' + mo + nf(e.taxas, 2) : ''} · fica ${qf(e.qtdApos)}</small>
      <div class="pe-pm">Preço médio ${e.pmCalc != null ? (e.pmDe != null && Math.abs(e.pmDe - e.pmCalc) > 1e-6 ? `${mo}${nf(e.pmDe, 2)} → <b>${mo}${nf(e.pmCalc, 2)}</b>` : `<b>${mo}${nf(e.pmCalc, 2)}</b>`) : '<span class="mut">sem dado</span>'}${e.oficial ? '' : ' <small class="lpend">pendente</small>'}</div></div></div>`;
}
function detIbovDia() {
  const p = HIST && HIST.precos && HIST.precos.IBOV, d = HIST && HIST.dias; if (!p || !d) return null;
  let i = p.length - 1; while (i > 0 && !(p[i] > 0)) i--; let j = i - 1; while (j >= 0 && !(p[j] > 0)) j--;
  return j >= 0 ? { pct: (p[i] / p[j] - 1) * 100, dia: d[i] } : null;
}
function detPosicaoHTML(a, T) {
  const fx = a.moeda === 'USD' ? (S.fx || 0) : 1, mo = a.moeda === 'USD' ? 'US$ ' : 'R$ ';
  const v = vAt(a), c = custoAt(a), res = v - c, rP = c > 0 ? res / c * 100 : null;
  const k = (lb, val, sub) => `<div><span>${lb}</span><b>${val}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
  const brlS = x => `<span class="${varCls(x)}">${sinal(x)}${brl(Math.abs(x))}</span>`, pcX = x => x == null ? '' : `<span class="${varCls(x)}">${sinal(x)}${nf(Math.abs(x), 2)}%</span>`;
  // proventos recebidos (livro único) e 12 meses
  let provTot = 0, prov12 = [];
  try { const LV = livroProv(); if (LV) { const ls = LV.linhas.filter(l => l.papel === a.ticker && l.status === 'recebido'); provTot = ls.reduce((q, l) => q + (l.liquido || 0), 0);
    const lim = addMonths(today(), -12); prov12 = LV.linhas.filter(l => l.papel === a.ticker && (l.pagamento || '') >= lim).sort((x, y) => (y.pagamento || '').localeCompare(x.pagamento || '')); } } catch (e) { /* sem livro */ }
  const E = detEventos(a), ult = E.ev.length ? E.ev[E.ev.length - 1].data : null;
  const dias = E.inicio ? Math.max(0, Math.round((Date.parse(today()) - Date.parse(E.inicio)) / 864e5)) : null;
  let provPos = provTot, provIncerto = !E.inicio && provTot > 0; try { const LV = livroProv(); if (LV && E.inicio) { const ls = LV.linhas.filter(l => l.papel === a.ticker && l.status === 'recebido');
    provPos = ls.filter(l => l.dataCom && l.dataCom >= E.inicio).reduce((q, l) => q + (l.liquido || 0), 0);
    provIncerto = ls.some(l => !l.dataCom && (l.pagamento || '') >= E.inicio); } } catch (e) { /* sem livro */ }   // crédito sem data com depois do início: não dá para saber de qual posição é
  const pmPv = a.qtd > 0 && a.pm > 0 && !provIncerto ? (a.qtd * a.pm * fx - provPos) / (a.qtd * fx) : null;
  const diaV = a.prev > 0 && px(a) > 0 ? a.qtd * (px(a) - a.prev) * fx : null, diaP = a.prev > 0 && px(a) > 0 ? (px(a) / a.prev - 1) * 100 : null, ib = detIbovDia();
  const liq = E.ev.filter(e => e.tipo === 'venda'), liqV = liq.length ? (liq.every(e => e.liq != null) ? liq.reduce((q, e) => q + e.liq * fx, 0) : null) : 0;
  const tot = liqV == null ? null : res + liqV + provTot;
  const qf = x => fin(x, 8).replace(/(,\d*?)0+$/, '$1').replace(/,$/, '');
  const evs = E.ev.slice().reverse();
  const nEv = 5;
  return `<div class="pos-h"><div><span>Preço médio</span><b>${a.pm > 0 ? mo + nf(a.pm, 4) : 'sem dado'}</b></div><div><span>Preço médio c/ proventos</span><b>${pmPv != null ? mo + nf(pmPv, 4) : 'sem dado'}</b></div><div><span>Cotação</span><b>${mo}${nf(px(a) || 0, 2)}</b>${diaP != null ? `<small>${pcX(diaP)} hoje</small>` : '<small>sem variação do dia</small>'}</div></div>
    <h3>Investimento</h3><div class="dkp">${k('Saldo atual', brl(v), pc(T ? v / T * 100 : 0) + ' da carteira')}${k('Valor investido', brl(c), a.pm > 0 ? 'qtd × preço médio' : '')}${k('Quantidade', qf(a.qtd || 0))}${k('Última operação', ult ? dBR(ult) : 'sem dado')}${k('Tempo da posição', dias != null ? dias + ' dia' + (dias === 1 ? '' : 's') : 'sem dado', E.inicio ? 'desde ' + dBR(E.inicio) : '')}${k('Peso na carteira', pc(T ? v / T * 100 : 0))}</div>
    <h3>Resultados da posição</h3><div class="dkp">${k('Resultado do dia', diaV != null ? brlS(diaV) : 'sem dado', diaP != null ? pcX(diaP) : 'sem cotação anterior')}${k('Ibovespa no dia', ib ? pcX(ib.pct) : 'sem dado', ib ? 'fechamento de ' + dBR(ib.dia) : '')}${k('Resultado aberto', brlS(res), pcX(rP))}${k('Proventos da posição', provIncerto && !E.inicio ? 'sem dado' : brl(provPos), provIncerto ? (E.inicio ? 'há crédito sem data com: confira no extrato' : 'sem data de início da posição') : E.inicio ? 'data com desde ' + dBR(E.inicio) : 'recebidos (livro de proventos)')}${k('Resultado com proventos', provIncerto ? 'sem dado' : brlS(res + provPos), provIncerto ? 'proventos sem data com confirmada' : c > 0 ? pcX((res + provPos) / c * 100) : '')}</div>
    <h3>Resultados do ativo</h3><div class="pos-tot"><span>Resultado total</span><b>${tot != null ? brlS(tot) : 'sem dado'}</b></div>
    <div class="pos-l"><div><span>Aberto</span><b>${brlS(res)}</b></div><div><span>Liquidado (vendas)</span><b>${liqV == null ? 'sem dado' : brlS(liqV)}</b></div><div><span>Proventos</span><b>${brl(provTot)}</b></div></div>
    <h3>Dividendos (12 meses)</h3>${prov12.length ? `<div class="pos-dv">${prov12.map(l => `<div class="row sp"><span>${dBR(l.pagamento)} · ${esc(nomeTipo ? nomeTipo(l.tipo) : l.tipo)}${l.status === 'a_receber' ? ' <small class="lpend">a receber</small>' : ''}</span><b>${brl(l.liquido || 0)}</b></div>`).join('')}</div>` : '<p class="sm mut">Nenhum provento deste ativo nos últimos 12 meses.</p>'}
    <h3>Eventos de preço médio</h3>${evs.length ? `<div class="pe" id="peL">${evs.slice(0, nEv).map(e => detEvRow(e, mo)).join('')}</div>${evs.length > nEv ? `<button class="btn ghost block sm" id="peAll">Conferir todos (${evs.length})</button>` : ''}
      <p class="sm mut" style="margin-top:6px">Preço médio depois de cada data: o da corretora quando a fonte traz, ou a média com custos quando todos os preços anteriores são conhecidos. Atual na base: ${a.pm > 0 ? mo + nf(a.pm, 4) : 'sem dado'}.</p>` : '<p class="sm mut">Sem compras com data na base.</p>'}`;
}
function detBind(el, a) {
  const b = $('#peAll', el); if (!b) return;
  b.onclick = () => { const mo = a.moeda === 'USD' ? 'US$ ' : 'R$ '; $('#peL', el).innerHTML = detEventos(a).ev.slice().reverse().map(e => detEvRow(e, mo)).join(''); b.remove(); };
}
// Página completa da ação (pedido do dono, 26/12/2026): módulo pagina_acao.js carregado sob demanda no primeiro toque
let paCarga = null;
function abrirPaginaAcao(a) {
  const sx = $('#sheet'); if (sx && !sx.hidden) { const x = $('[data-x]', sx); if (x) x.click(); }   // fecha o detalhe: a página abre no lugar dele
  const H = { getJSON, nf, brl, esc, F, KV, KP, S, sheet, pgAbrir, logoHTML, perfilHTML, perfisCarregar: carregarPerfis, donutSVG, $, $$, navPush, comiteHTML: x => `<div style="margin:0 0 6px">${badgeHTML(x)}</div>${pesosHTML(x)}${valHTML(x)}` };
  if (window.PaginaAcao) return PaginaAcao.abrir(a, H);
  if (!paCarga) paCarga = new Promise((ok, erro) => { const s = document.createElement('script'); s.src = 'pagina_acao.js'; s.onload = ok; s.onerror = () => { paCarga = null; erro(new Error('falha ao carregar')); }; document.head.appendChild(s); });
  const passo = voltarPilha.length, tk = abrirPaginaAcao.tk = (abrirPaginaAcao.tk || 0) + 1;   // voltar ou outro toque durante a carga cancela esta abertura
  paCarga.then(() => { if (abrirPaginaAcao.tk === tk && voltarPilha.length === passo) PaginaAcao.abrir(a, H); }).catch(() => toast('Sem conexão para abrir a página completa. Tente de novo.'));
}
function abrirAtivo(id) {
  const a = S.ativos.find(k => k.id === id); if (!a) return;
  const T = resumo().total || 0;
  const nomeCl = (S.classes.find(k => k.id === a.classe) || {}).nome || a.classe;
  const k = (lb, val, sub) => `<div><span>${lb}</span><b>${val}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
  let val = '';
  if ((isAcao(a) || isFII(a)) && a.val && !a.radar) {
    const f = F(a);
    val = f.v2 ? `<h3>Valuation do Comitê</h3><div class="dkp">${k('Nota', f.nota)}${isAcao(a) ? k('Preço-teto', f.tetoV2, 'preço-base ' + f.preco) + k('Valor justo', f.justoV2, 'faixa ' + f.faixa) + k('Retorno implícito', f.rImp, 'Ke ' + f.keV2) + k('Confiança', f.conf, f.verAnt ? 'antes: ' + f.verAnt : '') : k('Preço de conforto', f.conforto, 'preço-base ' + f.preco) + k(f.rImpLb, f.rImp, 'sobra ' + f.spread) + k('Fator no aporte', f.fator) + k('P/VP real', f.pvp, 'VP/cota ' + f.vp)}</div>${v2HTML(a)}` : `<h3>Valuation do Comitê</h3><div class="dkp">${k('Nota', f.nota)}${k('Preço-teto', f.teto, 'preço-base ' + f.preco)}${isAcao(a) ? k('DCF (justo)', f.dcf, 'máx. compra ' + f.max) + k('P/L · P/VP', f.pl + ' · ' + f.pvp) + k('Bazin', f.bazin, 'DY 12m ' + f.dy) + k('Graham', f.graham, 'ROE 12m ' + f.roe12) : k('P/VP real', f.pvp, 'VP/cota ' + f.vp) + k('Valor justo', f.dcf, 'máx. compra ' + f.max) + k('Yield recorrente', f.dyRec, 'pago ' + f.dyPago) + k('Cobertura', f.cob, 'vacância ' + f.vac)}</div>`;
  }
  const body = `<div class="dh">${logoHTML(a.ticker, 'lg')}<div><b>${esc(a.ticker)}</b><small>${esc(nomeCl)}${a.setor && a.setor !== '—' ? ' · ' + esc(a.setor) : ''}</small></div><div style="margin-left:auto">${badgeHTML(a)}</div></div>
    ${perfilHTML(a.ticker)}
    ${detPosicaoHTML(a, T)}
    ${pesosHTML(a)}${val}${valHTML(a)}${temPagina(a) ? `<button class="btn block" data-pagacao style="margin-top:10px">Página completa ${a.classe === 'cripto' ? 'do Bitcoin' : a.classe === 'etfs' ? 'do ETF' : isFII(a) ? 'do FII' : 'da ação'} ›</button>` : ''}`;
  const sh = sheet('Detalhes da posição', body, null); detBind(sh, a);
  const bp = $('[data-pagacao]', sh); if (bp) bp.onclick = () => abrirPaginaAcao(a);
}
// ───────── Carteira em abas no topo (estilo painel de investidor, pedido do dono 26/12/2026) ─────────
// Resumo · Posições · Rentabilidade · Patrimônio (+ atalhos para Proventos e Análise/Cerrado). Nada aqui calcula valuation:
// só lê a.val/a.pesos (Comitê), vAt() (posição) e os módulos Rentab (historico.json) e ProvCarteira (livro de proventos).
const IC2 = {
  resumo: 'M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-3H4zM14 7h6V4h-6z', posicoes: 'M4 6h16M4 12h16M4 18h10',
  rent: 'M3 17l6-6 4 4 8-8M15 7h6v6', patr: 'M12 3a9 9 0 1 0 9 9h-9zM15 3.5A9 9 0 0 1 20.5 9H15z',
  lanc: 'M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4', mais: 'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z',
  prov: TABS[1][1], anal: TABS[3][1]
};
const SUBC = [['resumo', 'Resumo'], ['posicoes', 'Posições'], ['rent', 'Rentabilidade'], ['patr', 'Patrimônio'], ['lanc', 'Lançamentos'], ['mais', 'Mais']];
let subC = (() => { try { return localStorage.getItem('hpp_subc') || 'resumo'; } catch (e) { return 'resumo'; } })();
if (!SUBC.some(s => s[0] === subC && s[2] == null)) subC = 'resumo';
// Voltar do celular: cada tela "aberta por cima" (classe na rosca, tabela da classe) empilha um passo no histórico
const voltarPilha = [];
// valido (opcional): entrada que ficou para trás (troca de vista, grupo que sumiu) é pulada e o voltar segue para a anterior
function navPush(fn, valido, descartar) { if (valido) fn.valido = valido; if (descartar) fn.descartar = descartar; try { history.pushState({ hpp: voltarPilha.length + 1 }, ''); } catch (e) { /* sem histórico */ } voltarPilha.push(fn); }
const navVale = f => { if (!f.valido || f.valido()) return true; try { if (f.descartar) f.descartar(); } catch (e) { /* nada */ } return false; };
function navBack() {
  if (history.state && history.state.hpp && voltarPilha.length) history.back();
  else { let f = voltarPilha.pop(); while (f && !navVale(f)) f = voltarPilha.pop(); if (f) f(); }
}
window.addEventListener('popstate', () => { const f = voltarPilha.pop(); if (!f) return; if (navVale(f)) return f(); if (voltarPilha.length && history.state && history.state.hpp) history.back(); });

function subNavHTML() {
  return `<div class="stw"><div class="stabs" role="tablist">${SUBC.map(([k, n, g]) => `<button role="tab" data-sc="${k}"${g != null ? ` data-go2="${g}"` : ''} class="${k === subC ? 'on' : ''}" aria-selected="${k === subC}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC2[k]}"/></svg><span>${n}</span></button>`).join('')}</div><button class="st-plus" aria-label="Lançar compra ou venda">${svgI('plus', '')}</button></div>`;
}
function r1() {
  $('#t1').innerHTML = subNavHTML() + '<div id="c1"></div>';
  $$('#t1 [data-sc]').forEach(b => b.onclick = () => { if (b.dataset.go2) return go(+b.dataset.go2); subIr(b.dataset.sc); });
  $('#t1 .st-plus').onclick = () => lancSheet('');
  stCentrar(); rSub();
}
function stCentrar() { const sc = $('#t1 .stabs'), on = sc && $('.on', sc); if (on) sc.scrollLeft = Math.max(0, on.offsetLeft - (sc.clientWidth - on.offsetWidth) / 2); }
function subIr(k) {
  subC = k; try { localStorage.setItem('hpp_subc', k); } catch (e) { /* sem storage */ }
  $$('#t1 [data-sc]').forEach(b => { const on = b.dataset.sc === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
  stCentrar(); rSub(); window.scrollTo(0, 0);
}
function rSub() {
  const el = $('#c1'); if (!el) return;
  ({ resumo: rResumo, posicoes: rPos, rent: rRent, patr: rPatr, lanc: rLanc, mais: rMais }[subC] || rResumo)(el);
  const f = $('.sub-in', el) || el.firstElementChild; if (f) { f.classList.remove('sub-in'); void f.offsetWidth; f.classList.add('sub-in'); }
}

// ── cartões escuros deslizantes do topo ──
function heroDots(n = 3) { return `<div class="hdots" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>`; }
function heroBind() {
  const c = $('#hcar'); if (!c) return; const dots = $$('.hdots i');
  c.addEventListener('scroll', () => { const w = (c.firstElementChild ? c.firstElementChild.offsetWidth : 1) + 12, i = Math.round(c.scrollLeft / w); dots.forEach((d, k) => d.classList.toggle('on', k === i)); }, { passive: true });
}
const pcS = (v, d = 2) => v == null || !Number.isFinite(v) ? '—' : sinal(v) + nf(Math.abs(v), d) + '%';
function heroExtras() {
  const RT = rentRes(), X = provResumo12();
  const rentC = RT && RT.total ? `<div class="row sp"><span class="lbl">Rentabilidade desde ${dBR(RT.inicio)}</span></div>
      <div class="big ${varCls(RT.total.carteira)}">${pcS(RT.total.carteira)}</div>
      <div class="kpis"><div><span>CDI</span><b>${pcS(RT.total.CDI)}</b></div><div><span>IPCA</span><b>${pcS(RT.total.IPCA)}</b></div><div><span>Ibovespa</span><b>${pcS(RT.total.IBOV)}</b></div></div>
      <p class="upd">Sem contar aporte como ganho · ${RT.incluidos.length} ativos com histórico de compras</p>`
    : `<div class="row sp"><span class="lbl">Rentabilidade</span></div><div class="big" style="font-size:1.4rem">${HIST_EST === 'carregando' ? 'Carregando histórico…' : 'sem dado'}</div><p class="upd">${HIST_EST === 'carregando' ? 'Buscando preços e índices.' : 'O histórico de preços (historico.json) ainda não foi publicado pelo robô.'}</p>`;
  const provC = X ? `<div class="row sp"><span class="lbl">Proventos nos últimos 12 meses</span></div>
      <div class="big">${brl(X.recebido12m).replace(/,(\d+)$/, '<span class="cents">,$1</span>')}</div>
      <div class="kpis"><div><span>A receber</span><b style="color:var(--hero-gold)">${brl(X.aReceber)}</b></div><div><span>Média mensal</span><b>${brl(X.mediaMensal)}</b></div><div><span>Yield on Cost</span><b>${X.yoc != null ? nf(X.yoc, 2) + '%' : '—'}</b></div></div>
      <p class="upd">Valores líquidos · aba Proventos para o detalhe</p>`
    : `<div class="row sp"><span class="lbl">Proventos</span></div><div class="big" style="font-size:1.4rem">Carregando…</div>`;
  return `<div class="card hero2 hc">${rentC}</div><div class="card hero2 hc">${provC}</div>`;
}
function provResumo12() {
  try { const LV = livroProv(); if (!LV) return null; return PC.resumir(LV, { hoje: PR ? PR.hojeBR() : today(), classe: 'todos', periodo: '12m', ativos: S.dados.posOficial, movimentos: S.dados.movimentos || [] }); } catch (e) { return null; }
}

// ── histórico de preços e índices (historico.json, robô diário) → Rentab.calcular ──
let HIST = null, HIST_EST = 'carregando', RT_CACHE = { k: null, v: null };
async function carregarHistorico() {
  try { const r = await fetch('historico.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); const j = await r.json(); if (j && Array.isArray(j.dias)) { HIST = j; HIST_EST = 'ok'; } else HIST_EST = 'ausente'; }
  catch (e) { HIST_EST = HIST ? 'ok' : 'ausente'; }
  RT_CACHE.k = null; if (tab === 0) rSub();
}
function rentRes() {
  const RB = (typeof window !== 'undefined' && window.Rentab) || null;
  if (!RB || !HIST || !S.dados || !Array.isArray(S.dados.movimentos)) return null;
  let prov = [];
  try { const LV = livroProv(); if (LV) prov = LV.linhas.filter(l => l.status === 'recebido' && l.qtdConfirmada !== false && l.pagamento).map(l => ({ data: l.pagamento, papel: l.papel, valor: l.liquido })); } catch (e) { /* sem livro */ }
  const k = [HIST.versao, S.dados.versao, prov.length].join('|');
  if (RT_CACHE.k === k) return RT_CACHE.v;
  let v = null;
  try { v = RB.calcular({ historico: HIST, movimentos: S.dados.movimentos, ativos: S.dados.posOficial || S.ativos, proventos: prov }); } catch (e) { console.error('Rentab', e); v = null; }
  RT_CACHE = { k, v }; return v;
}

// ── ícones por classe (cards de Posições e pílulas) ──
const CL_IC = {
  acoes: 'M4 20V10M10 20V4M16 20v-8M22 20H2', fiis: 'M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6', etfs: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  tesouro: 'M3 10h18L12 4zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18', cripto: 'M9 6v12M9 6h5a3 3 0 0 1 0 6H9h6a3 3 0 0 1 0 6H9M11 4v2M11 18v2', caixa: 'M3 7h18v12H3zM16 13h2M3 10h18'
};
const clIco = (id, cls = 'cl-ic') => `<span class="${cls}" style="--c:${COR[id] || '#888'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${CL_IC[id] || CL_IC.caixa}"/></svg></span>`;

// ───────── POSIÇÕES ─────────
let posCl = null, posFil = { comprar: false };
const posSort = {};
function rPos(el) {
  if (posCl && !S.ativos.some(a => a.classe === posCl && a.qtd > 0)) posCl = null;
  if (posCl) return rTabela(el);
  const R = resumo(), T = R.total || 0, inv = S.ativos.filter(a => a.classe !== 'caixa' && a.qtd > 0);
  const aplicado = inv.reduce((s, a) => s + custoAt(a), 0), valorInv = inv.reduce((s, a) => s + vAt(a), 0), res = valorInv - aplicado, resP = aplicado > 0 ? res / aplicado * 100 : 0;
  const dia = diaRet(T);
  const ord = ['acoes', 'fiis', 'etfs', 'tesouro', 'cripto'];
  const cards = ord.filter(id => inv.some(a => a.classe === id)).map(id => {
    const x = R.byId[id], ats = inv.filter(a => a.classe === id), c = ats.reduce((s, a) => s + custoAt(a), 0), v = ats.reduce((s, a) => s + vAt(a), 0), r = c > 0 ? (v / c - 1) * 100 : 0;
    const meta = x.c.meta, at = x.pct;
    return `<button class="card clc" data-pcl="${id}">${clIco(id)}<span class="clc-b"><span class="clc-t"><b>${esc(x.c.nome)}</b><small>${ats.length} ativo${ats.length > 1 ? 's' : ''}</small></span>
      <span class="clc-g"><span><small>Valor</small><b>${brl(v)}</b></span><span><small>Rentabilidade</small><b class="${varCls(r)}">${pcS(r)}</b></span><span><small>Atual / meta</small><b>${pc(at)} <i class="mut">/ ${nf(meta, 0)}%</i></b></span></span>
      <span class="clc-bar"><i style="width:${clamp(at / Math.max(meta, at, 1) * 100, 0, 100)}%;background:${COR[id]}"></i><u style="left:${clamp(meta / Math.max(meta, at, 1) * 100, 0, 100)}%"></u></span></span><span class="alr-c">›</span></button>`;
  }).join('');
  const cx = R.byId.caixa ? R.byId.caixa.val : 0;
  el.innerHTML = `<div class="sub-in"><div class="hcar" id="hcar">
      <div class="card hero2 hc"><div class="row sp"><span class="lbl">Patrimônio total</span></div><div class="big">${brl(T).replace(/,(\d+)$/, '<span class="cents">,$1</span>')}</div>
        <div class="kpis"><div><span>Investido</span><b>${brl(aplicado)}</b></div><div><span>Resultado</span><b class="${varCls(res)}">${sinal(res)}${brl(Math.abs(res))}</b><small class="${varCls(res)}">${pcS(resP)}</small></div><div><span>Hoje</span>${dia.ok ? `<b class="${varCls(dia.v)}">${sinal(dia.v)}${brl(Math.abs(dia.v))}</b><small class="${varCls(dia.v)}">${pcS(dia.p)}</small>` : '<b class="mut">sem dado</b><small class="mut">sem fechamento anterior</small>'}</div></div></div>
      ${heroExtras()}</div>${heroDots()}
    <div class="row sp pos-h"><h2>Meus ativos <span class="mut">(${inv.length})</span></h2></div>
    <div class="row pos-bt"><button class="btn sm dark" id="pMeta">${svgI('edit')} Configurar % ideal</button><button class="btn ghost sm" id="pAdd">${svgI('plus')} Adicionar ativo</button></div>
    ${metasDonoAtivas() ? '<p class="sm" style="color:var(--gold);margin:6px 2px 0">% ideal ajustado neste aparelho (diferente da política). Toque em Configurar % ideal para ver ou restaurar.</p>' : ''}
    ${cards}
    ${cx > 0 ? `<div class="card clc st">${clIco('caixa')}<span class="clc-b"><span class="clc-t"><b>Caixa / Trânsito</b><small>munição do próximo aporte</small></span></span><b>${brl(cx)}</b></div>` : ''}</div>`;
  heroBind();
  $$('[data-pcl]', el).forEach(b => b.onclick = () => posIr(b.dataset.pcl));
  $('#pMeta', el).onclick = abrirMetas; $('#pAdd', el).onclick = () => lancSheet('');
}
function posIr(id) { if (!posCl) navPush(() => { posCl = null; if (tab === 0 && subC === 'posicoes') rSub(); }); posCl = id; rSub(); window.scrollTo(0, 0); }

// ── colunas da tabela (as que não têm fonte na base aparecem como "sem dado", nunca estimadas) ──
const grupoCl = id => id === 'acoes' ? 'acoes' : id === 'fiis' ? 'fiis' : 'outros';
const comprarSim = a => /^(COMPRAR|APORTE FIXO)/.test(a.badge || '');
function provPorPapel() {
  const out = {};
  try {
    const LV = livroProv(); if (!LV) return out;
    for (const l of LV.linhas) {
      if (l.qtdConfirmada === false) continue; const o = out[l.papel] || (out[l.papel] = { rec: 0, ult: null, ultData: '' });
      if (l.status === 'recebido') { o.rec += l.liquido || 0; if ((l.pagamento || '') > o.ultData) { o.ultData = l.pagamento; o.ult = l.porUnidade; } }
    }
    const X = PC.resumir(LV, { hoje: PR ? PR.hojeBR() : today(), classe: 'todos', periodo: '12m', ativos: S.dados.posOficial, movimentos: S.dados.movimentos || [] });
    for (const a of X.porAtivo) (out[a.papel] || (out[a.papel] = { rec: 0, ult: null })).yoc = a.yoc;
  } catch (e) { /* livro indisponível */ }
  return out;
}
const SEM = null;   // coluna sem fonte na base
const COLS = [
  { k: 'qtd', n: 'Quantidade', g: 'acoes fiis outros', v: a => a.qtd, f: (x, a) => fin(x, a.classe === 'cripto' ? 8 : a.classe === 'tesouro' || a.moeda === 'USD' ? 4 : 2) },
  { k: 'saldo', n: 'Saldo', g: 'acoes fiis outros', v: a => vAt(a), f: x => brl(x) },
  { k: 'pm', n: 'Preço médio', g: 'acoes fiis outros', v: a => a.pm > 0 ? a.pm : null, f: (x, a) => (a.moeda === 'USD' ? 'US$ ' : 'R$ ') + nf(x, 2) },
  { k: 'preco', n: 'Preço atual', g: 'acoes fiis outros', v: a => px(a) || null, f: (x, a) => (a.moeda === 'USD' ? 'US$ ' : 'R$ ') + nf(x, 2) },
  { k: 'var', n: 'Variação', g: 'acoes fiis outros', v: a => { const c = custoAt(a); return c > 0 ? (vAt(a) / c - 1) * 100 : null; }, f: x => `<span class="vpill ${varCls(x)}">${x > 0.004 ? '▲' : x < -0.004 ? '▼' : '•'} ${nf(Math.abs(x), 2)}%</span>` },
  { k: 'rent', n: 'Resultado', g: 'acoes fiis outros', v: a => { const c = custoAt(a); return c > 0 ? vAt(a) - c : null; }, f: x => `<span class="${varCls(x)}">${sinal(x)}${brl(Math.abs(x))}</span>`, off: 1 },
  { k: 'dy', n: 'DY', g: 'acoes fiis', v: a => isFII(a) ? KV(a).dyPago : KV(a).dy, f: x => nf(x, 2) + '%' },
  { k: 'yoc', n: 'Yield on cost', g: 'acoes fiis', v: (a, C) => (C.prov[a.ticker] || {}).yoc, f: x => nf(x, 2) + '%' },
  { k: 'pl', n: 'P/L', g: 'acoes', v: a => KV(a).pl, f: x => nf(x, 1) },
  { k: 'pvp', n: 'P/VP', g: 'acoes fiis', v: a => KV(a).pvp, f: x => nf(x, 2), off: 'acoes' },
  { k: 'pcart', n: '% carteira', g: 'acoes fiis outros', v: (a, C) => C.T ? vAt(a) / C.T * 100 : null, f: x => pc(x) },
  { k: 'pideal', n: '% ideal', g: 'acoes fiis outros', v: a => a.pesos && a.pesos.carteiraAlvo != null ? a.pesos.carteiraAlvo : null, f: x => pc(x) },
  { k: 'comprar', n: 'Comprar', g: 'acoes fiis outros', v: a => a.badge ? (comprarSim(a) ? 1 : 0) : null, f: x => `<span class="yn ${x ? 'y' : 'n'}">${x ? 'Sim' : 'Não'}</span>` },
  { k: 'nota', n: 'Minha nota', g: 'acoes fiis', v: a => a.nota, f: (x, a) => nf(x, 1) + '/' + (a.notaMax || 10), off: 1 },
  { k: 'graham', n: 'Graham', g: 'acoes', v: a => KV(a).graham, f: x => brl(x), off: 1 },
  { k: 'bazin', n: 'Bazin', g: 'acoes', v: a => KV(a).bazin, f: x => brl(x), off: 1 },
  { k: 'teto', n: 'Preço-teto / conforto', g: 'acoes fiis', v: a => tetoTela(a), f: x => brl(x), off: 1 },
  { k: 'provRec', n: 'Proventos recebidos', g: 'acoes fiis', v: (a, C) => (C.prov[a.ticker] || {}).rec || null, f: x => brl(x), off: 1 },
  { k: 'roe', n: 'ROE 12m', g: 'acoes', v: a => KP(a).roe12m != null ? KP(a).roe12m * 100 : null, f: x => nf(x, 1) + '%', off: 1 },
  { k: 'payout', n: 'Payout', g: 'acoes', sem: 1 }, { k: 'margens', n: 'Margens', g: 'acoes', sem: 1 }, { k: 'cagr', n: 'CAGR 5 anos', g: 'acoes', sem: 1 },
  { k: 'ultRend', n: 'Último rendimento', g: 'fiis', v: (a, C) => (C.prov[a.ticker] || {}).ult, f: x => 'R$ ' + nf(x, 2), off: 1 },
  { k: 'vacancia', n: 'Vacância', g: 'fiis', v: a => KV(a).vacancia, f: x => nf(x, 1) + '%', off: 1 },
  { k: 'vp', n: 'VP por cota', g: 'fiis', v: a => KP(a).vp, f: x => brl(x), off: 1 },
  { k: 'segmento', n: 'Segmento', g: 'fiis', v: a => a.setor && a.setor !== '—' ? a.setor : null, f: x => esc(x), txt: 1, off: 1 },
  { k: 'tipo', n: 'Tipo', g: 'fiis', v: a => tipoFII(a), f: x => esc(x), txt: 1, off: 1 },
  { k: 'cotistas', n: 'Nº de cotistas', g: 'fiis', sem: 1 }, { k: 'cotas', n: 'Cotas emitidas', g: 'fiis', sem: 1 }, { k: 'dy5', n: 'DY médio 5 anos', g: 'fiis', sem: 1 }
];
const colsDoGrupo = g => COLS.filter(c => c.g.split(' ').includes(g));
const colsPadrao = g => colsDoGrupo(g).filter(c => !c.sem && !(c.off === 1 || c.off === g)).map(c => c.k);
function colsAtivas(g) { try { const s = JSON.parse(localStorage.getItem('hpp_cols_' + g) || 'null'); if (Array.isArray(s) && s.length) return s.filter(k => colsDoGrupo(g).some(c => c.k === k && !c.sem)); } catch (e) { /* padrão */ } return colsPadrao(g); }

function rTabela(el) {
  const R = resumo(), T = R.total || 0, g = grupoCl(posCl), x = R.byId[posCl];
  const C = { T, prov: provPorPapel() };
  const cols = colsAtivas(g).map(k => COLS.find(c => c.k === k)).filter(Boolean);
  let ats = S.ativos.filter(a => a.classe === posCl && a.qtd > 0);
  if (posFil.comprar) ats = ats.filter(comprarSim);
  const so = posSort[posCl] || { k: 'saldo', d: -1 };
  const val = (a, c) => { const v = c.v(a, C); return v == null || (typeof v === 'number' && !Number.isFinite(v)) ? null : v; };
  ats.sort((a, b) => {
    if (so.k === 'ativo') return so.d * a.ticker.localeCompare(b.ticker);
    const c = COLS.find(k => k.k === so.k) || COLS[1], va = val(a, c), vb = val(b, c);
    if (va == null && vb == null) return 0; if (va == null) return 1; if (vb == null) return -1;
    return so.d * (c.txt ? String(va).localeCompare(String(vb)) : va - vb);
  });
  const th = (k, n) => `<th data-so="${k}" class="${so.k === k ? 'on' : ''}" aria-sort="${so.k === k ? (so.d > 0 ? 'ascending' : 'descending') : 'none'}">${n}<i>${so.k === k ? (so.d > 0 ? '▲' : '▼') : '↕'}</i></th>`;
  const ord = ['acoes', 'fiis', 'etfs', 'tesouro', 'cripto'].filter(id => S.ativos.some(a => a.classe === id && a.qtd > 0));
  const tot = ats.reduce((s, a) => s + vAt(a), 0);
  el.innerHTML = `<div class="sub-in">
    <div class="al-h"><button class="al-back" id="tbBack" aria-label="Voltar para Posições">‹ Posições</button><span class="sm mut">${ats.length} ativo${ats.length > 1 ? 's' : ''} · ${brl(tot)}</span></div>
    <div class="cpills">${ord.map(id => `<button data-tcl="${id}" class="${id === posCl ? 'on' : ''}">${clIco(id, 'cp-ic')}${esc((R.byId[id] || { c: { nome: id } }).c.nome)}</button>`).join('')}</div>
    <div class="card tbc"><div class="tbw"><table class="tb"><thead><tr>${th('ativo', 'Ativo')}${cols.map(c => th(c.k, c.n)).join('')}<th class="mn" aria-label="Opções"></th></tr></thead>
      <tbody>${ats.map(a => `<tr data-at="${esc(a.id)}"><td class="fx">${logoHTML(a.ticker, 'sm')}<b>${esc(a.ticker)}</b></td>${cols.map(c => { const v = val(a, c); return `<td>${v == null ? '<span class="mut">—</span>' : c.f(v, a)}</td>`; }).join('')}<td class="mn"><button data-mn="${esc(a.id)}" aria-label="Opções de ${esc(a.ticker)}">⋮</button></td></tr>`).join('') || `<tr><td class="fx mut">Nenhum ativo${posFil.comprar ? ' com Comprar = Sim' : ''}</td></tr>`}</tbody></table></div>
      ${posCl === 'etfs' ? '<button class="btn ghost block sm" id="tbExt" style="margin:8px 0">Ver por dentro dos ETFs: países e as 50 maiores empresas</button>' : ''}
      <p class="sm mut tb-n">Toque no título da coluna para ordenar · deslize para o lado · ${posFil.comprar ? '<b>filtro: só Comprar = Sim</b>' : 'toque no ativo para o detalhe'}</p></div>
    <div class="tbar">${[['info', 'Info', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5.5M12 7.6v.01'], ['graf', 'Gráfico', IC2.patr], ['ideal', 'Ideal', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11v2'], ['fil', 'Filtros', 'M4 6h16M7 12h10M10 18h4'], ['col', 'Colunas', 'M4 5h4v14H4zM10 5h4v14h-4zM16 5h4v14h-4z']].map(([k, n, d]) => `<button data-tb="${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${n}</button>`).join('')}</div></div>`;
  $('#tbBack', el).onclick = navBack;
  { const bx = $('#tbExt', el); if (bx) bx.onclick = () => { const v0 = patrV; navPush(() => { patrV = v0; subIr('posicoes'); }); patrV = 'ext'; extNav.g = 'ACOES'; extNav.p = null; subIr('patr'); window.scrollTo(0, 0); }; }
  $$('[data-tcl]', el).forEach(b => b.onclick = () => { posCl = b.dataset.tcl; rSub(); });
  $$('th[data-so]', el).forEach(h => h.onclick = () => { const k = h.dataset.so, o = posSort[posCl] || { k: 'saldo', d: -1 }; posSort[posCl] = { k, d: o.k === k ? -o.d : (k === 'ativo' || (COLS.find(c => c.k === k) || {}).txt ? 1 : -1) }; rSub(); });
  $$('tr[data-at]', el).forEach(r => r.onclick = e => { if (e.target.closest('[data-mn]')) return; abrirAtivo(r.dataset.at); });
  $$('[data-mn]', el).forEach(b => b.onclick = () => menuAtivo(b.dataset.mn));
  $$('[data-tb]', el).forEach(b => b.onclick = () => ({ info: tbInfo, graf: tbGraf, ideal: tbIdeal, fil: tbFil, col: tbCols }[b.dataset.tb])());
}
function menuAtivo(id) {
  const a = S.ativos.find(k => k.id === id); if (!a) return;
  sheet(a.ticker, `<div class="mnl"><button data-m="det">${svgI('info')} Ver detalhe completo</button><button data-m="lanc">${svgI('plus')} Lançar compra/venda de ${esc(a.ticker)}</button>${temPagina(a) ? `<button data-m="cer">${svgI('ok')} Ver a página completa</button>` : ''}</div>`, null);
  const sh = $('#sheet'), fecha = () => { const x = $('[data-x]', sh); if (x) x.click(); };
  $$('[data-m]', sh).forEach(b => b.onclick = () => { const m = b.dataset.m; fecha(); setTimeout(() => m === 'det' ? abrirAtivo(id) : m === 'lanc' ? lancSheet(a.ticker) : (go(3), setTimeout(() => abrirPaginaAcao(a), 120)), 230); });
}
function tbInfo() {
  const R = resumo(), x = R.byId[posCl], ats = S.ativos.filter(a => a.classe === posCl && a.qtd > 0), c = ats.reduce((s, a) => s + custoAt(a), 0), v = ats.reduce((s, a) => s + vAt(a), 0), RT = rentRes();
  let r12 = null; try { const s12 = RT && RT.porClasse && RT.porClasse[posCl] ? window.Rentab.serie(RT, '12m', posCl) : null; r12 = s12 && s12.total ? s12.total.carteira : null; } catch (e) { r12 = null; }
  const k = (lb, val, sub) => `<div><span>${lb}</span><b>${val}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
  sheet('Informações · ' + x.c.nome, `<div class="dkp">${k('Valor', brl(v), ats.length + ' ativo(s)')}${k('Rentabilidade', `<span class="${varCls(v - c)}">${pcS(c > 0 ? (v / c - 1) * 100 : null)}</span>`, 'sobre ' + brl(c) + ' investidos')}${k('Variação 12 meses', r12 != null ? `<span class="${varCls(r12)}">${pcS(r12)}</span>` : 'sem dado', r12 != null ? 'sem contar aporte' : 'precisa do histórico de preços')}${k('% atual', pc(x.pct), 'da carteira')}${k('% meta', nf(x.c.meta, 0) + '%', `banda ${nf(x.c.min, 0)}% – ${nf(x.c.max, 0)}%`)}${k('Situação', stTxt(x.st))}</div>`, null);
}
function tbGraf() {
  const R = resumo(), { it, tc } = alocItens(R, posCl);
  sheet('Gráfico · ' + R.byId[posCl].c.nome, `<div id="dnTb"></div>`, null);
  dnMontar('dnTb', it.map(x => ({ k: x.k, nome: x.a.ticker, val: x.val, cor: x.cor, logo: x.a.ticker, sub: pc(x.pT) + ' da carteira' })), { titulo: R.byId[posCl].c.nome, total: tc });
}
function tbIdeal() {
  const ats = S.ativos.filter(a => a.classe === posCl && a.qtd > 0), T = resumo().total || 1;
  const L = ats.map(a => ({ a, at: vAt(a) / T * 100, id: a.pesos && a.pesos.carteiraAlvo != null ? a.pesos.carteiraAlvo : null })).sort((p, q) => (q.id || 0) - (p.id || 0));
  const mx = Math.max(1, ...L.map(l => Math.max(l.at, l.id || 0)));
  sheet('% atual × % ideal', `<p class="sm mut" style="margin-top:0">% ideal = peso-alvo do Comitê na carteira (consenso). Barra cheia = atual · traço = ideal.</p>${L.map(l => `<div class="idl">${logoHTML(l.a.ticker, 'sm')}<div><div class="row sp"><b>${esc(l.a.ticker)}</b><span class="sm">${pc(l.at)} <span class="mut">/ ${l.id != null ? pc(l.id) : 'sem dado'}</span></span></div><div class="idb"><i style="width:${l.at / mx * 100}%"></i>${l.id != null ? `<u style="left:${l.id / mx * 100}%"></u>` : ''}</div></div></div>`).join('')}`, null);
}
function tbFil() {
  sheet('Filtros', `<label class="sw"><input type="checkbox" id="fCp"${posFil.comprar ? ' checked' : ''}><span>Mostrar só os ativos com <b>Comprar = Sim</b></span></label>
    <p class="sm mut">"Comprar = Sim" vem do Comitê (selo COMPRAR ou APORTE FIXO). A ordem da tabela muda tocando no título da coluna.</p>
    <button class="btn ghost block sm" id="fCols">Customizar colunas</button>`, sh => { posFil.comprar = $('#fCp', sh).checked; setTimeout(rSub, 0); });
  const b = $('#fCols'); if (b) b.onclick = () => { $('#sheet [data-x]').click(); setTimeout(tbCols, 230); };
}
function tbCols() {
  const g = grupoCl(posCl), on = new Set(colsAtivas(g));
  const lin = c => `<label class="sw${c.sem ? ' dis' : ''}"><input type="checkbox" data-ck="${c.k}"${on.has(c.k) ? ' checked' : ''}${c.sem ? ' disabled' : ''}><span>${esc(c.n)}${c.sem ? ' <small class="mut">sem dado na base</small>' : ''}</span></label>`;
  sheet('Customizar colunas', `<p class="sm mut" style="margin-top:0">${g === 'acoes' ? 'Ações' : g === 'fiis' ? 'FIIs' : 'Internacional, Renda Fixa e Bitcoin'}. Colunas "sem dado" ficam desligadas até existir fonte oficial.</p>${colsDoGrupo(g).map(lin).join('')}<button class="btn ghost block sm" id="cRst" style="margin-top:8px">Restaurar padrão</button>`, sh => {
    const ks = $$('[data-ck]', sh).filter(i => i.checked && !i.disabled).map(i => i.dataset.ck);
    try { localStorage.setItem('hpp_cols_' + g, JSON.stringify(ks.length ? ks : colsPadrao(g))); } catch (e) { /* sem storage */ }
    setTimeout(rSub, 0);
  });
  const r = $('#cRst'); if (r) r.onclick = () => { const p = new Set(colsPadrao(g)); $$('#sheet [data-ck]').forEach(i => i.checked = p.has(i.dataset.ck)); };
}

// ── Configurar % ideal (metas por classe): − / +, total 100%, Salvar. Vale neste aparelho, por cima da base. ──
function metasDonoAtivas() { return !!(S.metasDono && Object.keys(S.metasDono).length); }
function aplicarMetasDono() {
  if (!metasDonoAtivas()) return;
  for (const c of S.classes) { const m = S.metasDono[c.id]; if (m == null) continue; c.meta = m; if (m < c.min) c.min = Math.max(0, m - 5); if (m > c.max) c.max = m + 5; }
}
function abrirMetas() {
  const cls = S.classes.filter(c => c.id !== 'caixa'), M = Object.fromEntries(cls.map(c => [c.id, +c.meta || 0]));
  const linha = c => `<div class="mt"><span>${clIco(c.id, 'cp-ic')}<b>${esc(c.nome)}</b></span><span class="mt-c"><button data-mm="${c.id}" aria-label="Diminuir ${esc(c.nome)}">−</button><b data-mv="${c.id}">${M[c.id]}%</b><button data-mp="${c.id}" aria-label="Aumentar ${esc(c.nome)}">+</button></span></div>`;
  const s = sheet('Distribuição de ativos', `<p class="sm mut" style="margin-top:0">Meta de cada classe. O total precisa fechar em 100%.</p>${cls.map(linha).join('')}<div class="mt mt-t"><b>Total</b><b id="mTot"></b></div>
    ${metasDonoAtivas() ? '<button class="btn ghost block sm" id="mRst">Restaurar metas da política</button>' : ''}<p class="sm mut">Vale neste aparelho e muda a sugestão da aba Aporte. As metas oficiais da política continuam em premissas.json.</p>`, sh => {
    const t = Object.values(M).reduce((a, b) => a + b, 0); if (Math.abs(t - 100) > 0.001) { toast('O total precisa ser 100% (agora: ' + t + '%)'); return false; }
    S.metasDono = { ...M }; aplicarMetasDono(); changed(); toast('% ideal salvo');
  });
  const upd = () => { const t = Object.values(M).reduce((a, b) => a + b, 0); for (const c of cls) $(`[data-mv="${c.id}"]`, s).textContent = M[c.id] + '%'; const e = $('#mTot', s); e.textContent = t + '%'; e.className = Math.abs(t - 100) < 0.001 ? 'up' : 'dn'; };
  $$('[data-mm]', s).forEach(b => b.onclick = () => { M[b.dataset.mm] = Math.max(0, M[b.dataset.mm] - 1); upd(); });
  $$('[data-mp]', s).forEach(b => b.onclick = () => { M[b.dataset.mp] = Math.min(100, M[b.dataset.mp] + 1); upd(); });
  const r = $('#mRst', s); if (r) r.onclick = () => { delete S.metasDono; save(); $('[data-x]', s).click(); toast('Metas da política restauradas na próxima atualização dos dados'); carregarDados(true); };
  upd();
}

// ── rosca genérica com seleção (Gráfico da tabela, Patrimônio) ──
const dnSel = {};
function dnMontar(id, itens, o = {}) {
  const box = document.getElementById(id); if (!box) return;
  const tot = o.total != null ? o.total : itens.reduce((s, x) => s + x.val, 0);
  const sk = itens.some(x => x.k === dnSel[id]) ? dnSel[id] : null, sx = itens.find(x => x.k === sk);
  const cen = sx ? `<span>${esc(sx.nome)}</span><b>${brl(sx.val)}</b><small>${pc(tot ? sx.val / tot * 100 : 0)}${o.ideal ? ' ideal' : ''}</small>` : `<span>${esc(o.titulo || 'Total')}</span><b>${brl(tot)}</b>${o.sub ? `<small>${o.sub}</small>` : ''}`;
  const mx = Math.max(...itens.map(x => x.val), 0.01);
  box.innerHTML = `<div class="aloc">${donutSVG(itens, cen, sk)}<div class="legs">${itens.map(x => `<button class="alr at dnl${x.k === sk ? ' on' : ''}" data-dk="${esc(x.k)}"><i style="background:${x.cor}"></i>${x.logo ? logoHTML(x.logo, 'sm') : clIco(x.ic || 'caixa', 'cp-ic')}<span class="alr-n"><b>${esc(x.nome)}</b><span class="mbar"><i style="width:${x.val / mx * 100}%;background:${x.cor}"></i></span></span><span class="alr-v"><b>${pc(tot ? x.val / tot * 100 : 0)}</b><small>${o.ideal ? 'ideal' : brl(x.val)}</small></span><span></span></button>${o.abre && x.k === sk ? `<div class="dn-abre">${o.abre(x)}</div>` : ''}`).join('')}</div></div>`;
  const dn = $('[data-donut]', box);
  const sel = k => { dnSel[id] = dnSel[id] === k ? null : k; dnMontar(id, itens, o); };
  if (dn) dn.onclick = e => { const k = alocFatia(e, dn, itens); if (k) sel(k); };
  $$('[data-dk]', box).forEach(b => b.onclick = () => sel(b.dataset.dk));
}

// ───────── PATRIMÔNIO ─────────
let patrV = 'evol', patrConsV = 'tipo', patrIdeal = false, patrAcV = 'ativo', evolPer = '12m', evolSel = null;
function rPatr(el) {
  const bt = [['evol', 'Evolução', IC2.rent], ['cons', 'Consolidado', IC2.patr], ['acoes', 'Ações', CL_IC.acoes], ['fiis', 'FIIs', CL_IC.fiis], ['rf', 'Renda Fixa', CL_IC.tesouro], ['ext', 'Exterior', CL_IC.etfs], ['set', 'Setores', CL_IC.acoes]];
  el.innerHTML = `<div class="sub-in"><div class="pbt">${bt.map(([k, n, d]) => `<button data-pv="${k}" class="${k === patrV ? 'on' : ''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${n}</button>`).join('')}</div><div id="pvBox"></div></div>`;
  $$('[data-pv]', el).forEach(b => b.onclick = () => { patrV = b.dataset.pv; rSub(); });
  ({ evol: pEvol, cons: pCons, acoes: pAcoes, fiis: pFiis, rf: pRf, ext: pExt, set: pSet }[patrV] || pEvol)($('#pvBox', el));
}
function eixo(mn, mx, n = 4) {
  const span = Math.max(mx - mn, 0.01), bruto = span / n, p10 = Math.pow(10, Math.floor(Math.log10(bruto)));
  let passo = 10 * p10; for (const k of [1, 2, 2.5, 5, 10]) if (k * p10 >= bruto) { passo = k * p10; break; }
  const lo = Math.floor(mn / passo) * passo, hi = Math.ceil(mx / passo) * passo; const ts = []; for (let v = lo; v <= hi + passo / 2; v += passo) ts.push(Math.round(v * 1e6) / 1e6);
  return { lo, hi, ts, passo };
}
const kfmt = v => Math.abs(v) >= 1000 ? nf(v / 1000, Math.abs(v) >= 10000 ? 0 : 1) + ' mil' : nf(v, 0);
function pEvol(box) {
  const RT = rentRes();
  if (!RT || !RT.mensal || !RT.mensal.length) { box.innerHTML = `<div class="card"><h2>Evolução do patrimônio</h2><p class="sm mut">${HIST_EST === 'carregando' ? 'Carregando o histórico de preços…' : 'sem dado: o histórico de preços (historico.json) ainda não foi publicado pelo robô.'}</p></div>`; return; }
  let M = RT.mensal.slice(); if (evolPer === '6m') M = M.slice(-6); else if (evolPer === '12m') M = M.slice(-12);
  const vals = M.flatMap(m => [m.investidoFim + Math.max(0, m.ganhoFim), Math.min(0, m.ganhoFim)]);
  const E = eixo(Math.min(0, ...vals), Math.max(0.01, ...vals), 6), H = E.hi - E.lo || 1, y = v => (E.hi - v) / H * 100;
  const sel = M.some(m => m.mes === evolSel) ? evolSel : M[M.length - 1].mes, ms = M.find(m => m.mes === sel);
  const tt = m => `<span>${MES3[+m.mes.slice(5, 7) - 1]}/${m.mes.slice(0, 4)}</span><span>Investido <b>${brl(m.investidoFim)}</b> · ganho <b class="${varCls(m.ganhoFim)}">${sinal(m.ganhoFim)}${brl(Math.abs(m.ganhoFim))}</b> · total <b>${brl(m.investidoFim + m.ganhoFim)}</b></span>`;
  box.innerHTML = `<div class="card"><h2>Evolução do patrimônio</h2>
    <div class="fil">${[['6m', '6 meses'], ['12m', '12 meses'], ['tudo', 'Tudo']].map(([k, n]) => `<button data-ep="${k}" class="${k === evolPer ? 'on' : ''}">${n}</button>`).join('')}</div>
    <div class="pg-tt" id="evTT">${tt(ms)}</div>
    <div class="pg ev"><div class="pg-y">${E.ts.slice().reverse().map(v => `<span>${kfmt(v)}</span>`).join('')}</div>
      <div class="pg-sc"><div class="pg-in ev-in" style="--z:${y(0)}%">${M.map(m => { const g = m.ganhoFim, inv = m.investidoFim;
        return `<button class="ev-b${m.mes === sel ? ' sel' : ''}" data-em="${m.mes}" aria-label="${mesRot(m.mes)}: investido ${brl(inv)}, ganho ${brl(g)}"><i class="iv" style="top:${y(inv)}%;height:${inv / H * 100}%"></i>${g > 0 ? `<i class="gp" style="top:${y(inv + g)}%;height:${g / H * 100}%"></i>` : g < 0 ? `<i class="gn" style="top:${y(0)}%;height:${-g / H * 100}%"></i>` : ''}</button>`; }).join('')}</div>
      <div class="pg-x">${M.map(m => `<span>${mesRot(m.mes)}</span>`).join('')}</div></div></div>
    <div class="pleg"><span><i class="iv"></i>Valor investido</span><span><i class="gp"></i>Ganho de capital</span><span><i class="gn"></i>Perda</span></div>
    <p class="sm mut">Fim de cada mês. Ganho = valor de mercado + proventos recebidos − valor investido. ${RT.fora && RT.fora.length ? 'Fora: ' + esc(RT.fora.map(f => f.papel).join(', ')) + ' (sem histórico de compras com data).' : ''}</p></div>`;
  $$('[data-ep]', box).forEach(b => b.onclick = () => { evolPer = b.dataset.ep; pEvol(box); });
  $$('[data-em]', box).forEach(b => b.onclick = () => { evolSel = b.dataset.em; $$('[data-em]', box).forEach(k => k.classList.toggle('sel', k === b)); const m = M.find(k => k.mes === evolSel); $('#evTT', box).innerHTML = tt(m); });
}
function pCons(box) {
  const R = resumo(), T = R.total || 0, ats = S.ativos.filter(a => vAt(a) > 0);
  let itens = [], o = {};
  const exterior = a => a.classe === 'etfs';
  if (patrConsV === 'todos') {
    const L = ats.slice().sort((a, b) => vAt(b) - vAt(a));
    itens = L.map((a, i) => ({ k: a.id, nome: a.classe === 'caixa' ? a.ticker : a.ticker, val: patrIdeal ? (a.pesos && a.pesos.carteiraAlvo != null ? a.pesos.carteiraAlvo / 100 * T : 0) : vAt(a), cor: PAL_AT[i % PAL_AT.length], logo: a.classe === 'caixa' ? null : a.ticker, ic: a.classe }));
    if (patrIdeal) itens = itens.filter(x => x.val > 0);
    o = { titulo: patrIdeal ? 'Posição ideal' : 'Consolidado' };
  } else if (patrConsV === 'tipo') {
    itens = R.classes.filter(x => patrIdeal ? x.c.id !== 'caixa' : x.val > 0).map(x => ({ k: x.c.id, nome: x.c.nome, val: patrIdeal ? x.c.meta / 100 * T : x.val, cor: COR[x.c.id], ic: x.c.id }));
    o = { titulo: patrIdeal ? 'Posição ideal' : 'Por tipo' };
  } else {
    const nac = ats.filter(a => !exterior(a) && a.classe !== 'cripto').reduce((s, a) => s + vAt(a), 0), ext = ats.filter(exterior).reduce((s, a) => s + vAt(a), 0), btc = ats.filter(a => a.classe === 'cripto').reduce((s, a) => s + vAt(a), 0);
    const meta = id => (S.classes.find(c => c.id === id) || { meta: 0 }).meta / 100 * T;
    itens = [{ k: 'nac', nome: 'Brasil', val: patrIdeal ? meta('acoes') + meta('fiis') + meta('tesouro') : nac, cor: '#2f5bd3', ic: 'tesouro' }, { k: 'ext', nome: 'Exterior', val: patrIdeal ? meta('etfs') : ext, cor: '#d6558f', ic: 'etfs' }, { k: 'btc', nome: 'Bitcoin', val: patrIdeal ? meta('cripto') : btc, cor: '#e08a1e', ic: 'cripto' }].filter(x => x.val > 0);
    o = { titulo: patrIdeal ? 'Posição ideal' : 'Brasil × exterior' };
  }
  o.ideal = patrIdeal;
  box.innerHTML = `<div class="card"><div class="row sp"><h2 style="margin:0">Consolidado</h2><label class="sw sm-sw"><input type="checkbox" id="pIdeal"${patrIdeal ? ' checked' : ''}><span>Posição ideal</span></label></div>
    <div class="seg3">${[['todos', 'Consolidado'], ['tipo', 'Por tipo'], ['ext', 'Exterior']].map(([k, n]) => `<button data-cv="${k}" class="${k === patrConsV ? 'on' : ''}">${n}</button>`).join('')}</div>
    <div id="dnCons"></div>
    <p class="sm mut">${patrConsV === 'ext' ? 'Exterior = ETFs internacionais (os da B3 e os dos EUA). ' : ''}${patrIdeal ? (patrConsV === 'todos' ? 'Ideal = peso-alvo do Comitê por ativo.' : 'Ideal = metas da política sobre o patrimônio de hoje.') : 'Toque na fatia ou no nome para ver o valor.'}</p></div>`;
  dnMontar('dnCons', itens, o);
  $$('[data-cv]', box).forEach(b => b.onclick = () => { patrConsV = b.dataset.cv; pCons(box); });
  $('#pIdeal', box).onchange = e => { patrIdeal = e.target.checked; pCons(box); };
}
function pAcoes(box) {
  const ats = S.ativos.filter(a => a.classe === 'acoes' && vAt(a) > 0).sort((a, b) => vAt(b) - vAt(a));
  let itens;
  if (patrAcV === 'setor') {
    // setor normalizado uma vez (texto); Map evita herdar propriedades (__proto__, constructor); cada grupo leva os próprios ativos
    const g = new Map(); for (const a of ats) { const s = grpOk(a.setor) || 'Outros', e = g.get(s) || { v: 0, ats: [] }; e.v += vAt(a); e.ats.push(a); g.set(s, e); }
    itens = [...g].sort((p, q) => q[1].v - p[1].v).map(([s, e], i) => ({ k: 's:' + s, nome: s, val: e.v, ats: e.ats, cor: PAL_AT[i % PAL_AT.length], ic: 'acoes' }));
  } else itens = ats.map((a, i) => ({ k: a.id, nome: a.ticker, val: vAt(a), cor: PAL_AT[i % PAL_AT.length], logo: a.ticker }));
  box.innerHTML = `<div class="card"><h2>Ações</h2><div class="seg3 s2">${[['ativo', 'Por ativo'], ['setor', 'Por setor']].map(([k, n]) => `<button data-av="${k}" class="${k === patrAcV ? 'on' : ''}">${n}</button>`).join('')}</div><div id="dnAc"></div></div>`;
  const totAc = ats.reduce((s, a) => s + vAt(a), 0);
  // por setor: tocar no setor abre logo abaixo as ações dele, da maior para a menor (tocar de novo fecha)
  const abre = patrAcV === 'setor' ? x => (x.ats || []).map(a => `<div class="dn-at">${logoHTML(a.ticker, 'sm')}<span class="dn-at-n"><b>${esc(a.ticker)}</b><span class="ext-bar" style="margin-top:3px"><i style="width:${(x.val ? vAt(a) / x.val * 100 : 0).toFixed(2)}%;background:${x.cor}"></i></span></span><span class="dn-at-v"><b>${pc(x.val ? vAt(a) / x.val * 100 : 0)} do setor</b><small>${pc(totAc ? vAt(a) / totAc * 100 : 0)} das ações · ${brl(vAt(a))}</small></span></div>`).join('') : null;
  dnMontar('dnAc', itens, { titulo: 'Ações BR', abre });
  $$('[data-av]', box).forEach(b => b.onclick = () => { patrAcV = b.dataset.av; pAcoes(box); });
}

// ── FIIs e Renda Fixa por dentro (pedido do dono 26/12/2026): mesmos gráficos de Ações e Exterior.
// Classificação só pelo cadastro do Comitê (FII: setor e tipoF; título: nome oficial do Tesouro e vencimento do "info").
// Sem dado = grupo "Sem classificação (falta dado)", nunca estimado. Tocar num grupo abre os ativos dele (voltar = "‹" ou o voltar do celular).
const SEMCL = 'Sem classificação (falta dado)';
let fiiNav = { v: 'tipo', sel: null }, rfNav = { v: 'titulo', sel: null };
const grpOk = s => { s = String(s || '').trim(); return s && s !== '—' ? s : null; };
const fiiTipo = a => grpOk(a.setor) || SEMCL;
const fiiTP = a => /^papel/i.test(String(a.tipoF || '')) ? 'Papel' : /^tijolo/i.test(String(a.tipoF || '')) ? 'Tijolo' : SEMCL;
function rfInfo(a) {
  const n = String(a.ticker || ''), info = String((a.val && a.val.info) || '');
  const idx = /IPCA|Renda\+|Educa\+/i.test(n) ? 'IPCA+' : /Selic/i.test(n) ? 'Selic' : /Prefixado/i.test(n) ? 'Prefixado' : null;
  const m = info.match(/vencimento\s+(\d{2})\/(\d{2})\/(\d{4})/i), venc = m ? m[3] + '-' + m[2] + '-' + m[1] : null;
  const tx = info.match(/((?:IPCA|Selic)\s*\+\s*)?(\d+,\d+)\s*%\s*a\.a\./i);
  let faixa = SEMCL;
  const dv = venc ? new Date(venc + 'T12:00:00') : null, real = dv && Number.isFinite(+dv) && dv.getFullYear() === +venc.slice(0, 4) && dv.getMonth() + 1 === +venc.slice(5, 7) && dv.getDate() === +venc.slice(8, 10);
  if (real) { const anos = (dv - Date.now()) / (365.25 * 864e5); faixa = anos <= 0 ? 'Vencido' : anos <= 2 ? 'Até 2 anos' : anos <= 5 ? '2 a 5 anos' : anos <= 10 ? '5 a 10 anos' : 'Mais de 10 anos'; }
  return { idx: idx || SEMCL, venc: real ? venc : null, faixa, taxa: tx ? (tx[1] ? tx[1].replace(/\s+/g, ' ').trim() + ' ' : '') + tx[2] + '% a.a.' : null };
}
// lista de grupos -> itens da rosca (cores fixas na ordem); "sem classificação" sempre cinza e por último
function grpItens(ats, chave, ic) {
  const g = new Map(); for (const a of ats) { const k = String(chave(a)); g.set(k, (g.get(k) || 0) + vAt(a)); }
  return [...g].sort((p, q) => (p[0] === SEMCL) - (q[0] === SEMCL) || q[1] - p[1]).map(([k, v], i) => ({ k, nome: k, val: v, cor: k === SEMCL ? '#cbd2dc' : PAL_AT[i % PAL_AT.length], ic }));
}
function dnAbrir(box, id, itens, fn) {   // mesmo toque da rosca do Exterior: fatia ou legenda abre o grupo
  $$('#' + id + ' [data-dk]', box).forEach(b => { const k = b.dataset.dk; b.onclick = () => fn(k); });
  const dn = $('#' + id + ' [data-donut]', box); if (dn) dn.onclick = e => { const k = alocFatia(e, dn, itens); if (k) fn(k); };
}
function grpIr(nav, sel, rv) {
  const ant = nav.sel, v0 = nav.v; navPush(() => { nav.sel = ant; if (tab === 0 && subC === 'patr' && patrV === rv) rSub(); }, () => tab === 0 && subC === 'patr' && patrV === rv && nav.v === v0 && nav.sel === sel, () => { if (nav.sel === sel) nav.sel = ant; });
  nav.sel = sel; rSub(); window.scrollTo(0, 0);
}
function segHTML(ops, atual, attr) { return `<div class="seg3" style="grid-template-columns:repeat(${ops.length},1fr)">${ops.map(([k, n]) => `<button ${attr}="${k}" class="${k === atual ? 'on' : ''}">${n}</button>`).join('')}</div>`; }
function pFiis(box) {
  const ats = S.ativos.filter(a => a.classe === 'fiis' && vAt(a) > 0).sort((a, b) => vAt(b) - vAt(a)), T = ats.reduce((s, a) => s + vAt(a), 0);
  if (!ats.length && fiiNav.v !== 'ix') { box.innerHTML = '<div class="card"><h2>Fundos imobiliários</h2><p class="sm mut">Nenhum fundo imobiliário com saldo na carteira.</p></div>'; return; }
  if (fiiNav.v === 'ix') return pFiisIx(box, ats, T);
  const chave = fiiNav.v === 'tp' ? fiiTP : fiiTipo, faltam = ats.filter(a => chave(a) === SEMCL);
  if (fiiNav.sel != null) {
    const L = ats.filter(a => chave(a) === fiiNav.sel); if (!L.length) { fiiNav.sel = null; return pFiis(box); }
    const v = L.reduce((s, a) => s + vAt(a), 0);
    box.innerHTML = `<div class="al-h"><button class="al-back" data-grpb aria-label="Voltar">‹ Fundos imobiliários</button><span class="sm mut">${brl(v)} · ${pc(v / T * 100)} dos FIIs</span></div>
      <div class="card"><h2>${esc(fiiNav.sel)}</h2>${fiiNav.sel === SEMCL ? '<p class="sm mut">Estes fundos estão sem essa classificação no cadastro do Comitê. O app não estima: o Comitê precisa completar.</p>' : ''}<div id="dnFiiG"></div></div>`;
    dnMontar('dnFiiG', L.map((a, i) => ({ k: a.id, nome: a.ticker, val: vAt(a), cor: PAL_AT[i % PAL_AT.length], logo: a.ticker })), { titulo: fiiNav.sel, total: v });
    $('[data-grpb]', box).onclick = navBack; return;
  }
  const itens = fiiNav.v === 'fundo' ? ats.map((a, i) => ({ k: a.id, nome: a.ticker, val: vAt(a), cor: PAL_AT[i % PAL_AT.length], logo: a.ticker })) : grpItens(ats, chave, 'fiis');
  const pap = ats.filter(a => fiiTP(a) === 'Papel').reduce((s, a) => s + vAt(a), 0);
  box.innerHTML = `<div class="card"><h2>Fundos imobiliários</h2>${segHTML([['tipo', 'Por tipo'], ['fundo', 'Por fundo'], ['tp', 'Tijolo × Papel'], ['ix', 'Indexador']], fiiNav.v, 'data-fv')}
    ${fiiNav.v !== 'fundo' ? '<p class="sm mut" style="margin:-4px 0 4px">Toque num grupo para abrir os fundos dele.</p>' : ''}<div id="dnFii"></div>
    ${fiiNav.v === 'tp' ? `<p class="sm mut">Referência da política: Tijolo 60–70% e Papel 30–40% do bloco de FIIs (Papel com P/VP acima de 1,00 não recebe aporte). Hoje: Papel ${pc(T ? pap / T * 100 : 0)}.</p>` : ''}
    ${faltam.length ? `<p class="sm mut">Sem classificação no cadastro: ${faltam.map(a => esc(a.ticker)).join(', ')} (falta dado; não estimado).</p>` : ''}</div>`;
  dnMontar('dnFii', itens, { titulo: 'FIIs', total: T });
  if (fiiNav.v !== 'fundo') dnAbrir(box, 'dnFii', itens, k => grpIr(fiiNav, k, 'fiis'));
  $$('[data-fv]', box).forEach(b => b.onclick = () => { fiiNav.v = b.dataset.fv; fiiNav.sel = null; pFiis(box); });
}
// ── Fundos de papel por indexador (pedido do dono 26/12/2026): composição do relatório gerencial de cada fundo
// (fii_indexadores.json, levantada pelo especialista Lastro com fonte e data), somada pelo valor que o dono tem.
// Fundo sem composição publicada = "Sem dado" (o rótulo do cadastro aparece só como texto, nunca vira %).
let FIX = null, FIX_EST = 'nao';
async function carregarFix() {
  if (FIX_EST === 'carregando' || FIX_EST === 'ok') return; FIX_EST = 'carregando';
  try { const j = await getJSON('fii_indexadores.json?t=' + Date.now(), 15000); if (!j || !j.fundos || typeof j.fundos !== 'object' || Array.isArray(j.fundos)) throw new Error('formato'); FIX = j.fundos; FIX_EST = 'ok'; }
  catch (e) { FIX_EST = 'falhou'; }
  if (tab === 0 && subC === 'patr' && patrV === 'fiis' && fiiNav.v === 'ix') rSub();
}
const IX_COR = { IPCA: '#3b6fd8', 'CDI/Selic': '#14a38b', Prefixado: '#e08a1e', 'IGP-M': '#7c5cd6', Outros: '#94a3b8', 'Sem dado': '#cbd2dc' };
const IX_ORD = ['IPCA', 'CDI/Selic', 'Prefixado', 'IGP-M', 'Outros', 'Sem dado'];
// partes de um fundo de papel por indexador, em % (soma 100: o que o documento não cobre vai para "Sem dado")
function fixPartes(a) {
  const f = FIX && FIX[a.ticker], c = f && f.composicao && typeof f.composicao === 'object' ? f.composicao : null;
  if (!c) return { partes: { 'Sem dado': 100 }, f };
  const p = {}; let s = 0;
  for (const [k, v] of Object.entries(c)) { const n = +v; if (!(n > 0)) continue; const kk = /sem\s*dado|n[aã]o\s*confirm/i.test(k) ? 'Sem dado' : /^cdi|selic/i.test(k) ? 'CDI/Selic' : /^ipca/i.test(k) ? 'IPCA' : /^pr[eé]/i.test(k) ? 'Prefixado' : /^igp/i.test(k) ? 'IGP-M' : 'Outros'; p[kk] = (p[kk] || 0) + n; s += n; }
  let excesso = null;
  if (s > 100) { excesso = s; for (const k of Object.keys(p)) p[k] = p[k] / s * 100; }   // documento soma acima de 100% (ex.: alavancagem): proporção do que ele publica, com aviso
  else if (s < 100) p['Sem dado'] = (p['Sem dado'] || 0) + (100 - s);
  return { partes: p, f, excesso };
}
function ixItens(soma) { return IX_ORD.filter(k => soma[k] > 0.004).map(k => ({ k, nome: k, val: soma[k], cor: IX_COR[k], ic: k === 'Sem dado' ? 'caixa' : 'tesouro' })); }
function ixBarra(partes) { return `<div class="ext-bar">${IX_ORD.filter(k => partes[k] > 0).map(k => `<i style="width:${partes[k].toFixed(2)}%;background:${IX_COR[k]}" title="${esc(k)}"></i>`).join('')}</div>`; }
function ixFonte(f) {
  if (!f) return 'composição ainda não levantada';
  const u = String(f.fonte || ''), link = /^https?:\/\//.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(f.documento || 'documento')}</a>` : esc(f.documento || 'sem fonte');
  return `${link}${/^\d{4}-\d{2}-\d{2}/.test(String(f.data || '')) ? ' · ' + esc(dBR(String(f.data).slice(0, 10))) : ''}${f.base ? ' · base: ' + esc(f.base) : ''}${f.naoConfirmado ? ' · não confirmado: ' + esc(f.naoConfirmado) : ''}`;
}
function pFiisIx(box, ats, T) {
  if (FIX_EST === 'nao') carregarFix();
  const meus = ats.filter(a => fiiTP(a) === 'Papel');
  const radar = S.ativos.filter(a => a.classe === 'fiis' && fiiTP(a) === 'Papel' && !(vAt(a) > 0)).sort((a, b) => a.ticker.localeCompare(b.ticker));
  const somaP = {}; for (const a of meus) { const { partes } = fixPartes(a), v = vAt(a); for (const [k, w] of Object.entries(partes)) somaP[k] = (somaP[k] || 0) + v * w / 100; }
  const vP = meus.reduce((s, a) => s + vAt(a), 0);
  const rfs = S.ativos.filter(a => a.classe === 'tesouro' && vAt(a) > 0), somaC = { ...somaP };
  for (const a of rfs) { const ix = rfInfo(a).idx, k = ix === 'IPCA+' ? 'IPCA' : ix === 'Selic' ? 'CDI/Selic' : ix === 'Prefixado' ? 'Prefixado' : 'Sem dado'; somaC[k] = (somaC[k] || 0) + vAt(a); }
  const vC = vP + rfs.reduce((s, a) => s + vAt(a), 0);
  const carregando = FIX_EST === 'carregando' ? '<p class="sm mut">Carregando a composição dos fundos…</p>' : FIX_EST === 'falhou' ? '<p class="sm mut">Não consegui carregar a composição por indexador agora; os fundos aparecem como "Sem dado". <button class="btn ghost sm" data-fixre>Tentar de novo</button></p>' : '';
  const linhaRadar = a => { const { partes, f, excesso } = fixPartes(a), cad = grpOk(a.val && a.val.indexador); return `<div class="ext-e"><div class="row sp"><span>${logoHTML(a.ticker, 'sm')} <b>${esc(a.ticker)}</b> <span class="sm mut">${esc(fiiTipo(a))}</span></span><span class="ptag ar">radar · você não tem</span></div>${ixBarra(partes)}
    <p class="sm mut" style="margin:4px 0 0">${IX_ORD.filter(k => partes[k] > 0).map(k => esc(k) + ' ' + pc(partes[k])).join(' · ')}${cad ? ' · cadastro: ' + esc(cad) : ''}</p><p class="sm mut" style="margin:2px 0 0">${ixFonte(f)}${excesso ? ' · o documento soma ' + pc(excesso) + ': mostrado na proporção' : ''}</p></div>`; };
  box.innerHTML = `<div class="card"><h2>Fundos imobiliários</h2>${segHTML([['tipo', 'Por tipo'], ['fundo', 'Por fundo'], ['tp', 'Tijolo × Papel'], ['ix', 'Indexador']], fiiNav.v, 'data-fv')}
      ${meus.length ? `<p class="sm mut" style="margin:-4px 0 4px">Seus fundos de papel por indexador, pela composição publicada de cada fundo (${brl(vP)}).</p><div id="dnIx"></div>${meus.map(a => { const { partes, f, excesso } = fixPartes(a); return `<div class="ext-e"><div class="row sp"><span>${logoHTML(a.ticker, 'sm')} <b>${esc(a.ticker)}</b></span><b class="sm">${brl(vAt(a))}</b></div>${ixBarra(partes)}<p class="sm mut" style="margin:4px 0 0">${ixFonte(f)}${excesso ? ' · o documento soma ' + pc(excesso) + ': mostrado na proporção' : ''}</p></div>`; }).join('')}`
        : '<p class="sm mut">Você não tem fundo de papel hoje' + (ats.length && ats.every(a => fiiTP(a) === 'Tijolo') ? ' (a carteira de FIIs está 100% em Tijolo)' : ats.some(a => fiiTP(a) === SEMCL) ? ' classificado (há fundo sem tipo Tijolo/Papel no cadastro: falta dado)' : '') + '. Abaixo: sua exposição por indexador somando a Renda Fixa, e o indexador dos fundos de papel do radar.</p>'}${carregando}</div>
    <div class="card"><h2>Papel + Renda Fixa por indexador</h2><p class="sm mut" style="margin:-4px 0 4px">Soma dos seus fundos de papel com os títulos de renda fixa (${brl(vC)}).</p><div id="dnIxC"></div>
      <div class="pleg">${IX_ORD.map(k => `<span><i style="background:${IX_COR[k]}"></i>${esc(k)}</span>`).join('')}</div></div>
    ${radar.length ? `<div class="card"><h2>Fundos de papel do radar</h2><p class="sm mut" style="margin:-4px 0 6px">Você não tem estes fundos; só para comparar indexadores. Papel com P/VP acima de 1,00 não recebe aporte.</p>${radar.map(linhaRadar).join('')}</div>` : ''}`;
  if (meus.length) dnMontar('dnIx', ixItens(somaP), { titulo: 'Papel', total: vP });
  if (vC > 0) dnMontar('dnIxC', ixItens(somaC), { titulo: 'Papel + RF', total: vC }); else $('#dnIxC', box).innerHTML = '<p class="sm mut">Sem fundos de papel nem renda fixa com saldo.</p>';
  $$('[data-fv]', box).forEach(b => b.onclick = () => { fiiNav.v = b.dataset.fv; fiiNav.sel = null; pFiis(box); });
  { const r = $('[data-fixre]', box); if (r) r.onclick = () => { FIX_EST = 'nao'; carregarFix(); pFiisIx(box, ats, T); }; }
}
function pRf(box) {
  const ats = S.ativos.filter(a => a.classe === 'tesouro' && vAt(a) > 0).sort((a, b) => vAt(b) - vAt(a)), T = ats.reduce((s, a) => s + vAt(a), 0);
  if (!ats.length) { box.innerHTML = '<div class="card"><h2>Renda fixa</h2><p class="sm mut">Nenhum título de renda fixa com saldo na carteira.</p></div>'; return; }
  const I = new Map(ats.map(a => [a.id, rfInfo(a)])), chave = rfNav.v === 'idx' ? (a => I.get(a.id).idx) : rfNav.v === 'venc' ? (a => I.get(a.id).faixa) : null;
  const linhas = (L, den = T, rot = 'da renda fixa') => `<div class="ativos" style="margin-top:8px">${L.map(a => { const r = I.get(a.id); return `<div class="ativo" data-rfa="${esc(a.id)}" role="button" tabindex="0">${clIco('tesouro', 'cp-ic')}<div class="at-l"><div class="at-t"><b>${esc(a.ticker)}</b><span class="at-p">${esc(r.idx)}</span></div><div class="at-s">${r.taxa ? 'taxa ' + esc(r.taxa) : 'taxa: sem dado'} · ${r.venc ? 'vence ' + esc(dBR(r.venc)) : 'vencimento: sem dado'}</div></div><div class="at-r"><b>${brl(vAt(a))}</b><span class="sm mut">${pc(den ? vAt(a) / den * 100 : 0)} ${rot}</span></div></div>`; }).join('')}</div>`;
  const bindAt = () => $$('[data-rfa]', box).forEach(r => r.onclick = () => { const a = S.ativos.find(k => k.id === r.dataset.rfa); if (a) abrirAtivo(a.id); });
  if (rfNav.sel != null && chave) {
    const L = ats.filter(a => chave(a) === rfNav.sel); if (!L.length) { rfNav.sel = null; return pRf(box); }
    const v = L.reduce((s, a) => s + vAt(a), 0);
    box.innerHTML = `<div class="al-h"><button class="al-back" data-grpb aria-label="Voltar">‹ Renda fixa</button><span class="sm mut">${brl(v)} · ${pc(v / T * 100)} da renda fixa</span></div>
      <div class="card"><h2>${esc(rfNav.sel)}</h2>${rfNav.sel === SEMCL ? '<p class="sm mut">Sem indexador ou vencimento no cadastro: o app não estima.</p>' : ''}<div id="dnRfG"></div>${linhas(L, v, 'do grupo')}</div>`;
    dnMontar('dnRfG', L.map((a, i) => ({ k: a.id, nome: a.ticker, val: vAt(a), cor: PAL_AT[i % PAL_AT.length], ic: 'tesouro' })), { titulo: rfNav.sel, total: v });
    $('[data-grpb]', box).onclick = navBack; bindAt(); return;
  }
  const itens = chave ? grpItens(ats, chave, 'tesouro') : ats.map((a, i) => ({ k: a.id, nome: a.ticker, val: vAt(a), cor: PAL_AT[i % PAL_AT.length], ic: 'tesouro' }));
  const faltam = chave ? ats.filter(a => chave(a) === SEMCL) : [];
  box.innerHTML = `<div class="card"><h2>Renda fixa</h2>${segHTML([['titulo', 'Por título'], ['idx', 'Por indexador'], ['venc', 'Por vencimento']], rfNav.v, 'data-rv')}
    ${chave ? '<p class="sm mut" style="margin:-4px 0 4px">Toque num grupo para abrir os títulos dele.</p>' : ''}<div id="dnRf"></div>
    ${rfNav.v === 'venc' ? '<p class="sm mut">Prazo contado de hoje até o vencimento do título.</p>' : ''}
    ${faltam.length ? `<p class="sm mut">Sem classificação no cadastro: ${faltam.map(a => esc(a.ticker)).join(', ')} (falta dado; não estimado).</p>` : ''}</div>
    <div class="card"><h2>Títulos</h2>${linhas(ats)}<p class="sm mut">Taxa e vencimento como estão no cadastro do Comitê. Toque no título para o detalhe.</p></div>`;
  dnMontar('dnRf', itens, { titulo: 'Renda fixa', total: T });
  if (chave) dnAbrir(box, 'dnRf', itens, k => grpIr(rfNav, k, 'rf'));
  $$('[data-rv]', box).forEach(b => b.onclick = () => { rfNav.v = b.dataset.rv; rfNav.sel = null; pRf(box); });
  bindAt();
}

// ── Exterior por dentro dos ETFs (pedido do dono 26/12/2026): EUA / Desenvolvidos / Emergentes → país → empresas.
// Conta: valor do ETF na carteira × peso do país/empresa no ETF (composição oficial em exterior_composicao.json), somando os ETFs.
// Mesma empresa em mais de um ETF (ou classes de ação diferentes) = uma linha só (chave "k"). Nada estimado: sem composição = "sem dado".
let EXT = null, EXT_EST = 'nao', extNav = { g: null, p: null, n30: false, pAll: false, nAll: 10 };
let PERFIS = null, PERFIS_EST = 'nao';
async function carregarPerfis() {
  if (PERFIS_EST === 'carregando' || PERFIS_EST === 'ok') return; PERFIS_EST = 'carregando';
  try { const j = await getJSON('perfis.json?t=' + Date.now(), 15000); if (!j || !j.perfis || typeof j.perfis !== 'object' || Array.isArray(j.perfis)) throw new Error('formato'); PERFIS = j.perfis; PERFIS_EST = 'ok'; } catch (e) { PERFIS_EST = 'falhou'; }
  $$('[data-perfil]').forEach(el => { el.outerHTML = perfilHTML(el.dataset.perfil); });   // ficha já aberta: troca o "carregando" pelo relato (ou pelo aviso de falha)
}
// "Sobre a empresa" — texto curto escrito pelos especialistas a partir de fonte conferida (perfis/<chave>.json); sem perfil = diz que falta
function perfilHTML(chave) {
  const p = PERFIS && PERFIS[chave];
  if (!p) return `<div data-perfil="${esc(chave)}"><h3>Sobre</h3><p class="sm mut">${PERFIS_EST === 'ok' ? 'Breve relato ainda não escrito para este ativo.' : PERFIS_EST === 'falhou' ? 'Não foi possível carregar o breve relato agora (sem conexão?). Tenta de novo ao voltar para o app.' : 'Carregando o breve relato…'}</p></div>`;
  const fts = Array.isArray(p.fontes) ? p.fontes : [];
  return `<div data-perfil-ok><h3>Sobre</h3><div class="perf"><p>${esc(p.oQueFaz || '')}</p>${p.comoGanha ? `<p><b>Como ganha dinheiro:</b> ${esc(p.comoGanha)}</p>` : ''}${p.curiosidade ? `<p class="mut">${esc(p.curiosidade)}</p>` : ''}
    <p class="sm mut">${[p.setor, p.pais].filter(Boolean).map(esc).join(' · ')}${fts.length ? ' · fontes: ' + fts.slice(0, 3).map(f => { const u = String(f); let h = u; try { h = new URL(u).hostname.replace(/^www\./, ''); } catch (e) { /* texto */ } return /^https?:/.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(h)}</a>` : esc(u); }).join(', ') : ''}${p.data ? ' · ' + esc(dBR(String(p.data).slice(0, 10))) : ''}</p></div></div>`;
}
async function carregarExterior() {
  if (EXT_EST === 'carregando') return; EXT_EST = 'carregando';
  try { const r = await fetch('exterior_composicao.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); const j = await r.json(); if (j && j.etfs) { EXT = j; EXT_EST = 'ok'; } else EXT_EST = 'ausente'; }
  catch (e) { EXT_EST = EXT ? 'ok' : 'ausente'; }
  if (tab === 0 && subC === 'patr' && (patrV === 'ext' || patrV === 'set')) rSub();
}
const EXT_G = ['EUA', 'Desenvolvidos', 'Emergentes', 'Ouro', 'Outros', 'Sem composição'];
const EXT_GN = { EUA: 'Estados Unidos', Desenvolvidos: 'Desenvolvidos (sem EUA)', Emergentes: 'Emergentes', Ouro: 'Ouro', Outros: 'Caixa e outros', 'Sem composição': 'Sem composição publicada' };
const EXT_GC = { EUA: '#2f5bd3', Desenvolvidos: '#14a38b', Emergentes: '#e08a1e', Ouro: '#c9a227', Outros: '#94a3b8', 'Sem composição': '#cbd2dc' };
// Setores (dono, 29/12/2026): classificacao GICS da carteira oficial da gestora (exterior.js, Rigel). So traducao para a tela; nada estimado.
const GICS_PT = { 'Information Technology': 'Tecnologia', 'Financials': 'Financeiro', 'Industrials': 'Indústria', 'Health Care': 'Saúde', 'Consumer Discretionary': 'Consumo cíclico', 'Communication Services': 'Comunicação e internet', 'Consumer Staples': 'Consumo essencial', 'Energy': 'Energia (petróleo e gás)', 'Materials': 'Materiais e mineração', 'Utilities': 'Utilidades públicas (luz, água, gás)', 'Real Estate': 'Imobiliário' };
const GICS_GPT = { 'Energy': 'Petróleo, gás e equipamentos de energia', 'Materials': 'Química, mineração, aço, papel e embalagens', 'Capital Goods': 'Bens de capital (máquinas, aviões, construção, defesa)', 'Commercial & Professional Services': 'Serviços comerciais e profissionais', 'Transportation': 'Transporte e logística',
  'Automobiles & Components': 'Automóveis e autopeças', 'Consumer Durables & Apparel': 'Bens duráveis, roupas e luxo', 'Consumer Services': 'Hotéis, restaurantes e lazer', 'Consumer Discretionary Distribution & Retail': 'Varejo e comércio eletrônico',
  'Consumer Staples Distribution & Retail': 'Supermercados e varejo essencial', 'Food, Beverage & Tobacco': 'Alimentos, bebidas e tabaco', 'Household & Personal Products': 'Produtos de casa e higiene',
  'Health Care Equipment & Services': 'Equipamentos, planos e serviços de saúde', 'Pharmaceuticals, Biotechnology & Life Sciences': 'Farmacêuticas e biotecnologia',
  'Banks': 'Bancos', 'Financial Services': 'Serviços financeiros (pagamentos, bolsas, gestoras)', 'Insurance': 'Seguros',
  'Software & Services': 'Software e serviços de TI', 'Technology Hardware & Equipment': 'Hardware e equipamentos', 'Semiconductors & Semiconductor Equipment': 'Semicondutores (chips)',
  'Telecommunication Services': 'Telecomunicações', 'Media & Entertainment': 'Mídia, entretenimento e internet', 'Utilities': 'Energia elétrica, água e gás',
  'Equity Real Estate Investment Trusts (REITs)': 'REITs (fundos imobiliários)', 'Real Estate Management & Development': 'Incorporação e gestão imobiliária' };
const EXT_SFORA = ['Caixa, futuros e outros', 'Sem setor na fonte'];
const setPT = k => GICS_PT[k] || k, grpPT = k => GICS_GPT[k] || k;
function extAgregar() {
  const ets = S.ativos.filter(a => a.classe === 'etfs' && vAt(a) > 0), P = (EXT && EXT.paises) || {};
  const grupoDe = c => (P[c] && P[c].grupo) || (c === 'OURO' ? 'Ouro' : 'Outros');
  const out = { total: 0, g: {}, pais: {}, emp: {}, etfs: [], cobG: {}, set: {}, gi: {}, setFora: {} };
  for (const a of ets) {
    const v = vAt(a), C = EXT && EXT.etfs ? EXT.etfs[a.ticker] : null; out.total += v;
    const e = { tk: a.ticker, v, C, g: {} };
    if (!C) { out.g['Sem composição'] = (out.g['Sem composição'] || 0) + v; e.g['Sem composição'] = v; out.etfs.push(e); continue; }
    if (C.tipo !== 'ouro') {   // setor: totais do ETF inteiro (C.setores fecha 100% com caixa e "sem setor"); ouro fica fora (nao e setor de acoes)
      const SE = C.setores && typeof C.setores === 'object' ? C.setores : null;
      if (!SE) out.setFora['Sem setor na fonte'] = (out.setFora['Sem setor na fonte'] || 0) + v;
      else { for (const [k, w] of Object.entries(SE)) { const rr = v * (+w || 0) / 100; if (EXT_SFORA.includes(k) || k === 'Ouro') out.setFora[k] = (out.setFora[k] || 0) + rr; else out.set[k] = (out.set[k] || 0) + rr; }
        for (const [k, w] of Object.entries(C.gruposInd || {})) out.gi[k] = (out.gi[k] || 0) + v * (+w || 0) / 100; }
    }
    const paises = C.tipo === 'ouro' ? { OURO: 100 } : (C.paises || {});
    for (const [c, w] of Object.entries(paises)) {
      const r = v * w / 100, g = grupoDe(c);
      out.g[g] = (out.g[g] || 0) + r; e.g[g] = (e.g[g] || 0) + r;
      const p = out.pais[c] || (out.pais[c] = { c, nome: (P[c] && P[c].nome) || c, g, v: 0, porEtf: {} }); p.v += r; p.porEtf[a.ticker] = (p.porEtf[a.ticker] || 0) + r;
    }
    for (const m of C.empresas || []) {
      const r = v * m.peso / 100, x = out.emp[m.k] || (out.emp[m.k] = { k: m.k, tk: m.tk, nome: m.nome, pais: m.pais, g: grupoDe(m.pais), v: 0, etfs: [] });
      if (!x.setor && m.setor) { x.setor = m.setor; x.grupoInd = m.grupoInd || null; }
      x.v += r; if (!x.etfs.includes(a.ticker)) x.etfs.push(a.ticker); x.porEtf = x.porEtf || {}; x.porEtf[a.ticker] = (x.porEtf[a.ticker] || 0) + r;
    }
    out.etfs.push(e);
  }
  return out;
}
function extLogo(m) {
  const u = EXT && EXT.logos && EXT.logos[m.k];
  if (u) return `<span class="lg-at sm" style="background-image:url(${esc(u)});background-color:#fff" aria-hidden="true"></span>`;
  const ini = String(m.tk || m.nome || '?').replace(/[^A-Za-z0-9]/g, '').slice(0, 4).toUpperCase();
  return `<span class="lg-at sm" style="background:${corIni(m.k || ini)};color:#fff;box-shadow:none">${esc(ini)}</span>`;
}
function extEmpresasHTML(X, filtro, titulo) {
  const L = Object.values(X.emp).filter(filtro).sort((a, b) => b.v - a.v), base = Object.values(X.pais).filter(p => filtro({ g: p.g, pais: p.c })).reduce((s, p) => s + p.v, 0);
  const top = L.slice(0, 50), vis = L.slice(0, extNav.n30 === titulo ? 50 : 10), cob = top.reduce((s, m) => s + m.v, 0);
  if (!L.length) return `<div class="card"><h2>${titulo}</h2><p class="sm mut">sem dado: a composição publicada não traz empresas para este grupo.</p></div>`;
  return `<div class="card"><div class="row sp"><h2 style="margin:0">${titulo}</h2><span class="sm mut">${L.length >= 50 ? '50 maiores' : L.length + ' empresa' + (L.length > 1 ? 's' : '')}</span></div>
    <div class="ativos" style="margin-top:8px">${vis.map((m, i) => `<div class="ativo" data-emp="${esc(m.k)}" role="button" tabindex="0"><span class="ext-n">${i + 1}</span>${extLogo(m)}<div class="at-l"><div class="at-t"><b>${esc(m.tk || m.nome)}</b>${regTag(m.g, paisCurto(m))}</div><div class="at-s">${esc(m.nome)}${m.etfs.length > 1 ? ' · em ' + m.etfs.map(esc).join(', ') : ''}</div></div>
      <div class="at-r"><b>${pc(X.total ? m.v / X.total * 100 : 0)}</b><span class="sm mut">${brl(m.v)}</span></div></div>`).join('')}</div>
    ${L.length > 10 ? `<button class="btn ghost block sm" data-n30="${esc(titulo)}" style="margin-top:8px">${extNav.n30 === titulo ? 'Ver só as 10 maiores' : 'Ver as ' + Math.min(50, L.length) + ' maiores'}</button>` : ''}
    <p class="sm mut">% = peso no seu exterior inteiro. ${L.length < 50 ? `A composição publicada traz só ${L.length} empresa${L.length > 1 ? 's' : ''} deste grupo; elas` : 'As 50 maiores'} cobrem ${pc(base ? cob / base * 100 : 0)} deste grupo${cob < base * 0.995 ? ' (o resto são empresas menores fora da lista publicada, ou caixa)' : ''}.</p></div>`;
}
const EXT_REG = ['EUA', 'Desenvolvidos', 'Emergentes'];
// Consolidado de todo o exterior: a mesma empresa em mais de um ETF já vem somada (chave "k" em extAgregar)
function extSetoresCardHTML(X) {
  const sv = Object.values(X.set).reduce((s, v) => s + v, 0); if (!(sv > 0)) return '<div class="card"><h2>Ações no exterior por setor</h2><p class="sm mut">sem dado: a composição publicada ainda não traz o setor das empresas.</p></div>';
  const fora = Object.entries(X.setFora).filter(([, v]) => v > 0.005).map(([k, v]) => esc(k === 'Ouro' ? 'Ouro' : k) + ' ' + brl(v)).join(' · ');
  const cl = X.etfs.filter(e => e.C && e.C.tipo !== 'ouro').map(e => esc(e.tk) + ' ' + (Number.isFinite(+e.C.coberturaSetor) ? pc(+e.C.coberturaSetor) : 'sem dado')).join(' · ');
  return `<div class="card"><div class="row sp"><h2 style="margin:0">Ações no exterior por setor</h2><span class="sm mut">${brl(sv)}</span></div>
    <p class="sm mut" style="margin:6px 0 4px">Todas as regiões juntas (EUA, desenvolvidos e emergentes). Toque num setor para ver os grupos e as empresas, da maior para a menor.</p><div id="dnExtS"></div>
    <p class="sm mut">% = peso nas suas ações no exterior. Setor pela classificação GICS da carteira oficial de cada gestora (cobertura por ETF: ${cl}).${fora ? ' Fora dos setores: ' + fora + ' (ouro e caixa ficam à parte).' : ''}</p></div>`;
}
function regTag(g, txt) { const c = EXT_GC[g]; return `<span class="at-p${c ? ' reg' : ''}"${c ? ` style="background:${c}"` : ''}>${esc(txt || '')}</span>`; }
function paisCurto(m) { const n = ((EXT.paises || {})[m.pais] || {}).nome || m.pais || ''; return n === 'Estados Unidos' ? 'EUA' : n; }
function extSetorItens(X) { const L = Object.entries(X.set).filter(([, v]) => v > 0.004).sort((a, b) => b[1] - a[1]); return L.map(([k, v], i) => ({ k, nome: setPT(k), val: v, cor: PAL_AT[i % PAL_AT.length], ic: 'etfs' })); }
function extGrupoItens(X, setor) { return Object.entries(X.gi).filter(([k, x]) => k.split(' | ')[0] === setor && x > 0.004).map(([k, x]) => [k.split(' | ').slice(1).join(' | '), x]).sort((a, b) => b[1] - a[1]).map(([k, x], i) => ({ k, nome: grpPT(k), val: x, cor: PAL_AT[i % PAL_AT.length], ic: 'etfs' })); }
function extSetorHTML(X, setor) {
  const sv = Object.values(X.set).reduce((s, v) => s + v, 0), v = X.set[setor] || 0, gi = extNav.gi || null;
  const G = Object.entries(X.gi).filter(([k, x]) => k.split(' | ')[0] === setor && x > 0.004).map(([k, x]) => [k.split(' | ').slice(1).join(' | '), x]).sort((a, b) => b[1] - a[1]);
  const grp = G.length > 1 ? `<div class="card"><div class="row sp"><h2 style="margin:0">Grupos dentro de ${esc(setPT(setor))}</h2><span class="sm mut">${G.length} grupos</span></div><div id="dnExtG" style="margin-top:6px"></div>
    <p class="sm mut">% = peso dentro do setor. ${gi ? 'Mostrando só ' + esc(grpPT(gi)) + ': toque de novo para ver o setor inteiro.' : 'Toque num grupo para filtrar as empresas.'}</p></div>` : '';
  const L = Object.values(X.emp).filter(m => m.setor === setor && (!gi || m.grupoInd === gi)).sort((a, b) => b.v - a.v), vis = L.slice(0, extNav.nAll), cob = L.reduce((s, m) => s + m.v, 0);
  const base = gi ? (X.gi[setor + ' | ' + gi] || 0) : v;
  const emp = L.length ? `<div class="card"><div class="row sp"><h2 style="margin:0">Empresas${gi ? ' · ' + esc(grpPT(gi)) : ''}</h2><span class="sm mut">${L.length} empresa${L.length > 1 ? 's' : ''}</span></div>
    <div class="ativos" style="margin-top:8px">${vis.map((m, i) => `<div class="ativo" data-emp="${esc(m.k)}" role="button" tabindex="0"><span class="ext-n">${i + 1}</span>${extLogo(m)}<div class="at-l"><div class="at-t"><b>${esc(m.tk || m.nome)}</b>${regTag(m.g, paisCurto(m))}</div><div class="at-s">${esc(m.nome)} · ${esc(grpPT(m.grupoInd || ''))} · via ${m.etfs.map(esc).join(', ')}</div></div>
      <div class="at-r"><b>${pc(sv ? m.v / sv * 100 : 0)}</b><span class="sm mut">${brl(m.v)}</span></div></div>`).join('')}</div>
    <div class="row" style="gap:8px;margin-top:8px">${L.length > vis.length ? `<button class="btn ghost sm" data-extmais style="flex:1">Ver mais ${Math.min(50, L.length - vis.length)}</button>` : ''}${extNav.nAll > 10 ? '<button class="btn ghost sm" data-extmenos style="flex:1">Ver só as 10 maiores</button>' : ''}</div>
    <p class="sm mut">% = peso nas suas ações no exterior. As empresas listadas pelas gestoras somam ${pc(base ? Math.min(100, cob / base * 100) : 0)} ${gi ? 'deste grupo' : 'deste setor'} (${brl(cob)} de ${brl(base)}); o resto são empresas menores fora da lista publicada.</p></div>`
    : '<div class="card"><p class="sm mut">sem dado: a lista publicada não traz empresas deste setor.</p></div>';
  return `<div class="card"><h2>${esc(setPT(setor))}</h2><p class="sm mut" style="margin:-4px 0 0">${brl(v)} · ${pc(sv ? v / sv * 100 : 0)} das suas ações no exterior${G.length === 1 ? ' · grupo único na classificação: ' + esc(grpPT(G[0][0])) : ''}</p></div>` + grp + emp;
}
function extConsolidadoHTML(X) {
  const T = X.total || 1, acoesV = EXT_REG.reduce((s, g) => s + (X.g[g] || 0), 0);
  const reg = EXT_REG.filter(g => X.g[g] > 0).map(g => `<button class="alr" data-extr="${g}"><i style="background:${EXT_GC[g]}"></i><span class="alr-n"><b>${esc(EXT_GN[g])}</b><span class="ext-bar" style="margin-top:4px"><i style="width:${(X.g[g] / (acoesV || 1) * 100).toFixed(2)}%;background:${EXT_GC[g]}"></i></span></span><span class="alr-v"><b>${pc(X.g[g] / T * 100)}</b><small>${brl(X.g[g])}</small></span></button>`).join('');
  const PS = Object.values(X.pais).filter(p => EXT_REG.includes(p.g) && p.v > 0).sort((a, b) => b.v - a.v), psVis = extNav.pAll ? PS : PS.slice(0, 10);
  const fora = ['Ouro', 'Outros', 'Sem composição'].filter(k => X.g[k] > 0).map(k => esc(EXT_GN[k]) + ' ' + brl(X.g[k])).join(' · ');
  const E = Object.values(X.emp).sort((a, b) => b.v - a.v), eVis = E.slice(0, extNav.nAll), cobE = E.reduce((s, m) => s + m.v, 0);
  const inteiro = x => Number.isInteger(+x) && +x >= 0 ? String(+x) : 'sem dado';
  const porEtf = X.etfs.filter(e => e.C && e.C.tipo !== 'ouro' && e.C.nEmpresas).map(e => `${esc(e.tk)} ${inteiro((e.C.empresas || []).length)} de ${inteiro(e.C.nEmpresas)} empresas (${Number.isFinite(+e.C.cobertura) ? pc(+e.C.cobertura) : 'sem dado'} do fundo)`).join(' · ');
  return `<div class="card"><h2>Ações no exterior por região</h2><p class="sm mut" style="margin:-4px 0 6px">${brl(acoesV)} · ${pc(acoesV / T * 100)} do exterior. Toque numa região para abrir.</p><div class="legs">${reg}</div></div>
    <div class="card"><div class="row sp"><h2 style="margin:0">Países</h2><span class="sm mut">${PS.length} país${PS.length === 1 ? '' : 'es'}</span></div>
      <div class="ativos" style="margin-top:8px">${psVis.map((p, i) => `<div class="ativo" data-extpais="${esc(p.g)}|${esc(p.c)}" role="button" tabindex="0"><span class="ext-n">${i + 1}</span><div class="at-l"><div class="at-t"><b>${esc(p.nome)}</b>${regTag(p.g, p.g === 'EUA' ? 'EUA' : p.g)}</div><div class="at-s">via ${Object.keys(p.porEtf).map(esc).join(', ')}</div></div><div class="at-r"><b>${pc(p.v / T * 100)}</b><span class="sm mut">${brl(p.v)}</span></div></div>`).join('')}</div>
      ${PS.length > 10 ? `<button class="btn ghost block sm" data-extpall style="margin-top:8px">${extNav.pAll ? 'Ver só os 10 maiores' : 'Ver todos os ' + PS.length + ' países'}</button>` : ''}
      <p class="sm mut">% = peso no seu exterior inteiro.${fora ? ' Fora da lista de países (não têm país): ' + fora + '.' : ''}</p></div>
    <div class="card"><div class="row sp"><h2 style="margin:0">Empresas</h2><span class="sm mut">${E.length} empresas</span></div>
      <div class="ativos" style="margin-top:8px">${eVis.map((m, i) => `<div class="ativo" data-emp="${esc(m.k)}" role="button" tabindex="0"><span class="ext-n">${i + 1}</span>${extLogo(m)}<div class="at-l"><div class="at-t"><b>${esc(m.tk || m.nome)}</b>${regTag(m.g, paisCurto(m))}</div><div class="at-s">${esc(m.nome)}${m.etfs.length > 1 ? ' · em ' + m.etfs.map(esc).join(', ') : ''}</div></div><div class="at-r"><b>${pc(m.v / T * 100)}</b><span class="sm mut">${brl(m.v)}</span></div></div>`).join('')}</div>
      <div class="row" style="gap:8px;margin-top:8px">${E.length > eVis.length ? `<button class="btn ghost sm" data-extmais style="flex:1">Ver mais ${Math.min(50, E.length - eVis.length)}</button>` : ''}${extNav.nAll > 10 ? '<button class="btn ghost sm" data-extmenos style="flex:1">Ver só as 10 maiores</button>' : ''}</div>
      <p class="sm mut">Mesma empresa em mais de um ETF aparece uma vez, somada. A composição publicada pelas gestoras lista empresas que somam ${pc(acoesV ? cobE / acoesV * 100 : 0)} das suas ações no exterior (${brl(cobE)} de ${brl(acoesV)}); o resto são empresas menores fora da lista publicada. ${porEtf ? 'Por ETF: ' + porEtf + '.' : ''}</p></div>
    ${extSetoresCardHTML(X)}`;
}
// níveis: Exterior (ações no exterior × ouro × outros) → Ações no exterior (EUA/Desenv./Emerg.) → região (países) → país (empresas)
function pExt(box) {
  if (EXT_EST === 'nao') { carregarExterior(); }
  if (!EXT) { box.innerHTML = `<div class="card"><h2>Exterior por dentro dos ETFs</h2><p class="sm mut">${EXT_EST === 'ausente' ? 'sem dado: a composição dos ETFs (exterior_composicao.json) ainda não foi publicada.' : 'Carregando a composição dos ETFs…'}</p></div>`; return; }
  const X = extAgregar(), T = X.total || 1, acoesV = EXT_REG.reduce((s, g) => s + (X.g[g] || 0), 0);
  const fontes = X.etfs.map(e => e.C ? `${esc(e.tk)}: ${esc(e.C.gestora || '')}${e.C.subjacente ? ' → ' + esc(e.C.subjacente) : ''}, composição de ${e.C.data ? dBR(e.C.data) : 'data não informada'}` : `${esc(e.tk)}: sem composição`).join(' · ');
  const ultT = (extNav.trilha || []).slice(-1)[0], rotDe = ultT ? (!ultT.g ? 'Exterior' : ultT.g === 'ACOES' ? 'Ações no exterior' : ultT.p ? 'Exterior' : (EXT_GN[ultT.g] || 'Exterior')) : null;
  const g = extNav.g, voltar = (rot, v) => `<div class="al-h"><button class="al-back" data-extb aria-label="Voltar">‹ ${esc(rotDe || rot)}</button><span class="sm mut">${brl(v)} · ${pc(v / T * 100)} do exterior</span></div>`;
  const bindDn = (id, itens, fn) => { $$('#' + id + ' [data-dk]', box).forEach(b => { const k = b.dataset.dk; b.onclick = () => fn(k); }); const dn = $('#' + id + ' [data-donut]', box); if (dn) dn.onclick = e => { const k = alocFatia(e, dn, itens); if (k) fn(k); }; };
  if (!g) {
    const itens = [{ k: 'ACOES', nome: 'Ações no exterior', val: acoesV, cor: '#2f5bd3', ic: 'etfs' }, { k: 'Ouro', nome: 'Ouro', val: X.g.Ouro || 0, cor: EXT_GC.Ouro, ic: 'cripto' }, { k: 'Outros', nome: 'Caixa e outros', val: X.g.Outros || 0, cor: EXT_GC.Outros, ic: 'caixa' }, { k: 'Sem composição', nome: EXT_GN['Sem composição'], val: X.g['Sem composição'] || 0, cor: EXT_GC['Sem composição'], ic: 'caixa' }].filter(x => x.val > 0.004);
    box.innerHTML = `<div class="card"><div class="row sp"><h2 style="margin:0">Exterior por dentro dos ETFs</h2><span class="sm mut">${brl(X.total)}</span></div>
        <p class="sm mut" style="margin:6px 0 4px">Consolidado de todos os seus ETFs. Toque para abrir.</p><div id="dnExt"></div></div>
      ${extConsolidadoHTML(X)}
      <div class="card"><h2>Por ETF</h2>${X.etfs.slice().sort((a, b) => b.v - a.v).map(e => `<div class="ext-e"><div class="row sp"><span>${logoHTML(e.tk, 'sm')} <b>${esc(e.tk)}</b> <span class="sm mut">${esc(e.C ? (e.C.indice || e.C.nome || '') : 'sem composição')}</span></span><b class="sm">${brl(e.v)}</b></div>
        <div class="ext-bar">${EXT_G.filter(k => e.g[k] > 0).map(k => `<i style="width:${e.g[k] / e.v * 100}%;background:${EXT_GC[k]}" title="${esc(EXT_GN[k])}"></i>`).join('')}</div></div>`).join('')}
        <div class="pleg">${EXT_G.filter(k => X.g[k] > 0).map(k => `<span><i style="background:${EXT_GC[k]}"></i>${esc(EXT_GN[k])}</span>`).join('')}</div></div>
      <p class="sm mut" style="margin:0 4px 12px">Composição oficial: ${fontes}. Países por ${esc(EXT.classificacao || '—')}.</p>`;
    dnMontar('dnExt', itens, { titulo: 'Exterior', sub: pc(X.total / (resumo().total || 1) * 100) + ' da carteira' });
    bindDn('dnExt', itens, k => extIr(k, null));
    { const iS = extSetorItens(X); if (iS.length && $('#dnExtS', box)) { dnMontar('dnExtS', iS, { titulo: 'Setores', total: iS.reduce((s2, x) => s2 + x.val, 0) }); bindDn('dnExtS', iS, k => { extNav.gi = null; extNav.nAll = 10; extIr('SETOR', k); }); } }
  } else if (g === 'SETOR') {
    box.innerHTML = voltar('Exterior', X.set[extNav.p] || 0) + extSetorHTML(X, extNav.p);
    { const iG = extGrupoItens(X, extNav.p); if (iG.length > 1 && $('#dnExtG', box)) { dnSel.dnExtG = extNav.gi || null; dnMontar('dnExtG', iG, { titulo: setPT(extNav.p), total: X.set[extNav.p] || 0 }); bindDn('dnExtG', iG, k => { extNav.gi = extNav.gi === k ? null : k; extNav.nAll = 10; pExt(box); }); } }
  } else if (g === 'ACOES') {
    const itens = EXT_REG.filter(r => X.g[r] > 0.004).map(r => ({ k: r, nome: EXT_GN[r], val: X.g[r], cor: EXT_GC[r], ic: r === 'EUA' ? 'acoes' : 'etfs' }));
    box.innerHTML = voltar('Exterior', acoesV) + `<div class="card"><h2>Ações no exterior por região</h2><p class="sm mut" style="margin:-4px 0 4px">Toque numa região para ver os países e as empresas.</p><div id="dnExtR"></div></div>`
      + EXT_REG.filter(r => X.g[r] > 0.004).map(r => extEmpresasHTML(X, m => m.g === r, 'Maiores empresas · ' + EXT_GN[r])).join('');
    dnMontar('dnExtR', itens, { titulo: 'Ações no exterior', total: acoesV });
    bindDn('dnExtR', itens, k => extIr(k, null));
  } else if (EXT_REG.includes(g) && !extNav.p) {
    const PS = Object.values(X.pais).filter(p => p.g === g).sort((a, b) => b.v - a.v), gv = X.g[g] || 0;
    const itens = PS.map((p, i) => ({ k: p.c, nome: p.nome, val: p.v, cor: PAL_AT[i % PAL_AT.length], ic: 'etfs' }));
    box.innerHTML = voltar('Ações no exterior', gv) + (PS.length > 1 ? `<div class="card"><h2>${esc(EXT_GN[g])} por país</h2><p class="sm mut" style="margin:-4px 0 4px">Toque num país para ver as empresas dele.</p><div id="dnExtP"></div></div>` : '')
      + extEmpresasHTML(X, m => m.g === g, 'Maiores empresas · ' + EXT_GN[g]);
    if (PS.length > 1) { dnMontar('dnExtP', itens, { titulo: EXT_GN[g], total: gv }); bindDn('dnExtP', itens, k => extIr(g, k)); }
  } else if (extNav.p) {
    const p = X.pais[extNav.p] || { nome: extNav.p, v: 0, porEtf: {} };
    box.innerHTML = voltar(EXT_GN[g] || 'Exterior', p.v) + `<div class="card"><h2>${esc(p.nome)}: de onde vem</h2>${extOrigemHTML(p.porEtf, p.v)}</div>` + extEmpresasHTML(X, m => m.pais === extNav.p, 'Maiores empresas · ' + esc(p.nome));
  } else {
    box.innerHTML = voltar('Exterior', X.g[g] || 0) + `<div class="card"><p class="sm mut">${g === 'Ouro' ? 'Ouro físico (via ETF): não tem país nem empresa.' : g === 'Outros' ? 'Caixa, futuros e outros itens dos ETFs, sem país definido.' : 'ETF sem composição publicada na base: fica fora da divisão por país.'}</p></div>`;
  }
  const b = $('[data-extb]', box); if (b) b.onclick = navBack;
  $$('[data-extr]', box).forEach(r => r.onclick = () => extIr(r.dataset.extr, null));
  $$('[data-extpais]', box).forEach(r => r.onclick = () => { const [g, c] = r.dataset.extpais.split('|'); extIr(g, c); });
  { const x = $('[data-extpall]', box); if (x) x.onclick = () => { extNav.pAll = !extNav.pAll; pExt(box); }; }
  { const x = $('[data-extmais]', box); if (x) x.onclick = () => { extNav.nAll += 50; pExt(box); }; }
  { const x = $('[data-extmenos]', box); if (x) x.onclick = () => { extNav.nAll = 10; pExt(box); }; }
  $$('[data-n30]', box).forEach(b => b.onclick = () => { extNav.n30 = extNav.n30 === b.dataset.n30 ? false : b.dataset.n30; pExt(box); });
  $$('[data-emp]', box).forEach(r => r.onclick = () => { const m = X.emp[r.dataset.emp]; if (!m) return; sheet(m.tk || m.nome, `<div class="dh">${extLogo(m).replace('lg-at sm', 'lg-at lg')}<div><b>${esc(m.nome)}</b><small>${esc(((EXT.paises || {})[m.pais] || {}).nome || m.pais || '')} · ${esc(EXT_GN[m.g] || m.g)}</small></div></div>
      <div class="dkp"><div><span>Sua exposição</span><b>${brl(m.v)}</b><small>${pc(m.v / T * 100)} do exterior · ${pc(m.v / (resumo().total || 1) * 100)} da carteira</small></div></div><h3>De onde vem (por ETF)</h3>${extOrigemHTML(m.porEtf || {}, m.v)}${perfilHTML(m.k)}`, null); });
}
function extOrigemHTML(por, tot) {
  const L = Object.entries(por).sort((a, b) => b[1] - a[1]);
  return L.map(([tk, v]) => `<div class="idl">${logoHTML(tk, 'sm')}<div><div class="row sp"><b>${esc(tk)}</b><span class="sm">${brl(v)} <span class="mut">· ${pc(tot ? v / tot * 100 : 0)}</span></span></div><div class="idb"><i style="width:${tot ? v / tot * 100 : 0}%"></i></div></div></div>`).join('') || '<p class="sm mut">—</p>';
}
function extIr(g, p) {
  const ant = { g: extNav.g, p: extNav.p };
  extNav.trilha = [...(extNav.trilha || []), ant];   // de onde veio: rótulo do voltar
  navPush(() => { extNav.g = ant.g; extNav.p = ant.p; extNav.n30 = false; extNav.trilha = (extNav.trilha || []).slice(0, -1); if (tab === 0 && subC === 'patr' && patrV === 'ext') rSub(); }, () => tab === 0 && subC === 'patr' && patrV === 'ext' && extNav.g === g && extNav.p === p, () => { extNav.trilha = (extNav.trilha || []).slice(0, -1); if (extNav.g === g && extNav.p === p) { extNav.g = ant.g; extNav.p = ant.p; } });
  extNav.g = g; extNav.p = p; extNav.n30 = false; rSub(); window.scrollTo(0, 0);
}

// ───────── SETORES: Brasil + exterior juntos (dono, 29/12/2026; setor GICS do Brasil pelo Meridiano em setores_brasil_gics.json, só para esta tela) ─────────
let SETBR = null, SETBR_EST = 'nao'; const setNav = { s: null, gi: null, nAll: 15 };
async function carregarSetBR() { if (SETBR_EST !== 'nao') return; SETBR_EST = 'carregando'; try { const r = await fetch('setores_brasil_gics.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); SETBR = await r.json(); SETBR_EST = 'ok'; } catch (e) { SETBR_EST = 'erro'; } if (tab === 0 && subC === 'patr' && patrV === 'set') rSub(); }
function setIr(sk) { const ant = { s: setNav.s, gi: setNav.gi }; navPush(() => { setNav.s = ant.s; setNav.gi = ant.gi; if (tab === 0 && subC === 'patr' && patrV === 'set') rSub(); }, () => tab === 0 && subC === 'patr' && patrV === 'set' && setNav.s === sk); setNav.s = sk; setNav.gi = null; setNav.nAll = 15; rSub(); window.scrollTo(0, 0); }
function pSet(box) {
  if (EXT_EST === 'nao') carregarExterior(); if (SETBR_EST === 'nao') carregarSetBR();
  if (!EXT || SETBR_EST !== 'ok') { box.innerHTML = `<div class="card"><h2>Setores: Brasil + exterior</h2><p class="sm mut">${EXT_EST === 'ausente' || SETBR_EST === 'erro' ? 'sem dado: falta a composição dos ETFs ou a tabela de setores das ações do Brasil.' : 'Carregando…'}</p></div>`; return; }
  const X = extAgregar(), M = (SETBR && SETBR.acoes) || {};
  const set = {}, gi = {}, emp = [], semCl = [];
  for (const a of (S.ativos || []).filter(a => a.classe === 'acoes' && a.qtd > 0)) {
    const v = vAt(a); if (!(v > 0)) continue; const c = M[a.ticker];
    if (!c || !c.setor) { semCl.push(a.ticker); set['Sem classificação'] = (set['Sem classificação'] || 0) + v; emp.push({ k: 'BR:' + a.ticker, tk: a.ticker, nome: a.nome || a.ticker, setor: 'Sem classificação', grupoInd: '', v, br: true, logo: a.ticker }); continue; }
    set[c.setor] = (set[c.setor] || 0) + v; const gk = c.setor + ' | ' + c.grupoInd; gi[gk] = (gi[gk] || 0) + v;
    emp.push({ k: 'BR:' + a.ticker, tk: a.ticker, nome: a.nome || a.ticker, setor: c.setor, grupoInd: c.grupoInd, v, br: true, logo: a.ticker, oficial: c.oficial !== false });
  }
  const vBR = emp.reduce((s2, m) => s2 + m.v, 0), vEX = Object.values(X.set).reduce((s2, v) => s2 + v, 0);
  for (const [k, v] of Object.entries(X.set)) set[k] = (set[k] || 0) + v;
  for (const [k, v] of Object.entries(X.gi)) gi[k] = (gi[k] || 0) + v;
  for (const m of Object.values(X.emp)) if (m.setor) emp.push({ ...m, br: false });
  const T = vBR + vEX, pcT = v => pc(T ? v / T * 100 : 0);
  const tagBR = '<span class="at-p reg" style="background:#15803d">Brasil</span>';
  const linhaEmp = (m, i) => `<div class="ativo" data-emp="${esc(m.k)}"><span class="ext-n">${i + 1}</span>${m.br ? logoHTML(m.logo, 'sm') : extLogo(m)}<div class="at-l"><div class="at-t"><b>${esc(m.tk || m.nome)}</b>${m.br ? tagBR : regTag(m.g, paisCurto(m))}</div><div class="at-s">${esc(m.nome)}${m.grupoInd ? ' · ' + esc(grpPT(m.grupoInd)) : ''}${m.br ? '' : ' · via ' + m.etfs.map(esc).join(', ')}</div></div><div class="at-r"><b>${pcT(m.v)}</b><span class="sm mut">${brl(m.v)}</span></div></div>`;
  const bindDn = (id, itens, fn) => { $$('#' + id + ' [data-dk]', box).forEach(b => { const k = b.dataset.dk; b.onclick = () => fn(k); }); const dn = $('#' + id + ' [data-donut]', box); if (dn) dn.onclick = e => { const k = alocFatia(e, dn, itens); if (k) fn(k); }; };
  const nota = `<p class="sm mut">% = peso em todas as suas ações (Brasil ${brl(vBR)} + parte em ações dos ETFs ${brl(vEX)} = ${brl(T)}). FIIs, renda fixa, ouro, caixa dos ETFs e Bitcoin ficam fora. Setor pela classificação GICS: exterior da carteira oficial de cada gestora; Brasil pela tabela do especialista${Object.values(M).some(c => c.oficial === false) ? ' (' + Object.entries(M).filter(([, c]) => c.oficial === false).map(([k]) => esc(k)).join(', ') + ' sem fonte oficial do setor, a confirmar)' : ''}. Só para esta tela: o setor que o motor usa no teto de 15% não muda.${semCl.length ? ' Sem classificação: ' + semCl.map(esc).join(', ') + '.' : ''}</p>`;
  if (!setNav.s) {
    const itens = Object.entries(set).filter(([, v]) => v > 0.004).sort((a, b) => b[1] - a[1]).map(([k, v], i) => ({ k, nome: k === 'Sem classificação' ? k : setPT(k), val: v, cor: PAL_AT[i % PAL_AT.length], ic: 'acoes' }));
    const brS = k => emp.filter(m => m.br && m.setor === k).reduce((s2, m) => s2 + m.v, 0);
    box.innerHTML = `<div class="card"><div class="row sp"><h2 style="margin:0">Setores: Brasil + exterior</h2><span class="sm mut">${brl(T)}</span></div>
      <p class="sm mut" style="margin:6px 0 4px">Todas as suas ações juntas, do Brasil e de dentro dos ETFs. Toque num setor para ver os grupos e as empresas, da maior para a menor.</p><div id="dnSet"></div>${nota}</div>
      <div class="card"><h2>Brasil × exterior em cada setor</h2>${itens.map(x => { const b = brS(x.k), e = x.val - b; return `<div class="ext-e"><div class="row sp"><span class="sm"><b>${esc(x.nome)}</b></span><span class="sm mut">Brasil ${pcT(b)} · exterior ${pcT(e)}</span></div><div class="ext-bar"><i style="width:${b / (x.val || 1) * 100}%;background:#15803d"></i><i style="width:${e / (x.val || 1) * 100}%;background:#2f5bd3"></i></div></div>`; }).join('')}
      <div class="pleg"><span><i style="background:#15803d"></i>Brasil</span><span><i style="background:#2f5bd3"></i>Exterior (ETFs)</span></div></div>`;
    dnMontar('dnSet', itens, { titulo: 'Ações', total: T }); bindDn('dnSet', itens, k => setIr(k));
    return;
  }
  const sk = setNav.s, v = set[sk] || 0, G = Object.entries(gi).filter(([k, x]) => k.split(' | ')[0] === sk && x > 0.004).map(([k, x], i) => ({ k: k.split(' | ').slice(1).join(' | '), x })).sort((a, b) => b.x - a.x);
  const iG = G.map((g, i) => ({ k: g.k, nome: grpPT(g.k), val: g.x, cor: PAL_AT[i % PAL_AT.length], ic: 'acoes' }));
  const L = emp.filter(m => m.setor === sk && (!setNav.gi || m.grupoInd === setNav.gi)).sort((a, b) => b.v - a.v), vis = L.slice(0, setNav.nAll);
  const vb = L.filter(m => m.br).reduce((s2, m) => s2 + m.v, 0);
  box.innerHTML = `<div class="al-h"><button class="al-back" data-setb aria-label="Voltar">‹ Setores</button><span class="sm mut">${brl(v)} · ${pcT(v)} das suas ações</span></div>
    <div class="card"><h2>${esc(sk === 'Sem classificação' ? sk : setPT(sk))}</h2><p class="sm mut" style="margin:-4px 0 0">${brl(v)} · ${pcT(v)} de todas as suas ações${iG.length === 1 ? ' · grupo único: ' + esc(iG[0].nome) : ''}</p></div>
    ${iG.length > 1 ? `<div class="card"><div class="row sp"><h2 style="margin:0">Grupos dentro do setor</h2><span class="sm mut">${iG.length} grupos</span></div><div id="dnSetG" style="margin-top:6px"></div><p class="sm mut">${setNav.gi ? 'Mostrando só ' + esc(grpPT(setNav.gi)) + ': toque de novo para ver o setor inteiro.' : 'Toque num grupo para filtrar as empresas.'}</p></div>` : ''}
    <div class="card"><div class="row sp"><h2 style="margin:0">Empresas${setNav.gi ? ' · ' + esc(grpPT(setNav.gi)) : ''}</h2><span class="sm mut">${L.length} · Brasil ${brl(vb)}</span></div>
      <div class="ativos" style="margin-top:8px">${vis.map(linhaEmp).join('')}</div>
      ${L.length > vis.length ? `<button class="btn ghost block sm" data-setmais style="margin-top:8px">Ver mais ${Math.min(50, L.length - vis.length)}</button>` : ''}
      <p class="sm mut">% = peso em todas as suas ações (Brasil + exterior). No exterior aparecem só as empresas que as gestoras listam; o resto do setor são empresas menores fora da lista publicada.</p></div>`;
  if (iG.length > 1) { dnSel.dnSetG = setNav.gi || null; dnMontar('dnSetG', iG, { titulo: 'Grupos', total: v }); bindDn('dnSetG', iG, k => { setNav.gi = setNav.gi === k ? null : k; setNav.nAll = 15; pSet(box); }); }
  const b = $('[data-setb]', box); if (b) b.onclick = navBack;
  const mm = $('[data-setmais]', box); if (mm) mm.onclick = () => { setNav.nAll += 50; pSet(box); };
}

// ───────── RENTABILIDADE ─────────
let rentPer = 'inicio', rentTipo = 'todos', rentOn = { carteira: 1, CDI: 1, IPCA: 1, IBOV: 1, IFIX: 1 }, rentAtTipo = 'todos', rentProv = true;
const RCOR = { carteira: 'var(--em)', CDI: '#c9a227', IPCA: '#14a38b', IBOV: '#d6558f', IFIX: '#7c5cd6' }, RNOME = { carteira: 'Carteira', CDI: 'CDI', IPCA: 'IPCA', IBOV: 'Ibovespa', IFIX: 'IFIX' };
const rcK = () => rentProv ? 'carteira' : 'carteiraSem';
function rRent(el) {
  const RT = rentRes(), RB = window.Rentab;
  if (!RT) { el.innerHTML = `<div class="sub-in"><div class="card"><h2>Rentabilidade</h2><p class="sm mut">${HIST_EST === 'carregando' ? 'Carregando o histórico de preços e índices…' : !RB ? 'O cálculo (rentabilidade.js) não carregou. Recarregue com internet.' : 'sem dado: o histórico de preços (historico.json) ainda não foi publicado pelo robô.'}</p></div></div>`; return; }
  const tot = RT.total || {}, m12 = RT.m12 || {}, K = rcK(), GN = rentProv ? RT.ganho : (RT.ganhoSem || RT.ganho), provTxt = rentProv ? 'com proventos' : 'sem proventos';
  const ifixKpi = v => RT.idx && RT.idx.IFIX && RT.idx.IFIX.some(x => x != null) ? `<div><span>IFIX</span><b>${pcS(v)}</b></div>` : '';
  const pend = RT.pendentes && RT.pendentes.length ? `<div class="alert warn"><div><b>A confirmar: ${RT.pendentes.length} compra(s) depois do último pregão do histórico</b><span>${RT.pendentes.map(p => esc(p.papel) + ' ' + nf(p.qtd, p.qtd < 1 ? 8 : 0) + ' (' + brl(p.custo) + ')').join(' · ')}. Entram na rentabilidade quando o fechamento do dia chegar; investido e ganho abaixo ainda não incluem estas compras.</span></div></div>` : '';
  el.innerHTML = `<div class="sub-in">${pend}<div class="fil" style="margin:0 0 4px"><button data-rpv="1" class="${rentProv ? 'on' : ''}">Com proventos</button><button data-rpv="0" class="${rentProv ? '' : 'on'}">Sem proventos</button></div>
    <p class="sm ${rentProv ? 'mut' : ''}" style="margin:0 4px 8px${rentProv ? '' : ';color:var(--gold)'}">IFIX e Ibovespa já contam os proventos reinvestidos: a comparação justa com eles é a carteira <b>com proventos</b>.</p><div class="hcar" id="hcar">
      <div class="card hero2 hc"><div class="row sp"><span class="lbl">Rentabilidade total · desde ${dBR(RT.inicio)} · ${provTxt}</span></div><div class="big ${varCls(tot[K])}">${pcS(tot[K])}</div>
        <div class="kpis"><div><span>CDI</span><b>${pcS(tot.CDI)}</b></div><div><span>IPCA</span><b>${pcS(tot.IPCA)}</b></div><div><span>Ibovespa</span><b>${pcS(tot.IBOV)}</b></div>${ifixKpi(tot.IFIX)}</div><p class="upd">Sem contar aporte como ganho (rentabilidade por cota)${RT.ifixAte ? ' · IFIX da B3 até ' + dBR(RT.ifixAte) : ''}</p></div>
      <div class="card hero2 hc"><div class="row sp"><span class="lbl">Últimos 12 meses${RT.inicio > addMonths(RT.fim, -12) ? ' (carteira mais nova: desde o início)' : ''}</span></div><div class="big ${varCls(m12[K])}">${pcS(m12[K])}</div>
        <div class="kpis"><div><span>CDI</span><b>${pcS(m12.CDI)}</b></div><div><span>IPCA</span><b>${pcS(m12.IPCA)}</b></div><div><span>Ibovespa</span><b>${pcS(m12.IBOV)}</b></div>${ifixKpi(m12.IFIX)}</div></div>
      <div class="card hero2 hc"><div class="row sp"><span class="lbl">Ganho em reais · ${provTxt}</span></div>${(() => { const n = RT.dias.length - 1, g = GN[n]; return `<div class="big ${varCls(g)}">${sinal(g)}${brl(Math.abs(g))}</div><div class="kpis"><div><span>Investido</span><b>${brl(RT.investido[n])}</b></div><div><span>Valor hoje</span><b>${brl(RT.valor[n])}</b></div><div><span>Proventos</span><b>${rentProv ? brl(RT.proventosAcum[n] || 0) : 'fora'}</b></div></div>`; })()}<p class="upd">Ativos com histórico de compras (${RT.incluidos.length})</p></div>
    </div>${heroDots()}
    <div class="card"><h2>Carteira × índices</h2>
      <div class="fil">${[['1m', '1 mês'], ['3m', '3 meses'], ['6m', '6 meses'], ['12m', '12 meses'], ['inicio', 'Início']].map(([k, n]) => `<button data-rp="${k}" class="${k === rentPer ? 'on' : ''}">${n}</button>`).join('')}</div>
      ${RT.porClasse ? `<div class="fil">${[['todos', 'Todos'], ['acoes', 'Ações'], ['fiis', 'FIIs'], ['etfs', 'Exterior'], ['tesouro', 'Tesouro'], ['cripto', 'Bitcoin']].filter(([k]) => k === 'todos' || RT.porClasse[k]).map(([k, n]) => `<button data-rt="${k}" class="${k === rentTipo ? 'on' : ''}">${n}</button>`).join('')}</div>` : ''}
      <div class="rlg">${Object.keys(RNOME).filter(k => k !== 'IFIX' || (RT.idx && RT.idx.IFIX && RT.idx.IFIX.some(x => x != null))).map(k => `<button data-ro="${k}" class="${rentOn[k] ? 'on' : ''}" style="--c:${RCOR[k]}"><i></i>${RNOME[k]}</button>`).join('')}</div>
      <div id="rcBox"></div></div>
    <div class="card"><h2>Rentabilidade mês a mês</h2><div id="rtTab"></div></div>
    <div class="card"><h2>Performance por ativo</h2>
      <div class="fil">${[['todos', 'Todos'], ['acoes', 'Ações'], ['fiis', 'FIIs'], ['etfs', 'ETFs']].filter(([k]) => k === 'todos' || RT.porAtivo.some(p => p.classe === k)).map(([k, n]) => `<button data-ra="${k}" class="${k === rentAtTipo ? 'on' : ''}">${n}</button>`).join('')}</div>
      <div id="rtAt"></div></div>
    <p class="sm mut" style="margin:0 4px 12px">Como calcula: preço de fechamento de cada dia (historico.json; ativo em dólar × dólar do dia; Tesouro pelo preço oficial do Tesouro Direto) × quantidade que você tinha (extratos da B3 e da conta internacional); cada compra entra como aporte, não como ganho; proventos recebidos somam. ${RT.fora && RT.fora.length ? 'Fora do cálculo: ' + esc(RT.fora.map(f => f.papel + ' (' + f.motivo + ')').join('; ')) + '.' : ''} ${RT.avisos && RT.avisos.length ? esc(RT.avisos.join(' · ')) : ''}</p></div>`;
  heroBind(); rentGraf(RT); rentTabela(RT); rentAtivos(RT);
  $$('[data-rpv]', el).forEach(b => b.onclick = () => { rentProv = b.dataset.rpv === '1'; rRent(el); });
  $$('[data-rp]', el).forEach(b => b.onclick = () => { rentPer = b.dataset.rp; $$('[data-rp]', el).forEach(k => k.classList.toggle('on', k === b)); rentGraf(RT); });
  $$('[data-rt]', el).forEach(b => b.onclick = () => { rentTipo = b.dataset.rt; $$('[data-rt]', el).forEach(k => k.classList.toggle('on', k === b)); rentGraf(RT); });
  $$('[data-ro]', el).forEach(b => b.onclick = () => { rentOn[b.dataset.ro] = rentOn[b.dataset.ro] ? 0 : 1; if (!Object.values(rentOn).some(Boolean)) rentOn.carteira = 1; $$('[data-ro]', el).forEach(k => k.classList.toggle('on', !!rentOn[k.dataset.ro])); rentGraf(RT); });
  $$('[data-ra]', el).forEach(b => b.onclick = () => { rentAtTipo = b.dataset.ra; $$('[data-ra]', el).forEach(k => k.classList.toggle('on', k === b)); rentAtivos(RT); });
}
function rentSerie(RT) {
  const RB = window.Rentab; let s = null;
  try { s = RB.serie(RT, rentPer, rentTipo === 'todos' ? null : rentTipo, rentProv); } catch (e) { s = null; }
  if (!s) try { s = RB.serie(RT, rentPer, null, rentProv); } catch (e) { s = null; }
  return s;   // { dias:[], carteira:[], CDI:[], IPCA:[], IBOV:[] } índices base 1
}
function rentGraf(RT) {
  const box = $('#rcBox'); if (!box) return; const s = rentSerie(RT);
  if (!s || !s.dias || s.dias.length < 2) { box.innerHTML = '<p class="sm mut">Período curto demais para o gráfico.</p>'; return; }
  const ks = Object.keys(RNOME).filter(k => rentOn[k] && Array.isArray(s[k])), n = s.dias.length;
  const pct = (k, i) => s[k][i] == null ? null : (s[k][i] - 1) * 100;
  const all = ks.flatMap(k => s[k].map((_, i) => pct(k, i))).filter(v => v != null);
  const E = eixo(Math.min(0, ...all), Math.max(0, ...all)), W = 320, Hh = 170, X = i => i / (n - 1) * W, Y = v => (E.hi - v) / ((E.hi - E.lo) || 1) * Hh;
  const path = k => { let d = '', pen = false; for (let i = 0; i < n; i++) { const v = pct(k, i); if (v == null) { pen = false; continue; } d += (pen ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); pen = true; } return d; };
  const xl = [0, Math.round((n - 1) / 2), n - 1].map(i => `<span style="left:${X(i) / W * 100}%">${dBR(s.dias[i]).slice(0, 5)}</span>`).join('');
  box.innerHTML = `<div class="rtt" id="rtt"></div><div class="rc"><div class="pg-y">${E.ts.slice().reverse().map(v => `<span>${nf(v, E.passo < 1 ? 1 : 0)}%</span>`).join('')}</div>
    <div class="rc-p"><svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none">${E.ts.map(v => `<line x1="0" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" class="${v === 0 ? 'z' : ''}"/>`).join('')}${ks.map(k => `<path d="${path(k)}" style="stroke:${RCOR[k]}" class="${k === 'carteira' ? 'main' : ''}"/>`).join('')}<line id="rcx" x1="-9" x2="-9" y1="0" y2="${Hh}" class="cur"/></svg><div class="rc-x">${xl}</div></div></div>`;
  const p = $('.rc-p', box), tt = $('#rtt', box), cur = $('#rcx', box);
  const mostra = i => { cur.setAttribute('x1', X(i)); cur.setAttribute('x2', X(i)); tt.innerHTML = `<span>${dBR(s.dias[i])}</span>${ks.map(k => { const v = pct(k, i); return `<span style="--c:${RCOR[k]}"><i></i>${RNOME[k]} <b>${v == null ? '—' : pcS(v)}</b></span>`; }).join('')}`; };
  const mv = e => { const r = p.getBoundingClientRect(), i = Math.round(clamp((e.clientX - r.left) / r.width, 0, 1) * (n - 1)); mostra(i); };
  p.addEventListener('pointerdown', mv); p.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) mv(e); });
  mostra(n - 1);
}
function rentTabela(RT) {
  const box = $('#rtTab'); if (!box) return;
  const anos = [...new Set(RT.mensal.map(m => m.mes.slice(0, 4)))].sort().reverse();
  const cel = v => v == null ? '<td class="mut">—</td>' : `<td class="${varCls(v)}">${nf(v, 2)}</td>`;
  box.innerHTML = `<div class="tbw"><table class="tb rtb"><thead><tr><th class="fx">Ano</th>${MES3.map(m => `<th>${m}</th>`).join('')}<th>Ano</th><th>Acum.</th></tr></thead><tbody>${anos.map(a => {
    const lin = k => MES3.map((_, i) => { const m = RT.mensal.find(x => x.mes === a + '-' + String(i + 1).padStart(2, '0')); return cel(m ? m[k] : null); }).join('');
    const an = (RT.anual || []).find(x => String(x.ano) === a) || {};
    return `<tr><td class="fx"><b>${a}</b><small>Carteira${rentProv ? '' : ' s/ prov.'}</small></td>${lin(rcK())}${cel(an[rcK()])}${cel(an[rcK()] != null ? RT.total[rcK()] : null)}</tr><tr class="sub"><td class="fx"><small>CDI</small></td>${lin('CDI')}${cel(an.CDI)}${cel(an.CDI != null ? RT.total.CDI : null)}</tr>${RT.mensal.some(m => m.IFIX != null) ? `<tr class="sub"><td class="fx"><small>IFIX</small></td>${lin('IFIX')}${cel(an.IFIX)}${cel(an.IFIX != null ? RT.total.IFIX : null)}</tr>` : ''}`;
  }).join('')}</tbody></table></div><p class="sm mut tb-n">Em %. Mês incompleto = até o último fechamento. Deslize para ver os outros meses.</p>`;
  const w = $('.tbw', box); if (w) w.scrollLeft = w.scrollWidth;
}
function rentAtivos(RT) {
  const box = $('#rtAt'); if (!box) return;
  const rk = rentProv ? 'rent' : 'rentSem', gk = rentProv ? 'ganho' : 'ganhoSem';
  const L = RT.porAtivo.filter(p => rentAtTipo === 'todos' || p.classe === rentAtTipo).map(p => ({ ...p, rent: p[rk] != null ? p[rk] : p.rent, ganho: p[gk] != null ? p[gk] : p.ganho })).sort((a, b) => b.rent - a.rent);
  const mx = Math.max(0.01, ...L.map(p => Math.abs(p.rent)));
  box.innerHTML = `<div class="ativos">${L.map(p => `<div class="ativo pf">${logoHTML(p.papel, 'sm')}<div class="at-l"><div class="at-t"><b>${esc(p.papel)}</b></div><div class="pfb"><i class="${p.rent >= 0 ? 'p' : 'n'}" style="width:${Math.abs(p.rent) / mx * 50}%"></i></div><div class="at-s">${p.investido > 0 ? 'investido ' + brl(p.investido) : 'posição encerrada (incorporada/vendida)'}${p.proventos ? ' · proventos ' + brl(p.proventos) : ''}</div></div>
    <div class="at-r"><span class="at-pill ${varCls(p.rent)}">${pcS(p.rent)}</span><b class="${varCls(p.ganho)}" style="font-size:var(--t-sm)">${sinal(p.ganho)}${brl(Math.abs(p.ganho))}</b></div></div>`).join('') || '<p class="mut sm">Sem ativos neste filtro.</p>'}</div>`;
}

function rResumo(el) {
  const R = resumo(), T = R.total || 0, dia = diaRet(T);
  const inv = S.ativos.filter(a => a.classe !== 'caixa' && a.qtd > 0);
  const aplicado = inv.reduce((s, a) => s + custoAt(a), 0), valorInv = inv.reduce((s, a) => s + vAt(a), 0);
  const res = valorInv - aplicado, resP = aplicado > 0 ? res / aplicado * 100 : 0;
  const cap = S.settings.capSetor, AX = 50;
  const over = Object.entries(R.setores).map(([s, v]) => [s, v / (T || 1) * 100]).filter(x => x[1] > cap).sort((a, b) => b[1] - a[1]);
  const bars = R.classes.filter(x => x.c.id !== 'caixa').map(x => {
    const col = stColor(x.st), c = x.c;
    return `<div class="bar"><div class="bh"><b>${esc(c.nome)}</b><span class="chip ${col}">${pc(x.pct)} · ${stTxt(x.st)}</span></div>
    <div class="track"><div class="band" style="left:${c.min / AX * 100}%;width:${(c.max - c.min) / AX * 100}%"></div><div class="fill c-${col}" style="width:${clamp(x.pct / AX * 100, 0, 100)}%"></div><div class="meta" style="left:${c.meta / AX * 100}%"></div></div>
    <div class="bf"><span>${c.min}% – <b style="color:var(--tx)">meta ${c.meta}%</b> – ${c.max}%</span><span>${brl(x.val)}</span></div></div>`;
  }).join('');
  const cx = R.byId.caixa ? R.byId.caixa.val : 0;
  el.innerHTML = `
  ${over.map(([s, p]) => alertaHTML({ id: 's-' + s, n: 'danger', t: `Setor ${s} em ${pc(p)}, acima do teto de ${cap}%`, d: 'Não aportar mais neste setor.' })).join('')}
  <div class="hcar" id="hcar"><div class="card hero2 hc">
    <div class="row sp"><span class="lbl">Patrimônio</span><button class="ibtn" id="qGo" aria-label="Atualizar cotações">${svgI('refresh')}</button></div>
    <div class="big">${brl(T).replace(/,(\d+)$/, '<span class="cents">,$1</span>')}</div>
    <div class="kpis">
      <div><span>Aplicado</span><b>${brl(aplicado)}</b></div>
      <div><span>Resultado</span><b class="${varCls(res)}">${sinal(res)}${brl(Math.abs(res))}</b><small class="${varCls(res)}">${sinal(resP)}${nf(Math.abs(resP), 2)}%</small></div>
      <div><span>Hoje</span>${dia.ok ? `<b class="${varCls(dia.v)}">${sinal(dia.v)}${brl(Math.abs(dia.v))}</b><small class="${varCls(dia.v)}">${sinal(dia.p)}${nf(Math.abs(dia.p), 2)}%</small>` : '<b class="mut">sem dado</b><small class="mut">sem fechamento anterior</small>'}</div>
    </div>
    <p class="upd" id="qSt">${cotStatus()}${navigator.onLine === false ? ' · offline' : ''}</p>
  </div>${heroExtras()}</div>${heroDots()}
  <div class="card"><div id="alocBox">${alocHTML(R)}</div>
    <details class="more" id="alocBands"${alocSel ? ' hidden' : ''}><summary>Ver bandas de cada classe</summary>${bars}<div class="sm mut">Faixa clara = banda · traço branco = meta · ▼ abaixo (o aporte prioriza) · ▲ acima (segura)</div></details></div>
  <button class="card go-pos" data-sc2="posicoes"><span><b>Meus ativos</b><small>${inv.length} ativos · tabela, colunas e % ideal</small></span><span class="alr-c">›</span></button>
  ${lancCard()}
  <details class="card more-card"><summary><h2 style="margin:0">Mais detalhes</h2><span class="mut sm">setores, ajustes e backup</span></summary>
    ${setorCard(R, 'acoes', 'Ações BR por setor')}
    ${setorCard(R, 'fiis', 'FIIs por setor')}
    <div class="card"><h2>Atualizar após compra</h2><div class="row"><button class="btn ghost sm" id="qBtc">BTC: qtd real</button>${S.classes.map(c => `<button class="btn ghost sm" data-ed="${c.id}">${svgI('edit')} ${esc(c.nome)}</button>`).join('')}</div>
      <h3>Backup</h3><div class="row"><button class="btn sm" id="bExp">${svgI('down')} Exportar JSON</button><button class="btn ghost sm" id="bImp">${svgI('up')} Importar JSON</button><button class="btn ghost sm" id="bRst">Restaurar padrão</button></div>
      <input type="file" id="fImp" accept="application/json,.json" hidden>
      <p class="sm mut">Dados ficam só neste aparelho (localStorage). Exporte o backup de vez em quando.</p></div>
  </details>`;
  alocBind(R); heroBind();
  $$('[data-sc2]', el).forEach(b => b.onclick = () => subIr(b.dataset.sc2));
  $$('#t1 .ativo[data-at]').forEach(d => { d.onclick = () => abrirAtivo(d.dataset.at); d.onkeydown = e => { if (e.key === 'Enter') abrirAtivo(d.dataset.at); }; });
  $$('[data-ed]').forEach(b => b.onclick = () => editClass(b.dataset.ed)); lancBind();
  $('#qGo').onclick = () => atualizarPrecos(true);
  $('#qBtc').onclick = () => { const q = num(prompt('Quantidade real de BTC que você possui (ex.: 0,0002):')); const a = S.ativos.find(k => k.ticker === 'BTC'); if (!(q > 0) || !a) return; a.preco = vAt(a) / q; a.qtd = q; a.nota1 = false; changed(); toast('BTC ajustado — agora atualiza sozinho'); };
  $('#bExp').onclick = exportar; $('#bImp').onclick = () => $('#fImp').click();
  $('#fImp').onchange = e => importar(e.target.files[0]);
  $('#bRst').onclick = () => { if (confirm('Restaurar a carteira inicial? Isso apaga suas alterações e pareceres.')) { S = seed(); changed(); toast('Carteira restaurada'); } };
}
function exportar() {
  const b = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }), u = URL.createObjectURL(b), a = document.createElement('a');
  a.href = u; a.download = `holding-pp-backup-${today()}.json`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 3000);
  toast('Backup exportado');
}
function importar(f) {
  if (!f) return; const r = new FileReader();
  r.onload = () => { try { const j = JSON.parse(r.result); if (!Array.isArray(j.classes) || !Array.isArray(j.ativos)) throw 0; if (!confirm('Substituir os dados atuais pelo backup?')) return; S = { ...seed(), ...j }; changed(); toast('Backup importado'); } catch (e) { toast('Arquivo inválido'); } };
  r.readAsText(f);
}
function editClass(id) {
  const c = S.classes.find(k => k.id === id), usd = S.ativos.some(a => a.classe === id && a.moeda === 'USD');
  const sym = a => a.moeda === 'USD' ? 'US$' : 'R$';
  const rows = () => S.ativos.filter(a => a.classe === id).map(a => `<div class="erow" data-id="${esc(a.id)}"><div class="et"><b>${esc(a.ticker)}</b><small>${esc(a.setor)}</small>${a.alvo || true ? `<button class="del" data-del title="Remover">🗑</button>` : ''}</div>
    <div class="eg"><label>Qtd<input inputmode="decimal" data-f="qtd" value="${fin(a.qtd, 8)}"></label><label>Preço unit. (${sym(a)})<input inputmode="decimal" data-f="preco" value="${fin(a.preco, 4)}"></label><label>Valor total (${sym(a)})<input inputmode="decimal" data-f="valor" value="${fin((a.qtd || 0) * (a.preco || 0), 2)}"></label></div><label style="margin-top:6px">Preço médio pago (${sym(a)}) — p/ Yield on Cost<input inputmode="decimal" data-f="pm" value="${fin(a.pm, 4)}"></label></div>`).join('');
  const body = `<div class="g3"><label>Meta %<input inputmode="decimal" id="cM" value="${c.meta}"></label><label>Banda mín %<input inputmode="decimal" id="cMin" value="${c.min}"></label><label>Banda máx %<input inputmode="decimal" id="cMax" value="${c.max}"></label></div>
    ${usd ? `<label style="margin-top:8px">Câmbio US$ → R$<input inputmode="decimal" id="cFx" value="${fin(S.fx, 4)}"></label>` : ''}
    <button class="btn block" id="eL">${svgI('plus')} Lançar compra/venda</button><h3>Posições</h3><div id="rows">${rows()}</div>
    <h3>Adicionar ativo</h3><div class="g2"><label>Ticker<input id="nT"></label><label>Setor<input id="nS" placeholder="${usd || id === 'tesouro' || id === 'cripto' ? '—' : 'ex.: Logística'}"></label></div>
    <div class="g2" style="margin-top:6px"><label>Qtd<input inputmode="decimal" id="nQ"></label><label>Preço unit.<input inputmode="decimal" id="nP"></label></div>`;
  sheet('Editar — ' + c.nome, body, el => {
    const meta = num($('#cM', el).value), mi = num($('#cMin', el).value), ma = num($('#cMax', el).value);
    if ([meta, mi, ma].some(v => v == null) || !(mi <= meta && meta <= ma)) { toast('Meta/banda inválidas (mín ≤ meta ≤ máx)'); return false; }
    c.meta = meta; c.min = mi; c.max = ma;
    const fx = $('#cFx', el); if (fx) { const f = num(fx.value); if (f > 0) S.fx = f; }
    for (const r of $$('.erow', el)) {
      if (!r.dataset.dirty) continue;
      const a = S.ativos.find(k => k.id === r.dataset.id); if (!a) continue;
      if (lancPend(a.ticker).length) { toast(a.ticker + ' tem lançamentos pendentes: ajuste por lançamento (ou desfaça-os antes).'); return false; }
      const q = num($('[data-f=qtd]', r).value) ?? 0, p = num($('[data-f=preco]', r).value), v = num($('[data-f=valor]', r).value);
      a.qtd = Math.max(0, q); const pmv = num($('[data-f=pm]', r).value); if (pmv != null) a.pm = pmv;
      if (r.dataset.last === 'valor' && v != null && q > 0) a.preco = v / q; else if (p != null) a.preco = p;
    }
    for (const id2 of (el._del || [])) S.ativos = S.ativos.filter(a => a.id !== id2);
    const t = $('#nT', el).value.trim().toUpperCase();
    if (t) {
      if (S.ativos.some(a => a.id === t)) { toast('Ticker já existe'); return false; }
      S.ativos.push(mk(t, id, ($('#nS', el).value.trim() || '—'), num($('#nQ', el).value) || 0, 0, null, id === 'fiis' ? 13 : 10, { preco: num($('#nP', el).value), moeda: usd ? 'USD' : 'BRL' }));
    }
    changed(); toast('Carteira atualizada');
  });
  const el = $('#sheet'); el._del = []; $('#eL', el).onclick = () => lancSheet('');
  $('#rows', el).addEventListener('input', e => {
    const r = e.target.closest('.erow'); if (!r) return; const f = e.target.dataset.f; r.dataset.dirty = 1; r.dataset.last = f;
    const q = num($('[data-f=qtd]', r).value) || 0, p = num($('[data-f=preco]', r).value) || 0, v = num($('[data-f=valor]', r).value) || 0;
    if (f === 'valor') { if (q > 0) $('[data-f=preco]', r).value = fin(v / q, 4); } else $('[data-f=valor]', r).value = fin(q * p, 2);
  });
  $('#rows', el).addEventListener('click', e => {
    if (!e.target.matches('[data-del]')) return; const r = e.target.closest('.erow');
    if (confirm('Remover ' + r.dataset.id + ' da carteira?')) { el._del.push(r.dataset.id); r.remove(); }
  });
}

// ───────────────────────── LANÇAMENTOS (compras/vendas reais) ─────────────────────────
// <LANC-PURO>
// Funções puras: preço médio ponderado sobre a base do Comitê. Base = a.qtdBase/a.pmBase (valores do servidor);
// qtd/pm exibidos = base + lançamentos pendentes (os que o servidor ainda não listou em lancamentosAplicados). Idempotente.
const lancRnd = (x, d) => Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-9) / 10 ** d;
const lancOrdem = (a, b) => String(a.data || '').localeCompare(String(b.data || '')) || String(a.criadoEm || '').localeCompare(String(b.criadoEm || ''));
function lancAplica(base, op) {
  const q = op.qtd, qb = base.qtd || 0, tx = op.taxas || 0;
  if (!(q > 0) || !(op.preco > 0)) return { erro: 'Quantidade e preço devem ser maiores que zero.' };
  if (op.tipo === 'venda') {
    if (q > qb + 1e-9) return { erro: 'Venda de ' + q + ' maior que a quantidade em carteira (' + qb + ').' };
    return { qtd: lancRnd(Math.max(0, qb - q), 8), pm: base.pm ?? null };
  }
  const nq = qb + q;
  let pm;
  if (qb > 0 && !(base.pm > 0)) pm = null;               // PM anterior desconhecido: não inventa
  else pm = lancRnd(((qb > 0 ? qb * base.pm : 0) + q * op.preco + tx) / nq, 4);
  return { qtd: lancRnd(nq, 8), pm };
}
function lancSimular(base, ops) {
  let b = { qtd: base.qtd || 0, pm: base.pm ?? null }; const erros = {};
  for (const o of ops.slice().sort(lancOrdem)) { const r = lancAplica(b, o); if (r.erro) erros[o.id] = r.erro; else b = r; }
  return { res: b, erros };
}
function lancRecomputar(ativos, ops, aplicados, criar) {
  const ap = new Set(aplicados || []), por = {};
  for (const o of ops) { o.aplicado = ap.has(o.id); o.erro = null; if (!o.aplicado && !o.cancelando && !o.conciliar) (por[o.ticker] = por[o.ticker] || []).push(o); }
  for (const a of ativos) if (!por[a.ticker] && a.qtdBase !== undefined) { a.qtd = a.qtdBase; a.pm = a.pmBase; }
  for (const t of Object.keys(por)) {
    let a = ativos.find(k => k.ticker === t);
    if (!a) { a = criar(por[t][0]); ativos.push(a); }
    if (a.qtdBase === undefined) { a.qtdBase = a.qtd || 0; a.pmBase = a.pm ?? null; }
    const r = lancSimular({ qtd: a.qtdBase, pm: a.pmBase }, por[t]);
    for (const o of por[t]) o.erro = r.erros[o.id] || null;
    a.qtd = r.res.qtd; a.pm = r.res.pm;
  }
  return ativos;
}
// </LANC-PURO>
const lancCriar = o => mk(o.ticker, o.classe || 'acoes', '—', 0, 0, null, o.classe === 'fiis' ? 13 : 10, { preco: o.preco, moeda: o.moeda === 'USD' || o.moeda === 'BRL' ? o.moeda : (o.classe === 'etfs' && !/11$/.test(o.ticker) ? 'USD' : 'BRL') });
// 3) ativo que a base oficial ainda não conhece: só vai pelo canal se o robô consegue cadastrar sozinho (radar/carteira do premissas ou título do Tesouro cotado).
// Vale por ticker até a base oficial listar o ativo (não depende da flag da operação nem do ativo local).
const lancRefazer = () => lancRecomputar(S.ativos, S.ops, S.lancApl, lancCriar);
const lancPend = t => S.ops.filter(o => !o.aplicado && !o.cancelando && !o.conciliar && (t == null || o.ticker === t));
function lancFmt(o) { const a = S.ativos.find(k => k.ticker === o.ticker), m = a && a.moeda === 'USD' ? 'US$ ' : 'R$ '; return `${dBR(o.data)} · <b>${esc(o.ticker)}</b> · ${o.tipo === 'venda' ? 'venda' : 'compra'} de ${fin(o.qtd, 8)} a ${m}${nf(o.preco, 4)}${o.taxas ? ' (taxas ' + m + nf(o.taxas) + ')' : ''}`; }
function lancSituacao(o) {
  const cor = (v, t) => '<span style="color:var(--' + v + ')">● ' + t + '</span>';
  if (o.cancelando) return o.aplicado ? cor('bad', 'já aplicado antes do cancelamento: peça a conciliação ao Comitê') : cor('warn', 'cancelamento pendente — aguardando o Comitê confirmar');
  if (o.conciliar) return cor('bad', 'correção de lançamento já aplicado: o Comitê precisa conferir (fora da carteira até lá)');
  if (o.erro) return '<b style="color:var(--bad)">⚠ ' + esc(o.erro) + '</b>';
  return o.aplicado ? cor('ok', 'aplicado na carteira oficial') : envMarca(o.id);
}
function lancCard() {
  const L = S.ops.slice().sort((a, b) => lancOrdem(b, a));
  return `<div class="card lanc-card"><div class="row sp"><h2>Lançamentos</h2><span class="chip info">${lancPend().length} pendente(s)</span></div>
    <button class="btn block" data-lanc>${svgI('plus')} Lançar compra/venda</button>
    <p class="sm mut" style="margin:8px 0">Registre o que você executou na corretora: a quantidade e o preço médio são recalculados sobre a carteira atual.</p>
    ${L.length ? L.map(o => `<div class="lanc-row sm"><span>${lancFmt(o)}<br><small class="mut">${lancSituacao(o)}</small></span>${o.aplicado || o.cancelando ? '' : `<button class="btn ghost sm" data-lund="${esc(o.id)}">Desfazer</button>`}</div>`).join('') : '<p class="sm mut">Nenhum lançamento ainda.</p>'}
    ${envRodape()}</div>`;
}
function lancBind() {
  $$('[data-lanc]').forEach(b => b.onclick = () => lancSheet(b.dataset.lanc || ''));
  $$('[data-lund]').forEach(b => b.onclick = () => {
    const o = S.ops.find(k => k.id === b.dataset.lund); if (!o || o.aplicado) return;
    if (!confirm('Desfazer o lançamento?\n' + lancFmt(o).replace(/<[^>]+>/g, ''))) return;
    lancDesfazer(o);
  });
  const c = $('#lCopy'); if (c) c.onclick = e => { e.preventDefault(); lancCopiar(); };
  const p = $('#lPar'); if (p) p.onclick = e => { e.preventDefault(); envColarLink(); };
  const x = $('#lOff'); if (x) x.onclick = e => { e.preventDefault(); envDesconectar(); };
  const g = $('#lGh'); if (g) g.onclick = e => { e.preventDefault(); envConfigGH(); };
  const go = $('#lGhOff'); if (go) go.onclick = e => { e.preventDefault(); envDesligarGH(); };
}
async function lancCopiar() {
  const P = lancPend(), cx = envCaixaPend(), canc = envCancelados(); if (!P.length && !cx && !canc.length) return toast('Nada pendente');
  P.forEach(o => { o.copiado = true; }); save();
  const t = 'LANCAMENTOS HOLDING PP\n' + JSON.stringify({ ...(cx ? { caixa: envCaixaDados(cx) } : {}), ...(canc.length ? { cancelados: canc } : {}), ops: P.map(o => ({ id: o.id, ticker: o.ticker, tipo: o.tipo, data: o.data, qtd: o.qtd, preco: o.preco, taxas: o.taxas || 0, criadoEm: o.criadoEm, ...(o.classe ? { classe: o.classe } : {}), ...(o.moeda ? { moeda: o.moeda } : {}), ...(o.substitui ? { substitui: o.substitui, ...(Array.isArray(o.cadeia) && o.cadeia.length && !o.origemDesconhecida ? { cadeia: o.cadeia } : {}) } : {}), ...(lancPrecisaCadastro(o.ticker) ? { cadastrar: true } : {}) })) });
  try { await navigator.clipboard.writeText(t); toast('Lançamentos copiados ✔ — cole no Comitê'); }
  catch (e) { sheet('Copie os lançamentos', `<textarea style="min-height:40vh" readonly>${esc(t)}</textarea>`, () => true); const ta = $('#sheet textarea'); ta.focus(); ta.select(); }
}
function lancSheet(pre) { addAbrir(pre ? { ticker: pre } : {}); }   // formulário em tela cheia (Adicionar ativo)

// ───────── Adicionar ativo (formulário de lançamento em tela cheia, padrão painel de investidor; pedido do dono 26/12/2026) ─────────
// Compra/Venda · Tipo de ativo (folha) · Ativo (folha com busca) · data + quantidade · preço + outros custos · valor total.
// Grava em S.ops pelo mesmo caminho de sempre (lancRefazer + envEnviar). Nada de valuation aqui: só qtd × preço e o preço médio ponderado (lancAplica).
const ADD_TIPOS = [
  ['acoes', 'Ações', 'acoes', 'BRL'], ['fiis', 'FIIs', 'fiis', 'BRL'], ['stocks', 'Stocks', 'etfs', 'USD'], ['bdrs', 'BDRs', 'etfs', 'BRL'],
  ['cripto', 'Criptomoedas', 'cripto', 'BRL'], ['etfs', 'ETFs', 'etfs', 'BRL'], ['reits', 'Reits', 'etfs', 'USD'], ['etfsint', 'ETFs Internacionais', 'etfs', 'USD'],
  ['fundos', 'Fundos de Investimentos', null, 'BRL'], ['tesouro', 'Tesouro Direto', 'tesouro', 'BRL'], ['rf', 'Renda Fixa', 'tesouro', 'BRL'], ['outros', 'Outros', null, 'BRL']
];
const addTipo = k => ADD_TIPOS.find(t => t[0] === k) || ADD_TIPOS[0];
function addTipoDe(a) {
  if (!a) return 'acoes';
  if (a.classe === 'acoes') return 'acoes'; if (a.classe === 'fiis') return 'fiis'; if (a.classe === 'cripto') return 'cripto';
  if (a.classe === 'tesouro') return /^Tesouro /.test(a.ticker) ? 'tesouro' : 'rf';
  if (a.classe === 'etfs') return a.moeda === 'USD' ? 'etfsint' : 'etfs';
  return 'outros';
}
let addF = null;   // estado do formulário aberto
// vírgula automática (pedido do dono 26/12/2026): digita só números, a vírgula anda da direita para a esquerda; colar número formatado também funciona
function addCasasQ() {
  const f = addF; if (!f) return 0; const a = S.ativos.find(k => k.ticker === f.ticker), t = addTipo(f.tp), cl = a ? a.classe : (t[2] || f.classe), mo = addMoeda();
  if (cl === 'cripto' || mo === 'USD') return 8; if (cl === 'tesouro') return 2; return 0;   // ações/FIIs/ETFs da B3: quantidade inteira
}
// Tesouro Direto (dono, 29/12/2026: "nao tem como eu lancar"): a tela do BTG mostra VALOR e PRECO UNITARIO, nao a quantidade.
// O formulario pede os dois e calcula a quantidade em centesimos de titulo (fracao minima do Tesouro); o preco gravado = valor / quantidade,
// para o investido bater centavo a centavo com o valor da operacao.
function addModoValor() {
  const f = addF; if (!f) return false; const a = S.ativos.find(k => k.ticker === f.ticker);
  return a ? a.classe === 'tesouro' && /^Tesouro /.test(a.ticker) : addTipo(f.tp)[0] === 'tesouro';
}
function mascDec(v, casas) {
  const d = String(v ?? '').replace(/\D/g, '').replace(/^0+(?=\d)/, ''); if (!d || /^0+$/.test(d)) return '';
  if (!casas) return d;   // inteiro sem ponto de milhar (num() leria 1.000 como 1)
  const p = d.padStart(casas + 1, '0'), ip = p.slice(0, -casas).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return ip + ',' + p.slice(-casas);
}
const fmtDec = (n, casas) => (n == null || !(n > 0)) ? '' : mascDec(Math.round(n * 10 ** casas), casas);   // número → texto do campo
function addRemascarar() { const f = addF; if (!f) return; const q = num(f.qtd), cq = addCasasQ(); f.qtd = q > 0 ? fmtDec(cq ? q : Math.round(q), cq) : ''; }
function addAbrir(pre = {}) {
  const a = pre.ticker ? S.ativos.find(k => k.ticker === pre.ticker) : null;
  addF = { tipo: pre.tipo || 'compra', tp: pre.tp || addTipoDe(a), ticker: a ? a.ticker : (pre.ticker || ''), novo: !!(pre.ticker && !a), classe: pre.classe || (a ? a.classe : null),
    data: pre.data || today(), qtd: pre.qtd != null ? String(pre.qtd).replace('.', ',') : '', preco: pre.preco != null ? String(pre.preco).replace('.', ',') : '', custos: pre.taxas ? String(pre.taxas).replace('.', ',') : '',
    corrige: pre.corrige || null, confirmaDup: false, valor: '' };
  addF.qtd = pre.qtd != null ? fmtDec(+pre.qtd, addCasasQ() || (+pre.qtd % 1 ? 8 : 0)) : ''; addF.preco = pre.preco != null ? fmtDec(+pre.preco, 2) : ''; addF.custos = pre.taxas ? fmtDec(+pre.taxas, 2) : '';
  if (pre.qtd != null && pre.preco != null) addF.valor = fmtDec(+pre.qtd * +pre.preco, 2);
  let pg = $('#addPg');
  if (!pg) { pg = document.createElement('div'); pg.id = 'addPg'; pg.className = 'addpg'; pg.setAttribute('role', 'dialog'); pg.setAttribute('aria-modal', 'true'); pg.setAttribute('aria-label', 'Adicionar ativo'); document.body.appendChild(pg); }
  addPintar(); pg.hidden = false; document.body.classList.add('addpg-on');
  navPush(addFechar);
}
function addFechar() { const pg = $('#addPg'); if (pg) { pg.hidden = true; pg.innerHTML = ''; } document.body.classList.remove('addpg-on'); addF = null; }
const addSair = () => navBack();
function addMoeda() {
  const a = S.ativos.find(k => k.ticker === addF.ticker);
  return a && a.moeda ? a.moeda : addTipo(addF.tp)[3];
}
// leitura + validação (mesmas regras do lancAplica; venda acima da carteira é barrada aqui)
function addLer() {
  const f = addF, t = addTipo(f.tp), a = f.novo ? null : S.ativos.find(k => k.ticker === f.ticker);
  const mv = addModoValor(), valor = num(f.valor), pu = num(f.preco);
  const qtd = mv ? (valor > 0 && pu > 0 ? Math.round(valor / pu * 100) / 100 : 0) : num(f.qtd), preco = mv ? (qtd > 0 ? valor / qtd : 0) : num(f.preco), custos = num(f.custos) || 0, moeda = addMoeda();
  const classe = a ? a.classe : (t[2] || f.classe);
  const r = { a, qtd, preco, custos, moeda, classe, mv, valor, pu, base: { qtd: a ? a.qtd || 0 : 0, pm: a ? a.pm ?? null : null }, res: null, total: null, erro: '', aviso: '' };
  if (qtd > 0 && preco > 0) r.total = qtd * preco + (f.tipo === 'venda' ? -custos : custos);
  if (!f.ticker) return { ...r, erro: 'Escolha o ativo.' };
  if (!classe) return { ...r, erro: 'Escolha em qual classe da carteira esse ativo entra.' };
  if (f.novo && f.tipo === 'venda') return { ...r, erro: 'Não dá para vender um ativo que não está na carteira.' };
  if (!f.data || f.data > today()) return { ...r, erro: 'Data inválida (não pode ser futura).' };
  if (mv && !(valor > 0)) return { ...r, erro: 'Informe o valor da operação (o “Valor da operação” da tela do BTG).' };
  if (mv && !(pu > 0)) return { ...r, erro: 'Informe o preço unitário do título (o “Preço unitário” da tela do BTG).' };
  if (mv && !(qtd > 0)) return { ...r, erro: 'Valor menor que 0,01 título: confira o valor e o preço unitário.' };
  if (!(qtd > 0)) return { ...r, erro: 'Informe a quantidade (aceita fração, ex.: 0,00016939).' };
  if (!(preco > 0)) return { ...r, erro: 'Informe o preço por unidade.' };
  if (custos < 0) return { ...r, erro: 'Outros custos não podem ser negativos.' };
  const op = { id: '__novo', ticker: f.ticker, tipo: f.tipo, data: f.data, qtd: lancRnd(qtd, 8), preco, taxas: custos, criadoEm: '9' };
  const pend = lancPend(f.ticker).filter(o => o.id !== f.corrige).map(o => ({ ...o }));
  const baseQ = a ? (a.qtdBase ?? a.qtd ?? 0) : 0, baseP = a ? (a.pmBase !== undefined ? a.pmBase : (a.pm ?? null)) : null;
  // corrigindo um pendente: a base "de hoje" é sem ele
  if (f.corrige) { const s0 = lancSimular({ qtd: baseQ, pm: baseP }, pend); r.base = s0.res; }
  const sim = lancSimular({ qtd: baseQ, pm: baseP }, [...pend, op]);
  if (sim.erros.__novo) return { ...r, erro: f.tipo === 'venda' ? `Você tem ${fin(r.base.qtd, 8)} ${esc(f.ticker)} na carteira: a venda não pode passar disso.` : sim.erros.__novo };
  if (Object.keys(sim.erros).length) return { ...r, erro: 'Este lançamento deixaria outro lançamento pendente inválido (venda acima da quantidade).' };
  r.res = sim.res;
  if (f.tipo === 'compra' && r.base.qtd > 0 && !(r.base.pm > 0)) r.aviso = 'Esse ativo está sem preço médio cadastrado: o novo preço médio fica desconhecido (—).';
  // repetido? mesmo ativo, tipo, data e quantidade já lançado (aqui ou na base oficial)
  const igual = o => o.ticker === f.ticker && o.tipo === f.tipo && o.data === f.data && Math.abs((+o.qtd || 0) - qtd) < 1e-9 && o.id !== f.corrige && !o.cancelando;
  const naBase = (S.dados && S.dados.movimentos || []).some(m => m.papel === f.ticker && (m.tipo || 'compra') === f.tipo && String(m.data).slice(0, 10) === f.data && Math.abs(Math.abs(+m.qtd) - qtd) < 1e-9);
  r.dup = S.ops.some(igual) || naBase;
  const pxH = a && a.precoVivo > 0 ? a.precoVivo : a && a.preco > 0 ? a.preco : null;
  if (pxH && preco > 0 && Math.abs((mv ? pu : preco) / pxH - 1) > 0.2) r.aviso = (r.aviso ? r.aviso + ' ' : '') + `Confira o preço: ${moeda === 'USD' ? 'US$' : 'R$'} ${nf(mv ? pu : preco, 2)} está ${(mv ? pu : preco) > pxH ? 'acima' : 'abaixo'} da cotação de hoje (${moeda === 'USD' ? 'US$' : 'R$'} ${nf(pxH, 2)}) em mais de 20%.`;
  if (lancPrecisaCadastro(f.ticker)) r.aviso = (r.aviso ? r.aviso + ' ' : '') + 'Ativo que a base oficial ainda não tem: fica registrado no aparelho e o Comitê cadastra antes de aplicar (não vai pelo envio automático).';
  return r;
}
function addPintar() {
  const pg = $('#addPg'); if (!pg || !addF) return;
  const f = addF, t = addTipo(f.tp), r = addLer(), m = r.moeda === 'USD' ? 'US$' : 'R$', mm = m + ' ';
  const fmtQ = v => fin(v, 8).replace(/(,\d*?)0+$/, '$1').replace(/,$/, '');
  const prev = r.res ? `<div class="add-prev"><div class="a1"><small>Hoje</small><b>${fmtQ(r.base.qtd)}</b><small>PM ${r.base.pm > 0 ? mm + nf(r.base.pm, 2) : '—'}</small></div><div class="ar">→</div><div class="a2"><small>Depois</small><b>${fmtQ(r.res.qtd)}</b><small>PM ${r.res.pm > 0 ? mm + nf(r.res.pm, 2) : r.res.qtd > 0 ? '—' : 'posição zerada'}</small></div></div>` : '';
  const precisaClasse = !t[2] && f.novo;
  pg.innerHTML = `<div class="add-top"><button class="add-back" data-ab aria-label="Voltar">${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'}</button><b>${f.corrige ? 'Corrigir lançamento' : 'Adicionar ativo'}</b></div>
  <div class="add-body">
    <div class="add-sw" role="tablist"><button data-tp="compra" class="${f.tipo === 'compra' ? 'on' : ''}" role="tab" aria-selected="${f.tipo === 'compra'}"><i class="c">＋</i>Compra</button><button data-tp="venda" class="${f.tipo === 'venda' ? 'on' : ''}" role="tab" aria-selected="${f.tipo === 'venda'}"><i class="v">−</i>Venda</button></div>
    <label class="add-l">Tipo de ativo<button class="add-in sel" data-at>${esc(t[1])}<span>›</span></button></label>
    <label class="add-l">Ativo<button class="add-in sel" data-aa>${f.ticker ? `<span class="add-tk">${logoHTML(f.ticker, 'sm')}${esc(f.ticker)}${f.novo ? ' <em>novo</em>' : ''}</span>` : '<span class="mut">Selecione um ativo</span>'}<span>›</span></button></label>
    ${precisaClasse ? `<label class="add-l">Classe na carteira<select class="add-in" id="adC">${S.classes.filter(c => c.id !== 'caixa').map(c => `<option value="${c.id}" ${c.id === f.classe ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select></label>` : ''}
    <div class="add-g2"><label class="add-l">${f.tipo === 'venda' ? 'Data de venda' : 'Data de compra'}<input class="add-in" type="date" id="adD" value="${esc(f.data)}" max="${today()}"></label>
      ${r.mv ? `<label class="add-l">Valor da operação (R$)<input class="add-in" id="adVal" inputmode="numeric" autocomplete="off" placeholder="0,00" value="${esc(f.valor)}"></label></div>` : `<label class="add-l">Quantidade<input class="add-in" id="adQ" inputmode="numeric" autocomplete="off" placeholder="${addCasasQ() ? mascDec('0'.repeat(addCasasQ()) + '0', addCasasQ()) || '0,' + '0'.repeat(addCasasQ()) : '0'}" value="${esc(f.qtd)}"></label></div>`}
    <div class="add-g2"><label class="add-l">${r.mv ? 'Preço unitário (R$)' : 'Preço em ' + m}<input class="add-in" id="adP" inputmode="numeric" autocomplete="off" placeholder="0,00" value="${esc(f.preco)}"></label>
      <label class="add-l">Outros custos<input class="add-in" id="adX" inputmode="numeric" autocomplete="off" placeholder="0,00" value="${esc(f.custos)}"></label></div>
    ${r.mv ? `<p class="sm mut" id="adQc" style="margin:-2px 0 8px">${addQtdCalc(r)}</p>` : ''}
    <div class="add-tot"><span>Valor total</span><b id="adT">${r.total != null ? mm + nf(r.total, 2) : mm + '0,00'}</b></div>
    <div id="adV">${addAviso(r, prev)}</div>
    <button class="btn block dark add-go" data-ago ${r.erro ? 'disabled' : ''}>${svgI('plus', '')} ${f.corrige ? 'Salvar correção' : r.dup && !f.confirmaDup ? 'Adicionar ativo' : 'Adicionar ativo'}</button>
    <p class="sm mut add-rod">${addRodape()}</p>
  </div>`;
  addBind();
}
function addQtdCalc(r) {   // linha "Quantidade calculada" do modo Tesouro
  if (!(r.qtd > 0)) return 'Copie da tela do BTG o “Valor da operação” e o “Preço unitário”: o app calcula a quantidade do título.';
  return `Quantidade calculada: <b>${fin(r.qtd, 2)} título</b> (${brl(r.valor)} ÷ ${brl(r.pu)}). O preço médio fica ${brl(r.preco)}, para o investido bater com o valor da operação.`;
}
function addAviso(r, prev) {
  const f = addF;
  return (r.erro && (f.qtd || f.preco || f.valor || r.erro.startsWith('Você tem') || r.erro.startsWith('Não dá') || r.erro.startsWith('Data')) ? `<p class="add-err">${r.erro}</p>` : '') + (prev || '') +
    (r.aviso ? `<p class="add-warn">${esc(r.aviso)}</p>` : '') + (r.dup && !r.erro ? `<p class="add-warn">Já existe um lançamento igual (${esc(f.ticker)}, ${dBR(f.data)}, mesma quantidade). Se for outra operação, toque em Adicionar de novo para confirmar.</p>` : '');
}
function addRodape() {
  if (envPar()) return 'Ao adicionar, a carteira deste aparelho já muda e o lançamento é enviado ao Comitê pelo canal cifrado.';
  return 'Ao adicionar, a carteira deste aparelho já muda. O envio automático não está ativo neste aparelho: o lançamento fica pendente até você copiar os lançamentos para o Comitê (aba Lançamentos).';
}
// atualiza só o que depende dos números (sem redesenhar os campos: não tira o foco do teclado)
function addAtualizar() {
  const r = addLer(), mm = (r.moeda === 'USD' ? 'US$' : 'R$') + ' ', pg = $('#addPg'); if (!pg) return;
  const fmtQ = v => fin(v, 8).replace(/(,\d*?)0+$/, '$1').replace(/,$/, '');
  $('#adT', pg).textContent = mm + nf(r.total != null ? r.total : 0, 2);
  { const qc = $('#adQc', pg); if (qc) qc.innerHTML = addQtdCalc(r); }
  const prev = r.res ? `<div class="add-prev"><div class="a1"><small>Hoje</small><b>${fmtQ(r.base.qtd)}</b><small>PM ${r.base.pm > 0 ? mm + nf(r.base.pm, 2) : '—'}</small></div><div class="ar">→</div><div class="a2"><small>Depois</small><b>${fmtQ(r.res.qtd)}</b><small>PM ${r.res.pm > 0 ? mm + nf(r.res.pm, 2) : r.res.qtd > 0 ? '—' : 'posição zerada'}</small></div></div>` : '';
  $('#adV', pg).innerHTML = addAviso(r, prev);
  $('[data-ago]', pg).disabled = !!r.erro;
}
function addBind() {
  const pg = $('#addPg'), f = addF;
  $('[data-ab]', pg).onclick = addSair;
  $$('[data-tp]', pg).forEach(b => b.onclick = () => { f.tipo = b.dataset.tp; f.confirmaDup = false; if (f.tipo === 'venda' && f.novo) { f.ticker = ''; f.novo = false; } addPintar(); });
  $('[data-at]', pg).onclick = e => { e.preventDefault(); addFolhaTipo(); };
  $('[data-aa]', pg).onclick = e => { e.preventDefault(); addFolhaAtivo(); };
  const liga = (id, k, casas) => { const i = $(id, pg); if (i) i.addEventListener('input', () => {
    if (casas != null) { const c = typeof casas === 'function' ? casas() : casas, v = mascDec(i.value, c); if (v !== i.value) { i.value = v; try { i.setSelectionRange(v.length, v.length); } catch (e) {} } }
    f[k] = i.value; f.confirmaDup = false; addAtualizar(); }); };
  liga('#adD', 'data'); liga('#adQ', 'qtd', addCasasQ); liga('#adVal', 'valor', 2); liga('#adP', 'preco', 2); liga('#adX', 'custos', 2);
  const c = $('#adC', pg); if (c) { if (!f.classe) f.classe = c.value; c.onchange = () => { f.classe = c.value; addAtualizar(); }; }
  $('[data-ago]', pg).onclick = addSalvar;
}
function addSalvar() {
  const f = addF; if (!f) return; const r = addLer();
  if (r.erro) { toast(r.erro.replace(/<[^>]+>/g, '')); return; }
  if (r.dup && !f.confirmaDup) { f.confirmaDup = true; toast('Lançamento igual já existe: toque de novo para confirmar'); return; }
  const old = f.corrige ? S.ops.find(o => o.id === f.corrige) : null;
  if (f.corrige && (!old || old.aplicado || old.cancelando || old.conciliar)) { toast('Esse lançamento já entrou na base oficial (ou está sendo cancelado): para corrigir, avise o Comitê.'); return; }
  const op = { id: 'op-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), ticker: f.ticker, tipo: f.tipo, data: f.data, qtd: lancRnd(r.qtd, 8), preco: r.preco, taxas: r.custos, criadoEm: new Date().toISOString() };
  if (f.novo) { op.classe = r.classe; op.moeda = r.moeda === 'USD' ? 'USD' : 'BRL'; }
  if (old) { const saiu = !!(old.enviada || old.copiado || envPar()), ant = Array.isArray(old.cadeia) ? old.cadeia : null, leg = !!old.substitui && !ant;   // legado sem cadeia: origem desconhecida
    if (saiu) { op.substitui = old.id; if (leg) op.origemDesconhecida = true; else op.cadeia = [...(ant || []), old.id]; } else if (old.substitui) { op.substitui = old.substitui; if (leg || old.origemDesconhecida) op.origemDesconhecida = true; else op.cadeia = ant.slice(); }   // intermediária que nunca saiu: a nova substitui direto a última que saiu
    lancDesfazer(old, true); }   // no servidor a correção só entra com a antiga cancelada
  S.ops.push(op); lancRefazer(); changed();
  toast((f.corrige ? 'Correção registrada' : f.tipo === 'venda' ? 'Venda registrada' : 'Compra registrada') + ' — carteira atualizada');
  envEnviar(); addSair();
}
// folha "Tipo de ativo"
function addFolhaTipo() {
  const el = sheet('Tipo de ativo', `<div class="add-list">${ADD_TIPOS.map(t => `<button data-k="${t[0]}" class="${t[0] === addF.tp ? 'on' : ''}">${esc(t[1])}${t[0] === addF.tp ? '<span>✓</span>' : ''}</button>`).join('')}</div>`, null);
  $$('[data-k]', el).forEach(b => b.onclick = () => {
    const k = b.dataset.k; if (addF.tp !== k) { addF.tp = k; addF.ticker = ''; addF.novo = false; addF.classe = addTipo(k)[2]; addRemascarar(); }
    $('[data-x]', el).click(); addPintar();
  });
}
// folha "Selecione um ativo" com busca: ativos da carteira e do radar daquele tipo + digitar um ticker novo
function addCandidatos() {
  const t = addTipo(addF.tp);
  return S.ativos.filter(a => a.classe !== 'caixa' && addTipoDe(a) === addF.tp || (!t[2] && a.classe !== 'caixa' && ['fundos', 'outros'].includes(addF.tp) && false))
    .filter(a => addF.tipo !== 'venda' || (a.qtd || 0) > 0)
    .sort((x, y) => ((y.qtd || 0) > 0) - ((x.qtd || 0) > 0) || x.ticker.localeCompare(y.ticker));
}
function addFolhaAtivo() {
  const el = sheet('Selecione um ativo', `<input class="add-in" id="adBusca" placeholder="Buscar ativo" autocomplete="off" autocapitalize="characters"><div class="add-list" id="adLista"></div>`, null);
  const L = addCandidatos(), lista = $('#adLista', el), busca = $('#adBusca', el);
  const pinta = () => {
    const q = busca.value.trim().toUpperCase();
    const v = L.filter(a => !q || a.ticker.toUpperCase().includes(q) || String(a.nome || a.setor || '').toUpperCase().includes(q));
    const novo = q && !S.ativos.some(a => a.ticker.toUpperCase() === q) && addF.tipo === 'compra' && /^[A-Z0-9][A-Z0-9 .+\-]{1,39}$/.test(q);
    lista.innerHTML = v.map(a => `<button data-t="${esc(a.ticker)}" class="add-at">${logoHTML(a.ticker, 'sm')}<span><b>${esc(a.ticker)}</b><small>${(a.qtd || 0) > 0 ? 'na carteira: ' + fin(a.qtd, 8).replace(/(,\d*?)0+$/, '$1').replace(/,$/, '') : 'radar (saldo zero)'}</small></span></button>`).join('') +
      (novo ? `<button data-novo="${esc(q)}" class="add-at"><span class="add-plus">＋</span><span><b>Usar “${esc(q)}”</b><small>ativo novo (não está na carteira nem no radar)</small></span></button>` : '') +
      (!v.length && !novo ? `<p class="sm mut" style="padding:12px 4px">${addF.tipo === 'venda' ? 'Nenhum ativo desse tipo na carteira para vender.' : 'Nada encontrado. Digite o ticker para lançar um ativo novo.'}</p>` : '');
    $$('[data-t]', lista).forEach(b => b.onclick = () => { addF.ticker = b.dataset.t; addF.novo = false; addF.confirmaDup = false; addRemascarar(); $('[data-x]', el).click(); addPintar(); });
    $$('[data-novo]', lista).forEach(b => b.onclick = () => { addF.ticker = lancCanon(b.dataset.novo); addF.novo = true; addF.classe = addTipo(addF.tp)[2]; addF.confirmaDup = false; addRemascarar(); $('[data-x]', el).click(); addPintar(); });
  };
  busca.addEventListener('input', pinta); pinta(); setTimeout(() => { try { busca.focus(); } catch (e) { /* sem foco */ } }, 60);
}

// ───────── Aba Lançamentos (Carteira): histórico de compras e vendas + pendentes do aparelho ─────────
// Base oficial = premissas.json → movimentos (extratos B3 / conta internacional / lançamentos aplicados). Preço só quando a fonte tem; senão "sem dado".
let lancTab = { cl: 'todos', tipo: 'todos', q: '', sort: { k: 'data', d: -1 } };
function lancLinhas() {
  const M = (S.dados && S.dados.movimentos) || [], man = {}; for (const x of (S.dados && S.dados.lancManuais) || []) if (x && x.ref) man[x.ref] = x;
  const refs = new Set(M.map(m => m.ref).filter(Boolean));
  for (const r of [...refs]) if (man[r] && man[r].idApp) refs.add(String(man[r].idApp));   // operação do app absorvida por lançamento manual do Comitê: mesma linha
  const clDe = t => { const a = S.ativos.find(k => lancUp(k.ticker) === lancUp(t)); return a ? a.classe : null; };
  const moedaDe = t => { const a = S.ativos.find(k => lancUp(k.ticker) === lancUp(t)); return a && a.moeda === 'USD' ? 'USD' : 'BRL'; };
  const opPorId = {}; for (const o of S.ops) opPorId[o.id] = o;
  const L = M.map((m, i) => {
    if (m.ref && opPorId[m.ref] && !(m.preco > 0) && opPorId[m.ref].preco > 0) m = { ...m, preco: +opPorId[m.ref].preco, taxas: m.taxas != null ? m.taxas : (+opPorId[m.ref].taxas || 0) };
    const q = Math.abs(+m.qtd || 0), tipo = m.tipo === 'incorporacao' ? 'incorporacao' : (m.tipo === 'venda' || +m.qtd < 0 ? 'venda' : 'compra');
    const pm = m.preco > 0 ? +m.preco : man[m.ref] && man[m.ref].preco > 0 ? +man[m.ref].preco : null;
    const tot = m.total > 0 ? +m.total : pm ? q * pm + (tipo === 'venda' ? -(+m.taxas || 0) : (+m.taxas || 0)) : null;
    return { id: 'b' + i, ticker: m.papel, classe: clDe(m.papel), tipo, data: String(m.data).slice(0, 10), qtd: q, preco: pm != null ? pm : tot && q ? tot / q : null, total: tot, moeda: m.moeda || moedaDe(m.papel), fonte: m.fonte || '', oficial: true, sinal: +m.qtd < 0 ? -1 : 1 };
  });
  for (const o of S.ops) {
    if (o.aplicado) continue;   // aplicado = já está na base oficial (movimentos), não repete
    if (refs.has(o.id)) continue;
    L.push({ id: o.id, ticker: o.ticker, classe: clDe(o.ticker) || o.classe, tipo: o.tipo, data: o.data, qtd: o.qtd, preco: o.preco, total: o.qtd * o.preco + (o.tipo === 'venda' ? -(o.taxas || 0) : (o.taxas || 0)), moeda: o.moeda || moedaDe(o.ticker), op: o, oficial: false });
  }
  return L;
}
const LANC_CL = [['todos', 'Todos'], ['acoes', 'Ações'], ['fiis', 'FIIs'], ['etfs', 'Internacional'], ['tesouro', 'Renda Fixa'], ['cripto', 'Bitcoin']];
function rLanc(el) {
  const t = lancTab, L = lancLinhas();
  const clNome = c => (S.classes.find(k => k.id === c) || {}).nome || '—';
  const v = L.filter(x => (t.cl === 'todos' || x.classe === t.cl) && (t.tipo === 'todos' || x.tipo === t.tipo) && (!t.q || x.ticker.toUpperCase().includes(t.q.toUpperCase())));
  const k = t.sort.k, d = t.sort.d, val = x => k === 'ticker' ? x.ticker : k === 'classe' ? clNome(x.classe) : k === 'tipo' ? x.tipo : k === 'data' ? x.data : k === 'qtd' ? x.qtd : k === 'preco' ? (x.preco ?? -1) : (x.total ?? -1);
  v.sort((a, b) => { const A = val(a), B = val(b); return (typeof A === 'string' ? A.localeCompare(B) : A - B) * d || b.data.localeCompare(a.data); });
  const mo = x => x.moeda === 'USD' ? 'US$ ' : 'R$ ';
  const selo = x => x.tipo === 'venda' ? '<span class="lselo v">VENDA</span>' : x.tipo === 'incorporacao' ? '<span class="lselo i">INCORP.</span>' : '<span class="lselo c">COMPRA</span>';
  const qf = q => fin(q, 8).replace(/(,\d*?)0+$/, '$1').replace(/,$/, '');
  const th = (kk, n, fx) => `<th data-ls="${kk}" class="${fx ? 'fx' : ''}">${n}${k === kk ? `<i>${d > 0 ? '▲' : '▼'}</i>` : ''}</th>`;
  const pend = lancPend().length;
  el.innerHTML = `<div class="sub-in">
    <div class="cpills">${LANC_CL.filter(([c]) => c === 'todos' || L.some(x => x.classe === c)).map(([c, n]) => `<button data-lc="${c}" class="${c === t.cl ? 'on' : ''}">${n}</button>`).join('')}</div>
    <div class="card">
      <div class="row sp"><h2 style="margin:0">Lançamentos</h2>${pend ? `<span class="chip info">${pend} pendente(s)</span>` : ''}</div>
      <button class="btn block dark" id="lInc" style="margin:10px 0">${svgI('plus')} Incluir lançamento</button>
      <div class="lbusca"><input id="lQ" placeholder="Buscar ativo" value="${esc(t.q)}" autocomplete="off"><div class="fil">${[['todos', 'Todos'], ['compra', 'Compras'], ['venda', 'Vendas']].map(([kk, n]) => `<button data-lt="${kk}" class="${kk === t.tipo ? 'on' : ''}">${n}</button>`).join('')}</div></div>
      <div class="tbw"><table class="tb"><thead><tr>${th('ticker', 'Ativo', 1)}${th('classe', 'Investimento')}${th('tipo', 'Tipo')}${th('data', 'Data')}${th('qtd', 'Quantidade')}${th('preco', 'Preço')}${th('total', 'Total')}</tr></thead><tbody>
      ${v.map(x => `<tr data-lr="${esc(x.id)}"><td class="fx">${logoHTML(x.ticker, 'sm')}<b>${esc(x.ticker)}</b></td><td>${esc(clNome(x.classe))}</td><td>${selo(x)}${x.oficial ? '' : x.op.aplicado ? '' : ' <small class="lpend">pendente</small>'}</td><td>${dBR(x.data)}</td><td>${x.sinal < 0 ? '−' : ''}${qf(x.qtd)}</td><td>${x.preco != null ? mo(x) + nf(x.preco, x.preco < 1 ? 4 : 2) : '<span class="mut">sem dado</span>'}</td><td>${x.total != null ? mo(x) + nf(x.total, 2) : '<span class="mut">sem dado</span>'}</td></tr>`).join('') || `<tr><td class="fx mut" colspan="7" style="text-align:left">Nenhum lançamento com esse filtro.</td></tr>`}
      </tbody></table></div>
      <p class="sm mut" style="margin:10px 2px 0">${v.length} lançamento(s). Base oficial: extratos da B3 e da conta internacional e lançamentos já aplicados; “sem dado” = a fonte não traz o preço. Toque numa linha para ver a origem, corrigir ou excluir.</p>
      <div class="lanc-env">${envRodape()}</div>
    </div></div>`;
  $$('[data-lc]', el).forEach(b => b.onclick = () => { t.cl = b.dataset.lc; rLanc(el); });
  $$('[data-lt]', el).forEach(b => b.onclick = () => { t.tipo = b.dataset.lt; rLanc(el); });
  $$('[data-ls]', el).forEach(b => b.onclick = () => { const kk = b.dataset.ls; t.sort = { k: kk, d: t.sort.k === kk ? -t.sort.d : (kk === 'ticker' || kk === 'classe' || kk === 'tipo' ? 1 : -1) }; rLanc(el); });
  const q = $('#lQ', el); q.addEventListener('input', () => { t.q = q.value; clearTimeout(rLanc.tq); rLanc.tq = setTimeout(() => { rLanc(el); const n = $('#lQ', el); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); });
  $('#lInc', el).onclick = () => addAbrir({});
  $$('[data-lr]', el).forEach(r => r.onclick = () => { const x = L.find(y => y.id === r.dataset.lr); if (x) lancDetalhe(x); });
  lancBind();
}
function lancDetalhe(x) {
  const mo = x.moeda === 'USD' ? 'US$ ' : 'R$ ', qf = fin(x.qtd, 8).replace(/(,\d*?)0+$/, '$1').replace(/,$/, '');
  const o = x.op, pode = o && !o.aplicado && !o.cancelando;
  const body = `<div class="dh">${logoHTML(x.ticker, 'lg')}<div><b>${esc(x.ticker)}</b><small>${x.tipo === 'venda' ? 'Venda' : x.tipo === 'incorporacao' ? 'Incorporação' : 'Compra'} · ${dBR(x.data)}</small></div></div>
    <div class="dkp"><div><span>Quantidade</span><b>${x.sinal < 0 ? '−' : ''}${qf}</b></div><div><span>Preço</span><b>${x.preco != null ? mo + nf(x.preco, x.preco < 1 ? 4 : 2) : 'sem dado'}</b></div><div><span>Total</span><b>${x.total != null ? mo + nf(x.total, 2) : 'sem dado'}</b></div>${o && o.taxas ? `<div><span>Outros custos</span><b>${mo + nf(o.taxas, 2)}</b></div>` : ''}</div>
    <p class="sm">${x.oficial ? `<b>Registrado na base oficial.</b> Origem: ${esc(x.fonte || '—')}.<br><span class="mut">Para corrigir um lançamento da base oficial, avise o Comitê: ele confere com o extrato e ajusta a fonte (o app não apaga histórico conferido).</span>` : o.aplicado ? '<b>Aplicado na carteira oficial.</b> <span class="mut">Para corrigir, avise o Comitê.</span>' : o.cancelando ? 'Cancelamento pendente — aguardando o Comitê confirmar.' : `<b>Pendente</b> — ${lancSituacao(o)}`}</p>
    ${pode ? '<div class="row" style="gap:8px"><button class="btn dark" id="ldC">' + svgI('edit') + ' Corrigir</button><button class="btn ghost" id="ldX" style="color:var(--bad)">Excluir</button></div>' : ''}`;
  const el = sheet('Lançamento', body, null);
  if (!pode) return;
  $('#ldC', el).onclick = () => { $('[data-x]', el).click(); setTimeout(() => addAbrir({ ticker: o.ticker, tipo: o.tipo, data: o.data, qtd: o.qtd, preco: o.preco, taxas: o.taxas, classe: o.classe, corrige: o.id }), 220); };
  const bx = $('#ldX', el); bx.onclick = () => {
    if (!bx.dataset.ok) { bx.dataset.ok = 1; bx.textContent = 'Toque de novo para excluir'; return; }
    $('[data-x]', el).click(); lancDesfazer(o);
  };
}

// ───────── Mais: Imposto de Renda, DARFs, Agenda, Notificações, Metas, Rankings, Calculadora (pedido do dono 26/12/2026) ─────────
// Mesmo padrão visual (cards claros, tabelas .tb, folhas). Tudo lê o que já existe: livro de proventos, movimentos, posição,
// historico.json e o módulo ImpostoRenda (códigos da Receita só os confirmados na fonte oficial; o resto aparece "a conferir").
function pgAbrir(titulo, render) {
  let pg = $('#pgX');
  if (!pg) { pg = document.createElement('div'); pg.id = 'pgX'; pg.className = 'addpg'; pg.setAttribute('role', 'dialog'); pg.setAttribute('aria-modal', 'true'); document.body.appendChild(pg); }
  pg.setAttribute('aria-label', titulo);
  pg.innerHTML = `<div class="add-top"><button class="add-back" data-pb aria-label="Voltar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><b>${esc(titulo)}</b></div><div class="pg-body" id="pgB"></div>`;
  pg.hidden = false; document.body.classList.add('addpg-on'); pg.scrollTop = 0;
  $('[data-pb]', pg).onclick = () => navBack();
  navPush(() => { pg.hidden = true; pg.innerHTML = ''; document.body.classList.remove('addpg-on'); });
  render($('#pgB', pg));
}
const MAIS = [
  ['comunic', 'Comunicados', 'Fatos relevantes, proventos, resultados e atas, com o PDF', 'M4 5h16v11H8l-4 4zM8 9h8M8 12h5'],
  ['ir', 'Imposto de Renda', 'Declaração, bens e direitos, isentos', 'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7'],
  ['darf', 'DARFs', 'Imposto de vendas no mês', 'M4 6h16v12H4zM4 10h16M8 15h4'],
  ['agenda', 'Agenda de dividendos', 'Data com e pagamento dos seus ativos', 'M5 5h14v15H5zM5 9h14M9 3v4M15 3v4'],
  ['notif', 'Notificações', 'Proventos recebidos, chegando e data com', 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4'],
  ['metas', 'Metas', 'Objetivos de proventos e patrimônio', 'M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 11a1 1 0 1 0 1 1M14 10l7-7'],
  ['carteiras', 'Carteiras recomendadas', 'Montadas pelas mesas, contestadas pelo Advogado', 'M4 7h16v12H4zM9 7V5h6v2M4 12h16'],
  ['ideias', 'Ideias dos olheiros', 'O que você pode estar deixando passar', 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z'],
  ['rank', 'Rankings', 'Altas e baixas da sua carteira', 'M5 20V10M12 20V4M19 20v-7'],
  ['calc', 'Calculadora', 'Juros compostos com aporte mensal', 'M6 3h12v18H6zM9 7h6M9 12h1M14 12h1M9 16h1M14 16h1'],
  ['cfg', 'Configurações', 'Tema, cotações, backup e % ideal', 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM19 12l2-1-2-4-2 1-2-1V5h-4v2l-2 1-2-1-2 4 2 1v2l-2 1 2 4 2-1 2 1v2h4v-2l2-1 2 1 2-4-2-1z']
];
function rMais(el) {
  const nN = notifItens().filter(x => !notifLidas().has(x.k)).length;
  el.innerHTML = `<div class="sub-in"><div class="mais-g">${MAIS.map(([k, t, s, d]) => `<button class="card mais-c" data-mais="${k}"><span class="mais-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${k === 'notif' && nN ? `<i>${nN}</i>` : ''}</span><b>${t}</b><small>${s}</small></button>`).join('')}</div>
    <p class="sm mut" style="margin:4px 4px 12px">Sem fonte de dados no app (por isso ficaram de fora): notícias, rankings do mercado inteiro, buscar qualquer ativo da bolsa, integração direta com a B3 e compartilhar carteira.</p></div>`;
  $$('[data-mais]', el).forEach(b => b.onclick = () => maisAbrir(b.dataset.mais));
}
function maisAbrir(k) {
  if (k === 'cfg') return configurar();
  const t = (MAIS.find(m => m[0] === k) || [])[1] || '';
  pgAbrir(t, { comunic: pComunicados, ir: pIR, darf: pDarf, agenda: pAgenda, notif: pNotif, metas: pMetas, carteiras: pCarteiras, ideias: pIdeias, rank: pRank, calc: pCalc }[k]);
}

// ── Ideias dos olheiros (Farol = ações, Bussola = FIIs): contestadas pelo Advogado do Diabo; só para ficar de olho ──
// Preço desde a dica: só quando o ativo tem cotação no app (carteira/radar); senão "sem dado". Nunca entra sozinha no plano de aporte.
// Carteiras recomendadas (pedido do dono, 26/12/2026): montadas pelas mesas 02-05 com a régua da casa e contestadas pelo 06.
// Só leitura: não mudam metas, plano de aporte nem carteira. Sem arquivo = "ainda não montadas"; nada é estimado no app.
let CR_SEL = null;
async function pCarteiras(box) {
  box.innerHTML = '<div class="card"><p class="sm mut">Carregando…</p></div>';
  let J = null; try { J = await getJSON('carteiras_recomendadas.json', 15000); } catch (e) { J = null; }
  const obj = x => x && typeof x === 'object' && !Array.isArray(x);   // Lince 23: item/ataque nulo ou fora do formato fica de fora, sem travar a tela
  const L = J && Array.isArray(J.carteiras) ? J.carteiras.filter(c => obj(c) && c.id != null && String(c.id) !== '' && c.titulo).map(c => { const lista = Array.isArray(c.itens), bruto = lista ? c.itens : [], ok = bruto.filter(x => obj(x) && x.ticker); return { ...c, id: String(c.id), itens: ok, itensInvalidos: lista ? bruto.length - ok.length : 1, advogado: obj(c.advogado) ? { ...c.advogado, ataques: (Array.isArray(c.advogado.ataques) ? c.advogado.ataques : []).filter(obj) } : {} }; }) : null;
  const invalido = !L || (J.carteiras.length > 0 && !L.length);   // lista só com lixo = arquivo inválido (não é "vazio")
  if (invalido) { box.innerHTML = '<div class="card"><h2>Carteiras recomendadas</h2><p class="sm mut">Não deu para carregar as carteiras agora (sem internet ou ainda não publicadas).</p><button class="btn sm" data-crre>Tentar de novo</button></div>'; const b = $('[data-crre]', box); if (b) b.onclick = () => pCarteiras(box); return; }
  if (!L.length) { box.innerHTML = '<div class="card"><h2>Carteiras recomendadas</h2><p class="sm mut">Ainda não montadas.</p></div>'; return; }
  const reTenta = () => { const b = $('[data-crre]', box); if (b) b.onclick = () => pCarteiras(box); };
  const tem = tk => S.ativos.some(a => a.ticker === tk && a.qtd > 0);
  const dS = x => /^\d{4}-\d{2}-\d{2}/.test(String(x || '')) ? esc(dBR(String(x).slice(0, 10))) : 'sem data';
  const nv = { baixo: 'pg', medio: 'ar', médio: 'ar', alto: 'bad' };
  const pinta = () => {
    if (!L.some(c => c.id === CR_SEL)) CR_SEL = L[0].id;
    const c = L.find(x => x.id === CR_SEL), its = c.itens, adv = c.advogado, at = adv.ataques || [];
    const temPeso = x => typeof x.peso === 'number' && Number.isFinite(x.peso);   // ausente ≠ zero
    const soma = its.reduce((s, x) => s + (temPeso(x) ? x.peso : 0), 0), algumSemPeso = its.some(x => !temPeso(x));
    box.innerHTML = `<div class="cpills">${L.map(x => `<button data-crs="${esc(x.id)}" class="${x.id === CR_SEL ? 'on' : ''}">${esc(x.titulo)}</button>`).join('')}</div>
      <div class="card"><h2>${esc(c.titulo)}</h2>${c.tema ? `<p class="sm">${esc(c.tema)}</p>` : ''}${c.notaCEO ? `<p class="sm"><b>Decisão do CEO:</b> ${esc(c.notaCEO)}</p>` : ''}
        <p class="sm mut">Régua: ${esc(c.regua || 'sem dado')}</p>
        <p class="sm mut">Montada por ${esc(c.montadaPor || 'sem dado')} · contestada por ${esc(c.contestadaPor || 'ainda não contestada')} · ${dS(c.data)}</p>
        ${c.itensInvalidos ? `<p><b>${its.length ? 'Parte dos dados desta carteira veio fora do formato' : 'Os dados desta carteira vieram fora do formato'}.</b> ${its.length ? 'Os ativos abaixo estão incompletos: os pesos podem não fechar.' : 'Nada foi mostrado para não inventar.'}</p><button class="btn sm" data-crre>Tentar de novo</button>` : ''}${!its.length && c.itensInvalidos ? '' : !its.length ? `<p><b>Nenhum ativo passou na régua da casa.</b> ${esc(c.semNada || '')}</p>` : its.map(x => `<div class="ir-b"><div class="row sp"><span>${logoHTML(x.ticker, 'sm')} <b>${esc(x.ticker)}</b> <small class="mut">${esc(x.nome || '')}</small></span><b>${temPeso(x) ? nf(x.peso, 1) + '%' : 'peso sem dado'}${temPeso(x) && typeof x.pesoMesa === 'number' && Math.abs(x.pesoMesa - x.peso) > 0.05 ? `<small class="mut" style="display:block;font-weight:500">mesa: ${nf(x.pesoMesa, 1)}%</small>` : ''}</b></div>
          <div class="row" style="gap:6px;margin:4px 0;flex-wrap:wrap">${tem(x.ticker) ? '<span class="ptag pg">você tem</span>' : '<span class="ptag">você não tem</span>'}${x.nivelRisco ? `<span class="ptag ${nv[String(x.nivelRisco).toLowerCase()] || ''}">risco ${esc(x.nivelRisco)}</span>` : ''}${x.decisaoAdvogado ? `<span class="ptag ${x.decisaoAdvogado === 'MANTER' ? 'pg' : 'ar'}">Advogado: ${esc(String(x.decisaoAdvogado).toLowerCase())}</span>` : ''}</div>
          <p class="sm">${esc(x.motivo || 'sem dado')}</p><p class="sm"><b>Risco:</b> ${esc(x.risco || 'sem dado')}</p>
          ${x.numeros ? `<p class="sm mut">${esc(x.numeros)}</p>` : ''}<p class="sm mut">Fonte: ${esc(x.fonte || 'sem fonte')} · dado de ${dS(x.dataDado)}</p></div>`).join('')}
        ${algumSemPeso ? '<p class="sm mut">Há ativo sem peso informado: a soma não fecha.</p>' : its.length && Math.abs(soma - 100) > 0.5 ? `<p class="sm mut">Os pesos somam ${nf(soma, 1)}% (deveriam somar 100%).</p>` : ''}
        ${Array.isArray(c.naoConfirmado) && c.naoConfirmado.filter(Boolean).length ? `<p class="sm mut"><b>Não confirmado:</b> ${c.naoConfirmado.filter(Boolean).map(s => esc(String(s))).join(' · ')}</p>` : ''}</div>
      ${adv.resumo || at.length ? `<div class="card"><h2>Advogado do Diabo</h2>${adv.resumo ? `<p class="sm">${esc(adv.resumo)}</p>` : ''}${at.map(a => `<p class="sm"><b>${esc(a.ticker || '')}</b>: ${esc(a.ataque || '')}${a.decisao ? ` <span class="mut">— decisão: ${esc(a.decisao)}</span>` : ''}</p>`).join('')}</div>` : ''}
      <p class="sm mut" style="margin:4px 4px 16px">Só para olhar: não muda suas metas, o plano de aporte nem a carteira, e não é ordem de compra. Análise das mesas da Holding com a régua da casa${J.geradoEm ? ' · publicada em ' + dS(J.geradoEm) : ''}.</p>`;
    $$('[data-crs]', box).forEach(b => b.onclick = () => { CR_SEL = b.dataset.crs; pinta(); }); reTenta();
  };
  pinta();
}
function pIdeias(box) {
  const L = ((S.dados && S.dados.ideias) || []).slice();
  const pxDe = tk => { const a = S.ativos.find(k => k.ticker === tk); return a && a.precoVivo > 0 && a.precoVivoEm ? { p: +a.precoVivo, em: String(a.precoVivoEm) } : null; };   // só cotação ao vivo com data; preço-base do Comitê não é "hoje"
  const dS = x => /^\d{4}-\d{2}-\d{2}/.test(String(x || '')) ? esc(dBR(String(x).slice(0, 10))) : '';
  box.innerHTML = L.length ? L.map(x => {
    const p0 = +x.preco > 0 ? +x.preco : null, q1 = pxDe(x.ticker), p1 = q1 ? q1.p : null, v = p0 && p1 ? (p1 / p0 - 1) * 100 : null, fts = Array.isArray(x.fontes) ? x.fontes : x.fontes ? [String(x.fontes)] : [];
    return `<div class="card"><div class="row sp"><span>${logoHTML(x.ticker, 'sm')} <b>${esc(x.ticker)}</b> <small class="mut">${esc(x.setor || x.classe || '')}</small></span><small class="mut">${dS(x.data)} · ${esc(x.olheiro || '')}</small></div>
      <p class="sm"><b>O que é:</b> ${esc(x.oQue || 'sem dado')}</p><p class="sm"><b>Por que agora:</b> ${esc(x.porQueAgora || 'sem dado')}</p>
      <p class="sm"><b>O que melhora frente ao que você tem:</b> ${esc(x.melhoraFrente || 'sem dado')}</p><p class="sm"><b>Principal risco:</b> ${esc(x.risco || 'sem dado')}</p>
      <div class="dkp"><div><span>Preço na dica</span><b>${p0 ? brl(p0) : 'sem dado'}</b><small>${dS(x.dataPreco)}</small></div><div><span>Desde a dica</span><b>${v != null ? `<span class="${varCls(v)}">${pcS(v)}</span>` : 'sem dado'}</b><small>${q1 ? 'cotação de ' + esc(hmLocal(q1.em)) + ': ' + brl(p1) : 'sem cotação ao vivo no app'}</small></div></div>
      ${x.cerrado ? `<p class="sm mut">Diagrama do Cerrado: ${esc(x.cerrado)}${x.multiplos ? ' · ' + esc(x.multiplos) : ''}</p>` : ''}${x.advogado ? `<p class="sm mut"><b>Advogado do Diabo:</b> ${esc(x.advogado)}</p>` : ''}
      ${fts.length ? `<p class="sm mut">Fontes: ${fts.map(f => esc(String(f))).join(' · ')}</p>` : ''}</div>`;
  }).join('') + '<p class="sm mut" style="margin:4px">Ideia é para ficar de olho: não entra na carteira, no radar nem no plano de aporte sem decisão sua.</p>'
    : '<div class="card"><h2>Ideias dos olheiros</h2><p class="sm mut">Nenhuma ideia ainda. Os olheiros de ações (Farol) e de FIIs (Bussola) entram nas rodadas de sexta-feira e no Comitê Mensal; cada dica passa pelo Advogado do Diabo antes de aparecer aqui.</p></div>';
}

// ── Imposto de Renda ──
let IR_CNPJ = null, irSec = 'resumo', irAno = null;
// CNPJ válido = 14 dígitos (a fonte pode vir sem os zeros da frente, ex.: BBAS3 '191') com os dois dígitos verificadores certos; senão fica de fora
function cnpjValido(d) {
  if (!/^\d{14}$/.test(d) || /^(\d)\1{13}$/.test(d)) return false;
  const dv = n => { let s = 0, p = n - 7; for (let k = 0; k < n; k++) { s += +d[k] * p--; if (p < 2) p = 9; } const r = s % 11; return r < 2 ? 0 : 11 - r; };
  return dv(12) === +d[12] && dv(13) === +d[13];
}
function fmtCnpj(c) { const d0 = String(c == null ? '' : c).replace(/\D/g, ''); if (d0.length < 3 || d0.length > 14) return null; const d = d0.padStart(14, '0'); return cnpjValido(d) ? d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5') : null; }
// ETFs da B3 fora do cadastro de proventos: CNPJ conferido por Leao e Fisco no registro de fundos da CVM e na B3 (26/12/2026), os dois iguais
const CNPJ_ETF = { GPUS11: '60832345000133', GOLD11: '37985763000149', MUND11: '69122962000110' };
async function irCnpjs() {
  if (IR_CNPJ) return IR_CNPJ;
  const m = {}; for (const [k, c] of Object.entries(CNPJ_ETF)) { const f = fmtCnpj(c); if (f) m[k] = f; }
  try { const j = await getJSON('proventos_cadastro.json', 15000); for (const [k, v] of Object.entries((j && j.ativos) || {})) { const f = v && fmtCnpj(v.cnpj); if (f) m[k] = f; } IR_CNPJ = m; return m; }
  catch (e) { return m; }   // falha de rede: devolve os ETFs locais e NÃO guarda em cache (a próxima abertura tenta de novo)
}
function irDados(ano, cnpjs) {   // cnpjs = mapa devolvido por irCnpjs() (inclui os ETFs locais mesmo sem rede)
  if (!window.ImpostoRenda || !S.dados) return null;
  const d = { ativos: S.ativos.filter(a => a.classe !== 'caixa').map(a => ({ ticker: a.ticker, nome: a.nome || a.ticker, classe: a.classe, setor: a.setor, tipo: a.tipoF || a.tipo, moeda: a.moeda, qtd: a.qtdBase ?? a.qtd, pm: a.pmBase !== undefined ? a.pmBase : a.pm })),
    movimentos: S.dados.movimentos || [], dataBase: S.dados.dataBase };
  try { return window.ImpostoRenda.montar({ dados: d, livroProventos: livroProv(), anoBase: ano, cnpjs: cnpjs || IR_CNPJ || {} }); } catch (e) { console.error('IR', e); return null; }
}
const IR_SECS = [['resumo', 'Resumo'], ['bens', 'Bens e Direitos'], ['isentos', 'Rend. Isentos'], ['exclusiva', 'Trib. Exclusiva'], ['operacoes', 'Operações comuns'], ['fii', 'Operações FII'], ['exterior', 'Exterior']];
const irFeita = (ano, s) => lerLS('hpp_ir_' + ano, {})[s] === true;
async function pIR(box) {
  irAno = irAno || (new Date().getFullYear() - (new Date().getMonth() < 11 ? 1 : 0));
  box.innerHTML = '<div class="card"><p class="sm mut">Carregando…</p></div>'; const CN = await irCnpjs();
  const R = irDados(irAno, CN);
  if (!R) { box.innerHTML = '<div class="card"><p>Módulo de imposto de renda ou base oficial indisponível agora. Abra de novo com internet.</p></div>'; return; }
  const sec = R.secoes, ano = irAno;
  const anos = [ano - 1, ano, ano + 1].filter(a => a >= 2026 && a <= new Date().getFullYear());
  const tot = arr => arr.reduce((s, x) => s + (x.valor || 0), 0);
  const nOp = (sec.operacoesComuns.meses || []).length, nFii = (sec.fii.meses || []).length;
  const resumoCards = [['bens', 'Bens e Direitos', sec.bens.length + ' item(ns) pelo custo'], ['isentos', 'Rendimentos Isentos e Não Tributáveis', brl(tot(sec.isentos)) + ' · dividendos e rendimentos de FII'], ['exclusiva', 'Tributação Exclusiva/Definitiva', brl(tot(sec.exclusiva)) + ' · JCP líquido'], ['operacoes', 'Operações Comuns / Day Trade', nOp ? nOp + ' mês(es) com venda' : 'nenhuma venda no ano'], ['fii', 'Operações em FII ou Fiagro', nFii ? nFii + ' mês(es) com venda' : 'nenhuma venda no ano'], ['exterior', 'Rendimentos e ganhos no exterior', sec.exterior.length ? sec.exterior.length + ' venda(s)' : 'nenhuma venda no ano']];
  const sug = b => { const m = !(b.grupo && b.codigo) && /^(\d{2})\/(\d{2})\b/.exec(b.candidato || ''); return m ? { g: m[1], c: m[2], porque: b.candidato.replace(/^\d{2}\/\d{2}\s*\(?/, '').replace(/\)\s*$/, '') } : null; };
  const cod = b => { if (b.grupo && b.codigo) return `Grupo ${b.grupo}${b.grupoNome ? ' – ' + b.grupoNome : ''} · Código ${b.codigo}${b.codigoNome ? ' – ' + b.codigoNome : ''}`; const s = sug(b); return s ? `Grupo ${s.g}${s.g === '07' ? ' – Fundos' : ''} · Código ${s.c} (sugerido, a confirmar)` : 'Código a conferir no programa da Receita (ainda não confirmado)'; };
  const corpo = () => {
    if (irSec === 'resumo') return `<div class="card"><h2>Declaração ${ano + 1} <small class="mut">(ano-base ${ano})</small></h2>${resumoCards.map(([k, t, s]) => `<div class="ir-c"><div><b>${t}</b><small>${s}</small></div><label class="sw"><input type="checkbox" data-irf="${k}" ${irFeita(ano, k) ? 'checked' : ''}><span></span></label><button class="btn ghost sm" data-irv="${k}">Visualizar</button></div>`).join('')}<p class="sm mut">A chave “Preenchida” só marca neste aparelho o que você já passou para o programa da Receita.</p></div>
      <div class="card" style="border-left:3px solid var(--warn)"><p class="sm" style="margin:0"><b>Atenção:</b> o app só acompanha a carteira a partir de 02/10/2026. Operações e proventos de antes disso (ex.: units KLBN11 vendidas e o dividendo de R$ 2,27 recebido na XP) não entram aqui, mas podem fazer parte da declaração do ano em que aconteceram: confira no extrato da corretora.</p></div>
      <div class="card"><h2>Passo a passo</h2><ol class="ir-p">${R.passos.map(p => `<li>${esc(p.replace(/^\d\)\s*/, ''))}</li>`).join('')}</ol></div>
      ${R.avisos.length ? `<details class="card more"><summary><b>Avisos (${R.avisos.length})</b> <span class="mut sm">o que conferir antes de declarar</span></summary><ul class="ir-av">${R.avisos.map(a => `<li>${esc(a)}</li>`).join('')}</ul></details>` : ''}`;
    if (irSec === 'bens') {
      const g = {}; for (const b of sec.bens) (g[cod(b)] = g[cod(b)] || []).push(b);
      return Object.entries(g).map(([k, L]) => `<div class="card"><div class="row sp"><h2 style="margin:0">${esc(k)}</h2><span class="chip">${L.length}</span></div>${sug(L[0]) ? `<p class="sm" style="border-left:3px solid var(--warn);padding-left:8px">Código ${esc(sug(L[0]).g + '/' + sug(L[0]).c)} ${esc(sug(L[0]).porque)}.</p>` : ''}${L.map(b => `<div class="ir-b"><div class="row sp"><span class="tb-n2">${logoHTML(b.ticker, 'sm')}<span><b>${esc(b.ticker)}</b><small>${esc(b.nome || '')}${b.cnpj || (IR_CNPJ || {})[b.ticker] ? ' · CNPJ ' + esc(b.cnpj || IR_CNPJ[b.ticker]) : ' · CNPJ sem dado'}</small></span></span><b>${b.custo31dez != null ? brl(b.custo31dez) : 'sem dado'}</b></div>
        <small class="mut">Quantidade ${fin(b.qtd, 8).replace(/(,\d*?)0+$/, '$1').replace(/,$/, '')} · 31/12/${ano - 1}: ${b.custo31dezAnterior != null ? brl(b.custo31dezAnterior) : 'sem dado'} · 31/12/${ano}: ${b.custo31dez != null ? brl(b.custo31dez) : 'sem dado'}</small>
        <div class="ir-d"><span>${esc(b.discriminacao || '')}</span><button class="btn ghost sm" data-copy="${esc(b.discriminacao || '')}">Copiar</button></div></div>`).join('')}</div>`).join('') || '<div class="card"><p class="sm mut">Nenhum bem.</p></div>';
    }
    const tab = (L, cols) => L.length ? `<div class="tbw"><table class="tb"><thead><tr>${cols.map(c => `<th class="${c[2] || ''}">${c[0]}</th>`).join('')}</tr></thead><tbody>${L.map(x => `<tr>${cols.map(c => `<td class="${c[2] || ''}">${c[1](x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '<p class="sm mut">Nada neste ano-base.</p>';
    const cnpjOu = x => x.cnpjFontePagadora || (IR_CNPJ || {})[x.ticker] || 'sem dado';
    if (irSec === 'isentos') return `<div class="card"><h2>Rendimentos Isentos e Não Tributáveis</h2>${tab(sec.isentos, [['Ativo', x => `${logoHTML(x.ticker, 'sm')}<b>${esc(x.ticker)}</b>`, 'fx'], ['Tipo', x => esc(x.descricao)], ['Código', x => x.codigo || 'a conferir'], ['CNPJ fonte pagadora', x => esc(cnpjOu(x))], ['Valor', x => brl(x.valor)]])}<p class="sm mut">Total ${brl(tot(sec.isentos))} · recebidos no ano (livro de proventos).</p></div>`;
    if (irSec === 'exclusiva') return `<div class="card"><h2>Tributação Exclusiva/Definitiva</h2>${tab(sec.exclusiva, [['Ativo', x => `${logoHTML(x.ticker, 'sm')}<b>${esc(x.ticker)}</b>`, 'fx'], ['Tipo', x => esc(x.descricao)], ['Código', x => x.codigo || 'a conferir'], ['CNPJ fonte pagadora', x => esc(cnpjOu(x))], ['Valor líquido', x => brl(x.valor)]])}</div>`;
    const meses = L => tab(L, [['Mês', x => esc(mesRotA(x.mes)), 'fx'], ['Vendas', x => x.vendas != null ? brl(x.vendas) : 'sem dado'], ['Resultado', x => x.lucro != null ? brl(x.lucro) : 'sem dado'], ['Isento (R$ 20 mil)', x => x.isento20k ? 'sim' : 'não'], ['Imposto', x => x.ir != null ? brl(x.ir) : 'sem dado']]);
    if (irSec === 'operacoes') return `<div class="card"><h2>Operações Comuns / Day Trade</h2>${meses(sec.operacoesComuns.meses || [])}</div>`;
    if (irSec === 'fii') return `<div class="card"><h2>Operações em FII ou Fiagro</h2>${meses(sec.fii.meses || [])}</div>`;
    return `<div class="card"><h2>Rendimentos e ganhos no exterior</h2>${tab(sec.exterior, [['Data', x => dBR(x.data), 'fx'], ['Ativo', x => esc(x.papel)], ['Qtd', x => fin(x.qtd, 8)], ['Valor (US$)', x => x.valorUSD != null ? nf(x.valorUSD, 2) : 'sem dado'], ['Ganho', () => 'sem dado']])}<p class="sm mut">SPHQ e VOO entram em Bens e Direitos pelo custo em reais (dólar PTAX do dia da compra). Venda no exterior é apurada no ajuste anual.</p></div>`;
  };
  const pinta = () => {
    box.innerHTML = `<div class="ir-top"><select id="irA" class="add-in">${anos.map(a => `<option value="${a}" ${a === ano ? 'selected' : ''}>Ano-base ${a}</option>`).join('')}</select><button class="btn dark sm" id="irDl">${svgI('down')} Baixar PDF</button></div>
      <div class="cpills">${IR_SECS.map(([k, n]) => `<button data-irs="${k}" class="${k === irSec ? 'on' : ''}">${n}</button>`).join('')}</div>${corpo()}
      <p class="sm mut" style="margin:4px 4px 16px">Fonte dos códigos: ${esc(R.fonte.documento || '')} — ${esc(R.fonte.url || '')} (consultada em ${esc(R.fonte.consultadoEm || '')}). Valores pelo custo da base oficial de ${dBR(S.dados.dataBase || today())}; compras até 31/12 mudam o custo.</p>`;
    $$('[data-irs]', box).forEach(b => b.onclick = () => { irSec = b.dataset.irs; pinta(); });
    $$('[data-irv]', box).forEach(b => b.onclick = () => { irSec = b.dataset.irv; pinta(); });
    $$('[data-irf]', box).forEach(c => c.onchange = () => { const m = lerLS('hpp_ir_' + ano, {}); m[c.dataset.irf] = c.checked; gravarLS('hpp_ir_' + ano, m); });
    $$('[data-copy]', box).forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.copy); toast('Discriminação copiada'); } catch (e) { toast('Não deu para copiar'); } });
    $('#irA', box).onchange = e => { irAno = +e.target.value; pIR(box); };
    $('#irDl', box).onclick = () => irPDF(R);
  };
  pinta();
}
// PDF do IR (dono, 29/12/2026: "tem que baixar o PDF, depois eu imprimo"): arquivo .pdf de verdade gerado no aparelho por pdf_simples.js
// (codigo proprio, sem biblioteca de terceiros; texto selecionavel; nada sai do celular, sem CPF).
function irPDF(R) {
  const P = window.PdfSimples; if (!P) { toast('Gerador de PDF não carregou: atualize o app'); return; }
  const sec = R.secoes, A = R.anoBase, v2 = x => x == null ? 'sem dado' : 'R$ ' + nf(x, 2), soma = (L, k) => L.reduce((s2, x) => s2 + (x[k] || 0), 0);
  const cnpjOu = x => x.cnpj || x.cnpjFontePagadora || (IR_CNPJ || {})[x.ticker] || 'sem dado';
  const d = new P.Doc(`Imposto de Renda ${R.exercicio} - ano-base ${A}`), M = 36, W = P.LARG - 2 * M, BASE = P.ALT - M - 18; let y = M;
  const AZ = '#1f3a68', CINZA = '#57606a';
  const cabe = h => { if (y + h > BASE) { d.nova(); y = M; return false; } return true; };
  const par = (t, o = {}) => { const tam = o.tam || 9.5, lh = tam * 1.35, x = M + (o.ind || 0); for (const l of P.quebra(t, tam, o.neg, W - (o.ind || 0))) { cabe(lh); d.txt(x, y + tam, l, { tam, neg: o.neg, cor: o.cor }); y += lh; } };
  const faixa = (t, cor) => { cabe(30 + 40); y += 6; d.ret(M, y, W, 20, { fundo: cor }); d.txt(M + 8, y + 14, t, { tam: 12, neg: true, cor: '#ffffff' }); y += 26; };
  const ck = (x, yy) => d.ret(x, yy, 8, 8, { borda: '#1b1f24', esp: 1 });
  // capa
  d.txt(M, y + 20, `Imposto de Renda ${R.exercicio}`, { tam: 22, neg: true, cor: AZ }); y += 30;
  d.txt(M, y + 10, `ano-base ${A} · gerado em ${dBR(today())} pelo app da Holding`, { tam: 9.5, cor: CINZA }); y += 16;
  d.lin(M, y, M + W, y, '#b0894f', 2.5); y += 12;
  const tB = soma(sec.bens, 'custo31dez'), tIs = soma(sec.isentos, 'valor'), tEx = soma(sec.exclusiva, 'valor');
  const nOp = (sec.operacoesComuns.meses || []).length + (sec.fii.meses || []).length + (sec.exterior || []).length;
  const caixas = [['Bens e Direitos', `${sec.bens.length} itens`, `custo em 31/12/${A}: ${v2(tB)}`, '#2f5bd3'], ['Rendimentos Isentos', v2(tIs), 'dividendos e rendimentos de FII', '#15803d'],
    ['Tributação Exclusiva', v2(tEx), 'JCP (já com IR na fonte)', '#c2410c'], ['Operações e exterior', nOp + ' linha(s)', 'vendas do ano', '#7c5cd6']];
  const cw = (W - 10) / 2; caixas.forEach((c, i) => { const x = M + (i % 2) * (cw + 10), yy = y + Math.floor(i / 2) * 54; d.ret(x, yy, cw, 46, { fundo: '#f3f5f8' }); d.ret(x, yy, 5, 46, { fundo: c[3] }); d.txt(x + 12, yy + 13, c[0], { tam: 8.5, cor: '#444444' }); d.txt(x + 12, yy + 29, c[1], { tam: 14, neg: true }); d.txt(x + 12, yy + 40, c[2], { tam: 8, cor: CINZA }); });
  y += 112;
  d.txt(M, y + 11, 'Como usar', { tam: 12, neg: true, cor: AZ }); y += 18;
  R.passos.forEach((p, i) => par(`${i + 1}. ${p.replace(/^\d\)\s*/, '')}`, { tam: 9 }));
  y += 6;
  const fora = 'Fora deste arquivo (levar à mão): tudo antes de 02/10/2026 (ex.: venda das units KLBN11 e dividendo na XP), saldo parado em conta em 31/12, imposto retido nos EUA e qualquer bem que não seja da carteira. Valores pelo custo (quantidade × preço médio), nunca pelo valor de mercado. Códigos da edição 2026: o programa do IRPF 2027 ainda não saiu; a equipe confere de novo quando sair.';
  const lf = P.quebra(fora, 9, false, W - 20), hf = lf.length * 12.2 + 12; cabe(hf); d.ret(M, y, W, hf, { fundo: '#fff7ed', borda: '#b45309', esp: 1.2 }); lf.forEach((l, i) => d.txt(M + 10, y + 15 + i * 12.2, l, { tam: 9, neg: i === 0 && false })); y += hf + 6;
  // Bens e Direitos
  d.nova(); y = M; faixa('Bens e Direitos', '#2f5bd3');
  const nomeCod = b => b.grupo && b.codigo ? [b.grupoNome, b.codigoNome].filter(Boolean).join(' — ') : (b.candidato ? 'sugerido: ' + b.candidato : 'código ainda não confirmado pela Receita');
  const G = {}; for (const b of sec.bens) { const k = (b.grupo && b.codigo ? `${b.grupo} / ${b.codigo}` : 'a confirmar') + '|' + nomeCod(b); (G[k] = G[k] || []).push(b); }
  for (const [k, L] of Object.entries(G)) {
    const [c, nm] = k.split('|'), lg = P.quebra(`Grupo/Código ${c} · ${nm}`, 9, true, W - 130), hg = lg.length * 11.5 + 8;
    cabe(hg + 110); d.ret(M, y, W, hg, { fundo: '#e8eefc' }); lg.forEach((l, i) => d.txt(M + 6, y + 13 + i * 11.5, l, { tam: 9, neg: true, cor: AZ })); d.txt(M + W - 6, y + 13, `${L.length} item(ns) · ${v2(soma(L, 'custo31dez'))}`, { tam: 8.5, cor: '#444444', dir: true }); y += hg + 6;
    for (const b of L) {
      const ld = P.quebra(b.discriminacao || '', 8.5, false, W - 30), h = 20 + 3 * 13 + 8 + 10 + ld.length * 10.5 + 10;
      cabe(h + 4); d.ret(M, y, W, h, { borda: '#c9d3e6', esp: 0.8 }); d.ret(M, y, 4, h, { fundo: '#2f5bd3' });
      ck(M + 10, y + 7); d.txt(M + 24, y + 15, b.ticker, { tam: 11.5, neg: true }); d.txt(M + 26 + P.largura(b.ticker, 11.5, true), y + 15, b.nome || '', { tam: 9, cor: CINZA });
      const lin = [['Grupo', b.grupo || 'a confirmar', 'Código', b.codigo || 'a confirmar'], ['CNPJ', b.moeda === 'USD' ? 'não se aplica (exterior)' : cnpjOu(b), 'Negociação', b.ticker], [`31/12/${A - 1}`, v2(b.custo31dezAnterior), `31/12/${A}`, v2(b.custo31dez)]];
      lin.forEach((r, i) => { const yy = y + 34 + i * 13, c2 = M + W / 2; d.txt(M + 12, yy, r[0], { tam: 8.5, neg: true, cor: CINZA }); d.txt(M + 80, yy, r[1], { tam: 9 }); d.txt(c2, yy, r[2], { tam: 8.5, neg: true, cor: CINZA }); d.txt(c2 + 70, yy, r[3], { tam: 9, neg: i === 2 }); d.lin(M + 12, yy + 3.5, M + W - 10, yy + 3.5, '#e3e7ee', 0.5); });
      const yd = y + 34 + 2 * 13 + 10; d.ret(M + 10, yd, W - 20, ld.length * 10.5 + 14, { fundo: '#f3f5f8' }); d.txt(M + 15, yd + 9, 'Discriminação (copiar):', { tam: 7, cor: '#777777' }); ld.forEach((l, i) => d.txt(M + 15, yd + 19 + i * 10.5, l, { tam: 8.5 }));
      y += h + 6;
    }
  }
  cabe(20); d.txt(M + W, y + 12, `Total pelo custo em 31/12/${A}: ${v2(tB)}`, { tam: 11, neg: true, dir: true }); y += 22;
  // tabelas
  const tabela = (L, cols, tot) => {
    if (!L.length) { par('Nada neste ano.', { cor: '#666666' }); y += 4; return; }
    const ws = cols.map(c => c[2] * (W - 16)), cab = () => { d.ret(M, y, W, 16, { fundo: '#eef0f3' }); let x = M + 16; cols.forEach((c, i) => { d.txt(x + 3, y + 11, c[0], { tam: 8.5, neg: true }); x += ws[i]; }); d.lin(M, y + 16, M + W, y + 16, '#999999', 1); y += 18; };
    cab();
    for (const r of L) {
      const cel = cols.map((c, i) => P.quebra(c[1](r), 8.5, i === 1, ws[i] - 6)), h = Math.max(...cel.map(x => x.length)) * 10.5 + 6;
      if (!cabe(h)) cab(); ck(M + 4, y + 3); let x = M + 16; cel.forEach((ls, i) => { ls.forEach((l, j) => d.txt(x + 3, y + 10 + j * 10.5, l, { tam: 8.5, neg: i === 1 })); x += ws[i]; }); y += h; d.lin(M, y - 1, M + W, y - 1, '#dddddd', 0.5);
    }
    if (tot) { cabe(16); d.lin(M, y, M + W, y, '#999999', 1); d.txt(M + W - 4, y + 12, 'Total ' + tot, { tam: 9.5, neg: true, dir: true }); y += 18; }
    y += 4;
  };
  const colRend = [['Linha', x => x.codigo || 'a confirmar', 0.1], ['Ativo', x => x.ticker, 0.13], ['CNPJ da fonte pagadora', x => cnpjOu(x), 0.27], ['Tipo', x => x.descricao || '', 0.32], ['Valor', x => v2(x.valor), 0.18]];
  const colMes = [['Mês', x => mesRotA(x.mes), 0.2], ['Vendas', x => x.vendas != null ? v2(x.vendas) : 'sem dado', 0.25], ['Resultado', x => x.lucro != null ? v2(x.lucro) : 'sem dado', 0.25], ['Situação', x => x.isento20k ? 'isento (até R$ 20 mil)' : (x.status || ''), 0.3]];
  d.nova(); y = M;
  faixa('Rendimentos Isentos e Não Tributáveis', '#15803d'); tabela(sec.isentos, colRend, v2(tIs));
  faixa('Tributação Exclusiva/Definitiva', '#c2410c'); tabela(sec.exclusiva, colRend, v2(tEx));
  faixa('Renda Variável: operações comuns', '#7c5cd6'); tabela(sec.operacoesComuns.meses || [], colMes);
  faixa('Renda Variável: FII e Fiagro', '#7c5cd6'); tabela(sec.fii.meses || [], colMes);
  faixa('Exterior', '#0e7490'); tabela(sec.exterior || [], [['Data', x => dBR(x.data), 0.2], ['Ativo', x => x.papel, 0.2], ['Quantidade', x => fin(x.qtd, 8), 0.3], ['Valor', x => x.valorUSD != null ? 'US$ ' + nf(x.valorUSD, 2) : 'sem dado', 0.3]]);
  if (R.darf) { y += 4; par(`DARF: ${R.darf.status}${R.darf.motivo ? ' — ' + R.darf.motivo : ''}`, { tam: 9.5 }); }
  // avisos
  const falta = R.avisos.filter(a => /confirm|sem dado|nao informado|não informado|fora dos totais/i.test(a)), outros = R.avisos.filter(a => !falta.includes(a));
  const lista = L => { for (const a of L) { const ls = P.quebra(a, 9, false, W - 14); cabe(ls.length * 12 + 3); d.txt(M + 2, y + 9, '•', { tam: 9, cor: '#b45309' }); ls.forEach((l, i) => d.txt(M + 12, y + 9 + i * 12, l, { tam: 9 })); y += ls.length * 12 + 3; } };
  d.nova(); y = M; faixa('Falta confirmar', '#b45309'); falta.length ? lista(falta) : par('Nada pendente.', { cor: '#666666' });
  if (outros.length) { faixa('Outros avisos', CINZA); lista(outros); }
  y += 10; par(`Códigos conferidos por Leão e Fisco em ${R.fonte.documento || ''} (${R.fonte.url || ''}, consultado em ${R.fonte.consultadoEm || ''}). Preencher e enviar a declaração é com você: confira cada linha no programa da Receita.`, { tam: 8, cor: '#666666' });
  // rodape
  const np = d.pags.length; for (let i = 0; i < np; i++) { d.pagina(i); d.lin(M, P.ALT - M + 2, M + W, P.ALT - M + 2, '#dddddd', 0.5); d.txt(M, P.ALT - M + 13, `Imposto de Renda ${R.exercicio} · ano-base ${A}`, { tam: 7.5, cor: '#888888' }); d.txt(M + W, P.ALT - M + 13, `página ${i + 1} de ${np}`, { tam: 7.5, cor: '#888888', dir: true }); }
  const nome = `IR_${R.exercicio}_ano-base_${A}.pdf`, blob = new Blob([d.gerar()], { type: 'application/pdf' }), url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
  toast(`PDF salvo: ${nome} (pasta Downloads)`);
  return blob;
}
function irBaixar(R) {
  const L = [`IMPOSTO DE RENDA ${R.exercicio} (ano-base ${R.anoBase}) — Holding Paulo Passos`, `Fonte dos códigos: ${R.fonte.documento} ${R.fonte.url}`, '', 'BENS E DIREITOS'];
  for (const b of R.secoes.bens) L.push(`${b.grupo && b.codigo ? `${b.grupo}/${b.codigo}${b.grupoNome ? ' ' + b.grupoNome : ''}${b.codigoNome ? ' - ' + b.codigoNome : ''}` : 'codigo sugerido, a confirmar' + (b.candidato ? ': ' + b.candidato : '')}\t${b.ticker}\t${b.cnpj || (IR_CNPJ || {})[b.ticker] || 'CNPJ sem dado'}\t31/12/${R.anoBase - 1}: ${b.custo31dezAnterior != null ? nf(b.custo31dezAnterior, 2) : 'sem dado'}\t31/12/${R.anoBase}: ${b.custo31dez != null ? nf(b.custo31dez, 2) : 'sem dado'}\t${b.discriminacao || ''}`);
  L.push('', 'RENDIMENTOS ISENTOS'); for (const x of R.secoes.isentos) L.push(`${x.codigo || '??'}\t${x.ticker}\t${x.descricao}\t${nf(x.valor, 2)}`);
  L.push('', 'TRIBUTAÇÃO EXCLUSIVA'); for (const x of R.secoes.exclusiva) L.push(`${x.codigo || '??'}\t${x.ticker}\t${x.descricao}\t${nf(x.valor, 2)}`);
  const mesL = (tit, M) => { L.push('', tit); if (!M.length) L.push('nenhuma venda no ano'); for (const m of M) L.push(`${m.mes}\tvendas ${m.vendas != null ? nf(m.vendas, 2) : 'sem dado'}\tlucro ${m.lucro != null ? nf(m.lucro, 2) : 'sem dado'}\t${m.isento20k ? 'isento (ate R$ 20 mil)' : ''}\tIR ${m.ir != null ? nf(m.ir, 2) : 'sem dado'}\t${m.status || ''}`); };
  mesL('OPERACOES COMUNS / DAY TRADE', (R.secoes.operacoesComuns || {}).meses || []);
  mesL('OPERACOES EM FII OU FIAGRO', (R.secoes.fii || {}).meses || []);
  L.push('', 'RENDIMENTOS E GANHOS NO EXTERIOR'); const EX = R.secoes.exterior || []; if (!EX.length) L.push('nenhuma venda no ano'); for (const x of EX) L.push(`${x.data}\t${x.papel}\tqtd ${fin(x.qtd, 8)}\tvalor US$ ${x.valorUSD != null ? nf(x.valorUSD, 2) : 'sem dado'}\tganho ${x.ganho != null ? nf(x.ganho, 2) : 'a apurar (Lei 14.754/2023)'}`);
  if (R.darf) L.push('', 'DARF', `situacao: ${R.darf.status}${R.darf.motivo ? ' - ' + R.darf.motivo : ''}`);
  L.push('', 'PASSO A PASSO', ...R.passos, '', 'AVISOS', ...R.avisos);
  const url = URL.createObjectURL(new Blob([L.join('\n')], { type: 'text/plain;charset=utf-8' })), a = document.createElement('a');
  a.href = url; a.download = `IR_${R.exercicio}_ano-base_${R.anoBase}.txt`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
}
async function pDarf(box) {
  const CN = await irCnpjs(), ano = new Date().getFullYear(), Rs = [irDados(ano - 1, CN), irDados(ano, CN)].filter(Boolean);
  if (!Rs.length) { box.innerHTML = '<div class="card"><h2>DARFs</h2><p><b>Sem dado:</b> a base de movimentos ainda não carregou. Não dá para dizer se há DARF.</p></div>'; return; }
  const ms = Rs.flatMap(R => (R.darf && R.darf.meses) || [...(R.secoes.operacoesComuns.meses || []), ...(R.secoes.fii.meses || [])]).filter(m => m.status === 'devido' || m.status === 'pendente' || m.ir > 0);
  const st = Rs.map(R => (R.darf && R.darf.status) || 'indisponivel'), ord = ['pendente', 'devido', 'indisponivel', 'zero'], g = ord.find(s => st.includes(s)) || 'indisponivel';
  const mot = Rs.map(R => R.darf && R.darf.motivo).filter(Boolean)[0];
  const topo = g === 'zero' ? '<p><b>Nenhum DARF a pagar</b> no período coberto: as vendas registradas não geram imposto.</p>'
    : g === 'indisponivel' ? `<p><b>Não dá para afirmar que não há DARF.</b> ${esc(mot || 'O histórico de movimentos não cobre o ano inteiro.')}</p>`
    : g === 'pendente' ? '<p><b>Cálculo pendente:</b> há venda que este cálculo não fecha sozinho (custo ou valor desconhecido, ou ativo sem regra de apuração confirmada, como Bitcoin e Tesouro) — o imposto do mês não foi calculado. Confira no extrato antes de concluir.</p>'
    : '<p><b>Há DARF a pagar.</b></p>';
  box.innerHTML = `<div class="card"><h2>DARFs</h2>${topo}${ms.map(m => `<div class="row sp ir-c"><span><b>${esc(mesRotA(m.mes))}</b><small>${m.codigo ? `código ${esc(m.codigo)} · vence no último dia útil do mês seguinte` : 'sem código: venda sem regra de apuração confirmada (Bitcoin, Tesouro ou ativo sem cadastro) — confira antes de pagar'}</small></span><b>${m.status === 'pendente' || m.ir == null ? '<span class="ptag ar">pendente</span>' : brl(m.ir)}</b></div>`).join('')}
    <p class="sm mut">Calculado das vendas registradas (movimentos). Não compensa prejuízo de meses anteriores nem o IR retido na fonte: confira antes de pagar. Incorporação (LVBI11 → HGLG11) não é venda.</p></div>`;
}

// ── Agenda de dividendos (seus ativos, livro de proventos) ──
let agTab = { cl: 'todos', por: 'pagamento', q: '', mes: null };
function pAgenda(box) {
  const LV = livroProv(); const L = LV ? LV.linhas.slice() : [];
  const t = agTab, clDe = p => (S.ativos.find(a => a.ticker === p) || {}).classe || '—';
  const dat = l => (t.por === 'dataCom' ? l.dataCom : l.pagamento) || '';
  const meses = [...new Set(L.map(l => dat(l).slice(0, 7)).filter(Boolean))].sort();
  if (!t.mes || !meses.includes(t.mes)) t.mes = meses.includes(today().slice(0, 7)) ? today().slice(0, 7) : meses[meses.length - 1] || today().slice(0, 7);
  const v = L.filter(l => dat(l).slice(0, 7) === t.mes && (t.cl === 'todos' || clDe(l.papel) === t.cl) && (!t.q || l.papel.includes(t.q.toUpperCase()))).sort((a, b) => dat(a).localeCompare(dat(b)));
  const i = meses.indexOf(t.mes), soma = v.reduce((s, l) => s + (l.liquido || 0), 0);
  box.innerHTML = `<div class="cpills">${LANC_CL.filter(([c]) => c === 'todos' || L.some(l => clDe(l.papel) === c)).map(([c, n]) => `<button data-ac="${c}" class="${c === t.cl ? 'on' : ''}">${n}</button>`).join('')}</div>
    <div class="card"><div class="seg3 s2">${[['dataCom', 'Data com'], ['pagamento', 'Data pagamento']].map(([k, n]) => `<button data-ap="${k}" class="${k === t.por ? 'on' : ''}">${n}</button>`).join('')}</div>
      <input class="add-in" id="agQ" placeholder="Buscar ativo" value="${esc(t.q)}" style="margin:10px 0">
      <div class="ag-m"><button class="btn ghost sm" data-am="-1" ${i <= 0 ? 'disabled' : ''}>‹</button><b>${esc(mesRotA(t.mes))}</b><button class="btn ghost sm" data-am="1" ${i >= meses.length - 1 ? 'disabled' : ''}>›</button></div>
      ${v.length ? v.map(l => `<div class="ag-r">${logoHTML(l.papel, 'sm')}<div class="ag-n"><b>${esc(l.papel)}</b><small>${esc(nomeTipo ? nomeTipo(l.tipo) : l.tipo)} · data com ${l.dataCom ? dBR(l.dataCom) : 'sem dado'} · paga ${l.pagamento ? dBR(l.pagamento) : 'a definir'}</small></div><div class="ag-v"><b>${brl(l.liquido || 0)}</b><small>${l.status === 'recebido' ? '<span class="ptag pg">Pago</span>' : '<span class="ptag ar">A receber</span>'}</small></div></div>`).join('') + `<div class="row sp ag-t"><span>Total do mês</span><b>${brl(soma)}</b></div>` : '<p class="sm mut">Nenhum provento seu neste mês.</p>'}
      <p class="sm mut">Só os seus ativos: valor por cota do anúncio oficial × quantidade na data com (livro de proventos). Agenda do mercado inteiro: sem fonte no app.</p></div>`;
  $$('[data-ac]', box).forEach(b => b.onclick = () => { t.cl = b.dataset.ac; pAgenda(box); });
  $$('[data-ap]', box).forEach(b => b.onclick = () => { t.por = b.dataset.ap; t.mes = null; pAgenda(box); });
  $$('[data-am]', box).forEach(b => b.onclick = () => { const j = i + +b.dataset.am; if (meses[j]) { t.mes = meses[j]; pAgenda(box); } });
  const q = $('#agQ', box); q.oninput = () => { t.q = q.value; clearTimeout(pAgenda.tq); pAgenda.tq = setTimeout(() => { pAgenda(box); const n = $('#agQ', box); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); };
}

// ── Notificações de proventos ──
const mesRotA = m => (MES3[+String(m).slice(5, 7) - 1] || '') + '/' + String(m).slice(0, 4);
const diaUtilAntes = d => { const x = new Date(d + 'T12:00:00'); do x.setDate(x.getDate() - 1); while (x.getDay() === 0 || x.getDay() === 6); return x.toISOString().slice(0, 10); };
const notifLidas = () => new Set(lerLS('hpp_notif_lidas', []));
function notifItens() {
  const LV = livroProv(); if (!LV) return [];
  const hj = today(), d30 = addMonths(hj, -1), d7 = (() => { const x = new Date(hj + 'T12:00:00'); x.setDate(x.getDate() + 7); return x.toISOString().slice(0, 10); })(), out = [];
  for (const l of LV.linhas) {
    if (l.status === 'recebido' && l.pagamento && l.pagamento >= d30 && l.pagamento <= hj) out.push({ k: 'rec|' + (l.chave || [l.papel, l.pagamento, l.tipo, l.liquido].join('|')), ic: 'ok', t: `Provento recebido: ${l.papel}`, d: `${nomeTipo ? nomeTipo(l.tipo) : l.tipo} de ${brl(l.liquido || 0)} pago em ${dBR(l.pagamento)}.`, quando: l.pagamento, papel: l.papel });
    else if (l.status === 'a_receber') out.push({ k: 'arc|' + (l.chave || [l.papel, l.pagamento || l.dataCom, l.tipo, l.valorPorCota || l.liquido].join('|')), ic: 'info', t: `Provento chegando: ${l.papel}`, d: `${nomeTipo ? nomeTipo(l.tipo) : l.tipo} de ${brl(l.liquido || 0)}${l.pagamento ? ' em ' + dBR(l.pagamento) : ' (data de pagamento a definir)'}.`, quando: l.dataCom || hj, papel: l.papel });
  }
  // últimos dias de data com (anúncios oficiais de ativos que você tem, data com de hoje a 7 dias)
  try { for (const ev of (typeof eventosPE === 'function' && PEst === 'ok' ? eventosPE() : [])) {
    if (['cancelado', 'substituido', 'pago', 'nao_localizado'].includes(ev.situacao)) continue;
    const dc = ev.dataCom || (ev.dataEx ? diaUtilAntes(ev.dataEx) : null); if (!dc || dc < hj || dc > d7 || !S.ativos.some(a => a.ticker === ev.ticker && a.qtd > 0)) continue;
    out.push({ k: 'dc|' + (ev.chave || [ev.ticker, dc, ev.tipo, ev.valor].join('|')) + '|r' + (ev.revisao || ev.rev || 0), ic: 'warn', t: `Último dia de data com: ${ev.ticker}`, d: `Quem tiver ${ev.ticker} até ${dBR(dc)} recebe o provento anunciado${ev.valor ? ' (' + brl(+ev.valor) + ' por cota/ação)' : ''}.`, quando: dc, papel: ev.ticker });
  } } catch (e) { /* sem anúncios */ }
  return out.sort((a, b) => String(b.quando).localeCompare(String(a.quando)));
}
function pNotif(box) {
  const L = notifItens(), lidas = notifLidas();
  const ha = d => { const n = Math.round((Date.parse(today()) - Date.parse(d)) / 864e5); return n > 0 ? 'há ' + n + ' dia' + (n > 1 ? 's' : '') : n === 0 ? 'hoje' : 'em ' + (-n) + ' dia' + (n < -1 ? 's' : ''); };
  box.innerHTML = `<div class="row sp" style="margin:0 4px 10px"><span class="sm mut">${L.filter(x => !lidas.has(x.k)).length} não lida(s)</span><button class="btn ghost sm" id="nAll">Marcar todas como lidas</button></div>
    ${L.length ? L.map(x => `<div class="card nt ${lidas.has(x.k) ? '' : 'nl'}" data-nk="${esc(x.k)}">${logoHTML(x.papel, 'sm')}<div><b>${esc(x.t)}</b><p class="sm">${esc(x.d)}</p><small class="mut">${x.k.startsWith('arc|') ? (x.quando ? 'data com ' + dBR(x.quando) : '') : x.k.startsWith('dc|') ? 'data com ' + ha(x.quando) : ha(x.quando)}</small></div>${lidas.has(x.k) ? '' : '<i class="nt-d" aria-label="não lida"></i>'}</div>`).join('') : '<div class="card"><p class="sm mut">Nenhuma notificação de proventos agora.</p></div>'}
    <p class="sm mut" style="margin:4px">Notícias com foto e resumo: sem fonte de dados no app.</p>`;
  const marca = ks => { const s = notifLidas(); ks.forEach(k => s.add(k)); gravarLS('hpp_notif_lidas', [...s].slice(-400)); pNotif(box); };
  $('#nAll', box).onclick = () => marca(L.map(x => x.k));
  $$('[data-nk]', box).forEach(c => c.onclick = () => marca([c.dataset.nk]));
}

// ── Metas (objetivos do dono; não mexe nas metas de alocação) ──
const META_TIPOS = [['provMedia', 'Média mensal de proventos'], ['provTotal', 'Proventos no período'], ['patrimonio', 'Patrimônio total'], ['aportes', 'Total investido (custo)']];
function metasLista() {
  let M = lerLS('hpp_metas_obj', null);
  if (!M) { M = [{ id: 'm1', nome: 'Média mensal de proventos', tipo: 'provMedia', alvo: 500, inicio: '2026-01', fim: '2026-12' }]; gravarLS('hpp_metas_obj', M); }   // a que ele tinha no Investidor10
  return M;
}
function metaAtual(m) {
  const LV = livroProv(), rec = LV ? LV.linhas.filter(l => l.status === 'recebido' && l.pagamento && l.pagamento.slice(0, 7) >= m.inicio && l.pagamento.slice(0, 7) <= m.fim) : [];
  const soma = rec.reduce((s, l) => s + (l.liquido || 0), 0);
  if (m.tipo === 'provTotal') return soma;
  if (m.tipo === 'provMedia') { const fimEf = today().slice(0, 7) < m.fim ? today().slice(0, 7) : m.fim; const n = Math.max(1, (+fimEf.slice(0, 4) - +m.inicio.slice(0, 4)) * 12 + (+fimEf.slice(5, 7) - +m.inicio.slice(5, 7)) + 1); return soma / n; }
  if (m.tipo === 'patrimonio') return resumo().total || 0;
  return S.ativos.filter(a => a.classe !== 'caixa').reduce((s, a) => s + (custoAt(a) || 0), 0);
}
let metaV = 'and';
function pMetas(box) {
  const M = metasLista(), hj = today().slice(0, 7);
  const it = M.map(m => { const v = metaAtual(m), p = m.alvo > 0 ? Math.min(100, v / m.alvo * 100) : 0; return { m, v, p, feita: p >= 100 || m.fim < hj }; });
  const vis = it.filter(x => metaV === 'and' ? !x.feita : x.feita);
  box.innerHTML = `<button class="btn block dark" id="mAdd">${svgI('plus')} Adicionar meta</button>
    <div class="seg3 s2" style="margin:12px 0">${[['and', 'Em andamento'], ['ok', 'Concluídos']].map(([k, n]) => `<button data-mv="${k}" class="${k === metaV ? 'on' : ''}">${n} (${it.filter(x => k === 'and' ? !x.feita : x.feita).length})</button>`).join('')}</div>
    ${vis.length ? vis.map(x => `<div class="card mt-c" data-mid="${esc(x.m.id)}"><div class="row sp"><b>${esc(x.m.nome)}</b><span class="chip">${nf(x.p, 0)}%</span></div><div class="mt-bar"><i style="width:${x.p}%"></i></div>
      <div class="row sp sm"><span>Atual <b>${brl(x.v)}</b></span><span>Objetivo <b>${brl(x.m.alvo)}</b></span></div><small class="mut">${esc((META_TIPOS.find(t => t[0] === x.m.tipo) || [])[1] || '')} · ${mesRotA(x.m.inicio)} a ${mesRotA(x.m.fim)}${x.m.fim < hj && x.p < 100 ? ' · prazo encerrado' : ''}</small></div>`).join('') : `<div class="card"><p class="sm mut">${metaV === 'and' ? 'Nenhuma meta em andamento.' : 'Nenhuma meta concluída ainda.'}</p></div>`}
    <p class="sm mut" style="margin:4px">Proventos = recebidos no livro de proventos; patrimônio = posição de hoje. Metas de alocação por classe ficam em Posições → Configurar % ideal.</p>`;
  $('#mAdd', box).onclick = () => metaEditar(null, box);
  $$('[data-mv]', box).forEach(b => b.onclick = () => { metaV = b.dataset.mv; pMetas(box); });
  $$('[data-mid]', box).forEach(c => c.onclick = () => metaEditar(c.dataset.mid, box));
}
function metaEditar(id, box) {
  const M = metasLista(), m = M.find(x => x.id === id) || { id: 'm' + Date.now(), nome: '', tipo: 'provMedia', alvo: '', inicio: today().slice(0, 7), fim: today().slice(0, 4) + '-12' };
  const el = sheet(id ? 'Editar meta' : 'Nova meta', `<label>Nome<input id="mtN" value="${esc(m.nome)}" placeholder="ex.: Viver de dividendos"></label>
    <label>Tipo<select id="mtT">${META_TIPOS.map(([k, n]) => `<option value="${k}" ${k === m.tipo ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <label>Objetivo (R$)<input id="mtA" inputmode="decimal" value="${m.alvo !== '' ? nf(m.alvo, 2) : ''}"></label>
    <div class="g2"><label>Início<input type="month" id="mtI" value="${esc(m.inicio)}"></label><label>Conclusão<input type="month" id="mtF" value="${esc(m.fim)}"></label></div>
    ${id ? '<button class="btn ghost block" id="mtX" style="margin-top:10px;color:var(--bad)">Excluir meta</button>' : ''}`, el2 => {
    const nome = $('#mtN', el2).value.trim(), alvo = num($('#mtA', el2).value), ini = $('#mtI', el2).value, fim = $('#mtF', el2).value;
    if (!nome || !(alvo > 0) || !ini || !fim || fim < ini) { toast('Preencha nome, objetivo e um período válido'); return false; }
    Object.assign(m, { nome, tipo: $('#mtT', el2).value, alvo, inicio: ini, fim });
    const L = M.filter(x => x.id !== m.id); L.push(m); gravarLS('hpp_metas_obj', L); pMetas(box);
  });
  const x = $('#mtX', el); if (x) x.onclick = () => { if (!x.dataset.ok) { x.dataset.ok = 1; x.textContent = 'Toque de novo para excluir'; return; } gravarLS('hpp_metas_obj', M.filter(k => k.id !== m.id)); $('[data-x]', el).click(); pMetas(box); };
}

// ── Rankings da carteira (historico.json + cotação do dia) ──
let rkPer = '24h';
function pRank(box) {
  const per = [['24h', '24 horas'], ['30d', '30 dias'], ['6m', '6 meses'], ['12m', '12 meses']];
  const H = HIST, varDe = a => {
    if (rkPer === '24h') return a.prev > 0 && px(a) > 0 ? (px(a) / a.prev - 1) * 100 : null;
    const s = H && H.precos && (H.precos[a.ticker] || (a.ticker === 'BTC' ? H.precos.BTCBRL : null)); if (!s) return null;
    const dias = H.dias, fim = dias.length - 1, alvo = rkPer === '30d' ? new Date(Date.parse(dias[fim] + 'T12:00:00Z') - 30 * 864e5).toISOString().slice(0, 10) : addMonths(dias[fim], rkPer === '6m' ? -6 : -12);
    if (dias[0] > alvo) return null;
    let i = dias.findIndex(d => d >= alvo); let j = fim; while (j > 0 && !(s[j] > 0)) j--; while (i < j && !(s[i] > 0)) i++;
    if (i < 0 || i >= j || (Date.parse(dias[i]) - Date.parse(alvo)) / 864e5 > 7 || (Date.parse(dias[fim]) - Date.parse(dias[j])) / 864e5 > 7) return null;   // série não cobre o início do período: sem dado
    return s[i] > 0 && s[j] > 0 ? (s[j] / s[i] - 1) * 100 : null;
  };
  const L = S.ativos.filter(a => a.classe !== 'caixa' && a.qtd > 0).map(a => ({ a, v: varDe(a) })).filter(x => x.v != null).sort((x, y) => y.v - x.v);
  const lst = arr => arr.map(x => `<div class="ag-r">${logoHTML(x.a.ticker, 'sm')}<div class="ag-n"><b>${esc(x.a.ticker)}</b><small>${esc((S.classes.find(c => c.id === x.a.classe) || {}).nome || '')}</small></div><div class="ag-v"><b class="${varCls(x.v)}">${pcS(x.v)}</b></div></div>`).join('');
  box.innerHTML = `<div class="fil">${per.map(([k, n]) => `<button data-rk="${k}" class="${k === rkPer ? 'on' : ''}">${n}</button>`).join('')}</div>
    ${L.length ? `<div class="card"><h2>Maiores altas</h2>${lst(L.filter(x => x.v >= 0).slice(0, 8)) || '<p class="sm mut">Nenhuma alta.</p>'}</div><div class="card"><h2>Maiores baixas</h2>${lst(L.filter(x => x.v < 0).reverse().slice(0, 8)) || '<p class="sm mut">Nenhuma baixa.</p>'}</div>` : `<div class="card"><p class="sm mut">${rkPer === '24h' ? 'Sem cotação do dia anterior ainda (atualize as cotações).' : 'O histórico de preços começa em ' + (H && H.dias ? dBR(H.dias[0]) : '—') + ': período maior que o histórico = sem dado.'}</p></div>`}
    <p class="sm mut" style="margin:4px">Só os ativos da sua carteira. Mais negociadas e capitalização do mercado inteiro: sem fonte no app.</p>`;
  $$('[data-rk]', box).forEach(b => b.onclick = () => { rkPer = b.dataset.rk; pRank(box); });
}

// ── Calculadora de juros compostos (só matemática; nada da carteira é alterado) ──
function pCalc(box) {
  const c = lerLS('hpp_calc', { ini: resumo().total || 0, ap: 1000, taxa: 10, anos: 20 });
  box.innerHTML = `<div class="card"><h2>Juros compostos</h2><div class="g2"><label>Valor inicial (R$)<input class="add-in" id="cI" inputmode="decimal" value="${nf(c.ini, 2)}"></label><label>Aporte mensal (R$)<input class="add-in" id="cA" inputmode="decimal" value="${nf(c.ap, 2)}"></label></div>
    <div class="g2" style="margin-top:8px"><label>Rentabilidade ao ano (%)<input class="add-in" id="cT" inputmode="decimal" value="${nf(c.taxa, 2)}"></label><label>Prazo (anos)<input class="add-in" id="cN" inputmode="numeric" value="${c.anos}"></label></div>
    <div id="cOut" style="margin-top:12px"></div><p class="sm mut">Taxa nominal informada por você, sem inflação e sem imposto: é uma simulação, não uma projeção da carteira.</p></div>`;
  const calc = () => {
    const ini = num($('#cI', box).value) || 0, ap = num($('#cA', box).value) || 0, ta = num($('#cT', box).value) || 0, n = Math.max(0, Math.min(60, Math.round(num($('#cN', box).value) || 0)));
    if (!Number.isFinite(ta) || ta <= -100 || ta > 1000 || ini < 0 || ap < 0) { $('#cOut', box).innerHTML = '<p class="sm" style="color:var(--bad)">Confira os valores: a taxa precisa ser maior que −100% ao ano e os valores não podem ser negativos.</p>'; return; }
    gravarLS('hpp_calc', { ini, ap, taxa: ta, anos: n });
    const i = Math.pow(1 + ta / 100, 1 / 12) - 1, m = n * 12; let v = ini; for (let k = 0; k < m; k++) v = v * (1 + i) + ap;
    const inv = ini + ap * m;
    $('#cOut', box).innerHTML = `<div class="add-tot"><span>Valor ao fim</span><b>${brl(v)}</b></div><div class="dkp" style="margin-top:8px"><div><span>Total investido</span><b>${brl(inv)}</b></div><div><span>Juros ganhos</span><b>${brl(v - inv)}</b></div><div><span>Renda mensal a 0,5% a.m.</span><b>${brl(v * 0.005)}</b><small>referência, não promessa</small></div></div>`;
  };
  $$('input', box).forEach(x => x.oninput = calc); calc();
}

// ───────────────────────── ABA 2 ─────────────────────────
let lastPlan = null;
function r2() {
  const dig = {}; $$('#t3 input[id]').forEach(i => { if (i.type === 'checkbox' ? i.checked !== i.defaultChecked : i.value !== i.defaultValue) dig[i.id] = i.type === 'checkbox' ? i.checked : i.value; });   // digitado e ainda não calculado
  $('#t3').innerHTML = `<div class="card"><h2>Motor de Aporte (Simulador CIO)</h2>
    <label>Dinheiro novo que vou colocar (R$)<input id="aIn" inputmode="decimal" value="${nf(S.settings.aporte)}" style="font-size:24px;font-weight:700;letter-spacing:-.02em;min-height:56px"></label>
    <label style="margin-top:8px">Saldo livre na corretora hoje (R$)<input id="aCx" inputmode="decimal" value="${nf(caixaInformado() ? caixaInformado().valor : caixaServidor())}"></label>
    <p class="sm mut" style="margin:4px 0 8px">O app <b>soma os dois</b> sozinho. Não some o caixa no campo de cima: coloque lá só o dinheiro novo. Confira o saldo livre no app da BTG antes de calcular.</p>
    <div class="g2" style="margin:8px 0"><label>Nota mínima p/ comprar (0–10)<input id="aMin" inputmode="decimal" value="${fin(S.settings.minNota, 1)}"></label><label>Teto por setor (%)<input id="aCap" inputmode="decimal" value="${fin(S.settings.capSetor, 1)}"></label></div>
    <label class="sm" style="display:flex;gap:8px;align-items:center;margin:6px 0"><input type="checkbox" id="aStr" ${S.settings.estrito ? 'checked' : ''}> Modo estrito da política (só ativos abaixo do preço-teto)</label><button class="btn block" id="aGo">Calcular distribuição</button></div><div id="aOut"></div>`;
  for (const [id, v] of Object.entries(dig)) { const i = $('#' + id, $('#t3')); if (i) { if (i.type === 'checkbox') i.checked = v; else i.value = v; } }
  $('#aGo').onclick = calcular; calcular();
}
function calcular() {
  const A = num($('#aIn').value);
  if (A == null || A < 0) { $('#aOut').innerHTML = '<div class="alert warn"><div><b>Digite um valor de aporte válido.</b></div></div>'; return; }
  const cx = num($('#aCx').value);
  if (cx == null || cx < 0) { $('#aOut').innerHTML = '<div class="alert warn"><div><b>Digite o saldo livre na corretora (pode ser 0).</b></div></div>'; return; }
  if (Math.abs(cx - (caixaInformado() ? caixaInformado().valor : caixaServidor())) > 0.005) { S.settings.caixaReal = { valor: cx, em: today(), ts: new Date().toISOString(), base: caixaServidor(), rev: S.caixaRev || 0, ap: aparelhoId(), cid: 'cx-' + idAleatorio() }; envEnviar(); }
  S.settings.estrito = !!$('#aStr').checked; S.settings.aporte = A; S.settings.minNota = num($('#aMin').value) ?? 7; S.settings.capSetor = num($('#aCap').value) ?? 15; save();
  const P = lastPlan = plan(A, cx);
  const clRows = P.cl.map(x => `<tr><td>${esc(x.c.nome)}</td><td>${pc(x.pct)}</td><td style="color:var(--${stColor(x.st) === 'ok' ? 'ok' : stColor(x.st)})">${x.st === 'dentro' ? 'ok' : x.st}</td><td><b>${brl(x.apl)}</b></td><td>${pc(x.posPct)}</td></tr>`).join('');
  const comp = P.compras.length ? P.compras.map(c => {
    const a = c.a, sym = a.moeda === 'USD' ? 'US$' : 'R$', qtxt = a.nota1 ? brl(c.valor) : (c.frac ? nf(c.un, 4) : c.un) + ' un.';
    return `<div class="buy"><div><b>${esc(a.ticker)}</b> <span class="mut sm">${esc(c.classe)}${a.setor !== '—' ? ' · ' + esc(a.setor) : ''} · ${nivelTxt(c.nivel, a)}</span><div class="sm mut">${a.nota != null ? 'Nota ' + nf(a.nota, 1) + '/' + a.notaMax : ''}${pvEf(a) != null ? ' · P/VP ' + nf(pvEf(a)) : ''}${tetoEf(a) ? ' · teto ' + nf(tetoEf(a)) : ''}${escolas(a) ? '<br>' + escolas(a) : ''}${consTxt(a) ? '<br><i>' + esc(consTxt(a)) + '</i>' : ''}${c.motivo ? '<br><b>Por que entrou:</b> ' + esc(c.motivo) : ''}</div></div>
      <div style="text-align:right"><b>${qtxt}</b><div class="sm mut">${c.frac || a.nota1 ? '' : '@ ' + sym + ' ' + nf(px(a)) + ' = '}${a.nota1 ? '' : brl(c.valor)}</div></div></div>`;
  }).join('') : '<p class="mut">Nenhuma compra sugerida.</p>';
  const inter = (P.rank.etfs || []).map(x => `<div class="sm" style="padding:2px 0">${x.ok ? `<b>${esc(x.a.ticker)}</b> — ${nf(x.score, 0)}% do aporte Internacional` : `<span class="mut">${esc(x.a.ticker)} — ${esc(x.reasons.join('; '))}</span>`}</div>`).join('');
  const rk = ['acoes', 'fiis'].map(id => {
    const r = P.rank[id]; if (!r) return '';
    const nm = S.classes.find(c => c.id === id).nome;
    return `<h3>Ranking — ${nm}</h3>` + r.map((x, i) => `<div class="sm" style="padding:2px 0">${x.ok ? `<b>${i + 1}. ${esc(x.a.ticker)}</b> — ${nivelTxt(x.nivel, x.a)} · teto ${nf(x.tetoPct, 1)}% · Nota Final ${nf(x.score, 2)} (Cerrado ${nf(nNorm(x.a), 1)}${pvEf(x.a) != null ? ', P/VP ' + nf(pvEf(x.a)) : ''})${escolas(x.a) ? ' — ' + escolas(x.a) : ''}` : `<span class="mut">✕ ${esc(x.a.ticker)} — ${esc(x.reasons.join('; '))}</span>`}</div>`).join('');
  }).join('') + (inter ? '<h3>Internacional (divisão fixa)</h3>' + inter : '');
  $('#aOut').innerHTML = `
  <div class="card hero"><div class="kpi"><div><small>Patrimônio atual</small><b>${brl(P.T)}</b></div><div><small>Pós-aporte</small><b>${brl(P.Tn)}</b></div><div><small>Caixa liberado</small><b>${brl(P.caixa)}</b></div><div><small>Distribuído</small><b style="color:var(--ok)">${brl(P.gasto)}</b></div><div><small>Sobra no caixa</small><b style="color:${P.sobra > .5 ? 'var(--warn)' : 'inherit'}">${brl(Math.max(0, P.sobra))}</b></div><div><small>Compras sugeridas</small><b>${P.compras.length}</b></div></div></div>
  <div class="card"><h2>Distribuição por classe</h2><table><tr><th>Classe</th><th>Hoje</th><th>Banda</th><th>Aporte</th><th>Depois</th></tr>${clRows}</table></div>
  <div class="card"><h2>Compras sugeridas</h2>${opBox(P)}${comp}${P.notas.map(n => `<div class="alert warn" style="margin-top:8px"><div><span>${esc(n)}</span></div></div>`).join('')}${rk}</div>
  <div class="card"><div class="row"><button class="btn block" id="aCopy">${svgI('copy')} Copiar resumo para o Maestri</button><button class="btn ghost block" id="aApply">${svgI('check')} Registrei estas compras — atualizar carteira</button></div>
  <p class="sm mut"><b>Regra de ouro:</b> metas, teto por ativo (10%) e por setor (15%) usam o patrimônio <b>pós-aporte</b> (atual + aporte; o caixa/trânsito é liberado para investir). <b>Comitê humanizado:</b> bloqueio total (R$ 0,00) só quando &quot;o bicho pegou&quot; (Quarentena por risco real de quebra, fraude ou prejuízo crônico) ou Papel com P/VP &gt; 1,00. Todo o resto é elegível e recebe peso proporcional à qualidade × risco, com <b>teto de exposição calibrado</b> pelo consenso dos especialistas (ex.: 2% ou 4% em vez de 10%). Nível 1 = ações abaixo do preço-teto ou FIIs com P/VP ≤ 1,00; Nível 2 (Qualidade Plausível) = acima do teto, mas de qualidade. Os números vêm do motor (valuation.ps1); o app só distribui.</p></div>`;
  $('#aCopy').onclick = copiarRelatorio; $('#aApply').onclick = aplicarCompras;
}
function relatorio() {
  const P = lastPlan || plan(S.settings.aporte), R = resumo(), al = gerarAlertas().filter(a => a.n !== 'info' || a.id.startsWith('s-'));
  const L = [];
  L.push('📊 RELATÓRIO PARA O CIO (MAESTRI) — Holding Paulo Passos');
  L.push(`Data: ${new Date().toLocaleDateString('pt-BR')} | Perfil Arrojado | Horizonte +20 anos | Meta ~75% BR / ~25% Exterior | Teto ${S.settings.capSetor}% por setor`);
  L.push(`Patrimônio: ${brl(P.T)} | Aporte do mês: ${brl(P.A)} | Pós-aporte: ${brl(P.Tn)}`, '');
  L.push('1) CARTEIRA vs BANDAS');
  for (const x of R.classes) L.push(`- ${x.c.nome}: ${pc(x.pct)} (${brl(x.val)}) | banda ${x.c.min}–${x.c.max}% | meta ${x.c.meta}% → ${x.st === 'dentro' ? '🟢 dentro' : x.st === 'abaixo' ? '🟡 ABAIXO (priorizar)' : '🔴 ACIMA (segurar)'}`);
  L.push('', '2) SETORES (maiores)');
  Object.entries(R.setores).sort((a, b) => b[1] - a[1]).slice(0, 6).forEach(([s, v]) => L.push(`- ${s}: ${pc(v / R.total * 100)}${v / R.total * 100 > S.settings.capSetor ? ' ⚠ ACIMA DO TETO' : ''}`));
  L.push('', '3) DISTRIBUIÇÃO SUGERIDA PELO APP');
  P.cl.forEach(x => L.push(`- ${x.c.nome}: ${brl(x.apl)} (${pc(x.pct)} → ${pc(x.posPct)})`));
  L.push('', '4) COMPRAS SUGERIDAS');
  if (!P.compras.length) L.push('- nenhuma');
  P.compras.forEach(c => { const a = c.a; L.push(`- ${a.ticker} (${c.classe}${a.setor !== '—' ? '/' + a.setor : ''}) [${nivelTxt(c.nivel, a)}]: ${a.nota1 ? '' : (c.frac ? nf(c.un, 4) : c.un) + ' un. '}≈ ${brl(c.valor)}${a.nota != null ? ` | Nota ${nf(a.nota, 1)}/${a.notaMax}` : ''}${pvEf(a) != null ? ` | P/VP ${nf(pvEf(a))}` : ''}${tetoEf(a) ? ` | Teto ${nf(tetoEf(a))}` : ''}${escolas(a) ? ' | ' + escolas(a) : ''}${consTxt(a) ? ' | ' + consTxt(a) : ''}${c.motivo ? ' | Por que entrou: ' + c.motivo : ''}`); });
  L.push(`- Sobra não alocada: ${brl(P.sobra)}`);
  P.notas.forEach(n => L.push('  ⚠ ' + n));
  const comprados = new Set(P.compras.map(c => c.a.id)), motivoRank = {}; Object.values(P.rank).forEach(r => r.forEach(x => { motivoRank[x.a.id] = x.reasons; }));
  const fora = S.ativos.filter(a => ['acoes', 'fiis', 'etfs'].includes(a.classe) && !comprados.has(a.id));   // so quem realmente ficou SEM compra neste plano
  L.push('', '5) ATIVOS FORA DO RADAR (compra R$ 0,00)');
  if (!fora.length) L.push('- nenhum'); fora.forEach(a => L.push(`- ${a.ticker}: ${(motivoRank[a.id] && motivoRank[a.id].length) ? motivoRank[a.id].join('; ') : (a.status !== ST[0] ? a.status : 'classe sem verba ou teto calibrado de exposição atingido')}`));
  const sn = S.ativos.filter(a => (a.classe === 'acoes' || a.classe === 'fiis') && a.nota == null);
  if (sn.length) L.push('', '6) SEM NOTA DO CERRADO: ' + sn.map(a => a.ticker).join(', '));
  if (S.pareceres.length) { L.push('', '7) ÚLTIMOS PARECERES (Bull vs Bear)'); S.pareceres.slice(0, 3).forEach(p => L.push(`- ${p.ticker}: ${p.concl || ''}\n  Bull: ${(p.bull || '').slice(0, 220)}\n  Bear: ${(p.bear || '').slice(0, 220)}`)); }
  { const LV = livroProv(); if (LV) { const X = PC.resumir(LV, { hoje: PR ? PR.hojeBR() : today(), ativos: S.dados.posOficial, movimentos: S.dados.movimentos || [] }); L.push('', 'PROVENTOS (líquidos, anúncio oficial × quantidade na data-com): recebido 12m ' + brl(X.recebido12m) + ' | a receber ' + brl(X.aReceber) + ' | média ' + brl(X.mediaMensal) + '/mês (' + X.meses + 'm)' + (X.yoc != null ? ' | YoC 12m ' + pc(X.yoc) : '')); } }
  L.push('', 'PEDIDO AO MAESTRI: valide a distribuição, confirme os rankings do Cerrado, aponte riscos (setor/liquidez) e diga se algum ativo corre risco real de quebra/fraude (Quarentena) ou se o peso-alvo calibrado de algum ativo deve subir/descer.');
  return L.join('\n');
}
async function copiarRelatorio() {
  const t = relatorio();
  try { await navigator.clipboard.writeText(t); toast('Relatório copiado ✔'); }
  catch (e) { sheet('Copie o relatório', `<textarea style="min-height:50vh" readonly>${esc(t)}</textarea>`, () => true); const ta = $('#sheet textarea'); ta.focus(); ta.select(); }
}
function aplicarCompras() {
  const P = lastPlan; if (!P || !P.compras.length) return toast('Nada a aplicar');
  if (!confirm(`Somar as ${P.compras.length} compras sugeridas às quantidades da carteira?\n(Use só depois de executar as ordens.)`)) return;
  for (const c of P.compras) { const a = S.ativos.find(k => k.id === c.a.id); if (a) { a.qtd = +((a.qtd || 0) + c.un).toFixed(8); if (a.qtdBase !== undefined) a.qtdBase = +(a.qtdBase + c.un).toFixed(8); } }
  changed(); toast('Carteira atualizada com o aporte');
}

// ───────────────────────── ABA 3 ─────────────────────────
let fq = '', fc = '';
function r3() {
  const opts = S.ativos.map(a => `<option>${esc(a.ticker)}</option>`).join('');
  $('#t4').innerHTML = `<div class="card"><h2>Análise dos ativos</h2><p class="sm mut" style="margin:-6px 0 10px">Toque numa ação, num FII, num ETF ou no Bitcoin para abrir a página completa (gráficos, indicadores, composição, comunicados e a conversa do analista).</p><div class="g2"><input id="q" type="search" placeholder="Buscar ticker, setor, status…" value="${esc(fq)}"><select id="qc"><option value="">Todas as classes</option>${S.classes.map(c => `<option value="${c.id}" ${fc === c.id ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select></div></div>
    <div id="list"></div>
    <div class="card"><h2>Pareceres Bull vs. Bear</h2>
    <div class="g2"><label>Ativo<select id="pT"><option>Geral / Carteira</option>${opts}</select></label><label>Conclusão<input id="pC" placeholder="Comprar / Manter / Evitar…"></label></div>
    <label style="margin-top:8px">Bull — a favor (cole do Maestri)<textarea id="pB"></textarea></label><label style="margin-top:8px">Bear — contra (cole do Maestri)<textarea id="pR"></textarea></label>
    <button class="btn block" id="pS" style="margin-top:8px">Salvar parecer</button><div id="pL" style="margin-top:12px"></div></div>`;
  $('#q').oninput = e => { fq = e.target.value; lista(); }; $('#qc').onchange = e => { fc = e.target.value; lista(); };
  $('#pS').onclick = () => {
    const bull = $('#pB').value.trim(), bear = $('#pR').value.trim(); if (!bull && !bear) return toast('Cole o texto Bull e/ou Bear');
    S.pareceres.unshift({ id: Date.now(), ts: new Date().toISOString(), ticker: $('#pT').value, concl: $('#pC').value.trim(), bull, bear });
    save(); $('#pB').value = $('#pR').value = $('#pC').value = ''; pareceres(); toast('Parecer salvo');
  };
  lista(); pareceres();
}
// Badges e pesos vêm prontos do motor (a.badge, a.pesos): o frontend só LÊ — nenhuma conta aqui.
const BADGE_CLS = { 'APORTE FIXO': 'ok', 'SEM APORTE': 'info', 'COMPRAR': 'ok', 'AGUARDAR': 'warn', 'RADAR ANTICICLICO': 'info', 'TRAVADO P/VP > 1': 'bad' };
const badgeHTML = a => a.badge ? `<span class="chip ${BADGE_CLS[a.badge] || 'info'}">${esc(a.badge)}</span>` : '';
const pesosHTML = a => {
  const p = a.pesos; if (!p) return '';
  const x = v => v == null ? '—' : nf(v, 1) + '%';
  return `<div class="sm" style="margin:2px 0 6px"><b>Peso na Classe:</b> ${x(p.classeAtual)} atual / ${x(p.classeAlvo)} alvo &nbsp;|&nbsp; <b>Peso na Carteira:</b> ${x(p.carteiraAtual)} atual / ${x(p.carteiraAlvo)} alvo</div>`;
};
const PIL = { competencia: 'Círculo de Competência', moat: 'Moat / Fosso Econômico', roe_roic: 'ROE > 15% e ROIC sem alavancagem', ownerEarnings: 'Owner Earnings / Caixa Livre', gestao: 'Alocação de Capital da Gestão', precoValor: 'Preço vs. Valor' };
function buffettHTML(v) {
  const b = v.buffett; if (!b || b.nota == null) return '';
  const pil = b.pilares ? Object.keys(PIL).filter(k => b.pilares[k] != null).map(k => `<div style="color:var(${b.pilares[k] >= 7 ? '--ok' : b.pilares[k] >= 5 ? '--warn' : '--bad'})">${b.pilares[k] >= 7 ? '✔' : b.pilares[k] >= 5 ? '◐' : '✕'} ${PIL[k]}: <b>${nf(b.pilares[k], 1)}</b>/10</div>`).join('') : '';
  return `<div class="sm" style="margin-top:6px"><b>Checklist de Warren Buffett — Nota ${nf(b.nota, 1)}/10 · Moat ${esc(b.moat || '—')}</b>${b.subsetor ? ` · ${esc(b.subsetor)}` : ''}<div style="columns:1;margin-top:2px">${pil}</div>${b.porque ? `<div class="mut" style="margin-top:2px">${esc(b.porque)}</div>` : ''}</div>`;
}
const abertosCerr = new Set();
function lista() {
  const q = fq.toLowerCase(), cn = id => S.classes.find(c => c.id === id)?.nome || id;
  const items = S.ativos.filter(a => (!fc || a.classe === fc) && (!q || [a.ticker, a.setor, a.status, cn(a.classe)].join(' ').toLowerCase().includes(q)));
  const I = (a, f, lb, d = 2, ph = '') => `<label>${lb}<input inputmode="decimal" data-f="${f}" placeholder="${ph}" value="${fin(a[f], d)}"></label>`;
  const SEL = (a, f, lb, opts, cur) => `<label>${lb}<select data-f="${f}">${opts.map(o => `<option value="${o[0]}" ${o[0] === cur ? 'selected' : ''}>${o[1]}</option>`).join('')}</select></label>`;
  const stSel = a => SEL(a, 'status', 'Status de fundamento', ST.map(x => [x, x]), a.status);
  $('#list').innerHTML = items.map(a => {
    const t = tetoEf(a), over = t && a.preco > t, sym = a.moeda === 'USD' ? 'US$' : 'R$';
    let body = '', info = '';
    const canon = (isAcao(a) || isFII(a)) && a.val && !a.radar;
    if (canon) {
      // Topo + linha de resumo leem os MESMOS campos canônicos (F) do bloco "Valuation do Comitê". Sem inputs e sem cálculo local.
      const f = F(a), m = isAcao(a) ? magicRanks()[a.id] : null;
      const cell = (lb, v) => `<div style="background:var(--card2);border-radius:10px;padding:7px 9px;min-width:0"><small class="mut" style="display:block;font-size:10.5px;line-height:1.25">${lb}</small><b style="font-size:13.5px;font-weight:650">${v}</b></div>`;
      const grid = cs => `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0">${cs.join('')}</div>`;
      if (isAcao(a)) {
        body = (f.v2 ? grid([cell('Nota', f.nota), cell('Preço (base Comitê)', f.preco), cell('Preço-teto', f.tetoV2), cell('Confiança', f.conf)])
          + grid([cell('Valor justo', f.justoV2), cell('Retorno implícito', f.rImp), cell('Ke exigido', f.keV2), cell('P/VP', f.pvp)])
          : grid([cell('Nota', f.nota), cell('Preço (base Comitê)', f.preco), cell('Preço-teto', f.teto), cell('P/VP', f.pvp)])
          + grid([cell('DCF (justo)', f.dcf), cell('Máx. compra', f.max), cell('Graham', f.graham), cell('Bazin', f.bazin)]))
          + grid([cell('Moat (Fisher)', esc(a.fisher || '—')), cell('ROIC', a.roic != null ? nf(a.roic, 1) + '%' : '—'), cell('EV/EBIT', a.evebit != null ? nf(a.evebit, 1) : '—'), cell('Status', esc(a.status))]);
        info = `${f.v2 ? (f.resumoV2 ? esc(f.resumoV2) + '<br>' : '') + '<span class="mut">Método anterior: teto ' + f.tetoAnt + ' · DCF ' + f.dcf + '</span><br>' : ''}P/L ${f.pl} · P/VP ${f.pvp} · Bazin ${f.bazin} (${f.yb}) · Graham ${f.graham} (margem ${f.mgraham}) · DY 12m ${f.dy} · ROE 12m ${f.roe12} · ROE médio 5a ${f.roe5} · margem DCF ${f.margem}${m ? ' · Mágica ' + m.pos + '/' + m.n : ''}`;
      } else {
        body = (f.v2 ? grid([cell('Nota', f.nota), cell('Preço (base Comitê)', f.preco), cell('Preço de conforto', f.conforto), cell('P/VP real', f.pvp)])
          + grid([cell('VP/cota (oficial)', f.vp), cell(f.rImpLb, f.rImp), cell('Fator no aporte', f.fator), cell('Cobertura', f.cob)])
          : grid([cell('Nota', f.nota), cell('Preço (base Comitê)', f.preco), cell('Preço-teto', f.teto), cell('P/VP real', f.pvp)])
          + grid([cell('VP/cota (oficial)', f.vp), cell('Valor justo', f.dcf), cell('Máx. compra', f.max), cell('Cobertura', f.cob)]))
          + grid([cell('Recorrente/mês', f.rec), cell('Não recorr./mês', f.naoRec), cell('Pago/mês', f.pago), cell('Status', esc(a.status))]);
        info = `${highGrade(a) ? '<b style="color:var(--ok)">HIGH GRADE</b> · ' : ''}${tipoFII(a)} · P/VP real ${f.pvp} · P/FFO rec. ${f.pffo} · Yield rec. ${f.dyRec} · Yield pago ${f.dyPago} · Cobertura ${f.cob} · vacância ${f.vac} · margem DCF ${f.margem}`;
      }
      if (a.precoVivo > 0 && Math.abs(a.precoVivo - a.preco) > 0.004) info += `<br><span class="mut">Cotação ao vivo ${brl(a.precoVivo)} — todo o valuation acima usa o preço-base do Comitê (${brl(a.preco)}${S.dados && S.dados.dataBase ? ', ' + dBR(S.dados.dataBase) : ''}).</span>`;
    } else {
      body = a.radar ? `<div class="sm mut">Radar anticíclico — sem saldo. ${a.val && a.val.info ? esc(a.val.info) : ''}</div>` : `<div class="g2">${I(a, 'preco', 'Preço atual (' + sym + ')', 4)}${stSel(a)}</div>`;
    }
    const ver = verTxt(a) ? `<span class="chip ${verCls(verTxt(a))}">${esc(verTxt(a).split(/[ (—-]/)[0])}</span>` : a.badge ? badgeHTML(a) : '';
    if (temPagina(a)) { const v = a.val || {}, nt = v.notaFinal != null ? nf(v.notaFinal, 1) : null;
      return `<div class="acard an-linha ${stCls(a.status)}" data-id="${esc(a.id)}"><button class="an-row" data-pg>${logoHTML(a.ticker)}<span class="an-m"><b>${esc(a.ticker)}</b><small>${a.setor && a.setor !== '—' ? esc(a.setor) : esc(cn(a.classe))}${a.qtd ? ' · você tem' : ' · radar'}</small></span><span class="an-v">${ver}${nt ? `<small>nota ${nt}</small>` : ''}</span><span class="an-seta" aria-hidden="true">›</span></button></div>`; }
    return `<div class="acard ${stCls(a.status)} ${over ? 'over' : ''}" data-id="${esc(a.id)}"><details${abertosCerr.has(a.id) ? ' open' : ''}><summary class="ac-s">${logoHTML(a.ticker)}<div class="ac-m"><b>${esc(a.ticker)}</b><small>${a.setor !== '—' ? esc(a.setor) : esc(cn(a.classe))}${a.qtd ? ' · ' + brl(vAt(a)) : ' · radar'}</small></div><div class="ac-r"><b>${a.nota != null ? 'Nota ' + nf(a.nota, 1) : ''}</b>${ver}</div></summary>
    <div class="ac-b"><div style="margin:0 0 6px">${badgeHTML(a)}</div>${pesosHTML(a)}${body}${info ? `<div class="sm mut" style="margin:6px 0">${info}</div>` : ''}${over ? '<div class="sm" style="color:var(--warn);margin:2px 0 6px"><i class="dot warn"></i>Preço acima do teto: aguardar</div>' : ''}${valHTML(a)}</div></details></div>`;
  }).join('') || '<p class="mut">Nada encontrado.</p>';
  $$('#list [data-pg]').forEach(b => b.onclick = () => { const a = S.ativos.find(k => k.id === b.closest('.acard').dataset.id); if (a) abrirPaginaAcao(a); });
  $$('#list .acard > details').forEach(d => d.ontoggle = () => { const id = d.parentElement.dataset.id; if (d.open) abertosCerr.add(id); else abertosCerr.delete(id); });
  $$('#list [data-f]').forEach(inp => inp.onchange = () => {
    const a = S.ativos.find(k => k.id === inp.closest('.acard').dataset.id), f = inp.dataset.f;
    if (['status', 'perfil', 'tipoF'].includes(f)) a[f] = inp.value; else if (f === 'fisher') a.fisher = inp.value || null; else { const v = num(inp.value); if (f === 'notaMax') a.notaMax = v > 0 ? v : 10; else a[f] = v; }
    save(); lista(); refreshHeader(); pushAlertsToSW();
  });
}
// Painel do Comitê (dados de carteira_dados.json → a.val)
const verCls = v => /^COMPRAR/.test(v || '') ? 'ok' : /OBSERVA|QUARENT|VENDA|REVIS/i.test(v || '') ? 'warn' : 'info';
// veredito mostrado: o do motor novo (val.v2) quando existe; senao o antigo
const verTxt = a => { const m = V2(a), v = m && m.veredito ? m.veredito : (a.val && a.val.veredito) || ''; return String(v).replace(/^MANTER-OBS$/, 'MANTER — OBSERVAÇÃO').replace(/^EM REVISAO/, 'EM REVISÃO'); };
const pp = v => v == null ? '—' : nf(v * 100, 1) + '%';
const lis = (t, arr) => (arr = Array.isArray(arr) ? arr : arr ? [arr] : []).length ? `<div class="sm" style="margin-top:6px"><b>${t}</b><ul style="margin:2px 0 0 18px;padding:0">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
// Formatação ÚNICA dos números canônicos: topo, linha de resumo e bloco do Comitê usam esta função → não há como divergir.
function F(a) {
  const v = KV(a), p = KP(a);
  const n = (x, d = 2) => x == null ? '—' : nf(x, d), r = x => x == null ? '—' : brl(x), q = (x, d = 1) => x == null ? '—' : nf(x * 100, d) + '%', pt = (x, d = 1) => x == null ? '—' : nf(x, d) + '%';
  return {
    nota: a.nota == null ? '—' : nf(a.nota, 1) + '/' + (a.notaMax || 10), preco: r(a.preco), teto: r(a.teto), pvp: n(v.pvp), pl: n(v.pl, 1),
    dcf: r(v.dcf), max: r(v.precoMaxCompra), margem: pt(v.margem), bazin: r(v.bazin), yb: pt(p.yBazin, 0), graham: r(v.graham), mgraham: pt(v.margemGraham, 0),
    lpa: n(p.lpa), vpa: n(p.vpa), dpa: n(p.dpa), dy: pt(v.dy), roe12: q(p.roe12m), roe5: q(p.roe5a), ke: q(p.ke), g: q(p.g), gIni: q(p.gIni),
    terminal: v.pesoTerminal == null ? '—' : nf(v.pesoTerminal, 0) + '%',
    vp: r(p.vp), dyRec: pt(v.dyRec), dyPago: pt(v.dyPago), cob: v.cobertura == null ? '—' : nf(v.cobertura, 0) + '%', pffo: n(v.pffo, 1), vac: v.vacancia == null ? '—' : nf(v.vacancia, 1) + '%', liq: n(v.liquidezMi, 1),
    rec: n(p.recMensal, 3), naoRec: n(p.naoRecMensal, 3), pago: n(p.pagoMensal, 3),
    ...F2(a, r, q, pt)
  };
}
// Campos do motor novo (val.v2), so leitura. Acao: teto, justo, faixa, confianca 0-100. FII: preco de conforto, retorno real implicito, fator.
function F2(a, r, q, pt) {
  const m = V2(a), o = { v2: !!m };
  if (!m) return o;
  const conf = m.confianca == null ? '—' : (typeof m.confianca === 'number' ? nf(m.confianca, 0) + '/100' : String(m.confianca));
  o.conf = conf; o.resumoV2 = m.resumo || ''; o.verV2 = m.veredito || '';
  if (m.tipo === 'acao') {
    const fx = m.faixa || {};
    o.tetoV2 = m.emRevisao ? 'em revisão (dado)' : r(m.teto); o.justoV2 = m.emRevisao ? 'em revisão (dado)' : r(m.justo);
    o.faixa = fx.pessimista == null ? '—' : r(fx.pessimista) + ' · ' + r(fx.base) + ' · ' + r(fx.otimista);
    o.rImp = m.emRevisao ? '—' : q(m.retornoImplicito); o.keV2 = q(m.ke); o.margemV2 = m.margem == null ? '—' : nf(m.margem * 100, 0) + '%';
    o.tetoAnt = r(m.tetoAnterior != null ? m.tetoAnterior : a.teto); o.verAnt = m.vereditoAnterior || '';
  } else {
    const rr = m.retornoRealImplicito != null ? m.retornoRealImplicito : m.retornoSobrePreco;
    o.conforto = r(m.precoConforto); o.confFaixa = m.precoConfortoPess == null ? '—' : r(m.precoConfortoPess) + ' · ' + r(m.precoConfortoOtim);
    o.rImp = q(rr, 2); o.rImpLb = m.retornoRealImplicito != null ? 'Retorno real implícito' : 'Retorno sobre o preço';
    o.spread = m.spreadLiquidoPp == null ? (m.excessoPp == null ? '—' : nf(m.excessoPp, 1) + ' p.p.') : nf(m.spreadLiquidoPp, 2) + ' p.p.';
    o.fator = m.travaPvp ? 'travado (P/VP > 1)' : (m.fator == null ? '—' : nf(m.fator, 2) + (m.neutro ? ' (neutro)' : ''));
  }
  return o;
}
function v2HTML(a) {
  const m = V2(a); if (!m) return '';
  const f = F(a), L = [];
  if (m.tipo === 'acao') {
    L.push(`<div class="sm"><b>Preço-teto (motor novo):</b> ${f.tetoV2} · valor justo ${f.justoV2} · faixa (pessimista · base · otimista) ${f.faixa} · margem ${f.margemV2} · confiança ${f.conf}</div>`);
    L.push(`<div class="sm">Retorno que o preço de hoje promete ${f.rImp} · retorno exigido (Ke) ${f.keV2}${m.g != null ? ' · g (nominal) ' + nf(m.g * 100, 1) + '%' : ''}${m.roeSustentavel != null ? ' · ROE sustentável ' + nf(m.roeSustentavel * 100, 1) + '%' : ''}</div>`);
    if (m.emRevisao) L.push(`<div class="sm" style="color:var(--warn)">Em revisão: o dado ainda não foi confirmado; o motor dá metade do peso até o Comitê aprovar.</div>`);
    if (m.motivosConfianca && m.motivosConfianca.length) L.push(`<div class="sm mut">Por que essa confiança: ${esc(m.motivosConfianca.join('; '))}</div>`);
  } else {
    L.push(`<div class="sm"><b>Preço de conforto:</b> ${f.conforto} (faixa ${f.confFaixa}) · ${f.rImpLb} ${f.rImp} · sobra sobre o Tesouro IPCA+ líquido ${f.spread} · fator no aporte ${f.fator} · confiança ${f.conf}</div>`);
    if (m.travaPvp) L.push(`<div class="sm" style="color:var(--warn)">${esc(m.trava || 'P/VP acima de 1,00: não recebe aporte (regra do dono).')}</div>`);
    if (m.neutro && m.motivoNeutro) L.push(`<div class="sm mut">Neutro: ${esc(m.motivoNeutro)}</div>`);
    if (m.notaProForma) L.push(`<div class="sm mut">${esc(m.notaProForma)}</div>`);
  }
  if (m.resumo) L.push(`<div class="sm mut">${esc(m.resumo)}</div>`);
  return `<div style="margin:6px 0;padding:8px 10px;border-radius:10px;background:var(--card2)">${L.join('')}</div>`;
}
function valHTML(a) {
  const v = a.val; if (!v) return '';
  if (a.radar) return `<details style="margin-top:6px" open><summary class="sm">Radar anticíclico ${badgeHTML(a)}</summary><div class="sm" style="margin-top:6px">${v.tese ? `<b>Parecer:</b> ${esc(v.tese)}` : ''}${v.cri ? `<br><b>Composição/risco:</b> ${esc(v.cri)}` : ''}${v.fontes ? `<br><span class="mut">Fontes: ${esc(v.fontes)}</span>` : ''}${v.motivos && v.motivos.length ? `<br><span style="color:var(--warn)">${esc(v.motivos.join('; '))}</span>` : ''}</div></details>`;
  const ver = verTxt(a) ? `<span class="chip ${verCls(verTxt(a))}">${esc(verTxt(a))}</span>` : '';
  const crit = v.criterios ? `<div class="sm" style="margin-top:6px"><b>Diagrama do Cerrado — ${v.pontos}/${v.criterios.length}</b><div style="columns:2;column-gap:12px;margin-top:2px">${v.criterios.map(c => `<div style="color:var(${c.ok ? '--ok' : '--mut'})">${c.ok ? '✔' : '✕'} ${esc(c.c)}</div>`).join('')}</div></div>` : '';
  let nums = '';
  if (isAcao(a)) {
    const f = F(a);
    nums = `<div class="sm"><b>DCF conservador:</b> ${f.dcf} · Ke ${f.ke} · g 1–5a ${f.gIni} → perpetuidade ${f.g} · ROE 12m ${f.roe12} (= LPA ÷ VPA) · reinvestimento = g/ROE · valor terminal ${f.terminal} do total</div>
      <div class="sm"><b>Preço máx. de compra (DCF × (1 − margem exigida ${nf(v.margemExigida, 0)}%)):</b> ${f.max} · margem atual ${f.margem}</div>
      <div class="sm"><b>Nota Final ${nf(v.notaFinal, 2)}/10</b> = 0,30 Buffett + 0,25 Cerrado + 0,20 Valuation (${nf(v.scoreVal, 1)}) + 0,15 Bazin (${nf(v.scoreBazin, 1)}) + 0,10 Mágica (${nf(v.scoreMagica, 1)})</div>
      <div class="sm"><b>Bazin</b> (DPA ${f.dpa} ÷ ${f.yb}): ${f.bazin} · <b>Graham</b> √(22,5×${f.lpa}×${f.vpa}): ${f.graham} (margem ${f.mgraham}) · P/L ${f.pl} · P/VP ${f.pvp}</div>
      <div class="sm"><b>Qualidade:</b> ROE 12m ${f.roe12} · ROE médio 5a ${f.roe5} (critério do Cerrado: &gt; 15%) · DY 12m ${f.dy}</div>`;
  } else if (isFII(a)) {
    const f = F(a);
    nums = `<div class="sm"><b>Valor justo (Gordon s/ recorrente):</b> ${f.dcf} · Ke ${f.ke} · g ${f.g} · <b>máx. compra</b> ${f.max} (margem ${f.margem})</div>
      <div class="sm">Recorrente ${f.rec}/mês · não recorrente ${f.naoRec}/mês · pago ${f.pago}/mês · VP/cota ${f.vp}</div>
      <div class="sm">DY recorrente ${f.dyRec} · DY pago ${f.dyPago} · cobertura ${f.cob} · P/VP real ${f.pvp} · P/FFO ${f.pffo} · vacância ${f.vac} · liquidez R$ ${f.liq} mi/dia</div>
      ${v.cri ? `<div class="sm"><b>CRIs/alavancagem:</b> ${esc(v.cri)}</div>` : ''}`;
  } else {
    nums = `<div class="sm">${esc(v.info || '')}${v.investido != null ? ` · investido ${brl(v.investido)} → saldo ${brl(v.saldo)}` : ''}</div>`;
  }
  if (V2(a) && isFII(a)) nums = nums.replace(/<div class="sm"><b>Valor justo \(Gordon[\s\S]*?<\/div>/, '');   // Gordon bruto fora da tela (recomendação do 04 e do 06)
  if (V2(a)) nums = v2HTML(a) + `<details style="margin-top:4px"><summary class="sm mut">Método anterior (só consulta)</summary><div style="margin-top:4px">${nums}</div></details>`;
  return `<details style="margin-top:6px"><summary class="sm">Valuation do Comitê ${ver}</summary>
    <div style="margin-top:6px">${v.alertaDados ? `<div class="sm" style="color:var(--bad);margin-bottom:6px"><b>⚠ Dado defasado:</b> ${esc(v.alertaDados)}</div>` : ''}${v.naoConfirmado ? `<div class="sm mut" style="margin-bottom:6px">⚠ Dados não confirmados em RI/CVM (fonte: ${esc(v.fontes || 'secundária')}). Confirmar antes de comprar.</div>` : ''}${nums}${v.tese ? `<div class="sm" style="margin-top:6px"><b>Tese:</b> ${esc(v.tese)}</div>` : ''}${lis('Catalisadores', v.catalisadores)}${lis('Riscos', v.riscos)}${buffettHTML(v)}${crit}
    ${v.motivos && v.motivos.length ? `<div class="sm" style="margin-top:6px;color:var(--warn)">Por que não comprar agora: ${esc(v.motivos.join('; '))}</div>` : ''}${v.obs ? `<div class="sm" style="margin-top:4px;color:var(--warn)">${esc(v.obs)}</div>` : ''}</div></details>`;
}
function pareceres() {
  $('#pL').innerHTML = S.pareceres.map(p => `<div class="card" style="background:var(--card2)"><div class="row sp"><b>${esc(p.ticker)}</b><span class="sm mut">${new Date(p.ts).toLocaleDateString('pt-BR')} <button class="btn ghost sm" data-d="${p.id}" aria-label="Apagar parecer">${svgI('trash')}</button></span></div>
    ${p.concl ? `<span class="chip info">${esc(p.concl)}</span>` : ''}${p.bull ? `<div class="bull"><b>Bull</b> ${esc(p.bull)}</div>` : ''}${p.bear ? `<div class="bear"><b>Bear</b> ${esc(p.bear)}</div>` : ''}</div>`).join('') || '<p class="mut sm">Nenhum parecer salvo ainda.</p>';
  $$('#pL [data-d]').forEach(b => b.onclick = () => { if (confirm('Apagar parecer?')) { S.pareceres = S.pareceres.filter(p => p.id != b.dataset.d); save(); pareceres(); } });
}

// ───────────────────────── ABA 4 ─────────────────────────
// ───────────────────────── PROVENTOS ─────────────────────────
const tipoN = t => (PR ? PR.normalizarTipo(t) : String(t || '').toUpperCase()) || 'OUTRO';
const valPorUn = v => (PR ? PR.nfValor(v) : nf(v, 4));
function diaRet(total) {
  let v = 0, n = 0;   // n = ativos com fechamento anterior; sem nenhum = "sem dado" (nunca R$ 0,00 inventado)
  for (const a of S.ativos) if (a.prev > 0 && px(a) > 0 && a.qtd) { v += a.qtd * (px(a) - a.prev) * (a.moeda === 'USD' ? S.fx : 1); n++; }
  const base = total - v; return { v, p: base > 0 ? v / base * 100 : 0, ok: n > 0 };
}
// Agenda e conferência: fonte principal = proventos_eventos.json (robô, com semântica do pagamento); sem ele, Brapi como
// fonte secundária (data da Brapi pode ser prazo máximo). Sem total estimado, sem "Provisionado" inventado pela média.
function provCalc() {
  const t = PR ? PR.hojeBR() : today(), conf = [];
  const jaReg = (tk, tipo, data) => S.proventos.some(p => p.ticker === tk && p.data === data && tipoN(p.tipo) === tipoN(tipo));
  let agenda = [], fonte = 'brapi';
  if (PR && PEst === 'ok') {
    fonte = 'pe'; const held = heldSet(), ag = new Date();
    agenda = agendaEventos(eventosPE(), held, ag);
    for (const ev of conferirEventos(eventosPE(), held, ag)) if (!jaReg(ev.ticker, ev.tipo, ev.pagamento.data)) conf.push({ ev, ticker: ev.ticker, pag: ev.pagamento.data, v: ev.valor, tipo: ev.tipo });
  } else {
    for (const a of S.ativos.filter(k => k.qtd > 0 && Array.isArray(k.divs))) for (const d of a.divs) {
      if (!(d.v > 0)) continue;
      if (d.pag ? d.pag >= t : (d.com && d.com >= t)) agenda.push({ a, ticker: a.ticker, com: d.com, pag: d.pag || null, v: d.v, tipo: d.t });
      else if (d.pag && d.pag < t && d.pag >= diaMenos(t, 60) && !jaReg(a.ticker, d.t, d.pag)) conf.push({ ticker: a.ticker, pag: d.pag, v: d.v, tipo: d.t });
    }
    agenda.sort((x, y) => (x.pag || '9999').localeCompare(y.pag || '9999'));
  }
  conf.sort((x, y) => y.pag.localeCompare(x.pag));
  // recebidos = só lançamentos liquidados até hoje (registro manual/importado com data futura não conta)
  const mes = t.slice(0, 7), lim = diaMenos(t, 365);
  const rec = S.proventos.filter(p => p.data <= t).sort((x, y) => y.data.localeCompare(x.data));
  const recMes = rec.filter(p => p.data.slice(0, 7) === mes).reduce((s, p) => s + p.total, 0);
  const r12 = rec.filter(p => p.data > lim);
  const first = r12.length ? r12[r12.length - 1].data : t;
  const meses = clamp((+t.slice(0, 4) - +first.slice(0, 4)) * 12 + (+t.slice(5, 7) - +first.slice(5, 7)) + 1, 1, 12);
  const sum12 = r12.reduce((s, p) => s + p.total, 0), media = sum12 / meses;
  // YoC 12m = soma RECEBIDA em 12 meses ÷ custo atual (sem anualizar mês isolado)
  const comPM = S.ativos.filter(a => a.pm > 0 && a.qtd > 0), custo = comPM.reduce((s, a) => s + a.qtd * a.pm * (a.moeda === 'USD' ? S.fx : 1), 0);
  const tk = new Set(comPM.map(a => a.ticker));
  const rendPM = r12.filter(p => tk.has(p.ticker)).reduce((s, p) => s + p.total, 0);
  return { agenda, fonte, conf, rec, recMes, abertos: agenda.length, media, meses, yoc: custo > 0 && rendPM > 0 ? rendPM / custo * 100 : null };
}
// ── Central de notificações de proventos (aba 2) ──
const FL = { tk: '', tipo: '', per: '', pag: '', cat: '', lida: '', lim: 40 };
const OPT = (v, rot, sel) => `<option value="${esc(v)}"${v === sel ? ' selected' : ''}>${esc(rot)}</option>`;
const ROT_PAG = { confirmado: 'Pagamento confirmado', informado: 'Data informada pela B3', ate: 'Pagamento “até”', previsao: 'Previsão de mês', indefinido: 'Data não divulgada', pago: 'Pago', cancelado: 'Cancelado' };
const ROT_CAT = { novo: 'Novos (até 3 dias)', anuncio: 'Anúncio', atrasado: 'Identificado com atraso', atualizacao: 'Atualização', confirmacao: 'Confirmação de pagamento', cancelamento: 'Cancelamento', historico: 'Histórico', sem_data: 'Data do anúncio não confirmada' };
function centralHTML() {
  const h = n => `<div class="row sp"><h2>Central de proventos${n ? ` <span class="chip info">${n} não lida(s)</span>` : ''}</h2><button class="btn ghost sm" id="pcRe" aria-label="Atualizar">${svgI('refresh')}</button></div>`;
  if (!PR) return h(0) + '<p class="sm" style="color:var(--warn)">As regras de proventos (proventos_regras.js) não carregaram. Recarregue o app com internet.</p>';
  if (PEst === 'carregando') return h(0) + '<span class="skel w80"></span><span class="skel lg"></span><span class="skel lg"></span><span class="skel w60"></span><p class="sm mut" aria-live="polite">Carregando o monitoramento de proventos…</p>';
  if (PEst === 'ausente') return h(0) + '<p class="sm mut">Monitoramento ainda não publicado: o robô de proventos ainda não gerou <code>proventos_eventos.json</code>. Os avisos de anúncio chegam pelo ntfy do servidor; o restante do app funciona normalmente.</p>';
  if (PEst === 'erro') return h(0) + `<p class="sm" style="color:var(--warn)">Não foi possível ler <code>proventos_eventos.json</code> (${esc(PEerr)}). Sem conexão ou arquivo indisponível.</p>`;
  const agora = new Date(), L = lidasLS(), evs = eventosPE(), nl = evs.filter(ev => !lidaEv(ev, L)).length;
  const lista = filtrarEventos(evs, FL, L, agora), mig = lerLS(MIG_KEY, null);
  const tks = [...new Set(evs.map(e => e.ticker))].sort(), tipos = [...new Set(evs.map(e => PR.normalizarTipo(e.tipo) || 'OUTRO'))].sort();
  const filtros = `<div class="g3 pcf" id="pcF">
    <label>Ativo<select data-f="tk">${OPT('', 'Todos', FL.tk)}${tks.map(t => OPT(t, t, FL.tk)).join('')}</select></label>
    <label>Tipo<select data-f="tipo">${OPT('', 'Todos', FL.tipo)}${tipos.map(t => OPT(t, TIPO_NOME[t] || t, FL.tipo)).join('')}</select></label>
    <label>Período<select data-f="per">${[['', 'Tudo'], ['7', '7 dias'], ['30', '30 dias'], ['90', '90 dias'], ['365', '12 meses']].map(([v, r]) => OPT(v, r, FL.per)).join('')}</select></label>
    <label>Pagamento<select data-f="pag">${OPT('', 'Todos', FL.pag)}${Object.entries(ROT_PAG).map(([v, r]) => OPT(v, r, FL.pag)).join('')}</select></label>
    <label>Evento<select data-f="cat">${OPT('', 'Todos', FL.cat)}${Object.entries(ROT_CAT).map(([v, r]) => OPT(v, r, FL.cat)).join('')}</select></label>
    <label>Leitura<select data-f="lida">${[['', 'Todas'], ['nao', 'Não lidas'], ['sim', 'Lidas']].map(([v, r]) => OPT(v, r, FL.lida)).join('')}</select></label></div>`;
  const linha = ev => {
    const c = categoriaEv(ev, agora), lida = lidaEv(ev, L);
    let pg = ''; try { pg = PR.textoPagamento(ev, PR.hojeBR(agora))[0] || ''; } catch (e) {}
    return `<div class="pev${lida ? '' : ' nl'}" data-evk="${esc(ev.chave)}"><div class="row sp"><span><b>${esc(ev.ticker)}</b> <span class="mut sm">${esc(nomeTipo(ev.tipo))}</span></span><span class="chip ${c.cor || 'mut'}">${esc(c.rotulo)}</span></div>
      <div class="sm">R$ ${valPorUn(ev.valor)} por ${unidadeEv(ev)}${ev.valorBase === 'liquido' ? ' (líquido)' : ''} · ${esc(pg)}</div><div class="sm mut">${esc(PR.textoAnuncio(ev, agora))}</div></div>`;
  };
  return h(nl) + `${mig ? `<p class="sm mut">Sincronização concluída em ${fmtInst(mig.em)}: ${mig.historicos} registros históricos, ${mig.novos} novos anúncios.</p>` : ''}${filtros}
    <div class="row sp" style="margin:8px 0 2px"><span class="sm mut">${lista.length} de ${evs.length} registro(s) · ordem: data oficial do anúncio</span>${nl ? '<button class="btn ghost sm" id="pcAll">Marcar todas como lidas</button>' : ''}</div>
    ${lista.slice(0, FL.lim).map(linha).join('') || '<p class="mut sm">Nenhum registro com esses filtros.</p>'}
    ${lista.length > FL.lim ? `<button class="btn ghost block sm" id="pcMais" style="margin-top:8px">Mostrar mais (${lista.length - FL.lim})</button>` : ''}
    <p class="sm mut" style="margin-top:8px">Toque num registro para ver os detalhes. O aviso no celular é enviado pelo servidor (ntfy), uma vez por anúncio; o app só mostra aqui, sem repetir.</p>`;
}
function renderCentral() {
  const el = $('#pcCard'); if (!el) return;
  el.innerHTML = centralHTML();
  const re = $('#pcRe', el); if (re) re.onclick = () => carregarProventos(true);
  $$('#pcF select', el).forEach(s => s.onchange = () => { FL[s.dataset.f] = s.value; FL.lim = 40; renderCentral(); });
  $$('[data-evk]', el).forEach(d => d.onclick = () => abrirEvento(d.dataset.evk));
  const all = $('#pcAll', el); if (all) all.onclick = () => { marcarLidas(eventosPE()); renderCentral(); refreshHeader(); };
  const mais = $('#pcMais', el); if (mais) mais.onclick = () => { FL.lim += 40; renderCentral(); };
}
function abrirEvento(chave) {
  if (!PR) return;
  const ev = eventosPE().find(e => e.chave === chave); if (!ev) return;
  let av; try { av = avisoDe(ev); } catch (e) { av = { titulo: ev.ticker + ' — ' + nomeTipo(ev.tipo), corpo: 'Não foi possível montar o aviso: ' + (e.message || e) }; }
  const an = ev.anuncio || {}, link = [an.link, ev.link].find(u => /^https:\/\//i.test(u || ''));
  const avs = Array.isArray(ev.avisos) ? ev.avisos : [], ROT_AV = { enviado: 'enviado', incerto: 'incerto (sem confirmação do ntfy; não reenviado)', falhou: 'falhou' };
  const body = `<div class="pre">${esc(av.corpo)}</div>
    <p class="sm mut" style="margin-top:10px">Detectado pelo robô em ${fmtInst(ev.detectadoEm)} — complemento; a data que vale é a do anúncio oficial${an.fonte ? ` (${esc(an.fonte)}${an.protocolo ? ', protocolo ' + esc(an.protocolo) : ''})` : ''}.${ev.atualizadoEm ? (ev.atualizadoDaFonte === true ? ' Última atualização divulgada pela fonte: ' : ' Última atualização detectada pelo robô: ') + fmtInst(ev.atualizadoEm) + '.' : ''}</p>
    ${link ? `<a class="btn ghost sm" href="${esc(link)}" target="_blank" rel="noopener">Abrir documento da fonte</a>` : '<p class="sm mut">Fonte sem link público.</p>'}
    ${avs.length ? `<h3>Avisos do servidor (ntfy)</h3>${avs.map(x => `<div class="sm">${fmtInst(x.em)} · ${esc(x.tipo || '')} · ${esc(ROT_AV[x.status] || x.status || '—')}</div>`).join('')}` : ''}`;
  sheet(av.titulo, body, null);
  marcarLidas([ev]); renderCentral(); refreshHeader();
}
// ── Painel "Monitoramento de mercado" (saúde do robô de proventos) ──
const NOME_FONTE = { b3: 'B3', cvm_rad: 'CVM RAD', fundosnet: 'Fundos.NET', yahoo: 'Yahoo (reserva)' };
const COR_ST = { atualizado: 'ok', parcial: 'warn', atrasado: 'warn', fonte_indisponivel: 'warn', falha: 'bad', inativo: 'bad' };
function monitorHTML() {
  const vv = x => x == null || x === '' ? '—' : typeof x === 'number' ? nf(x, 0) : esc(String(x));
  const lin = (r, v) => `<div class="row sp sm" style="padding:3px 0;border-bottom:1px solid var(--line)"><span class="mut">${r}</span><b style="text-align:right">${v}</b></div>`;
  const tit = '<h2>Monitoramento de mercado</h2>';
  if (!PR) return tit + '<p class="sm mut">—</p>';
  if (PEst === 'carregando') return tit + '<span class="skel w60"></span><span class="skel"></span><span class="skel w80"></span><span class="skel"></span>';
  if (PEst === 'ausente') return tit + '<p class="sm"><span class="chip mut">Monitoramento ainda não publicado</span></p>';
  if (PEst === 'erro') return tit + `<p class="sm"><span class="chip bad">Falha de sincronização</span></p><p class="sm mut">O app não conseguiu ler o arquivo do robô (${esc(PEerr)}).</p>`;
  const sd = PE.saude && typeof PE.saude === 'object' ? PE.saude : null, agora = new Date(), st = statusMonitor(sd, agora);
  if (!sd) return tit + '<p class="sm"><span class="chip mut">—</span> O arquivo do robô não trouxe o bloco de saúde.</p>';
  const hoje = PR.hojeBR(agora), ontem = diaMenos(hoje, 1), dias = sd.dias && typeof sd.dias === 'object' ? sd.dias : {}, dH = dias[hoje] || {}, dO = dias[ontem] || {};
  const fontes = sd.fontes && typeof sd.fontes === 'object' ? Object.entries(sd.fontes) : [];
  const fH = fontes.map(([k, f]) => { f = f || {}; return lin(esc(NOME_FONTE[k] || k), `${f.ok === true ? '<span style="color:var(--ok)">ok</span>' : f.ok === false ? '<span style="color:var(--bad)">indisponível</span>' : '—'} · última consulta ok ${fmtInst(f.ultimaConsultaOk)}${f.ultimoErro ? `<br><span class="mut">${esc(String(f.ultimoErro).slice(0, 120))}</span>` : ''}`); }).join('');
  const falhas = Array.isArray(sd.falhas) ? sd.falhas : [], sinc = Array.isArray(PE.sincronizacoes) && PE.sincronizacoes.length ? PE.sincronizacoes[PE.sincronizacoes.length - 1] : null;
  return tit + `<p class="sm"><span class="chip ${COR_ST[st.cod] || 'mut'}">${esc(st.rotulo)}</span>${st.ajustado ? ' <span class="mut">(pela idade da última execução)</span>' : ''}</p>
    ${lin('Última verificação', fmtInst(sd.ultimaExecucao))}${lin('Última sincronização bem-sucedida', fmtInst(sd.ultimaExecucaoOk))}${lin('Próxima execução prevista', fmtInst(sd.proximaExecucaoPrevista))}
    ${lin('Ativos monitorados', vv(sd.ativosMonitorados))}${lin('Novos anúncios hoje / ontem', vv(dH.novos) + ' / ' + vv(dO.novos))}${lin('Atualizações hoje', vv(dH.atualizacoes))}
    ${lin('Históricos importados hoje', vv(dH.historicos))}${lin('Avisos enviados hoje (ntfy)', vv(dH.avisosEnviados))}${lin('Avisos incertos', vv(sd.avisosIncertos))}
    ${lin('Tempo médio de detecção', sd.tempoMedioDeteccaoMin != null && Number.isFinite(+sd.tempoMedioDeteccaoMin) ? nf(+sd.tempoMedioDeteccaoMin, 0) + ' min' : '—')}${lin('Falhas hoje', vv(dH.falhas))}
    <h3>Fontes</h3>${fH || '<p class="sm mut">—</p>'}
    ${falhas.length ? `<h3>Falhas recentes</h3>${falhas.slice(0, 8).map(f => `<div class="sm mut">• ${esc(String(f).slice(0, 160))}</div>`).join('')}` : ''}
    <p class="sm mut" style="margin-top:8px">Arquivo gerado em ${fmtInst(PE.geradoEm)}${sinc && sinc.resumo ? ' · ' + esc(sinc.resumo) : ''}. Horários de Brasília.</p>`;
}
// ───────── PROVENTOS (tela refeita em 25/12/2026, estilo painel de investidor) ─────────
// Livro único (proventos_carteira.js): R$ por ação/cota do anúncio oficial × quantidade que ele TINHA NA DATA-COM
// (premissas.json → movimentos, conferido com o extrato da B3) − IR do JCP. O app só lê e mostra; nada é estimado pela média.
const PC = (typeof window !== 'undefined' && window.ProvCarteira) || null;
const provFil = { cl: 'todos', per: '12m', hist: 12, mes: null };
function livroProv() {
  if (!PC || !S.dados || !S.dados.movimentos || !S.dados.movimentos.length) return null;
  return PC.montar({ eventos: PEst === 'ok' ? eventosPE() : [], movimentos: S.dados.movimentos, creditos: S.dados.proventosB3 || [], ativos: S.dados.posOficial || [], hoje: PR ? PR.hojeBR() : today(), aReceberB3: S.dados.proventosB3AReceber ? S.dados.proventosB3AReceber.linhas : undefined });
}
function chavesMinhas() { const LV = livroProv(); return LV ? new Set(LV.linhas.filter(l => l.chave).map(l => l.chave)) : null; }
const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const mesRot = m => MES3[+m.slice(5, 7) - 1] + (m.slice(5, 7) === '01' ? '/' + m.slice(2, 4) : '');
const pagRot = l => !l.pagamento ? 'data não divulgada' : (l.pagamentoTipo === 'ate' ? 'até ' : l.pagamentoTipo === 'previsao' ? 'previsão ' : '') + dBR(l.pagamento);
const unRot = l => l.classe === 'fiis' ? 'cota' : 'ação';
function provBarras(X, t) {
  const ms = []; const ini = addMonths(t.slice(0, 8) + '01', provFil.per === 'ano' ? -(+t.slice(5, 7) - 1) : provFil.per === 'tudo' ? -24 : -11).slice(0, 7);
  const futuros = Object.keys(X.porMes).filter(m => m > t.slice(0, 7) && X.porMes[m].aReceber > 0).sort();
  const ate = futuros.length ? futuros[Math.min(futuros.length - 1, 5)] : t.slice(0, 7);
  const lim6 = addMonths(t.slice(0, 8) + '01', 6).slice(0, 7);   // no gráfico, no máximo 6 meses à frente (o resto fica na lista "A receber")
  const ate2 = ate < addMonths(t.slice(0, 8) + '01', 2).slice(0, 7) ? addMonths(t.slice(0, 8) + '01', 2).slice(0, 7) : ate > lim6 ? lim6 : ate;
  for (let m = ini; m <= ate2; m = addMonths(m + '-01', 1).slice(0, 7)) ms.push(m);
  const primeiro = ms.findIndex(m => (X.porMes[m] || {}).recebido > 0 || (X.porMes[m] || {}).aReceber > 0);
  const vis = primeiro > 0 ? ms.slice(primeiro) : ms; // começa no 1º mês com provento (carteira nova não mostra meses vazios)
  const mx0 = Math.max(0.01, ...vis.map(m => { const x = X.porMes[m] || {}; return (x.recebido || 0) + (x.aReceber || 0); }));
  // eixo "redondo": 4 faixas iguais (como nos painéis de investidor)
  const passo = (() => { const bruto = mx0 / 4, p10 = Math.pow(10, Math.floor(Math.log10(bruto))); for (const k of [1, 2, 2.5, 5, 10]) if (k * p10 >= bruto) return k * p10; return 10 * p10; })();
  const mx = passo * 4, dec = passo < 1 ? 2 : 0;
  const sel = vis.includes(provFil.mes) ? provFil.mes : (vis.slice().reverse().find(m => m <= t.slice(0, 7) && (X.porMes[m] || {}).recebido > 0) || vis[vis.length - 1]);
  const tt = m => { const x = X.porMes[m] || { recebido: 0, aReceber: 0 }; return `<span>${MES3[+m.slice(5, 7) - 1]}/${m.slice(0, 4)}</span><span><b>${brl(x.recebido)}</b> recebido${x.aReceber ? ` · <b style="color:var(--gold)">${brl(x.aReceber)}</b> a receber` : ''}</span>`; };
  const lbl = (m, i) => vis.length <= 8 || i % 2 === (vis.length - 1) % 2 ? mesRot(m) : '';
  return `<div class="pg-tt" id="pgTT">${tt(sel)}</div>
    <div class="pg"><div class="pg-y">${[4, 3, 2, 1, 0].map(k => `<span>${k ? nf(passo * k, dec) : '0'}</span>`).join('')}</div>
    <div class="pg-sc" id="pgSc"><div class="pg-in">${vis.map(m => { const x = X.porMes[m] || { recebido: 0, aReceber: 0 };
      return `<button class="pg-b${m === sel ? ' sel' : ''}" data-pm="${m}" aria-label="${mesRot(m)}: recebido ${brl(x.recebido)}${x.aReceber ? ', a receber ' + brl(x.aReceber) : ''}">${x.aReceber ? `<i class="ar" style="height:${x.aReceber / mx * 100}%"></i>` : ''}${x.recebido ? `<i class="rc" style="height:${x.recebido / mx * 100}%"></i>` : ''}</button>`; }).join('')}</div>
      <div class="pg-x">${vis.map((m, i) => `<span class="${m === t.slice(0, 7) ? 'hoje' : ''}">${lbl(m, i)}</span>`).join('')}</div></div></div>
    <div class="pleg"><span><i class="rc"></i>Recebido</span><span><i class="ar"></i>A receber</span><span class="mut">valores líquidos em R$ · toque no mês</span></div>`;
}
function provBarrasBind(X) {
  const sc = $('#pgSc'); if (!sc) return;
  const sb = $('#pgSc .pg-b.sel');   // abre com o mês escolhido (padrão: o último com recebimento) à vista
  sc.scrollLeft = sb ? Math.max(0, sb.offsetLeft + sb.offsetWidth * 3 - sc.clientWidth) : sc.scrollWidth;
  $$('#pgSc .pg-b').forEach(b => b.onclick = () => {
    provFil.mes = b.dataset.pm; $$('#pgSc .pg-b').forEach(k => k.classList.toggle('sel', k === b));
    const x = X.porMes[b.dataset.pm] || { recebido: 0, aReceber: 0 }, m = b.dataset.pm;
    $('#pgTT').innerHTML = `<span>${MES3[+m.slice(5, 7) - 1]}/${m.slice(0, 4)}</span><span><b>${brl(x.recebido)}</b> recebido${x.aReceber ? ` · <b style="color:var(--gold)">${brl(x.aReceber)}</b> a receber` : ''}</span>`;
  });
}
function provLinha(l, aRec) {
  const qtd = l.qtd != null ? fin(l.qtd, l.qtd % 1 ? 2 : 0) + ' × R$ ' + valPorUn(l.porUnidade) : '';
  const ir = l.tipo === 'JCP' && l.aliquota ? ` · IR ${nf(l.aliquota * 100, 1)}%` : '';
  return `<div class="ativo"${l.chave ? ` data-evk="${esc(l.chave)}"` : ''}>${logoHTML(l.papel, 'sm')}<div class="at-l"><div class="at-t"><b>${esc(l.papel)}</b><span class="at-p">${esc(nomeTipo(l.tipo))}</span>${l.conferidoB3 ? '<span class="chip ok" title="Crédito conferido no extrato da B3">B3 ✓</span>' : l.origemCredito === 'dono' ? '<span class="chip" title="Crédito informado por você (fora da B3)">informado por você</span>' : ''}${l.parcelas > 1 ? `<span class="at-p">parcela ${l.parcela}/${l.parcelas}</span>` : ''}</div>
    <div class="at-s">${aRec ? 'Pagamento ' + pagRot(l) : 'Pago em ' + dBR(l.pagamento)}${l.dataCom ? ' · data-com ' + dBR(l.dataCom) : ''}</div><div class="at-s">${qtd}${ir}${aRec && l.aindaNaoNaB3 ? ' · <span class="chip warn" title="Aviso oficial da empresa conferido; o app da B3 ainda não lista este pagamento">ainda não aparece na B3</span>' : aRec && l.naB3 ? ' · <span class="chip ok" title="Igual à lista Proventos a receber do app da B3">na B3 ✓</span>' : ''}</div></div>
    <div class="at-r"><b${aRec ? ' style="color:var(--gold)"' : ''}>${brl(l.liquido)}</b><span class="sm mut">${l.tipo === 'JCP' ? 'líquido' : 'isento'}</span></div></div>`;
}
// ── Proventos: filtros por tipo e período, tabela "Meus proventos" (Pago / A receber) ordenável e histórico mensal/anual ──
const provTab = { tipo: 'todos', per: '12m', sort: { k: 'pag', d: -1 }, histV: 'mensal' };
const PER_TAB = [['12m', 'Últimos 12 meses'], ['mes', 'Mês atual'], ['30d', 'Últimos 30 dias'], ['prox', 'Próximo mês'], ['fut', 'Futuros (a receber)'], ['todos', 'Todos']];
function provPerOk(l, t) {
  const d = l.pagamento || '', m = d.slice(0, 7), p = provTab.per;
  if (p === 'todos') return true;
  if (p === 'fut') return l.status === 'a_receber';
  if (p === '12m') return d > addMonths(t, -12) && d <= t;
  if (p === 'mes') return m === t.slice(0, 7);
  if (p === '30d') return d > addMonths(t, -1) && d <= t;
  if (p === 'prox') return m === addMonths(t.slice(0, 8) + '01', 1).slice(0, 7);
  if (p.startsWith('mm:')) return m === p.slice(3);
  return true;
}
function provPerRot(p) { if (p.startsWith('mm:')) return MES3[+p.slice(8, 10) - 1] + '/' + p.slice(3, 7); return (PER_TAB.find(x => x[0] === p) || [, 'Todos'])[1]; }
function provTabelaHTML(LV, t) {
  const L = LV.linhas.filter(l => l.qtdConfirmada !== false && (l.status === 'recebido' || l.status === 'a_receber') && (provTab.tipo === 'todos' || l.tipo === provTab.tipo) && provPerOk(l, t));
  const so = provTab.sort, key = { at: l => l.papel, tipo: l => nomeTipo(l.tipo), com: l => l.dataCom || '', pag: l => l.pagamento || '', un: l => l.porUnidade || 0, qtd: l => l.qtd || 0, tot: l => l.liquido || 0, st: l => l.status };
  const txt = new Set(['at', 'tipo', 'com', 'pag', 'st']);
  L.sort((a, b) => { const x = key[so.k](a), y = key[so.k](b); return so.d * (txt.has(so.k) ? String(x).localeCompare(String(y)) : x - y); });
  const tot = L.reduce((s, l) => s + (l.liquido || 0), 0), pago = L.filter(l => l.status === 'recebido').reduce((s, l) => s + l.liquido, 0);
  const th = (k, n) => `<th data-ps="${k}" class="${so.k === k ? 'on' : ''}">${n}<i>${so.k === k ? (so.d > 0 ? '▲' : '▼') : '↕'}</i></th>`;
  return `<div class="row sp"><h2 style="margin:0">Meus proventos</h2><button class="btn ghost sm" id="ptFil">${svgI('edit')} Filtros</button></div>
    <p class="sm mut" style="margin:6px 0 8px">${esc(provPerRot(provTab.per))} · ${provTab.tipo === 'todos' ? 'todos os tipos' : esc(nomeTipo(provTab.tipo))} · ${L.length} pagamento(s) · <b>${brl(tot)}</b>${tot - pago > 0.004 ? ` (pago ${brl(pago)} · a receber <b style="color:var(--gold)">${brl(tot - pago)}</b>)` : ''}</p>
    <div class="card tbc" style="margin:0"><div class="tbw"><table class="tb"><thead><tr>${th('at', 'Ativo')}${th('tipo', 'Tipo')}${th('com', 'Data com')}${th('pag', 'Pagamento')}${th('un', 'Valor por cota')}${th('qtd', 'Qtd')}${th('tot', 'Total')}${th('st', 'Situação')}</tr></thead>
    <tbody>${L.map(l => `<tr${l.chave ? ` data-evk="${esc(l.chave)}"` : ''}><td class="fx">${logoHTML(l.papel, 'sm')}<b>${esc(l.papel)}</b></td><td>${esc(nomeTipo(l.tipo))}</td><td>${dBR(l.dataCom)}</td><td>${l.status === 'a_receber' ? esc(pagRot(l)) : dBR(l.pagamento)}</td><td>R$ ${valPorUn(l.porUnidade)}</td><td>${l.qtd != null ? fin(l.qtd, 2) : '—'}</td><td><b>${brl(l.liquido)}</b></td><td><span class="ptag ${l.status === 'recebido' ? 'pg' : 'ar'}">${l.status === 'recebido' ? 'Pago' : 'A receber'}</span></td></tr>`).join('') || '<tr><td class="fx mut">Nada neste filtro</td></tr>'}</tbody></table></div>
    <p class="sm mut tb-n">Toque no título para ordenar · valores líquidos (JCP sem IR)</p></div>`;
}
function provTabFiltros(LV, t, rerender) {
  const tipos = [...new Set(LV.linhas.map(l => l.tipo))];
  const meses = [...new Set(LV.linhas.filter(l => l.pagamento).map(l => l.pagamento.slice(0, 7)))].sort().reverse();
  const anos = [...new Set(meses.map(m => m.slice(0, 4)))];
  const opt = (v, n, cur) => `<button data-v="${v}" class="${v === cur ? 'on' : ''}">${n}</button>`;
  const s = sheet('Filtros de proventos', `<h3 style="margin-top:0">Tipo</h3><div class="fil wrap" data-g="tipo">${opt('todos', 'Todos', provTab.tipo)}${tipos.map(k => opt(k, esc(nomeTipo(k)), provTab.tipo)).join('')}</div>
    <h3>Período</h3><div class="fil wrap" data-g="per">${PER_TAB.map(([k, n]) => opt(k, n, provTab.per)).join('')}</div>
    <h3>Mês a mês</h3>${anos.map(a => `<div class="sm mut" style="margin:6px 0 2px">${a}</div><div class="fil wrap" data-g="per">${meses.filter(m => m.startsWith(a)).map(m => opt('mm:' + m, MES3[+m.slice(5, 7) - 1], provTab.per)).join('')}</div>`).join('')}`, () => { setTimeout(rerender, 0); });
  const tmp = { tipo: provTab.tipo, per: provTab.per };
  $$('[data-g] button', s).forEach(b => b.onclick = () => { const g = b.parentElement.dataset.g; tmp[g] = b.dataset.v; $$(`[data-g="${g}"] button`, s).forEach(k => k.classList.toggle('on', k.dataset.v === tmp[g])); provTab.tipo = tmp.tipo; provTab.per = tmp.per; });
}
function provHistAnualHTML(LV) {
  const R = LV.linhas.filter(l => l.qtdConfirmada !== false && l.status === 'recebido' && l.pagamento);
  const anos = {}; for (const l of R) { const a = l.pagamento.slice(0, 4), o = anos[a] || (anos[a] = { v: 0, n: 0, tipos: {} }); o.v += l.liquido; o.n++; o.tipos[l.tipo] = (o.tipos[l.tipo] || 0) + l.liquido; }
  const L = Object.entries(anos).sort((p, q) => q[0].localeCompare(p[0])), mx = Math.max(0.01, ...L.map(x => x[1].v));
  return L.map(([a, o]) => `<div class="ativo"><div class="at-l"><div class="at-t"><b>${a}</b><span class="at-p">${o.n} pagamento(s)</span></div><div class="ptrack"><i style="width:${o.v / mx * 100}%"></i></div><div class="at-s">${Object.entries(o.tipos).map(([k, v]) => esc(nomeTipo(k)) + ' ' + brl(v)).join(' · ')}</div></div><div class="at-r"><b>${brl(o.v)}</b></div></div>`).join('') || '<p class="mut sm">Nada recebido ainda.</p>';
}
// ── Mapa de dividendos (desenho Paleta 26/12/2026; contas em PC.mapa, o app só desenha) ──
let PH = null, PHst = 'nao', DYC = null, DYO = null;
const dyUI = { c: null };
async function carregarHistProv() {
  if (PHst !== 'nao') return; PHst = 'carregando';
  try { const r = await fetch('proventos_historico.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); PH = await r.json(); PHst = 'ok'; }
  catch (e) { PHst = 'erro'; }
  try { const [c, o] = await Promise.all(['proventos_dy_confirmacoes.json', 'oportunidade_ajustes.json'].map(u => fetch(u + '?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null))); DYC = c; DYO = o; } catch (e) { /* sem extras */ }
  if ($('#mpCard')) rProv();
}
const mpUI = { j: 'prox', m: 'marcas' };
const MES_L = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
function mpCalc(LV, t) {
  if (!PC || !PC.mapa) return null;
  try { return PC.mapa(LV, { historico: PHst === 'ok' ? PH : null, hoje: t, janela: mpUI.j, ano: +t.slice(0, 4), ativos: S.dados.posOficial || [], movimentos: S.dados.movimentos || [], precos: HIST || null, cotacoes: Object.fromEntries((S.ativos || []).filter(a => a.ticker && a.moeda !== 'USD' && a.precoVivo > 0).map(a => [a.ticker, a.precoVivo])) }); } catch (e) { return null; }
}
function dyCalc(LV, t) {
  if (!PC || !PC.dyCarteira || PHst !== 'ok') return null;
  const cob = {}; for (const [k, v] of Object.entries((DYO && DYO.fiis) || {})) if (v && Number.isFinite(+v.coberturaRecorrente)) cob[k] = +v.coberturaRecorrente;
  try { return PC.dyCarteira(LV, { historico: PH, hoje: t, ativos: S.dados.posOficial || [], movimentos: S.dados.movimentos || [], cotacoes: Object.fromEntries((S.ativos || []).filter(a => a.ticker && px(a) > 0).map(a => [a.ticker, px(a)])), fx: S.fx || null, confirmacoes: DYC, coberturaRecorrente: cob }); } catch (e) { console.error('dyCarteira', e); return null; }
}
function dyCardHTML(D) {
  if (!D) return `<div class="card"><h2>Dividend yield da carteira hoje</h2><p class="sm mut">${PHst === 'erro' ? 'sem dado: o histórico oficial de proventos não carregou.' : 'Carregando o histórico oficial de proventos…'}</p></div>`;
  const p2 = x => x == null || !Number.isFinite(+x) ? 'sem dado' : nf(+x, 2) + '%';
  const etf = (S.ativos || []).filter(a => a.classe === 'etfs' && a.qtd > 0), eV = etf.reduce((s2, a) => s2 + vAt(a), 0), eC = etf.reduce((s2, a) => s2 + custoAt(a), 0);
  const C0 = D.carteira, inteira = C0 && eV > 0 ? { valor: C0.valor + eV, custo: C0.custo + eC, proventos12m: C0.proventos12m, dy: C0.proventos12m / (C0.valor + eV) * 100, dyLiquido: C0.proventos12mLiquido / (C0.valor + eV) * 100, yocProjetado: C0.proventos12m / (C0.custo + eC) * 100, piso: true } : null;
  const L = [['acoes', 'Ações', D.classes.acoes], ['fiis', 'FIIs', D.classes.fiis], ['af', 'Ações + FIIs (o que paga dividendo)', D.grupos && D.grupos.acoes_fiis], ['cart', 'Com Tesouro e Bitcoin (pagam zero)', D.carteira], ['int', 'Carteira inteira, com os ETFs', inteira]].filter(x => x[2] && x[2].valor > 0);
  const linha = ([k, n, c]) => { const abre = k === 'acoes' || k === 'fiis'; return `<div${abre ? ` data-dyc="${k}" role="button" tabindex="0"` : ''} class="dy-l${abre ? ' dy-ab' : ''}${dyUI.c === k ? ' on' : ''}"><div class="row sp"><span><b>${n}</b>${abre ? ' <span class="mut">' + (dyUI.c === k ? '▾' : '▸') + '</span>' : ''}</span><span class="dy-v">${p2(c.dy)}${c.piso ? '<small class="mut"> no mínimo</small>' : ''}</span></div><div class="row sp sm mut"><span>${brl(c.proventos12m)} por ano</span><span>líquido ${p2(c.dyLiquido)}</span></div><div class="sm dy-y">Yield on Cost <b>${p2(c.yocProjetado)}</b> sobre ${brl(c.custo)}${c.yocRealizado != null ? ' · já recebido ' + p2(c.yocRealizado) + (c.yocRealizadoMeses ? ' (' + c.yocRealizadoMeses + ' meses)' : '') : ''}</div></div>`; };
  const det = c => { const C = D.classes[c]; if (!C || !C.ativosDetalhe) return ''; const mx = Math.max(0.01, ...C.ativosDetalhe.map(a => a.contribuicaoPp || 0));
    return `<div class="dy-det"><div class="row sp sm mut" style="margin:6px 0 2px"><span>Ativo · peso na classe</span><span>DY · soma</span></div>${C.ativosDetalhe.map(a => `<div class="ativo">${logoHTML(a.papel, 'sm')}<div class="at-l"><div class="at-t"><b>${esc(a.papel)}</b><span class="at-p">${nf(a.pesoNaClasse, 1)}%</span></div><div class="ptrack"><i style="width:${clamp((a.contribuicaoPp || 0) / mx * 100, 0, 100)}%"></i></div><div class="at-s">${a.semProvento || !(a.proventos12m > 0) ? 'sem provento com data-com nos últimos 12 meses' : brl(a.proventos12m) + '/ano · YoC ' + p2(a.yocProjetado)}</div></div><div class="at-r"><b>${p2(a.dy)}</b><span class="sm mut">+${nf(a.contribuicaoPp || 0, 2)} p.p.</span></div></div>`).join('')}
      ${c === 'fiis' && C.recorrente ? `<p class="sm mut">Só o rendimento recorrente (relatório gerencial oficial), nos ${C.recorrente.ativos.length} fundos com esse dado (${nf(C.recorrente.pesoNaClasse, 0)}% da classe): DY ${p2(C.recorrente.dyTotalDoConjunto)} → recorrente ${p2(C.recorrente.dyRecorrente)}.${C.recorrente.semDado && C.recorrente.semDado.length ? ' Sem dado: ' + C.recorrente.semDado.map(esc).join(', ') + '.' : ''}</p>` : ''}</div>`; };
  const sd = (D.semDado || []).map(x => esc(x.papel || x)).join(', ');
  return `<div class="card"><h2>Dividend yield da carteira hoje (12 meses)</h2>
    <p class="sm mut" style="margin:-4px 0 6px">Se cada ativo pagar o mesmo que pagou nos últimos 12 meses, na quantidade de hoje. Toque em Ações ou FIIs para ver cada ativo.</p>
    <div class="dy-ls">${L.map(x => linha(x) + (dyUI.c === x[0] ? det(x[0]) : '')).join('')}</div>
    <p class="sm mut">Projeção do que foi pago nos últimos 12 meses, não promessa. DY = proventos ÷ valor de hoje; Yield on Cost = os mesmos proventos ÷ o que você pagou; "já recebido" = o que caiu na conta, ainda parcial (carteira com poucos meses). Valores brutos (líq. = JCP sem os 17,5% de IR). Entra o provento cuja data-com caiu nos últimos 12 meses; extraordinário fica fora. Tesouro e Bitcoin não pagam provento: entram como zero, por isso a linha com eles é menor. Na carteira inteira os ETFs também entram como zero, porque ainda não temos o dado oficial do que cada um distribui (SPHQ e VOO pagam um pouco; dos ETFs da B3 ainda não temos o dado): o número real é um pouco maior.${sd ? ' Sem dado de provento: ' + sd + '.' : ''}</p></div>`;
}
function provMapaHTML(M) {
  if (!M || !M.linhas || !M.linhas.length) return `<h2>Mapa de dividendos</h2><div class="pa-sd" style="padding:14px;border:1px dashed var(--line2);border-radius:10px">Ainda não temos o histórico de proventos para montar o mapa.</div>`;
  const ms = M.janela.meses, v0 = x => x ? Math.round(x) : 0, vR = x => x >= 10 ? 'R$ ' + nf(x, 0) : 'R$ ' + nf(x, 2);
  const comHist = M.linhas.filter(l => !l.semHistorico).length, fracoOk = comHist >= M.linhas.length * 0.8;
  const tot = ym => { const m = M.meses[ym] || {}; const s = k => ['acoes', 'fiis', 'outros'].reduce((a, c) => a + ((m[c] || {})[k] || 0), 0); return { rec: s('rec'), anun: s('anun'), est: s('est') }; };
  const maxT = Math.max(0.01, ...ms.map(ym => { const m = M.meses[ym] || {}; return Math.max(...['acoes', 'fiis'].map(c => { const x = m[c] || {}; return (x.rec || 0) + (x.anun || 0) + (x.est || 0); })); }));
  const barra = ym => {
    const m = M.meses[ym] || {}, H = 44, sc = v => v / maxT * H;
    const col = (c, x, cl) => { const d = m[c] || {}; let y = 48, out = ''; const r = (v, k) => { const h = sc(v); if (h < 0.5) return; y -= h; out += `<rect class="${k} ${cl}" x="${x}" y="${y.toFixed(1)}" width="10" height="${h.toFixed(1)}" rx="1.5"/>`; };
      r(d.rec || 0, ''); r(d.anun || 0, 'anu'); if ((d.est || 0) > 0) { out += `<line class="mp-gl" x1="${x - 1}" x2="${x + 11}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}"/>`; r(d.est, 'est'); } return out; };
    return `<svg viewBox="0 0 28 48" width="28" height="48" aria-hidden="true">${col('acoes', 3, 'a')}${col('fiis', 15, 'f')}</svg>`;
  };
  const fraco = ym => fracoOk && (M.meses[ym] || {}).fraco;
  const cel = (l, ym) => {
    const c = l.celulas[ym]; if (!c) return '<td class="mp-n"><span aria-hidden="true">·</span></td>';
    const rec = c.rec || [], an = c.anun || [], ex = c.extra || [], es = c.est;
    const sm = a => a.reduce((s, x) => s + (x.valor || 0), 0);
    let k, g, val, dy = null;
    const sdy = a => a.every(x => x.dy != null) && a.length ? a.reduce((s, x) => s + x.dy, 0) : null;
    if (rec.length) { k = 'rec'; g = '●'; val = sm(rec); dy = sdy(rec); } else if (an.length) { k = 'anu'; g = '◐'; val = sm(an); dy = sdy(an); } else if (es) { k = 'est'; g = '○'; val = es.valor; dy = es.dyEst != null ? es.dyEst : null; } else if (ex.length) { k = 'rec'; g = '●'; val = sm(ex); dy = sdy(ex); } else return '<td class="mp-n"><span aria-hidden="true">·</span></td>';
    const nm = MES_L[+ym.slice(5) - 1], st = { rec: 'recebido', anu: 'já anunciado', est: 'costuma pagar' }[k];
    return `<td><button class="mp-c ${k}${ex.length ? ' ext' : ''}" data-ym="${ym}" data-papel="${esc(l.papel)}" aria-label="${esc(l.papel)}, ${nm}: ${st}${val != null ? ' ' + brl(val) : ''}"><i>${g}</i>${val != null ? `<em>${k === 'est' ? '≈' : ''}${val >= 10 ? nf(val, 0) : nf(val, 2)}</em>` : ''}${dy != null ? `<small class="mp-dy">${k === 'est' ? '≈' : ''}${nf(dy, dy < 1 ? 2 : 1)}%</small>` : ''}${k === 'est' && es ? `<sup>${es.anos}/${es.de}</sup>` : ''}${ex.length ? '<span class="mp-st">★</span>' : ''}${k === 'rec' && an.length ? '<span class="mp-seg">◐</span>' : ''}</button></td>`;
  };
  const grupos = [['acoes', 'Ações'], ['fiis', 'FIIs'], ['outros', 'Exterior e outros']];
  const linha = l => `<tr><th class="mp-fix mp-tk" scope="row"><span class="mp-lg">${logoHTML(l.papel, 'sm')}</span><span><b>${esc(l.papel)}</b>${l.dy12m != null ? `<small class="mp-shx">DY 12m ${nf(l.dy12m, 1)}%</small>` : l.semHistorico ? '<small class="mp-shx">sem histórico</small>' : ''}</span></th>${ms.map(ym => cel(l, ym)).join('')}</tr>`;
  const corpo = grupos.map(([c, n]) => { const ls = M.linhas.filter(l => (l.classe === c) || (c === 'outros' && !['acoes', 'fiis'].includes(l.classe))); return ls.length ? `<tr class="mp-g"><th class="mp-fix" colspan="13" scope="rowgroup">${n} <small>(${ls.length})</small></th></tr>${ls.map(linha).join('')}` : ''; }).join('');
  const linT = (k, rot) => `<tr class="mp-tot ${k}"><th class="mp-fix" scope="row">${rot}</th>${ms.map(ym => { const x = tot(ym)[k]; return `<td>${x > 0.004 ? (k === 'est' ? '≈ ' : '') + (x >= 10 ? nf(x, 0) : nf(x, 2)) : '—'}</td>`; }).join('')}</tr>`;
  const ano = +ms[0].slice(0, 4);
  return `<div class="mp-top"><h2>Mapa de dividendos</h2></div>
  <div class="mp-ctl"><div class="seg mp-seg2" role="group" aria-label="Janela"><button class="${mpUI.j === 'prox' ? 'on' : ''}" data-mpj="prox">Próximos 12 meses</button><button class="${mpUI.j === 'ano' ? 'on' : ''}" data-mpj="ano">Ano ${ano}</button></div>
    <div class="seg mp-seg2" role="group" aria-label="Mostrar"><button class="${mpUI.m === 'marcas' ? 'on' : ''}" data-mpm="marcas">Marcas</button><button class="${mpUI.m === 'valores' ? 'on' : ''}" data-mpm="valores">R$</button></div></div>
  <ul class="mp-leg" aria-label="Legenda"><li><i class="mp-m rec">●</i> Recebido</li><li><i class="mp-m anu">◐</i> Já anunciado</li><li><i class="mp-m est">○</i> Costuma pagar <small>(histórico, não é garantido)</small></li><li><i class="mp-m ext">★</i> Extraordinário</li></ul>
  <div class="mp-wrap" id="mpWrap" tabindex="0" aria-label="Grade de 12 meses por ativo; role para o lado"><table class="mp-t" data-modo="${mpUI.m}"><colgroup><col class="mp-c0"><col span="12"></colgroup><thead>
    <tr class="mp-bars"><th class="mp-fix" scope="col"><span class="mp-lb">Total do mês</span><svg width="0" height="0" style="position:absolute"><defs><pattern id="mp-h" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2" height="4" fill="currentColor" opacity=".5"/></pattern></defs></svg></th>${ms.map(ym => `<td class="mp-b${fraco(ym) ? ' fraco' : ''}"><button class="mp-bt" data-mpym="${ym}" aria-label="${MES_L[+ym.slice(5) - 1]} ${ym.slice(0, 4)}: ver totais">${barra(ym)}</button></td>`).join('')}</tr>
    <tr class="mp-mes"><th class="mp-fix" scope="col">Ativo</th>${ms.map(ym => `<th scope="col" class="mp-mh${fraco(ym) ? ' fraco' : ''}" data-ym="${ym}">${MES3[+ym.slice(5) - 1].toLowerCase()}<small>${ym.slice(2, 4)}</small>${fraco(ym) ? '<em>▼ fraco</em>' : ''}</th>`).join('')}</tr>
    ${linT('rec', 'Recebido')}${linT('anun', 'Anunciado')}${linT('est', 'Estimativa ≈')}<tr class="mp-tot dy"><th class="mp-fix" scope="row">DY do mês</th>${ms.map(ym => { const d = (M.meses[ym] || {}).dyMes || {}; return `<td>${d.recAnun > 0 ? nf(d.recAnun, 2) + '%' : d.est > 0 ? '<i>≈' + nf(d.est, 2) + '%</i>' : '—'}</td>`; }).join('')}</tr>
  </thead><tbody>${corpo}</tbody></table></div>
  ${M.extras && M.extras.length ? `<h3>Extraordinários <small>(fora da estimativa)</small></h3><div class="mp-ex">${M.extras.map(x => `<div class="ag-r sm">${esc(x.papel)} · ${esc(nomeTipo(x.tipo))} · data-com ${x.dataCom ? dBR(x.dataCom) : 'sem dado'} · ${x.pagamento ? dBR(x.pagamento) : 'a definir'} · <b>${brl(x.valor)}</b></div>`).join('')}</div>` : ''}
  ${comHist < M.linhas.length ? `<p class="sm mut" style="margin:8px 0 0">${M.linhas.length - comHist} de ${M.linhas.length} ativos ainda sem histórico de 5 anos confirmado: o mapa mostra só o recebido e o anunciado deles.${fracoOk ? '' : ' O destaque de mês fraco aparece quando o histórico estiver completo.'}</p>` : ''}
  <small class="fonte">Fonte: ${esc(M.fonte || 'anúncios oficiais e extrato B3')}. Estimativa = média dos anos em que o ativo pagou naquele mês × quantidade de hoje; nunca somada ao garantido. DY = provento bruto ÷ cotação na data-com (estimativa: cotação de hoje).</small>`;
}
function provMapaFolhaCel(M, papel, ym) {
  const l = M.linhas.find(x => x.papel === papel), c = l && l.celulas[ym]; if (!c) return;
  const nm = MES_L[+ym.slice(5) - 1], it = (x, chip) => `<div class="ag-r sm">${chip} <b>${esc(nomeTipo(x.tipo))}</b> · ${brl(x.valor)}${x.bruto != null && x.tipo === 'JCP' ? ` <span class="mut">(bruto ${brl(x.bruto)})</span>` : ''}<br>data-com ${x.dataCom ? dBR(x.dataCom) : 'sem dado'} · pagamento ${x.pagamento ? dBR(x.pagamento) : 'a definir'}${x.qtd != null ? ' · ' + fin(x.qtd, x.qtd % 1 ? 2 : 0) + (x.qtdPrevisao ? ' (quantidade de hoje)' : '') : ''}${x.b3 ? ' · <span class="chip ok">B3 ✓</span>' : ''}${x.dy != null && x.dyBase ? `<br>Dividend Yield <b>${nf(x.dy, 2)}%</b> <span class="mut">(bruto R$ ${valPorUn(x.porAcao)} ÷ cotação R$ ${nf(x.dyBase.preco, 2)} em ${dBR(x.dyBase.data)})</span>` : '<br><span class="mut">Dividend Yield: sem cotação na data-com</span>'}</div>`;
  let h = '';
  (c.rec || []).forEach(x => h += it(x, '<span class="chip ok">Recebido</span>'));
  (c.anun || []).forEach(x => h += it(x, '<span class="chip">Já anunciado</span>') + (x.status === 'anunciado' ? `<p class="sm" style="margin:2px 0 8px">Para receber, tenha as ações no fim do dia ${dBR(x.dataCom)}. Ainda não é garantido.</p>` : ''));
  (c.extra || []).forEach(x => h += it(x, '<span class="chip warn">★ Extraordinário</span>') + '<p class="sm mut" style="margin:2px 0 8px">Não entra na estimativa.</p>');
  if (c.est) { const e = c.est; h += `<div class="ag-r sm"><span class="chip">Costuma pagar</span> Pagou em ${nm} em <b>${e.anos} dos últimos ${e.de} anos</b> (${(e.lista || []).join(' · ')}).${e.porAno ? '<br>' + Object.entries(e.porAno).map(([a, v]) => a + ': R$ ' + valPorUn(v)).join(' · ') + ' por ação/cota' : ''}<br>≈ <b>${brl(e.valor)}</b> com a quantidade de hoje (${fin(e.qtd, e.qtd % 1 ? 2 : 0)}). <b>Estimativa: não é anunciado nem garantido.</b>${e.dyEst != null && e.dyEstBase ? `<br>Dividend Yield estimado ≈ ${nf(e.dyEst, 2)}% (sobre a cotação de R$ ${nf(e.dyEstBase.preco, 2)} em ${dBR(e.dyEstBase.data)})` : ''}<br><span class="mut">${esc(e.base || '')}</span></div>`; }
  if (l.dy12m != null && l.dy12mBase) h += `<p class="sm" style="margin-top:10px"><b>DY 12 meses: ${nf(l.dy12m, 2)}%</b> <span class="mut">(R$ ${valPorUn(l.dy12mBase.somaBrutaPorAcao)} por ação em 12 meses ÷ R$ ${nf(l.dy12mBase.preco, 2)})</span></p>`;
  if (l.yocDetalhe && l.yocDetalhe.yoc != null) h += `<p class="sm mut">Yield on cost: ${nf(l.yocDetalhe.yoc, 2)}% sobre o seu custo${l.yocDetalhe.parcial ? ' (parcial: desde ' + dBR(l.yocDetalhe.desde) + ')' : ''}.</p>`;
  sheet(papel + ' · ' + nm + '/' + ym.slice(0, 4), h || '<p class="sm mut">Sem pagamento neste mês.</p>');
}
function provMapaFolhaMes(M, ym) {
  const m = M.meses[ym] || {}, nm = MES_L[+ym.slice(5) - 1], f = x => x > 0.004 ? brl(x) : '—', g = c => m[c] || {};
  const lista = M.linhas.filter(l => { const c = l.celulas[ym]; return c && ((c.rec || []).length || (c.anun || []).length || c.est || (c.extra || []).length); }).map(l => esc(l.papel)).join(', ');
  sheet(nm + '/' + ym.slice(0, 4), `<table class="tbl sm" style="width:100%"><tr><th></th><th>Ações</th><th>FIIs</th><th>Outros</th></tr>${[['rec', 'Recebido'], ['anun', 'Anunciado'], ['est', 'Estimativa ≈']].map(([k, r]) => `<tr><th style="text-align:left">${r}</th><td>${f(g('acoes')[k])}</td><td>${f(g('fiis')[k])}</td><td>${f(g('outros')[k])}</td></tr>`).join('')}</table>
    ${m.dyMes && m.dyMes.recAnun > 0 ? `<p class="sm">Dividend Yield do mês: <b>${nf(m.dyMes.recAnun, 2)}%</b> da carteira de ações e FIIs${m.dyBase && m.dyBase.valorCarteira ? ' (' + brl(m.dyBase.valorCarteira) + ')' : ''}.</p>` : ''}<p class="sm mut">Recebido e anunciado são garantidos ou oficiais; a estimativa vem do histórico e não se soma a eles.</p>${m.frase && (M.linhas.filter(l => !l.semHistorico).length >= M.linhas.length * 0.8) ? `<p class="sm">${esc(m.frase)}</p>` : ''}${lista ? `<p class="sm">Entram: ${lista}</p>` : ''}`);
}
function provMapaBind(M) {
  const c = $('#mpCard'); if (!c || !M) return;
  $$('[data-mpj]', c).forEach(b => b.onclick = () => { mpUI.j = b.dataset.mpj; rProv(); });
  $$('[data-mpm]', c).forEach(b => b.onclick = () => { mpUI.m = b.dataset.mpm; const t = $('.mp-t', c); if (t) t.dataset.modo = mpUI.m; c.classList.toggle('mv', mpUI.m === 'valores'); $$('[data-mpm]', c).forEach(x => x.classList.toggle('on', x === b)); });
  const tb = $('.mp-t', c); if (tb) tb.onclick = e => { const b = e.target.closest('.mp-c'); if (b) return provMapaFolhaCel(M, b.dataset.papel, b.dataset.ym); const m = e.target.closest('[data-mpym]'); if (m) provMapaFolhaMes(M, m.dataset.mpym); };
  c.classList.toggle('mv', mpUI.m === 'valores');
  const w = $('#mpWrap'), hj = (PR ? PR.hojeBR() : today()).slice(0, 7), th = w && $(`.mp-mh[data-ym="${hj}"]`, w);
  if (w && th) w.scrollLeft = Math.max(0, th.offsetLeft - w.querySelector('.mp-c0').offsetWidth - (th.offsetWidth || 32));
}
function rProv() {
  const t = PR ? PR.hojeBR() : today(), LV = livroProv();
  if (!LV) {
    $('#t2').innerHTML = `<div class="card"><h2>Proventos</h2><p class="sm mut">${!PC ? 'O cálculo de proventos (proventos_carteira.js) não carregou. Recarregue o app com internet.' : 'Carregando a base oficial (histórico de posição da B3)…'}</p></div><div class="card" id="pcCard"></div><div class="card" id="pmCard">${monitorHTML()}</div>`;
    renderCentral(); return;
  }
  const temFii = LV.linhas.some(l => l.classe === 'fiis'), temAc = LV.linhas.some(l => l.classe === 'acoes');
  const X = PC.resumir(LV, { hoje: t, classe: provFil.cl, periodo: provFil.per, ativos: S.dados.posOficial, movimentos: S.dados.movimentos || [] });
  carregarHistProv(); const MP = mpCalc(LV, t), DY = dyCalc(LV, t);
  const desde = LV.inicio ? MES3[+LV.inicio.slice(5, 7) - 1] + '/' + LV.inicio.slice(0, 4) : '';
  const perRot = { '12m': 'nos últimos 12 meses', ano: 'em ' + t.slice(0, 4), tudo: desde ? 'desde ' + desde : 'no total' }[provFil.per];
  const chips = (k, ops) => `<div class="fil">${ops.map(([v, r]) => `<button data-pf="${k}:${v}" class="${provFil[k] === v ? 'on' : ''}">${r}</button>`).join('')}</div>`;
  const totPA = X.porAtivo.reduce((s, a) => s + a.recebido, 0) || 1;
  const porAtivo = X.porAtivo.map(a => `<div class="ativo">${logoHTML(a.papel, 'sm')}<div class="at-l"><div class="at-t"><b>${esc(a.papel)}</b><span class="at-p">${pc(a.recebido / totPA * 100)}</span>${a.yoc != null ? `<span class="at-p">YoC ${nf(a.yoc, 2)}%</span>` : ''}</div>
    <div class="ptrack"><i style="width:${clamp(a.recebido / totPA * 100, 0, 100)}%"></i></div><div class="at-s">${a.pagamentos} pagamento(s)${a.aReceber ? ' · a receber ' + brl(a.aReceber) : ''}</div></div>
    <div class="at-r"><b>${brl(a.recebido)}</b><span class="sm mut">${a.classe === 'fiis' ? 'FII' : 'ação'}</span></div></div>`).join('');
  const hist = X.recebidos.slice().sort((a, b) => b.pagamento.localeCompare(a.pagamento));
  let hh = '', ult = null;
  for (const l of hist.slice(0, provFil.hist)) { const m = l.pagamento.slice(0, 7); if (m !== ult) { ult = m; const v = hist.filter(k => k.pagamento.slice(0, 7) === m).reduce((s, k) => s + k.liquido, 0); hh += `<div class="grp"><span>${MES3[+m.slice(5, 7) - 1]}/${m.slice(0, 4)}</span><span>${brl(v)}</span></div>`; } hh += provLinha(l, false); }
  const fora = LV.naoConfirmados.length ? `<div class="alert warn"><div><b>Quantidade na data-com não confirmada: ${esc(LV.naoConfirmados.join(', '))}</b><span>O histórico de compras desses ativos não fecha com a posição atual; os proventos deles ficam fora dos totais até o Comitê conferir.</span></div></div>` : '';
  $('#t2').innerHTML = `${fora}
  <div class="card hero2">
    <div class="row sp"><span class="lbl">Proventos recebidos ${perRot}</span><button class="ibtn" id="pcRe2" aria-label="Atualizar">${svgI('refresh')}</button></div>
    <div class="big">${brl(X.recebidoPeriodo).replace(/,(\d+)$/, '<span class="cents">,$1</span>')}</div>
    <div class="kpis">
      <div><span>A receber</span><b style="color:var(--gold)">${brl(X.aReceber)}</b><small>${X.aReceberLista.length} pagamento(s)</small></div>
      <div><span>Média mensal</span><b>${brl(X.mediaMensal)}</b><small>${X.meses} ${X.meses > 1 ? 'meses' : 'mês'} com carteira</small></div>
      <div><span>Yield on Cost</span><b>${X.yoc != null ? nf(X.yoc, 2) + '%' : '—'}</b><small>${X.yocParcial ? 'parcial: ' + X.meses + (X.meses > 1 ? ' meses' : ' mês') + ' de carteira' : '12 meses'}</small></div>
    </div>
    <p class="upd">Valores líquidos (JCP já sem IR; outros apps costumam mostrar o bruto) · ${X.conferidosB3} pagamento(s) conferido(s) no extrato da B3</p>
  </div>
  ${dyCardHTML(DY)}
  <div class="card"><h2>Evolução mensal</h2>
    ${chips('per', [['12m', '12 meses'], ['ano', t.slice(0, 4)], ['tudo', 'Tudo']])}
    ${temFii && temAc ? chips('cl', [['todos', 'Todos'], ['acoes', 'Ações'], ['fiis', 'FIIs']]) : ''}
    ${provBarras(X, t)}</div>
  <div class="card"><div class="row sp"><h2 style="margin:0">A receber</h2><b style="color:var(--gold)">${brl(X.aReceber)}</b></div>
    ${(() => { const br = Math.round(X.aReceberLista.reduce((s, l) => s + (l.bruto != null ? l.bruto : l.liquido || 0), 0) * 100) / 100, ir = Math.round((br - X.aReceber) * 100) / 100; return ir > 0.005 ? `<div class="kv-row sm" style="display:flex;gap:12px;flex-wrap:wrap;margin:4px 0 8px"><span>Bruto <b>${brl(br)}</b></span><span>IR do JCP (17,5%) <b>− ${brl(ir)}</b></span><span>Cai na conta <b style="color:var(--gold)">${brl(X.aReceber)}</b></span></div>` : ''; })()}
    <div class="ativos">${X.aReceberLista.map(l => provLinha(l, true)).join('') || '<p class="mut sm">Nenhum provento a receber agora.</p>'}</div>
    <p class="sm mut">Só entram proventos com data-com em que você já tinha o ativo. "Até" = prazo máximo da empresa, não data certa.</p></div>
  ${(X.anunciadoLista || []).length ? `<div class="card"><div class="row sp"><h2 style="margin:0">Vem aí</h2><b class="mut">${brl(X.anunciado)}</b></div>
    <p class="sm" style="margin:4px 0 8px">Anunciados, mas <b>ainda não garantidos</b>: para receber, tenha as ações no fim do dia da data-com. Valor pela quantidade de hoje; fica fora do total a receber.</p>
    <div class="ativos">${X.anunciadoLista.map(l => provLinha(l, true).replace('<div class="at-s">Pagamento', `<div class="at-s"><b>Tenha as ações no fim do dia ${dBR(l.dataCom)}</b> · Pagamento`)).join('')}</div></div>` : ''}
  <div class="card"><h2>Por ativo</h2>${X.porAtivo.some(a => a.recebido > 0) ? '<div id="dnProv"></div>' : '<p class="mut sm">Nada recebido neste período.</p>'}</div>
  <section class="card mp" id="mpCard" aria-label="Mapa de dividendos">${provMapaHTML(MP)}</section>
  <div class="card" id="ptCard">${provTabelaHTML(LV, t)}</div>
  <div class="card"><div class="row sp"><h2 style="margin:0">Histórico</h2><span class="mut sm">${hist.length} pagamento(s)</span></div>
    <div class="seg3 s2" style="margin-top:10px"><button data-hv="mensal" class="${provTab.histV === 'mensal' ? 'on' : ''}">Mensal</button><button data-hv="anual" class="${provTab.histV === 'anual' ? 'on' : ''}">Anual</button></div>
    <div class="ativos">${provTab.histV === 'anual' ? provHistAnualHTML(LV) : (hh || '<p class="mut sm">Nada recebido neste período.</p>')}</div>
    ${provTab.histV === 'mensal' && hist.length > provFil.hist ? `<button class="btn ghost block sm" id="pHist" style="margin-top:8px">Ver mais (${hist.length - provFil.hist})</button>` : ''}</div>
  <details class="card more-card"><summary><h2 style="margin:0">Avisos e monitoramento</h2><span class="mut sm">anúncios, robô e fontes</span></summary>
    <div class="card" id="pcCard"></div><div class="card" id="pmCard">${monitorHTML()}</div>
    <p class="sm mut">Como o app calcula: valor por ação/cota do anúncio oficial (B3, CVM ou Fundos.NET) × quantidade que você tinha na data-com (histórico de compras conferido com o extrato da B3), menos o IR na fonte do JCP (17,5% desde 2026). Dividendos e rendimentos de FII são isentos.</p>
  </details>`;
  $$('[data-pf]').forEach(b => b.onclick = () => { const [k, v] = b.dataset.pf.split(':'); provFil[k] = v; provFil.hist = 12; rProv(); });
  $$('[data-dyc]').forEach(b => b.onclick = () => { dyUI.c = dyUI.c === b.dataset.dyc ? null : b.dataset.dyc; rProv(); });
  provBarrasBind(X);
  if ($('#dnProv')) dnMontar('dnProv', X.porAtivo.filter(a => a.recebido > 0).map((a, i) => ({ k: a.papel, nome: a.papel, val: a.recebido, cor: PAL_AT[i % PAL_AT.length], logo: a.papel })), { titulo: 'Recebido', sub: perRot });
  const ptBind = () => { const c = $('#ptCard'); if (!c) return; $$('th[data-ps]', c).forEach(h => h.onclick = () => { const k = h.dataset.ps, o = provTab.sort; provTab.sort = { k, d: o.k === k ? -o.d : (['at', 'tipo', 'st'].includes(k) ? 1 : -1) }; c.innerHTML = provTabelaHTML(LV, t); ptBind(); }); $('#ptFil', c).onclick = () => provTabFiltros(LV, t, () => { c.innerHTML = provTabelaHTML(LV, t); ptBind(); }); $$('tr[data-evk]', c).forEach(r => r.onclick = () => abrirEvento(r.dataset.evk)); };
  ptBind();
  provMapaBind(MP);
  $$('[data-hv]').forEach(b => b.onclick = () => { provTab.histV = b.dataset.hv; rProv(); });
  const ph = $('#pHist'); if (ph) ph.onclick = () => { provFil.hist += 24; rProv(); };
  $('#pcRe2').onclick = () => carregarProventos(true);
  renderCentral();
  $$('#t2 .ativo[data-evk]').forEach(d => d.onclick = () => abrirEvento(d.dataset.evk));
}

// ───────────────────────── RESULTADOS (resultados.json, robô de 30 em 30 min) ─────────────────────────
let RS = null, RSts = 0;
async function carregarResultados() {
  try {
    const r = await fetch('resultados.json?t=' + Date.now(), { cache: 'no-store' });
    if (r.ok) { const j = await r.json(); if (j && Array.isArray(j.itens)) RS = j; }
  } catch (e) { /* offline: mantém o que já tinha */ }
  RSts = Date.now(); if (tab === 4) r4();
}
const VER_CHIP = { POSITIVO: 'ok', NEUTRO: 'info', NEGATIVO: 'bad' };
const dISO = s => (s ? String(s).slice(0, 10).split('-').reverse().join('/') : '');
function resultadoHTML(it) {
  const an = it.analise, v = an ? String(an.veredito || '').toUpperCase() : '';
  const docs = (it.docs || []).map(d => `<a class="sm" href="${esc(d.link)}" target="_blank" rel="noopener">${esc(d.nome)}${d.entregaEm ? ' · ' + esc(dISO(d.entregaEm)) : ''}</a>`).join(' · ');
  const chip = an ? `<span class="chip ${VER_CHIP[v] || 'info'}">${esc(v || 'analisado')}</span>` : '<span class="chip mut">análise às 18h30</span>';
  const corpo = an
    ? (an.manchete ? `<p style="margin:6px 0"><b>${esc(an.manchete)}</b></p>` : '')
      + (an.acao ? `<p class="sm" style="margin:4px 0"><b>O que fazer:</b> ${esc(an.acao)}</p>` : '')
      + `<div class="sm" style="white-space:pre-wrap;margin-top:6px">${esc(String(an.texto || '').replace(/\*\*/g, ''))}</div>`
      + (an.cerrado ? `<p class="sm mut" style="margin:6px 0 0">Cerrado: ${esc(an.cerrado)}</p>` : '')
      + (an.advogado ? `<p class="sm" style="margin:6px 0 0"><b>Advogado do Diabo:</b> ${esc(an.advogado)}</p>` : '')
    : '<p class="sm mut" style="margin:6px 0">A análise completa (especialistas + Advogado do Diabo) sai no robô das 18h30 e chega no celular.</p>';
  const sinais = (it.sinais || []).length ? `<div class="sm" style="color:var(--warn);margin-top:6px">${it.sinais.map(x => '⚠ ' + esc(x)).join('<br>')}</div>` : '';
  const leit = (it.leitura || []).length ? `<details class="more" style="margin-top:6px"><summary>Primeira leitura (trechos do documento oficial)</summary>${lis('', it.leitura)}</details>` : '';
  return `<details class="more-card res-it" data-rid="${esc(it.id || '')}"${it.id && it.id === resAlvo ? ' open' : ''}><summary><span><b>${esc(it.ticker)}</b> <span class="sm mut">${esc(it.rotulo || '')} · ${it.classe === 'fiis' ? 'FII' : 'resultado'}</span></span>${chip}</summary>${corpo}${sinais}${leit}<div style="margin-top:6px">${docs}</div></details>`;
}
function resultadosCard() {
  const todos = RS ? RS.itens : [], itens = resTodos ? todos.slice() : todos.slice(0, 10);
  if (RS && resAlvo && !itens.some(i => i.id === resAlvo)) { const x = RS.itens.find(i => i.id === resAlvo); if (x) itens.unshift(x); }
  const vazio = RS ? `<p class="sm mut">Nenhum resultado novo desde que o robô começou${RS.criadoEm ? ' (' + esc(dISO(RS.criadoEm)) + ')' : ''}. O próximo aviso chega quando a CVM ou o Fundos.NET publicar.</p>` : '<p class="sm mut">O robô de resultados ainda não publicou nada.</p>';
  return `<div class="card"><h2>Resultados das empresas e FIIs</h2><p class="sm mut" style="margin:-6px 0 6px">Aviso no celular assim que a CVM ou o Fundos.NET publica (checagem a cada 30 min) e de novo quando a análise do especialista fica pronta. Toque no aviso do app para abrir o item aqui.</p><button class="btn ghost block" data-comunic style="margin-bottom:8px">Ver todos os comunicados das empresas e fundos ›</button>${itens.length ? itens.map(resultadoHTML).join('') : vazio}${todos.length > 10 ? `<button class="btn ghost block" data-restodos style="margin-top:8px">${resTodos ? 'Mostrar só os 10 mais recentes' : `Ver todos os resultados e análises (${todos.length}) ›`}</button>` : ''}</div>`;
}

// ───────────────────────── COMUNICADOS DE TODOS OS ATIVOS (pedido do dono, 26/12/2026) ─────────────────────────
// Lista oficial (comunicados/<T>.json: CVM IPE e Fundos.NET) de todas as ações e FIIs, da carteira e do radar.
// A análise do especialista aparece quando o robô de resultados já registrou o documento (mesmo protocolo).
const COM_GR = [['rel', 'Relevantes', d => !/informe (mensal|trimestral|anual)|^informes peri[oó]dicos$|demonstra[cç][oõ]es financeiras padronizadas|formul[aá]rio de refer[eê]ncia/i.test(d.categoria + ' ' + d.tipo) || /fato relevante/i.test(d.categoria + ' ' + d.tipo)],
  ['fato', 'Fatos relevantes', d => /fato relevante/i.test(d.categoria + ' ' + d.tipo)],
  ['com', 'Comunicados', d => /comunicado/i.test(d.categoria + ' ' + d.tipo)],
  ['prov', 'Proventos', d => /aviso aos acionistas|proventos|rendimento|amortiza|juros sobre capital/i.test(d.categoria + ' ' + d.tipo + ' ' + d.assunto)],
  ['res', 'Resultados', d => /econ[oô]mico-financeiros|relat[oó]rio gerencial|release|demonstra|itr|dfp/i.test(d.categoria + ' ' + d.tipo + ' ' + d.assunto)],
  ['conselho', 'Conselho e assembleias', d => /assembl|conselho de administra|conselho fiscal|reuni[aã]o da administra/i.test(d.categoria + ' ' + d.tipo + ' ' + d.assunto)],
  ['neg', 'Quem comprou e vendeu', d => /valores mobili[aá]rios negociados|aquisi[cç][aã]o ou aliena[cç][aã]o de participa|negocia[cç][aã]o de administradores/i.test(d.categoria + ' ' + d.tipo + ' ' + d.assunto)],
  ['todos', 'Todos', () => true]];
let comCache = null;
async function carregarComunicados() {
  if (comCache && Date.now() - comCache.ts < 10 * 60 * 1000) return comCache;
  const alvos = S.ativos.filter(a => a.classe === 'acoes' || a.classe === 'fiis');
  const res = await Promise.all(alvos.map(a => fetch('comunicados/' + encodeURIComponent(a.ticker) + '.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null)));
  const L = [], falhas = [];
  res.forEach((j, i) => { const a = alvos[i]; if (!j || !Array.isArray(j.documentos)) { falhas.push(a.ticker); return; }
    for (const d of j.documentos) if (d && d.data) L.push({ ...d, ticker: a.ticker, classe: a.classe, minha: (a.qtd || 0) > 0 }); });
  L.sort((x, y) => (y.data + (y.hora || '')).localeCompare(x.data + (x.hora || '')));
  return (comCache = { ts: Date.now(), L, falhas });
}
// Link do documento oficial que abre no celular (dono, 26/12/2026: "dá um monte de letra e número embolado"):
// o frmDownloadDocumento da CVM entrega o arquivo sem nome .pdf (o Android mostra o conteúdo cru e não abre o baixado),
// então as ações abrem na página de visualização da própria CVM pelo protocolo. Fundos.NET: PDF com nome .pdf (download);
// informe estruturado é XML, abre no visualizador e o botão não diz "PDF".
function linkDoc(d) {
  const url = String(d.url || ''), m = /rad\.cvm\.gov\.br\/ENET\/frmDownloadDocumento\.aspx\?[^#]*numProtocolo=(\d+)/i.exec(url);
  if (m) return { u: 'https://www.rad.cvm.gov.br/ENET/frmExibirArquivoIPEExterno.aspx?NumeroProtocoloEntrega=' + m[1], rot: 'Ver documento' };
  const xml = /estruturado|informe (mensal|trimestral|anual)/i.test(String(d.tipo || '') + ' ' + String(d.categoria || ''));
  if (/^https:\/\/fnet\.bmfbovespa\.com\.br\//.test(String(d.urlDownload || '')) && !xml) return { u: d.urlDownload, rot: 'Ver PDF' };
  return /^https:\/\//.test(url) ? { u: url, rot: xml ? 'Ver documento' : 'Ver PDF' } : null;
}
function analiseDoDoc(d) {
  if (!RS || !d.protocolo) return null;
  const p = String(d.protocolo);
  const it = RS.itens.find(x => x.ticker === d.ticker && (String(x.protocolo || '') === p || (x.docs || []).some(k => String(k.protocolo || '') === p || String(k.link || '').includes('=' + p))));
  return it && it.analise ? it.analise : null;
}
function pComunicados(box) {
  const st = { g: 'rel', minha: true, lim: 30 };
  const pintar = async () => {
    box.innerHTML = '<div class="card"><p class="sm mut">Carregando a lista oficial de documentos…</p></div>';
    let c; try { c = await carregarComunicados(); } catch (e) { c = null; }
    if (!c) { box.innerHTML = '<div class="card"><p class="sm mut">Sem conexão para ler os comunicados agora. Tente de novo.</p></div>'; return; }
    const f = COM_GR.find(g => g[0] === st.g)[2], L = c.L.filter(d => (!st.minha || d.minha) && f(d));
    const dt = d => d.data.split('-').reverse().join('/') + (d.hora ? ' ' + d.hora : '');
    const linha = d => { const an = analiseDoDoc(d), v = an ? String(an.veredito || '').toUpperCase() : '', ld = linkDoc(d), u = ld && ld.u;
      return `<li class="pa-doc">${logoHTML(d.ticker)}<div><small>${esc(d.ticker)} · ${esc(dt(d))}</small><b>${esc(d.assunto || d.tipo || d.categoria || 'Documento')}</b><small>${esc([d.categoria !== (d.assunto || d.tipo) ? d.categoria : '', d.tipo !== d.assunto && d.tipo !== d.categoria ? d.tipo : ''].filter(Boolean).join(' · '))}</small>${an ? `<p class="sm" style="margin:6px 0 0"><span class="chip ${VER_CHIP[v] || 'info'}">${esc(v || 'analisado')}</span> ${esc(an.manchete || '')}</p>${an.texto ? `<details class="more"><summary>Análise do especialista</summary><div class="sm" style="white-space:pre-wrap">${esc(String(an.texto).replace(/\*\*/g, ''))}</div></details>` : ''}` : ''}</div>${u ? `<a class="btn sm ghost" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${ld.rot}</a>` : ''}</li>`; };
    box.innerHTML = `<div class="card"><p class="sm mut" style="margin:0 0 8px">Documentos oficiais publicados na CVM e no Fundos.NET, do mais novo para o mais antigo. O aviso no celular sai quando o robô encontra um documento novo; a análise do especialista aparece aqui quando fica pronta.</p>
      <div class="pa-chips">${COM_GR.map(([k, n]) => `<button class="chip${st.g === k ? ' on' : ''}" data-cg="${k}">${n}</button>`).join('')}</div>
      <label class="sm" style="display:flex;gap:8px;align-items:center;margin:10px 0"><input type="checkbox" data-cmin ${st.minha ? 'checked' : ''}> Só os ativos que eu tenho</label>
      ${L.length ? `<ul class="pa-docs">${L.slice(0, st.lim).map(linha).join('')}</ul>${L.length > st.lim ? `<button class="btn ghost block" data-cmais>Ver mais (${L.length - st.lim})</button>` : ''}` : '<p class="sm mut">Nenhum documento neste filtro.</p>'}
      ${c.falhas.length ? `<p class="sm mut">Sem lista oficial ainda: ${esc(c.falhas.join(', '))}.</p>` : ''}<small class="pa-fonte">Fonte: CVM (dados abertos IPE) e Fundos.NET (B3), lista atualizada pelo robô.</small></div>`;
  };
  box.onclick = e => { const t = e.target.closest('[data-cg],[data-cmais]'); if (!t) return;
    if (t.dataset.cg) { st.g = t.dataset.cg; st.lim = 30; } else st.lim += 40; pintar(); };
  box.onchange = e => { if (e.target.matches('[data-cmin]')) { st.minha = e.target.checked; st.lim = 30; pintar(); } };
  pintar();
}

// ───────────────────────── ABA 5 ─────────────────────────
function r4() {
  const al = gerarAlertas(), perm = 'Notification' in window ? Notification.permission : 'unsupported';
  // Feed em 3 grupos (só apresentação; a lista e a ordem de cada grupo vêm de gerarAlertas/S.custom)
  // ORDEM (dono, 29/12/2026: "o que e mais importante, o que e mais atual"): alerta que apareceu ha ate 2 dias = novidade (no topo, grave primeiro);
  // o que ja era conhecido (ex.: classe acima da banda ha semanas) desce para "Situacao da carteira", recolhida; volta ao topo se sumir e reaparecer
  const primeira = !S.alVisto, hojeA = today(), vis = S.alVisto = S.alVisto || {}, idsAgora = new Set(al.map(a => a.id)); let mudouV = false;
  for (const a of al) if (!vis[a.id]) { vis[a.id] = primeira ? '2000-01-01' : hojeA; mudouV = true; }   // 1a vez nesta versao: o que ja existe conta como conhecido
  for (const k of Object.keys(vis)) if (!idsAgora.has(k)) { delete vis[k]; mudouV = true; }
  if (mudouV) save();
  const novo = a => a.notif || daysTo(vis[a.id]) >= -2;
  const acao = al.filter(a => (a.n === 'danger' || a.n === 'warn') && novo(a)), saber = al.filter(a => a.n !== 'danger' && a.n !== 'warn' && novo(a)), velhos = al.filter(a => !novo(a)), com = S.custom.map(c => ({ ...c, custom: true })).sort((a, b) => (b.ts || 0) - (a.ts || 0));
  const avH = AVISOS_REC.length ? `<div class="al-group">Avisos recebidos no celular · ${AVISOS_REC.length}</div>${AVISOS_REC.slice(0, 3).map(avisoHTML).join('')}${AVISOS_REC.length > 3 ? `<details class="al-rest"><summary>Ver mais ${AVISOS_REC.length - 3}</summary>${AVISOS_REC.slice(3).map(avisoHTML).join('')}</details>` : ''}` : '';
  const velH = velhos.length ? `<details class="al-rest" style="margin-top:8px"><summary>Situação da carteira (já conhecida) · ${velhos.length}</summary>${velhos.map(a => alertaHTML(a)).join('')}</details>` : '';
  const grp = (t, l, k = 5) => l.length ? `<div class="al-group">${t} · ${l.length}</div>${l.slice(0, k).map(a => alertaHTML(a)).join('')}${l.length > k ? `<details class="al-rest"><summary>Ver mais ${l.length - k}</summary>${l.slice(k).map(a => alertaHTML(a)).join('')}</details>` : ''}` : '';
  const feed = (acao.length + saber.length + com.length + velhos.length + AVISOS_REC.length) ? avH + `<div class="al-sum"><div class="${acao.length ? 'bad' : 'ok'}"><b>${acao.length}</b><small>novos que pedem atenção</small></div><div class="gold"><b>${com.length}</b><small>informes do Comitê e do robô</small></div><div><b>${velhos.length}</b><small>situação já conhecida</small></div></div>`
    + grp('Novos: pedem sua atenção', acao) + grp('Do Comitê e do robô', com) + grp('Novos: para acompanhar', saber) + velH : '';
  const evs = S.eventos.filter(e => daysTo(e.data) >= -1).sort((a, b) => a.data.localeCompare(b.data));
  const evH = evs.map(e => `<div class="alert info"><div><b>${esc(e.ticker)} — ${esc(e.titulo || 'Balanço')}</b><span>${dBR(e.data)} (${daysTo(e.data) <= 0 ? 'hoje' : 'em ' + daysTo(e.data) + ' dias'})</span><div class="row" style="margin-top:6px"><button class="btn sm" data-w="${e.id}">${svgI('play')} Abrir webcast</button><button class="btn ghost sm" data-ed2="${e.id}" aria-label="Apagar evento">${svgI('trash')}</button></div></div></div>`).join('');
  const D = S.dados || {}, B = D.boletim, RF = D.politicaRF;
  const bol = `<div class="card"><div class="row sp"><h2>Boletim do Robô CIO</h2><button class="btn ghost sm" id="dRe">${svgI('refresh')} Recarregar</button></div>
    ${B ? `<div class="sm mut">${esc(B.tipo === 'mensal' ? 'Comitê Mensal' : B.tipo === 'diario' ? 'Cobertura diária 18:30' : 'Boletim')} · ${esc(B.data || '')}</div><div style="white-space:pre-wrap;margin-top:6px">${esc(B.texto || '')}</div>${lis('Destaques', B.itens)}` : '<p class="mut sm">Nenhum boletim ainda — o robô das 18:30 publica aqui.</p>'}
    ${RF ? `<div class="alert info" style="margin-top:8px"><div><b>Renda Fixa anticíclica: IPCA+ ${nf(RF.ipcaLongoAtual, 2)}% a.a.</b><span>${esc(RF.regraAtual || '')}</span></div></div>` : ''}
    <p class="sm mut">${D.versao ? 'Dados do Comitê: ' + esc(String(D.versao).slice(0, 16).replace('T', ' ')) + (D.aviso ? ' — ' + esc(D.aviso) : '') : 'carteira_dados.json ainda não carregado.'}</p></div>`;
  $('#t5').innerHTML = `<div class="card"><h2>Alertas</h2><p class="sm mut" style="margin:-6px 0 10px">Cada aviso começa pelo que aconteceu, em linguagem simples; o detalhe técnico vem logo abaixo.</p>${feed || `<div class="al-empty"><i>${svgI('check', '')}</i><b>Tudo em ordem</b><span class="sm">Nenhum alerta agora.</span></div>`}</div>${resultadosCard()}${bol}
  <div class="card"><h2>Calendário de balanços & webcasts</h2>${evH || '<p class="mut sm">Nenhum evento. Cadastre abaixo ou o Maestri envia em <code>eventos</code>.</p>'}
    <div class="g2" style="margin-top:8px"><label>Ticker<select id="eT">${S.ativos.map(a => `<option>${esc(a.ticker)}</option>`).join('')}</select></label><label>Data<input type="date" id="eD" value="${today()}"></label></div>
    <div class="g2" style="margin-top:6px"><label>Evento<input id="eN" value="Balanço 4T"></label><label>Link do webcast (opcional)<input id="eW" placeholder="https://…"></label></div>
    <button class="btn ghost block" id="eA" style="margin-top:8px">Adicionar evento</button>
    <p class="sm mut">A Brapi não fornece calendário de balanços. Sem link, o botão busca “webcast resultado” do ativo no Google.</p></div>
  ${pushCard()}
  <div class="card"><h2>Notificações no Android</h2><p class="sm mut">Status: <b>${perm === 'granted' ? '✅ ativadas' : perm === 'denied' ? '⛔ bloqueadas (libere nas configurações do site)' : perm === 'unsupported' ? 'não suportado neste navegador' : 'desativadas'}</b></p>
    <div class="row"><button class="btn" id="nOn">${svgI('bell')} Ativar notificações</button><button class="btn ghost" id="nTest">Testar</button></div>
    <p class="sm mut">Com o app instalado: alertas críticos, pagamento de provento <b>confirmado</b> no dia e balanços próximos disparam ao abrir o app e, no Chrome Android, em verificações periódicas (o Android decide a frequência). Cada aviso sai uma vez só, mesmo com várias abas abertas. <b>Anúncios de proventos</b> chegam pelo ntfy do servidor; o app não repete esse aviso e os mostra na Central de proventos (aba Proventos).</p></div>
  <div class="card"><h2>Sincronizar com o Maestri</h2>
    <div class="row"><button class="btn" id="mF">${svgI('sync')} Sincronizar agora</button><button class="btn ghost" id="mC">URL / chave</button></div>
    <p class="sm mut">${S.settings.url ? 'URL: ' + esc(S.settings.url.slice(0, 60)) : 'Nenhuma URL configurada.'}${S.ultSync ? '<br>Última sync: ' + new Date(S.ultSync.ts).toLocaleString('pt-BR') + ' — ' + esc(S.ultSync.msg) : ''}</p>
    <label>Ou cole aqui (JSON, CSV ou texto: uma linha = um alerta)<textarea id="mT" placeholder='{"ativos":[{"ticker":"ITSA4","qtd":8,"pm":9.8}],"proventos":[{"ticker":"HGLG11","data":"2026-12-14","total":1.2}],"eventos":[{"ticker":"ITSA4","data":"2027-02-10","titulo":"Balanço 4T","webcast":"https://…"}],"alertas":[{"titulo":"…","nivel":"warn"}]}'></textarea></label>
    <button class="btn block" id="mA" style="margin-top:8px">Aplicar</button></div>
  <div class="card"><h2>Lembretes mensais</h2>${S.lembretes.map(l => `<div class="row sp" style="margin-bottom:6px"><span>${esc(l.texto)} <span class="mut sm">· dia ${l.dia}</span></span><button class="btn ghost sm" data-l="${l.id}" aria-label="Apagar lembrete">${svgI('trash')}</button></div>`).join('')}
    <div class="g2" style="margin-top:8px"><input id="lT" placeholder="Novo lembrete"><input id="lD" inputmode="numeric" placeholder="Dia do mês (1–28)"></div><button class="btn ghost block" id="lA" style="margin-top:6px">Adicionar lembrete</button></div>`;
  { const bc = $('#t5 [data-comunic]'); if (bc) bc.onclick = () => pgAbrir('Comunicados', pComunicados); }
  $$('#t5 [data-aviso]').forEach(b => b.onclick = () => abrirAviso(b.dataset.aviso));
  if (!r4.lendo) { r4.lendo = true; const n0 = AVISOS_REC.length, t0 = (AVISOS_REC[0] || {}).id; avisosRecebidos().then(l => { r4.lendo = false; if ((l.length !== n0 || (l[0] || {}).id !== t0) && tab === 4) renderTab(4); }); }
  { const bt = $('#t5 [data-restodos]'); if (bt) bt.onclick = () => { resTodos = !resTodos; renderTab(tab); }; }
  $$('[data-c]').forEach(b => b.onclick = () => { S.custom = S.custom.filter(c => c.id != b.dataset.c); changed(); });
  $$('[data-w]').forEach(b => b.onclick = () => { const e = S.eventos.find(x => x.id === b.dataset.w); const u = /^https?:\/\//.test(e.webcast || '') ? e.webcast : 'https://www.google.com/search?q=' + encodeURIComponent(e.ticker + ' webcast teleconferência resultados RI'); window.open(u, '_blank', 'noopener'); });
  $$('[data-ed2]').forEach(b => b.onclick = () => { S.eventos = S.eventos.filter(x => x.id !== b.dataset.ed2); changed(); });
  $('#eA').onclick = () => { const d = $('#eD').value; if (!d) return toast('Informe a data'); S.eventos.push({ id: 'e' + Date.now(), ticker: $('#eT').value, data: d, titulo: $('#eN').value.trim() || 'Balanço', webcast: $('#eW').value.trim() }); changed(); };
  pushLigarBotoes();
  $('#nOn').onclick = ativarNotif; $('#nTest').onclick = () => notify('Teste — Holding Paulo Passos', 'Notificações funcionando ✔', 'teste', true);
  $('#mA').onclick = () => toast(aplicarMaestri($('#mT').value));
  $('#mF').onclick = () => sincronizar(true); $('#mC').onclick = configurar; $('#dRe').onclick = () => carregarDados(true);
  $('#lA').onclick = () => { const t = $('#lT').value.trim(), d = Math.round(num($('#lD').value)); if (!t || !(d >= 1 && d <= 31)) return toast('Informe texto e dia (1–31)'); S.lembretes.push({ id: 'l' + Date.now(), texto: t, dia: d, ult: null }); changed(); };
  $$('[data-l]').forEach(b => b.onclick = () => { S.lembretes = S.lembretes.filter(l => l.id !== b.dataset.l); changed(); });
}
function configurar() {
  const st = S.settings;
  const temaAt = localStorage.getItem(TEMA_K) || 'claro';
  const el0 = sheet('Configurações', `<label>Aparência</label><div class="seg" id="cTema">${[['claro', 'Claro'], ['escuro', 'Escuro'], ['auto', 'Automático']].map(([v, r]) => `<button type="button" data-tema="${v}" class="${v === temaAt ? 'on' : ''}">${r}</button>`).join('')}</div>
    <h3>Cotações</h3><label>Token Brapi (BRAPI_TOKEN)<input id="cTok" value="${esc(st.token || '')}" placeholder="cole o token grátis de brapi.dev"></label>
    <h3>Sincronização com o Maestri</h3><label>URL (Google Sheets publicado como CSV, JSON público ou Supabase REST)<input id="cUrl" value="${esc(st.url || '')}" placeholder="https://…"></label>
    <label style="margin-top:6px">Chave de API (opcional — ex.: Supabase anon key)<input id="cKey" value="${esc(st.key || '')}"></label>
    <h3>Parâmetros</h3><div class="g3"><label>Bazin perenes %<input id="cBp" inputmode="decimal" value="${fin(st.bazinPer, 2)}"></label><label>Bazin cíclicas %<input id="cBc" inputmode="decimal" value="${fin(st.bazinCic, 2)}"></label><label>Teto setor %<input id="cCap" inputmode="decimal" value="${fin(st.capSetor, 1)}"></label><label>Teto por ativo %<input id="cCapA" inputmode="decimal" value="${fin(st.capAtivo, 1)}"></label><label>Nota mín. (0–10)<input id="cMin" inputmode="decimal" value="${fin(st.minNota, 1)}"></label></div>
    <p class="sm mut">Token e chaves ficam só neste aparelho. Preço-teto Bazin (só ações) = dividendos 12m ÷ yield alvo.</p>`, el => {
    st.token = $('#cTok', el).value.trim(); st.url = $('#cUrl', el).value.trim(); st.key = $('#cKey', el).value.trim();
    st.bazinPer = num($('#cBp', el).value) > 0 ? num($('#cBp', el).value) : 6; st.bazinCic = num($('#cBc', el).value) > 0 ? num($('#cBc', el).value) : 8; st.capSetor = num($('#cCap', el).value) > 0 ? num($('#cCap', el).value) : 15; st.capAtivo = num($('#cCapA', el).value) > 0 ? num($('#cCapA', el).value) : 10; st.minNota = num($('#cMin', el).value) ?? 7;
    changed(); toast('Configurações salvas');
  });
  $$('#cTema [data-tema]', el0).forEach(b => b.onclick = () => { localStorage.setItem(TEMA_K, b.dataset.tema); aplicarTema(b.dataset.tema); $$('#cTema [data-tema]', el0).forEach(k => k.classList.toggle('on', k === b)); });
}
function normStatus(s) { s = String(s || '').toLowerCase(); return s.includes('quarent') ? ST[1] : s.includes('perda') || s.includes('venda') ? ST[2] : ST[0]; }
function csvRows(t) {
  const first = t.split('\n')[0], dl = (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ';' : ',', rows = []; let r = [], c = '', q = false;
  for (let i = 0; i < t.length; i++) { const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
    else if (ch === '"') q = true; else if (ch === dl) { r.push(c); c = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; r.push(c); c = ''; if (r.some(x => x.trim())) rows.push(r); r = []; } else c += ch; }
  r.push(c); if (r.some(x => x.trim())) rows.push(r); return rows;
}
function csvToObj(t) {
  const rows = csvRows(t); if (rows.length < 2) return null;
  const h = rows[0].map(x => x.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, ''));
  if (!h.includes('ticker')) return null;
  const col = (...n) => h.findIndex(x => n.includes(x)); const out = { ativos: [], proventos: [] };
  const iT = col('ticker'), iQ = col('qtd', 'quantidade'), iP = col('pm', 'precomedio'), iPr = col('preco', 'cotacao'), iD = col('data', 'datapagamento'), iV = col('total', 'valortotal'), iC = col('valor', 'valorcota'), iK = col('tipo');
  for (const r of rows.slice(1)) {
    const g = i => i >= 0 ? (r[i] || '').trim() : '', tk = g(iT).toUpperCase(); if (!tk) continue;
    const kind = g(iK).toLowerCase();
    if (iD >= 0 && g(iD) && (g(iV) || g(iC)) && !/posi/.test(kind)) { let d = g(iD); const m = d.match(/^(\d{2})\/(\d{2})\/(\d{4})$/); if (m) d = `${m[3]}-${m[2]}-${m[1]}`; out.proventos.push({ ticker: tk, data: d, total: g(iV) || undefined, valorCota: g(iV) ? undefined : g(iC), qtd: g(iQ) || undefined, tipo: /dividendo|jcp|rendimento/.test(kind) ? kind : undefined }); }
    else out.ativos.push({ ticker: tk, qtd: g(iQ), pm: g(iP), preco: g(iPr) });
  }
  return out;
}
function aplicarObj(j) {
  let nA = 0, nT = 0, nP = 0, nE = 0;
  const addAl = (t, d, n) => { S.custom.unshift({ id: Date.now() + Math.random(), ts: new Date().toISOString(), t: String(t).slice(0, 200), d: String(d || '').slice(0, 600), n: ['danger', 'warn', 'info', 'ok'].includes(n) ? n : 'info' }); nA++; };
  if (Array.isArray(j)) { const o = { alertas: [], ativos: [], proventos: [], eventos: [] }; j.forEach(x => { if (x.titulo || x.t) o.alertas.push(x); else if (x.data && (x.total != null || x.valor != null) && x.ticker) o.proventos.push(x); else if (x.ticker && x.webcast !== undefined) o.eventos.push(x); else if (x.ticker) o.ativos.push(x); }); j = o; }
  (j.alertas || []).forEach(a => addAl(a.titulo || a.t || a.title || 'Atualização do Maestri', a.texto || a.d || a.text, a.nivel || a.n));
  for (const u of j.ativos || []) {
    const tk = String(u.ticker || '').toUpperCase(); if (!tk) continue;
    let a = S.ativos.find(k => k.ticker.toUpperCase() === tk);
    if (!a) { const cl = u.classe || (/11$/.test(tk) ? 'fiis' : 'acoes'); if (!S.classes.some(c => c.id === cl)) continue; S.ativos.push(a = mk(tk, cl, u.setor || '—', 0, 0, null, cl === 'fiis' ? 13 : 10)); }
    if (u.perfil) a.perfil = /c[ií]cl/i.test(u.perfil) ? 'ciclica' : 'perene'; if (u.fisher) a.fisher = /forte/i.test(u.fisher) ? 'Forte' : /m[eé]d/i.test(u.fisher) ? 'Médio' : /fraco/i.test(u.fisher) ? 'Fraco' : null;
    for (const f of ['qtd', 'pm', 'nota', 'notaMax', 'teto', 'pvp', 'preco', 'justo', 'roic', 'evebit', 'vp', 'rec', 'naoRec', 'rendPago']) if (u[f] !== undefined && u[f] !== '' && num(u[f]) != null) a[f] = num(u[f]);
    if (u.status) a.status = normStatus(u.status); nT++;
  }
  for (const p of j.proventos || []) {
    const tk = String(p.ticker || '').toUpperCase(), a = S.ativos.find(k => k.ticker.toUpperCase() === tk), d = iso(p.data);
    let tot = num(p.total ?? p.valorTotal); if (tot == null && num(p.valorCota ?? p.valor) != null) tot = num(p.valorCota ?? p.valor) * (num(p.qtd) ?? (a ? a.qtd : 0));
    if (!a || !d || !(tot > 0)) continue; const tipo = String(p.tipo || 'DIVIDENDO').toUpperCase();
    if (S.proventos.some(x => x.ticker === a.ticker && x.data === d && x.tipo === tipo)) continue;
    S.proventos.push({ id: 'v' + Date.now() + Math.random().toString(36).slice(2, 6), ticker: a.ticker, data: d, total: +tot.toFixed(2), tipo, fonte: 'maestri' }); nP++;
  }
  for (const e of j.eventos || []) { const d = iso(e.data), tk = String(e.ticker || '').toUpperCase(); if (!d || !tk || S.eventos.some(x => x.ticker === tk && x.data === d && x.titulo === (e.titulo || 'Balanço'))) continue; S.eventos.push({ id: 'e' + Date.now() + Math.random().toString(36).slice(2, 5), ticker: tk, data: d, titulo: e.titulo || 'Balanço', webcast: e.webcast || '' }); nE++; }
  changed(); return `${nT} ativo(s), ${nP} provento(s), ${nE} evento(s), ${nA} alerta(s)`;
}
function aplicarMaestri(txt) {
  txt = (txt || '').trim(); if (!txt) return 'Nada para aplicar';
  let j = null; try { j = JSON.parse(txt); } catch (e) {}
  if (j && typeof j === 'object') return aplicarObj(j);
  const c = csvToObj(txt); if (c) return aplicarObj(c);
  return aplicarObj({ alertas: txt.split('\n').map(l => l.trim()).filter(Boolean).map(l => ({ titulo: l.slice(0, 120), texto: l.length > 120 ? l : '', nivel: /venda|perda|urgente|🔴/i.test(l) ? 'danger' : /quarent|atenç|🟡/i.test(l) ? 'warn' : 'info' })) });
}
// carteira_dados.json — gerado por valuation.ps1 e atualizado pelos robôs (18:30 / Comitê Mensal)
let FILA = Promise.resolve();
const emFila = f => (FILA = FILA.catch(() => {}).then(f));
function carregarDados(manual) { return emFila(() => carregarDados0(manual)); }
async function carregarDados0(manual) {
  try {
    const j = await getJSON('carteira_dados.json?t=' + Date.now(), 12000);
    if (!j || !Array.isArray(j.ativos)) throw new Error('formato inválido');
    if (!manual && S.dadosV === j.versao) return;
    aplicarDados(j); carregarOportunidade(); if (manual) toast('Dados do Comitê aplicados (' + String(j.versao).slice(0, 16).replace('T', ' ') + ')');
    if (S.ultCot) setTimeout(() => atualizarPrecos(false), 500);   // base nova: busca as cotações de novo (vão para a fila)
  } catch (e) { if (manual) toast('Falha ao carregar carteira_dados.json: ' + e.message); }
}
function aplicarDados(j) {
  const tBase = Date.parse(j.versao);
  // instante do PREÇO-base: fim do pregão da dataBase do Comitê, nunca depois da geração da base (base gerada à noite com preço antigo não bloqueia o fechamento do dia)
  const tDB = /^\d{4}-\d{2}-\d{2}$/.test(String(j.dataBase || '')) ? Date.parse(j.dataBase + 'T17:00:00-03:00') : NaN;
  const tPreco = Number.isFinite(tDB) && Number.isFinite(tBase) ? Math.min(tDB, tBase) : Number.isFinite(tBase) ? tBase : tDB;
  // dólar e BTC da base valem pelo instante de referência do próprio preço (campo de data se a base trouxer; senão o instante do preço-base), nunca pela hora da geração
  const tRef = x => { const v = typeof x === 'number' && Number.isFinite(x) ? (x > 1e12 ? x : x * 1000) : Date.parse(x); return Number.isFinite(v) && v > 0 ? v : tPreco; };   // ISO ou epoch (s ou ms)
  { const tf = tRef(j.fxEm); if (j.fx > 0 && !(S.fxEm > tf)) { S.fx = j.fx; S.fxEm = Number.isFinite(tf) ? tf : null; } }
  if (Array.isArray(j.classes) && j.classes.length) S.classes = j.classes.map(c => ({ id: c.id, nome: c.nome, meta: +c.meta, min: +c.min, max: +c.max }));
  aplicarMetasDono();   // % ideal ajustado pelo dono neste aparelho (Posições → Configurar % ideal) vale por cima da base
  if (j.settings) for (const k of ['capSetor', 'capAtivo', 'bazinPer', 'bazinCic', 'minNota']) if (j.settings[k] != null) S.settings[k] = +j.settings[k];
  const ids = new Set();
  for (const u of j.ativos) {
    const id = u.id || u.ticker; ids.add(id);
    let a = S.ativos.find(k => k.id === id) || S.ativos.find(k => k.ticker === u.ticker);
    if (!a) { a = mk(u.ticker, u.classe, u.setor || '—', 0, 0, null, u.notaMax || 10); S.ativos.push(a); }
    const keep = { divs: a.divs, prev: a.prev, preco: a.preco, precoEm: a.precoEm };
    // Campos legados (Brapi) nunca sobrevivem: o JSON do Comitê é a única fonte dos números de valuation.
    for (const k of ['graham', 'pvpAuto', 'dy', 'd12', 'justo', 'bazin', 'pvp', 'radar']) delete a[k]; // 'radar' sai quando o ativo ganha posição
    Object.assign(a, u, { id }); a.qtdBase = a.qtd ?? 0; a.pmBase = a.pm ?? null;
    if (!(a.precoVivoEm && Date.parse(a.precoVivoEm) > tPreco)) { const tv = Date.parse(a.precoVivoEm); a.vivoPiso = Math.max(Number.isFinite(tv) ? tv : 0, Number.isFinite(tPreco) ? tPreco : 0, +a.vivoPiso || 0) || null; a.precoVivo = null; a.precoVivoEm = null; }   // a base prevalece sobre o que é mais velho que o preço dela; piso inclui o instante do preço-base // cotação ao vivo mais velha que a base sai; a mais nova fica
    a.divs = u.divs || keep.divs || []; let vivoFica = a.precoVivo != null;
    if (a.ticker === 'BTC') { const tb = tRef(u.precoEm); if (keep.precoEm > tb && keep.preco > 0) { a.preco = keep.preco; a.precoEm = keep.precoEm; vivoFica = true; } else a.precoEm = Number.isFinite(tb) ? tb : null; }
    a.prev = vivoFica ? (keep.prev ?? null) : null;   // Lince 21: o fechamento anterior só vale junto da cotação ao vivo da mesma referência; base nova sem vivo = sem "Hoje"   // BTC ao vivo mais novo que o preço da base fica
  }
  S.ativos = S.ativos.filter(a => ids.has(a.id) || (a.alvo && !(a.qtd > 0))); // posições fora do arquivo saem; lista-alvo fica
  const arr = x => Array.isArray(x) ? x : x ? [x] : [];
  S.lancApl = arr(j.lancamentosAplicados).map(String);
  { const sig = o => [String(o.ticker || o.papel).toUpperCase(), o.tipo, o.data, +(+o.qtd).toFixed(8), +(+o.preco).toFixed(4)].join('|');
    const man = arr(j.lancamentosManuais).filter(m => !m.idApp || !S.lancApl.includes(String(m.idApp))).map(sig);
    for (const o of S.ops) { if (S.lancApl.includes(o.id)) continue; const k = man.indexOf(sig(o)); if (k >= 0) { man.splice(k, 1); S.lancApl.push(o.id); } } }
  const canc = arr(j.lancamentosCancelados).map(String), conc = arr(j.lancamentosConciliar).map(String);
  S.ops = S.ops.filter(o => !canc.includes(o.id)); // cancelamento confirmado pela base oficial
  for (const o of S.ops) o.conciliar = conc.includes(o.id) || (!!o.substitui && (o.origemDesconhecida || !Array.isArray(o.cadeia))) || (o.cadeia || (o.substitui ? [o.substitui] : [])).some(x => conc.includes(x) || S.lancApl.includes(x));   // correção de op já aplicada (ou em conciliação): o Comitê decide
  S.lancCancel = (S.lancCancel || []).filter(c => !canc.includes(c.id) && !conc.includes(c.id));
  S.caixaDec = j.caixaDecididos || {}; S.caixaRev = j.caixaRev || 0;
  lancRefazer();
  for (const al of arr(j.alertas)) {
    const key = 'robo-' + (al.id || (al.data || '') + (al.titulo || ''));
    if (S.custom.some(c => c.key === key)) continue;
    S.custom.unshift({ id: Date.now() + Math.random(), key, ts: al.data || new Date().toISOString(), t: String(al.titulo || 'Robô CIO').slice(0, 200), d: String(al.texto || '').slice(0, 600), n: ['danger', 'warn', 'info', 'ok'].includes(al.nivel) ? al.nivel : 'info' });
  }
  S.custom = S.custom.slice(0, 60);
  for (const e of arr(j.eventos)) { const d = iso(e.data), tk = String(e.ticker || '').toUpperCase(); if (!d || !tk || S.eventos.some(x => x.ticker === tk && x.data === d && x.titulo === (e.titulo || 'Balanço'))) continue; S.eventos.push({ id: 'e' + Date.now() + Math.random().toString(36).slice(2, 5), ticker: tk, data: d, titulo: e.titulo || 'Balanço', webcast: e.webcast || '' }); }
  if (j.boletim && j.boletim.itens) j.boletim.itens = arr(j.boletim.itens);
  j.aReceber = arr(j.aReceber);
  S.dados = { versao: j.versao, dataBase: j.dataBase, aviso: j.aviso, politicaRF: j.politicaRF, aReceber: j.aReceber, boletim: j.boletim, resumo: j.resumo, contas: j.contas,
    ideias: arr(j.ideias), movimentos: arr(j.movimentos), proventosB3: arr(j.proventosB3), proventosB3AReceber: j.proventosB3AReceber && Array.isArray(j.proventosB3AReceber.linhas) ? j.proventosB3AReceber : null, lancManuais: arr(j.lancamentosManuais), posOficial: arr(j.ativos).map(a => ({ ticker: a.ticker, classe: a.classe, moeda: a.moeda || 'BRL', qtd: +a.qtd || 0, pm: +a.pm || 0 })) };
  S.dadosV = j.versao;
  changedAuto();
}
async function sincronizar(manual) {
  let u = S.settings.url; if (!u) { if (manual) toast('Configure a URL em ⚙'); return; }
  const m = u.match(/docs\.google\.com\/spreadsheets\/d\/([\w-]+)/);
  if (m && !/output=|export/.test(u)) u = `https://docs.google.com/spreadsheets/d/${m[1]}/export?format=csv`;
  const hd = S.settings.key ? { apikey: S.settings.key, Authorization: 'Bearer ' + S.settings.key } : {};
  try {
    const r = await fetch(u, { cache: 'no-store', headers: hd }); if (!r.ok) throw new Error('HTTP ' + r.status);
    const t = await r.text(); let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0;
    if (!manual && S.ultSync && S.ultSync.h === h) return;
    const msg = aplicarMaestri(t); S.ultSync = { ts: new Date().toISOString(), msg, h }; save(); if (manual) toast('Sync: ' + msg); if (tab === 4) r4();
  } catch (e) { if (manual) toast('Falha na sync (URL/CORS/chave): ' + e.message); }
}


// ───────────────────────── NOTIFICAÇÕES / PWA ─────────────────────────
async function notify(title, body, tag, force) {
  if (!('Notification' in window) || Notification.permission !== 'granted') { if (force) toast('Ative as notificações primeiro'); return false; }
  try {
    const reg = navigator.serviceWorker ? await navigator.serviceWorker.getRegistration() : null;
    if (reg) await reg.showNotification(title, { body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag }); else new Notification(title, { body });
    return true;
  } catch (e) { if (force) toast('Não foi possível notificar'); return false; }
}
async function ativarNotif() {
  if (!('Notification' in window)) return toast('Navegador sem suporte');
  const p = await Notification.requestPermission();
  if (p === 'granted') {
    toast('Notificações ativadas ✔');
    try { const reg = await navigator.serviceWorker.ready; if ('periodicSync' in reg) await reg.periodicSync.register('hpp-check', { minInterval: 12 * 3600 * 1000 }); } catch (e) {}
    pushAlertsToSW();
  } else toast('Permissão negada');
  r4();
}
// Periodic sync (sw.js): cada item tem o DIA em que vale; o sw só mostra itens do dia, uma vez por chave.
// Nada de texto relativo ("em N dias") que envelhece: o lembrete de pagamento é escrito para o próprio dia do pagamento.
const chaveAviso = (id, dia, unico) => unico ? id : id + '@' + dia;
function pushAlertsToSW() {
  try {
    if (!navigator.serviceWorker || !navigator.serviceWorker.controller) return;
    const hoje = PR ? PR.hojeBR() : today(), av = lerAv(), itens = [];
    for (const a of gerarAlertas()) if (!a.pg && (a.n === 'danger' || a.notif)) itens.push({ id: a.id, t: a.t, d: a.d || '', dia: hoje });
    if (PR && PEst === 'ok') for (const ev of pagConfirmados(eventosPE(), heldSet(), hoje, diaMenos(hoje, -7))) {
      const dia = ev.pagamento.data, tx = textoAvisoPagamento(ev, dia);
      itens.push({ id: 'pg:' + ev.chave + '|' + dia, t: tx.titulo, d: tx.corpo, dia, unico: true });
    }
    navigator.serviceWorker.controller.postMessage({ type: 'alerts', v: 2, itens: itens.filter(x => !av[chaveAviso(x.id, x.dia, x.unico)]) });
  } catch (e) {}
}
// Ao abrir: alertas críticos (máx. 3 por abertura, 1x por dia) + lembrete de pagamento CONFIRMADO no dia (faixa própria, 1x por evento).
// Anúncio de provento NÃO dispara notificação aqui (servidor/ntfy). Reivindica no localStorage ANTES de notificar.
async function alertasAoAbrir() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  if (alertasAoAbrir.run) { alertasAoAbrir.again = true; return; }   // dados novos chegaram no meio: roda de novo ao terminar
  alertasAoAbrir.run = true; alertasAoAbrir.again = false;
  try {
    const d = PR ? PR.hojeBR() : today(); let n = 0;
    for (const a of gerarAlertas()) {
      if (a.n !== 'danger' && !a.notif) continue;
      if (!a.pg && n >= 3) continue;
      const k = chaveAviso(a.id, d, !!a.pg);
      if (lerAv()[k] || await jaMostradoSW(k) || !(await reivindicar(k))) continue;
      if (await notify(a.t, a.d, a.id)) { avisarSW(k); if (!a.pg) n++; }
    }
  } finally { alertasAoAbrir.run = false; if (alertasAoAbrir.again) setTimeout(alertasAoAbrir, 50); }
}
// Migração v2: chaves antigas ('an-' anúncio, 'p-' pagamento) não geram reaviso; avisos diários já dados hoje são herdados
function migrarAvisosLegados() {
  const old = S.notified || {}, av = lerAv(), d = today(); let mudou = false;
  for (const [id, v] of Object.entries(old)) {
    if (!id.startsWith('an-') && !id.startsWith('p-') && v === d) { av[chaveAviso(id, PR ? PR.hojeBR() : d, false)] = { ts: Date.now(), tok: 'legado' }; mudou = true; }
  }
  if (mudou) gravarLS(AV_KEY, av);
  S.notified = {};
}


// ───────────────────────── COTAÇÕES ─────────────────────────
async function getJSON(u, ms = 15000) { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { const r = await fetch(u, { cache: 'no-store', signal: c.signal }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); } finally { clearTimeout(t); } }
// Lote: /api/quote/T1,T2,...,T10 (1 requisição por até 10 tickers)
async function brapiBatch(tks, tok) {
  const base = 'https://brapi.dev/api/quote/' + tks.map(encodeURIComponent).join(','), tk = 'token=' + encodeURIComponent(tok);
  let err;
  for (const q of ['modules=summaryProfile,defaultKeyStatistics&dividends=true&', 'dividends=true&', '']) {
    try {
      const r = await fetch(base + '?' + q + tk, { cache: 'no-store' });
      if (r.status === 429) throw new Error('limite');
      if (r.status === 401 || r.status === 403) throw new Error('token');
      if (!r.ok) { err = new Error('HTTP ' + r.status); continue; }
      const j = await r.json(); if (Array.isArray(j.results) && j.results.length) return j.results;
    } catch (e) { if (e.message === 'limite' || e.message === 'token') throw e; err = e; }
  }
  throw err || new Error('sem dados');
}
async function brapiQuote(t, tok) {
  const base = 'https://brapi.dev/api/quote/' + encodeURIComponent(t), tk = 'token=' + encodeURIComponent(tok);
  let err;
  for (const q of ['modules=summaryProfile,defaultKeyStatistics&dividends=true&', 'dividends=true&', '']) {
    try {
      const r = await fetch(base + '?' + q + tk, { cache: 'no-store' });
      if (r.status === 429) throw new Error('limite');
      if (r.status === 401 || r.status === 403) throw new Error('token');
      if (!r.ok) { err = new Error('HTTP ' + r.status); continue; }
      const j = await r.json(); if (j.results && j.results[0]) return j.results[0];
    } catch (e) { if (e.message === 'limite' || e.message === 'token') throw e; err = e; }
  }
  throw err || new Error('sem dados');
}
function aplicarQuote(a, q) {
  const p = num(q.regularMarketPrice); if (!(p > 0)) throw new Error('preço inválido');
  // Cotação ao vivo: SÓ patrimônio, variação do dia e agenda de proventos. NUNCA grava preco/P-VP/Graham/Bazin/DY (campos canônicos do Comitê).
  a.precoVivo = p; const pv = num(q.regularMarketPreviousClose); a.prev = pv > 0 ? pv : null;
  a.precoVivoEm = instISO(q.regularMarketTime);   // horário de mercado da cotação (sem ele, o DY do provento não é calculado)
  // Proventos da Brapi = fonte SECUNDÁRIA (só agenda/conferência quando o robô ainda não publicou). Provento sem data de pagamento fica.
  const cd = (q.dividendsData && q.dividendsData.cashDividends) || [];
  if (cd.length) {
    a.divs = cd.map(d => ({ t: String(d.label || d.type || 'DIVIDENDO').toUpperCase(), com: iso(d.lastDatePrior), pag: iso(d.paymentDate), ap: iso(d.approvedOn), v: num(d.rate) }))
      .filter(d => d.v > 0 && (d.pag || d.com)).sort((x, y) => (y.pag || y.com).localeCompare(x.pag || x.com)).slice(0, 40);
  }
}
// horário de mercado → ISO (aceita ISO ou epoch em segundos); inválido = null
// Cotação ao vivo só entra se tiver data e não for mais velha que a que já está no aparelho (vale para todas as fontes)
// piso: instante da cotação ao vivo que a base do Comitê já superou (a mesma cotação velha não volta na busca seguinte)
function vivoNovo(a, em) {
  const tn = Date.parse(em), piso = +a.vivoPiso > 0 ? +a.vivoPiso : null;
  if (!Number.isFinite(tn)) return !a.precoVivoEm && piso == null;
  if (piso != null && !(tn > piso)) return false;
  return !a.precoVivoEm || !(Date.parse(a.precoVivoEm) > tn);
}
function instISO(x) {
  if (x == null || x === '') return null;
  const d = typeof x === 'number' ? new Date(x < 1e12 ? x * 1000 : x) : new Date(x);
  return isNaN(d) ? null : d.toISOString();
}
// Horário real da cotação mais nova da carteira (precoVivoEm de cada ativo), não só a hora em que o app buscou.
// Pregão B3: 10h–17h (dias úteis). Fora do pregão vale o último fechamento; em pregão, cotação com mais de 40 min = "atrasada".
const hmLocal = iso => { const d = new Date(iso); return Number.isFinite(+d) ? d.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : ''; };
function cotStatus() {
  const cart = S.ativos.filter(a => a.qtd > 0 && ['acoes', 'fiis', 'etfs'].includes(a.classe));
  const dat = cart.filter(a => a.precoVivoEm && Number.isFinite(Date.parse(a.precoVivoEm))), semH = cart.length - dat.length;
  const semTxt = semH ? ` · <span style="color:var(--warn)">${semH} sem cotação ao vivo (preço-base do Comitê)</span>` : '';
  if (!dat.length) return (S.ultCot ? 'Última busca às ' + hmLocal(S.ultCot.ts) + ' · horário das cotações indisponível' : 'Cotações ainda não atualizadas') + semTxt;
  const ult = Math.max(...dat.map(a => Date.parse(a.precoVivoEm))), d = new Date(ult), agora = new Date();
  const hm = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }), dm = d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  const h = agora.getHours() + agora.getMinutes() / 60, util = agora.getDay() > 0 && agora.getDay() < 6, pregao = util && h >= 10 && h < 17.25;
  const velhos = pregao ? dat.filter(a => agora - Date.parse(a.precoVivoEm) > 40 * 60 * 1000).length : 0;
  return `Atualizado às ${d.toDateString() === agora.toDateString() ? hm : hm + ' de ' + dm}${pregao ? '' : ' · mercado fechado'}${velhos ? ` · <span style="color:var(--warn)">${velhos} cotação(ões) atrasada(s)</span>` : ''}${semTxt}`;
}
function atualizarPrecos(manual) { if (atualizarPrecos.fila) return atualizarPrecos.fila; return (atualizarPrecos.fila = emFila(() => atualizarPrecos0(manual)).finally(() => { atualizarPrecos.fila = null; })); }
async function atualizarPrecos0(manual) {
  if (atualizarPrecos.run) return; atualizarPrecos.run = true;
  const ok = [], fail = [], btn = $('#qGo'); if (btn) { btn.disabled = true; btn.textContent = '⏳ Atualizando…'; }
  let cotTxt = '';   // fora do try: o finally usa (antes ficava no bloco do try e o finally lançava ReferenceError)
  try {
    if (navigator.onLine === false) { if (manual) toast('Offline — mantendo o último cache'); return; }
    // 1) cotacoes.json do servidor (Yahoo via GitHub Actions, mesmo dominio, sem CORS/token). So vai para precoVivo/prev (nunca para o valuation).
    const cobertos = new Set();
    try {
      const cj = await getJSON('cotacoes.json?t=' + Date.now(), 10000);
      if (cj && cj.tesouro) TES_CAT = Object.keys(cj.tesouro);
      if (cj && cj.versao && Date.now() - new Date(cj.versao) < 36 * 3600 * 1000) {
        const tCj = Date.parse(cj.versao);
        if (cj.fx > 0) { if (!(S.fxEm > tCj)) { S.fx = cj.fx; S.fxEm = tCj; } cobertos.add('__fx'); ok.push('dólar'); }
        const b = S.ativos.find(a => a.ticker === 'BTC');
        if (b && !b.nota1 && cj.btcBRL > 0) { if (!(b.precoEm > tCj)) { b.preco = cj.btcBRL; b.precoEm = tCj; } cobertos.add('BTC'); ok.push('BTC'); }
        for (const a of S.ativos) {
          const q = cj.cotacoes && cj.cotacoes[a.ticker]; if (!q || !(q.p > 0) || (a.classe !== 'etfs' && a.classe !== 'acoes' && a.classe !== 'fiis')) continue;
          const em = instISO(q.t); if (vivoNovo(a, em)) { a.precoVivo = q.p; a.precoVivoEm = em; a.prev = q.prev > 0 ? q.prev : null; } cobertos.add(a.ticker); ok.push(a.ticker);
        }
        // Tesouro Direto: PU de venda oficial (Tesouro Transparente, base D-1) -> so precoVivo (patrimonio), sem variacao do dia
        for (const a of S.ativos.filter(k => k.classe === 'tesouro')) {
          const q = cj.tesouro && cj.tesouro[a.ticker]; if (!q || !(q.pu > 0)) continue;
          const emT = q.data ? q.data + 'T18:00:00-03:00' : null; if (vivoNovo(a, emT)) { a.precoVivo = q.pu; a.precoVivoEm = emT; a.prev = null; } cobertos.add(a.ticker); ok.push(a.ticker);
        }
        const d = new Date(cj.versao); cotTxt = 'cotações de ' + String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      }
    } catch (e) { /* sem cotacoes.json: segue para os fallbacks */ }
    try { let j; try { j = await getJSON('https://economia.awesomeapi.com.br/json/last/USD-BRL'); } catch (e) { j = await getJSON('https://economia.awesomeapi.com.br/last/USD-BRL'); } const fx = parseFloat(j.USDBRL.bid); if (!(fx > 0)) throw 0; S.fx = fx; S.fxEm = Date.now(); if (!ok.includes('dólar')) ok.push('dólar'); } catch (e) { if (!cobertos.has('__fx')) fail.push('dólar'); }   // dólar sempre direto da fonte (mais novo que o robô)
    const btc = S.ativos.find(a => a.ticker === 'BTC');
    if (btc && !btc.nota1) {   // Bitcoin negocia 24h: sempre direto da fonte
      try { let p; try { p = (await getJSON('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl')).bitcoin.brl; } catch (e) { p = parseFloat((await getJSON('https://economia.awesomeapi.com.br/json/last/BTC-BRL')).BTCBRL.bid); } if (!(p > 0)) throw 0; btc.preco = p; btc.precoEm = Date.now(); if (!ok.includes('BTC')) ok.push('BTC'); } catch (e) { if (!cobertos.has('BTC')) fail.push('BTC'); }
    }
    for (const a of S.ativos.filter(k => k.classe === 'etfs' && k.moeda === 'USD' && !cobertos.has(k.ticker))) {
      try {
        const j = await getJSON('https://corsproxy.io/?' + encodeURIComponent(`https://query1.finance.yahoo.com/v8/finance/chart/${a.ticker}`), 12000);
        const m = j.chart.result[0].meta, c = num(m.regularMarketPrice); if (!(c > 0)) throw 0;
        const emY = instISO(m.regularMarketTime); if (vivoNovo(a, emY)) { a.precoVivo = c; a.precoVivoEm = emY; const pv = num(m.chartPreviousClose ?? m.previousClose); a.prev = pv > 0 ? pv : null; } ok.push(a.ticker); // preço em US$; o saldo em R$ = qtd × US$ × USD-BRL (S.fx)
      } catch (e) {
        try { const t = await (await fetch(`https://stooq.com/q/l/?s=${a.ticker.toLowerCase()}.us&f=sd2t2ohlcv&h&e=csv`, { cache: 'no-store' })).text(); const c = parseFloat(t.split('\n')[1].split(',')[6]); if (!(c > 0)) throw 0; if (vivoNovo(a, null)) { a.precoVivo = c; a.precoVivoEm = null; } ok.push(a.ticker + ' (Stooq)'); } catch (e2) { fail.push(a.ticker + ' (manual)'); }
      }
    }
    const tok = S.settings.token;
    if (!tok) { const nc = S.ativos.filter(k => (k.classe === 'acoes' || k.classe === 'fiis') && !/\s/.test(k.ticker) && !cobertos.has(k.ticker)); if (nc.length) fail.push('B3 (' + nc.length + ' sem cotação; falta token Brapi em ⚙)'); }
    else {
      // com token a Brapi complementa (proventos/dividendos); preço ja vindo do cotacoes.json nao e sobrescrito
      const list = S.ativos.filter(k => (k.classe === 'acoes' || k.classe === 'fiis') && !/\s/.test(k.ticker)); let stop = null;
      for (let i = 0; i < list.length && !stop; i += 10) {
        if (i) await new Promise(r => setTimeout(r, 1200));
        const lote = list.slice(i, i + 10);
        try {
          const res = await brapiBatch(lote.map(a => a.ticker), tok), by = {}; res.forEach(q => by[String(q.symbol).toUpperCase()] = q);
          for (const a of lote) { const q = by[a.ticker.toUpperCase()]; try { if (!q) throw 0; if (cobertos.has(a.ticker)) { const pv0 = a.precoVivo, pe0 = a.precoVivoEm, pr0 = a.prev; aplicarQuote(a, q); a.precoVivo = pv0; a.precoVivoEm = pe0; a.prev = pr0; } else { const pv0 = a.precoVivo, pe0 = a.precoVivoEm, pr0 = a.prev; aplicarQuote(a, q); if (!vivoNovo({ precoVivoEm: pe0, vivoPiso: a.vivoPiso }, a.precoVivoEm)) { a.precoVivo = pv0; a.precoVivoEm = pe0; a.prev = pr0; } ok.push(a.ticker); } } catch (e) { fail.push(a.ticker); } }
        } catch (e) { if (e.message === 'limite' || e.message === 'token') stop = e.message; else lote.forEach(a => fail.push(a.ticker)); }
      }
      if (stop === 'limite') fail.push('limite da Brapi atingido — tente depois');
      if (stop === 'token') fail.push('token Brapi inválido');
    }
  } finally {
    atualizarPrecos.run = false;
    const msg = `${ok.length} atualizados` + (cotTxt ? ' · ' + cotTxt : '') + (fail.length ? ` · falhas: ${fail.slice(0, 6).join(', ')}${fail.length > 6 ? '…' : ''}` : '');
    if (ok.length) S.ultCot = { ts: new Date().toISOString(), msg }; else if (S.ultCot) S.ultCot.msg += ' (última tentativa falhou)';
    if (manual) changed(); else changedAuto();
    if (manual) toast(msg.slice(0, 140));
  }
}


// ───────────────────────── ENVIO AUTOMÁTICO AO COMITÊ ─────────────────────────
// Pareamento fica só neste aparelho, fora do estado S (não vai no backup): o canal no localStorage e a chave,
// não exportável, no IndexedDB. Só vale depois da confirmação do dono na tela.
const PAR_KEY = 'hpp_par';
let TES_CAT = [];   // títulos do Tesouro cotados (cotacoes.json): o robô cadastra sozinho
// base oficial ainda não carregada = não bloqueia (o robô confere); carregada e sem o ticker (nem título cotado) = o Comitê cadastra antes
const lancUp = x => String(x || '').toUpperCase();
const lancPrecisaCadastro = t => { const P = S.dados && S.dados.posOficial, u = lancUp(t); return !!(P && P.length) && !P.some(p => lancUp(p.ticker) === u) && !TES_CAT.some(x => lancUp(x) === u); };
// nome canonico: titulo do Tesouro digitado em maiusculas vira o nome do catalogo ("Tesouro IPCA+ 2035"); ativo ja conhecido mantem a grafia da base
const lancCanon = t => { const u = lancUp(t), a = S.ativos.find(k => lancUp(k.ticker) === u); return a ? a.ticker : (TES_CAT.find(x => lancUp(x) === u) || u); };
const envPar = () => { const p = lerLS(PAR_KEY, null); return p && p.topico && p.confirmado ? p : null; };
const idAleatorio = () => LancCanal.b64u(crypto.getRandomValues(new Uint8Array(12)));
function aparelhoId() { let a = lerLS('hpp_ap', null); if (!a) { a = idAleatorio(); gravarLS('hpp_ap', a); } return a; }
function cofre(modo, fn) {
  return new Promise((ok, falha) => {
    const ab = indexedDB.open('hpp-cofre', 1);
    ab.onupgradeneeded = () => ab.result.createObjectStore('k');
    ab.onerror = () => falha(ab.error);
    ab.onsuccess = () => {
      const db = ab.result, tx = db.transaction('k', modo), r = fn(tx.objectStore('k'));
      tx.oncomplete = () => { db.close(); ok(r.result); }; tx.onerror = tx.onabort = () => { db.close(); falha(tx.error); };
    };
  });
}
async function envParear(texto) {
  const p = LancCanal.lerPareamento(texto); if (!p) return toast('Link de pareamento inválido');
  if (!await LancCanal.identidadeConfere(p)) return void sheet('Link recusado', '<p><b>Este link NÃO é do Comitê.</b> Nada foi ativado e nada foi enviado.</p>');
  const atual = envPar();
  envEnviar.suspenso = true; // nada sai enquanto o dono não decide
  const el = sheet(atual ? 'Trocar o canal de envio?' : 'Ativar envio automático?',
    '<p>Seus lançamentos e o saldo de caixa passarão a ser enviados ao Comitê por este aparelho' + (atual ? ', por um canal novo no lugar do atual' : '') + '.</p><p><b>Confirme só se foi você que pediu este link ao Comitê.</b></p>',
    () => { envAtivar(p); });
  $('[data-save]', el).textContent = 'Ativar envio';
  $$('[data-x]', el).forEach(x => x.addEventListener('click', () => { envEnviar.suspenso = false; }));
}
async function envAtivar(p) {
  try {
    const k = await LancCanal.chaveLocal(p.chave);
    await cofre('readwrite', st => st.put(k, 'lanc'));
    if (!await cofre('readonly', st => st.get('lanc'))) throw new Error('chave não gravada');
    gravarLS(PAR_KEY, { topico: p.topico, confirmado: new Date().toISOString() });
    if (!envPar()) throw new Error('canal não gravado');
  } catch (e) { envEnviar.suspenso = false; return toast('Não consegui ativar neste navegador. Use o botão Copiar.'); }
  envEnviar.suspenso = false; S.envio = null; save(); renderTab(tab); toast('Envio automático ao Comitê ativado'); envEnviar();
}
let envGHon = false;   // só para a tela; a chave em si fica no cofre
async function envTokenGH() { let t = null; try { t = await cofre('readonly', st => st.get('gh')); } catch (e) {} const ok = LancCanal.tokenValido(t); if (ok !== envGHon) { envGHon = ok; setTimeout(envPintar, 0); } return ok ? t : null; }
function envConfigGH() {
  sheet('Envio pelo GitHub', `<p class="sm">Com a chave do GitHub, cada lançamento chega ao Comitê na hora: o app dispara o robô de lançamentos do próprio repositório, já com o lançamento cifrado.</p>
    <label>Cole aqui a chave (começa com github_pat_)<input id="lGhTok" type="password" autocomplete="off" spellcheck="false"></label>
    <p class="sm mut">A chave fica só neste aparelho. Nunca mande por mensagem a ninguém.</p>`, el => {
    const v = String($('#lGhTok', el).value || '').trim();
    if (!LancCanal.tokenValido(v)) return void toast('Chave inválida: precisa começar com github_pat_');
    cofre('readwrite', st => st.put(v, 'gh')).then(() => { envGHon = true; S.envioGHerro = null; toast('Envio pelo GitHub ativado'); renderTab(tab); envEnviar(); }, () => toast('Não consegui gravar a chave neste navegador'));
  });
}
async function envDesligarGH() {
  if (!confirm('Tirar a chave do GitHub deste aparelho?')) return;
  let ok = false;
  try { await cofre('readwrite', st => st.delete('gh')); ok = !(await cofre('readonly', st => st.get('gh'))); } catch (e) {}
  envGHon = !ok; toast(ok ? 'Chave do GitHub removida deste aparelho. Apague também no GitHub (Settings → Developer settings → Tokens).' : 'Não consegui apagar a chave deste aparelho: tente de novo e apague também no GitHub.'); renderTab(tab);
}
async function envDesconectar() {
  if (!confirm('Desligar o envio automático neste aparelho?')) return;
  try { localStorage.removeItem(PAR_KEY); await cofre('readwrite', st => st.delete('lanc')); await cofre('readwrite', st => st.delete('gh')); } catch (e) {}
  S.envio = null; save(); renderTab(tab); toast('Envio automático desligado');
}
function envDoEndereco() {
  if (!/^#par=/.test(location.hash)) return;
  const h = location.hash; history.replaceState(null, '', location.pathname + location.search); // apaga o segredo da barra
  envParear(h);
}
function envColarLink() {
  sheet('Ativar envio automático', '<label>Cole aqui o link de pareamento<input id="lParTxt" type="password" autocomplete="off"></label>', el => {
    const v = $('#lParTxt', el).value; setTimeout(() => envParear(v), 250); // abre a confirmação depois que esta folha fechar
  });
}
// só some na hora se nunca pôde ter saído deste aparelho; senão fica pendente até a base oficial confirmar ou conciliar
function lancDesfazer(o, quieto) {
  (S.lancCancel = S.lancCancel || []).push({ id: o.id, em: new Date().toISOString() });
  const saiu = !!(o.enviada || o.copiado || envPar());
  if (saiu) o.cancelando = true; else S.ops = S.ops.filter(k => k.id !== o.id);
  lancRefazer(); changed(); if (!quieto) toast(saiu ? 'Cancelamento pendente — aguardando o Comitê' : 'Lançamento desfeito'); envEnviar();
}
// versão anterior guardava a chave legível no localStorage: apagar. O que estava pendente pode já ter sido enviado.
function envLimparLegado() {
  const p = lerLS(PAR_KEY, null); if (!p || (p.confirmado && !p.chave)) return;
  if (p.chave) lancPend().forEach(o => { o.enviada = true; });
  try { localStorage.removeItem(PAR_KEY); } catch (e) {}
  S.envio = null; save();
}
// caixa informado que a base oficial ainda não decidiu
function envCaixaPend() { const c = S.settings.caixaReal; return c && c.cid && !caixaDecisao(c) ? c : null; }
const envCaixaDados = c => ({ valor: c.valor, em: c.em, ts: c.ts, base: c.base, rev: c.rev, ap: c.ap, cid: c.cid });
// cancelamentos ainda não confirmados pela base oficial (sem prazo para expirar)
function envCancelados() { return (S.lancCancel || []).map(c => c.id); }
async function envEnviar() {
  const par = envPar(); if (!par || envEnviar.suspenso) return;
  if (envEnviar.run) { envEnviar.denovo = true; return; }
  const P = lancPend().filter(o => !o.erro && !lancPrecisaCadastro(o.ticker)), cx = envCaixaPend(), canc = envCancelados();   // ativo novo fora do radar: o Comitê cadastra antes (um item recusado barraria o lote todo)
  if (!P.length && !cx && !canc.length) { envPintar(); return; }
  envEnviar.run = true;
  const agora = new Date().toISOString();
  try {
    const chave = await cofre('readonly', st => st.get('lanc'));
    if (!chave) throw new Error('sem chave');
    // marca "pode já ter sido enviada" gravada ANTES do POST; se não gravar, não envia
    P.forEach(o => { o.enviada = true; });
    localStorage.setItem(KEY, JSON.stringify(S));
    const gh = await envTokenGH(), envia = gh ? (b, p) => LancCanal.enviarGitHub(b, p, gh).catch(e => { if (e && (e.status === 401 || e.status === 403 || e.status === 404)) S.envioGHerro = e.status; throw e; }) : LancCanal.enviar;
    await envia({
      enviadoEm: agora, cancelados: canc, ...(cx ? { caixa: envCaixaDados(cx) } : {}),
      ops: P.map(o => ({ id: o.id, ticker: o.ticker, tipo: o.tipo, data: o.data, qtd: o.qtd, preco: o.preco, taxas: o.taxas || 0, criadoEm: o.criadoEm, ...(o.classe ? { classe: o.classe } : {}), ...(o.moeda ? { moeda: o.moeda } : {}), ...(o.substitui ? { substitui: o.substitui, ...(Array.isArray(o.cadeia) && o.cadeia.length && !o.origemDesconhecida ? { cadeia: o.cadeia } : {}) } : {}) }))
    }, { topico: par.topico, chave });
    const antes = (S.envio && S.envio.ids) || {}, ids = {};
    for (const o of P) ids[o.id] = antes[o.id] || agora;
    S.envio = { em: agora, ids, cid: cx ? cx.cid : null, desde: (S.envio && S.envio.desde) || agora, erro: false, via: gh ? 'github' : 'ntfy' }; S.envioGHerro = null;
  } catch (e) { S.envio = { ...(S.envio || {}), erro: true }; } // sem alarde: tenta de novo ao abrir ou quando a conexão voltar
  envEnviar.run = false; save(); envPintar();
  if (envEnviar.denovo) { envEnviar.denovo = false; return envEnviar(); }
}
const envHora = iso => new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
const envFoi = id => !!(S.envio && S.envio.ids && S.envio.ids[id]);
function envMarca(id) {
  const t = !envPar() ? 'pendente de envio ao Comitê' : envFoi(id) ? 'enviado ao Comitê — aguardando aplicação' : 'ainda não enviado';
  return '<span style="color:var(--warn)">● ' + t + '</span>';
}
function envStatus() {
  const P = lancPend().filter(o => !o.erro), cx = envCaixaPend(), canc = envCancelados(), e = S.envio;
  if (P.length || cx || canc.length) {
    if (S.envioGHerro) return 'A chave do GitHub foi recusada (vencida ou sem permissão): troque a chave';
    if (e && e.erro) return 'Sem conexão — envio quando abrir de novo';
    if (!e || !e.em || !P.every(o => envFoi(o.id)) || (cx && e.cid !== cx.cid)) return 'Enviando ao Comitê…';
    return `Enviado ao Comitê às ${envHora(e.em)}${e.via === 'github' ? ' pelo GitHub' : ''} — aguardando ` + (canc.length ? 'confirmação' : 'aplicação') + (Date.now() - Date.parse(e.desde) > 3 * 3600e3 ? ' (passou do prazo normal: avise o Comitê)' : '');
  }
  if (e) delete e.desde;
  return e && e.em ? 'Confirmado pela base oficial' : 'Envio automático ao Comitê ativado';
}
function envAvisoCaixa() {
  const c = S.settings.caixaReal;
  return caixaDecisao(c) === 'conflito' ? `<p class="sm" style="margin:8px 0 0;color:var(--bad)"><b>Caixa de ${brl(c.valor)} NÃO aplicado:</b> a base oficial mudou depois que você digitou (hoje: ${brl(caixaServidor())}). Confira o saldo e informe de novo.</p>` : '';
}
function envRodape() {
  const temPend = lancPend().length || envCaixaPend() || envCancelados().length;
  if (envPar()) return envAvisoCaixa() + `<p class="sm" style="margin:8px 0 0"><b>${envStatus()}</b>${temPend ? ' <a href="#" id="lCopy" class="mut" style="font-size:12px">copiar (reserva)</a>' : ''} <a href="#" id="lOff" class="mut" style="font-size:12px">desconectar</a></p><p class="sm" style="margin:4px 0 0">${envGHon ? '✓ Envio na hora pelo GitHub <a href="#" id="lGhOff" class="mut" style="font-size:12px">tirar a chave</a>' : '<a href="#" id="lGh">Ativar envio na hora (chave do GitHub)</a>'}</p>`;
  return envAvisoCaixa() + (temPend ? `<button class="btn ghost block" id="lCopy" style="margin-top:8px">${svgI('copy')} Copiar lançamentos para o Comitê</button>` : '') +
    '<p class="sm" style="margin:8px 0 0"><a href="#" id="lPar" class="mut">Tenho o link de pareamento (envio automático)</a></p>';
}
function envPintar() {
  const le = $('.lanc-env'); if (le) { le.innerHTML = envRodape(); lancBind(); }
  const cards = $$('.lanc-card'); if (!cards.length) return;
  cards.forEach(el => { el.outerHTML = lancCard(); }); lancBind();
}


// ───────────────────────── AVISO DO PRÓPRIO APP (Web Push; pedido do dono, 28/12/2026) ─────────────────────────
// O celular se inscreve no serviço de push do navegador; o pedido sai cifrado com a chave do canal (cofre) e vai pela
// Action push_inscricao.yml (mesma chave do GitHub dos lançamentos). Os robôs (resultados.yml) mandam o aviso com a análise.
let resAlvo = null, resTodos = false;
const PUSH_KEY = 'hpp_push';
const pushSuporte = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const pushHash = async t => LancCanal.b64u(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))).slice(0, 16);
function pushCard() {
  const st = lerLS(PUSH_KEY, null), sem = [];
  if (!pushSuporte()) sem.push('este navegador não recebe aviso de app (no iPhone: instale pelo Safari em "Adicionar à Tela de Início" e abra pelo ícone)');
  if (!LancCanal.VAPID_PUB) sem.push('falta o Comitê gravar a chave de envio dos avisos');
  if (!envPar()) sem.push('falta ativar o envio automático ao Comitê (link de pareamento)');
  if (!envGHon) sem.push('falta a chave do GitHub neste aparelho (aba Lançamentos)');
  const lig = st && st.ligado && !sem.length;
  return `<div class="card"><h2>Avisos do app (relatórios e análises)</h2>
    <p class="sm mut">Status: <b>${lig ? '✅ ligados neste celular' + (st.em ? ' desde ' + esc(dISO(st.em)) : '') : sem.length ? 'ainda não dá para ligar' : 'desligados'}</b></p>
    ${sem.length ? `<ul class="sm">${sem.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    <div class="row"><button class="btn" id="pOn"${sem.length ? ' disabled' : ''}>${svgI('bell')} ${lig ? 'Ligar de novo' : 'Ligar avisos do app'}</button>${lig ? '<button class="btn ghost" id="pTest">Testar</button><button class="btn ghost" id="pOff">Desligar</button>' : ''}</div>
    <p class="sm mut">O aviso chega mesmo com o app fechado: relatório gerencial, resultado e comunicado assim que saem, e a análise do especialista quando fica pronta. Tocar no aviso abre o item em Alertas › Resultados. Enquanto você não confirmar que chegou, o aviso pelo ntfy continua de reserva.</p></div>`;
}
function pushLigarBotoes() {
  const on = $('#pOn'), t = $('#pTest'), off = $('#pOff');
  if (on) on.onclick = () => pushLigar(true); if (t) t.onclick = () => pushPedir('teste'); if (off) off.onclick = pushDesligar;
}
async function pushPedir(acao, sub) {
  const chave = await cofre('readonly', st => st.get('lanc')), gh = await envTokenGH();
  if (!chave || !gh) throw new Error('canal');
  await LancCanal.pedirPush({ acao, aparelho: aparelhoId(), em: new Date().toISOString(), ...(sub ? { sub } : {}) }, chave, gh);
  if (acao === 'teste') toast('Pedido de teste enviado: o aviso chega em cerca de 1 minuto');
}
async function pushLigar(manual) {
  try {
    if (Notification.permission !== 'granted' && (!manual || await Notification.requestPermission() !== 'granted')) return manual && toast('Sem permissão de notificação: libere nas configurações do site');
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: LancCanal.deb64u(LancCanal.VAPID_PUB) });
    const j = sub.toJSON(), h = await pushHash(j.endpoint), st = lerLS(PUSH_KEY, null);
    if (!manual && st && st.h === h) return;   // nada mudou: não reenvia
    await pushPedir('inscrever', { endpoint: j.endpoint, keys: j.keys });
    gravarLS(PUSH_KEY, { ligado: true, h, em: new Date().toISOString() });
    if (manual) { toast('Pedido enviado: em cerca de 1 minuto chega um aviso de confirmação'); renderTab(tab); }
  } catch (e) { if (manual) toast(e && e.message === 'canal' ? 'Falta o pareamento ou a chave do GitHub neste aparelho' : 'Não consegui ligar os avisos neste navegador'); }
}
async function pushDesligar() {
  if (!confirm('Desligar os avisos do app neste celular?')) return;
  try { const reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription(); if (sub) await sub.unsubscribe(); await pushPedir('cancelar'); } catch (e) {}
  gravarLS(PUSH_KEY, { ligado: false, em: new Date().toISOString() }); renderTab(tab); toast('Avisos do app desligados neste celular');
}
// ao abrir: se o navegador trocou a inscrição (acontece), manda a nova sozinho
function pushConferir() { const st = lerLS(PUSH_KEY, null); if (st && st.ligado && pushSuporte() && LancCanal.VAPID_PUB && Notification.permission === 'granted') pushLigar(false); }
// avisos recebidos pelo celular (sw.js guarda em 'hpp-data' -> '/__avisos'); o toque na notificacao abre o texto inteiro aqui (dono, 29/12/2026)
let AVISOS_REC = [];
async function avisosRecebidos() { try { const c = await caches.open('hpp-data'), x = await c.match('/__avisos'), l = x ? await x.json() : []; AVISOS_REC = Array.isArray(l) ? l.filter(a => a && a.id).sort((p, q) => String(q.em || '').localeCompare(String(p.em || ''))) : []; } catch (e) { AVISOS_REC = []; } return AVISOS_REC; }
const quandoBR = iso => { try { return new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };
function abrirAviso(id) {
  const a = AVISOS_REC.find(x => x.id === id);
  const el = sheet(a ? a.t : 'Aviso', a ? `<div class="sm mut" style="margin-bottom:6px">Recebido em ${esc(quandoBR(a.em))}</div><div style="white-space:pre-wrap;line-height:1.5">${esc(a.d)}</div>${/^#resultado=/.test(a.hash || '') ? '<button class="btn ghost block" data-avres style="margin-top:10px">Ver em Resultados ›</button>' : ''}`
    : '<p>Este aviso não ficou guardado neste aparelho (chegou antes da versão nova do app). Os avisos mais novos aparecem no topo da aba Alertas.</p>');
  const b = $('[data-avres]', el); if (b) b.onclick = () => { $('[data-x]', el).click(); setTimeout(() => abrirDoEndereco(a.hash), 220); };
}
// toque no aviso: #aviso=<id> abre o aviso inteiro; #resultado=<id> abre Alertas › Resultados com o item aberto
function abrirDoEndereco(hash) {
  const av = /^#aviso=([^&]+)$/.exec(hash || location.hash);
  if (av) {
    if (!hash) history.replaceState(null, '', location.pathname + location.search);
    let id; try { id = decodeURIComponent(av[1]); } catch (e) { return; }
    go(4); avisosRecebidos().then(() => { renderTab(4); abrirAviso(id); });
    return;
  }
  const m = /^#resultado=([^&]+)$/.exec(hash || location.hash); if (!m) return;
  if (!hash) history.replaceState(null, '', location.pathname + location.search);
  try { resAlvo = decodeURIComponent(m[1]); } catch (e) { return; }
  go(4);
  const mostrar = () => { const el = [...document.querySelectorAll('[data-rid]')].find(x => x.dataset.rid === resAlvo); if (el) { el.open = true; el.scrollIntoView({ block: 'start' }); } };
  carregarResultados().finally(() => { renderTab(4); setTimeout(mostrar, 60); });
}

// ───────────────────────── INIT ─────────────────────────
function init() {
  S = load(); S.settings = { ...seed().settings, ...S.settings }; S.custom = S.custom || []; S.proventos = S.proventos || []; S.eventos = S.eventos || [];
  S.ativos.forEach(a => { for (const [k, v] of Object.entries({ pm: null, prev: null, pvpAuto: null, bazin: null, graham: null, justo: null, dy: null })) if (a[k] === undefined) a[k] = v; if (!a.divs) a.divs = []; }); S.notified = S.notified || {}; S.lembretes = S.lembretes || [];
  migrarAvisosLegados(); save();
  envLimparLegado();
  envDoEndereco(); envTokenGH();
  window.addEventListener('hashchange', () => { envDoEndereco(); if (/^#(resultado|aviso)=/.test(location.hash)) return abrirDoEndereco(); renderTab(tab); envEnviar(); });
  window.addEventListener('online', () => envEnviar());
  aplicarTema(); if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => aplicarTema());
  buildNav(); $('#gear').onclick = configurar;
  let t = 0; try { t = +localStorage.getItem('hpp_tab') || 0; } catch (e) {}
  go(clamp(t, 0, 4)); refreshHeader();
  if (navigator.serviceWorker) {
    navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(pushAlertsToSW).then(pushConferir).catch(() => {});
    navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.type === 'abrir') abrirDoEndereco(String(e.data.hash || '')); });
  }
  if (/^#(resultado|aviso)=/.test(location.hash)) setTimeout(() => abrirDoEndereco(), 300);
  // proventos_eventos.json primeiro (migração silenciosa) e só depois os avisos do sistema; reavalia quando dados novos chegam
  carregarProventos(false).finally(() => setTimeout(alertasAoAbrir, 800));
  carregarResultados(); carregarHistorico();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && Date.now() - RSts > 5 * 60 * 1000) carregarResultados(); });
  // ao voltar para o app: busca a base oficial (para mostrar "Aplicado") e reenvia o que ainda estiver pendente
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && envPar() && Date.now() - (init.volta || 0) > 10 * 60 * 1000) { init.volta = Date.now(); carregarDados(false).finally(() => envEnviar()); } });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && Date.now() - PEts > 5 * 60 * 1000) carregarProventos(false).then(alertasAoAbrir); });
  carregarOportunidade();
  carregarDados(false).finally(() => { envEnviar(); alertasAoAbrir(); if (!S.ultCot || Date.now() - new Date(S.ultCot.ts) > 5 * 60 * 1000) setTimeout(() => atualizarPrecos(false), 1500); });
  carregarPerfis();
  window.addEventListener('online', carregarPerfis);
  window.addEventListener('online', () => { if (FIX_EST === 'falhou') { FIX_EST = 'nao'; carregarFix(); } });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') carregarPerfis(); });
  // com o app aberto: a cada 5 min (o robô das cotações publica a cada 10 min no pregão; dólar e Bitcoin vêm direto da fonte)
  setInterval(() => { if (document.visibilityState === 'visible' && navigator.onLine !== false) atualizarPrecos(false); }, 5 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && (!S.ultCot || Date.now() - new Date(S.ultCot.ts) > 2 * 60 * 1000)) atualizarPrecos(false); });
  // puxar a tela para baixo no topo = atualizar
  { let y0 = null; window.addEventListener('touchstart', e => { y0 = window.scrollY <= 0 && !($('#sheet') && !$('#sheet').hidden) && ![...document.querySelectorAll('.addpg')].some(p => !p.hidden && p.getClientRects().length && getComputedStyle(p).display !== 'none' && getComputedStyle(p).visibility !== 'hidden') ? e.touches[0].clientY : null; }, { passive: true });
    window.addEventListener('touchend', e => { if (y0 != null && e.changedTouches[0].clientY - y0 > 90) { toast('Atualizando cotações…'); atualizarPrecos(true); } y0 = null; }, { passive: true }); }
  if (S.settings.url) { sincronizar(false); setInterval(() => sincronizar(false), 15 * 60 * 1000); }
  window.__hpp = { get S() { return S; }, get PE() { return PE; }, resumo, plan, gerarAlertas, relatorio, carregarDados, carregarProventos };
}
init();
})();
