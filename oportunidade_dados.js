'use strict';
/* oportunidade_dados.js - dado de OPORTUNIDADE que o navegador nao calcula (Prumo, 29/12/2026, ordem do CEO).
 * Le fundamentos/<T>.json (CVM: lucro dos controladores por trimestre) e cotacoes_longas.json (fechamento mensal)
 * e grava oportunidade.json, lido pelo app e pela simulacao e entregue ao motor_aporte.js em inp.oportunidade.
 *
 * Por acao: lucro dos controladores dos ultimos 4 trimestres x os 4 anteriores (mesma janela de 12 meses, trimestres seguidos),
 * EBIT na mesma janela (filtro contra ganho nao recorrente: a CVM nao separa o recorrente), fechamento de 12 meses atras
 * (cotacao e ajustado por proventos). O motor so completa com o preco ao vivo. Sem dado = sem campo (nunca estimado).
 * Ajuste oficial opcional: oportunidade_ajustes.json -> { "TICKER": { lucroRecorrenteAtual, lucroRecorrenteAnterior, janela, fonte, pagina,
 *   ultimoTrimestreVar, acoesFator, fatorForca, motivoFator } } (release da empresa; prevalece sobre a CVM e marca fonte).
 *   Nomes antigos lucroRecorrente12m / lucroRecorrenteAnterior12m continuam valendo. janela = periodo comparado (ex.: '9M26 x 9M25', quando o 4T25
 *   recorrente nao esta nos relatorios lidos: nunca estimado). acoesFator = acoes medias do periodo atual / do anterior (lucro por acao).
 *   fatorForca (0-1) corta a forca da boca de jacare (ex.: credito de banco piorando) e motivoFator diz por que.
 *   janelaMeses = 12 e obrigatorio (Fase 5): sem ele (ex.: 9M26 x 9M25) o ajuste NAO vale e a CVM (4 trimestres x 4) volta a ser a base.
 *   fiis: { TICKER: { coberturaRecorrente (%), base, fonte, pagina } } = cobertura do rendimento pelo resultado RECORRENTE oficial; null = sem dado.
 * Uso: node oportunidade_dados.js
 */
const fs = require('fs'), path = require('path');
const R = __dirname;
const lerJson = (p, pad) => { try { return JSON.parse(fs.readFileSync(path.join(R, p), 'utf8')); } catch (e) { return pad; } };
const v = o => (o && o.v != null && isFinite(o.v)) ? +o.v : null;
const soma = xs => xs.some(x => x == null) ? null : xs.reduce((s, x) => s + x, 0);
const diasEntre = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);

function mesMenos12(m) { const [y, mm] = m.split('-'); return (+y - 1) + '-' + mm; }

function janela(f) {
  const q = (f.trimestres || []).slice().sort((a, b) => a.dtFim < b.dtFim ? -1 : 1);
  if (q.length < 8) return { erro: 'menos de 8 trimestres na CVM' };
  const at = q.slice(-4), an = q.slice(-8, -4);
  // trimestres seguidos: cada um comeca ~1 dia depois do fim do anterior (tolerancia 5 dias)
  const seg = arr => arr.every((t, i) => i === 0 || Math.abs(diasEntre(arr[i - 1].dtFim, t.inicio) - 1) <= 5);
  if (!seg(q.slice(-8))) return { erro: 'trimestres nao seguidos (buraco na CVM)' };
  return { at, an };
}

function porAcao(t, f, cot, ajustes) {
  const j = janela(f);
  const out = { dtFim: null };
  if (j.erro) return { erro: j.erro };
  const dtFim = j.at[3].dtFim; out.dtFim = dtFim;
  let la = soma(j.at.map(x => v(x.lucroControladores))), lp = soma(j.an.map(x => v(x.lucroControladores)));
  const ea = soma(j.at.map(x => v(x.ebit))), ep = soma(j.an.map(x => v(x.ebit)));
  // conferencia com o 12m oficial calculado pelo fundamentos.js
  const ttm = v(f.ttm && f.ttm.lucroControladores);
  if (ttm != null && la != null && f.ttm.dtFim === dtFim && Math.abs(la - ttm) > Math.max(1e6, Math.abs(ttm) * 0.01)) out.aviso = 'soma dos 4 trimestres difere do 12m da CVM (' + la + ' x ' + ttm + ')';
  let fonteLucro = 'CVM (DFP/ITR): lucro dos controladores, 4 trimestres ate ' + dtFim + ' x 4 anteriores';
  const aj = ajustes[t];
  let recorrente = false, janelaTxt = '4 trimestres x 4 anteriores';
  const ajA = aj && (aj.lucroRecorrenteAtual != null ? aj.lucroRecorrenteAtual : aj.lucroRecorrente12m), ajP = aj && (aj.lucroRecorrenteAnterior != null ? aj.lucroRecorrenteAnterior : aj.lucroRecorrenteAnterior12m);
  // janela de 12 meses OBRIGATORIA (ordem do CEO, Fase 5): 9M x 9M ou menos fica gravada, mas nao vale como lucro recorrente
  const mesesJ = aj && aj.janelaMeses != null ? +aj.janelaMeses : null;
  if (aj && ajA != null && ajP != null && aj.fonte && mesesJ !== 12) out.ajusteIgnorado = 'ajuste oficial de ' + (aj.janela || '?') + ' (' + (mesesJ == null ? 'janelaMeses nao informada' : mesesJ + ' meses') + ') nao cobre 12 meses contra 12 meses: nao vale como boca de jacare';
  // janela parcial nao dispara, mas VETA: se o recorrente da janela parcial nao mostra alta (por acao, quando ha fator), a alta da CVM nao e confirmada
  if (out.ajusteIgnorado) { const fa0 = aj.acoesFator > 0 ? +aj.acoesFator : 1; out.vetoParcial = { variacao: +((ajA / ajP) / fa0 - 1).toFixed(4), janela: aj.janela || null, fonte: aj.fonte + (aj.pagina ? ' | ' + aj.pagina : '') }; }
  else if (aj && ajA != null && ajP != null && aj.fonte) { la = +ajA; lp = +ajP; fonteLucro = aj.fonte + (aj.pagina ? ' | ' + aj.pagina : ''); recorrente = true; if (aj.janela) janelaTxt = aj.janela; }
  out.lucro = { atual: la, anterior: lp, fonte: fonteLucro, recorrenteOficial: recorrente, janela: janelaTxt };
  out.lucro.variacao = (la != null && lp != null && lp > 0) ? +(la / lp - 1).toFixed(4) : null;
  // por acao: emissao/diluicao no periodo (so com o fator oficial gravado em oportunidade_ajustes.json)
  const fa = recorrente && aj.acoesFator > 0 ? +aj.acoesFator : null;
  if (fa && out.lucro.variacao != null) { out.lucro.acoesFator = fa; out.lucro.variacaoPorAcao = +((1 + out.lucro.variacao) / fa - 1).toFixed(4); }
  // ultimo trimestre contra o mesmo trimestre do ano anterior (o sinal de 12 meses olha para tras: ultimo trimestre negativo = empresa acabou de piorar)
  const q8 = (f.trimestres || []).slice().sort((a, b) => a.dtFim < b.dtFim ? -1 : 1);
  let ult = null;
  if (recorrente && aj.ultimoTrimestreVar != null) ult = { variacao: +aj.ultimoTrimestreVar, fonte: 'release (recorrente): ' + (aj.fonte || '') };
  else if (q8.length >= 5) { const u = v(q8[q8.length - 1].lucroControladores), p = v(q8[q8.length - 5].lucroControladores); if (u != null && p != null && p > 0) ult = { atual: u, anterior: p, variacao: +(u / p - 1).toFixed(4), fonte: 'CVM: ultimo trimestre x mesmo trimestre do ano anterior' }; }
  if (ult) out.lucro.ultimoTrimestre = ult;
  if (recorrente && aj.fatorForca != null && aj.fatorForca < 1) out.lucro.penalidade = { fator: +aj.fatorForca, motivo: aj.motivoFator || 'ajuste oficial' };
  if (out.vetoParcial) out.lucro.vetoParcial = out.vetoParcial;
  out.ebit = (ea != null && ep != null) ? { atual: ea, anterior: ep, variacao: ep > 0 ? +(ea / ep - 1).toFixed(4) : null } : null;
  // cotacao: mes corrente (parcial) x mesmo mes do ano anterior
  const mes = cot.mesParcial, m12 = mesMenos12(mes), s = (cot.acoes || {})[t] || {};
  if (s[m12] && s[mes] && s[m12].c > 0) {
    out.cotacao = { mes12: m12, c12: s[m12].c, a12: s[m12].a, mesAgora: mes, cAgora: s[mes].c, aAgora: s[mes].a,
      variacao: +(s[mes].c / s[m12].c - 1).toFixed(4), variacaoAjustada: (s[m12].a > 0 && s[mes].a > 0) ? +(s[mes].a / s[m12].a - 1).toFixed(4) : null,
      fonte: 'Yahoo Finance (cotacoes_longas.json, fechamento mensal)' };
  }
  return out;
}

function gerar() {
  const cot = lerJson('cotacoes_longas.json', null);
  if (!cot) throw new Error('cotacoes_longas.json ausente');
  const ajustes = lerJson('oportunidade_ajustes.json', {});
  const ativos = {}, fora = {};
  for (const t of Object.keys(cot.acoes || {})) {
    const f = lerJson('fundamentos/' + t + '.json', null);
    if (!f) { fora[t] = 'sem fundamentos/' + t + '.json'; continue; }
    const r = porAcao(t, f, cot, ajustes);
    if (r.erro) fora[t] = r.erro; else ativos[t] = r;
  }
  const fiis = {}; for (const [t, x] of Object.entries(ajustes.fiis || {})) fiis[t] = x;
  const o = { versao: new Date().toISOString(), descricao: 'Dado de oportunidade (lucro 12m x cotacao 12m) para o motor de aporte. Sem dado = fora; nada estimado.', cotacoesDe: cot.versao, ativos, fiis, fora };
  return o;
}

if (require.main === module) {
  const o = gerar();
  fs.writeFileSync(path.join(R, 'oportunidade.json'), JSON.stringify(o, null, 1) + '\n', 'utf8');
  for (const t of Object.keys(o.ativos)) { const a = o.ativos[t]; console.log(t.padEnd(6), 'lucro', a.lucro.variacao == null ? 'n/d' : (a.lucro.variacao * 100).toFixed(1) + '%', '| ebit', a.ebit && a.ebit.variacao != null ? (a.ebit.variacao * 100).toFixed(1) + '%' : 'n/d', '| cot12m', a.cotacao ? (a.cotacao.variacao * 100).toFixed(1) + '%' : 'n/d', a.aviso ? '| ' + a.aviso : ''); }
  if (Object.keys(o.fora).length) console.log('fora:', o.fora);
}
module.exports = { gerar, porAcao, janela };
