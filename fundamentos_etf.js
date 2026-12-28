#!/usr/bin/env node
'use strict';
// fundamentos_etf.js - series mensais dos ETFs, Bitcoin, dolar e S&P 500 (pedido do CEO, 26/12/2026; pagina completa de ETFs e Bitcoin).
//   node fundamentos_etf.js
// Fonte: Yahoo Finance chart v8 (interval=1mo, range=10y). Mesmo formato de cotacoes_longas.json: {"AAAA-MM": {c, a}}.
// Acrescenta em cotacoes_longas.json os blocos etfs{} (GPUS11/MUND11/GOLD11 em R$; SPHQ/VOO em US$), cripto{} (BTCUSD, BTCBRL),
// dolar (BRL=X) e sp500 (^GSPC), sem tocar em acoes/fiis/ibov/cdi/ipca. Falha de um ativo mantem a serie anterior e vai para falhas[]
// (prefixos ETF / CRIPTO / DOLAR / SP500). ETF novo: a serie comeca no primeiro mes com cotacao; nunca se preenche antes.
const fs = require('fs'), path = require('path');
const DIR = __dirname, ARQ = path.join(DIR, 'cotacoes_longas.json');
const UA = 'HoldingPassosBot/1.0 (+https://pbpf1234-oss.github.io/holding-passos/; series mensais de cotacao, uso pessoal)';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rnd = (v, d = 4) => Math.round(v * 10 ** d) / 10 ** d;
// Rotulo do mes no fuso da PROPRIA bolsa (meta.exchangeTimezoneName): o Yahoo marca a barra mensal na meia-noite local do dia 1
// (B3 03:00Z, NY 04:00/05:00Z, BRL=X Europe/London 23:00Z/00:00Z, BTC-USD UTC 00:00Z). Com Sao Paulo fixo, dolar e BTC caiam no
// mes anterior (correcao Rigel 28/12/2026). Sem meta ou fuso invalido: Sao Paulo (comportamento antigo).
const fmtFuso = {};
function mesNoFuso(ts, tz) {
  let z = typeof tz === 'string' && tz ? tz : 'America/Sao_Paulo';
  if (!fmtFuso[z]) { try { fmtFuso[z] = new Intl.DateTimeFormat('en-CA', { timeZone: z, year: 'numeric', month: '2-digit', day: '2-digit' }); } catch (e) { z = 'America/Sao_Paulo'; } }
  if (!fmtFuso[z]) fmtFuso[z] = new Intl.DateTimeFormat('en-CA', { timeZone: z, year: 'numeric', month: '2-digit', day: '2-digit' });
  return fmtFuso[z].format(new Date(ts * 1000)).slice(0, 7);
}

// grupo -> { chave: simbolo Yahoo, moeda }
const ATIVOS = {
  etfs: { GPUS11: ['GPUS11.SA', 'BRL'], MUND11: ['MUND11.SA', 'BRL'], GOLD11: ['GOLD11.SA', 'BRL'], SPHQ: ['SPHQ', 'USD'], VOO: ['VOO', 'USD'] },
  cripto: { BTCUSD: ['BTC-USD', 'USD'], BTCBRL: ['BTC-BRL', 'BRL'] },
  dolar: ['BRL=X', 'BRL por US$'],
  sp500: ['^GSPC', 'pontos']
};
const PREFIXO = { etfs: 'ETF', cripto: 'CRIPTO', dolar: 'DOLAR', sp500: 'SP500' };

// Converte a resposta do chart v8 em { 'AAAA-MM': {c, a} }. Barra sem fechamento valido e descartada: a serie comeca no 1o mes com cotacao.
function paraSerie(j) {
  const res = j && j.chart && j.chart.result && j.chart.result[0];
  if (!res || !res.timestamp || !res.indicators || !res.indicators.quote || !res.indicators.quote[0]) throw new Error('sem dados');
  const cl = res.indicators.quote[0].close || [], aj = (res.indicators.adjclose && res.indicators.adjclose[0] && res.indicators.adjclose[0].adjclose) || cl, m = {};
  const tz = res.meta && res.meta.exchangeTimezoneName;
  res.timestamp.forEach((t, k) => { if (cl[k] != null && cl[k] > 0) m[mesNoFuso(t, tz)] = { c: rnd(cl[k]), a: rnd(aj[k] != null && aj[k] > 0 ? aj[k] : cl[k]) }; });
  if (!Object.keys(m).length) throw new Error('serie vazia');
  return Object.fromEntries(Object.entries(m).sort());
}
async function yahoo(sim, tentativas = 3) {
  let ultimo;
  for (let i = 0; i < tentativas; i++) for (const h of ['query1', 'query2']) {
    try {
      const c = new AbortController(), to = setTimeout(() => c.abort(), 20000);
      try {
        const r = await fetch(`https://${h}.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sim)}?range=10y&interval=1mo&events=div%2Csplit`, { headers: { 'User-Agent': UA }, signal: c.signal });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return paraSerie(await r.json());
      } finally { clearTimeout(to); }
    } catch (e) { ultimo = e; await sleep(800); }
  }
  throw new Error(sim + ': ' + (ultimo && ultimo.message));
}

// Junta as series novas ao arquivo anterior. busca(sim) devolve a serie ou lanca. Devolve { c, falhas }. Nao mexe em acoes/fiis/ibov/cdi/ipca.
async function montar(anterior, busca) {
  const c = Object.assign({}, anterior || {}), falhas = [];
  c.etfs = Object.assign({}, c.etfs); c.cripto = Object.assign({}, c.cripto);
  const fila = [];
  for (const g of ['etfs', 'cripto']) for (const [k, [sim, moeda]] of Object.entries(ATIVOS[g])) fila.push([g, k, sim, moeda]);
  fila.push(['dolar', null, ATIVOS.dolar[0], ATIVOS.dolar[1]], ['sp500', null, ATIVOS.sp500[0], ATIVOS.sp500[1]]);
  let i = 0;
  await Promise.all([1, 2, 3].map(async () => {
    while (i < fila.length) {
      const [g, k, sim] = fila[i++];
      try { const s = await busca(sim); if (k) c[g][k] = s; else c[g] = s; }
      catch (e) { falhas.push(`${PREFIXO[g]} ${k || ''} (${sim}): ${e.message}; mantida a serie anterior`.replace('  ', ' ')); }
    }
  }));
  // Yahoo nao tem BTC-BRL (404): deriva BTC-USD x BRL=X do mesmo mes (mesmo criterio do historico.js); so nos meses em que ha as duas.
  const derivavel = falhas.some(f => /^CRIPTO BTCBRL/.test(f)) && c.cripto.BTCUSD && c.dolar;
  if (derivavel) {
    const d = {}; for (const m of Object.keys(c.cripto.BTCUSD).sort()) if (c.dolar[m]) { const v = rnd(c.cripto.BTCUSD[m].c * c.dolar[m].c, 2); d[m] = { c: v, a: v }; }
    if (Object.keys(d).length) { c.cripto.BTCBRL = d; falhas.splice(falhas.findIndex(f => /^CRIPTO BTCBRL/.test(f)), 1); c.derivados = Object.assign({}, c.derivados, { 'cripto.BTCBRL': 'derivado: fechamento mensal Yahoo BTC-USD x BRL=X do mesmo mes (Yahoo nao tem BTC-BRL)' }); }
  } else if (!falhas.some(f => /^CRIPTO BTCBRL/.test(f)) && c.derivados) delete c.derivados['cripto.BTCBRL'];
  c.fonteExtra = Object.assign({}, c.fonteExtra, { etfs: 'Yahoo Finance chart v8 (interval=1mo, range=10y): GPUS11/MUND11/GOLD11 em R$ (.SA), SPHQ e VOO em US$', cripto: 'Yahoo BTC-USD (US$) e BTC-BRL (R$)', dolar: 'Yahoo BRL=X (R$ por US$)', sp500: 'Yahoo ^GSPC (pontos)' });
  c.falhas = (c.falhas || []).filter(x => !/^(ETF|CRIPTO|DOLAR|SP500)\b/.test(x)).concat(falhas);
  return { c, falhas };
}

async function main() {
  const seco = process.env.FUND_SECO === '1';
  let ant = {}; try { ant = JSON.parse(fs.readFileSync(ARQ, 'utf8').replace(/^﻿/, '')); } catch (e) { ant = {}; }
  const { c, falhas } = await montar(ant, yahoo);
  if (!seco) fs.writeFileSync(ARQ, JSON.stringify(c), 'utf8');
  const n = s => s ? Object.keys(s).length : 0, p = s => s ? Object.keys(s).sort()[0] : '-';
  for (const [k, s] of Object.entries(c.etfs)) console.log(`etfs.${k}: ${n(s)} meses desde ${p(s)}`);
  for (const [k, s] of Object.entries(c.cripto)) console.log(`cripto.${k}: ${n(s)} meses desde ${p(s)}`);
  console.log(`dolar: ${n(c.dolar)} meses desde ${p(c.dolar)} · sp500: ${n(c.sp500)} meses desde ${p(c.sp500)}${seco ? ' [seco]' : ''}`);
  falhas.forEach(f => console.log('    - ' + f));
}
module.exports = { ATIVOS, paraSerie, montar, yahoo, mesNoFuso };
if (require.main === module) main().catch(e => { console.error(e.message); process.exit(1); });
