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

// ───────────── fontes de RESERVA (estudo em saida/rigel_tesouro.md): so entram se a principal falhar ─────────────
async function getJson(url, ms = 15000) {
  const c = new AbortController(), to = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: c.signal }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); }
  catch (e) { throw e.name === 'AbortError' ? new Error('timeout') : e; } finally { clearTimeout(to); }
}
const arred = (x, c = 4) => Math.round(x * 10 ** c) / 10 ** c;
// B3 oficial (cotacao.b3.com.br, sem token): curPrc = ultimo negocio; prcFlcn = variacao % do dia; hora = hora da consulta (BRT)
async function b3Oficial(ticker) {
  const j = await getJson('https://cotacao.b3.com.br/mds/api/v1/instrumentQuotation/' + encodeURIComponent(ticker));
  const q = j.Trad && j.Trad[0] && j.Trad[0].scty && j.Trad[0].scty.SctyQtn, p = q && Number(q.curPrc);
  if (!(p > 0)) throw new Error('B3: sem cotacao (' + ((j.BizSts && j.BizSts.desc) || 'vazia') + ')');
  const f = Number(q.prcFlcn), prev = Number.isFinite(f) && f > -99 ? arred(p / (1 + f / 100)) : null;
  const m = /^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2})$/.exec((j.Msg && j.Msg.dtTm) || '');
  return { p, prev, t: m ? new Date(m[1] + 'T' + m[2] + '-03:00').toISOString() : null, moeda: 'BRL', fonte: 'B3' };
}
// Nasdaq (api.nasdaq.com, sem token) para ETFs americanos (assetclass=etf)
async function nasdaqEtf(ticker) {
  const j = await getJson('https://api.nasdaq.com/api/quote/' + encodeURIComponent(ticker) + '/info?assetclass=etf');
  const d = j.data && j.data.primaryData, p = d && Number(String(d.lastSalePrice).replace(/[$,]/g, '')), ch = d && Number(String(d.netChange).replace(/[+,]/g, ''));
  if (!(p > 0)) throw new Error('Nasdaq: sem cotacao');
  return { p, prev: Number.isFinite(ch) ? arred(p - ch) : null, t: new Date().toISOString(), moeda: 'USD', fonte: 'Nasdaq' };
}
async function awesomeFx() { const j = await getJson('https://economia.awesomeapi.com.br/json/last/USD-BRL'), p = Number(j.USDBRL && j.USDBRL.bid); if (!(p > 0)) throw new Error('AwesomeAPI: sem cotacao'); return { p, prev: null, t: null, moeda: 'BRL', fonte: 'AwesomeAPI' }; }
async function mercadoBitcoin() { const j = await getJson('https://api.mercadobitcoin.net/api/v4/tickers?symbols=BTC-BRL'), p = Number(j[0] && j[0].last); if (!(p > 0)) throw new Error('Mercado Bitcoin: sem cotacao'); return { p, prev: null, t: j[0].date ? new Date(Number(j[0].date) * 1000).toISOString() : null, moeda: 'BRL', fonte: 'Mercado Bitcoin' }; }
async function binanceBtc() { const j = await getJson('https://api.binance.com/api/v3/ticker/price?symbol=BTCBRL'), p = Number(j.price); if (!(p > 0)) throw new Error('Binance: sem cotacao'); return { p, prev: null, t: null, moeda: 'BRL', fonte: 'Binance' }; }
async function coinbaseBtcUsd() { const j = await getJson('https://api.coinbase.com/v2/prices/BTC-USD/spot'), p = Number(j.data && j.data.amount); if (!(p > 0)) throw new Error('Coinbase: sem cotacao'); return { p, prev: null, t: null, moeda: 'USD', fonte: 'Coinbase' }; }
// tenta a principal e, se falhar (ou vier com desvio absurdo), cada reserva em ordem. fontes = [[nome, fn]]
async function comReserva(fontes, ref, usadas, rotulo) {
  const erros = [];
  for (let i = 0; i < fontes.length; i++) {
    const [nome, fn] = fontes[i];
    try {
      const q = await fn();
      if (ref > 0 && Math.abs(q.p / ref - 1) > MAX_DESVIO) throw new Error(`desvio absurdo vs carteira (${q.p} vs ${ref})`);
      if (i > 0) usadas.push(`${rotulo}: ${nome} (principal falhou: ${erros.join('; ')})`);
      return q;
    } catch (e) { erros.push(nome + ': ' + e.message); }
  }
  throw new Error(erros.join(' | '));
}

// ───────────── Tesouro Direto (Tesouro Transparente, base oficial PrecoTaxaTesouroDireto.csv) ─────────────
// Baixa o CSV (~15 MB) no maximo 1x por dia (BRT); no resto do dia reaproveita o bloco "tesouro" do cotacoes.json anterior.
const TESOURO_URL = 'https://www.tesourotransparente.gov.br/ckan/dataset/df56aa42-484a-4a59-8184-7676580c81e3/resource/796d2059-14e9-44e3-80c9-2d9e30b405c1/download/PrecoTaxaTesouroDireto.csv';
const TESOURO_MAX_IDADE_DIAS = 10; // base defasada alem disso vira falha (feriados/fim de semana cabem folgados)
const diaBR = (d = new Date()) => new Date(d.getTime() - 3 * 36e5).toISOString().slice(0, 10);
const numBR = x => { const v = Number(String(x).trim().replace(/\./g, '').replace(',', '.')); return Number.isFinite(v) ? v : null; };
// "Tesouro IPCA+ 2032" -> { tipo: 'Tesouro IPCA+', ano: 2032 } (tipo exato do CSV; "com Juros Semestrais" so se estiver no nome)
function alvoTesouro(nome) { const m = /^(Tesouro (?:IPCA\+|Prefixado|Selic|RendA\+|Educa\+)(?: com Juros Semestrais)?) (\d{4})$/.exec(String(nome).trim()); return m ? { chave: nome, tipo: m[1], ano: Number(m[2]) } : null; }
// colunas: Tipo Titulo;Data Vencimento;Data Base;Taxa Compra Manha;Taxa Venda Manha;PU Compra Manha;PU Venda Manha;PU Base Manha
function lerCsvTesouro(texto, alvos) {
  const melhor = {};
  for (const ln of String(texto).split('\n')) {
    const c = ln.split(';'); if (c.length < 7 || c[2].length < 10) continue;
    const a = alvos.find(x => x.tipo === c[0] && c[1].slice(6, 10) === String(x.ano)); if (!a) continue;
    const data = c[2].slice(6, 10) + '-' + c[2].slice(3, 5) + '-' + c[2].slice(0, 2), b = melhor[a.chave];
    if (b && b.data >= data) continue;
    const pu = numBR(c[6]), taxa = numBR(c[4]);
    if (!(pu > 0)) continue; // linha sem PU de venda (titulo fora de oferta no dia)
    melhor[a.chave] = { pu, taxa, puCompra: numBR(c[5]) > 0 ? numBR(c[5]) : null, taxaCompra: numBR(c[3]), data, vencimento: c[1].slice(6, 10) + '-' + c[1].slice(3, 5) + '-' + c[1].slice(0, 2) };
  }
  return melhor;
}
// devolve { tesouro, falhas, baixou }. Nunca lanca: falha -> mantem o bloco anterior e registra em falhas.
async function atualizarTesouro({ nomes, anterior, agora = new Date(), fetchFn = fetch }) {
  const falhas = [], alvos = [];
  for (const n of nomes) { const a = alvoTesouro(n); if (a) alvos.push(a); else falhas.push(`Tesouro ${n}: nome fora do padrao "Tesouro <tipo> <ano>"`); }
  const hoje = diaBR(agora), ant = anterior && typeof anterior === 'object' ? anterior : {};
  if (!alvos.length) return { tesouro: ant, falhas, baixou: false };
  const frescos = alvos.every(a => ant[a.chave] && ant[a.chave].baixadoEm && diaBR(new Date(ant[a.chave].baixadoEm)) === hoje);
  if (frescos) return { tesouro: Object.fromEntries(alvos.map(a => [a.chave, ant[a.chave]])), falhas, baixou: false };
  const out = {}; for (const a of alvos) if (ant[a.chave]) out[a.chave] = ant[a.chave]; // fallback: ultimo valor conhecido
  try {
    const c = new AbortController(), to = setTimeout(() => c.abort(), 120000); let buf;
    try { const r = await fetchFn(TESOURO_URL, { headers: { 'User-Agent': UA }, signal: c.signal }); if (!r.ok) throw new Error('HTTP ' + r.status); buf = Buffer.from(await r.arrayBuffer()); } finally { clearTimeout(to); }
    const achados = lerCsvTesouro(buf.toString('latin1'), alvos), limite = new Date(agora.getTime() - TESOURO_MAX_IDADE_DIAS * 864e5).toISOString().slice(0, 10);
    for (const a of alvos) {
      const x = achados[a.chave];
      if (!x) { falhas.push(`${a.chave}: nao encontrado na base do Tesouro (vencimento ${a.ano})`); continue; }
      if (x.data < limite) { falhas.push(`${a.chave}: base do Tesouro defasada (${x.data})`); continue; }
      out[a.chave] = { pu: x.pu, taxa: x.taxa, puCompra: x.puCompra, taxaCompra: x.taxaCompra, data: x.data, vencimento: x.vencimento, fonte: 'Tesouro Transparente (PrecoTaxaTesouroDireto.csv)', baixadoEm: agora.toISOString() };
    }
    return { tesouro: out, falhas, baixou: true };
  } catch (e) { falhas.push('Tesouro Direto: ' + (e.name === 'AbortError' ? 'timeout' : e.message)); return { tesouro: out, falhas, baixou: false }; }
}

async function main() {
  const dados = JSON.parse(fs.readFileSync(path.join(DIR, 'carteira_dados.json'), 'utf8').replace(/^\uFEFF/, ''));
  const alvos = []; // {chave, simbolo, ref}
  for (const a of dados.ativos || []) {
    if (a.classe === 'etfs' && a.moeda === 'USD') alvos.push({ chave: a.ticker, ref: a.preco, fontes: [['Yahoo', () => yahoo(a.ticker)], ['Nasdaq', () => nasdaqEtf(a.ticker)]] });
    else if ((a.classe === 'acoes' || a.classe === 'fiis' || a.classe === 'etfs') && !/\s/.test(a.ticker)) alvos.push({ chave: a.ticker, ref: a.preco, fontes: [['Yahoo', () => yahoo(a.ticker + '.SA')], ['B3', () => b3Oficial(a.ticker)]] });
  }
  // BTC-BRL nao existe no Yahoo (404): principal = Mercado Bitcoin (preco em R$ de exchange brasileira), reserva = Binance; BTC-USD (Yahoo, reserva Coinbase) so deriva R$ se as duas falharem
  const extras = [{ chave: '__FX', ref: dados.fx, fontes: [['Yahoo', () => yahoo('BRL=X')], ['AwesomeAPI', awesomeFx]] },
    { chave: '__BTC', ref: null, fontes: [['Mercado Bitcoin', mercadoBitcoin], ['Binance', binanceBtc]] },
    { chave: '__BTCUSD', ref: null, fontes: [['Yahoo', () => yahoo('BTC-USD')], ['Coinbase', coinbaseBtcUsd]] }];
  const falhas = [], usadas = [], cot = {}; let fx = null, btcBRL = null, btcUSD = null;

  // concorrencia limitada (4) para ser gentil com o Yahoo
  const fila = [...extras, ...alvos];
  async function worker() {
    while (fila.length) {
      const al = fila.shift();
      try {
        const q = await comReserva(al.fontes, al.chave === '__FX' ? null : al.ref, usadas, al.chave === '__FX' ? 'USD-BRL' : al.chave === '__BTC' ? 'BTC-BRL' : al.chave === '__BTCUSD' ? 'BTC-USD' : al.chave);
        if (al.chave === '__FX') fx = q.p;
        else if (al.chave === '__BTC') btcBRL = q.p;
        else if (al.chave === '__BTCUSD') btcUSD = q.p;
        else cot[al.chave] = q.fonte ? { p: q.p, prev: q.prev, t: q.t, moeda: q.moeda, fonte: q.fonte } : { p: q.p, prev: q.prev, t: q.t, moeda: q.moeda };
      } catch (e) { falhas.push(`${al.chave === '__FX' ? 'USD-BRL' : al.chave === '__BTC' ? 'BTC-BRL' : al.chave === '__BTCUSD' ? 'BTC-USD' : al.chave}: ${e.message}`); }
    }
  }
  await Promise.all([1, 2, 3, 4].map(worker));
  if (!btcBRL && btcUSD > 0 && fx > 0) btcBRL = Math.round(btcUSD * fx * 100) / 100; // BTC-BRL nao existe no Yahoo: deriva de BTC-USD x USD-BRL
  if (btcBRL) { const i = falhas.findIndex(f => f.startsWith('BTC-BRL')); if (i >= 0) falhas.splice(i, 1); }

  // Tesouro Direto: falha aqui nunca derruba as demais cotacoes
  let tesouro = {};
  try {
    let anterior = {}; try { anterior = JSON.parse(fs.readFileSync(path.join(DIR, 'cotacoes.json'), 'utf8').replace(/^\uFEFF/, '')).tesouro || {}; } catch (e) { anterior = {}; }
    const nomes = (dados.ativos || []).filter(a => a.classe === 'tesouro').map(a => a.ticker);
    const t = await atualizarTesouro({ nomes, anterior }); tesouro = t.tesouro; falhas.push(...t.falhas);
  } catch (e) { falhas.push('Tesouro Direto: ' + e.message); }

  const n = Object.keys(cot).length + (fx ? 1 : 0) + (btcBRL ? 1 : 0);
  if (!n) { console.error('NENHUM ativo retornou cotacao; cotacoes.json preservado.'); console.error(falhas.join('\n')); process.exit(1); }
  const out = { versao: new Date().toISOString(), fx, btcBRL, cotacoes: cot, tesouro, reservas: usadas, falhas };
  if (process.env.COTACOES_SECO === '1') console.log('[MODO SECO] cotacoes.json NAO gravado; tesouro=' + JSON.stringify(out.tesouro)); // teste local
  else fs.writeFileSync(path.join(DIR, 'cotacoes.json'), JSON.stringify(out, null, 1), { encoding: 'utf8' }); // utf8 sem BOM
  console.log(`cotacoes.json: ${Object.keys(cot).length} ativos, tesouro=${Object.keys(tesouro).length}, fx=${fx}, btc=${btcBRL}, falhas=${falhas.length}`);
  usadas.forEach(u => console.log('  reserva usada ' + u));
  falhas.forEach(f => console.log('  falha ' + f));
}
module.exports = { comReserva, b3Oficial, nasdaqEtf, mercadoBitcoin, alvoTesouro, lerCsvTesouro, atualizarTesouro, diaBR, TESOURO_URL };
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
