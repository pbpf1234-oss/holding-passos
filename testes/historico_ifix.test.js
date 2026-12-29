'use strict';
// IFIX oficial da B3 (historico.js -> parseIfixCsv): CSV "Dia;Jan;...;Dez" com o fechamento de cada dia.
const test = require('node:test');
const assert = require('node:assert');
const { parseIfixCsv } = require('../historico.js');

const CSV = ['IFIX - 2026', 'Dia;Jan;Fev;Mar;Abr;Mai;Jun;Jul;Ago;Set;Out;Nov;Dez', '',
  '1;;;;3.876,65;;3.860,37;3.826,67;;3.741,80;3.755,86;;3.615,97',
  '2;3.771,85;;;;;;;;;3.771,85;3.700,10;',
  '29;3.843,02;;;;;;;;;;;',
  '30;3.860,99;;;;;;;;;;;',
  '31;;;3.870,57;;;;;;;;;',
  'M\xcdNIMO;3.778,89;3.832,93;3.856,45;3.876,65;3.816,65;3.777,23;3.797,33;3.647,48;3.723,58;3.632,26;3.440,08;3.425,42'].join('\r\n');

test('[IFIX-01] le o fechamento por dia e mes; ignora titulo, cabecalho, MINIMO/MAXIMO e celula vazia', () => {
  const s = parseIfixCsv(CSV, 2026);
  assert.equal(s['2026-10-02'], 3771.85); assert.equal(s['2026-11-02'], 3700.1); assert.equal(s['2026-12-01'], 3615.97);
  assert.equal(s['2026-01-02'], 3771.85); assert.equal(s['2026-03-31'], 3870.57);
  assert.equal(Object.keys(s).length, 12);
  assert.ok(!Object.keys(s).some(d => /MN|M.NIMO/i.test(d)));
});

test('[IFIX-02] dia que nao existe no mes (30 de fevereiro) e descartado', () => {
  const c = 'Dia;Jan;Fev;Mar;Abr;Mai;Jun;Jul;Ago;Set;Out;Nov;Dez\r\n30;3.000,00;3.100,00;3.200,00;;;;;;;;;';
  const s = parseIfixCsv(c, 2026);
  assert.deepStrictEqual(Object.keys(s).sort(), ['2026-01-30', '2026-03-30']);
});
