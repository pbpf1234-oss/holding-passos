'use strict';
// Testes do motor de aporte v2 (Prumo, 02/01/2027): regras do item 3 do 40_plano_publicacao lendo val.v2; sem val.v2 = comportamento do motor_aporte_v1.js. Casos feitos a mao.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const nv = require('../motor_aporte.js'), v1 = require('../motor_aporte_v1.js');
const CLASSES = [
  { id: 'acoes', nome: 'Acoes BR', meta: 35, min: 30, max: 40 }, { id: 'tesouro', nome: 'Renda Fixa', meta: 15, min: 10, max: 20 },
  { id: 'etfs', nome: 'Internacional', meta: 25, min: 20, max: 30 }, { id: 'fiis', nome: 'FIIs', meta: 22, min: 17, max: 27 },
  { id: 'cripto', nome: 'Bitcoin', meta: 3, min: 2, max: 4 }, { id: 'caixa', nome: 'Caixa', meta: 0, min: 0, max: 10 }];
const mk = (id, classe, setor, preco, qtd, extra) => Object.assign({ id, ticker: id, nome: id, classe, setor, moeda: 'BRL', qtd, preco, nota: 8, status: 'Saudavel', teto: preco * 0.9, val: { notaFinal: 8 } }, extra || {});
const v2a = (teto, justo, conf, rev) => ({ teto, justo, confianca: conf, emRevisao: !!rev });
function cart(v2) {   // 6 acoes de setores diferentes (para nao bater no teto setorial) + FIIs + Tesouro + BTC + ETFs fixos
  const A = (t, s, extra) => mk(t, 'acoes', s, 10, 100, extra);
  return [A('AAA3', 'Bancos'), A('BBB3', 'Energia'), A('CCC3', 'Varejo'), A('DDD3', 'Saude'), A('EEE3', 'Mineracao'), A('FFF3', 'Papel e Celulose'),
    mk('FII1', 'fiis', 'Logistica', 100, 7, { tipoF: 'Tijolo', teto: 0, val: { notaFinal: 8, pvp: 0.95, consenso: { tetoExposicaoPct: 10 } } }),
    mk('FII2', 'fiis', 'Lajes', 100, 7, { tipoF: 'Tijolo', teto: 0, val: { notaFinal: 8, pvp: 0.95, consenso: { tetoExposicaoPct: 10 } } }),
    mk('PAP1', 'fiis', 'Papel', 100, 0, { tipoF: 'Papel', teto: 0, val: { notaFinal: 8, pvp: 0.95 } }),
    mk('LVBI11', 'fiis', 'Logistica', 100, 0, { tipoF: 'Tijolo', teto: 0, val: { notaFinal: 8, pvp: 0.9 } }),
    mk('Tesouro X', 'tesouro', 'RF', 100, 10, { val: {} }), mk('BTC', 'cripto', 'Cripto', 1000, 0.2, { val: {} }),
    mk('GPUS11', 'etfs', 'Intl', 10, 100, { val: { pesoFixo: 20, notaFinal: 5 } }), mk('GOLD11', 'etfs', 'Intl', 10, 60, { val: { pesoFixo: 12, notaFinal: 3 } }), mk('MUND11', 'etfs', 'Intl', 10, 120, { val: { pesoFixo: 68, notaFinal: 17, semTetoAtivo: true } })]
    .map(a => { if (v2 && v2[a.ticker]) a.val = Object.assign({}, a.val, { v2: v2[a.ticker] }); return a; });
}
const plano = (ativos, M, aporte, extra) => M.planoAporte(Object.assign({ ativos: JSON.parse(JSON.stringify(ativos)), classes: CLASSES, fx: 5, settings: {}, aporte }, extra || {}));
const val = (p, t) => (p.compras.find(c => c.a.ticker === t) || { valor: 0 }).valor;
const sig = p => JSON.stringify([p.compras.map(c => [c.a.ticker, c.un, +c.valor.toFixed(2)]), +p.sobra.toFixed(2)]);

test('sem val.v2 em nenhum ativo o plano e identico ao do motor v1 (sintetica e carteira real)', () => {
  for (const A of [900, 5000, 50000]) assert.equal(sig(plano(cart(), nv, A)), sig(plano(cart(), v1, A)), 'aporte ' + A);
  const D = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'carteira_dados.json'), 'utf8')), OP = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'oportunidade.json'), 'utf8'));
  for (const a of D.ativos) if (a.val) delete a.val.v2;
  for (const A of [900, 5000]) for (const estrito of [false, true]) {
    const r = M => M.planoAporte({ ativos: JSON.parse(JSON.stringify(D.ativos)), classes: D.classes, fx: D.fx, settings: D.settings, aporte: A, oportunidade: OP, estrito });
    assert.equal(sig(r(nv)), sig(r(v1)), 'real ' + A + (estrito ? ' estrito' : ''));
  }
});

test('val.v2 invalido (teto/justo nulos ou NaN, como no primeiro val.v2 do 03) cai no comportamento anterior', () => {
  const bad = {}; for (const t of ['AAA3', 'BBB3', 'CCC3', 'DDD3', 'EEE3', 'FFF3']) bad[t] = { teto: null, justo: null, confianca: 50, emRevisao: false };
  for (const A of [900, 5000]) assert.equal(sig(plano(cart(bad), nv, A)), sig(plano(cart(), v1, A)));
});

test('caso MISTO: 1 acao com val.v2 NaN + demais validas: v2 segue ligado, invalida = g piso x cf 0,5 e NUNCA pesa mais que valida no piso (mediana alta tambem)', () => {
  // validas: AAA3 g=1; BBB3 acima do justo (teto 2 / justo 3 a preco 10) = piso 0,10 com conf 0 (cf 0,5 = menor mult valido 0,05); CCC3..EEE3 abaixo do teto (g=1) => mediana dos g validos = 1 (pior caso da versao anterior). FFF3 invalida.
  const v = { AAA3: v2a(11, 20, 100), BBB3: v2a(2, 3, 0), CCC3: v2a(11, 20, 100), DDD3: v2a(11, 20, 100), EEE3: v2a(11, 20, 100), FFF3: { teto: NaN, justo: null, confianca: NaN, emRevisao: false } };
  const p = plano(cart(v), nv, 20000), au = t => p.auditoria.v2.find(z => z.ticker === t);
  assert.ok(p.auditoria.v2, 'v2 continua ligado (nao e o fallback global)');
  assert.equal(au('BBB3').g, 0.1); assert.equal(au('BBB3').cf, 0.5); assert.ok(Math.abs(au('BBB3').mult - 0.05) < 1e-3);
  assert.equal(au('FFF3').g, 0.1, 'g do invalido = piso, nao a mediana (1)'); assert.equal(au('FFF3').cf, 0.5, 'confianca minima'); assert.ok(Math.abs(au('FFF3').mult - 0.05) < 1e-3);
  assert.ok(au('FFF3').mult <= au('BBB3').mult + 1e-9, 'invalido nunca pesa mais que valido no piso');
  assert.ok(val(p, 'FFF3') <= val(p, 'BBB3') + 10, 'compra do invalido <= compra do valido no piso (ate 1 cota de R$ 10)');
  assert.ok(val(p, 'FFF3') < val(p, 'AAA3'), 'e menos que o valido abaixo do teto');
});

test('curva g (feita a mao, teto 10 / justo 40): 1 ate o teto, 0,5 em x=0,5, 0,25 no justo, piso 0,10 acima e nunca > 1', () => {
  const g = p => { const at = cart({ AAA3: v2a(10, 40, 100) }); const a = at.find(x => x.ticker === 'AAA3'); a.preco = p; a.precoVivo = 0; return plano(at, nv, 5000).auditoria.v2.find(z => z.ticker === 'AAA3').g; };
  assert.equal(g(5), 1); assert.equal(g(10), 1);
  assert.ok(Math.abs(g(20) - 0.5) < 1e-3, 'x=0,5: ln(20/10)/ln(40/10)=0,5 -> exp(-ln4*0,5)=0,5');
  assert.ok(Math.abs(g(40) - 0.25) < 1e-3, 'no justo 0,25');
  assert.equal(g(160), 0.1, 'x=2 -> 0,0625, piso 0,10');
  assert.equal(g(1000), 0.1);
  let prev = 2; for (let p = 4; p <= 400; p *= 1.05) { const x = g(p); assert.ok(x <= prev + 1e-12, 'monotonica em ' + p); assert.ok(x <= 1); prev = x; }
});

test('acao abaixo do teto recebe mais que igual qualidade acima do justo; nenhuma trava zera a cara (piso 0,10)', () => {
  const ativos = cart({ AAA3: v2a(11, 20, 100), BBB3: v2a(11, 20, 100), CCC3: v2a(11, 20, 100), DDD3: v2a(11, 20, 100), EEE3: v2a(11, 20, 100), FFF3: v2a(5, 8, 100) });
  const p = plano(ativos, nv, 5000);
  assert.ok(val(p, 'AAA3') > val(p, 'FFF3'), 'abaixo do teto > acima do justo');
  const g = p.auditoria.v2.find(z => z.ticker === 'FFF3').g; assert.ok(g >= 0.1 && g < 0.5);
});

test('acao EM REVISAO: teto 0, g neutro = mediana (nunca 1,0) e peso x0,5', () => {
  // preco 10: g = 1 (teto 11), 0,825 (teto 8/justo 40: x=0,139), 0,63 (teto 5/justo 40: x=0,333), 0,10 e 0,10 (acima do justo 8) => mediana 0,63
  const base = { AAA3: v2a(11, 20, 100), BBB3: v2a(8, 40, 100), CCC3: v2a(5, 40, 100), DDD3: v2a(5, 8, 100), EEE3: v2a(5, 8, 100), FFF3: v2a(11, 20, 100) };
  const a = plano(cart(Object.assign({}, base, { FFF3: v2a(11, 20, 100, false) })), nv, 20000), b = plano(cart(Object.assign({}, base, { FFF3: v2a(null, null, 100, true) })), nv, 20000);
  const au = b.auditoria.v2.find(z => z.ticker === 'FFF3');
  assert.equal(au.neutro, true); assert.ok(Math.abs(au.g - 0.63) < 0.01, 'neutro = mediana 0,63 dos g validos, nao 1,0'); assert.ok(Math.abs(au.mult - au.g * au.cf * 0.5) < 2e-3, 'mult = g x cf x 0,5');
  assert.ok(val(b, 'FFF3') < val(a, 'FFF3'), 'em revisao compra menos');
  assert.equal(b.rank.acoes.find(r => r.a.ticker === 'FFF3').a.teto, 0, 'teto 0 (nao abaixo do teto no modo estrito)');
  const e = plano(cart(Object.assign({}, base, { FFF3: v2a(null, null, 100, true) })), nv, 20000, { estrito: true }); assert.equal(val(e, 'FFF3'), 0, 'estrito: em revisao nao entra');
});

test('LVBI11 (fundido no HGLG11, sem posicao) fica fora do plano e da auditoria v2', () => {
  const ativos = cart({ FII1: { fator: 1, spreadPP: 2 }, FII2: { fator: 0.8, spreadPP: 1.5 }, PAP1: { fator: 1, neutro: true }, AAA3: v2a(11, 20, 100) });
  const p = plano(ativos, nv, 5000);
  assert.equal(val(p, 'LVBI11'), 0); assert.ok(!p.auditoria.v2.some(z => z.ticker === 'LVBI11'));
});

test('FII: fator do card 04 pesa (0,30 compra menos que 1,00) e spread < 1 p.p. nao e abaixo do teto no estrito', () => {
  const ativos = cart({ FII1: { fator: 1, spreadPP: 2.5 }, FII2: { fator: 0.3, spreadPP: 0.2 }, PAP1: { fator: 1, neutro: true }, AAA3: v2a(11, 20, 100) });
  const p = plano(ativos, nv, 5000); assert.ok(val(p, 'FII1') >= val(p, 'FII2'));
  const e = plano(ativos, nv, 5000, { estrito: true }); assert.equal(val(e, 'FII2'), 0, 'spread 0,2 p.p. < 1 p.p.: fora no estrito');
});

test('dinheiro fecha: compras + sobra = aporte (normal e estrito) e nenhum ativo passa do teto de 10% pos-aporte', () => {
  const ativos = cart({ AAA3: v2a(11, 20, 90), BBB3: v2a(5, 8, 60), CCC3: v2a(11, 20, 100), DDD3: v2a(null, null, 40, true), FII1: { fator: 1, spreadPP: 2 }, FII2: { fator: 0.5, spreadPP: 1 } });
  for (const A of [900, 5000, 50000]) for (const estrito of [false, true]) {
    const p = plano(ativos, nv, A, { estrito }), gasto = p.compras.reduce((s, c) => s + c.valor, 0);
    assert.ok(Math.abs(gasto + p.sobra - A) < 0.01, 'fecha ' + A + (estrito ? ' estrito' : ''));
    for (const c of p.compras) if (!(c.a.val && c.a.val.semTetoAtivo)) { const pos = (c.a.qtd || 0) * c.a.preco + c.valor; assert.ok(pos <= 0.1 * p.Tn + 0.01, c.a.ticker + ' <= 10%'); }
  }
});
