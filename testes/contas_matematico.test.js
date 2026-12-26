'use strict';
// Casos feitos a mao pelo Matematico (Prumo, 26/12/2026): custo por preco do movimento, valor liquido da fonte, ETF da B3, IR por linha e yield on cost.
const test = require('node:test');
const assert = require('node:assert');
const R = require('../rentabilidade.js');
const PC = require('../proventos_carteira.js');

const DIAS = ['2026-10-01', '2026-10-02', '2026-10-05', '2026-10-06', '2026-10-07'];
const hist = (precos) => ({ dias: DIAS, precos: { IBOV: [100, 100, 100, 100, 100], ...precos }, cdi: {}, ipca: {} });
const ativo = (ticker, qtd, pm, classe = 'acoes') => ({ ticker, classe, qtd, pm, moeda: 'BRL' });

test('[MA-01] custo de cada compra = preco do extrato (nao o fechamento do dia); total continua = qtd x PM', () => {
  // AAA3 fecha [10,10,11,11,12.1]. Compra 10 @ 9,50 em 02/10 (fechamento 10) e 10 @ 11 em 06/10 (fechamento 11). Custo real 95 + 110 = 205 = 20 x PM 10,25.
  const movs = [{ data: '2026-10-02', papel: 'AAA3', qtd: 10, preco: 9.5, tipo: 'compra' }, { data: '2026-10-06', papel: 'AAA3', qtd: 10, preco: 11, tipo: 'compra' }];
  const r = R.calcular({ historico: hist({ AAA3: [10, 10, 11, 11, 12.1] }), movimentos: movs, ativos: [ativo('AAA3', 20, 10.25)] });
  assert.equal(r.investido[0], 95);                 // 1o dia: o que saiu do bolso (e nao 100 = fechamento)
  assert.equal(r.investido[r.investido.length - 1], 205);
  assert.equal(r.valor[r.valor.length - 1], 242);   // 20 x 12,10
  assert.equal(r.ganho[r.ganho.length - 1], 37);    // 242 - 205
  assert.equal(r.total.carteira, 21);               // 1,10 x 1,00 x 1,10 = 1,21
  assert.deepStrictEqual(r.estimados, []);
});

test('[MA-02] compra em R$ sem preco mas com TOTAL (ex.: BTC): custo = total do lancamento, nao o fechamento', () => {
  const movs = [{ data: '2026-10-02', papel: 'BBB3', qtd: 2, total: 20, tipo: 'compra' }, { data: '2026-10-06', papel: 'BBB3', qtd: 1, total: 15, tipo: 'compra' }];
  const r = R.calcular({ historico: hist({ BBB3: [10, 10, 10, 10, 10] }), movimentos: movs, ativos: [ativo('BBB3', 3, 35 / 3)] });
  assert.equal(r.investido[0], 20);
  assert.equal(r.investido[r.investido.length - 1], 35);
  assert.equal(r.valor[r.valor.length - 1], 30);
  assert.equal(r.ganho[r.ganho.length - 1], -5);
});

test('[MA-03] compra sem preco em UMA data = custo exato qtd x PM (nao e estimativa); sem preco em DUAS datas = estimado', () => {
  const h = hist({ CCC3: [10, 10, 12, 12, 12] });
  const um = R.calcular({ historico: h, movimentos: [{ data: '2026-10-02', papel: 'CCC3', qtd: 5, tipo: 'compra' }], ativos: [ativo('CCC3', 5, 9)] });
  assert.equal(um.investido[um.investido.length - 1], 45); assert.deepStrictEqual(um.estimados, []);
  const dois = R.calcular({ historico: h, movimentos: [{ data: '2026-10-02', papel: 'CCC3', qtd: 5, tipo: 'compra' }, { data: '2026-10-05', papel: 'CCC3', qtd: 5, tipo: 'compra' }], ativos: [ativo('CCC3', 10, 10)] });
  assert.equal(dois.investido[dois.investido.length - 1], 100); assert.deepStrictEqual(dois.estimados, ['CCC3']);
});

// ───────── proventos ─────────
const ev = (x) => ({ ticker: 'ABEV3', tipo: 'JCP', valor: 1, valorBase: 'bruto', dataCom: '2026-12-10', pagamento: { tipo: 'confirmado', data: '2026-12-15' }, situacao: 'aprovado', parcela: 1, parcelas: 1, chave: 'k' + Math.random(), ...x });
const mov = (data, papel, qtd, x = {}) => ({ data, papel, qtd, tipo: 'compra', ...x });

test('[MA-04] bruto - IR = liquido, ao centavo: 7 acoes x JCP R$ 1,00 = bruto 7,00, IR 1,22, liquido 5,78', () => {
  const L = PC.montar({ eventos: [ev({})], movimentos: [mov('2026-10-02', 'ABEV3', 7)], creditos: [], ativos: [ativo('ABEV3', 7, 10)], hoje: '2026-12-26' });
  const l = L.linhas[0];
  assert.equal(l.bruto, 7); assert.equal(l.liquido, 5.78); assert.equal(l.ir, 1.22); assert.equal(l.bruto - l.ir, l.liquido);
});

test('[MA-05] fonte que informa so o LIQUIDO: bruto desconhecido (null), nunca igual ao liquido', () => {
  const L = PC.montar({ eventos: [ev({ valor: 0.8, valorBase: 'liquido' })], movimentos: [mov('2026-10-02', 'ABEV3', 5)], creditos: [], ativos: [ativo('ABEV3', 5, 10)], hoje: '2026-12-26' });
  const l = L.linhas[0];
  assert.equal(l.bruto, null); assert.equal(l.liquido, 4); assert.equal(l.ir, null);
  const X = PC.resumir(L, { hoje: '2026-12-26', ativos: [ativo('ABEV3', 5, 10)] });
  assert.equal(X.recebido12m, 4); assert.equal(X.brutoPeriodo, 0); assert.equal(X.linhasSemBruto, 1);
});

test('[MA-06] ETF da B3 (MUND11) conferido pela quantidade: provento entra, nao vira "quantidade nao confirmada"', () => {
  const at = [{ ticker: 'MUND11', classe: 'etfs', qtd: 6, pm: 103.85, moeda: 'BRL' }];
  const L = PC.montar({ eventos: [ev({ ticker: 'MUND11', tipo: 'RENDIMENTO', valor: 0.5, dataCom: '2026-12-22', pagamento: { tipo: 'confirmado', data: '2026-12-24' }, classeAtivo: 'etfs' })], movimentos: [mov('2026-12-21', 'MUND11', 6)], creditos: [], ativos: at, hoje: '2026-12-26' });
  assert.equal(L.linhas.length, 1); assert.equal(L.linhas[0].qtdConfirmada, true); assert.equal(L.linhas[0].liquido, 3); assert.deepStrictEqual(L.naoConfirmados, []);
});

test('[MA-07] yield on cost: ativo em US$ usa custo em R$ (preco x qtd x cambio da compra); sem cambio fica fora (nem numerador nem denominador)', () => {
  // VOO: 2 cotas a US$ 50, cambio 5,00 = custo R$ 500. Credito de R$ 10 liquido em 12m => YoC = 10 / 500 = 2,00%
  const at = [{ ticker: 'VOO', classe: 'etfs', qtd: 2, pm: 50, moeda: 'USD' }];
  const cred = [{ papel: 'VOO', tipo: 'DIVIDENDO', data: '2026-12-20', valor: 10, origem: 'dono' }];
  const L = PC.montar({ eventos: [], movimentos: [], creditos: cred, ativos: at, hoje: '2026-12-26' });
  const mv = [{ data: '2026-10-02', papel: 'VOO', qtd: 2, preco: 50, taxas: 0, cambio: 5, moeda: 'USD', tipo: 'compra' }];
  const com = PC.resumir(L, { hoje: '2026-12-26', ativos: at, movimentos: mv });
  assert.equal(com.custoYoc, 500); assert.equal(com.yoc, 2); assert.equal(com.yocParcial, true);
  const sem = PC.resumir(L, { hoje: '2026-12-26', ativos: at });
  assert.equal(sem.yoc, null); assert.equal(sem.custoYoc, 0);
});

test('[MA-08] resumo bruto / IR / liquido fecha: soma do liquido = bruto - IR nas linhas com bruto', () => {
  const at = [ativo('ABEV3', 7, 10), { ...ativo('RBVA11', 20, 8.6, 'fiis') }];
  const L = PC.montar({ eventos: [ev({}), ev({ ticker: 'RBVA11', tipo: 'RENDIMENTO', valor: 0.09, dataCom: '2026-11-30', pagamento: { tipo: 'confirmado', data: '2026-12-14' } })],
    movimentos: [mov('2026-10-02', 'ABEV3', 7), mov('2026-10-02', 'RBVA11', 20)], creditos: [], ativos: at, hoje: '2026-12-26' });
  const X = PC.resumir(L, { hoje: '2026-12-26', ativos: at });
  assert.equal(X.brutoPeriodo, 8.8); assert.equal(X.irPeriodo, 1.22); assert.equal(X.liquidoComBruto, 7.58); assert.equal(X.recebidoPeriodo, 7.58);
  assert.equal(Math.round((X.brutoPeriodo - X.irPeriodo) * 100) / 100, X.liquidoComBruto);
});
