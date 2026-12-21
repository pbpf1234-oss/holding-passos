'use strict';
// Cadastro automatico de ativo comprado que so existe no radar/Tesouro (aplicar_lancamentos.js + lancamentos_receber.js).
const test = require('node:test');
const assert = require('node:assert/strict');
const AL = require('../aplicar_lancamentos.js');
const R = require('../lancamentos_receber.js');

const radar = t => ({ ticker: t, nome: t, info: 'info ' + t + ' [a] {b}', score: 7, rank: 4, recomendacao: 'COMPRAR', porque: 'aspas " e ] no texto', preco: 65.19, pesoAnticiclico: 13, consenso: { tetoExposicaoPct: 9 } });
const base = (etfs = ['VEA', 'XLP', 'IAU']) => JSON.stringify({ lancamentosAplicados: [], acoes: [{ ticker: 'KLBN4', qtd: 220, pm: 3.3768 }], fiis: [{ ticker: 'XPML11', qtd: 0, pm: null }],
  outros: [{ ticker: 'VOO', classe: 'etfs', moeda: 'USD', qtd: 1, investido: 600, saldo: 610 }], radarEtfs: etfs.map(radar), comite: { ata: 'x' } }, null, 2);
const TES = { 'Tesouro Prefixado 2029': { pu: 750.5, taxa: 13.2, data: '2026-12-18', vencimento: '2029-01-01' } };
const op = (ticker, o = {}) => ({ id: 'op-' + ticker + (o.n || ''), ticker, tipo: 'compra', data: '2026-12-28', qtd: 2, preco: 80, taxas: 1, ...o });
const P = r => JSON.parse(r.texto);

test('[CAD-01] ETF do radar vira posicao em USD, sai do radar e mantem o parecer', () => {
  const r = AL.aplicarNoTexto(base(), [op('XLP')]);
  const a = P(r).outros.find(x => x.ticker === 'XLP');
  assert.deepEqual([a.classe, a.moeda, a.qtd, a.investido, a.saldo, a.score], ['etfs', 'USD', 2, 161, 160, 7]);
  assert.equal(a.consenso.tetoExposicaoPct, 9); assert.equal(a.nome, undefined);
  assert.deepEqual(P(r).radarEtfs.map(x => x.ticker), ['VEA', 'IAU']); assert.deepEqual(r.cadastrados, ['XLP']);
  assert.equal(P(r).comite.ata, 'x');
});
test('[CAD-02] remove o primeiro, o ultimo e o unico item do radar sem quebrar o JSON', () => {
  for (const [lista, t] of [[['VEA', 'XLP'], 'VEA'], [['VEA', 'XLP'], 'XLP'], [['IAU'], 'IAU']]) {
    const j = P(AL.aplicarNoTexto(base(lista), [op(t)]));
    assert.deepEqual(j.radarEtfs.map(x => x.ticker), lista.filter(x => x !== t));
    assert.equal(j.outros.at(-1).ticker, t);
  }
});
test('[CAD-03] varios de uma vez, nome em caixa alta e duas compras do mesmo ETF', () => {
  const r = AL.aplicarNoTexto(base(), [op('vea'), op('VEA', { n: '2' }), op('IAU'), op('TESOURO PREFIXADO 2029', { qtd: 0.1, preco: 760, taxas: 0 })], { tesouro: TES });
  const o = P(r).outros;
  assert.equal(o.filter(x => x.ticker === 'VEA').length, 1); assert.equal(o.find(x => x.ticker === 'VEA').qtd, 4);
  const t = o.find(x => x.ticker === 'Tesouro Prefixado 2029');
  assert.deepEqual([t.classe, t.qtd, t.investido, t.saldo, t.moeda], ['tesouro', 0.1, 76, 76, undefined]);
  assert.match(t.info, /01\/01\/2029 · taxa 13,2%/);
});
test('[CAD-04] ticker fora da politica continua recusado; FII radar (qtd 0) aplica normalmente', () => {
  for (const t of ['AAPL', 'Tesouro Prefixado 2031', 'CDB Banco X']) assert.throws(() => AL.aplicarNoTexto(base(), [op(t)], { tesouro: TES }), /nao encontrado/);
  assert.equal(P(AL.aplicarNoTexto(base(), [op('XPML11')])).fiis[0].qtd, 2);
});
test('[CAD-05] receptor: venda de ETF sem posicao falha sem cadastrar; reaplicar nao duplica', () => {
  const j = o => ({ ops: o, cancelados: new Set(), caixa: null });
  const v = R.aplicar(base(), j([op('XLP', { tipo: 'venda' }), op('IAU')]), TES);
  assert.deepEqual(v.falhas, ['XLP']); assert.deepEqual(v.cadastrados, ['IAU']);
  assert.deepEqual(P(v).radarEtfs.map(x => x.ticker), ['VEA', 'XLP']);
  assert.equal(R.aplicar(v.texto, j([op('IAU')]), TES).texto, v.texto);
});
