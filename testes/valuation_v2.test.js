'use strict';
// Testes matematicos independentes do valuation v2 (card 03, 02/01/2027). Nada aqui grava no repositorio.
const test = require('node:test');
const assert = require('node:assert');
const M = require('../valuation_v2_motor.js');
const V2 = require('../valuation_v2.js');
const C = require('../carteira_dados.json');
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ` esperado ${b}, veio ${a}`);

test('[V2-01] crescimento constante: valor = B0 x (ROE(1+g) - g) / (Ke - g) (forma fechada de Gordon sobre o livro)', () => {
  const o = { vpa: 10, roeY: 0.20, roeT: 0.20, ke: 0.15, gi: 0.04, g: 0.04 };
  near(M.livro(o).valor, 10 * (0.20 * 1.04 - 0.04) / (0.15 - 0.04), 1e-9);
  // e independe do horizonte explicito (o terminal continua a mesma serie)
  near(M.livro({ ...o, parametros: { horizonte: 15 } }).valor, M.livro(o).valor, 1e-9);
});

test('[V2-02] identidade contabil: fluxo disponivel descontado = PL + lucro residual descontado (as duas rotas dao o mesmo valor)', () => {
  for (const a of V2.out) near(a.memoria.justo, a.memoria.riValor, 1e-7, a.t);
  const sint = { vpa: 7, roeY: 0.3, roeT: 0.14, ke: 0.16, gi: 0.07, g: 0.035 };
  const r = M.livro(sint); near(r.valor, r.riValor, 1e-9);
});

test('[V2-03] memoria de calculo: soma dos VPs dos anos + VP do valor terminal = preco justo; fator = 1/(1+Ke)^t', () => {
  for (const a of V2.out) {
    const soma = a.memoria.linhas.reduce((s, l) => s + l.vp, 0);
    near(soma, a.memoria.pvFluxos, 1e-9, a.t); near(soma + a.memoria.pvVt, a.memoria.justo, 1e-9, a.t);
    a.memoria.linhas.forEach(l => near(l.fatorDesconto, 1 / Math.pow(1 + a.ke_v2, l.ano), 1e-12, a.t));
    assert.equal(a.memoria.linhas.length, 10);
    near(a.memoria.vt / Math.pow(1 + a.ke_v2, 10), a.memoria.pvVt, 1e-9, a.t);
  }
});

test('[V2-04] reinvestimento e lucro fecham: FCFE = lucro - (PL final - PL inicial); PL anda por g; lucro = ROE x PL final', () => {
  const r = M.livro({ vpa: 20, roeY: 0.12, roeT: 0.12, ke: 0.16, gi: 0.05, g: 0.03 });
  for (const l of r.linhas) { near(l.plFim, l.plInicio * (1 + l.g), 1e-12); near(l.lucro, l.roe * l.plFim, 1e-12); near(l.fcfe, l.lucro - (l.plFim - l.plInicio), 1e-12); }
});

test('[V2-05] folha macro: NTN-B e REAL; Rf nominal = (1 + real) x (1 + IPCA) - 1 (igual ao card 04); Ke dentro da faixa 13,5% a 18%', () => {
  near(V2.MACRO.rfNominal, 1.072 * 1.04 - 1, 1e-12); near(V2.MACRO.rfNominal, 0.11488, 1e-9);
  for (const a of V2.out) assert.ok(a.ke_v2 >= 0.135 && a.ke_v2 <= 0.18, a.t);
});

test('[V2-06] faixa SEMPRE em ordem: pessimista <= base <= otimista (achado PETR4 fora de ordem corrigido)', () => {
  for (const a of V2.out) { assert.ok(a.vPess <= a.vBase + 1e-9, a.t + ' pess>base'); assert.ok(a.vBase <= a.vOtim + 1e-9, a.t + ' base>otim'); }
});

test('[V2-07] PETR4: o lucro de hoje (sem normalizar) e informacao a parte, acima do base; o pessimista de ciclo fica abaixo', () => {
  const p = V2.out.find(o => o.t === 'PETR4');
  assert.ok(p.semNormalizar > p.vBase, 'lucro atual acima do ciclo'); assert.ok(p.vPess < p.vBase);
});

test('[V2-08] BBDC3: o pessimista agora aplica o corte de lucro (antes ficava a 3% do base e o teto caia abaixo dele)', () => {
  const b = V2.out.find(o => o.t === 'BBDC3');
  assert.ok((b.vBase - b.vPess) / b.vBase > 0.15, 'pessimista de banco precisa cortar ~15% ou mais');
  assert.ok(b.tetoV2 >= b.vPess * 0.95, 'teto nao pode ficar muito abaixo do pessimista');
});

test('[V2-09] nenhuma taxa escondida: mudar um PARAMETRO muda o resultado', () => {
  const o = { vpa: 10, roeY: 0.2, roeT: 0.15, ke: 0.15, gi: 0.06, g: 0.03 };
  assert.notEqual(M.livro(o).valor, M.livro({ ...o, parametros: { anoFimPlato: 3 } }).valor);
  assert.equal(M.livro({ ...o, parametros: { horizonte: 12 } }).linhas.length, 12);
});

test('[V2-10] projecao individual do Comite: g/ROE/reinvestimento/fluxo por ano mandam; sem entrada, fica o automatico', () => {
  const o = { vpa: 10, roeY: 0.2, roeT: 0.2, ke: 0.15, gi: 0.04, g: 0.04 };
  const auto = M.livro(o);
  const manual = M.livro({ ...o, override: { anos: [{ g: 0.10, roe: 0.25 }, { fcfe: 1.5 }, { reinvestimento: 0.2 }] } });
  near(manual.linhas[0].g, 0.10, 1e-12); near(manual.linhas[0].roe, 0.25, 1e-12); assert.equal(manual.linhas[0].manual, true);
  near(manual.linhas[1].fcfe, 1.5, 1e-12); near(manual.linhas[2].reinvestimento, 0.2, 1e-12);
  near(manual.linhas[3].g, auto.linhas[3].g, 1e-12); assert.equal(manual.linhas[3].manual, false);
  assert.notEqual(manual.valor, auto.valor);
  // sem projecao no arquivo, o ativo usa o automatico
  const a = V2.calcular(require('../premissas.json').acoes.find(x => x.ticker === 'BBAS3'), C.ativos.find(x => x.ticker === 'BBAS3'), { proj: {} });
  assert.equal(a.projecaoIndividual, false);
});

test('[V2-11] g sustentavel = ROE x (1 - payout) so como referencia (nao altera o valor)', () => {
  near(M.gSustentavel(0.10, 0.25), 0.075, 1e-12); assert.equal(M.gSustentavel(0.10, null), null);
});

test('[V2-12] auditoria da perpetuidade pega os casos errados', () => {
  const ruim = M.livro({ vpa: 10, roeY: 0.05, roeT: 0.05, ke: 0.15, gi: 0.04, g: 0.04, ipcaLongo: 0.04 });
  assert.ok(ruim.auditoria.some(x => /ROE terminal abaixo do Ke/.test(x)));
  const alto = M.livro({ vpa: 10, roeY: 0.2, roeT: 0.2, ke: 0.15, gi: 0.04, g: 0.04, ipcaLongo: 0.03 });
  assert.ok(alto.auditoria.some(x => /acima da inflacao longa/.test(x)));
  const quase = M.auditar({ ke: 0.10, g: 0.09, roeT: 0.2 }, M.PARAMETROS, 10, 5);
  assert.ok(quase.some(x => /explode/.test(x)));
});

test('[V2-13] reproduz o metodo ATUAL: DCF atual das 15 acoes = "justo" publicado em carteira_dados.json', () => {
  for (const a of V2.out) { const c = C.ativos.find(x => x.ticker === a.t); near(a.dcfAtual, c.justo, 0.006, a.t); }
});

test('[V2-14] achado do 02 confirmado nos dados: em BBAS3 o campo "lair" do fundamentos e o lucro liquido (conta 3.07), nao o lucro antes do imposto (3.05)', () => {
  const f = require('../fundamentos/BBAS3.json');
  assert.ok(/conta 3\.07/.test(f.anos.at(-1).lair.f));
  near(f.ttm.lair.v, f.ttm.lucroConsolidado.v, 1, 'lair == lucro liquido consolidado no 12m');
  // valores da CVM (ITR 2026, DRE consolidada, conta 3.05 em R$ mil): 1T 1.022.827 | 2T 1.702.300 | 3T -2.148.665 | 9M 576.462
  assert.equal(1022827 + 1702300 + -2148665, 576462);
});

test('[V2-15] BBAS3: o teto sustentavel fica na faixa do 02 (R$ 13 a 15) quando se usa o mesmo Ke de 15%', () => {
  const ov = require('../projecoes_v2.json').BBAS3.anos;
  const v = M.livro({ vpa: 32.61, roeY: ov[0].roe, roeT: ov[9].roe, ke: 0.15, gi: 0.03, g: 0.03, override: { anos: ov } }).valor;
  assert.ok(v * 0.75 > 12.5 && v * 0.75 < 15.2, 'teto com Ke 15% = ' + (v * 0.75));
  // forma fechada do 02 (lucro residual de estagio unico): 32,61 x (0,095 - 0,03) / (0,15 - 0,03) = 17,66
  near(32.61 * (0.095 - 0.03) / (0.15 - 0.03), 17.66, 0.01);
});

test('[V2-16] terminal do lucro residual: soma direta de 5.000 anos de lucro residual bate com o valor terminal (convencao: lucro = ROE x PL do FIM do ano, igual ao FCFE)', () => {
  for (const o of [{ vpa: 10, roeY: 0.2, roeT: 0.2, ke: 0.15, gi: 0.04, g: 0.04 }, { vpa: 32.61, roeY: 0.059, roeT: 0.104, ke: 0.1579, gi: 0.03, g: 0.03 }]) {
    const r = M.livro(o); let B = r.linhas[9].plFim, pv = 0;
    for (let t = 11; t <= 5000; t++) { const ni = o.roeT * B * (1 + o.g), ri = ni - o.ke * B; pv += ri / Math.pow(1 + o.ke, t - 10); B *= 1 + o.g; }
    // RI do ano N+1 = B_N x (ROE x (1+g) - Ke): o (1+g) ja esta no lucro; Ke incide sobre o PL do INICIO do ano
    const fechada = r.linhas[9].plFim * (o.roeT * (1 + o.g) - o.ke) / (o.ke - o.g);
    near(pv, fechada, 1e-6);
  }
});

test('[V2-17] tetos dos que usam lucro residual (bancos, seguradoras, holding) = mesmo valor pelo caminho do fluxo (nenhum fica subavaliado no terminal)', () => {
  for (const t of ['BBAS3', 'BBDC3', 'ITSA4', 'BBSE3', 'PSSA3']) { const a = V2.out.find(x => x.t === t); near(a.memoria.justo, a.memoria.riValor, 1e-7, t); }
});
