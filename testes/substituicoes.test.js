// Correcoes de lancamento (substitui/cadeia): regra unica do canal automatico e da copia manual (revisao do Lince, 26/12/2026).
const test = require('node:test'), assert = require('node:assert');
const AL = require('../aplicar_lancamentos.js');
const base = (apl = [], canc = [], conc = [], linh = { _legado: [] }) => JSON.stringify({ lancamentosAplicados: apl, lancamentosCancelados: canc, lancamentosConciliar: conc, ...(linh ? { lancamentosLinhagem: linh } : {}), acoes: [] }, null, 2);   // padrao: estado depois da migracao (linhagem ja existe)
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

// Rodada 5 (Lince): estado entre rodadas, dedupe, legado
const rodada = (texto, ops) => AL.decidirSubstituicoes(texto, ops);
test('SUB-9: entre rodadas: B aceita para a raiz A; irma D chegando depois vai para conciliar (nao soma 28); 3a irma tambem', () => {
  const B = op('B', { substitui: 'A', cadeia: ['A'], qtd: 12 }), D = op('D', { substitui: 'A', cadeia: ['A'], qtd: 16 }), E = op('E', { substitui: 'A', cadeia: ['A'], qtd: 20 });
  const r1 = rodada(base([], ['A']), [B]); assert.deepEqual(ids(r1), ['B']);
  const P = JSON.parse(r1.texto); P.lancamentosAplicados = ['B'];
  const r2 = rodada(JSON.stringify(P, null, 2), [B, D]); assert.deepEqual(ids(r2), []); assert.deepEqual(conc(r2), ['D']);
  const r3 = rodada(r2.texto, [E]); assert.deepEqual(ids(r3), []); assert.deepEqual(conc(r3), ['D', 'E']);
  assert.equal(JSON.parse(r3.texto).lancamentosLinhagem.A.aceita, 'B');
});
test('SUB-10: disputa aberta bloqueia nova irma em rodada seguinte', () => {
  const r1 = rodada(base([], ['A']), [op('B', { substitui: 'A', cadeia: ['A'] }), op('D', { substitui: 'A', cadeia: ['A'] })]);
  const r2 = rodada(r1.texto, [op('E', { substitui: 'A', cadeia: ['A'] })]);
  assert.deepEqual(ids(r2), []); assert.deepEqual(conc(r2), ['B', 'D', 'E']);
});
test('SUB-11: legado sem cadeia (so substitui) = linhagem nao comprovavel -> conciliar', () => {
  const r = rodada(base(['A'], ['B']), [op('C', { substitui: 'B' })]);
  assert.deepEqual(ids(r), []); assert.deepEqual(conc(r), ['C']);
});
test('SUB-12: mesmo id repetido: igual = um so (nao vira 20 nem bifurcacao); divergente = conciliar', () => {
  assert.deepEqual(ids(rodada(base(), [op('X'), op('X')])), ['X']);
  const B = op('B', { substitui: 'A', cadeia: ['A'] });
  assert.deepEqual(ids(rodada(base([], ['A']), [B, { ...B }])), ['B']);
  const r = rodada(base(), [op('X'), op('X', { qtd: 99 })]); assert.deepEqual(ids(r), []); assert.deepEqual(conc(r), ['X']);
  assert.throws(() => AL.lerOps(JSON.stringify({ ops: [op('X'), op('X', { qtd: 99 })] })), /mesmo id/);
});
test('SUB-13: reenvio identico de op ja aplicada nao reaplica', () => {
  assert.deepEqual(ids(rodada(base(['X']), [op('X')])), []);
});

// Rodada 6 (Lince)
test('SUB-14: cadeia vazia, ausente ou que nao termina na antecessora = conciliar', () => {
  assert.deepEqual(conc(rodada(base([], ['A']), [op('B', { substitui: 'A', cadeia: [] })])), ['B']);
  assert.deepEqual(conc(rodada(base([], ['A', 'B']), [op('C', { substitui: 'B', cadeia: ['A'] })])), ['C']);
});
test('SUB-15: mesmo conteudo com chaves em outra ordem = igual (nao concilia, nao recusa)', () => {
  const x = op('X'), y = {}; for (const k of Object.keys(x).reverse()) y[k] = x[k];
  assert.deepEqual(ids(rodada(base(), [x, y])), ['X']);
  assert.doesNotThrow(() => AL.lerOps(JSON.stringify({ ops: [x, y] })));
});
test('SUB-16: migracao: raiz cancelada antes da linhagem existir = vinculo duvidoso -> conciliar; raiz cancelada depois entra', () => {
  const D = op('D', { substitui: 'A', cadeia: ['A'] });
  const r = rodada(base(['B'], ['A'], [], null), [D]); assert.deepEqual(ids(r), []); assert.deepEqual(conc(r), ['D']);
  const P = JSON.parse(base()); P.lancamentosLinhagem = { _legado: [] }; P.lancamentosCancelados = ['A'];
  assert.deepEqual(ids(rodada(JSON.stringify(P, null, 2), [D])), ['D']);
});

// Rodada 7 (Lince)
test('SUB-17: linhagem antiga sem _legado: cancelados antigos viram legado (correcao deles = conciliar)', () => {
  const P = JSON.parse(base([], ['K', 'A'], [], { A: { aceita: null, disputa: [] } }));
  const t = AL.registrarCancelados(JSON.stringify(P, null, 2), []).texto;
  const r = AL.decidirSubstituicoes(t, [op('Z', { substitui: 'K', cadeia: ['K'] })]);
  assert.deepEqual(ids(r), []); assert.deepEqual(conc(r), ['Z']);
});
test('SUB-18: primeira rodada sem linhagem: cancelar A e enviar B no mesmo lote -> B entra (migracao antes do cancelamento)', () => {
  const t = AL.registrarCancelados(base([], [], [], null), ['A']).texto;
  const r = AL.decidirSubstituicoes(t, [op('B', { substitui: 'A', cadeia: ['A'] })]);
  assert.deepEqual(ids(r), ['B']); assert.deepEqual(conc(r), []);
});
test('SUB-19: variante divergente de id ja aplicado em rodada posterior -> conciliar (assinatura persistida)', () => {
  const r1 = AL.decidirSubstituicoes(base(), [op('B', { qtd: 12 })]); assert.deepEqual(ids(r1), ['B']);
  const P = JSON.parse(r1.texto); P.lancamentosAplicados = ['B'];
  const t = JSON.stringify(P, null, 2);
  assert.deepEqual(conc(AL.decidirSubstituicoes(t, [op('B', { qtd: 99 })])), ['B']);
  assert.deepEqual(conc(AL.decidirSubstituicoes(t, [op('B', { qtd: 12 })])), []);
});
