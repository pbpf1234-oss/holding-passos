'use strict';
// Lancamento feito a mao pelo Comite (envio do app fora do ar): a mesma operacao vinda depois do app nao entra em dobro.
const test = require('node:test');
const assert = require('node:assert');
const AL = require('../aplicar_lancamentos.js');

const base = () => JSON.stringify({
  lancamentosManuais: [{ ref: 'manual-1', papel: 'KLBN4', tipo: 'compra', data: '2026-12-21', qtd: 80, preco: 2.76, idApp: null }],
  lancamentosAplicados: ['manual-1'],
  acoes: [{ ticker: 'KLBN4', qtd: 300, pm: 3.2123 }]
}, null, 2);
const op = (x = {}) => ({ id: 'op-app-1', ticker: 'KLBN4', tipo: 'compra', data: '2026-12-21', qtd: 80, preco: 2.76, ...x });

test('[MAN-01] op do app igual ao lancamento manual so registra o id (posicao nao muda)', () => {
  const r = AL.aplicarNoTexto(base(), [op()]);
  const P = JSON.parse(r.texto);
  assert.equal(P.acoes[0].qtd, 300); assert.equal(P.acoes[0].pm, 3.2123);
  assert.ok(P.lancamentosAplicados.includes('op-app-1'));
  assert.equal(P.lancamentosManuais[0].idApp, 'op-app-1');
  assert.equal(r.absorvidos, 1); assert.equal(r.aplicados, 0);
  const r2 = AL.aplicarNoTexto(r.texto, [op()]);   // de novo: idempotente
  assert.equal(r2.texto, r.texto);
});
test('[MAN-02] uma 2a op identica (outro id) entra: cada lancamento manual absorve uma so', () => {
  const r = AL.aplicarNoTexto(base(), [op(), op({ id: 'op-app-2' })]);
  assert.equal(JSON.parse(r.texto).acoes[0].qtd, 380); assert.equal(r.absorvidos, 1); assert.equal(r.aplicados, 1);
});
test('[MAN-03] op diferente (preco/qtd/data) aplica normalmente', () => {
  for (const x of [{ preco: 2.77 }, { qtd: 81 }, { data: '2026-12-22' }]) assert.equal(AL.aplicarNoTexto(base(), [op(x)]).absorvidos, 0);
});
test('[MAN-04] entrada manual nao usa a chave "ticker" (o localizador de ativos acharia a entrada errada)', () => {
  const P = JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'premissas.json'), 'utf8'));
  for (const m of P.lancamentosManuais || []) assert.equal(m.ticker, undefined);
});
