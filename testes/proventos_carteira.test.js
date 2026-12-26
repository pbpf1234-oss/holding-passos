'use strict';
// Livro de proventos (proventos_carteira.js): valor do anuncio oficial x quantidade NA DATA-COM, conferido com o extrato da B3.
const test = require('node:test');
const assert = require('node:assert');
const C = require('../proventos_carteira.js');

const mov = (data, papel, qtd) => ({ data, papel, qtd, tipo: 'compra' });
const ev = (x) => ({ ticker: 'ABEV3', tipo: 'DIVIDENDO', valor: 0.2, valorBase: 'bruto', dataCom: '2026-12-17', pagamento: { tipo: 'confirmado', data: '2026-12-30' }, situacao: 'aprovado', parcela: 1, parcelas: 1, ...x, chave: x.chave || JSON.stringify(x) });
const ativos = [{ ticker: 'ABEV3', classe: 'acoes', qtd: 5, pm: 15.59 }, { ticker: 'RBVA11', classe: 'fiis', qtd: 20, pm: 8.6 }];
const movs = [mov('2026-10-02', 'ABEV3', 5), mov('2026-10-02', 'RBVA11', 7), mov('2026-10-26', 'RBVA11', 13)];

test('[PC-01] quantidade na data-com: compra NA data-com conta; compra depois nao', () => {
  assert.equal(C.qtdEm(movs, 'RBVA11', '2026-10-02'), 7);
  assert.equal(C.qtdEm(movs, 'RBVA11', '2026-10-25'), 7);
  assert.equal(C.qtdEm(movs, 'RBVA11', '2026-10-26'), 20);
  assert.equal(C.qtdEm(movs, 'RBVA11', '2026-10-01'), 0);
});

test('[PC-02] provento com data-com ANTES da compra nao e dele (erro da tela antiga, que usava a quantidade de hoje)', () => {
  const L = C.montar({ eventos: [ev({ dataCom: '2026-09-21', tipo: 'JCP', valor: 0.0713 }), ev({})], movimentos: movs, creditos: [], ativos, hoje: '2026-12-25' });
  assert.equal(L.linhas.length, 1); assert.equal(L.linhas[0].dataCom, '2026-12-17');
  assert.equal(L.linhas[0].qtd, 5); assert.equal(L.linhas[0].liquido, 1.00); assert.equal(L.linhas[0].status, 'a_receber');
});

test('[PC-03] JCP de 2026: liquido com IR de 17,5%; rendimento de FII isento; quantidade fracionada (incorporacao) entra', () => {
  const L = C.montar({ eventos: [ev({ tipo: 'JCP', valor: 0.227 }), ev({ ticker: 'RBVA11', tipo: 'RENDIMENTO', valor: 0.09, dataCom: '2026-11-30', pagamento: { tipo: 'confirmado', data: '2026-12-15' } })],
    movimentos: [...movs, mov('2026-12-16', 'RBVA11', 0.73)], creditos: [], ativos: [ativos[0], { ...ativos[1], qtd: 20.73 }], hoje: '2026-12-25' });
  const j = L.linhas.find(l => l.tipo === 'JCP'), f = L.linhas.find(l => l.papel === 'RBVA11');
  assert.equal(j.bruto, 1.13); assert.equal(j.liquido, 0.94); // regra de centavos da B3: bruto 1,135 truncado = 1,13; IR 0,19; liquido 0,94 assert.equal(j.aliquota, 0.175);
  assert.equal(f.liquido, 1.80); assert.equal(f.status, 'recebido'); assert.equal(f.qtd, 20); // a fracao entrou depois da data-com
});

test('[PC-04] credito do extrato da B3 confere a linha e prevalece; credito sem anuncio entra pelo extrato', () => {
  const L = C.montar({ eventos: [ev({ ticker: 'RBVA11', tipo: 'RENDIMENTO', valor: 0.09, dataCom: '2026-11-30', pagamento: { tipo: 'confirmado', data: '2026-12-15' } })], movimentos: movs,
    creditos: [{ data: '2026-12-15', papel: 'RBVA11', tipo: 'RENDIMENTO', qtd: 20, valor: 1.80 }, { data: '2026-12-01', papel: 'ABEV3', tipo: 'JCP', qtd: 5, valor: 0.07 }], ativos, hoje: '2026-12-25' });
  const r = L.linhas.find(l => l.papel === 'RBVA11'), a = L.linhas.find(l => l.papel === 'ABEV3');
  assert.equal(r.conferidoB3, true); assert.equal(r.liquido, 1.80);
  assert.equal(a.soNoExtrato, true); assert.equal(a.liquido, 0.07); assert.equal(a.status, 'recebido');
});

test('[PC-05] historico que nao fecha com a posicao atual: ativo marcado e FORA dos totais (sem chute)', () => {
  const L = C.montar({ eventos: [ev({})], movimentos: [mov('2026-10-02', 'ABEV3', 3), ...movs.slice(1)], creditos: [], ativos, hoje: '2026-12-25' });
  assert.deepEqual(L.naoConfirmados, ['ABEV3']);
  const R = C.resumir(L, { hoje: '2026-12-25', ativos });
  assert.equal(R.aReceber, 0);
});

test('[PC-06] parcelas do mesmo JCP contam cada uma; anuncio repetido igual conta uma vez so', () => {
  const p1 = ev({ ticker: 'ABEV3', tipo: 'JCP', valor: 0.11, dataCom: '2026-12-22', parcela: 1, parcelas: 2, pagamento: { tipo: 'ate', data: '2027-06-30' }, chave: 'a1' });
  const p2 = ev({ ticker: 'ABEV3', tipo: 'JCP', valor: 0.11, dataCom: '2026-12-22', parcela: 2, parcelas: 2, pagamento: { tipo: 'ate', data: '2027-12-30' }, chave: 'a2' });
  const L = C.montar({ eventos: [p1, p2, { ...p1, chave: 'a1-copia' }], movimentos: movs, creditos: [], ativos, hoje: '2026-12-25' });
  assert.equal(L.linhas.length, 2);
});

test('[PC-07] resumo: totais, media sem anualizar, barras por mes e filtro de classe', () => {
  const L = C.montar({ eventos: [ev({}), ev({ ticker: 'RBVA11', tipo: 'RENDIMENTO', valor: 0.09, dataCom: '2026-11-30', pagamento: { tipo: 'confirmado', data: '2026-12-15' } })], movimentos: movs, creditos: [], ativos, hoje: '2026-12-25' });
  const R = C.resumir(L, { hoje: '2026-12-25', ativos });
  assert.equal(R.recebido12m, 1.80); assert.equal(R.aReceber, 1.00); assert.equal(R.meses, 3); assert.equal(R.mediaMensal, 0.60);
  assert.deepEqual(R.porMes['2026-12'], { recebido: 1.80, aReceber: 1.00 });
  assert.equal(C.resumir(L, { hoje: '2026-12-25', classe: 'acoes', ativos }).recebido12m, 0);
});

test('[PC-08] base real: os 12 creditos do extrato da B3 conferem e os proventos que nao sao dele ficam de fora', () => {
  const P = require('../premissas.json'), pe = require('../proventos_eventos.json'), d = require('../carteira_dados.json');
  if (!P.movimentos) return; // base sem historico ainda
  const L = C.montar({ eventos: pe.eventos, movimentos: P.movimentos, creditos: P.proventosB3, ativos: d.ativos, hoje: '2026-12-25' });
  assert.deepEqual(L.naoConfirmados, []);
  // creditos da B3 (em R$) batem com anuncio; dividendo do exterior informado pelo dono (VOO, US$) nao tem anuncio na base e entra so pelo credito
  const b3 = P.proventosB3.filter(c => c.moeda !== 'USD'), ext = P.proventosB3.filter(c => c.moeda === 'USD');
  assert.equal(L.linhas.filter(l => l.conferidoB3 && !l.soNoExtrato).length, b3.length);
  assert.ok(ext.length >= 1 && ext.some(c => c.papel === 'VOO'), 'o dividendo do VOO informado pelo dono esta na base');
  for (const c of ext) { const ls = L.linhas.filter(l => l.papel === c.papel && l.pagamento === c.data && l.liquido === c.valor); assert.equal(ls.length, 1, c.papel + ' entra uma vez so'); assert.equal(ls[0].conferidoB3, false, 'sem selo B3'); assert.equal(ls[0].origemCredito, 'dono'); }
  assert.equal(C.resumir(L, { hoje: '2026-12-25', ativos: d.ativos }).conferidosB3, L.linhas.filter(l => l.status === 'recebido' && l.conferidoB3).length);
  assert.ok(L.linhas.filter(l => l.conferidoB3).every(l => l.origemCredito === 'B3'), 'contador so com credito da B3');
  const nao = [['PETR4', '2026-08-21'], ['CMIG4', '2026-04-30'], ['CMIG4', '2025-12-23'], ['KLBN4', '2025-12-15'], ['PSSA3', '2026-03-31'], ['ABEV3', '2026-09-21'], ['BBDC3', '2026-10-01']];
  for (const [p, com] of nao) assert.ok(!L.linhas.some(l => l.papel === p && l.dataCom === com), `${p} data-com ${com} nao e dele`);
});
