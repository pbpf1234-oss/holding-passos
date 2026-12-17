'use strict';
// Testes do modulo de regras de proventos (proventos_regras.js). Sentinela (08 QA), 09/12/2026.
// Rodar: node --test testes/     Sem rede, sem ntfy, sem dependencias.
// Os IDs entre colchetes apontam para saida/proventos_auditoria/sentinela_plano_testes.md.
// Casos reais (WEGE3, CMIG4, FLRY3, PSSA3, HGLG11): valores de saida/proventos_auditoria/amostras (B3 + CVM/RAD, coleta do Rigel).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const R = require('../proventos_regras.js');

const BR = s => new Date(s + '-03:00'); // instante em horario de Brasilia
const semTotal = corpo => assert.doesNotMatch(corpo, /voce tem|voce recebe|recebera|total a receber|a\.a\.|anualiz|provisionad/i);

// ───────────── casos reais (amostras do Rigel) ─────────────
// FLRY3: Aviso aos Acionistas entregue na CVM em 30/11/2026 18:21:07; B3: JRS CAP PROPRIO, aprovado 30/11, com 03/12, pagamento 31/03/2027.
const FLRY3 = () => ({
  ticker: 'FLRY3', tipo: 'JRS CAP PROPRIO', valor: 0.32050693833, aprovadoEm: '2026-11-30', dataCom: '2026-12-03', dataEx: '2026-12-04',
  pagamento: { tipo: 'confirmado', data: '2027-03-31' }, situacao: 'aprovado',
  anuncio: { em: '2026-11-30T18:21:07', horaConfirmada: true, fonte: 'CVM' }, fonte: 'CVM/B3'
});
// WEGE3: aviso em 15/09/2026 17:12:53; JCP 0,107212121; com 18/09; ex 21/09; pagamento 10/03/2027.
const WEGE3 = () => ({
  ticker: 'WEGE3', tipo: 'JRS CAP PROPRIO', valor: 0.107212121, aprovadoEm: '2026-09-15', dataCom: '2026-09-18', dataEx: '2026-09-21',
  pagamento: { tipo: 'confirmado', data: '2027-03-10' }, situacao: 'aprovado',
  anuncio: { em: '2026-09-15T17:12:53', horaConfirmada: true, fonte: 'CVM' }, fonte: 'CVM/B3'
});
// CMIG4: aviso em 17/09/2026 18:14:51; JCP 0,06991340114 em 2 parcelas IGUAIS de 0,03495670057: "ate 30/06/2027" e "ate 30/12/2027".
const CMIG4 = parcela => ({
  ticker: 'CMIG4', tipo: 'JRS CAP PROPRIO', valor: 0.03495670057, aprovadoEm: '2026-09-17', dataCom: '2026-09-22', dataEx: '2026-09-23',
  parcela, parcelas: 2, pagamento: { tipo: 'ate', data: parcela === 1 ? '2027-06-30' : '2027-12-30' }, situacao: 'aprovado',
  anuncio: { em: '2026-09-17T18:14:51', horaConfirmada: true, fonte: 'CVM' }, fonte: 'CVM/B3'
});
// PSSA3: DIVIDENDO 0,88610135766 aprovado em AGO de 31/03/2026; data de pagamento (27/11/2026) so divulgada no aviso de 19/11/2026 18:30:45.
const PSSA3_DIV = pagamento => ({
  ticker: 'PSSA3', tipo: 'DIVIDENDO', valor: 0.88610135766, aprovadoEm: '2026-03-31', dataCom: '2026-03-31', dataEx: '2026-04-01',
  pagamento, situacao: 'aprovado', anuncio: { em: '2026-03-31', fonte: 'B3' }, fonte: 'CVM/B3'
});
// PSSA3: JCP 3T 0,52065720703; aviso 18/09/2026 18:18:17; com 23/09; pagamento 30/04/2027.
const PSSA3_JCP = () => ({
  ticker: 'PSSA3', tipo: 'JRS CAP PROPRIO', valor: 0.52065720703, aprovadoEm: '2026-09-18', dataCom: '2026-09-23', dataEx: '2026-09-24',
  pagamento: { tipo: 'confirmado', data: '2027-04-30' }, situacao: 'aprovado',
  anuncio: { em: '2026-09-18T18:18:17', horaConfirmada: true, fonte: 'CVM' }, fonte: 'CVM/B3'
});
// HGLG11: RENDIMENTO 1,17; data-base 30/11/2026; pagamento 14/12/2026.
const HGLG11 = () => ({
  ticker: 'HGLG11', tipo: 'RENDIMENTO', classe: 'fiis', valor: 1.17, aprovadoEm: '2026-11-30', dataCom: '2026-11-30', dataEx: '2026-12-01',
  pagamento: { tipo: 'confirmado', data: '2026-12-14' }, situacao: 'aprovado', anuncio: { em: '2026-11-30', fonte: 'B3' }, fonte: 'B3/Fundos.NET'
});

// ───────────── 0. API ─────────────
test('[API] modulo exporta as funcoes combinadas', () => {
  for (const f of ['classificar', 'anuncioOficial', 'brutoLiquido', 'dividendYield', 'yieldOnCost', 'textoPagamento', 'chaveEvento',
    'diferencas', 'montarAviso', 'textoAnuncio', 'rnd', 'nf', 'nfValor', 'ehDia', 'instante']) assert.equal(typeof R[f], 'function', f);
  assert.equal(R.CONFIG.NOVO_ATE_DIAS, 3); assert.equal(R.CONFIG.ATRASO_ATE_DIAS, 30);
});

// ───────────── 1. Dividend Yield ─────────────
test('[DY-01] FLRY3: DY do provento isolado sobre a cotacao com horario', () => {
  const dy = R.dividendYield(0.32050693833, { preco: 22.65, em: '2026-12-01T09:55:00-03:00' }, BR('2026-12-01T10:00:00'));
  assert.equal(R.rnd(dy, 2), 1.42);
});
test('[DY-02] HGLG11: 0,82% no mes e nenhuma anualizacao no texto', () => {
  const agora = BR('2026-12-01T10:00:00'), ev = HGLG11(), cot = { preco: 142, em: '2026-12-01T09:55:00-03:00' };
  assert.equal(R.rnd(R.dividendYield(1.17, cot, agora), 2), 0.82);
  const a = R.montarAviso(ev, { precoMedio: 147.17, classe: 'fiis' }, cot, agora, R.classificar(ev, { agora }));
  assert.match(a.corpo, /0,82%/); assert.match(a.corpo, /Yield on Cost: 0,79%/); // 1,17 / 147,17 = 0,7950% -> 0,79
  semTotal(a.corpo); assert.doesNotMatch(a.corpo, /9,8|9,9|9,5/); // nada de x12
});
test('[DY-05] cotacao velha (mais de 96 h) nao gera DY', () => {
  assert.equal(R.dividendYield(1.17, { preco: 142, em: '2026-12-04T17:00:00-03:00' }, BR('2026-12-09T10:00:00')), null);
});
test('[DY-05b] cotacao de sexta 17h vale na segunda 10h (65 h)', () => {
  assert.ok(R.dividendYield(1.17, { preco: 142, em: '2026-12-04T17:00:00-03:00' }, BR('2026-12-07T10:00:00')) > 0);
});
test('[DY-06] cotacao sem horario nao gera DY (nunca "atual" sem data)', () => {
  assert.equal(R.dividendYield(1.17, { preco: 142 }, BR('2026-12-09T10:00:00')), null);
  assert.equal(R.dividendYield(1.17, null, BR('2026-12-09T10:00:00')), null);
});
test('[DY-07] cotacao zero, negativa, null, NaN, texto ou no futuro = sem DY', () => {
  const agora = BR('2026-12-09T10:00:00'), em = '2026-12-09T09:55:00-03:00';
  for (const p of [0, -5, null, NaN, Infinity, '22,65']) assert.equal(R.dividendYield(1, { preco: p, em }, agora), null, String(p));
  for (const v of [0, -1, null, NaN, '1']) assert.equal(R.dividendYield(v, { preco: 10, em }, agora), null, String(v));
  assert.equal(R.dividendYield(1, { preco: 10, em: '2026-12-09T15:00:00-03:00' }, agora), null);
});
test('[DY-08] aviso informa a cotacao usada com data e hora; cotacao velha e avisada sem numero', () => {
  const agora = BR('2026-12-01T10:00:00'), ev = FLRY3();
  const a = R.montarAviso(ev, { precoMedio: 23.98, classe: 'acoes' }, { preco: 22.65, em: '2026-12-01T12:55:00Z' }, agora, R.classificar(ev, { agora }));
  assert.match(a.corpo, /1,42% \(cotacao R\$ 22,65 de 01\/12\/2026 09h55\)/);
  const b = R.montarAviso(ev, { precoMedio: 23.98, classe: 'acoes' }, { preco: 22.65, em: '2026-11-20T12:55:00Z' }, agora, R.classificar(ev, { agora }));
  assert.doesNotMatch(b.corpo, /Dividend Yield[^\n]*\d,\d\d%/); assert.doesNotMatch(b.corpo, /cotacao atual/i);
});

// ───────────── 2. Yield on Cost ─────────────
test('[YC-01] FLRY3: YoC sobre o preco medio 23,98 = 1,34%', () => {
  assert.equal(R.rnd(R.yieldOnCost(0.32050693833, 23.98), 2), 1.34);
});
test('[YC-02] preco medio nulo, zero, negativo ou invalido = sem YoC e sem NaN no aviso', () => {
  for (const pm of [null, undefined, 0, -3, NaN, '23,98']) assert.equal(R.yieldOnCost(0.32, pm), null, String(pm));
  const agora = BR('2026-12-01T10:00:00'), ev = FLRY3();
  const a = R.montarAviso(ev, { precoMedio: null, classe: 'acoes' }, null, agora, R.classificar(ev, { agora }));
  assert.doesNotMatch(a.corpo, /NaN|Infinity|undefined|null/); assert.doesNotMatch(a.corpo, /Yield on Cost[^\n]*%/);
});
test('[YC-03] preco medio absurdo (R$ 0,01 -> YoC de 3.205% num unico provento) nao e exibido como numero', () => {
  assert.equal(R.yieldOnCost(0.32050693833, 0.01), null);
});
test('[YC-03b] limite: YoC acima de CONFIG.YOC_MAX_PCT (100%) e omitido; ate o limite e exibido', () => {
  assert.equal(R.CONFIG.YOC_MAX_PCT, 100);
  assert.equal(R.yieldOnCost(10.01, 10), null); assert.equal(R.yieldOnCost(10, 10), 100); assert.equal(R.rnd(R.yieldOnCost(5, 10), 2), 50);
  const agora = BR('2026-12-01T10:00:00'), ev = FLRY3();
  assert.doesNotMatch(R.montarAviso(ev, { precoMedio: 0.01, classe: 'acoes' }, null, agora, R.classificar(ev, { agora })).corpo, /Yield on Cost[^\n]*%/);
});
test('[YC-07] YoC de FII nao e anualizado', () => {
  assert.equal(R.rnd(R.yieldOnCost(1.17, 147.17), 2), 0.79);
});

// ───────────── 3. Tributacao ─────────────
test('[TR-01] JCP pago em 2027 (FLRY3): 17,5% - liquido 0,2644 por acao, estimado', () => {
  const bl = R.brutoLiquido(FLRY3(), '2026-12-01');
  assert.equal(bl.aliquota, 0.175); assert.equal(bl.estimado, true);
  assert.equal(R.rnd(bl.liquido, 8), 0.26441822); assert.equal(bl.bruto, 0.32050693833);
});
test('[TR-01b] JCP pago ate 31/12/2025: 15%', () => {
  const bl = R.brutoLiquido({ tipo: 'JCP', valor: 1, aprovadoEm: '2025-06-10', pagamento: { tipo: 'confirmado', data: '2025-12-31' } }, '2026-12-09');
  assert.equal(bl.aliquota, 0.15); assert.equal(R.rnd(bl.liquido, 4), 0.85);
});
test('[TR-01c] JCP aprovado e pago em 2026, primeiro dia da regra nova: 17,5%', () => {
  const bl = R.brutoLiquido({ tipo: 'JCP', valor: 1, aprovadoEm: '2026-01-01', pagamento: { tipo: 'confirmado', data: '2026-01-01' } }, '2026-12-09');
  assert.equal(bl.aliquota, 0.175); assert.equal(R.rnd(bl.liquido, 4), 0.825);
});
test('[TR-02] aliquota vem da tabela TRIBUTACAO (nao ha 0,85 fixo)', () => {
  const r = R.TRIBUTACAO.find(x => x.tipo === 'JCP' && x.de === '2026-01-01'), antes = r.aliquota;
  try { r.aliquota = 0.2; assert.equal(R.rnd(R.brutoLiquido(FLRY3(), '2026-12-01').liquido / 0.32050693833, 4), 0.8); } finally { r.aliquota = antes; }
});
test('[TR-03] JCP aprovado em 2025, SEM data de credito, pago em 2026 (data confirmada): ambiguo - so o bruto + explicacao', () => {
  const bl = R.brutoLiquido({ tipo: 'JCP', valor: 0.5, aprovadoEm: '2025-12-19', pagamento: { tipo: 'confirmado', data: '2026-08-12' } }, '2026-12-09');
  assert.equal(bl.bruto, 0.5); assert.equal(bl.liquido, null, 'nao pode estimar liquido: o credito pode ter ocorrido em 2025 (15%)');
  assert.match(bl.obs || '', /15%.*17,5%/);
});
test('[TR-03b] JCP aprovado em 2025, sem credito, pagamento "ate" 2026 ou indefinido: ambiguo', () => {
  for (const pagamento of [{ tipo: 'ate', data: '2026-06-30' }, { tipo: 'indefinido' }, undefined]) {
    const bl = R.brutoLiquido({ tipo: 'JCP', valor: 0.5, aprovadoEm: '2025-12-19', pagamento }, '2026-12-09');
    assert.equal(bl.liquido, null); assert.match(bl.obs || '', /15%.*17,5%/);
  }
});
test('[TR-03c] JCP aprovado em 2025 com credito em 30/12/2025 e pago em 2026: 15% (o que vier primeiro)', () => {
  const bl = R.brutoLiquido({ tipo: 'JCP', valor: 1, aprovadoEm: '2025-12-19', creditoEm: '2025-12-30', pagamento: { tipo: 'confirmado', data: '2026-08-12' } }, '2026-12-09');
  assert.equal(bl.aliquota, 0.15); assert.equal(bl.fatoGerador, '2025-12-30');
});
test('[TR-03d] aviso do JCP ambiguo mostra so o bruto, sem liquido', () => {
  const agora = BR('2026-01-05T10:00:00');
  const ev = { ticker: 'XPTO3', tipo: 'JCP', valor: 0.5, aprovadoEm: '2025-12-19', dataCom: '2025-12-23', pagamento: { tipo: 'confirmado', data: '2026-08-12' }, anuncio: { em: '2026-01-04T18:00:00' } };
  const a = R.montarAviso(ev, { classe: 'acoes' }, null, agora, R.classificar(ev, { agora }));
  assert.match(a.corpo, /Valor bruto: R\$ 0,5000 por acao/); assert.doesNotMatch(a.corpo, /Valor liquido/);
});
test('[TR-04] dividendo: sem IR na fonte por acao, sem prometer isencao do total', () => {
  const bl = R.brutoLiquido(PSSA3_DIV({ tipo: 'confirmado', data: '2026-11-27' }), '2026-11-20');
  assert.equal(bl.aliquota, 0); assert.equal(bl.liquido, bl.bruto); assert.match(bl.obs, /50 mil/);
});
test('[TR-05] rendimento de FII: isento com requisitos citados', () => {
  const agora = BR('2026-12-01T10:00:00'), ev = HGLG11();
  assert.equal(R.brutoLiquido(ev, '2026-12-01').aliquota, 0);
  assert.match(R.montarAviso(ev, { classe: 'fiis' }, null, agora, R.classificar(ev, { agora })).corpo, /requisitos/);
});
test('[TR-06] tipo desconhecido: nao calcula liquido nem escreve "se for JCP / se for dividendo"', () => {
  const agora = BR('2026-12-08T11:00:00');
  for (const tipo of [undefined, null, '', 'PROVENTO']) {
    const ev = { ticker: 'PETR4', tipo, valor: 1.210359, dataEx: '2026-12-08', anuncio: null };
    const bl = R.brutoLiquido(ev, '2026-12-08');
    assert.equal(bl.liquido, null); assert.equal(bl.aliquota, null);
    const a = R.montarAviso(ev, { precoMedio: 52.7, classe: 'acoes' }, null, agora, R.classificar(ev, { agora }));
    assert.doesNotMatch(a.corpo, /se for|liquido|isento/i); semTotal(a.corpo);
  }
});
test('[TR-07] rotulos de JCP das fontes sao todos JCP', () => {
  for (const t of ['JCP', 'JRS CAP PROPRIO', 'JUROS SOBRE CAPITAL PRÓPRIO', 'juros s/ capital', 'Juros sobre o Capital Proprio'])
    assert.equal(R.normalizarTipo(t), 'JCP', t);
  assert.equal(R.normalizarTipo('DIVIDENDO'), 'DIVIDENDO'); assert.equal(R.normalizarTipo('Dividendos'), 'DIVIDENDO');
  assert.equal(R.normalizarTipo('RENDIMENTO'), 'RENDIMENTO'); assert.equal(R.normalizarTipo('Amortização'), 'AMORTIZACAO');
  assert.equal(R.normalizarTipo(''), null); assert.equal(R.normalizarTipo(undefined), null);
});
test('[TR-08] "RENDIMENTO" em ACAO nao vira FII: nada de "cota" nem de isencao de FII', () => {
  const agora = BR('2026-12-01T10:00:00');
  const ev = { ticker: 'ITSA4', tipo: 'RENDIMENTO', valor: 0.02, dataCom: '2026-11-30', pagamento: { tipo: 'confirmado', data: '2027-01-04' }, anuncio: { em: '2026-11-30T18:00:00' } };
  const a = R.montarAviso(ev, { precoMedio: 14.66, classe: 'acoes' }, null, agora, R.classificar(ev, { agora }));
  assert.doesNotMatch(a.corpo, /por cota/); assert.doesNotMatch(a.corpo, /FII/);
});
test('[TR-09] amortizacao nao e renda: sem liquido, sem DY/YoC, com explicacao', () => {
  const agora = BR('2026-12-01T10:00:00');
  const ev = { ticker: 'HGLG11', tipo: 'AMORTIZACAO', classe: 'fiis', valor: 2.5, dataCom: '2026-11-30', pagamento: { tipo: 'confirmado', data: '2026-12-14' }, anuncio: { em: '2026-11-30T18:00:00' } };
  const bl = R.brutoLiquido(ev, '2026-12-01');
  assert.equal(bl.liquido, null); assert.match(bl.obs, /capital/);
  const a = R.montarAviso(ev, { precoMedio: 147.17, classe: 'fiis' }, { preco: 142, em: '2026-12-01T09:55:00-03:00' }, agora, R.classificar(ev, { agora }));
  assert.doesNotMatch(a.corpo, /Yield/); assert.match(a.titulo, /Amortizacao/);
});

// ───────────── 4. Bruto x liquido ─────────────
test('[BL-01] liquido informado pela fonte nao recebe imposto de novo', () => {
  const a = R.brutoLiquido({ tipo: 'JCP', valor: 0.5, valorBase: 'liquido', pagamento: { tipo: 'confirmado', data: '2027-01-10' } }, '2026-12-09');
  assert.equal(a.liquido, 0.5); assert.equal(a.bruto, null); assert.equal(a.estimado, false);
  const b = R.brutoLiquido({ tipo: 'JCP', valor: 0.5, valorLiquido: 0.4125, pagamento: { tipo: 'confirmado', data: '2027-01-10' } }, '2026-12-09');
  assert.equal(b.liquido, 0.4125); assert.equal(b.bruto, 0.5); assert.equal(b.estimado, false);
});
test('[BL-01b] valor invalido = sem calculo', () => {
  for (const v of [0, -1, null, undefined, NaN, '0,32']) assert.equal(R.brutoLiquido({ tipo: 'JCP', valor: v }, '2026-12-09'), null, String(v));
});
test('[BL-02] nenhum aviso traz valor total, quantidade ou promessa de recebimento', () => {
  const agora = BR('2026-12-01T10:00:00');
  for (const ev of [FLRY3(), HGLG11(), CMIG4(1), PSSA3_JCP(), WEGE3()]) {
    const a = R.montarAviso(ev, { precoMedio: 20, classe: ev.classe || 'acoes', qtd: 100 }, { preco: 20, em: '2026-12-01T09:55:00-03:00' }, agora, R.classificar(ev, { agora }));
    semTotal(a.corpo); semTotal(a.titulo);
  }
});

// ───────────── 5. Arredondamento ─────────────
test('[AR-03] dinheiro: meio para longe do zero', () => {
  assert.equal(R.rnd(1.005, 2), 1.01); assert.equal(R.rnd(2.675, 2), 2.68); assert.equal(R.rnd(0.125, 2), 0.13);
  assert.equal(R.rnd(-1.005, 2), -1.01); assert.equal(R.rnd(8.345, 2), 8.35); assert.equal(R.rnd(1.4149, 2), 1.41);
});
test('[AR-04] percentuais com 2 casas', () => {
  assert.equal(R.nf(1.415041, 2), '1,42'); assert.equal(R.nf(0.8239, 2), '0,82'); assert.equal(R.nf(17.5, 1), '17,5');
});
test('[AR-05] formato pt-BR: virgula decimal e ponto de milhar', () => {
  assert.equal(R.nf(1234.5, 2), '1.234,50'); assert.equal(R.nf(1234567.891, 2), '1.234.567,89');
});
test('[AR-06] sem cauda binaria', () => {
  assert.equal(R.rnd(0.1 + 0.2, 2), 0.3); assert.equal(R.nf(0.1 + 0.2, 4), '0,3000'); assert.equal(R.nfValor(0.1 + 0.2), '0,3000');
});
test('[AR-06b] invalidos nao viram numero', () => {
  for (const v of [null, undefined, NaN, Infinity]) { assert.equal(R.rnd(v, 2), null); assert.equal(R.nf(v, 2), '—'); assert.equal(R.nfValor(v), '—'); }
});
test('[AR-06c] valor que arredonda para zero nao aparece como "-0,00"', () => {
  assert.equal(R.nf(-0.001, 2), '0,00');
});
test('[AR-01] valor por acao pequeno mantem a precisao da fonte (BBDC3 0,017249826 nunca vira 0,02)', () => {
  assert.equal(R.nfValor(0.017249826), '0,01724983');
  assert.equal(R.nfValor(0.32050693833), '0,32050694'); assert.equal(R.nfValor(0.03495670057), '0,03495670');
});
test('[AR-02] valores redondos com 4 casas', () => {
  assert.equal(R.nfValor(1.17), '1,1700'); assert.equal(R.nfValor(0.084), '0,0840'); assert.equal(R.nfValor(0.024243), '0,024243');
});
test('[AR-01b] titulo do aviso nao traz valor arredondado a 2 casas', () => {
  const agora = BR('2026-12-01T10:00:00'), ev = { ...FLRY3(), ticker: 'BBDC3', valor: 0.017249826 };
  const a = R.montarAviso(ev, { classe: 'acoes' }, null, agora, R.classificar(ev, { agora }));
  assert.doesNotMatch(a.titulo, /0,02/); assert.match(a.corpo, /0,01724983/);
});

// ───────────── 6. Datas ─────────────
test('[DT] ehDia valida calendario', () => {
  for (const s of ['2026-12-09', '2028-02-29', '2026-01-01']) assert.equal(R.ehDia(s), true, s);
  for (const s of ['2026-02-30', '2026-02-29', '2026-13-01', '09/12/2026', '2026-12-9', '2026-12-09T10:00', '', null, undefined, 20261209]) assert.equal(R.ehDia(s), false, String(s));
});
test('[DT] instante: sem fuso = Brasilia; com fuso respeita; invalido = null', () => {
  assert.equal(R.instante('2026-12-08T21:15').toISOString(), '2026-12-09T00:15:00.000Z');
  assert.equal(R.instante('2026-12-08T21:15:30').toISOString(), '2026-12-09T00:15:30.000Z');
  assert.equal(R.instante('2026-12-08T21:15:00Z').toISOString(), '2026-12-08T21:15:00.000Z');
  assert.equal(R.instante('2026-12-08T21:15:00-03:00').toISOString(), '2026-12-09T00:15:00.000Z');
  for (const s of ['2026-12-08', '08/12/2026 21:15', '2026-02-30T10:00', '2026-12-08T25:00', '', null, undefined, 123]) assert.equal(R.instante(s), null, String(s));
});
test('[DT-06] horario UTC do documento e exibido em Brasilia, com o dia certo', () => {
  const agora = new Date('2026-12-09T13:00:00Z');
  assert.deepEqual({ ...R.anuncioOficial({ anuncio: { em: '2026-12-08T23:30:00Z' } }, agora), inst: 0 }, { dia: '2026-12-08', hora: '20:30', inst: 0 });
  assert.equal(R.anuncioOficial({ anuncio: { em: '2026-12-09T01:30:00Z' } }, agora).dia, '2026-12-08'); // 22:30 de 08/12 em Brasilia
});
test('[DT] "hoje" e o dia de Brasilia, nao o de UTC', () => {
  assert.equal(R.hojeBR(new Date('2026-12-09T02:30:00Z')), '2026-12-08');
  assert.equal(R.textoAnuncio({ anuncio: { em: '2026-12-08T21:15:00' } }, new Date('2026-12-09T02:30:00Z')), 'Anunciado hoje, as 21h15 (apos o fechamento do mercado).');
});
test('[DT-01] FLRY3: a data do anuncio e a oficial (30/11 18h21), nao a do robo', () => {
  const an = R.anuncioOficial(FLRY3(), BR('2026-12-07T13:21:00'));
  assert.equal(an.dia, '2026-11-30'); assert.equal(an.hora, '18:21');
  assert.match(R.textoAnuncio(FLRY3(), BR('2026-12-07T13:21:00')), /^Anunciado em 30\/11\/2026, as 18h21/);
});
test('[DT-03] fonte sem hora: mostra so a data, nao inventa 00h00', () => {
  const agora = BR('2026-12-09T10:00:00');
  assert.equal(R.anuncioOficial({ anuncio: { em: '2026-11-30' } }, agora).hora, null);
  assert.equal(R.textoAnuncio({ anuncio: { em: '2026-11-30' } }, agora), 'Anunciado em 30/11/2026.');
  assert.equal(R.anuncioOficial({ anuncio: { em: '2026-11-30T00:00:00', horaConfirmada: false } }, agora).hora, null);
  assert.doesNotMatch(R.textoAnuncio({ anuncio: { em: '2026-11-30T00:00:00', horaConfirmada: false } }, agora), /00h00/);
});
test('[DT-04] sem data de anuncio, data invalida ou no futuro = nao confirmada', () => {
  const agora = BR('2026-12-09T10:00:00');
  for (const anuncio of [null, undefined, {}, { em: '' }, { em: '30/11/2026' }, { em: '2026-02-30' }, { em: '2026-12-10' }, { em: '2026-12-09T15:00:00' }, { em: '2027-01-01T10:00:00' }]) {
    assert.equal(R.anuncioOficial({ anuncio }, agora), null, JSON.stringify(anuncio));
    assert.equal(R.textoAnuncio({ anuncio }, agora), 'Data oficial do anuncio nao confirmada.');
  }
});
test('[DT-05] data-com e data-ex em linhas separadas, nunca "com/ex"', () => {
  const agora = BR('2026-12-01T10:00:00'), ev = FLRY3();
  const a = R.montarAviso(ev, { classe: 'acoes' }, null, agora, R.classificar(ev, { agora }));
  assert.match(a.corpo, /^Data-com: 03\/12\/2026\.$/m); assert.match(a.corpo, /^Data-ex: 04\/12\/2026\.$/m); assert.doesNotMatch(a.corpo, /com\/ex/);
});

// ───────────── 7. Novidade / anuncio noturno ─────────────
test('[NT-01] anuncio as 21h15, robo roda as 09h02 do dia seguinte: novo, "ontem"', () => {
  const agora = BR('2026-12-09T09:02:00'), ev = { ...FLRY3(), anuncio: { em: '2026-12-08T21:15:00' } };
  const c = R.classificar(ev, { agora });
  assert.deepEqual([c.classe, c.avisar, c.rotulo], ['novo', true, 'Anunciado ontem']);
  assert.equal(R.textoAnuncio(ev, agora), 'Anunciado ontem, as 21h15 (apos o fechamento do mercado).');
});
test('[NT-02] anuncio na sexta 19h30, robo na segunda 09h02: ainda novo (3 dias corridos)', () => {
  const agora = BR('2026-12-07T09:02:00'), ev = { ...FLRY3(), anuncio: { em: '2026-12-04T19:30:00' } };
  assert.equal(R.classificar(ev, { agora }).classe, 'novo');
  assert.match(R.textoAnuncio(ev, agora), /^Anunciado em 04\/12\/2026, as 19h30/);
});
test('[NT-03] limites: 0-3 dias = novo; 4-30 = atrasado (avisa marcado); 31+ = historico silencioso', () => {
  const agora = BR('2026-12-31T10:00:00');
  const cls = dia => R.classificar({ anuncio: { em: dia } }, { agora });
  assert.equal(cls('2026-12-31').rotulo, 'Anunciado hoje'); assert.equal(cls('2026-12-30').rotulo, 'Anunciado ontem');
  assert.equal(cls('2026-12-28').classe, 'novo');
  assert.deepEqual([cls('2026-12-27').classe, cls('2026-12-27').avisar], ['atrasado', true]);
  assert.deepEqual([cls('2026-12-01').classe, cls('2026-12-01').avisar], ['atrasado', true]);
  assert.deepEqual([cls('2026-11-30').classe, cls('2026-11-30').avisar], ['historico', false]);
});
test('[NT-03b] a idade conta dias de calendario de Brasilia, nao blocos de 24 h', () => {
  // anuncio 05/12 23:50, agora 08/12 00:10 -> 3 dias de calendario = novo (48h20 corridas); 09/12 00:10 -> 4 dias = atrasado
  const ev = { anuncio: { em: '2026-12-05T23:50:00' } };
  assert.equal(R.classificar(ev, { agora: BR('2026-12-08T00:10:00') }).classe, 'novo');
  assert.equal(R.classificar(ev, { agora: BR('2026-12-09T00:10:00') }).classe, 'atrasado');
});
test('[NT-04] FLRY3 no dia em que o robo antigo estreou (07/12): identificado com atraso, marcado', () => {
  const agora = BR('2026-12-07T13:21:00'), ev = FLRY3(), c = R.classificar(ev, { agora });
  assert.deepEqual([c.classe, c.avisar], ['atrasado', true]);
  const a = R.montarAviso(ev, { precoMedio: 23.98, classe: 'acoes' }, null, agora, c);
  assert.match(a.corpo, /^IDENTIFICADO COM ATRASO\nAnunciado em 30\/11\/2026, as 18h21/); assert.doesNotMatch(a.corpo, /NOVO ANUNCIO/);
});
test('[NT-04b] WEGE3 (anuncio 15/09) visto em 09/12: historico, sem aviso', () => {
  const c = R.classificar(WEGE3(), { agora: BR('2026-12-09T10:00:00') });
  assert.deepEqual([c.classe, c.avisar], ['historico', false]);
});

// ───────────── 8. Sincronizacao inicial / historico ─────────────
test('[RC-01] sincronizacao inicial: tudo silencioso, ate o anuncio de hoje', () => {
  const agora = BR('2026-12-09T10:00:00');
  const evs = [FLRY3(), WEGE3(), CMIG4(1), CMIG4(2), PSSA3_JCP(), HGLG11(), { ...FLRY3(), anuncio: { em: '2026-12-09T09:30:00' } }, { ticker: 'PETR4', valor: 1.21, dataEx: '2026-12-20' }];
  for (const ev of evs) assert.deepEqual([R.classificar(ev, { agora, sincronizacaoInicial: true }).classe, R.classificar(ev, { agora, sincronizacaoInicial: true }).avisar], ['historico', false]);
});
test('[FD-04] evento so de fonte secundaria (sem data oficial): avisa marcado se algum marco ainda vem', () => {
  const agora = BR('2026-12-09T10:00:00');
  const c = R.classificar({ ticker: 'PETR4', valor: 1.210359, dataEx: '2026-12-08', pagamento: { tipo: 'confirmado', data: '2026-12-20' } }, { agora });
  assert.deepEqual([c.classe, c.avisar], ['sem_data_oficial', true]); assert.match(c.rotulo, /nao confirmada/);
  for (const ev of [{ dataCom: '2026-12-09' }, { dataEx: '2026-12-10' }, { pagamento: { tipo: 'ate', data: '2027-06-30' } }, { pagamento: { tipo: 'previsao', mes: '2026-12' } }])
    assert.equal(R.classificar(ev, { agora }).classe, 'sem_data_oficial', JSON.stringify(ev));
});
test('[FD-04b] sem data oficial e todos os marcos passados (os 44 do estado antigo): historico silencioso', () => {
  const agora = BR('2026-12-09T10:00:00');
  for (const ev of [{ ticker: 'PETR4', dataEx: '2026-12-08' }, { ticker: 'HGLG11', dataEx: '2026-12-01', pagamento: { tipo: 'confirmado', data: '2026-12-08' } },
    { ticker: 'X', dataCom: '2026-09-18', pagamento: { tipo: 'previsao', mes: '2026-11' } }, { ticker: 'Y' }, { ticker: 'Z', dataEx: '2026-13-45' }]) {
    const c = R.classificar(ev, { agora }); assert.deepEqual([c.classe, c.avisar], ['historico', false], JSON.stringify(ev));
  }
});
test('[FD-04c] aviso sem data oficial diz isso na cara e nao usa "NOVO ANUNCIO"', () => {
  const agora = BR('2026-12-08T11:00:00'), ev = { ticker: 'PETR4', tipo: 'DIVIDENDO', valor: 1.210359, dataEx: '2026-12-08', pagamento: { tipo: 'indefinido' }, fonte: 'Yahoo' };
  const a = R.montarAviso(ev, { precoMedio: 52.7, classe: 'acoes' }, { preco: 40.51, em: '2026-12-08T14:25:05Z' }, agora, R.classificar(ev, { agora }));
  assert.match(a.corpo, /Data oficial do anuncio nao confirmada\./); assert.doesNotMatch(a.corpo, /NOVO ANUNCIO|Anunciado hoje/);
  assert.match(a.corpo, /Data de pagamento ainda nao divulgada/); assert.match(a.corpo, /Data-ex: 08\/12\/2026/); semTotal(a.corpo);
});
test('[RC] anuncio com data no futuro (dado suspeito) nunca vira "novo"', () => {
  const agora = BR('2026-12-09T10:00:00');
  assert.notEqual(R.classificar({ anuncio: { em: '2026-12-15' }, dataEx: '2026-12-01' }, { agora }).classe, 'novo');
  assert.equal(R.classificar({ anuncio: { em: '2026-12-15' }, dataEx: '2026-12-01' }, { agora }).avisar, false);
});

// ───────────── 9. Parcelas / identidade ─────────────
test('[PA-01] JCP mensal de mesmo valor em datas diferentes: chaves diferentes', () => {
  const k = com => R.chaveEvento({ ticker: 'BBDC3', tipo: 'JCP', valor: 0.017249826, dataCom: com });
  assert.equal(new Set([k('2026-10-01'), k('2026-11-03'), k('2026-12-01')]).size, 3);
});
test('[PA-02] CMIG4: 2 parcelas iguais do mesmo anuncio nao colidem e somam o valor do aviso', () => {
  assert.notEqual(R.chaveEvento(CMIG4(1)), R.chaveEvento(CMIG4(2)));
  assert.equal(R.rnd(CMIG4(1).valor + CMIG4(2).valor, 11), 0.06991340114);
  const agora = BR('2026-09-18T09:05:00'), ev = CMIG4(1), a = R.montarAviso(ev, { precoMedio: 9.99, classe: 'acoes' }, null, agora, R.classificar(ev, { agora }));
  assert.match(a.corpo, /Parcela 1 de 2\./); assert.match(a.corpo, /Valor bruto: R\$ 0,03495670 por acao/);
});
test('[PA-02b] parcelas com idFonte (protocolo) tambem nao colidem', () => {
  assert.notEqual(R.chaveEvento({ ...CMIG4(1), idFonte: 'CVM-1569176' }), R.chaveEvento({ ...CMIG4(2), idFonte: 'CVM-1569176' }));
});
test('[PA-03] dividendo e JCP de mesmo valor, mesma data-com: 2 eventos', () => {
  const b = { ticker: 'PSSA3', valor: 0.3, dataCom: '2026-09-23', pagamento: { tipo: 'confirmado', data: '2027-04-30' } };
  assert.notEqual(R.chaveEvento({ ...b, tipo: 'DIVIDENDO' }), R.chaveEvento({ ...b, tipo: 'JCP' }));
});
test('[AR-07/RG-02] chave nao depende de valor, de pagamento nem do rotulo do tipo', () => {
  const k = R.chaveEvento(FLRY3());
  assert.equal(R.chaveEvento({ ...FLRY3(), valor: 0.320507 }), k);
  assert.equal(R.chaveEvento({ ...FLRY3(), valor: 0.16025 }), k); // desdobramento ajusta o valor em fonte secundaria
  assert.equal(R.chaveEvento({ ...FLRY3(), pagamento: { tipo: 'ate', data: '2027-12-31' } }), k);
  assert.equal(R.chaveEvento({ ...FLRY3(), tipo: 'JCP' }), k);
  assert.equal(R.chaveEvento({ ...FLRY3(), tipo: 'Juros sobre Capital Próprio' }), k);
  assert.equal(R.chaveEvento({ ...FLRY3(), aprovadoEm: undefined, anuncio: undefined }), k);
  assert.equal(R.chaveEvento({ ...FLRY3(), parcela: 1 }), k);
  assert.doesNotMatch(k, /0[.,]32/);
});
test('[ID-04] chave nao depende de maiusculas/espacos no ticker', () => {
  assert.equal(R.chaveEvento({ ...FLRY3(), ticker: ' flry3 ' }), R.chaveEvento(FLRY3()));
});
// Decisao do CEO (09/12): a reconciliacao data-ex (Yahoo) x data-com (oficial) e do coletor (chave 'yh:' fundida no evento oficial).
test('[FD-03] mesmo evento visto so com data-ex (fonte secundaria) e depois com data-com (oficial): mesma chave', { todo: 'reconciliacao no coletor (chave yh:)' }, () => {
  const sec = { ticker: 'FLRY3', tipo: 'JCP', dataEx: '2026-12-04', valor: 0.320507 };
  assert.equal(R.chaveEvento(sec), R.chaveEvento(FLRY3()), 'troca de fonte nao pode gerar evento novo');
});

// ───────────── 10. Alteracoes ─────────────
test('[AL-01] data de pagamento alterada de 15/12 para 22/12: alteracao, nao anuncio novo', () => {
  const a = { ...FLRY3(), pagamento: { tipo: 'confirmado', data: '2026-12-15' } }, n = { ...FLRY3(), pagamento: { tipo: 'confirmado', data: '2026-12-22' }, atualizadoEm: '2026-12-10T18:05:00', atualizadoDaFonte: true };
  const d = R.diferencas(a, n); assert.equal(d.length, 1); assert.equal(d[0].tipo, 'alteracao_pagamento');
  assert.equal(R.chaveEvento(a), R.chaveEvento(n));
  const agora = BR('2026-12-11T09:05:00'), av = R.montarAviso(n, { classe: 'acoes' }, null, agora, R.classificar(n, { agora }), d);
  assert.equal(av.titulo, 'FLRY3 - JCP atualizado');
  assert.match(av.corpo, /^ATUALIZACAO\nAtualizacao divulgada em 10\/12\/2026, as 18h05\.\nAnuncio original: em 30\/11\/2026, as 18h21/);
  assert.match(av.corpo, /Antes: pagamento em 15\/12\/2026\./); assert.match(av.corpo, /Pagamento confirmado para 22\/12\/2026 \(faltam 11 dias\)\./);
  assert.doesNotMatch(av.corpo, /NOVO ANUNCIO/);
});
test('[AL-02] PSSA3 (real): dividendo da AGO de 31/03 ganha data de pagamento 27/11 no aviso de 19/11', () => {
  const a = PSSA3_DIV({ tipo: 'indefinido' }), n = { ...PSSA3_DIV({ tipo: 'confirmado', data: '2026-11-27' }), atualizadoEm: '2026-11-19T18:30:45', atualizadoDaFonte: true };
  const d = R.diferencas(a, n); assert.deepEqual(d.map(x => x.tipo), ['confirmacao_pagamento']);
  const agora = BR('2026-11-20T09:05:00'), av = R.montarAviso(n, { precoMedio: 48.29, classe: 'acoes' }, null, agora, R.classificar(n, { agora }), d);
  assert.equal(av.titulo, 'PSSA3 - Data de pagamento confirmada');
  assert.match(av.corpo, /Atualizacao divulgada em 19\/11\/2026, as 18h30\./); assert.match(av.corpo, /Anuncio original: em 31\/03\/2026\./);
  assert.match(av.corpo, /R\$ 0,88610136 por acao \(dividendo: sem IR na fonte por acao\)/);
  assert.match(av.corpo, /Pagamento confirmado para 27\/11\/2026 \(faltam 7 dias\)\./); semTotal(av.corpo);
});
test('[AL-02b] "ate 30/06" vira data confirmada: confirmacao, e o texto mostra o que era antes', () => {
  const a = CMIG4(1), n = { ...CMIG4(1), pagamento: { tipo: 'confirmado', data: '2027-06-15' } }, d = R.diferencas(a, n);
  assert.equal(d[0].tipo, 'confirmacao_pagamento');
  const agora = BR('2027-06-01T09:05:00'), av = R.montarAviso(n, { classe: 'acoes' }, null, agora, R.classificar(n, { agora }), d);
  assert.match(av.corpo, /Antes: pagamento ate 30\/06\/2027\./);
});
test('[AL-02c] data confirmada que volta a ser prazo maximo: retirada de confirmacao', () => {
  const d = R.diferencas({ ...CMIG4(1), pagamento: { tipo: 'confirmado', data: '2027-06-15' } }, CMIG4(1));
  assert.equal(d[0].tipo, 'retirada_confirmacao');
});
test('[AL-03] valor corrigido pela fonte: correcao, com antes e depois', () => {
  const a = FLRY3(), n = { ...FLRY3(), valor: 0.33 }, d = R.diferencas(a, n);
  assert.deepEqual(d.map(x => [x.campo, x.tipo, x.de, x.para]), [['valor', 'correcao', 0.32050693833, 0.33]]);
  const agora = BR('2026-12-02T09:05:00'), av = R.montarAviso(n, { classe: 'acoes' }, null, agora, R.classificar(n, { agora }), d);
  assert.match(av.corpo, /Corrigido valor: antes R\$ 0,32050694, agora R\$ 0,3300\./);
});
test('[AL-04/ID-01] nada mudou = nenhuma diferenca (rodar 2x nao gera atualizacao)', () => {
  for (const f of [FLRY3, WEGE3, () => CMIG4(1), PSSA3_JCP, HGLG11, () => PSSA3_DIV({ tipo: 'indefinido' }), () => PSSA3_DIV(undefined)])
    assert.deepEqual(R.diferencas(f(), f()), []);
  assert.deepEqual(R.diferencas({ ...FLRY3(), valor: 0.3205069383300001 }, FLRY3()), []);
  assert.deepEqual(R.diferencas(PSSA3_DIV(undefined), PSSA3_DIV({ tipo: 'indefinido' })), []);
});
test('[FD-01] mesma quantia com a precisao de outra fonte (B3 0,32050693833 x Yahoo 0,320507) nao e "correcao"', () => {
  assert.deepEqual(R.diferencas(FLRY3(), { ...FLRY3(), valor: 0.320507 }), []);
  assert.deepEqual(R.diferencas({ ...WEGE3(), valor: 0.107212 }, WEGE3()), []);
});
test('[AL-06] prazo maximo ("ate") nunca vira contagem de dias nem data confirmada', () => {
  const t = R.textoPagamento(CMIG4(1), '2027-06-27').join(' ');
  assert.match(t, /Pagamento ate 30\/06\/2027\./); assert.match(t, /ainda nao definida/);
  assert.doesNotMatch(t, /faltam|amanha|hoje|confirmado|paga em/i);
  assert.doesNotMatch(R.textoPagamento(CMIG4(1), '2027-06-30').join(' '), /hoje/i);
});
test('[AL-07] pagamento nao definido ou invalido: diz que nao foi divulgado', () => {
  for (const pagamento of [undefined, null, { tipo: 'indefinido' }, {}, { tipo: 'confirmado' }, { tipo: 'confirmado', data: '2026-02-30' }, { tipo: 'ate', data: 'em breve' }])
    assert.deepEqual(R.textoPagamento({ pagamento }, '2026-12-09'), ['Data de pagamento ainda nao divulgada pela empresa.'], JSON.stringify(pagamento));
});
test('[AL-08] contagem de dias e calculada na hora de exibir', () => {
  const ev = { pagamento: { tipo: 'confirmado', data: '2026-12-15' } };
  assert.match(R.textoPagamento(ev, '2026-12-12')[0], /15\/12\/2026 \(faltam 3 dias\)/);
  assert.match(R.textoPagamento(ev, '2026-12-14')[0], /\(amanha\)/);
  assert.match(R.textoPagamento(ev, '2026-12-15')[0], /\(hoje\)/);
  assert.match(R.textoPagamento(ev, '2026-12-16')[0], /estava marcado para 15\/12\/2026/);
  assert.doesNotMatch(R.textoPagamento(ev, '2026-12-16')[0], /faltam|-1/);
});
test('[AL-09] previsao de pagamento por mes', () => {
  assert.deepEqual(R.textoPagamento({ pagamento: { tipo: 'previsao', mes: '2027-03' } }, '2026-12-09'), ['Previsao de pagamento: marco de 2027.', 'Aguardando confirmacao da data.']);
});
test('[AL-09b] previsao com mes invalido nao escreve "undefined"', () => {
  for (const mes of ['2027-13', '2027-00']) assert.doesNotMatch(R.textoPagamento({ pagamento: { tipo: 'previsao', mes } }, '2026-12-09').join(' '), /undefined/);
});

test('[FD-01b] tolerancia de arredondamento so vale com 4+ casas na fonte menos precisa', () => {
  // 2 casas: 1,17 x 1,1749 e correcao de verdade (FII corrigindo o rendimento)
  assert.deepEqual(R.diferencas({ ...HGLG11(), valor: 1.17 }, { ...HGLG11(), valor: 1.1749 }).map(x => x.tipo), ['correcao']);
  assert.deepEqual(R.diferencas({ ...HGLG11(), valor: 1.17 }, { ...HGLG11(), valor: 1.18 }).map(x => x.tipo), ['correcao']);
  // 6 casas: fora do arredondamento continua sendo correcao
  assert.deepEqual(R.diferencas(FLRY3(), { ...FLRY3(), valor: 0.320509 }).map(x => x.tipo), ['correcao']);
  assert.deepEqual(R.diferencas(FLRY3(), { ...FLRY3(), valor: 0.3205 }), []);
});
test('[DT-08] marca de sessao: 18h00 em diante = apos o fechamento; antes das 10h = antes da abertura; pregao sem marca', () => {
  const agora = BR('2026-12-09T23:00:00'), tx = h => R.textoAnuncio({ anuncio: { em: '2026-12-07T' + h + ':00' } }, agora);
  assert.match(tx('18:00'), /apos o fechamento/); assert.match(R.textoAnuncio(FLRY3(), BR('2026-12-01T09:05:00')), /18h21 \(apos o fechamento do mercado\)/);
  assert.match(R.textoAnuncio(PSSA3_JCP(), BR('2026-09-21T09:05:00')), /18h18 \(apos o fechamento do mercado\)/);
  assert.doesNotMatch(tx('17:59'), /fechamento|abertura/); assert.doesNotMatch(tx('10:00'), /fechamento|abertura/);
  assert.match(tx('09:59'), /antes da abertura/); assert.doesNotMatch(R.textoAnuncio(WEGE3(), BR('2026-09-16T09:05:00')), /fechamento|abertura/);
});

// ───────────── 11. Cancelamento ─────────────
test('[CA-01] cancelamento: 1 diferenca prioritaria, titulo e texto de cancelado', () => {
  const n = { ...FLRY3(), situacao: 'cancelado', pagamento: { tipo: 'indefinido' }, atualizadoEm: '2026-12-10T18:05:00' }, d = R.diferencas(FLRY3(), n);
  assert.equal(d[0].tipo, 'cancelamento');
  const agora = BR('2026-12-11T09:05:00'), av = R.montarAviso(n, { classe: 'acoes' }, null, agora, R.classificar(n, { agora }), d);
  assert.equal(av.titulo, 'FLRY3 - JCP cancelado'); assert.match(av.corpo, /CANCELADO/);
  assert.doesNotMatch(av.corpo, /Pagamento confirmado|faltam/);
  assert.deepEqual(R.diferencas(n, n), []); // rodar de novo nao repete
});
test('[CA-04] cancelado nao e "cancelado" de novo', () => {
  assert.equal(R.diferencas({ ...FLRY3(), situacao: 'cancelado' }, { ...FLRY3(), situacao: 'cancelado' }).length, 0);
});

// ───────────── 12. Proposta pendente de AGO ─────────────
test('[AG-01] proposta: texto avisa que depende de assembleia', () => {
  const ev = { ticker: 'XPTO3', tipo: 'DIVIDENDO', valor: 1, situacao: 'proposto', pagamento: { tipo: 'indefinido' } };
  assert.match(R.textoPagamento(ev, '2027-03-01').join(' '), /PROPOSTA: depende de aprovacao em assembleia/);
});
test('[AG-01b] proposta com data prevista nao pode dizer "Pagamento confirmado"', () => {
  const ev = { ticker: 'XPTO3', tipo: 'DIVIDENDO', valor: 1, situacao: 'proposto', pagamento: { tipo: 'confirmado', data: '2027-05-15' } };
  assert.doesNotMatch(R.textoPagamento(ev, '2027-03-01').join(' '), /Pagamento confirmado/);
});
test('[AG-02] proposta aprovada: diferenca "aprovacao" no mesmo evento', () => {
  const a = { ticker: 'XPTO3', tipo: 'DIVIDENDO', valor: 1, dataCom: '2027-04-25', situacao: 'proposto' }, n = { ...a, situacao: 'aprovado' };
  assert.deepEqual(R.diferencas(a, n).map(x => x.tipo), ['aprovacao']); assert.equal(R.chaveEvento(a), R.chaveEvento(n));
});
test('[AG-03] AGO aprova com outro valor e define pagamento: todas as mudancas aparecem', () => {
  const a = { ticker: 'XPTO3', tipo: 'DIVIDENDO', valor: 1, dataCom: '2027-04-25', situacao: 'proposto' };
  const n = { ...a, valor: 0.9, situacao: 'aprovado', pagamento: { tipo: 'confirmado', data: '2027-05-15' } };
  assert.deepEqual(R.diferencas(a, n).map(x => x.tipo).sort(), ['aprovacao', 'confirmacao_pagamento', 'correcao']);
});

// ───────────── 13. Casos reais: aviso completo ─────────────
test('[REAL] FLRY3 no dia seguinte ao anuncio (01/12 09h05)', () => {
  const agora = BR('2026-12-01T09:05:00'), ev = FLRY3(), c = R.classificar(ev, { agora });
  assert.deepEqual([c.classe, c.rotulo], ['novo', 'Anunciado ontem']);
  const a = R.montarAviso(ev, { precoMedio: 23.98, classe: 'acoes' }, { preco: 22.65, em: '2026-11-30T17:07:00-03:00' }, agora, c);
  assert.equal(a.titulo, 'FLRY3 - JCP anunciado');
  const L = a.corpo.split('\n');
  assert.equal(L[0], 'NOVO ANUNCIO'); assert.match(L[1], /^Anunciado ontem, as 18h21/);
  assert.ok(L.includes('Valor bruto: R$ 0,32050694 por acao.'));
  assert.ok(L.includes('Valor liquido estimado: R$ 0,2644 por acao (IR de 17,5% na data do credito/pagamento).'));
  assert.ok(L.includes('Dividend Yield bruto deste provento: 1,42% (cotacao R$ 22,65 de 30/11/2026 17h07).'));
  assert.ok(L.includes('Yield on Cost bruto: 1,34% (seu preco medio R$ 23,98).'));
  assert.ok(L.includes('Data-com: 03/12/2026.')); assert.ok(L.includes('Data-ex: 04/12/2026.'));
  assert.ok(L.includes('Pagamento confirmado para 31/03/2027 (faltam 120 dias).'));
  assert.match(L[L.length - 1], /^Fonte: CVM\/B3/); semTotal(a.corpo);
});
test('[REAL] WEGE3 no dia seguinte ao anuncio (16/09 09h05)', () => {
  const agora = BR('2026-09-16T09:05:00'), ev = WEGE3(), c = R.classificar(ev, { agora });
  const a = R.montarAviso(ev, { precoMedio: 46.13, classe: 'acoes' }, null, agora, c);
  assert.match(a.corpo, /Anunciado ontem, as 17h12\./); assert.match(a.corpo, /Valor bruto: R\$ 0,10721212 por acao\./);
  assert.match(a.corpo, /Valor liquido estimado: R\$ 0,0884 por acao \(IR de 17,5%/);
  assert.match(a.corpo, /Yield on Cost bruto: 0,23% \(seu preco medio R\$ 46,13\)\./);
  assert.match(a.corpo, /Data-com: 18\/09\/2026\./); assert.match(a.corpo, /Pagamento confirmado para 10\/03\/2027/);
  assert.doesNotMatch(a.corpo, /Dividend Yield/); // sem cotacao, sem DY
});
test('[REAL] CMIG4: JCP em 2 parcelas "ate" - sem contagem de dias, liquido marcado como dependente da regra', () => {
  const agora = BR('2026-09-18T09:05:00');
  for (const [p, data] of [[1, '30/06/2027'], [2, '30/12/2027']]) {
    const ev = CMIG4(p), a = R.montarAviso(ev, { precoMedio: 9.99, classe: 'acoes' }, null, agora, R.classificar(ev, { agora }));
    assert.match(a.corpo, /Anunciado ontem, as 18h14 \(apos o fechamento do mercado\)\./); assert.match(a.corpo, new RegExp(`Parcela ${p} de 2\\.`));
    assert.match(a.corpo, new RegExp(`Pagamento ate ${data}\\.\\nData exata ainda nao definida\\.`));
    assert.match(a.corpo, /Valor liquido estimado: R\$ 0,0288 por acao \(IR de 17,5% na data do pagamento, se a regra atual valer\)\./);
    assert.doesNotMatch(a.corpo, /faltam|confirmado para/); semTotal(a.corpo);
  }
});
test('[REAL] PSSA3 JCP 3T: anuncio 18/09 18h18, liquido 0,4295', () => {
  const agora = BR('2026-09-21T09:05:00'), ev = PSSA3_JCP(), c = R.classificar(ev, { agora });
  assert.equal(c.classe, 'novo'); // sexta 18/09 -> segunda 21/09 = 3 dias
  const a = R.montarAviso(ev, { precoMedio: 48.29, classe: 'acoes' }, null, agora, c);
  assert.match(a.corpo, /Anunciado em 18\/09\/2026, as 18h18/); assert.match(a.corpo, /Valor bruto: R\$ 0,52065721 por acao\./);
  assert.match(a.corpo, /Valor liquido estimado: R\$ 0,4295 por acao/); assert.match(a.corpo, /Yield on Cost bruto: 1,08%/);
});
test('[REAL] HGLG11: rendimento por cota, isento com requisitos, pagamento 14/12', () => {
  const agora = BR('2026-12-01T09:05:00'), ev = HGLG11(), a = R.montarAviso(ev, { precoMedio: 147.17, classe: 'fiis' }, null, agora, R.classificar(ev, { agora }));
  assert.equal(a.titulo, 'HGLG11 - Rendimento anunciado');
  assert.match(a.corpo, /Valor: R\$ 1,1700 por cota \(rendimento de FII isento para pessoa fisica, cumpridos os requisitos legais\)\./);
  assert.match(a.corpo, /Pagamento confirmado para 14\/12\/2026 \(faltam 13 dias\)\./); semTotal(a.corpo);
});

// ───────────── 16. Idempotencia e pureza ─────────────
test('[ID-02] mesmas entradas = mesmo aviso, 10 vezes, sem alterar o evento', () => {
  const agora = BR('2026-12-01T09:05:00'), ev = FLRY3(), copia = JSON.stringify(ev), pos = { precoMedio: 23.98, classe: 'acoes' }, cot = { preco: 22.65, em: '2026-11-30T17:07:00-03:00' };
  const primeiro = JSON.stringify(R.montarAviso(ev, pos, cot, agora, R.classificar(ev, { agora })));
  for (let i = 0; i < 10; i++) assert.equal(JSON.stringify(R.montarAviso(ev, pos, cot, agora, R.classificar(ev, { agora }))), primeiro);
  assert.equal(JSON.stringify(ev), copia); assert.equal(R.chaveEvento(ev), R.chaveEvento(JSON.parse(copia)));
});
test('[ID-02b] funcoes nao quebram com evento vazio', () => {
  const agora = BR('2026-12-09T10:00:00');
  assert.doesNotThrow(() => { R.classificar({}, { agora }); R.textoPagamento({}, '2026-12-09'); R.diferencas({}, {}); R.textoAnuncio({}, agora); R.montarAviso({ ticker: 'X' }, null, null, agora, R.classificar({}, { agora })); });
  assert.doesNotMatch(R.montarAviso({ ticker: 'X' }, null, null, agora, null).corpo, /NaN|undefined|null/);
});

// ───────────── 18. Regressao estatica ─────────────
test('[RG-10] codigo do modulo sem x12, sem 0,85 fixo, sem "provisionado", sem "cotacao atual"', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'proventos_regras.js'), 'utf8').replace(/\/\/.*$/gm, '');
  assert.doesNotMatch(src, /\*\s*12\b/); assert.doesNotMatch(src, /0[.,]85\b/); assert.doesNotMatch(src, /provisionad/i);
  assert.doesNotMatch(src, /cotacao atual/i); assert.doesNotMatch(src, /se mantido|a\.a\./i); assert.doesNotMatch(src, /qtd|quantidade/i);
});

// ───────────── fora do alcance do modulo de regras: dependem do coletor novo (proventos.js) e do app ─────────────
for (const t of [
  '[RC-01..06] recuperacao de historico: silenciosa + 1 unico resumo por rodada (1o run, estado corrompido, ativo novo, fonte nova)',
  '[RC-07] migracao das 45 chaves antigas TICKER|data|valor e de S.notified sem disparar aviso',
  '[RC-08] app reinstalado / localStorage limpo nao renotifica anuncios antigos',
  '[FC-01..02] falha de fonte em 1 ativo ou em todas: nada marcado como visto, status acusa',
  '[FC-03..05] falha do ntfy no meio da fila: o que ja foi enviado fica gravado e nao repete',
  '[FC-06] HTTP 200 com corpo invalido e falha, nao cancelamento',
  '[FC-07] rodada cabe no timeout do job e nao impede gravar cotacoes',
  '[CA-02..03] sumico por falha parcial ou por sair da janela nao e cancelamento',
  '[RE-01..05] reinicio no meio da rodada, runner novo, DRY_RUN, recusa de envio local',
  '[RE-06/ID-07] periodic sync do service worker nao repete aviso nem mostra contagem vencida',
  '[ID-03/ID-06] rodadas concorrentes e servidor x app: 1 aviso por evento',
  '[FD-02/05/06] reconciliacao entre fontes (ajuste por desdobramento, soma dividendo+JCP do Yahoo)',
  '[ST-01..06] status do robo: ultima checagem OK, fontes com falha, historico de envios',
  '[BL-03..06/RG-01/RG-04..09] app.js: agenda sem "Provisionado", importacao, "a confirmar", botao Recebi'
]) test(t, { todo: 'aguarda o coletor/app novos do CEO' }, () => {});
