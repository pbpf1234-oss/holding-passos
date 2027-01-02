'use strict';
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const F = require('../fiis_v2.js');
const R = p => path.join(__dirname, '..', p);
const J = p => JSON.parse(fs.readFileSync(R(p), 'utf8'));
const carteira = J('carteira_dados.json'), IX = F.carregarIndexadores(R('.'));
const fiis = carteira.ativos.filter(a => a.classe === 'fiis');
const r = F.calcular(fiis, IX);
const A = require('../fiis_v2_aplicar.js').aplicar(carteira, {});
const tij = Object.entries(r).filter(([, v]) => v.bloco === 'Tijolo'), pap = Object.entries(r).filter(([, v]) => v.bloco === 'Papel');

test('LVBI11 (fundido no HGLG11 em 14/12/2026) fica fora; 12 tijolos e 7 papeis', () => {
  assert.strictEqual(r.LVBI11, undefined);
  assert.strictEqual(tij.length, 12); assert.strictEqual(pap.length, 7);
});

test('NTN-B real liquida = 5,55% (7,2% real, IPCA 4,0%, IR 15% sobre o nominal)', () => {
  const B = F.benchmark(F.MACRO, F.PARAMETROS);
  assert.ok(Math.abs(B.nomBruta - 0.11488) < 1e-5); assert.ok(Math.abs(B.nomLiq - 0.097648) < 1e-5); assert.ok(Math.abs(B.realLiq - 0.0555) < 1e-4);
});

test('fator de tijolo: entre 0,30 e 1,00, nunca acima de 1,00 e nunca zero (sem bonus)', () => {
  for (const [t, v] of tij) { assert.ok(v.fator >= 0.30 && v.fator <= 1.00, t); assert.ok(v.fatorDaRegua <= 1.00, t); }
  const P = F.PARAMETROS;   // um fundo barato demais continua em 1,00
  const barato = { ...fiis.find(a => a.ticker === 'KNRI11'), preco: 50 };
  assert.strictEqual(F.calcular([barato], IX).KNRI11.fator, 1);
  const caro = { ...barato, preco: 500 };
  assert.strictEqual(F.calcular([caro], IX).KNRI11.fator, P.fatorMinimo);
});

test('neutros (recorrente estimado): HGLG11, HGRU11, XPML11, RBVA11 ficam 1,00 "indicativo" com confianca Baixa, e o spread segue calculado', () => {
  for (const t of ['HGLG11', 'HGRU11', 'XPML11', 'RBVA11']) {
    assert.strictEqual(r[t].fator, 1, t); assert.strictEqual(r[t].indicativo, true, t); assert.strictEqual(r[t].confianca, 'Baixa', t);
    assert.ok(r[t].spreadLiquidoPp != null && r[t].retornoRealImplicito != null, t);
  }
  assert.ok(r.HGRU11.fatorDaRegua < 1);   // pela regua cortaria (0,44 no 31), mas e estimado: neutro
  assert.ok(r.KNRI11.fator <= 0.31 && !r.KNRI11.neutro);   // KNRI11 corta (31: 0,30)
  assert.ok(Math.abs(r.HGBS11.fator - 0.55) < 0.02);       // 31: 0,55
});

test('valores do 31_fiis_v2.md (tijolo): spread liquido e fator conferem', () => {
  const esp = { RBVA11: [3.3, 1.00], HSLG11: [3.1, 1.00], PMLL11: [2.6, 1.00], JSRE11: [2.4, 1.00], BTLG11: [1.8, 0.95], ALZR11: [1.8, 0.95], HGRE11: [1.8, 0.95], XPML11: [1.4, 1.00], HGLG11: [1.3, 1.00], HGBS11: [0.1, 0.55], HGRU11: [-0.4, 1.00], KNRI11: [-1.3, 0.30] };
  for (const [t, [sp, f]] of Object.entries(esp)) { assert.ok(Math.abs(r[t].spreadLiquidoPp - sp) <= 0.1, t + ' spread ' + r[t].spreadLiquidoPp); assert.ok(Math.abs(r[t].fator - f) <= 0.02, t + ' fator ' + r[t].fator); }
});

test('preco de conforto: no preco de conforto o retorno real liquido = NTN-B liquida + 2,0 pp e o fator e 1,00', () => {
  for (const t of ['KNRI11', 'BTLG11', 'HGBS11']) {
    const a = { ...fiis.find(x => x.ticker === t) }, v = r[t];
    a.preco = v.precoConforto; const w = F.calcular([a], IX)[t];
    assert.ok(Math.abs(w.spreadLiquidoPp - 2.0) < 0.06, t + ' ' + w.spreadLiquidoPp);
    assert.strictEqual(w.fatorDaRegua, 1, t);
  }
  for (const [t, v] of tij) assert.ok(v.precoConfortoPess <= v.precoConforto && v.precoConforto <= v.precoConfortoOtim, t + ' faixa em ordem');
});

test('Gordon e so valor de referencia, com Ke isento; nao e teto e nao entra no fator', () => {
  for (const [t, v] of tij) { assert.ok(v.valorReferenciaGordon > 0, t); assert.ok(v.keIsentoReferencia < 0.13, t + ' Ke isento fica abaixo do limite rigido de 13%: so referencia'); }
  assert.ok(Math.abs(r.HGLG11.valorReferenciaGordon - 137.21) < 0.3);
});

test('HGLG11: nota de pro forma enquanto o VP for o do informe de 30/11; some se o VP mudar (informe pos-fusao)', () => {
  assert.strictEqual(r.HGLG11.pvpProForma, true); assert.match(r.HGLG11.notaProForma, /NAO CONFIRMADO/); assert.match(r.HGLG11.notaProForma, /166,91/);
  const novo = { ...fiis.find(a => a.ticker === 'HGLG11'), vp: 160.0 };
  const w = F.calcular([novo], IX).HGLG11; assert.strictEqual(w.pvpProForma, false); assert.strictEqual(w.notaProForma, null);
  assert.strictEqual(r.KNRI11.notaProForma, null);
});

test('g: so HGLG11, HGRE11 e RBVA11 tem fatia confirmada; os outros usam 1,5%', () => {
  for (const [t, v] of tij) assert.strictEqual(v.fatiaConfirmada, ['HGLG11', 'HGRE11', 'RBVA11'].includes(t), t);
  assert.strictEqual(r.KNRI11.gAdotado, 0.015);
  assert.ok(Math.abs(r.HGLG11.gAdotado - (0.04 * 0.88 - 0.01)) < 1e-4);
});

test('Papel: trava P/VP > 1,00 intacta (KNCR11 travado), com ou sem fator', () => {
  assert.strictEqual(r.KNCR11.travado, true); assert.match(r.KNCR11.trava, /nao recebe aporte/);
  assert.strictEqual(A.KNCR11.travaPvp, true); assert.strictEqual(A.HGCR11.travaPvp, false); assert.match(A.KNCR11.resumo, /TRAVADO/);
  for (const [t, v] of pap) { const a = fiis.find(x => x.ticker === t); assert.strictEqual(v.travado, a.preco / a.vp > 1, t); }
  const destrava = { ...fiis.find(a => a.ticker === 'KNCR11'), preco: 100 };
  assert.strictEqual(F.calcular([destrava], IX).KNCR11.travado, false);
  const trava = { ...fiis.find(a => a.ticker === 'HGCR11'), preco: 100 };   // P/VP 1,01
  assert.strictEqual(F.calcular([trava], IX).HGCR11.travado, true);
});

test('Papel: fator 0,30-1,00; CDII11, JURO11 e IFRI11 neutros (sem composicao oficial)', () => {
  for (const [, v] of pap) assert.ok(v.fator >= 0.30 && v.fator <= 1.00);
  for (const t of ['CDII11', 'JURO11', 'IFRI11']) { assert.strictEqual(r[t].fator, 1, t); assert.strictEqual(r[t].indicativo, true, t); assert.strictEqual(r[t].confianca, 'Baixa', t); }
  for (const t of ['HGCR11', 'KNSC11', 'AFHI11']) assert.strictEqual(r[t].confianca, 'Média', t);
});

test('valores do 31 (papel): HGCR11 1,00; KNSC11 ~0,81; AFHI11 0,30', () => {
  assert.strictEqual(r.HGCR11.fator, 1);
  assert.ok(Math.abs(r.KNSC11.fator - 0.81) <= 0.03, 'KNSC11 ' + r.KNSC11.fator);
  assert.strictEqual(r.AFHI11.fator, 0.30);
});

test('aplicar grava so val.v2 (copia em memoria) e nao muda os campos antigos', () => {
  const c = JSON.parse(JSON.stringify(carteira)), antes = JSON.stringify(c.ativos.map(a => ({ ...a, val: a.val && { ...a.val, v2: undefined } })));
  F.aplicar(c, IX);
  const depois = JSON.stringify(c.ativos.map(a => ({ ...a, val: a.val && { ...a.val, v2: undefined } })));
  assert.strictEqual(depois, antes);
  assert.ok(c.ativos.find(a => a.ticker === 'KNRI11').val.v2.precoConforto > 0);
  const bb = c.ativos.find(a => a.ticker === 'BBAS3'), bb0 = carteira.ativos.find(a => a.ticker === 'BBAS3');   // acao: val.v2 do card 03 nao e tocado
  assert.deepStrictEqual(bb.val.v2, bb0.val && bb0.val.v2);
});

test('parametros sao usados: mudar a NTN-B muda o preco de conforto; dado ausente nao quebra', () => {
  const a = fiis.find(x => x.ticker === 'KNRI11');
  const base = F.calcular([a], IX).KNRI11.precoConforto, alta = F.calcular([a], IX, { macro: { ntnbReal: 0.08 } }).KNRI11.precoConforto;
  assert.ok(alta < base);
  const semVp = F.calcular([{ ...a, vp: 0 }], IX).KNRI11; assert.strictEqual(semVp.fator, 1); assert.ok(semVp.sem);
});

test('fiis_v2_aplicar: formato do 03 (sem tipo/versao proprios), 2 casas no spread, neutro+motivo, resumo em uma frase', () => {
  assert.strictEqual(Object.keys(A).length, 19);
  for (const [t, v] of Object.entries(A)) {
    assert.strictEqual(v.tipo, undefined, t); assert.strictEqual(v.versao, undefined, t);   // o 03 poe versao e tipo 'fii'
    assert.ok(v.fator >= 0.3 && v.fator <= 1 && typeof v.resumo === 'string' && v.resumo.length > 20 && !v.resumo.includes('\n'), t);
    assert.ok(v.confianca, t);
  }
  for (const t of ['HGLG11', 'HGRU11', 'XPML11', 'RBVA11']) { assert.strictEqual(A[t].neutro, true); assert.match(A[t].motivo, /estimado/); }
  assert.strictEqual(A.KNRI11.neutro, false); assert.strictEqual(A.KNRI11.motivo, null);
  assert.strictEqual(A.KNRI11.spreadLiquidoPp, Math.round(A.KNRI11.spreadLiquidoPp * 100) / 100);
  assert.match(A.HGLG11.resumo, /pro forma/);
});
