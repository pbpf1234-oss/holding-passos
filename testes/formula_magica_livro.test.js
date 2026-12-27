'use strict';
// Formula Magica do livro (Greenblatt, simplificada): casos feitos a mao.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const FM = require('../formula_magica_livro.js');
const raiz = path.join(__dirname, '..');
const saida = FM.gerar(raiz);
const bruto = (t) => JSON.parse(fs.readFileSync(path.join(raiz, 'fundamentos', t + '.json'), 'utf8')).ttm;

test('[FM-01] as 9 de fora: Bancos (inclui ITSA4), Seguros, Energia Eletrica e Saneamento = nao se aplica, com motivo', () => {
  const fora = ['BBAS3', 'ITSA4', 'BBDC3', 'PSSA3', 'BBSE3', 'CMIG4', 'EGIE3', 'ALUP4', 'SAPR4'];
  fora.forEach((t) => { assert.equal(saida.ativos[t].resultado, 'nao se aplica', t); assert.ok(saida.ativos[t].motivo.length > 10, t); });
  assert.equal(Object.values(saida.ativos).filter((x) => x.resultado === 'nao se aplica').length, 9);
  assert.equal(Object.keys(saida.ativos).length, 15);
});

test('[FM-02] ROA conferido a mao contra os numeros brutos do fundamentos (WEGE3 e PETR4)', () => {
  // WEGE3: 6.690.278.000 / 45.635.446.000 = 0,146608... -> 14,66%
  const w = bruto('WEGE3');
  assert.equal(w.lucroConsolidado.v, 6690278000); assert.equal(w.ativoTotal.v, 45635446000);
  assert.equal(saida.ativos.WEGE3.roa.v, 14.66);
  // PETR4: 140.692.000.000 / 1.326.467.000.000 = 0,106066... -> 10,61%
  const p = bruto('PETR4');
  assert.equal(p.lucroConsolidado.v, 140692000000); assert.equal(p.ativoTotal.v, 1326467000000);
  assert.equal(saida.ativos.PETR4.roa.v, 10.61);
  assert.equal(saida.ativos.WEGE3.resultado, 'nao passa');
  assert.ok(saida.ativos.WEGE3.roa.f.includes('CVM') || saida.ativos.WEGE3.roa.f.includes('itr_cia_aberta'));
  assert.equal(saida.ativos.WEGE3.roa.dtFim, '2026-09-30');
});

test('[FM-03] ordem: so as que passam, pelo menor P/L; 25% exato passa; abaixo de 25% nao', () => {
  const e = (t, luc, pl) => ({ ticker: t, setor: 'Indústria', lucro: { v: luc, f: 'x' }, ativoTotal: { v: 100, f: 'y' }, dtFim: '2026-09-30', pl: { v: pl, f: 'z', dataBase: '2026-12-26' } });
  const r = FM.avaliar([e('AAA3', 30, 12), e('BBB3', 25, 8), e('CCC3', 24.99, 6.5), e('DDD3', 40, 10)]);
  const g = (t) => r.find((x) => x.ticker === t);
  assert.equal(g('BBB3').resultado, 'passa'); assert.equal(g('BBB3').posicao, 1);   // 25% exato, P/L 8
  assert.equal(g('DDD3').posicao, 2);                                                // P/L 10
  assert.equal(g('AAA3').posicao, 3);                                                // P/L 12
  assert.equal(g('CCC3').resultado, 'nao passa'); assert.equal(g('CCC3').posicao, null);
});

test('[FM-04] P/L de 5 ou menos: marcado para desconfiar e fora da lista; 5,1 entra; sem P/L = sem dado', () => {
  const e = (t, pl) => ({ ticker: t, setor: 'Indústria', lucro: { v: 50, f: 'x' }, ativoTotal: { v: 100, f: 'y' }, dtFim: '2026-09-30', pl: { v: pl, f: 'z', dataBase: 'd' } });
  const r = FM.avaliar([e('A3', 5), e('B3', 4.2), e('C3', 5.1), e('D3', null)]);
  const g = (t) => r.find((x) => x.ticker === t);
  assert.equal(g('A3').desconfiar, true); assert.equal(g('A3').posicao, null); assert.match(g('A3').motivo, /desconfiar/);
  assert.equal(g('B3').desconfiar, true);
  assert.equal(g('C3').resultado, 'passa'); assert.equal(g('C3').posicao, 1);
  assert.equal(g('D3').resultado, 'sem dado');
});

test('[FM-05] sem lucro ou sem ativo total = sem dado (nunca estimado)', () => {
  const r = FM.avaliarUm({ ticker: 'X3', setor: 'Indústria', lucro: null, ativoTotal: { v: 100, f: 'y' }, pl: { v: 10 } });
  assert.equal(r.resultado, 'sem dado'); assert.equal(r.roa, null);
});

test('[FM-06] json gravado: UTF-8 sem BOM, com geradoEm, regras e escolha do lucro', () => {
  const buf = fs.readFileSync(path.join(raiz, 'formula_magica_livro.json'));
  assert.notEqual(buf[0], 0xEF);
  const j = JSON.parse(buf.toString('utf8'));
  assert.ok(j.geradoEm); assert.equal(j.regras.length, 4); assert.match(j.escolhaLucro, /CONSOLIDADO/);
});

test('[FM-07] trava de coerencia: LPA da CVM x LPA do Comite com mais de 50% de diferenca = sem dado (caso sintetico)', () => {
  const e = (lf, lc) => ({ ticker: 'T3', setor: 'Indústria', lucro: { v: 50, f: 'x' }, ativoTotal: { v: 100, f: 'y' }, dtFim: 'd', pl: { v: 10, f: 'z', dataBase: 'd' }, lpaFundamentos: lf, lpaComite: lc });
  const a = FM.avaliarUm(e(1, 1.5));    // 50% exato: nao dispara
  assert.equal(a.resultado, 'passa'); assert.equal(a.coerencia.diferencaPct, 50);
  const b = FM.avaliarUm(e(1, 1.51));   // 51%: dispara
  assert.equal(b.resultado, 'sem dado'); assert.equal(b.posicao, null); assert.match(b.motivo, /não fecha com o lucro por ação/);
  assert.equal(b.coerencia.diferencaPct, 51); assert.equal(b.coerencia.lpaComite, 1.51);
  const c = FM.avaliarUm(e(1, 0.4));    // 60% para baixo
  assert.equal(c.resultado, 'sem dado');
});

test('[FM-08] dados reais: VALE3 diverge (0,537 x 5,08) mas foi conferida no RI (27/12/2026) = nao passa com ROA real e motivo; PETR4 (~27%) continua nao passa; coerencia gravada nas 6 que nao ficam de fora', () => {
  const v = saida.ativos.VALE3;
  assert.equal(v.resultado, 'nao passa'); assert.equal(v.posicao, null); assert.equal(v.roa.v, 0.12);
  assert.equal(v.coerencia.lpaFundamentos, 0.53728); assert.equal(v.coerencia.lpaComite, 5.08);
  assert.ok(v.coerencia.diferencaPct > 50); assert.ok(v.coerencia.conferido); assert.match(v.motivo, /release oficial da Vale/);
  const x = require('../formula_magica_livro.js').avaliar([{ ticker: 'XXXX3', setor: 'Mineração', lucro: { v: 1 }, ativoTotal: { v: 100 }, pl: { v: 9 }, lpaFundamentos: 0.5, lpaComite: 5 }])[0];
  assert.equal(x.resultado, 'sem dado');  // sem conferencia no RI a trava continua valendo
  const p = saida.ativos.PETR4;
  assert.equal(p.resultado, 'nao passa'); assert.equal(p.coerencia.diferencaPct, 27.4);  // |7,91 - 10,894865| / 10,894865
  ['KLBN4', 'WEGE3', 'ABEV3', 'FLRY3'].forEach((t) => { assert.equal(saida.ativos[t].resultado, 'nao passa', t); assert.ok(saida.ativos[t].coerencia.diferencaPct <= 50, t); });
  ['KLBN4', 'WEGE3', 'ABEV3', 'VALE3', 'FLRY3', 'PETR4'].forEach((t) => assert.ok(saida.ativos[t].coerencia, t));
  assert.equal(saida.ativos.BBAS3.coerencia, undefined);
});
