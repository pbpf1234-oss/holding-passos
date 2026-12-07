'use strict';
// Detecta proventos NOVOS (dividendo, JCP, rendimento de FII) dos ativos em carteira via Yahoo (events=div)
// e avisa no ntfy UMA vez cada, com Dividend Yield sobre a cotacao atual e Yield on Cost sobre o preco medio.
// Estado em proventos_estado.json (evita repetir). Node >= 18. Uso: node proventos.js
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const NTFY = process.env.NTFY_URL || 'https://ntfy.sh/';
const TOPICO = process.env.NTFY_TOPIC || 'holding-paulo-passos-9842';
const JANELA_PRIMEIRA_RODADA_DIAS = 3; // na 1a execucao so avisa o que e muito recente (nao despeja o historico)
const sleep = ms => new Promise(r => setTimeout(r, ms));
const lerJson = f => { try { return JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8').replace(/^﻿/, '')); } catch { return null; } };
const nf = (v, d = 2) => Number(v).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });

async function dividendos(simbolo) {
  for (let t = 0; t < 3; t++) {
    const host = t % 2 === 0 ? 'query1.finance.yahoo.com' : 'query2.finance.yahoo.com';
    const url = `https://${host}/v8/finance/chart/${encodeURIComponent(simbolo)}?range=3mo&interval=1d&events=div`;
    const c = new AbortController(); const to = setTimeout(() => c.abort(), 15000);
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: c.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json(); const res = j.chart && j.chart.result && j.chart.result[0];
      if (!res) throw new Error('sem resultado');
      const ev = (res.events && res.events.dividends) || {};
      return Object.values(ev).map(e => ({ data: new Date(e.date * 1000).toISOString().slice(0, 10), v: Number(e.amount) })).filter(e => e.v > 0);
    } catch (e) { if (t === 2) throw e; await sleep(1500 * (t + 1)); } finally { clearTimeout(to); }
  }
}

async function avisar(titulo, corpo) {
  const r = await fetch(NTFY + TOPICO, { method: 'POST', headers: { Title: titulo.normalize('NFD').replace(/[̀-ͯ]/g, ''), Tags: 'moneybag' }, body: corpo });
  if (!r.ok) throw new Error('ntfy HTTP ' + r.status);
}

async function main() {
  const dados = lerJson('carteira_dados.json'), cot = (lerJson('cotacoes.json') || {}).cotacoes || {};
  if (!dados) throw new Error('carteira_dados.json ilegivel');
  const primeira = !fs.existsSync(path.join(DIR, 'proventos_estado.json'));
  const estado = lerJson('proventos_estado.json') || { vistos: {} };
  const hoje = Date.now(), falhas = []; let novos = 0;
  const alvos = (dados.ativos || []).filter(a => a.qtd > 0 && (a.classe === 'acoes' || a.classe === 'fiis') && !/\s/.test(a.ticker));
  for (const a of alvos) {
    let evs; try { evs = await dividendos(a.ticker + '.SA'); } catch (e) { falhas.push(a.ticker + ': ' + e.message); continue; }
    for (const e of evs) {
      const chave = `${a.ticker}|${e.data}|${e.v}`;
      if (estado.vistos[chave]) continue;
      const recente = (hoje - Date.parse(e.data)) / 864e5 <= JANELA_PRIMEIRA_RODADA_DIAS;
      estado.vistos[chave] = new Date().toISOString().slice(0, 10);
      if (primeira && !recente) continue; // historico: marca sem avisar
      const preco = (cot[a.ticker] && cot[a.ticker].p) || a.preco, fii = a.classe === 'fiis';
      const y = preco > 0 ? e.v / preco * 100 : null, yc = a.pm > 0 ? e.v / a.pm * 100 : null;
      const L = [`R$ ${nf(e.v, 4)} por ${fii ? 'cota' : 'acao'} (data com/ex: ${e.data.split('-').reverse().join('/')}; valor bruto por papel)`];
      if (y != null) L.push(`Dividend yield: ${nf(y, 2)}% sobre a cotacao atual de R$ ${nf(preco)}` + (fii ? ` (aprox. ${nf(y * 12, 1)}% a.a. se mantido)` : ''));
      if (yc != null) L.push(`Yield on Cost: ${nf(yc, 2)}% sobre o seu preco medio de R$ ${nf(a.pm)}` + (fii ? ` (aprox. ${nf(yc * 12, 1)}% a.a.)` : ''));
      const bruto = a.qtd * e.v, qt = `${nf(a.qtd, 0)} ${fii ? 'cota(s)' : 'acao(oes)'}`;
      if (fii) L.push(`Voce tem ${qt}: recebe R$ ${nf(bruto)} (rendimento de FII e isento de IR para pessoa fisica).`);
      else L.push(`Voce tem ${qt}: bruto R$ ${nf(bruto)}.`, `Se for JCP (IR 15% retido): voce recebe LIQUIDO R$ ${nf(bruto * 0.85)}.`, `Se for dividendo: recebe R$ ${nf(bruto)} (isento).`);
      await avisar(`${a.ticker}: ${fii ? 'rendimento' : 'provento'} de R$ ${nf(e.v, 2)} por ${fii ? 'cota' : 'acao'}`, L.join('\n'));
      novos++;
    }
    await sleep(300);
  }
  // poda: guarda so os ultimos 400 dias
  for (const k of Object.keys(estado.vistos)) if ((hoje - Date.parse(k.split('|')[1])) / 864e5 > 400) delete estado.vistos[k];
  fs.writeFileSync(path.join(DIR, 'proventos_estado.json'), JSON.stringify(estado, null, 1), 'utf8');
  console.log(`proventos: ${alvos.length} ativos, ${novos} aviso(s), falhas=${falhas.length}`);
  falhas.forEach(f => console.log('  falha ' + f));
}
main().catch(e => { console.error(e); process.exit(1); });
