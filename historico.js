'use strict';
// HISTORICO DE PRECOS E INDICES (pedido do dono, 25/12/2026): base da aba Rentabilidade do app (rentabilidade.js).
// Busca NO SERVIDOR (GitHub Actions, .github/workflows/historico.yml) e grava historico.json:
//   - fechamento diario (Yahoo chart v8, interval=1d, "close" SEM ajuste de dividendos: provento entra como caixa no calculo)
//     de todo papel dos movimentos + ativos B3 com posicao (acoes/fiis/etfs em BRL), IBOV, USDBRL, BTCBRL, SPHQ, VOO;
//   - CDI diario (BCB SGS 12, % a.d.) e IPCA mensal (BCB SGS 433, % a.m.).
// Regras: nunca lanca por falha de UMA fonte (mantem a serie do historico.json anterior e registra em "falhas");
// nulls ficam no arquivo (o forward-fill e feito so no rentabilidade.js).
// Node >= 18, sem dependencias. Uso: node historico.js   (HISTORICO_SECO=1 -> nao grava, so mostra o resumo)
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const ARQ = path.join(DIR, 'historico.json');
const INICIO = '2026-09-25';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const HOSTS = ['query1.finance.yahoo.com', 'query2.finance.yahoo.com'];
// LVBI11 incorporado pelo HGLG11 em 16/12/2026 (1 LVBI11 = 0,73155207316 HGLG11)
const INCORP = { LVBI11: { por: 'HGLG11', fator: 0.73155207316, data: '2026-12-16' } };

const sleep = ms => new Promise(r => setTimeout(r, ms));
const arred = (x, c = 4) => Math.round(x * 10 ** c) / 10 ** c;
const diaBR = (d = new Date()) => new Date(d.getTime() - 3 * 36e5).toISOString().slice(0, 10);
const brData = iso => iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4);

async function getJson(url, ms = 20000) {
  const c = new AbortController(), to = setTimeout(() => c.abort(), ms);
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: c.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } catch (e) { throw e.name === 'AbortError' ? new Error('timeout') : e; } finally { clearTimeout(to); }
}

// serie diaria do Yahoo -> { 'AAAA-MM-DD': close } (data no fuso da bolsa: gmtoffset do meta)
async function yahooHist(simbolo, ini, fim, casas = 4) {
  const p1 = Math.floor(Date.parse(ini + 'T00:00:00Z') / 1000), p2 = Math.floor(Date.parse(fim + 'T23:59:59Z') / 1000) + 86400;
  let erro = null;
  for (let t = 0; t < 3; t++) {
    const host = HOSTS[t === 0 ? 0 : 1]; // q1, q2 (fallback), q2
    const url = `https://${host}/v8/finance/chart/${encodeURIComponent(simbolo)}?period1=${p1}&period2=${p2}&interval=1d&events=div%2Csplit`;
    try {
      const j = await getJson(url, 20000);
      const res = j.chart && j.chart.result && j.chart.result[0];
      if (!res) throw new Error((j.chart && j.chart.error && j.chart.error.description) || 'sem resultado');
      const off = Number(res.meta && res.meta.gmtoffset) || 0;
      const ts = res.timestamp || [], cl = (res.indicators && res.indicators.quote && res.indicators.quote[0] && res.indicators.quote[0].close) || [];
      const out = {};
      for (let i = 0; i < ts.length; i++) {
        const v = Number(cl[i]); if (!(v > 0)) continue;
        const d = new Date((ts[i] + off) * 1000).toISOString().slice(0, 10);
        if (d < ini || d > fim) continue;
        out[d] = arred(v, casas); // repetido no mesmo dia (candle do dia): o ultimo vence
      }
      if (!Object.keys(out).length) throw new Error('serie vazia');
      return { serie: out, moeda: (res.meta && res.meta.currency) || null };
    } catch (e) { erro = e; await sleep(1200 * (t + 1)); }
  }
  throw erro;
}

// BCB SGS: [{data:'dd/mm/aaaa', valor:'0.055131'}]
async function sgs(serie, ini, fim) {
  const url = `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${serie}/dados?formato=json&dataInicial=${brData(ini)}&dataFinal=${brData(fim)}`;
  let erro = null;
  for (let t = 0; t < 3; t++) {
    try {
      const j = await getJson(url, 30000);
      if (!Array.isArray(j)) throw new Error('resposta inesperada');
      return j.map(x => ({ data: x.data.slice(6, 10) + '-' + x.data.slice(3, 5) + '-' + x.data.slice(0, 2), valor: Number(String(x.valor).replace(',', '.')) })).filter(x => Number.isFinite(x.valor));
    } catch (e) { erro = e; await sleep(2000 * (t + 1)); }
  }
  throw erro;
}

function lerJson(arq) { try { return JSON.parse(fs.readFileSync(arq, 'utf8').replace(/^﻿/, '')); } catch (e) { return null; } }

// lista de simbolos: { chave, simbolo }
function montarAlvos(dados) {
  const b3 = new Set();
  for (const m of dados.movimentos || []) if (m && m.papel && !/\s/.test(m.papel)) b3.add(m.papel);
  for (const a of dados.ativos || []) {
    if (!(a.qtd > 0) || a.moeda !== 'BRL' || /\s/.test(a.ticker)) continue;
    if (a.classe === 'acoes' || a.classe === 'fiis' || a.classe === 'etfs') b3.add(a.ticker);
  }
  const alvos = [...b3].sort().map(t => ({ chave: t, simbolo: t + '.SA' }));
  alvos.push({ chave: 'IBOV', simbolo: '^BVSP', casas: 2 }, { chave: 'USDBRL', simbolo: 'USDBRL=X', reserva: 'BRL=X' },
    { chave: 'BTCBRL', simbolo: 'BTC-BRL', casas: 2 }, { chave: 'BTCUSD', simbolo: 'BTC-USD', casas: 2, interno: true },
    { chave: 'SPHQ', simbolo: 'SPHQ' }, { chave: 'VOO', simbolo: 'VOO' });
  return alvos;
}

async function main() {
  const dados = lerJson(path.join(DIR, 'carteira_dados.json'));
  if (!dados) { console.error('carteira_dados.json ilegivel'); process.exit(1); }
  const ant = lerJson(ARQ) || {};
  const antSerie = chave => { // serie anterior como mapa dia -> close
    const out = {}, d = ant.dias || [], p = (ant.precos || {})[chave] || [];
    for (let i = 0; i < d.length; i++) if (p[i] != null) out[d[i]] = p[i];
    return out;
  };
  const hoje = diaBR(), falhas = [], fontes = {}, series = {};
  const alvos = montarAlvos(dados), fila = alvos.slice();

  async function worker() {
    while (fila.length) {
      const al = fila.shift();
      try {
        let r;
        try { r = await yahooHist(al.simbolo, INICIO, hoje, al.casas || 4); fontes[al.chave] = 'Yahoo ' + al.simbolo; }
        catch (e) {
          if (!al.reserva) throw e;
          r = await yahooHist(al.reserva, INICIO, hoje, al.casas || 4); fontes[al.chave] = 'Yahoo ' + al.reserva + ' (reserva; ' + al.simbolo + ': ' + e.message + ')';
        }
        series[al.chave] = r.serie;
      } catch (e) {
        if (al.interno) continue; // BTC-USD so serve para derivar BTCBRL
        falhas.push(`${al.chave} (${al.simbolo}): ${e.message}`);
      }
    }
  }
  await Promise.all([1, 2, 3, 4].map(worker));

  // BTCBRL: Yahoo costuma nao ter BTC-BRL -> deriva BTC-USD x USDBRL do mesmo dia
  if (!series.BTCBRL && series.BTCUSD && series.USDBRL) {
    const s = {}; for (const [d, v] of Object.entries(series.BTCUSD)) if (series.USDBRL[d] > 0) s[d] = arred(v * series.USDBRL[d], 2);
    if (Object.keys(s).length) {
      series.BTCBRL = s; fontes.BTCBRL = 'derivado: Yahoo BTC-USD x USDBRL';
      const i = falhas.findIndex(f => f.startsWith('BTCBRL')); if (i >= 0) falhas.splice(i, 1);
    }
  }
  delete series.BTCUSD; delete fontes.BTCUSD;

  // LVBI11 (incorporado): sem historico no Yahoo -> proxy HGLG11 x fator; com historico parcial, completa o buraco ate a incorporacao
  for (const [papel, inc] of Object.entries(INCORP)) {
    if (!alvos.some(a => a.chave === papel)) continue;
    // depois da incorporacao o Yahoo repete o ultimo preco (papel deslistado): descarta
    if (series[papel]) for (const d of Object.keys(series[papel])) if (d > inc.data) delete series[papel][d];
    if (series[papel] && !Object.keys(series[papel]).length) delete series[papel];
    const base = series[inc.por]; if (!base) continue;
    const s = series[papel] || {}, ult = Object.keys(s).sort().pop() || '';
    let n = 0;
    for (const [d, v] of Object.entries(base)) if (d > ult && d <= inc.data && !(s[d] > 0)) { s[d] = arred(v * inc.fator, 4); n++; }
    if (!series[papel]) {
      series[papel] = s; fontes[papel] = `proxy: ${inc.por} x ${inc.fator} (sem historico no Yahoo)`;
      const i = falhas.findIndex(f => f.startsWith(papel + ' ')); if (i >= 0) falhas[i] += ` -> proxy ${inc.por} x ${inc.fator}`;
    } else if (n) { series[papel] = s; fontes[papel] += ` + proxy ${inc.por} x ${inc.fator} em ${n} dia(s) apos ${ult}`; }
  }

  // series que falharam: mantem a do arquivo anterior
  for (const al of alvos) {
    if (al.interno || series[al.chave]) continue;
    const s = antSerie(al.chave);
    if (Object.keys(s).length) { series[al.chave] = s; fontes[al.chave] = ((ant.fontes || {})[al.chave] || 'anterior') + ' (mantido do historico.json anterior)'; }
  }

  // dias = pregoes com fechamento do IBOV; sem IBOV, uniao das datas dos papeis B3
  let dias;
  if (series.IBOV && Object.keys(series.IBOV).length) dias = Object.keys(series.IBOV).sort();
  else {
    const u = new Set(); for (const a of alvos) if (/\.SA$/.test(a.simbolo) && series[a.chave]) Object.keys(series[a.chave]).forEach(d => u.add(d));
    dias = [...u].sort(); falhas.push('IBOV ausente: dias montados pela uniao das datas dos papeis B3');
  }
  if (!dias.length) { console.error('NENHUMA serie de precos; historico.json preservado.'); console.error(falhas.join('\n')); process.exit(1); }

  const precos = {};
  for (const al of alvos) {
    if (al.interno) continue;
    const s = series[al.chave] || {};
    precos[al.chave] = dias.map(d => (s[d] > 0 ? s[d] : null));
  }

  // CDI (% a.d.) e IPCA (% a.m.)
  let cdi = ant.cdi || {}, ipca = ant.ipca || {};
  try {
    const l = await sgs(12, INICIO, hoje); if (!l.length) throw new Error('serie vazia');
    cdi = {}; for (const x of l) cdi[x.data] = x.valor; fontes.CDI = 'BCB SGS 12 (CDI % a.d.)';
  } catch (e) { falhas.push('CDI (SGS 12): ' + e.message + (Object.keys(cdi).length ? ' (mantido o anterior)' : '')); fontes.CDI = 'BCB SGS 12 (mantido do anterior)'; }
  try {
    const l = await sgs(433, INICIO.slice(0, 8) + '01', hoje); if (!l.length) throw new Error('serie vazia');
    ipca = {}; for (const x of l) ipca[x.data.slice(0, 7)] = x.valor; fontes.IPCA = 'BCB SGS 433 (IPCA % a.m.)';
  } catch (e) { falhas.push('IPCA (SGS 433): ' + e.message + (Object.keys(ipca).length ? ' (mantido o anterior)' : '')); fontes.IPCA = 'BCB SGS 433 (mantido do anterior)'; }

  const out = { versao: new Date().toISOString(), inicio: INICIO, dias, precos, cdi, ipca, fontes, falhas };
  // compacto mas legivel: uma linha por serie
  const linhas = ['{', ` "versao": ${JSON.stringify(out.versao)},`, ` "inicio": ${JSON.stringify(INICIO)},`, ` "dias": ${JSON.stringify(dias)},`, ' "precos": {'];
  const ks = Object.keys(precos);
  ks.forEach((k, i) => linhas.push(`  ${JSON.stringify(k)}: ${JSON.stringify(precos[k])}${i < ks.length - 1 ? ',' : ''}`));
  linhas.push(' },', ` "cdi": ${JSON.stringify(cdi)},`, ` "ipca": ${JSON.stringify(ipca)},`, ` "fontes": ${JSON.stringify(fontes, null, 1).replace(/\n/g, '\n ')},`, ` "falhas": ${JSON.stringify(falhas)}`, '}');
  const txt = linhas.join('\n') + '\n';
  JSON.parse(txt); // sanidade
  if (process.env.HISTORICO_SECO === '1') console.log('[MODO SECO] historico.json NAO gravado');
  else fs.writeFileSync(ARQ, txt, { encoding: 'utf8' }); // utf8 sem BOM
  const comDado = ks.filter(k => precos[k].some(v => v != null)).length;
  console.log(`historico.json: ${dias.length} pregoes (${dias[0]} a ${dias[dias.length - 1]}), ${comDado}/${ks.length} series, CDI ${Object.keys(cdi).length} dias, IPCA ${Object.keys(ipca).length} meses, falhas=${falhas.length}`);
  falhas.forEach(f => console.log('  falha ' + f));
}
module.exports = { montarAlvos, yahooHist, sgs, INCORP, INICIO };
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
