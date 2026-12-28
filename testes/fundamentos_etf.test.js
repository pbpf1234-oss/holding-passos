'use strict';
// Testes do fundamentos_etf.js: conversao da resposta do Yahoo, serie so desde o inicio, falha mantem o anterior, BTCBRL derivado,
// blocos antigos intactos e conferencia do cotacoes_longas.json gravado. Sem rede.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const E = require(path.join(R, 'fundamentos_etf.js'));
const ts = (a, m) => Date.UTC(a, m - 1, 1, 12) / 1000;
const resp = (pontos) => ({ chart: { result: [{ timestamp: pontos.map(p => ts(...p[0])), indicators: { quote: [{ close: pontos.map(p => p[1]) }], adjclose: [{ adjclose: pontos.map(p => p[2]) }] } }] } });

test('ETF-01 paraSerie: ETF novo comeca no 1o mes com cotacao (barras nulas descartadas, nada preenchido antes)', () => {
  const s = E.paraSerie(resp([[[2026, 9], null, null], [[2026, 10], null, null], [[2026, 11], 100.123456, 99.5], [[2026, 12], 104, null]]));
  assert.deepStrictEqual(Object.keys(s), ['2026-11', '2026-12']);
  assert.deepStrictEqual(s['2026-11'], { c: 100.1235, a: 99.5 });
  assert.deepStrictEqual(s['2026-12'], { c: 104, a: 104 });
  assert.throws(() => E.paraSerie({ chart: { result: null } }), /sem dados/);
  assert.throws(() => E.paraSerie(resp([[[2026, 1], null, null]])), /serie vazia/);
});

test('ETF-02 montar: falha mantem a serie anterior, vai para falhas[] e nao toca acoes/fiis/ibov/cdi/ipca', async () => {
  const ant = { acoes: { A: { '2026-01': { c: 1, a: 1 } } }, fiis: { F: {} }, ibov: { x: 1 }, cdi: { y: 1 }, ipca: { z: 1 }, falhas: ['IFIX: x', 'ETF VOO (VOO): velho', 'FII Y: z'], etfs: { VOO: { '2026-01': { c: 5, a: 5 } } } };
  const mk = v => ({ '2026-11': { c: v, a: v } });
  const c = (await E.montar(ant, async sim => { if (sim === 'VOO') throw new Error('HTTP 500'); return mk(sim.length); })).c;
  assert.deepStrictEqual(c.etfs.VOO, ant.etfs.VOO);                      // falhou: mantida
  assert.deepStrictEqual(c.etfs.GOLD11, mk('GOLD11.SA'.length));
  assert.deepStrictEqual(Object.keys(c.etfs).sort(), ['GOLD11', 'GPUS11', 'MUND11', 'SPHQ', 'VOO']);
  assert.deepStrictEqual(Object.keys(c.cripto).sort(), ['BTCBRL', 'BTCUSD']);
  assert.ok(c.dolar && c.sp500);
  for (const k of ['acoes', 'fiis', 'ibov', 'cdi', 'ipca']) assert.deepStrictEqual(c[k], ant[k]);
  assert.ok(c.falhas.some(f => /^ETF VOO/.test(f) && /HTTP 500/.test(f)));
  assert.ok(!c.falhas.includes('ETF VOO (VOO): velho'));                  // falha antiga do mesmo grupo sai; a de outro grupo fica
  assert.ok(c.falhas.includes('IFIX: x') && c.falhas.includes('FII Y: z'));
});

test('ETF-03 BTCBRL derivado de BTC-USD x dolar so nos meses com as duas series (Yahoo sem BTC-BRL)', async () => {
  const busca = async sim => {
    if (sim === 'BTC-BRL') throw new Error('HTTP 404');
    if (sim === 'BTC-USD') return { '2026-10': { c: 100, a: 100 }, '2026-11': { c: 200, a: 200 } };
    if (sim === 'BRL=X') return { '2026-11': { c: 5, a: 5 } };
    return { '2026-11': { c: 1, a: 1 } };
  };
  const { c, falhas } = await E.montar({}, busca);
  assert.deepStrictEqual(c.cripto.BTCBRL, { '2026-11': { c: 1000, a: 1000 } });   // 2026-10 sem dolar: fica de fora
  assert.ok(c.derivados['cripto.BTCBRL']);
  assert.ok(!falhas.some(f => /BTCBRL/.test(f)));
});

test('ETF-04 cotacoes_longas.json gravado: blocos novos no formato {c,a}, blocos antigos presentes, sem mes anterior ao inicio', () => {
  const arq = path.join(R, 'cotacoes_longas.json'); if (!fs.existsSync(arq)) return;
  const c = JSON.parse(fs.readFileSync(arq, 'utf8').replace(/^﻿/, ''));
  if (!c.etfs) return;                                                      // ainda nao rodou
  for (const k of ['acoes', 'fiis', 'ibov', 'cdi', 'ipca']) assert.ok(c[k], 'bloco antigo ' + k);
  const series = [...Object.values(c.etfs), ...Object.values(c.cripto), c.dolar, c.sp500];
  for (const s of series) {
    const ms = Object.keys(s); assert.ok(ms.length > 0);
    for (const m of ms) { assert.match(m, /^\d{4}-\d{2}$/); assert.ok(s[m].c > 0 && s[m].a > 0); }
    assert.deepStrictEqual(ms, [...ms].sort());
  }
  assert.ok(Object.keys(c.etfs.MUND11)[0] >= '2026-01', 'MUND11 e novo: serie so desde o inicio');
});

test('ETF-05 paraSerie: rotulo do mes no fuso da bolsa (meta.exchangeTimezoneName); dolar e BTC nao caem no mes anterior', () => {
  const r = (tz, isos, cls) => ({ chart: { result: [{ meta: tz ? { exchangeTimezoneName: tz } : undefined, timestamp: isos.map(x => Date.parse(x) / 1000), indicators: { quote: [{ close: cls }] } }] } });
  // BRL=X (Europe/London): barra de setembro em 31/08 23:00Z (BST), de novembro e dezembro em 00:00Z (GMT); ultima barra = cotacao do dia
  assert.deepStrictEqual(Object.keys(E.paraSerie(r('Europe/London', ['2026-08-31T23:00:00Z', '2026-11-01T00:00:00Z', '2026-12-01T00:00:00Z', '2026-12-28T15:17:33Z'], [5.2029, 5.5576, 5.6452, 5.6766]))), ['2026-09', '2026-11', '2026-12']);
  assert.strictEqual(E.paraSerie(r('Europe/London', ['2026-11-01T00:00:00Z'], [5.5576]))['2026-11'].c, 5.5576);
  // BTC-USD (UTC): 01/11 00:00Z e novembro, nao outubro
  assert.deepStrictEqual(Object.keys(E.paraSerie(r('UTC', ['2026-11-01T00:00:00Z', '2026-12-01T00:00:00Z'], [59535.66, 49297.64]))), ['2026-11', '2026-12']);
  // B3 e NY: mesmo rotulo de antes
  assert.deepStrictEqual(Object.keys(E.paraSerie(r('America/Sao_Paulo', ['2026-11-01T03:00:00Z', '2026-12-01T03:00:00Z'], [123.76, 126.25]))), ['2026-11', '2026-12']);
  assert.deepStrictEqual(Object.keys(E.paraSerie(r('America/New_York', ['2026-11-01T04:00:00Z', '2026-12-01T05:00:00Z'], [82.54, 84.55]))), ['2026-11', '2026-12']);
  // sem meta ou fuso invalido: Sao Paulo (comportamento antigo)
  assert.deepStrictEqual(Object.keys(E.paraSerie(r(null, ['2026-12-01T00:00:00Z'], [1]))), ['2026-11']);
  assert.strictEqual(E.mesNoFuso(Date.parse('2026-12-01T00:00:00Z') / 1000, 'Fuso/Inexistente'), '2026-11');
});
