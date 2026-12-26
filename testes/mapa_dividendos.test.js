'use strict';
// Mapa de dividendos (proventos_carteira.js -> mapa / mapaDividendos), contrato do Paleta. Casos feitos a mao pelo Matematico (Prumo, 26/12/2026).
const test = require('node:test');
const assert = require('node:assert');
const PC = require('../proventos_carteira.js');

const HOJE = '2026-06-15';
const HOJE_E = '2025-12-20';   // antes de 2026: todos os meses de 2026 sao "mes seguinte em diante" (estimativa so de mes seguinte ao corrente)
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
const ME = () => PC.mapa(livro, { historico, hoje: HOJE_E, janela: 'ano', ano: 2026, ativos });   // antes de 2026: estimativa em qualquer mes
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
  const e = cel(ME(), 'AAA3', '2026-03').est;
  // 2022 0,20 · 2023 0,30 · 2024 0,50 + 0,40 x 0,825 = 0,83  => media 1,33/3 = 0,44333 x 10 = 4,43
  assert.deepStrictEqual(e.lista, [2022, 2023, 2024]); assert.equal(e.anos, 3); assert.equal(e.de, 5); assert.equal(e.valor, 4.43); assert.equal(e.qtd, 10); assert.equal(e.estimativa, true);
  assert.equal(cel(ME(), 'AAA3', '2026-08').anun.length, 1); assert.equal(cel(ME(), 'AAA3', '2026-08').est, null); // agosto: 1 de 5 anos, nao costuma
  assert.equal(cel(ME(), 'AAA3', '2026-10').est.valor, 1);                                                          // outubro: 3 de 5 (2022, 2023, 2025)
  assert.equal(ME().linhas.find(l => l.papel === 'AAA3').celulas['2026-11'], undefined);                            // novembro: 1 de 5, sem celula
});

test('[MD-04] regra do CEO: 5 anos -> >= 3; com 2 a 4 anos observados -> >= 60% e no minimo 2; menos de 2 anos = sem historico', () => {
  const at = [{ ticker: 'X3', classe: 'acoes', qtd: 1, pm: 1 }];
  const mk = (desde, anosPagos) => PC.mapa({ linhas: [] }, { hoje: HOJE_E, janela: 'ano', ano: 2026, ativos: at, historico: { eventos: anosPagos.map(a => ev('X3', 'DIVIDENDO', 1, `${a}-05-10`)), cobertura: { X3: { desde: `${desde}-01-01` } } } }).linhas[0];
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
  const m = ME();
  assert.equal(cel(m, 'FFF11', '2026-01').est.valor, 11); assert.equal(cel(m, 'FFF11', '2026-01').est.anos, 2);
  assert.equal(cel(m, 'FFF11', '2026-02').est, null); assert.equal(cel(m, 'FFF11', '2026-12'), undefined);
});

test('[MD-06] totais por mes separados por classe; estimativa so conta onde nao ha recebido/anunciado; garantido e estimado nunca somados', () => {
  const m = M().meses;
  assert.deepStrictEqual(Object.keys(m['2026-03'].acoes), ['rec', 'anun', 'est', 'extra']);    // sem campo "total"
  assert.deepStrictEqual(m['2026-03'].acoes, { rec: 5, anun: 0, est: 0, extra: 0 });          // celula tem recebido: a estimativa 4,43 nao e contada
  assert.deepStrictEqual(m['2026-04'].acoes, { rec: 0, anun: 0, est: 0, extra: 4 });
  assert.deepStrictEqual(m['2026-08'], { acoes: { rec: 0, anun: 3, est: 0, extra: 0 }, fiis: { rec: 0, anun: 0, est: 10, extra: 0 }, outros: { rec: 0, anun: 0, est: 0, extra: 0 }, dyMes: { recAnun: null, est: null }, fraco: false, frase: null }); // sem cotacao = DY null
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
  const l = PC.mapa({ linhas: [] }, { hoje: HOJE_E, janela: 'ano', ano: 2026, ativos: at, historico: h }).linhas[0], e = l.celulas['2026-05'].est;
  assert.equal(l.anosHistorico, 4);                                  // 2022..2025
  assert.deepStrictEqual(e.lista, [2022, 2023, 2024]); assert.equal(e.valor, 2); // 2025 (Yahoo) nao conta; 3 de 4 anos = 75% >= 60%
});

// ───────── Dividend Yield no mapa (pedido do dono, 26/12/2026) ─────────
// Precos: historico.json em miniatura. DD1 fecha 10,00 em 2026-05-12 e 11,00 em 2026-05-13; dias sem pregao = ultimo pregao.
const PRECOS = { dias: ['2026-05-08', '2026-05-11', '2026-05-12', '2026-05-13', '2026-06-12'], precos: { DD1: [9, 9.5, 10, 11, 12.5], FD11: [100, 100, 100, 100, 100], ZZ3: [null, null, null, null, null] } };
const atD = [{ ticker: 'DD1', classe: 'acoes', qtd: 10, pm: 8 }, { ticker: 'FD11', classe: 'fiis', qtd: 2, pm: 90 }];
const lD = (papel, status, pagamento, liquido, bruto, porUnidade, x = {}) => ({ papel, classe: papel === 'FD11' ? 'fiis' : 'acoes', tipo: 'DIVIDENDO', dataCom: '2026-05-12', pagamento, liquido, bruto, porUnidade, status, qtd: papel === 'FD11' ? 2 : 10, qtdConfirmada: true, amortizacao: false, ...x });

test('[DY-01] dy do provento = bruto por acao / fechamento DIARIO da data-com (com base); data-com sem fechamento (futura, antes do historico) = null', () => {
  const lv = { linhas: [
    lD('DD1', 'recebido', '2026-05-20', 5, 5, 0.5),                                                  // 0,50 / 10,00 = 5,00%
    lD('DD1', 'recebido', '2026-06-01', 3, 3, 0.3, { dataCom: '2026-05-16' }),                       // sabado: pregao anterior 13/05 (11,00): 0,30 / 11,00 = 2,7273%
    lD('DD1', 'anunciado', '2026-07-01', 2, 2, 0.2, { dataCom: '2026-06-30' }),                       // data-com futura: sem fechamento
    lD('DD1', 'recebido', '2026-05-21', 1, 1, 0.1, { dataCom: '2026-01-10' }),                        // antes do historico
    lD('DD1', 'recebido', '2026-06-02', 1, null, 0.1, { dataCom: '2026-05-12', soNoExtrato: true }),  // so o liquido (extrato): bruto desconhecido
    lD('DD1', 'recebido', '2026-05-22', 4, 4, 0.4, { extraordinario: true })                          // extraordinario tambem tem dy
  ] };
  const m = PC.mapa(lv, { historico: null, hoje: HOJE, janela: 'ano', ano: 2026, ativos: atD, precos: PRECOS });
  const it = m.linhas.find(l => l.papel === 'DD1').celulas;
  assert.equal(it['2026-05'].rec[0].dy, 5); assert.deepStrictEqual(it['2026-05'].rec[0].dyBase, { preco: 10, data: '2026-05-12', fonte: 'fechamento diário (historico.json)' });
  const sab = it['2026-06'].rec.find(x => x.dataCom === '2026-05-16'); assert.equal(sab.dy, 2.7273); assert.equal(sab.dyBase.data, '2026-05-13');
  assert.equal(it['2026-07'].anun[0].dy, null); assert.equal(it['2026-07'].anun[0].dyBase, null);
  assert.equal(it['2026-05'].rec.find(x => x.dataCom === '2026-01-10').dy, null);
  assert.equal(it['2026-06'].rec.find(x => x.bruto === null).dy, null);
  assert.equal(it['2026-05'].extra[0].dy, 4);                                                           // 0,40 / 10,00
  // sem historico de precos: tudo null
  const sem = PC.mapa(lv, { historico: null, hoje: HOJE, janela: 'ano', ano: 2026, ativos: atD });
  assert.equal(sem.linhas[0].celulas['2026-05'].rec[0].dy, null); assert.equal(sem.meses['2026-05'].dyMes.recAnun, null);
});

test('[DY-02] dyMes = total em R$ do mes (acoes + FIIs) / valor de hoje da carteira de acoes + FIIs; realizado e estimado separados; nunca soma de percentuais', () => {
  // carteira hoje (cotacoes ao vivo): DD1 10 x 12,00 = 120 + FD11 2 x 100 = 200 -> base R$ 320,00
  const lv = { linhas: [lD('DD1', 'recebido', '2026-05-20', 8, 8, 0.8), lD('FD11', 'anunciado', '2026-05-25', 4, 4, 2, { dataCom: '2026-05-29' }), lD('FD11', 'recebido', '2026-06-12', 4, 4, 2)] };
  const m = PC.mapa(lv, { historico: null, hoje: HOJE, janela: 'ano', ano: 2026, ativos: atD, precos: PRECOS, cotacoes: { DD1: 12 } });
  assert.equal(m.dyBase.valorCarteira, 320); assert.deepStrictEqual(m.dyBase.semPreco, []);
  assert.equal(m.meses['2026-05'].dyMes.recAnun, 3.75);        // (8 + 4) / 320
  assert.equal(m.meses['2026-06'].dyMes.recAnun, 1.25);        // 4 / 320
  assert.equal(m.meses['2026-05'].dyMes.est, 0);
  // ativo sem nenhuma cotacao: base nula, dyMes nulo (nunca estimar)
  const m2 = PC.mapa(lv, { historico: null, hoje: HOJE, janela: 'ano', ano: 2026, ativos: [...atD, { ticker: 'ZZ3', classe: 'acoes', qtd: 1, pm: 1 }], precos: PRECOS });
  assert.deepStrictEqual(m2.dyBase.semPreco, ['ZZ3']); assert.equal(m2.dyBase.valorCarteira, null); assert.equal(m2.meses['2026-05'].dyMes.recAnun, null);
});

test('[DY-03] est.dyEst = bruto por acao estimado / cotacao de hoje (marcado estimativa); dy12m = soma bruta 12m por acao / cotacao de hoje so com cobertura de 12 meses; yocDetalhe so do toque', () => {
  // DD1 pagou em maio de 2022..2025 (0,40 bruto em 2022-2024, 0,60 em 2025) -> 4 de 4 observados (desde 2022); media bruta 0,45; ultimo fechamento do historico = 12,50
  const hist = { eventos: [2022, 2023, 2024].map(a => ev('DD1', 'DIVIDENDO', 0.4, `${a}-05-12`)).concat([ev('DD1', 'DIVIDENDO', 0.6, '2025-05-12'), ev('DD1', 'DIVIDENDO', 0.2, '2025-11-12'), ev('DD1', 'DIVIDENDO', 0.5, '2026-02-12'), ev('DD1', 'DIVIDENDO', 1, '2026-03-12', { extraordinario: true })]), cobertura: { DD1: { desde: '2022-01-01' } } };
  const lv = { linhas: [lD('DD1', 'recebido', '2026-02-12', 5, 5, 0.5, { dataCom: '2026-02-10' })] };
  const mv = [{ data: '2025-12-01', papel: 'DD1', qtd: 10, preco: 8, tipo: 'compra' }];
  const m = PC.mapa(lv, { historico: hist, hoje: HOJE, janela: 'ano', ano: 2026, ativos: [atD[0]], movimentos: mv, precos: PRECOS });
  const l = m.linhas[0], e = PC.mapa(lv, { historico: hist, hoje: HOJE_E, janela: 'ano', ano: 2026, ativos: [atD[0]], movimentos: mv, precos: PRECOS }).linhas[0].celulas['2026-05'].est;
  assert.equal(e.brutoPorAcao, 0.45); assert.equal(e.dyEst, 3.6); assert.equal(e.dyEstimativa, true); assert.equal(e.dyEstBase.preco, 12.5); assert.equal(e.dyEstBase.data, '2026-06-12');
  // 12 meses ate 15/06/2026: 12/11/2025 nao entra (0,2 em 12/11/2025 SIM: depois de 15/06/2025), 12/05/2025 NAO (antes do corte), 12/02/2026 sim -> 0,2 + 0,5 = 0,70 / 12,50 = 5,60% ; extraordinario 1,00 / 12,50 = 8% separado
  assert.equal(l.dy12m, 5.6); assert.equal(l.dy12mExtra, 8); assert.equal(l.dy12mBase.somaBrutaPorAcao, 0.7); assert.equal(l.dy12mBase.eventos, 3);
  // yield on cost: recebido nos 12 meses (R$ 5,00) / custo (10 x PM 8 = 80) = 6,25%; posicao com menos de 12 meses = parcial
  assert.deepStrictEqual(l.yocDetalhe, { yoc: 6.25, recebido12m: 5, custo: 80, parcial: true, desde: '2025-12-01' });
  // cobertura que nao alcanca 12 meses: dy12m = null (nunca parcial)
  const curto = PC.mapa(lv, { historico: { eventos: hist.eventos, cobertura: { DD1: { desde: '2026-01-01' } } }, hoje: HOJE, janela: 'ano', ano: 2026, ativos: [atD[0]], precos: PRECOS });
  assert.equal(curto.linhas[0].dy12m, null); assert.equal(curto.linhas[0].dy12mBase, null);
  // sem cotacao nenhuma: dyEst e dy12m null
  const semC = PC.mapa(lv, { historico: hist, hoje: HOJE_E, janela: 'ano', ano: 2026, ativos: [atD[0]] });
  assert.equal(semC.linhas[0].celulas['2026-05'].est.dyEst, null); assert.equal(semC.linhas[0].dy12m, null);
});

test('[DY-04] formato do Rigel com resumoPorAno: ano so com Yahoo (oficial:false) ou em anosSemDado NAO e observado (nao vira "ano sem pagamento"); dy12m so com todos os anos da janela oficiais', () => {
  const o = (valor, pagamento) => ({ ticker: 'W3', tipo: 'DIVIDENDO', valor, dataCom: pagamento, pagamento, extraordinario: false, fonte: { nome: 'x', oficial: true } });
  const y = (t, oficial) => ({ eventos: 1, total: t, oficial });
  const h = { anoInicial: 2021, ativos: { W3: { ticker: 'W3', anosSemDado: [2023], resumoPorAno: { 2021: y(1, false), 2022: y(1, true), 2023: y(1, true), 2024: y(1, true), 2025: y(1, true), 2026: y(1, true) },
    eventos: [o(1, '2022-05-10'), o(1, '2024-05-10'), o(1, '2025-05-10'), o(0.5, '2025-12-30'), o(0.5, '2026-02-10')] } } };
  const at = [{ ticker: 'W3', classe: 'acoes', qtd: 2, pm: 1 }];
  const pr = { dias: ['2026-06-12'], precos: { W3: [10] } };
  const l = PC.mapa({ linhas: [] }, { hoje: HOJE, janela: 'ano', ano: 2026, ativos: at, historico: h, precos: pr }).linhas[0];
  assert.equal(l.anosHistorico, 3);                                   // 2022, 2024, 2025 (2021 so Yahoo e 2023 sem dado ficam de fora)
  const eE = PC.mapa({ linhas: [] }, { hoje: HOJE_E, janela: 'ano', ano: 2026, ativos: at, historico: h, precos: pr }).linhas[0].celulas['2026-05'].est;
  assert.deepStrictEqual(eE.lista, [2022, 2024, 2025]); assert.equal(eE.de, 3);   // 3 de 3
  assert.equal(l.dy12m, 10);                                          // 12 meses ate 15/06/2026: 0,50 (30/12/2025) + 0,50 (10/02/2026) = R$ 1,00 por acao / R$ 10,00 = 10%; o de 10/05/2025 esta fora da janela
  // janela com ano sem dado oficial (2025 so Yahoo): dy12m = null
  h.ativos.W3.resumoPorAno[2025] = y(1, false);
  assert.equal(PC.mapa({ linhas: [] }, { hoje: HOJE, janela: 'ano', ano: 2026, ativos: at, historico: h, precos: pr }).linhas[0].dy12m, null);
});

// ───────── valor ajustado, aprovadoEm sem data-com, DIV+JCP (pedido do CEO, 26/12/2026) ─────────
const evA = (t, tipo, valor, pg, x = {}) => ({ ticker: t, tipo, valor, dataCom: x.dataCom === undefined ? pg : x.dataCom, pagamento: pg, extraordinario: false, fonte: { nome: 'RI', oficial: true }, valorAjustado: valor, ...x });
const rg = (t, eventos, anosOk, extra = {}, classe = 'acoes', ri) => ({ anoInicial: 2021, ri, ativos: { [t]: { ticker: t, classe, eventos, resumoPorAno: Object.fromEntries(anosOk.map(y => [y, { eventos: 1, oficial: true }])), anosSemDado: [], ...extra } } });

test('[AJ-01] BBAS3 antes/depois do desdobramento: a media usa valorAjustado; ano com evento societario sem ajuste fica fora da media mas conta como pagou se o tipo esta confirmado', () => {
  // desdobramento 1:2 em 2024-03: nominal 2021-2023 era R$ 1,00 (ajustado 0,50), 2024 e 2025 ja pos-split R$ 0,50. Maio de cada ano.
  const ev = [evA('BB', 'JCP', 1.0, '2021-05-10', { valorAjustado: 0.5 }), evA('BB', 'JCP', 1.0, '2022-05-10', { valorAjustado: 0.5 }), evA('BB', 'JCP', 1.0, '2023-05-10', { valorAjustado: 0.5 }),
              evA('BB', 'JCP', 0.5, '2024-05-10', { valorAjustado: 0.5 }), evA('BB', 'JCP', 0.5, '2025-05-10', { valorAjustado: 0.5 })];
  const at = [{ ticker: 'BB', classe: 'acoes', qtd: 100, pm: 1 }];
  const mapa = h => { const c = PC.mapa({ linhas: [] }, { hoje: HOJE_E, janela: 'ano', ano: 2026, ativos: at, historico: h }).linhas[0].celulas['2026-05']; return c ? c.est : null; };
  const e = mapa(rg('BB', ev, [2021, 2022, 2023, 2024, 2025]));
  assert.equal(e.brutoPorAcao, 0.5); assert.equal(e.valor, 41.25);               // 0,50 x (1 - 17,5%) x 100 ações
  assert.equal(e.anos, 5); assert.equal(e.anosComPagamento, 5);
  // sem o ajuste (nominal 1,00 em 2021-2023) a media seria 0,70: prova de que o ajustado e que manda
  const nom = mapa(rg('BB', ev.map(x => { const y = { ...x }; delete y.valorAjustado; return y; }), [2021, 2022, 2023, 2024, 2025]));
  assert.equal(nom, null);   // acao oficial SEM a chave valorAjustado = fora da media (nunca o nominal 1,00): nenhum ano com valor => sem estimativa
  // 2021 e 2022: valorAjustado null (fator ainda nao levantado) -> fora da media, mas o tipo (JCP) esta confirmado: continua contando como "pagou"
  const sem = ev.map((x, i) => (i < 2 ? { ...x, valorAjustado: null } : x));
  const s2 = mapa(rg('BB', sem, [2021, 2022, 2023, 2024, 2025]));
  assert.deepStrictEqual(s2.lista, [2023, 2024, 2025]); assert.equal(s2.anos, 3); assert.equal(s2.anosComPagamento, 5); assert.deepStrictEqual(s2.anosSemAjuste, [2021, 2022]);
  assert.equal(s2.brutoPorAcao, 0.5);
  // sem ajuste E sem tipo confirmado: nao conta nem como pagou -> 2 de 5 (< 3) => sem estimativa
  const sT = ev.map((x, i) => (i < 3 ? { ...x, valorAjustado: null, tipo: null } : x));
  assert.equal(mapa(rg('BB', sT, [2021, 2022, 2023, 2024, 2025])), null);
  // evento societario sinalizado SEM a chave valorAjustado = fora da media; data de eventosSocietarios do papel faz o mesmo para o que veio antes
  const sc = ev.map(x => { const y = { ...x }; delete y.valorAjustado; return y; });
  // FII (sem evento societario) sem a chave usa o valor direto; ri.eventosSocietarios do papel marca o que veio antes da data como sem ajuste
  const fii = mapa(rg('BB', sc, [2021, 2022, 2023, 2024, 2025], {}, 'fiis'));
  assert.equal(fii.brutoPorAcao, 0.8);
  const e3 = mapa(rg('BB', sc, [2021, 2022, 2023, 2024, 2025], {}, 'fiis', { eventosSocietarios: { BB: [{ data: '2024-03-15', tipo: 'desdobramento', fator: 2 }] } }));
  assert.deepStrictEqual(e3.lista, [2024, 2025]); assert.equal(e3.brutoPorAcao, 0.5); assert.equal(e3.anosComPagamento, 5);
  // acao: evento de 2026 sem a chave usa o valor direto
  const a26 = [evA('BB', 'JCP', 0.5, '2026-02-10')].concat(ev.slice(0, 0));
  assert.equal(PC.mapa({ linhas: [] }, { hoje: HOJE_E, janela: 'ano', ano: 2026, ativos: at, historico: rg('BB', a26.concat(ev), [2021, 2022, 2023, 2024, 2025, 2026]) }).linhas[0].celulas['2026-02'], undefined);
});

test('[AJ-02] evento so com aprovadoEm (sem data-com): o mes e o do pagamento; sem pagamento fica fora; DY do provento fica nulo sem data-com', () => {
  const ev = [2021, 2022, 2023, 2024, 2025].map(y => evA('WW', 'DIV', 0.2, `${y}-03-10`, { dataCom: null, aprovadoEm: `${y}-02-23` })).concat([evA('WW', 'DIV', 0.9, null, { dataCom: null, aprovadoEm: '2025-06-01', pagamento: null })]);
  const l = PC.mapa({ linhas: [] }, { hoje: HOJE_E, janela: 'ano', ano: 2026, ativos: [{ ticker: 'WW', classe: 'acoes', qtd: 10, pm: 1 }], historico: rg('WW', ev, [2021, 2022, 2023, 2024, 2025]) }).linhas[0];
  assert.equal(l.celulas['2026-03'].est.valor, 2); assert.equal(l.celulas['2026-03'].est.brutoPorAcao, 0.2); assert.equal(l.celulas['2026-02'], undefined); assert.equal(l.celulas['2026-06'], undefined);
});

test('[AJ-03] BBSE3 DIV+JCP: sem separar, liquido estimado = null; so o bruto, marcado; fora da soma do mes', () => {
  const ev = [2021, 2022, 2023, 2024, 2025].map(y => evA('BS', 'DIV+JCP', 0.5, `${y}-02-25`));
  const m = PC.mapa({ linhas: [] }, { hoje: HOJE_E, janela: 'ano', ano: 2026, ativos: [{ ticker: 'BS', classe: 'acoes', qtd: 10, pm: 1 }], historico: rg('BS', ev, [2021, 2022, 2023, 2024, 2025]), precos: { dias: ['2026-06-12'], precos: { BS: [10] } } });
  const e = m.linhas[0].celulas['2026-02'].est;
  assert.equal(e.valor, null); assert.equal(e.liquidoIndisponivel, true); assert.equal(e.brutoPorAcao, 0.5); assert.equal(e.dyEst, 5); assert.equal(e.porAno, null);
  assert.equal(m.meses['2026-02'].acoes.est, 0); assert.deepStrictEqual(m.meses['2026-02'].acoes.estSemLiquido, [{ papel: 'BS', brutoPorAcao: 0.5 }]);
  // dividendo puro e JCP puro continuam com liquido
  const ok = PC.mapa({ linhas: [] }, { hoje: HOJE_E, janela: 'ano', ano: 2026, ativos: [{ ticker: 'BS', classe: 'acoes', qtd: 10, pm: 1 }], historico: rg('BS', ev.map(x => ({ ...x, tipo: 'DIV' })), [2021, 2022, 2023, 2024, 2025]) }).linhas[0].celulas['2026-02'].est;
  assert.equal(ok.valor, 5);
});

test('[AJ-04] dy12m usa valor ajustado e vira null se algum evento da janela esta sem ajuste', () => {
  const ev = [evA('BB', 'JCP', 0.4, '2025-12-30', { valorAjustado: 0.2 }), evA('BB', 'JCP', 0.3, '2026-03-10', { valorAjustado: 0.3 })];
  const h = rg('BB', ev, [2025, 2026]);
  const run = hh => PC.mapa({ linhas: [] }, { hoje: HOJE, janela: 'ano', ano: 2026, ativos: [{ ticker: 'BB', classe: 'acoes', qtd: 10, pm: 1 }], historico: hh, precos: { dias: ['2026-06-12'], precos: { BB: [10] } } }).linhas[0];
  assert.equal(run(h).dy12m, 5);                                                   // (0,20 + 0,30) / 10,00
  const h2 = rg('BB', ev.map((x, i) => (i ? { ...x, valorAjustado: null } : x)), [2025, 2026]);
  assert.equal(run(h2).dy12m, null);
});

test('[DY-05] dy12m: janela por DATA-COM (nao pagamento); sem data-com usa aprovadoEm (aproximada)', () => {
  // hoje 2026-06-15 -> janela (2025-06-15, 2026-06-15]. A: data-com 2025-06-10 paga 2025-07-01 (fora); B: data-com 2026-06-10 paga 2026-07-01 (dentro, ainda a pagar);
  // C: data-com 2025-12-10 paga 2026-02-01 (dentro); D: sem data-com, aprovada 2026-03-01 (dentro, aproximada); E: data-com futura 2026-07-01 (fora)
  const ev = [evA('Q', 'DIV', 1, '2025-07-01', { dataCom: '2025-06-10' }), evA('Q', 'DIV', 0.2, '2026-07-01', { dataCom: '2026-06-10' }), evA('Q', 'DIV', 0.3, '2026-02-01', { dataCom: '2025-12-10' }),
              evA('Q', 'JCP', 0.5, '2026-04-01', { dataCom: null, aprovadoEm: '2026-03-01' }), evA('Q', 'DIV', 9, '2026-08-01', { dataCom: '2026-07-01' })];
  const l = PC.mapa({ linhas: [] }, { hoje: HOJE, janela: 'ano', ano: 2026, ativos: [{ ticker: 'Q', classe: 'acoes', qtd: 1, pm: 1 }], historico: rg('Q', ev, [2024, 2025, 2026]), precos: { dias: ['2026-06-12'], precos: { Q: [10] } } }).linhas[0];
  assert.equal(l.dy12m, 10);                                  // (0,2 + 0,3 + 0,5) / 10 = 10%... 
  assert.equal(l.dy12mBase.eventos, 3); assert.equal(l.dy12mBase.datasAproximadas, 1); assert.equal(l.dy12mBase.criterio, 'data-com');
});

test('[EST-01] sem estimativa no mes corrente nem em meses passados; so de mes seguinte em diante; totais e mes fraco sem elas', () => {
  const ev = [2021, 2022, 2023, 2024, 2025].flatMap(y => ['05', '06', '07'].map(mm => evA('E3', 'DIV', 1, `${y}-${mm}-10`)));
  const run = hoje => PC.mapa({ linhas: [] }, { hoje, janela: 'ano', ano: 2026, ativos: [{ ticker: 'E3', classe: 'acoes', qtd: 10, pm: 1 }], historico: rg('E3', ev, [2021, 2022, 2023, 2024, 2025]) });
  const m = run('2026-06-26'), c = m.linhas[0].celulas;
  assert.equal(c['2026-05'], undefined);                                 // mes passado: sem estimativa
  assert.equal(c['2026-06'], undefined);                                 // mes corrente (26/06): sem estimativa
  assert.equal(c['2026-07'].est.valor, 10);                              // mes seguinte: dividendo puro 1,00 x 10 acoes
});
