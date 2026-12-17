'use strict';
// RIGEL: Tesouro Direto no cotacoes.js (amostra pequena do CSV real do Tesouro Transparente) e fontes de reserva. Sem rede real.
const test = require('node:test');
const assert = require('node:assert/strict');
const K = require('../cotacoes.js');

const CSV = [
  'Tipo Titulo;Data Vencimento;Data Base;Taxa Compra Manha;Taxa Venda Manha;PU Compra Manha;PU Venda Manha;PU Base Manha',
  'Tesouro IPCA+;15/08/2032;03/12/2026;7,46;7,58;3182,61;3161,28;3161,28',
  'Tesouro IPCA+;15/08/2032;04/12/2026;7,55;7,67;3169,55;3147,62;3147,62',
  'Tesouro IPCA+;15/05/2035;04/12/2026;7,53;7,65;2603,89;2578,04;2578,04',
  'Tesouro IPCA+ com Juros Semestrais;15/05/2035;04/12/2026;7,40;7,50;4000,00;3990,00;3990,00',
  'Tesouro IPCA+;15/05/2045;04/12/2026;7,23;7,35;1331,41;1303,59;1303,59',
  'Tesouro Selic;01/03/2031;04/12/2026;0,12;0,13;20345,49;20326,46;20326,46',
  'Tesouro IPCA+;15/05/2055;04/12/2026;7,00;7,10;0,00;0,00;0,00'
].join('\n');
const NOMES = ['Tesouro IPCA+ 2032', 'Tesouro IPCA+ 2035', 'Tesouro IPCA+ 2045'];
const resp = (corpo, ok = true, status = 200) => async () => ({ ok, status, arrayBuffer: async () => Buffer.from(corpo, 'latin1') });

test('[TES-01] nome do titulo -> tipo exato do CSV + ano de vencimento', () => {
  assert.deepEqual(K.alvoTesouro('Tesouro IPCA+ 2032'), { chave: 'Tesouro IPCA+ 2032', tipo: 'Tesouro IPCA+', ano: 2032 });
  assert.equal(K.alvoTesouro('Tesouro IPCA+ com Juros Semestrais 2035').tipo, 'Tesouro IPCA+ com Juros Semestrais');
  assert.equal(K.alvoTesouro('Tesouro Direto qualquer'), null);
});

test('[TES-02] CSV: usa a data-base MAIS RECENTE, PU/taxa de VENDA (resgate) e a de compra separadas; nao confunde com o IPCA+ com juros semestrais', () => {
  const r = K.lerCsvTesouro(CSV, NOMES.map(K.alvoTesouro));
  assert.deepEqual(r['Tesouro IPCA+ 2032'], { pu: 3147.62, taxa: 7.67, puCompra: 3169.55, taxaCompra: 7.55, data: '2026-12-04', vencimento: '2032-08-15' });
  assert.equal(r['Tesouro IPCA+ 2035'].pu, 2578.04);
  assert.equal(r['Tesouro IPCA+ 2045'].taxa, 7.35);
});

test('[TES-03] atualizarTesouro: baixa, grava pu/taxa/data/fonte; base defasada vira falha mantendo o valor anterior', async () => {
  const agora = new Date('2026-12-07T15:00:00Z'); // 3 dias depois da data-base: ok
  const r = await K.atualizarTesouro({ nomes: NOMES, anterior: {}, agora, fetchFn: resp(CSV) });
  assert.equal(r.baixou, true); assert.deepEqual(r.falhas, []);
  const x = r.tesouro['Tesouro IPCA+ 2032'];
  assert.equal(x.pu, 3147.62); assert.equal(x.taxa, 7.67); assert.equal(x.data, '2026-12-04'); assert.match(x.fonte, /Tesouro Transparente/);
  const velho = await K.atualizarTesouro({ nomes: NOMES, anterior: { 'Tesouro IPCA+ 2032': { pu: 1, data: '2026-11-01', baixadoEm: '2026-11-02T10:00:00Z' } }, agora: new Date('2026-12-30T15:00:00Z'), fetchFn: resp(CSV) });
  assert.ok(velho.falhas.some(f => /defasada/.test(f)));
  assert.equal(velho.tesouro['Tesouro IPCA+ 2032'].pu, 1, 'mantem o ultimo valor conhecido');
});

test('[TES-04] no maximo 1 download por dia: valor de hoje (BRT) e reaproveitado sem chamar a rede', async () => {
  const agora = new Date('2026-12-07T15:00:00Z');
  const a = await K.atualizarTesouro({ nomes: NOMES, anterior: {}, agora, fetchFn: resp(CSV) });
  const b = await K.atualizarTesouro({ nomes: NOMES, anterior: a.tesouro, agora: new Date('2026-12-07T21:00:00Z'), fetchFn: () => { throw new Error('nao pode baixar de novo'); } });
  assert.equal(b.baixou, false); assert.deepEqual(b.tesouro, a.tesouro);
  const c = await K.atualizarTesouro({ nomes: NOMES, anterior: a.tesouro, agora: new Date('2026-12-08T15:00:00Z'), fetchFn: resp(CSV) });
  assert.equal(c.baixou, true, 'no dia seguinte baixa de novo');
});

test('[TES-05] falha do Tesouro (HTTP, rede, titulo ausente) nunca lanca: vai para falhas e preserva o anterior', async () => {
  const ant = { 'Tesouro IPCA+ 2032': { pu: 3000, data: '2026-12-03', baixadoEm: '2026-12-04T10:00:00Z' } };
  const agora = new Date('2026-12-07T15:00:00Z');
  const h = await K.atualizarTesouro({ nomes: NOMES, anterior: ant, agora, fetchFn: resp('x', false, 503) });
  assert.ok(h.falhas.some(f => /HTTP 503/.test(f))); assert.equal(h.tesouro['Tesouro IPCA+ 2032'].pu, 3000);
  const n = await K.atualizarTesouro({ nomes: NOMES, anterior: {}, agora, fetchFn: async () => { throw new TypeError('fetch failed'); } });
  assert.ok(n.falhas.some(f => /fetch failed/.test(f)));
  const aus = await K.atualizarTesouro({ nomes: ['Tesouro IPCA+ 2099'], anterior: {}, agora, fetchFn: resp(CSV) });
  assert.ok(aus.falhas.some(f => /2099.*nao encontrado/.test(f)));
});

test('[RES-01] comReserva: usa a principal; se falhar ou vier com desvio absurdo, cai para a reserva e registra', async () => {
  const usadas = [];
  const ok = await K.comReserva([['A', async () => ({ p: 10 })], ['B', async () => ({ p: 99 })]], 10, usadas, 'X');
  assert.equal(ok.p, 10); assert.deepEqual(usadas, []);
  const r = await K.comReserva([['A', async () => { throw new Error('HTTP 429'); }], ['B', async () => ({ p: 10.1 })]], 10, usadas, 'X');
  assert.equal(r.p, 10.1); assert.match(usadas[0], /X: B .*A: HTTP 429/);
  const d = await K.comReserva([['A', async () => ({ p: 50 })], ['B', async () => ({ p: 10.2 })]], 10, usadas, 'Y');
  assert.equal(d.p, 10.2, 'preco absurdo da principal (desvio > 40%) cai para a reserva');
  await assert.rejects(() => K.comReserva([['A', async () => { throw new Error('x'); }], ['B', async () => { throw new Error('y'); }]], null, usadas, 'Z'), /A: x \| B: y/);
});

test('[RES-02] B3 oficial: preco = curPrc, anterior derivado da variacao do dia, hora BRT; sem cotacao = erro', async t => {
  const antes = globalThis.fetch; t.after(() => { globalThis.fetch = antes; });
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ Msg: { dtTm: '2026-12-17 11:30:48' }, Trad: [{ scty: { SctyQtn: { curPrc: 39.6, prcFlcn: 1.7733231 } } }] }) });
  const q = await K.b3Oficial('PETR4');
  assert.equal(q.p, 39.6); assert.equal(q.prev, 38.91); assert.equal(q.t, '2026-12-17T14:30:48.000Z'); assert.equal(q.fonte, 'B3');
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ Trad: [{ scty: { SctyQtn: { BizSts: { cd: 'NOK', desc: 'Quotation not available.' } } } }] }) });
  await assert.rejects(() => K.b3Oficial('XXXX3'), /sem cotacao/);
});

test('[RES-03] Nasdaq (ETF) e Mercado Bitcoin: parse dos formatos reais', async t => {
  const antes = globalThis.fetch; t.after(() => { globalThis.fetch = antes; });
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ data: { primaryData: { lastSalePrice: '$648.8064', netChange: '+8.9764' } } }) });
  const e = await K.nasdaqEtf('VOO'); assert.equal(e.p, 648.8064); assert.equal(e.prev, 639.8300); assert.equal(e.moeda, 'USD');
  globalThis.fetch = async () => ({ ok: true, json: async () => ([{ pair: 'BTC-BRL', last: '259776.00000000', date: 1797517850 }]) });
  const b = await K.mercadoBitcoin(); assert.equal(b.p, 259776); assert.match(b.t, /^2026-12-17T/);
});
