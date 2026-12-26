#!/usr/bin/env node
'use strict';
// historico_proventos_ajuste.js - valor ajustado dos proventos a desdobramentos/bonificacoes (pedido do dono, 26/12/2026).
//   node historico_proventos_ajuste.js [TICKER...]      (le e regrava proventos_historico.json)
// Fonte dos eventos societarios: B3, Empresas Listadas (lista oficial de eventos do ISIN: desdobramento, grupamento, bonificacao, incorporacao),
// a mesma consulta usada pelo proventos_fontes.js, com data de leitura. Gravados em ri.eventosSocietarios { TICKER: [ { data, aprovadoEm, tipo, percentualB3, fator, fonte } ] }.
// Conta: fator = multiplicador da quantidade de acoes/cotas (desdobramento e bonificacao: 1 + percentual/100; ex. B3 "100" = 2:1, "900" = 10:1, "10" = +10%).
//   Em cada evento de provento:  fatorAjuste = produto dos fatores dos eventos com data >= data-com do provento;   valorAjustado = valor / fatorAjuste (por acao/cota DE HOJE).
// Regras de seguranca (nunca estimar):
//   - provento sem data-com (RI sem essa coluna): so ajusta quando a ordem em relacao ao evento e CERTA: pago antes do evento (pagamento < data do evento) = anterior;
//     aprovado depois do evento = posterior; no meio = valorAjustado null ("ambiguo").
//   - evento que nao e desdobramento/bonificacao (grupamento, incorporacao...) no periodo: valorAjustado null dos proventos antes dele (nao ha conta oficial simples).
//   - consulta da B3 falhou, ou pista nao oficial (Yahoo): valorAjustado null. O mapa ignora aquele ano (resumoPorAno[ano].totalAjustado so existe se todos os eventos do ano tem valorAjustado).
const fs = require('fs'), path = require('path');
const P = require('./proventos_fontes.js');
const DIR = __dirname, UA = 'HoldingPP-historico-proventos/1.0 (leitura de dados publicos; uso pessoal)';
const ANO_INI = 2021;
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64');
const iso = s => P.isoBR(s);
const num = s => P.num(s);
const rnd = (v, d = 8) => Math.round(v * 10 ** d) / 10 ** d;

// eventos societarios do ISIN (a partir de 2021) a partir da lista bruta da B3
function eventosDaB3(linhas, isin, link, lidoEm) {
  const out = [];
  for (const d of linhas || []) {
    if (String(d.isinCode || '').trim() !== isin) continue;
    const data = iso(d.lastDatePrior); if (!data || data < `${ANO_INI}-01-01`) continue;
    const label = String(d.label || '').toUpperCase(), pct = num(d.factor);
    const tipo = /DESDOBR/.test(label) ? 'desdobramento' : /BONIF/.test(label) ? 'bonificacao' : /GRUPAM/.test(label) ? 'grupamento' : /INCORP/.test(label) ? 'incorporacao' : /CISAO|CIS.O/.test(label) ? 'cisao' : label.toLowerCase();
    const fator = (tipo === 'desdobramento' || tipo === 'bonificacao') && pct > 0 ? rnd(1 + pct / 100, 10) : null;
    out.push({ data, aprovadoEm: iso(d.approvedOn), tipo, rotuloB3: d.label, percentualB3: pct, fator, fonte: { nome: 'B3 - Empresas Listadas (eventos societarios do ISIN)', oficial: true, link, lidoEm } });
  }
  return out.sort((a, b) => a.data.localeCompare(b.data));
}
// aplica a um evento de provento: { fatorAjuste, valorAjustado, obs }
function ajustarEvento(e, evs, hoje) {
  if (!e.fonte || e.fonte.oficial !== true) return { fatorAjuste: null, valorAjustado: null, ajusteObs: 'pista nao oficial (Yahoo): sem confirmacao oficial do ajuste' };
  const ref = e.dataCom || null;
  let f = 1; const usados = [];
  for (const s of evs) {
    if (s.data > hoje) continue;
    let antes;   // provento anterior ao evento (pago por acao ANTIGA)?
    if (ref) antes = ref <= s.data;
    else if (e.pagamento && e.pagamento < s.data) antes = true;
    else if (e.aprovadoEm && e.aprovadoEm > s.data) antes = false;
    else return { fatorAjuste: null, valorAjustado: null, ajusteObs: `sem data-com e a ordem em relacao ao ${s.tipo} de ${s.data} nao e certa (aprovado ${e.aprovadoEm || '?'}, pago ${e.pagamento || '?'})` };
    if (!antes) continue;
    if (s.fator == null) { if (s.tipo === 'incorporacao' || s.tipo === 'cisao') continue; return { fatorAjuste: null, valorAjustado: null, ajusteObs: `${s.tipo} de ${s.data} sem conta oficial simples` }; }
    f = rnd(f * s.fator, 10); usados.push(`${s.tipo} ${s.data} x${s.fator}`);
  }
  return { fatorAjuste: f, valorAjustado: rnd(e.valor / f), ajusteObs: usados.length ? usados.join(' + ') : 'nenhum desdobramento/bonificacao depois deste provento' };
}
async function eventosSocietarios(ctx, ticker, c, classe) {
  const lidoEm = new Date().toISOString();
  const url = classe === 'fiis' ? 'https://sistemaswebb3-listados.b3.com.br/fundsProxy/fundsCall/GetListedSupplementFunds/' + b64({ identifierFund: c.emissor, typeFund: 7 })
    : 'https://sistemaswebb3-listados.b3.com.br/listedCompaniesProxy/CompanyCall/GetListedSupplementCompany/' + b64({ issuingCompany: c.emissor, language: 'pt-br' });
  const j = P.jsonB3(await P.req(ctx, 'b3', url, { timeoutMs: 40000 })), s = Array.isArray(j) ? j[0] : j;
  if (!s || !Array.isArray(s.stockDividends)) throw new Error('B3: resposta sem stockDividends');
  const link = 'https://sistemaswebb3-listados.b3.com.br/' + (classe === 'fiis' ? 'fundsPage/main/' + c.emissor + '/' + (c.tipoFundoB3 || 'FII') + '/overview' : 'listedCompaniesPage/main/' + c.codCvm + '/overview');
  return eventosDaB3(s.stockDividends, c.isin, link, lidoEm);
}
function resumirAnos(a) {
  a.resumoPorAno = {};
  for (const e of a.eventos) {
    const y = (e.dataCom || e.aprovadoEm || e.dataEx || '').slice(0, 4), o = a.resumoPorAno[y] = a.resumoPorAno[y] || { eventos: 0, total: 0, oficial: true, _aj: 0, _n: 0 };
    o.eventos++; o.total = rnd(o.total + e.valor); if (!e.fonte.oficial) o.oficial = false; if (e.valorAjustado != null) { o._aj = rnd(o._aj + e.valorAjustado); o._n++; }
  }
  for (const o of Object.values(a.resumoPorAno)) { if (o._n === o.eventos && o.oficial) o.totalAjustado = o._aj; delete o._aj; delete o._n; }
}

// ───────────── auditoria de escala (Prumo, 26/12/2026) ─────────────
const refData = e => e.dataCom || e.pagamento || e.aprovadoEm || e.dataEx || null;
function precoDoMes(cot, ticker, iso) {   // fechamento mensal na escala de hoje (Yahoo ajustado so por desdobramento); mes vizinho se faltar
  const serie = cot && ((cot.acoes && cot.acoes[ticker]) || (cot.fiis && cot.fiis[ticker])); if (!serie || !iso) return null;
  const [y, m] = iso.slice(0, 7).split('-').map(Number);
  for (const d of [0, -1, 1]) { const k = new Date(Date.UTC(y, m - 1 + d, 1)).toISOString().slice(0, 7); if (serie[k] && serie[k].c > 0) return serie[k].c; }
  return null;
}
// 1) remove duplicata com razao ~1000x / ~100x / ~10x (mesmo papel, tipo e data de referencia/pagamento: o maior e escala errada); 2) alerta valor > 50% do preco; 3) alerta mesmo papel+tipo+pagamento com valores diferentes
function auditar(out, cot) {
  const aud = { removidos: [], duplicatasExatas: [], alertasPreco: [], alertasMesmoPagamento: [] };
  for (const [t, a] of Object.entries(out.ativos)) {
    const grupos = new Map();
    for (const e of a.eventos) { const k = `${e.tipo}|${e.pagamento || refData(e)}`; if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(e); }
    const fora = new Set();
    for (const g of grupos.values()) {
      for (const big of g) for (const small of g) {
        if (big === small || fora.has(big) || !(small.valor > 0) || !(big.valor > small.valor)) continue;
        const r = big.valor / small.valor; if ([1000, 100, 10].some(x => Math.abs(r / x - 1) < 0.02)) { fora.add(big); aud.removidos.push({ ticker: t, tipo: big.tipo, pagamento: big.pagamento, valor: big.valor, duplicataDe: small.valor, razao: Math.round(r * 100) / 100, fonte: big.fonte && big.fonte.nome }); }
      }
    }
    // duplicata exata (mesmo tipo, pagamento, data-com/aprovacao e valor): fica uma so; prefere a B3 (por ISIN), depois o RI
    const rank = e => /B3/.test(e.fonte.nome || '') ? 0 : e.fonte.tipoFonte === 'RI da empresa' ? 1 : 2, vistos = new Map();
    for (const e of [...a.eventos].sort((x, y) => rank(x) - rank(y))) {
      if (fora.has(e)) continue; const k = `${e.tipo}|${e.pagamento}|${e.dataCom || e.aprovadoEm || e.dataEx}|${Math.round(e.valor * 1e6)}`;
      if (e.pagamento && vistos.has(k)) { fora.add(e); aud.duplicatasExatas.push({ ticker: t, tipo: e.tipo, pagamento: e.pagamento, valor: e.valor, removidaDe: e.fonte.nome, mantidaDe: vistos.get(k).fonte.nome }); } else vistos.set(k, e);
    }
    if (fora.size) a.eventos = a.eventos.filter(e => !fora.has(e));
    for (const e of a.eventos) {
      const p = precoDoMes(cot, t, refData(e)), v = e.valorAjustado != null ? e.valorAjustado : (e.fonte && e.fonte.oficial ? null : e.valor);
      if (p && v != null && v > 0.5 * p) aud.alertasPreco.push({ ticker: t, tipo: e.tipo, ref: refData(e), valor: e.valor, valorNaEscalaDeHoje: v, precoMes: p, fonte: e.fonte && e.fonte.nome });
    }
    for (const [k, g] of grupos) { const vivos = g.filter(e => !fora.has(e)); if (vivos.length > 1 && new Set(vivos.map(e => e.valor)).size > 1 && vivos[0].pagamento) aud.alertasMesmoPagamento.push({ ticker: t, chave: k, valores: vivos.map(e => e.valor), fontes: [...new Set(vivos.map(e => e.fonte && e.fonte.tipoFonte || e.fonte.nome))] }); }
  }
  aud.auditadoEm = new Date().toISOString(); out.auditoria = aud; return aud;
}

// Completa data-com (e pagamento, se faltar) de proventos oficiais do RI que so trazem a data da aprovacao, casando com a lista oficial da B3
// gravada em proventos_eventos.json (mesmo papel, tipo, valor e data de aprovacao). Sem par na B3 = continua sem data-com (nunca estimada).
function completarDataCom(out, pe) {
  const TP = { DIVIDENDO: 'DIV', 'JRS CAP PROPRIO': 'JCP', JCP: 'JCP', DIV: 'DIV' }, n = { preenchidos: 0, pagamentos: 0, semPar: {} };
  for (const [t, a] of Object.entries(out.ativos)) for (const e of a.eventos) {
    if (!e.fonte || e.fonte.oficial !== true || e.dataCom || !e.aprovadoEm) continue;
    const pg = p => p.pagamento && (p.pagamento.data || p.pagamento);
    let c = (pe || []).filter(p => p.ticker === t && p.dataCom && p.aprovadoEm === e.aprovadoEm && (TP[p.tipoFonte] || p.tipo) === e.tipo && Math.abs(p.valor - e.valor) < 2e-4);
    if (e.pagamento) c = c.filter(p => pg(p) === e.pagamento); else if (c.length > 1 && new Set(c.map(p => p.dataCom)).size > 1) c = [];
    if (!c.length) { n.semPar[t] = (n.semPar[t] || 0) + 1; continue; }
    e.dataCom = c[0].dataCom; if (c[0].dataEx) e.dataEx = e.dataEx || c[0].dataEx; e.dataComFonte = 'B3 - Empresas Listadas (lista de proventos do ISIN, via proventos_eventos.json)'; n.preenchidos++;
    if (!e.pagamento && pg(c[0])) { e.pagamento = pg(c[0]); n.pagamentos++; }
  }
  return n;
}

// Eventos oficiais da lista da B3 / aviso do RI (proventos_eventos.json) que o historico ainda nao tem (ex.: declarados em dez/2025 e pagos em 2026).
function incorporarOficiais(out, pe) {
  const TP = { DIVIDENDO: 'DIV', 'JRS CAP PROPRIO': 'JCP', JCP: 'JCP', DIV: 'DIV', RENDIMENTO: 'RENDIMENTO', AMORTIZACAO: 'AMORTIZACAO' }, add = [];
  for (const p of pe || []) {
    const a = out.ativos[p.ticker]; if (!a || !p.dataCom || !TP[p.tipoFonte] || /Yahoo/i.test(p.fonte || '') || ['nao_localizado', 'substituido', 'cancelado'].includes(p.situacao)) continue;
    if (a.eventos.some(e => Math.abs(e.valor - p.valor) < 2e-4 && (e.dataCom === p.dataCom || (e.aprovadoEm && e.aprovadoEm === p.aprovadoEm && !e.dataCom)))) continue;
    const pg = p.pagamento && p.pagamento.tipo !== 'ate' && p.pagamento.tipo !== 'indefinido' ? (p.pagamento.data || null) : null;
    a.eventos.push({ ticker: p.ticker, tipo: TP[p.tipoFonte], valor: p.valor, dataCom: p.dataCom, dataEx: p.dataEx || null, pagamento: pg, extraordinario: false, aprovadoEm: p.aprovadoEm || null,
      detalhe: 'lista oficial da B3 / aviso do RI (proventos_eventos.json)' + (p.pagamento && p.pagamento.tipo === 'ate' ? '; pagamento ate ' + p.pagamento.data : ''), fonte: { nome: /^B3/.test(p.fonte) ? 'B3 - Empresas Listadas (proventos do ISIN)' : String(p.fonte).slice(0, 80), oficial: true, tipoFonte: /^B3/.test(p.fonte) ? undefined : 'RI da empresa', link: 'https://sistemaswebb3-listados.b3.com.br/', lidoEm: new Date().toISOString() } });
    add.push(`${p.ticker} ${TP[p.tipoFonte]} ${p.valor} com ${p.dataCom}`);
  }
  for (const a of Object.values(out.ativos)) a.eventos.sort((x, y) => String(x.dataCom || x.aprovadoEm || x.dataEx || '').localeCompare(String(y.dataCom || y.aprovadoEm || y.dataEx || '')));
  return add;
}
async function aplicarAjustes(out, tickers, log = () => {}) {
  const cad = JSON.parse(fs.readFileSync(path.join(DIR, 'proventos_cadastro.json'), 'utf8').replace(/^﻿/, '')).ativos;
  const ctx = { fetch: (u, o) => fetch(u, { ...o, headers: { ...(o && o.headers), 'User-Agent': UA } }), tel: {} };
  out.ri = out.ri || { fontes: {}, falhas: {} }; out.ri.eventosSocietarios = out.ri.eventosSocietarios || {}; out.ri.eventosSocietariosFalhas = {};
  const hoje = new Date().toISOString().slice(0, 10);
  let pe = []; try { pe = JSON.parse(fs.readFileSync(path.join(DIR, 'proventos_eventos.json'), 'utf8').replace(/^\ufeff/, '')).eventos || []; } catch (e) { /* sem a lista da B3 */ }
  const inc = incorporarOficiais(out, pe); out.ri.incorporadosDaLista = inc; log('incorporados da lista oficial: ' + (inc.join('; ') || 'nenhum'));
  const dc = completarDataCom(out, pe); out.ri.dataComCompletada = dc; log(`data-com completada pela B3: ${dc.preenchidos} evento(s), ${dc.pagamentos} pagamento(s); sem par (RI sem data-com): ${JSON.stringify(dc.semPar)}`);
  for (const t of tickers) {
    const a = out.ativos[t]; if (!a) continue;
    let evs = null; const c = cad[t];
    if (c && c.isin) { try { evs = await eventosSocietarios(ctx, t, c, a.classe); out.ri.eventosSocietarios[t] = evs; } catch (e) { out.ri.eventosSocietariosFalhas[t] = e.message; } await new Promise(r => setTimeout(r, 300)); }
    else out.ri.eventosSocietariosFalhas[t] = 'sem cadastro (ISIN) em proventos_cadastro.json';
    for (const e of a.eventos) Object.assign(e, evs ? ajustarEvento(e, evs, hoje) : { fatorAjuste: null, valorAjustado: null, ajusteObs: 'eventos societarios oficiais nao obtidos: ' + out.ri.eventosSocietariosFalhas[t] });
    resumirAnos(a);
    const comAj = a.eventos.filter(e => e.valorAjustado != null).length;
    log(`${t}: ${evs ? evs.length : '?'} evento(s) societario(s) desde ${ANO_INI}${evs && evs.length ? ' [' + evs.map(s => `${s.tipo} ${s.data} x${s.fator}`).join('; ') + ']' : ''}; ${comAj}/${a.eventos.length} proventos com valor ajustado`);
  }
  let cot = null; try { cot = JSON.parse(fs.readFileSync(path.join(DIR, 'cotacoes_longas.json'), 'utf8').replace(/^﻿/, '')); } catch (e) { /* sem cotacoes: so a duplicata por razao */ }
  const aud = auditar(out, cot); for (const a of Object.values(out.ativos)) resumirAnos(a);
  log(`auditoria: ${aud.removidos.length} duplicata(s) de escala removida(s), ${aud.duplicatasExatas.length} duplicata(s) exata(s) removida(s), ${aud.alertasPreco.length} valor(es) > 50% do preco, ${aud.alertasMesmoPagamento.length} papel/tipo/pagamento com valores diferentes`);
  out.totais = { ativos: Object.keys(out.ativos).length, comEventos: Object.values(out.ativos).filter(x => x.eventos.length).length, eventos: Object.values(out.ativos).reduce((s, x) => s + x.eventos.length, 0) };
  out.ri.ajusteLidoEm = new Date().toISOString();
  out.ri.ajusteMetodo = 'valorAjustado = valor / fatorAjuste (por acao/cota de hoje); fatorAjuste = produto dos multiplicadores (desdobramento/bonificacao: 1 + percentual B3/100) dos eventos com data >= data-com do provento; sem confirmacao oficial = null';
  return out;
}
module.exports = { incorporarOficiais, completarDataCom, auditar, precoDoMes, eventosDaB3, ajustarEvento, resumirAnos, aplicarAjustes };
if (require.main === module) (async () => {
  const arq = path.join(DIR, 'proventos_historico.json'), out = JSON.parse(fs.readFileSync(arq, 'utf8')), pedidos = process.argv.slice(2).map(s => s.toUpperCase());
  const tick = Object.keys(out.ativos).filter(t => !pedidos.length || pedidos.includes(t));
  await aplicarAjustes(out, tick, m => console.log(m));
  fs.writeFileSync(arq, JSON.stringify(out, null, 1), 'utf8'); console.log('proventos_historico.json atualizado');
})().catch(e => { console.error(e.stack); process.exit(1); });
