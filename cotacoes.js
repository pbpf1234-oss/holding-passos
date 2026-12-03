'use strict';
// Busca cotacoes no Yahoo (chart v8) NO SERVIDOR e grava cotacoes.json (mesmo dominio do app: sem CORS, sem token).
// Node >= 18, sem dependencias. Uso: node cotacoes.js
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const HOSTS = ['query1.finance.yahoo.com', 'query2.finance.yahoo.com'];
const MAX_DESVIO = 0.40; // vs preco da carteira_dados (so p/ B3 e ETFs); acima disso descarta

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function yahoo(simbolo) {
  let erro = null;
  for (let t = 0; t < 3; t++) {
    const host = HOSTS[t === 2 ? 1 : t % 2 === 0 ? 0 : 1]; // q1, q2(fallback), q2
    const url = `https://${host}/v8/finance/chart/${encodeURIComponent(simbolo)}?range=5d&interval=1d`;
    const c = new AbortController(); const to = setTimeout(() => c.abort(), 15000);
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept': 'application/json' }, signal: c.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      const res = j.chart && j.chart.result && j.chart.result[0];
      if (!res) throw new Error('sem resultado');
      const m = res.meta, p = Number(m.regularMarketPrice);
      if (!(p > 0)) throw new Error('preco invalido');
      // com range=5d, chartPreviousClose e o fechamento de 5 dias atras: o fechamento do dia anterior vem da serie diaria
      const ts = res.timestamp || [], cl = (res.indicators && res.indicators.quote && res.indicators.quote[0] && res.indicators.quote[0].close) || [];
      const dia = x => new Date(x * 1000).toISOString().slice(0, 10), hoje = m.regularMarketTime ? dia(m.regularMarketTime) : null;
      let prev = null;
      for (let i = cl.length - 1; i >= 0; i--) { if (cl[i] > 0 && ts[i] && dia(ts[i]) !== hoje) { prev = Math.round(Number(cl[i]) * 1e4) / 1e4; break; } }
      if (!(prev > 0)) prev = Number(m.previousClose);
      if (!(prev > 0)) prev = null;
      return { p, prev, t: m.regularMarketTime ? new Date(m.regularMarketTime * 1000).toISOString() : null, moeda: m.currency || null };
    } catch (e) {
      erro = e.name === 'AbortError' ? new Error('timeout') : e;
      await sleep(1500 * (t + 1));
    } finally { clearTimeout(to); }
  }
  throw erro;
}

async function main() {
  const dados = JSON.parse(fs.readFileSync(path.join(DIR, 'carteira_dados.json'), 'utf8').replace(/^\uFEFF/, ''));
  const alvos = []; // {chave, simbolo, ref}
  for (const a of dados.ativos || []) {
    if (a.classe === 'etfs') alvos.push({ chave: a.ticker, simbolo: a.ticker, ref: a.preco });
    else if ((a.classe === 'acoes' || a.classe === 'fiis') && !/\s/.test(a.ticker)) alvos.push({ chave: a.ticker, simbolo: a.ticker + '.SA', ref: a.preco });
  }
  const extras = [{ chave: '__FX', simbolo: 'BRL=X', ref: dados.fx }, { chave: '__BTC', simbolo: 'BTC-BRL', ref: null }, { chave: '__BTCUSD', simbolo: 'BTC-USD', ref: null }];
  const falhas = [], cot = {}; let fx = null, btcBRL = null, btcUSD = null;

  // concorrencia limitada (4) para ser gentil com o Yahoo
  const fila = [...extras, ...alvos];
  async function worker() {
    while (fila.length) {
      const al = fila.shift();
      try {
        const q = await yahoo(al.simbolo);
        if (al.ref > 0 && al.chave !== '__FX' && Math.abs(q.p / al.ref - 1) > MAX_DESVIO) throw new Error(`desvio absurdo vs carteira (${q.p} vs ${al.ref})`);
        if (al.chave === '__FX') fx = q.p;
        else if (al.chave === '__BTC') btcBRL = q.p;
        else if (al.chave === '__BTCUSD') btcUSD = q.p;
        else cot[al.chave] = { p: q.p, prev: q.prev, t: q.t, moeda: q.moeda };
      } catch (e) { falhas.push(`${al.chave === '__FX' ? 'USD-BRL' : al.chave === '__BTC' ? 'BTC-BRL' : al.chave === '__BTCUSD' ? 'BTC-USD' : al.chave}: ${e.message}`); }
    }
  }
  await Promise.all([1, 2, 3, 4].map(worker));
  if (!btcBRL && btcUSD > 0 && fx > 0) btcBRL = Math.round(btcUSD * fx * 100) / 100; // BTC-BRL nao existe no Yahoo: deriva de BTC-USD x USD-BRL
  if (btcBRL) { const i = falhas.findIndex(f => f.startsWith('BTC-BRL')); if (i >= 0) falhas.splice(i, 1); }

  const n = Object.keys(cot).length + (fx ? 1 : 0) + (btcBRL ? 1 : 0);
  if (!n) { console.error('NENHUM ativo retornou cotacao; cotacoes.json preservado.'); console.error(falhas.join('\n')); process.exit(1); }
  const out = { versao: new Date().toISOString(), fx, btcBRL, cotacoes: cot, falhas };
  fs.writeFileSync(path.join(DIR, 'cotacoes.json'), JSON.stringify(out, null, 1), { encoding: 'utf8' }); // utf8 sem BOM
  console.log(`cotacoes.json: ${Object.keys(cot).length} ativos, fx=${fx}, btc=${btcBRL}, falhas=${falhas.length}`);
  falhas.forEach(f => console.log('  falha ' + f));
}
main().catch(e => { console.error(e); process.exit(1); });
