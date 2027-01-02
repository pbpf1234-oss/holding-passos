'use strict';
// Testes da gravacao de val.v2 (card 03, 02/01/2027): so acrescenta, nao mexe nos campos antigos, numeros batem com o motor.
const test = require('node:test');
const assert = require('node:assert');
const A = require('../valuation_v2_aplicar.js');
const V2 = require('../valuation_v2.js');
const C = require('../carteira_dados.json');
const P = require('../premissas.json');

const copia = () => JSON.parse(JSON.stringify(C));

test('[AP-01] grava val.v2 nas 15 acoes e em mais nada; nenhum campo antigo muda', () => {
  const antes = copia(), d = copia();
  const r = A.aplicar(d, P);
  assert.equal(r.acoes, 15); assert.deepStrictEqual(r.achados, []);
  for (const a of d.ativos) {
    const o = antes.ativos.find(x => x.ticker === a.ticker), eAcao = V2.out.some(x => x.t === a.ticker);
    const { v2, ...valNovo } = a.val || {}; const { v2: _, ...valAntigo } = o.val || {};
    assert.deepStrictEqual(valNovo, valAntigo, a.ticker + ': campos antigos de val');
    const { val: _v1, ...resto } = a, { val: _v2, ...restoAntigo } = o;
    assert.deepStrictEqual(resto, restoAntigo, a.ticker + ': campos fora de val');
    assert.equal(!!(a.val && a.val.v2) && a.val.v2.tipo === 'acao', eAcao, a.ticker);
  }
});

test('[AP-02] val.v2 traz teto, faixa em ordem, justo, margem, confianca, veredito e memoria que fecha', () => {
  const d = copia(); A.aplicar(d, P);
  for (const a of d.ativos.filter(x => x.val && x.val.v2 && x.val.v2.tipo === 'acao')) {
    const v = a.val.v2, o = V2.out.find(x => x.t === a.ticker);
    assert.ok(v.teto != null && v.justo != null && v.margem != null && v.confianca >= 0 && v.confianca <= 100 && v.veredito && v.resumo, a.ticker);
    assert.ok(v.faixa.pessimista <= v.faixa.base + 0.01 && v.faixa.base <= v.faixa.otimista + 0.01, a.ticker + ' faixa em ordem');
    assert.equal(v.teto, Math.round(o.tetoV2 * 100) / 100); assert.equal(v.justo, v.faixa.base);
    assert.equal(v.memoria.anos.length, 10);
    assert.ok(Math.abs(v.memoria.vpFluxos + v.memoria.vpValorTerminal - v.memoria.justo) < 0.02, a.ticker + ' soma dos VPs = justo');
    assert.equal(v.tetoAnterior, Math.round(a.val.teto * 100) / 100, a.ticker + ': teto anterior = teto antigo gravado');
  }
});

test('[AP-03] BBAS3, KLBN4 e SAPR4 marcados EM REVISAO; ALERTA de ordem da faixa e macro igual a folha unica', () => {
  const d = copia(); A.aplicar(d, P);
  for (const t of ['BBAS3', 'KLBN4', 'SAPR4']) assert.equal(d.ativos.find(x => x.ticker === t).val.v2.emRevisao, true);
  assert.equal(d.ativos.find(x => x.ticker === 'WEGE3').val.v2.emRevisao, false);
  const m = d.ativos.find(x => x.ticker === 'BBAS3').val.v2.macro;
  assert.equal(m.ntnbReal, 0.072); assert.equal(m.ipcaLongo, 0.04); assert.ok(Math.abs(m.rfNominal - 0.1149) < 1e-4);
});

test('[AP-04] idempotente: aplicar duas vezes da o mesmo resultado', () => {
  const d1 = copia(); A.aplicar(d1, P); const d2 = JSON.parse(JSON.stringify(d1)); A.aplicar(d2, P);
  assert.deepStrictEqual(d2, d1);
});

test('[AP-05] nenhum ativo (fora EM REVISAO) fica com teto, justo, faixa, Ke ou g nulos/NaN; modulo nao le argv do chamador', () => {
  const d = copia(); A.aplicar(d, P);
  for (const a of d.ativos.filter(x => x.val && x.val.v2 && x.val.v2.tipo === 'acao')) {
    const v = a.val.v2;
    for (const [k, x] of Object.entries({ teto: v.teto, justo: v.justo, pess: v.faixa.pessimista, base: v.faixa.base, otim: v.faixa.otimista, ke: v.ke, g: v.g })) {
      assert.ok(typeof x === 'number' && isFinite(x), a.ticker + ': ' + k + ' = ' + x);
      if (k === 'teto' || k === 'justo') assert.ok(x > 0 || a.ticker === 'KLBN4', a.ticker + ' ' + k + ' <= 0');
    }
  }
  const { spawnSync } = require('node:child_process');
  const r = spawnSync(process.execPath, ['-e', "process.argv[2]='C:/qualquer/carteira_dados.json';const V=require('./valuation_v2.js');console.log(isFinite(V.out[0].tetoV2))"], { cwd: require('node:path').join(__dirname, '..'), encoding: 'utf8' });
  assert.equal(r.stdout.trim(), 'true');
});

test('[AP-06] COMPRAR so com teto numerico e cotacao <= teto; sem teto = SEM TETO', () => {
  const d = copia(); A.aplicar(d, P);
  for (const a of d.ativos.filter(x => x.val && x.val.v2 && x.val.v2.tipo === 'acao')) {
    const v = a.val.v2, px = a.preco;
    if (v.veredito === 'COMPRAR') assert.ok(typeof v.teto === 'number' && v.teto > 0 && px <= v.teto, a.ticker + ' COMPRAR sem estar abaixo do teto');
    if (!(typeof v.teto === 'number' && v.teto > 0)) assert.equal(v.veredito, 'SEM TETO', a.ticker);
  }
  const x = V2.calcular(P.acoes.find(t => t.ticker === 'WEGE3'), C.ativos.find(t => t.ticker === 'WEGE3'));
  assert.notEqual(x.verV2, 'COMPRAR');
});
