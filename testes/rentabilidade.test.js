'use strict';
// Rentabilidade da carteira (rentabilidade.js): retorno ponderado pelo tempo, compra nunca conta como ganho, indices na mesma base.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const R = require('../rentabilidade.js');

const DIAS = ['2026-10-01', '2026-10-02', '2026-10-05', '2026-10-06', '2026-10-07'];
const hist = (precos, x = {}) => ({ dias: DIAS, precos: { IBOV: [100, 100, 100, 100, 100], ...precos }, cdi: {}, ipca: {}, ...x });
const compra = (data, papel, qtd) => ({ data, papel, qtd, tipo: 'compra' });
const ativo = (ticker, qtd, pm, classe = 'acoes') => ({ ticker, classe, qtd, pm, moeda: 'BRL' });
const perto = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);

test('[RT-01] compra com preco parado: rentabilidade 0 e investido = custo (qtd x PM)', () => {
  const r = R.calcular({ historico: hist({ AAA3: [10, 10, 10, 10, 10] }), movimentos: [compra('2026-10-02', 'AAA3', 10)], ativos: [ativo('AAA3', 10, 10)] });
  assert.equal(r.inicio, '2026-10-02');
  assert.equal(r.total.carteira, 0);
  assert.equal(r.investido[r.investido.length - 1], 100);
  assert.equal(r.valor[r.valor.length - 1], 100);
  assert.equal(r.ganho[r.ganho.length - 1], 0);
  assert.deepStrictEqual(r.incluidos, ['AAA3']);
  assert.deepStrictEqual(r.fora, []);
});

test('[RT-02] segunda compra no meio do periodo nao vira ganho: rentabilidade igual com aporte pequeno ou grande', () => {
  const precos = { AAA3: [10, 10, 11, 11, 12.1] }; // +10% de 02 para 05 e +10% de 06 para 07
  const base = [compra('2026-10-02', 'AAA3', 10)];
  const p = R.calcular({ historico: hist(precos), movimentos: [...base, compra('2026-10-06', 'AAA3', 1)], ativos: [ativo('AAA3', 11, (100 + 11) / 11)] });
  const g = R.calcular({ historico: hist(precos), movimentos: [...base, compra('2026-10-06', 'AAA3', 1000)], ativos: [ativo('AAA3', 1010, (100 + 11000) / 1010)] });
  assert.equal(p.total.carteira, 21); // 1,1 x 1,1 = +21%
  assert.equal(g.total.carteira, 21);
  assert.equal(p.mensal[0].aporteMes, 111);
  assert.equal(g.investido[g.investido.length - 1], 11100);
  assert.equal(g.ganho[g.ganho.length - 1], 1010 * 12.1 - 11100);
});

test('[RT-03] incorporacao com valor igual: troca de papel sem salto de rentabilidade e custo vai para o novo papel', () => {
  const h = hist({ VELH11: [100, 100, 100, 100, 100], NOVO11: [200, 200, 200, 200, 200] });
  const movs = [compra('2026-10-02', 'VELH11', 1), { data: '2026-10-06', papel: 'VELH11', qtd: -1, tipo: 'incorporacao' }, { data: '2026-10-06', papel: 'NOVO11', qtd: 0.5, tipo: 'incorporacao' }];
  const r = R.calcular({ historico: h, movimentos: movs, ativos: [ativo('VELH11', 0, 100, 'fiis'), ativo('NOVO11', 0.5, 200, 'fiis')] });
  assert.deepStrictEqual(r.cota, [1, 1, 1, 1]);
  assert.equal(r.total.carteira, 0);
  assert.deepStrictEqual(r.investido, [100, 100, 100, 100]); // incorporacao nao e aporte
  const novo = r.porAtivo.find(x => x.papel === 'NOVO11');
  assert.equal(novo.investido, 100); assert.equal(novo.valor, 100);
  assert.ok(!r.porAtivo.some(x => x.papel === 'VELH11'));
  assert.deepStrictEqual(r.incluidos, ['NOVO11', 'VELH11']);
});

test('[RT-04] proventos recebidos aumentam a rentabilidade (preco parado + R$ 5 sobre R$ 100 = +5%)', () => {
  const r = R.calcular({ historico: hist({ AAA3: [10, 10, 10, 10, 10] }), movimentos: [compra('2026-10-02', 'AAA3', 10)], ativos: [ativo('AAA3', 10, 10)],
    proventos: [{ data: '2026-10-06', papel: 'AAA3', valor: 5 }, { data: '2026-10-06', papel: 'ZZZ3', valor: 999 }] });
  assert.equal(r.total.carteira, 5);
  assert.equal(r.proventosAcum[r.proventosAcum.length - 1], 5);
  assert.equal(r.ganho[r.ganho.length - 1], 5);
  assert.equal(r.porAtivo[0].proventos, 5); assert.equal(r.porAtivo[0].rent, 5);
  assert.equal(r.mensal[0].proventosMes, 5);
});

test('[RT-05] papel cujo historico nao fecha com a quantidade, sem historico ou caixa: fica fora (caixa nem aparece)', () => {
  const r = R.calcular({ historico: hist({ AAA3: [10, 10, 10, 10, 10], BBB3: [5, 5, 5, 5, 5] }),
    movimentos: [compra('2026-10-02', 'AAA3', 10), compra('2026-10-02', 'BBB3', 3)],
    ativos: [ativo('AAA3', 10, 10), ativo('BBB3', 5, 5), { ticker: 'Tesouro IPCA+ 2032', classe: 'tesouro', qtd: 0.2, pm: 3000, moeda: 'BRL' }, { ticker: 'Caixa BTG', classe: 'caixa', qtd: 1, pm: 200, moeda: 'BRL' }] });
  assert.deepStrictEqual(r.incluidos, ['AAA3']);
  assert.deepStrictEqual(r.fora.map(f => f.papel).sort(), ['BBB3', 'Tesouro IPCA+ 2032']);
  assert.match(r.fora.find(f => f.papel === 'BBB3').motivo, /não fecham/);
  assert.match(r.fora.find(f => f.papel === 'Tesouro IPCA+ 2032').motivo, /sem histórico de compras/);
  assert.equal(r.investido[r.investido.length - 1], 100);
});

test('[RT-06] CDI composto dia a dia (taxa do dia rende ate o pregao seguinte); IPCA espalhado pelos dias uteis; IBOV fech/fech', () => {
  const cdi = { '2026-10-02': 0.05, '2026-10-05': 0.05, '2026-10-06': 0.06, '2026-10-07': 0.06 };
  const r = R.calcular({ historico: hist({ AAA3: [10, 10, 10, 10, 10], IBOV: [90, 100, 101, 102, 110] }, { cdi, ipca: { '2026-10': 0.5 } }),
    movimentos: [compra('2026-10-02', 'AAA3', 1)], ativos: [ativo('AAA3', 1, 10)] });
  const esperado = 1.0005 * 1.0005 * 1.0006;
  perto(r.idx.CDI[r.idx.CDI.length - 1], Math.round(esperado * 1e6) / 1e6);
  assert.equal(r.total.CDI, Math.round((esperado - 1) * 1e4) / 100);
  assert.equal(r.total.IBOV, 10);
  // outubro coberto so em parte pelo historico: 0,5% / 22 dias uteis, 3 pregoes depois do inicio
  perto(r.idx.IPCA[r.idx.IPCA.length - 1], Math.round(Math.pow(1.005, 3 / 22) * 1e6) / 1e6);
  assert.ok(!r.avisos.some(a => /IPCA/.test(a)));
  const s = R.calcular({ historico: hist({ AAA3: [10, 10, 10, 10, 10] }, { cdi }), movimentos: [compra('2026-10-02', 'AAA3', 1)], ativos: [ativo('AAA3', 1, 10)] });
  assert.ok(s.avisos.some(a => /IPCA de outubro\/2026 ainda não divulgado/.test(a)));
  assert.equal(s.total.IPCA, 0);
});

test('[RT-07] serie(): recorte rebaseado a 1 no inicio; preco ausente usa o ultimo conhecido', () => {
  const r = R.calcular({ historico: hist({ AAA3: [null, 10, null, 11, 12.1] }), movimentos: [compra('2026-10-02', 'AAA3', 10)], ativos: [ativo('AAA3', 10, 10)] });
  assert.deepStrictEqual(r.cota, [1, 1, 1.1, 1.21]);
  const s = R.serie(r, 'inicio');
  assert.deepStrictEqual(s.carteira, [1, 1, 1.1, 1.21]); assert.equal(s.total.carteira, 21);
  const c = R.serie(r, '1m', 'acoes');
  assert.equal(c.dias[0], '2026-10-02'); assert.equal(c.carteira[c.carteira.length - 1], 1.21);
  assert.equal(R.menosMeses('2026-12-31', 1), '2026-11-30');
});

test('[RT-08] dados reais: investido dos papeis incluidos = soma de qtd x PM, sem NaN', () => {
  const dir = path.join(__dirname, '..');
  const ler = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8').replace(/^﻿/, ''));
  if (!fs.existsSync(path.join(dir, 'historico.json'))) return;
  const h = ler('historico.json'), d = ler('carteira_dados.json');
  const r = R.calcular({ historico: h, movimentos: d.movimentos, ativos: d.ativos });
  assert.ok(r.incluidos.length > 0);
  // ativo em dolar: custo por compra = (preco x qtd + taxas) x cambio do movimento (senao USDBRL do dia)
  const fxDia = data => { let i = h.dias.findIndex(x => x >= data); if (i < 0) i = h.dias.length - 1; for (let k = i; k >= 0; k--) if (h.precos.USDBRL[k] > 0) return h.precos.USDBRL[k]; return null; };
  const custo = r.incluidos.reduce((s, p) => { const a = d.ativos.find(x => x.ticker === p); if (!(a && a.qtd > 0)) return s; if (a.moeda !== 'USD') return s + a.qtd * a.pm; return s + d.movimentos.filter(m => m.papel === p && m.qtd > 0).reduce((x, m) => x + ((m.preco * m.qtd) + (m.taxas || 0)) * (m.cambio > 0 ? m.cambio : fxDia(m.data)), 0); }, 0);
  // compra depois do ultimo pregao fica "a confirmar" (fora da serie): o custo dela ja esta no PM da posicao
  const pend = (r.pendentes || []).reduce((x, p) => x + (p.custo || 0), 0);
  perto(r.investido[r.investido.length - 1] + pend, Math.round(custo * 100) / 100, 0.011 + 0.005 * (r.pendentes || []).length);
  const nums = JSON.stringify(r);
  assert.ok(!/NaN|Infinity/.test(nums));
  for (const k of ['valor', 'investido', 'ganho', 'cota']) assert.ok(r[k].every(v => Number.isFinite(v)), k);
  assert.ok(!r.incluidos.some(p => d.ativos.some(a => a.ticker === p && a.classe === 'caixa')));
  perto(r.porAtivo.reduce((s, x) => s + x.investido, 0), r.investido[r.investido.length - 1], 0.005 * r.porAtivo.length + 0.01); // soma de valores ja arredondados por ativo
});

test('[RT-09] ativo em dolar: preco x dolar do dia; custo = qtd x PM convertido no dia da compra; alta do dolar vira ganho', () => {
  const h = { dias: ['2026-10-01', '2026-10-02', '2026-10-05'], precos: { VOO: [100, 100, 100], USDBRL: [5, 5, 5.5], IBOV: [1, 1, 1] }, cdi: {}, ipca: {} };
  const r = R.calcular({ historico: h, movimentos: [{ data: '2026-10-02', papel: 'VOO', qtd: 1, tipo: 'compra' }], ativos: [{ ticker: 'VOO', classe: 'etfs', moeda: 'USD', qtd: 1, pm: 100 }] });
  assert.deepEqual(r.incluidos, ['VOO']);
  perto(r.investido[r.investido.length - 1], 500, 0.01);
  perto(r.valor[r.valor.length - 1], 550, 0.01);
  perto(r.total.carteira, 10, 0.01);
});

test('[RT-USD-ZERO] USD: compra de 2 a PM 100 (fechamento 110, dolar 5): vender 1 ou vender as 2 nao muda o custo historico (1000), nem retroativamente', () => {
  const h = { dias: ['2026-10-01', '2026-10-02', '2026-10-05'], precos: { VOO: [110, 110, 110], USDBRL: [5, 5, 5], IBOV: [1, 1, 1] }, cdi: {}, ipca: {} };
  const compra = { data: '2026-10-02', papel: 'VOO', qtd: 2, tipo: 'compra', preco: 100 };
  const um = R.calcular({ historico: h, movimentos: [compra, { data: '2026-10-05', papel: 'VOO', qtd: -1, tipo: 'venda' }], ativos: [{ ticker: 'VOO', classe: 'etfs', moeda: 'USD', qtd: 1, pm: 100 }] });
  const dois = R.calcular({ historico: h, movimentos: [compra, { data: '2026-10-05', papel: 'VOO', qtd: -2, tipo: 'venda' }], ativos: [{ ticker: 'VOO', classe: 'etfs', moeda: 'USD', qtd: 0, pm: 100 }] });
  for (const r of [um, dois]) { assert.deepEqual(r.incluidos, ['VOO']); assert.deepEqual(r.estimados, []); }
  // dia da compra (indice 1 do recorte): investido = 2 x 100 x 5 = 1000 nos dois casos (e nao 1100 = fechamento)
  const i = dois.dias.indexOf('2026-10-02');
  perto(um.investido[um.dias.indexOf('2026-10-02')], 1000, 0.01);
  perto(dois.investido[i], 1000, 0.01);
  perto(dois.investido[dois.investido.length - 1], 1000 - 2 * 550, 0.01); // compra 1000 menos a venda das 2 cotas a mercado (2 x 110 x 5)
  perto(um.investido[um.investido.length - 1], 1000 - 550, 0.01);
});
test('[RT-USD-SEM-PM] USD zerado e SEM PM: custo vale o fechamento do dia e o papel aparece em estimados (e em avisos)', () => {
  const h = { dias: ['2026-10-01', '2026-10-02', '2026-10-05'], precos: { VOO: [110, 110, 110], USDBRL: [5, 5, 5], IBOV: [1, 1, 1] }, cdi: {}, ipca: {} };
  const r = R.calcular({ historico: h, movimentos: [{ data: '2026-10-02', papel: 'VOO', qtd: 2, tipo: 'compra' }, { data: '2026-10-05', papel: 'VOO', qtd: -2, tipo: 'venda' }], ativos: [{ ticker: 'VOO', classe: 'etfs', moeda: 'USD', qtd: 0, pm: null }] });
  assert.deepEqual(r.estimados, ['VOO']);
  perto(r.investido[r.dias.indexOf('2026-10-02')], 1100, 0.01);
  assert.ok(r.avisos.some(a => /VOO.*estimativa/.test(a)));
  assert.deepEqual(R.calcular({ historico: { dias: [] }, movimentos: [], ativos: [] }).estimados, []);
});

test('[RT-USD-DISTINTAS] 2 compras USD distintas (1 a US$ 100, dolar 5; 1 a US$ 200, dolar 6), PM 150: custo por movimento 500 e 1700 (nao 485,29 / 1650)', () => {
  const h = { dias: ['2026-10-01', '2026-10-02', '2026-10-05'], precos: { VOO: [100, 100, 200], USDBRL: [5, 5, 6], IBOV: [1, 1, 1] }, cdi: {}, ipca: {} };
  const r = R.calcular({ historico: h, movimentos: [{ data: '2026-10-02', papel: 'VOO', qtd: 1, tipo: 'compra', preco: 100 }, { data: '2026-10-05', papel: 'VOO', qtd: 1, tipo: 'compra', preco: 200 }],
    ativos: [{ ticker: 'VOO', classe: 'etfs', moeda: 'USD', qtd: 2, pm: 150 }] });
  assert.deepEqual(r.estimados, []);
  perto(r.investido[r.dias.indexOf('2026-10-02')], 500, 0.01);
  perto(r.investido[r.dias.indexOf('2026-10-05')], 1700, 0.01);
  // taxas somam ao custo e o campo cambio do movimento manda sobre o dolar do dia
  const t = R.calcular({ historico: h, movimentos: [{ data: '2026-10-02', papel: 'VOO', qtd: 1, tipo: 'compra', preco: 100, taxas: 1, cambio: 5.2 }], ativos: [{ ticker: 'VOO', classe: 'etfs', moeda: 'USD', qtd: 1, pm: 101 }] });
  perto(t.investido[t.dias.indexOf('2026-10-02')], 101 * 5.2, 0.01);
});
test('[RT-USD-PM-SO-SEM-PRECO] movimento USD sem preco usa o PM e o papel entra em estimados', () => {
  const h = { dias: ['2026-10-01', '2026-10-02'], precos: { VOO: [100, 100], USDBRL: [5, 5], IBOV: [1, 1] }, cdi: {}, ipca: {} };
  const r = R.calcular({ historico: h, movimentos: [{ data: '2026-10-02', papel: 'VOO', qtd: 1, tipo: 'compra' }], ativos: [{ ticker: 'VOO', classe: 'etfs', moeda: 'USD', qtd: 1, pm: 90 }] });
  assert.deepEqual(r.estimados, ['VOO']); perto(r.investido[r.investido.length - 1], 450, 0.01);
});

// ───────── 29/12/2026: com/sem proventos, IFIX, custo pela regra declarada, movimento depois do ultimo pregao ─────────
test('[RT-SEM-PROV] sem proventos: preco parado + R$ 5 de provento = +5% com e 0% sem; ganho, mes e classe tambem', () => {
  const r = R.calcular({ historico: hist({ AAA3: [10, 10, 10, 10, 10] }), movimentos: [compra('2026-10-02', 'AAA3', 10)], ativos: [ativo('AAA3', 10, 10)],
    proventos: [{ data: '2026-10-06', papel: 'AAA3', valor: 5 }] });
  assert.equal(r.total.carteira, 5); assert.equal(r.total.carteiraSem, 0);
  assert.equal(r.ganho.at(-1), 5); assert.equal(r.ganhoSem.at(-1), 0);
  assert.equal(r.mensal[0].carteira, 5); assert.equal(r.mensal[0].carteiraSem, 0); assert.equal(r.mensal[0].ganhoFimSem, 0);
  assert.equal(r.porAtivo[0].rent, 5); assert.equal(r.porAtivo[0].rentSem, 0); assert.equal(r.porAtivo[0].ganhoSem, 0);
  assert.equal(r.porClasse.acoes.total.carteira, 5); assert.equal(r.porClasse.acoes.total.carteiraSem, 0);
  assert.equal(r.porClasse.acoes.cotaSem.at(-1), 1);
  assert.equal(r.cotaSem.at(-1), 1); assert.equal(r.cota.at(-1), 1.05);
  assert.equal(R.serie(r, 'inicio').total.carteira, 5);
  assert.equal(R.serie(r, 'inicio', null, false).total.carteira, 0);
  assert.equal(R.serie(r, 'inicio', 'acoes', false).total.carteira, 0);
  assert.equal(R.serie(r, 'inicio', 'acoes', true).total.carteira, 5);
});

test('[RT-SEM-PROV-2] sem provento nenhum: as duas cotas sao identicas', () => {
  const r = R.calcular({ historico: hist({ AAA3: [10, 10, 11, 11, 12.1] }), movimentos: [compra('2026-10-02', 'AAA3', 10)], ativos: [ativo('AAA3', 10, 10)] });
  assert.deepStrictEqual(r.cota, r.cotaSem); assert.equal(r.total.carteira, r.total.carteiraSem);
});

test('[RT-IFIX] IFIX na mesma base (1 no 1o dia), ate onde ha dado; sem IFIX = aviso e null', () => {
  const r = R.calcular({ historico: hist({ AAA3: [10, 10, 10, 10, 10], IFIX: [3000, 3000, 3030, 3060, null] }), movimentos: [compra('2026-10-02', 'AAA3', 10)], ativos: [ativo('AAA3', 10, 10)] });
  assert.equal(r.idx.IFIX[0], 1); assert.equal(r.total.IFIX, 2); assert.equal(r.ifixAte, '2026-10-06');
  assert.ok(r.avisos.some(a => /IFIX .* só tem dado até 06\/10/.test(a)));
  assert.equal(R.serie(r, 'inicio').total.IFIX, 2);
  const n = R.calcular({ historico: hist({ AAA3: [10, 10, 10, 10, 10] }), movimentos: [compra('2026-10-02', 'AAA3', 10)], ativos: [ativo('AAA3', 10, 10)] });
  assert.equal(n.total.IFIX, null); assert.ok(n.avisos.some(a => /IFIX sem histórico/.test(a)));
});

test('[RT-CUSTO-TOTAL] compra com total (ex.: BTC) entra pelo total, sem reescalar; preco x qtd + taxas quando nao ha total', () => {
  const movs = [{ data: '2026-10-02', papel: 'BTC', qtd: 1, total: 77.23, tipo: 'compra' }, { data: '2026-10-05', papel: 'BTC', qtd: 1, preco: 100, taxas: 0.29, tipo: 'compra' }];
  const r = R.calcular({ historico: hist({ BTCBRL: [80, 80, 90, 90, 90] }), movimentos: movs, ativos: [{ ticker: 'BTC', classe: 'cripto', qtd: 2, pm: (77.23 + 100.29) / 2, moeda: 'BRL' }] });
  assert.equal(r.investido[0], 77.23); assert.equal(r.investido[1], 177.52); assert.equal(r.porAtivo[0].investido, 177.52);
});

test('[RT-CUSTO-SEM-PRECO] preco real nao e reescalado: so a compra sem preco absorve o resto do PM', () => {
  // 5 cotas sem preco em 02/10 + 1 cota a 20,96 em 05/10; PM final = (5 x 20 + 20,96) / 6 -> a compra sem preco custa 100
  const movs = [compra('2026-10-02', 'ETF11', 5), { data: '2026-10-05', papel: 'ETF11', qtd: 1, preco: 20.96, taxas: 0, tipo: 'compra' }];
  const r = R.calcular({ historico: hist({ ETF11: [21, 21, 22, 22, 22] }), movimentos: movs, ativos: [ativo('ETF11', 6, (100 + 20.96) / 6, 'etfs')] });
  assert.equal(r.investido[0], 100); assert.equal(r.investido[1], 120.96); // antes: o grupo inteiro era reescalado e a compra de 20,96 virava outro valor
});

test('[RT-PENDENTE] movimento depois do ultimo pregao fica "a confirmar": nao vira ganho e nao e avaliado pelo fechamento anterior', () => {
  const movs = [compra('2026-10-02', 'AAA3', 10), { data: '2026-10-08', papel: 'AAA3', qtd: 5, preco: 12, taxas: 0, tipo: 'compra' }];
  const r = R.calcular({ historico: hist({ AAA3: [10, 10, 10, 10, 10] }), movimentos: movs, ativos: [ativo('AAA3', 15, (100 + 60) / 15)] });
  assert.deepStrictEqual(r.pendentes, [{ papel: 'AAA3', data: '2026-10-08', tipo: 'compra', qtd: 5, custo: 60 }]);
  assert.equal(r.investido.at(-1), 100); assert.equal(r.valor.at(-1), 100); assert.equal(r.total.carteira, 0); assert.equal(r.ganho.at(-1), 0);
  assert.ok(r.avisos.some(a => /1 movimento\(s\) de 08\/10 a confirmar/.test(a)));
  assert.deepStrictEqual(r.incluidos, ['AAA3']);
  // quando o pregao chega (preco novo 12 no dia 08), o mesmo movimento entra na serie e some dos pendentes
  const h2 = { ...hist({ AAA3: [10, 10, 10, 10, 10, 12] }), dias: [...DIAS, '2026-10-08'], precos: { IBOV: [100, 100, 100, 100, 100, 100], AAA3: [10, 10, 10, 10, 10, 12] } };
  const r2 = R.calcular({ historico: h2, movimentos: movs, ativos: [ativo('AAA3', 15, (100 + 60) / 15)] });
  assert.deepStrictEqual(r2.pendentes, []); assert.equal(r2.investido.at(-1), 160); assert.equal(r2.valor.at(-1), 180); assert.equal(r2.total.carteira, 20);
});
