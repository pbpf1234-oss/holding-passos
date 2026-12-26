// Correcoes de lancamento (substitui/cadeia): regra unica do canal automatico e da copia manual (revisao do Lince, 26/12/2026).
const test = require('node:test'), assert = require('node:assert');
const AL = require('../aplicar_lancamentos.js');
const base = (apl = [], canc = [], conc = []) => JSON.stringify({ lancamentosAplicados: apl, lancamentosCancelados: canc, lancamentosConciliar: conc, acoes: [] }, null, 2);
const op = (id, extra = {}) => ({ id, ticker: 'KLBN4', tipo: 'compra', data: '2026-12-20', qtd: 10, preco: 3, taxas: 0, ...extra });
const ids = r => r.ops.map(o => o.id).sort();
const conc = r => (JSON.parse(r.texto).lancamentosConciliar || []).slice().sort();

test('SUB-1: A aplicada, B corrige A, C corrige B (B cancelada): C vai para conciliar, nada soma', () => {
  const r = AL.decidirSubstituicoes(base(['A'], ['B']), [op('C', { substitui: 'B', cadeia: ['A', 'B'] })]);
  assert.deepEqual(ids(r), []); assert.deepEqual(conc(r), ['C']);
});
test('SUB-2: A cancelada (nunca aplicada), B corrige A: B entra', () => {
  const r = AL.decidirSubstituicoes(base([], ['A']), [op('B', { substitui: 'A', cadeia: ['A'] })]);
  assert.deepEqual(ids(r), ['B']); assert.deepEqual(conc(r), []);
});
test('SUB-3: offline, intermediaria nunca saiu: C herda cadeia de A; A aplicada -> conciliar; A cancelada -> entra', () => {
  const C = op('C', { substitui: 'A', cadeia: ['A'] });
  assert.deepEqual(conc(AL.decidirSubstituicoes(base(['A']), [C])), ['C']);
  assert.deepEqual(ids(AL.decidirSubstituicoes(base([], ['A']), [C])), ['C']);
});
test('SUB-4: bifurcacao (duas correcoes vivas de A cancelada) -> as duas para conciliar', () => {
  const r = AL.decidirSubstituicoes(base([], ['A']), [op('B', { substitui: 'A', cadeia: ['A'], qtd: 12 }), op('C', { substitui: 'A', cadeia: ['A'], qtd: 16 })]);
  assert.deepEqual(ids(r), []); assert.deepEqual(conc(r), ['B', 'C']);
});
test('SUB-5: bifurcacao funda (C corrige A; D corrige B cancelada que corrigia A) -> conciliar', () => {
  const r = AL.decidirSubstituicoes(base([], ['A', 'B']), [op('C', { substitui: 'A', cadeia: ['A'] }), op('D', { substitui: 'B', cadeia: ['A', 'B'] })]);
  assert.deepEqual(ids(r), []); assert.deepEqual(conc(r), ['C', 'D']);
});
test('SUB-6: antecessora ainda nao cancelada -> correcao espera e a antecessora viva nao e aplicada', () => {
  const r = AL.decidirSubstituicoes(base(), [op('A'), op('B', { substitui: 'A', cadeia: ['A'] })]);
  assert.deepEqual(ids(r), []); assert.deepEqual(conc(r), []); assert.equal(r.aguardando, 2);
});
test('SUB-7: cadeia exige TODAS as antecessoras canceladas', () => {
  const C = op('C', { substitui: 'B', cadeia: ['A', 'B'] });
  assert.deepEqual(ids(AL.decidirSubstituicoes(base([], ['B']), [C])), []);
  assert.deepEqual(ids(AL.decidirSubstituicoes(base([], ['A', 'B']), [C])), ['C']);
});
test('SUB-8: descendente de quem esta em conciliacao vai junto; op sem correcao passa', () => {
  const r = AL.decidirSubstituicoes(base([], ['B'], ['B']), [op('C', { substitui: 'B', cadeia: ['A', 'B'] }), op('X')]);
  assert.deepEqual(ids(r), ['X']); assert.deepEqual(conc(r), ['B', 'C']);
});
