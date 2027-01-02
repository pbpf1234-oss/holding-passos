'use strict';
// Aviso do app com o valor a receber (pedido do dono, 01/01/2027): quantidade lancada na data-com; so no aviso cifrado do app.
const test = require('node:test'), assert = require('node:assert/strict');
const P = require('../proventos.js');

test('[RC-01] data-com futura: quantidade de hoje, "se mantiver"', () => {
  const t = P.textoReceber({ ticker: 'KNRI11', tipo: 'RENDIMENTO', valor: 1.17, dataCom: '2027-01-30' }, { ticker: 'KNRI11', qtd: 3, classe: 'fiis' }, [], '2027-01-02');
  assert.match(t, /R\$ 3,51/); assert.match(t, /se mantiver/);
});
test('[RC-02] data-com passada: tira compras depois da data-com', () => {
  const t = P.textoReceber({ ticker: 'KNRI11', tipo: 'RENDIMENTO', valor: 1.17, dataCom: '2026-12-30' }, { ticker: 'KNRI11', qtd: 5, classe: 'fiis' }, [{ papel: 'KNRI11', data: '2027-01-01', qtd: 4 }], '2027-01-02');
  assert.match(t, /R\$ 1,17/); assert.match(t, /1 cota /);
});
test('[RC-03] JCP: liquido de IR 17,5% e bruto informado', () => {
  const t = P.textoReceber({ ticker: 'BBDC3', tipo: 'JCP', valor: 0.332685438, dataCom: '2026-12-28' }, { ticker: 'BBDC3', qtd: 5, classe: 'acoes' }, [], '2027-01-02');
  assert.match(t, /R\$ 1,37 \(liquido de IR; bruto R\$ 1,66\)/);
});
test('[RC-04] sem cotas na data-com: nada a receber; sem posicao: sem texto', () => {
  assert.match(P.textoReceber({ ticker: 'X11', tipo: 'RENDIMENTO', valor: 1, dataCom: '2026-12-30' }, { ticker: 'X11', qtd: 2, classe: 'fiis' }, [{ papel: 'X11', data: '2026-12-31', qtd: 2 }], '2027-01-02'), /nada a receber/);
  assert.equal(P.textoReceber({ ticker: 'X11', valor: 1 }, { ticker: 'X11', qtd: 0 }, [], '2027-01-02'), null);
});
