'use strict';
// Mapa de dividendos (proventos_carteira.js -> mapa / mapaDividendos), contrato do Paleta. Casos feitos a mao pelo Matematico (Prumo, 26/12/2026).
const test = require('node:test');
const assert = require('node:assert');
const PC = require('../proventos_carteira.js');

const HOJE = '2026-06-15';
const ativos = [{ ticker: 'AAA3', classe: 'acoes', qtd: 10, pm: 10 }, { ticker: 'FFF11', classe: 'fiis', qtd: 100, pm: 10 }];
const L = (papel, status, pagamento, liquido, x = {}) => ({ papel, classe: papel === 'FFF11' ? 'fiis' : 'acoes', tipo: papel === 'FFF11' ? 'RENDIMENTO' : 'DIVIDENDO', dataCom: x.dataCom || '2026-01-01', pagamento, liquido, bruto: liquido, status, qtd: papel === 'FFF11' ? 100 : 10, qtdConfirmada: true, amortizacao: false, ...x });
const livro = { linhas: [
  L('AAA3', 'recebido', '2026-03-10', 5), L('AAA3', 'recebido', '2026-04-15', 4, { extraordinario: true }), L('AAA3', 'a_receber', '2026-08-20', 3),
  L('AAA3', 'anunciado', null, 1, { dataCom: '2026-06-30' }),
  ...[['01', 14], ['02', 13], ['03', 13], ['04', 14], ['05', 14], ['06', 12]].map(([m, d]) => L('FFF11', 'recebido', `2026-${m}-${d}`, 10)),
  L('FFF11', 'anunciado', '2026-07-14', 10, { dataCom: '2026-06-30' })
] };
const ev = (ticker, tipo, valor, pagamento, x = {}) => ({ ticker, tipo, valor, dataCom: pagamento, pagamento, fonte: 'teste', ...x });
const historico = [
  // AAA3: desde 2021. Marco: 2022 0,20 · 2023 0,30 · 2024 0,50 + JCP 0,40 (liq 0,33) · 2025 so extraordinario (ignorado). Outubro: 2022, 2023, 2025 a 0,10. Agosto 2025 e novembro 2021: 1 de 5 anos.
  ev('AAA3', 'DIVIDENDO', 0.10, '2021-11-05'), ev('AAA3', 'DIVIDENDO', 0.20, '2022-03-10'), ev('AAA3', 'DIVIDENDO', 0.30, '2023-03-10'),
  ev('AAA3', 'DIVIDENDO', 0.50, '2024-03-12'), ev('AAA3', 'JCP', 0.40, { data: '2024-03-12' }.data), ev('AAA3', 'DIVIDENDO', 1.00, '2025-03-20', { extraordinario: true }),
  ev('AAA3', 'DIVIDENDO', 0.25, '2025-08-20'), ev('AAA3', 'DIVIDENDO', 0.10, '2022-10-14'), ev('AAA3', 'DIVIDENDO', 0.10, '2023-10-13'), ev('AAA3', 'DIVIDENDO', 0.10, '2025-10-14'),
  // FFF11: 2024 e 2025, todo mes 0,10 (jan/2025 = 0,12), SEM dezembro e sem fevereiro de 2025
  ...[2024, 2025].flatMap(a => Array.from({ length: 11 }, (_, i) => i + 1).filter(m => !(a === 2025 && m === 2)).map(m => ev('FFF11', 'RENDIMENTO', a === 2025 && m === 1 ? 0.12 : 0.10, `${a}-${String(m).padStart(2, '0')}-14`)))
];
historico[4].pagamento = { data: '2024-03-12' }; // formato {data} tambem vale
const M = () => PC.mapa(livro, { historico, hoje: HOJE, janela: 'ano', ano: 2026, ativos });
const cel = (m, papel, ym) => m.linhas.find(l => l.papel === papel).celulas[ym];

test('[MD-01] janela: "ano" = jan-dez do ano pedido; "prox" = 12 meses a partir do mes de hoje', () => {
  const m = M(); assert.equal(m.janela.de, '2026-01'); assert.equal(m.janela.ate, '2026-12'); assert.equal(m.janela.meses.length, 12);
  const p = PC.mapa({ linhas: [] }, { hoje: '2026-12-26', ativos: [], janela: 'prox' });
  assert.equal(p.janela.de, '2026-12'); assert.equal(p.janela.ate, '2027-11');
});

test('[MD-02] celula: recebido, anunciado/a receber (com status) e extraordinario separados; mes = mes do pagamento', () => {
  const m = M();
  assert.equal(cel(m, 'AAA3', '2026-03').rec[0].valor, 5);
  assert.equal(cel(m, 'AAA3', '2026-04').extra[0].valor, 4); assert.equal(cel(m, 'AAA3', '2026-04').rec.length, 0);
  assert.equal(cel(m, 'AAA3', '2026-08').anun[0].status, 'a_receber'); assert.equal(cel(m, 'FFF11', '2026-07').anun[0].status, 'anunciado');
  assert.equal(m.linhas.find(l => l.papel === 'AAA3').semData.length, 1); // anunciado sem data de pagamento: fora dos meses, nao some
  assert.equal(m.extras.length, 1); assert.equal(m.extras[0].papel, 'AAA3');
});

test('[MD-03] costuma pagar (AAA3, marco): pagou 3 de 5 anos -> estimativa = media do liquido por acao x quantidade de hoje; extraordinario fora', () => {
  const e = cel(M(), 'AAA3', '2026-03').est;
  // 2022 0,20 · 2023 0,30 · 2024 0,50 + 0,40 x 0,825 = 0,83  => media 1,33/3 = 0,44333 x 10 = 4,43
  assert.deepStrictEqual(e.lista, [2022, 2023, 2024]); assert.equal(e.anos, 3); assert.equal(e.de, 5); assert.equal(e.valor, 4.43); assert.equal(e.qtd, 10); assert.equal(e.estimativa, true);
  assert.equal(cel(M(), 'AAA3', '2026-08').anun.length, 1); assert.equal(cel(M(), 'AAA3', '2026-08').est, null); // agosto: 1 de 5 anos, nao costuma
  assert.equal(cel(M(), 'AAA3', '2026-10').est.valor, 1);                                                          // outubro: 3 de 5 (2022, 2023, 2025)
  assert.equal(M().linhas.find(l => l.papel === 'AAA3').celulas['2026-11'], undefined);                            // novembro: 1 de 5, sem celula
});

test('[MD-04] regra do CEO: 5 anos -> >= 3; com 2 a 4 anos observados -> >= 60% e no minimo 2; menos de 2 anos = sem historico', () => {
  const at = [{ ticker: 'X3', classe: 'acoes', qtd: 1, pm: 1 }];
  const mk = (desde, anosPagos) => PC.mapa({ linhas: [] }, { hoje: HOJE, janela: 'ano', ano: 2026, ativos: at, historico: { eventos: anosPagos.map(a => ev('X3', 'DIVIDENDO', 1, `${a}-05-10`)), cobertura: { X3: { desde: `${desde}-01-01` } } } }).linhas[0];
  const est = l => (l.celulas['2026-05'] || {}).est || null;
  assert.equal(est(mk(2021, [2021, 2022])), null);            // 2 de 5
  assert.ok(est(mk(2021, [2021, 2022, 2023])));               // 3 de 5
  assert.equal(est(mk(2022, [2022, 2023])), null);            // 2 de 4: 50% < 60%
  assert.ok(est(mk(2022, [2022, 2023, 2024])));               // 3 de 4
  assert.equal(est(mk(2023, [2023])), null);                  // 1 de 3
  assert.ok(est(mk(2023, [2023, 2024])));                     // 2 de 3 (67%)
  assert.ok(est(mk(2024, [2024, 2025])));                     // 2 de 2
  assert.equal(est(mk(2024, [2024])), null);                  // 1 de 2
  const um = mk(2025, [2025]); assert.equal(um.semHistorico, true); assert.equal(um.anosHistorico, 1); assert.equal(est(um), null); // so 1 ano observado
});

test('[MD-05] FII mensal (FFF11): 2 de 2 anos -> estimativa 0,11 x 100 = 11,00 em janeiro; fevereiro (1 de 2) sem estimativa; dezembro sem historico de pagamento', () => {
  const m = M();
  assert.equal(cel(m, 'FFF11', '2026-01').est.valor, 11); assert.equal(cel(m, 'FFF11', '2026-01').est.anos, 2);
  assert.equal(cel(m, 'FFF11', '2026-02').est, null); assert.equal(cel(m, 'FFF11', '2026-12'), undefined);
});

test('[MD-06] totais por mes separados por classe; estimativa so conta onde nao ha recebido/anunciado; garantido e estimado nunca somados', () => {
  const m = M().meses;
  assert.deepStrictEqual(Object.keys(m['2026-03'].acoes), ['rec', 'anun', 'est', 'extra']);    // sem campo "total"
  assert.deepStrictEqual(m['2026-03'].acoes, { rec: 5, anun: 0, est: 0, extra: 0 });          // celula tem recebido: a estimativa 4,43 nao e contada
  assert.deepStrictEqual(m['2026-04'].acoes, { rec: 0, anun: 0, est: 0, extra: 4 });
  assert.deepStrictEqual(m['2026-08'], { acoes: { rec: 0, anun: 3, est: 0, extra: 0 }, fiis: { rec: 0, anun: 0, est: 10, extra: 0 }, outros: { rec: 0, anun: 0, est: 0, extra: 0 }, fraco: false, frase: null });
  assert.deepStrictEqual(m['2026-10'].acoes, { rec: 0, anun: 0, est: 1, extra: 0 });
  assert.equal(m['2026-07'].fiis.anun, 10); assert.equal(m['2026-07'].fiis.est, 0);
});

test('[MD-07] mes fraco: total (rec + anun + est) < 50% da media mensal; extraordinario fora do total; frase pronta', () => {
  const M1 = M(), m = M1.meses;
  // totais: jan 10, fev 10, mar 15, abr 10, mai 10, jun 10, jul 10, ago 13, set 10, out 11, nov 10, dez 0 = 119 -> media 9,9167
  assert.equal(M1.mediaMensal, 9.92);
  assert.equal(m['2026-12'].fraco, true); assert.equal(m['2026-12'].frase, 'Em dezembro entram R$ 0,00, 0% da média de R$ 9,92/mês');
  for (const k of Object.keys(m).filter(k => k !== '2026-12')) assert.equal(m[k].fraco, false, k);
});

test('[MD-08] vem ai: anunciado agrupado por data-com (mais proxima primeiro) com subtotal; sem historico = sem estimativa; mapaDividendos = mapa', () => {
  const m = M(); assert.equal(m.vemAi.length, 1); assert.equal(m.vemAi[0].dataCom, '2026-06-30'); assert.equal(m.vemAi[0].itens.length, 2); assert.equal(m.vemAi[0].subtotal, 11);
  const sem = PC.mapa(livro, { historico: null, hoje: HOJE, janela: 'ano', ano: 2026, ativos });
  assert.equal(sem.historicoDisponivel, false); assert.ok(sem.linhas.every(l => l.semHistorico && Object.values(l.celulas).every(c => c.est === null)));
  assert.deepStrictEqual(PC.mapaDividendos(livro, historico, { hoje: HOJE, janela: 'ano', ano: 2026, ativos }), m);
});

test('[MD-09] formato do Rigel ({anoInicial, ativos:{T:{eventos}}}): le os eventos; fonte nao oficial (Yahoo) fica fora; cobertura vem do anoInicial', () => {
  const o = (valor, pagamento, oficial = true) => ({ ticker: 'Z3', tipo: 'DIVIDENDO', valor, dataCom: pagamento, pagamento, extraordinario: false, fonte: { nome: 'x', oficial } });
  const h = { anoInicial: 2022, ativos: { Z3: { ticker: 'Z3', eventos: [o(1, '2022-05-10'), o(1, '2023-05-10'), o(1, '2024-05-10'), o(9, '2025-05-10', false)] }, Y3: { eventos: [] } } };
  const at = [{ ticker: 'Z3', classe: 'acoes', qtd: 2, pm: 1 }];
  const l = PC.mapa({ linhas: [] }, { hoje: HOJE, janela: 'ano', ano: 2026, ativos: at, historico: h }).linhas[0], e = l.celulas['2026-05'].est;
  assert.equal(l.anosHistorico, 4);                                  // 2022..2025
  assert.deepStrictEqual(e.lista, [2022, 2023, 2024]); assert.equal(e.valor, 2); // 2025 (Yahoo) nao conta; 3 de 4 anos = 75% >= 60%
});
