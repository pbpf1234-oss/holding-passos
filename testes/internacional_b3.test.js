'use strict';
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const { planoAporte } = require(path.join(R, 'motor_aporte.js'));
const { aplicarNoTexto } = require(path.join(R, 'aplicar_lancamentos.js'));
const ler = f => fs.readFileSync(path.join(R, f), 'utf8').replace(/^\uFEFF/, '');
const B3 = { GPUS11: [126.72, 20], GOLD11: [21.34, 12], MUND11: [103.97, 68] };

const classes = [{ id: 'etfs', nome: 'Internacional', meta: 25, min: 20, max: 30 }, { id: 'caixa', nome: 'Caixa', meta: 0, min: 0, max: 10 }];
const etf = (t, preco, val, ex = {}) => ({ id: t, ticker: t, classe: 'etfs', setor: '—', moeda: 'BRL', qtd: 0, preco, status: 'Saudável', val, ...ex });
const base = () => [...Object.entries(B3).map(([t, [p, w]]) => etf(t, p, { pesoFixo: w })),
  etf('VOO', 100, { semAporte: 'Mantido no exterior, sem novos aportes por decisão do dono' }, { moeda: 'USD', qtd: 1 }),
  { id: 'OUTRO', ticker: 'OUTRO', classe: 'cripto', qtd: 1, preco: 100000, moeda: 'BRL', status: 'Saudável' }];
const rodar = (aporte, ativos = base()) => planoAporte({ ativos, classes, fx: 5, settings: {}, aporte });
const por = P => Object.fromEntries(P.compras.map(c => [c.a.ticker, c]));

test('INT-01 divisao 20/12/68 em cotas inteiras; VOO nao compra e conta na classe', () => {
  const P = rodar(5000), c = por(P);
  assert.ok(!c.VOO);
  assert.strictEqual(P.cl.find(x => x.c.id === 'etfs').val, 500);
  for (const [t, [p, w]] of Object.entries(B3)) {
    assert.ok(Number.isInteger(c[t].un), t);
    assert.ok(Math.abs(c[t].valor - w / 100 * P.gasto) <= p, t + ' fora de uma cota da fatia');
  }
  const r = P.rank.etfs.find(x => x.a.ticker === 'VOO');
  assert.ok(r.semAporte && !r.ok);
  assert.doesNotMatch(r.reasons.join(' '), /quarentena|fundamento/i);
});

test('INT-02 teto de 10%: excedente do MUND11 nao vai para os outros ETFs', () => {
  const ativos = base();
  ativos[2].qtd = 90; // MUND11 ~ R$ 9.357 de ~ 110 mil: perto do teto
  ativos[2].preco = 120;
  const P = rodar(5000, ativos), c = por(P), Tn = P.Tn;
  assert.ok(90 * 120 + (c.MUND11 ? c.MUND11.valor : 0) <= 0.10 * Tn + 0.01);
  const g = (c.GPUS11 ? c.GPUS11.valor : 0), o = (c.GOLD11 ? c.GOLD11.valor : 0);
  assert.ok(g <= 0.20 * 5000 + 126.72 && o <= 0.12 * 5000 + 21.34, 'GPUS11/GOLD11 nao absorvem a sobra');
});

test('INT-03 base oficial: 3 ETFs com peso da nota e todos os outros ETFs sem aporte', () => {
  const D = JSON.parse(ler('carteira_dados.json'));
  for (const a of D.ativos.filter(k => k.classe === 'etfs')) {
    if (B3[a.ticker]) { assert.strictEqual(a.moeda, 'BRL'); assert.strictEqual(a.val.pesoFixo, B3[a.ticker][1]); assert.ok(!a.val.semAporte); }
    else { assert.ok(a.val.semAporte, a.ticker); assert.doesNotMatch(String(a.val.recomendacao || ''), /COMPRAR/); }
  }
});

test('INT-04 compra dos 3 ETFs pelo canal de lancamentos aplica sozinha', () => {
  const ops = Object.keys(B3).map((t, i) => ({ id: 'int-' + i, ticker: t, tipo: 'compra', qtd: 2, preco: B3[t][0], data: '2026-12-21', taxas: 0 }));
  const r = aplicarNoTexto(ler('premissas.json'), ops, { tesouro: {} });
  assert.strictEqual(r.aplicados, 3);
  for (const o of JSON.parse(r.texto).outros.filter(x => B3[x.ticker])) { assert.strictEqual(o.moeda, 'BRL'); assert.ok(o.qtd >= 2); assert.ok(o.saldo > 0); }
});
