'use strict';
// Testes do motor de aporte por OPORTUNIDADE (Prumo, 29/12/2026). Casos feitos a mao em carteira sintetica + invariantes na carteira real.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { planoAporte } = require('../motor_aporte.js');
const OD = require('../oportunidade_dados.js');

const CLASSES = [
  { id: 'acoes', nome: 'Acoes BR', meta: 35, min: 30, max: 40 }, { id: 'tesouro', nome: 'Renda Fixa', meta: 15, min: 10, max: 20 },
  { id: 'etfs', nome: 'Internacional', meta: 25, min: 20, max: 30 }, { id: 'fiis', nome: 'FIIs', meta: 22, min: 17, max: 27 },
  { id: 'cripto', nome: 'Bitcoin', meta: 3, min: 2, max: 4 }, { id: 'caixa', nome: 'Caixa', meta: 0, min: 0, max: 10 }];
const mk = (id, classe, setor, preco, qtd, extra) => Object.assign({ id, ticker: id, nome: id, classe, setor, moeda: 'BRL', qtd, preco, nota: 8, status: 'Saudavel', teto: preco * 0.9, val: { notaFinal: 8, buffett: { nota: 8 } } }, extra || {});
function carteira() {   // ~ R$ 10.000: acoes 40% (acima da meta), FIIs 14%, RF 20%, ETF 24%, BTC 2%
  return [
    mk('AAA3', 'acoes', 'Bancos', 10, 66), mk('BBB3', 'acoes', 'Energia', 10, 66), mk('CCC3', 'acoes', 'Varejo', 10, 66), mk('DDD3', 'acoes', 'Saude', 10, 66), mk('EEE3', 'acoes', 'Mineracao', 10, 66), mk('FFF3', 'acoes', 'Seguros', 10, 66),
    mk('FII1', 'fiis', 'Logistica', 100, 7, { tipoF: 'Tijolo', teto: 80, val: { notaFinal: 8, pvp: 1.02, cobertura: 100 } }), mk('FII2', 'fiis', 'Lajes', 100, 7, { tipoF: 'Tijolo', teto: 80, val: { notaFinal: 8, pvp: 1.02, cobertura: 100 } }),
    mk('PAP1', 'fiis', 'Papel', 100, 0, { tipoF: 'Papel', teto: 80, val: { notaFinal: 8, pvp: 1.0, cobertura: 100 } }),
    mk('Tesouro X', 'tesouro', 'RF', 100, 10, { val: {} }), mk('Tesouro Y', 'tesouro', 'RF', 100, 10, { val: {} }), mk('BTC', 'cripto', 'Cripto', 1000, 0.2, { val: {} }),
    mk('GPUS11', 'etfs', 'Intl', 10, 100, { val: { pesoFixo: 20, notaFinal: 5 } }), mk('GOLD11', 'etfs', 'Intl', 10, 60, { val: { pesoFixo: 12, notaFinal: 3 } }), mk('MUND11', 'etfs', 'Intl', 10, 120, { val: { pesoFixo: 68, notaFinal: 17, semTetoAtivo: true } }),
    mk('VOO', 'etfs', 'Intl', 10, 20, { val: { semAporte: 'mantido no exterior' } })];
}
// cobertura RECORRENTE oficial dos FIIs sinteticos: vem de oportunidade.fiis (Fase 5); aqui val.cobertura do caso de teste vira esse campo
const plano = (ativos, aporte, extra) => {
  const e = Object.assign({}, extra || {}), op = Object.assign({}, e.oportunidade || {});
  if (!op.fiis) { op.fiis = {}; for (const a of ativos) if (a.classe === 'fiis' && a.val && a.val.cobertura != null) op.fiis[a.ticker] = { coberturaRecorrente: a.val.cobertura }; }
  e.oportunidade = op;
  return planoAporte(Object.assign({ ativos, classes: CLASSES, fx: 5, settings: {}, aporte }, e));
};
const val = (p, t) => (p.compras.find(c => c.a.ticker === t) || { valor: 0 }).valor;
const comOp = o => ({ oportunidade: { ativos: o } });
const jacare = (lv, c12, extra) => Object.assign({ lucro: { variacao: lv, fonte: 'CVM teste' }, cotacao: { c12, variacaoAjustada: -0.1 }, ebit: { variacao: 0.20 } }, extra || {});
const invariantes = (p, A) => {
  assert.ok(p.gasto <= p.investivel + 0.005, 'gastou mais que a verba: ' + p.gasto + ' > ' + p.investivel);
  // excesso que ja existia antes do aporte (ex.: KLBN4 14,8%) nao e do motor: so reprova se o motor COMPROU o ativo/setor estourado
  const bought = p.compras.map(c => c.a);
  assert.deepEqual(p.auditoria.violacoesAtivo.filter(v => bought.some(a => v.startsWith(a.ticker + ' '))), [], 'teto por ativo furado');
  assert.deepEqual(p.auditoria.violacoesSetor.filter(v => bought.some(a => a.setor && v.startsWith(a.setor + ' '))), [], 'teto por setor furado');
  assert.deepEqual(p.auditoria.nivel0Comprado, [], 'comprou ativo de Nivel 0');
  assert.deepEqual(p.auditoria.bandas.filter(b => b.estourouMax).map(b => b.id), [], 'classe acima do maximo da banda');
  for (const c of p.compras) assert.ok(c.motivo && c.motivo.length > 3, 'compra sem motivo: ' + c.a.ticker);
};

test('piso primeiro: aporte curto vai primeiro para a classe abaixo do minimo da banda', () => {
  const at = carteira(); const p = plano(at, 600);
  invariantes(p);
  // FIIs (14%) e BTC (2%) estao abaixo do piso/na beira: devem receber antes das classes acima da meta
  assert.ok(val(p, 'FII1') + val(p, 'FII2') > 0, 'FIIs abaixo do piso nao receberam');
  assert.equal(val(p, 'AAA3') + val(p, 'BBB3') + val(p, 'CCC3'), 0, 'acoes (acima da meta) nao deveriam receber com aporte curto');
});

test('oportunidade desloca o peso: FII com P/VP baixo recebe mais que o gemeo sem desconto; sem dado de oportunidade volta ao igual', () => {
  const mkc = () => { const at = carteira(); for (const a of at) if (a.id === 'FII1' || a.id === 'FII2') a.qtd = 2; at.find(a => a.id === 'FII1').val.pvp = 0.80; return at; };   // FII1 com desconto de 20% e cobertura de 100%
  const com = plano(mkc(), 1500), sem = plano(mkc(), 1500, { semOportunidade: true });
  invariantes(com); invariantes(sem);
  assert.ok(val(com, 'FII1') > val(com, 'FII2'), 'FII com desconto deveria receber mais que o sem desconto');
  assert.ok(val(com, 'FII1') > val(sem, 'FII1') + 0.004, 'oportunidade deveria aumentar a compra do ativo com desconto');
  assert.match(com.compras.find(c => c.a.ticker === 'FII1').motivo, /oportunidade: P\/VP 0,80/);
});

test('classe pode passar da meta por oportunidade, mas nunca do maximo da banda', () => {
  const at = carteira(); at.find(a => a.id === 'FII1').val.pvp = 0.5; at.find(a => a.id === 'FII2').val.pvp = 0.5;
  const p = plano(at, 20000); invariantes(p);
  const fii = p.cl.find(x => x.c.id === 'fiis');
  assert.ok(fii.posPct <= 27 + 0.05, 'FIIs acima do maximo: ' + fii.posPct);
  const sem = plano(carteira().map(a => (a.id === 'FII1' || a.id === 'FII2') ? Object.assign(a, { val: Object.assign({}, a.val, { pvp: 0.5 }) }) : a), 20000, { semOportunidade: true });
  assert.ok(fii.posPct >= sem.cl.find(x => x.c.id === 'fiis').posPct - 0.01, 'com oportunidade a classe nao deveria ficar abaixo do caso sem oportunidade');
});

test('boca de jacare: lucro subindo + cotacao caindo = oportunidade; lucro caindo + cotacao caindo = nao; sem dado = nao', () => {
  const at = carteira();   // AAA3, BBB3, CCC3 custam 10; teto 9 (acima do teto: sem desconto)
  const dados = { AAA3: jacare(0.30, 14), BBB3: jacare(-0.20, 14), CCC3: null };   // AAA3: lucro +30%, cotacao 10/14-1 = -28,6%; BBB3: lucro cai
  delete dados.CCC3;
  const p = plano(at, 3000, comOp(dados)); invariantes(p);
  const ra = p.rank.acoes.find(r => r.a.ticker === 'AAA3').oportunidade, rb = p.rank.acoes.find(r => r.a.ticker === 'BBB3').oportunidade, rc = p.rank.acoes.find(r => r.a.ticker === 'CCC3').oportunidade;
  assert.ok(ra && ra.jacare && ra.f > 0, 'AAA3 deveria ser boca de jacare');
  assert.equal(rb, null, 'lucro caindo com cotacao caindo nao e oportunidade');
  assert.equal(rc, null, 'sem dado nao e oportunidade');
  assert.match(ra.texto, /boca de jacare: lucro \+30,0%, cotacao -28,6%/);
});

test('boca de jacare: filtros contra falso sinal (EBIT caindo, cotacao so cai por dividendo, queda pequena, lucro < +10%)', () => {
  const tent = o => plano(carteira(), 3000, comOp({ AAA3: o })).rank.acoes.find(r => r.a.ticker === 'AAA3').oportunidade;
  assert.ok(tent(jacare(0.30, 14)), 'caso base');
  assert.equal(tent(jacare(0.30, 14, { ebit: { variacao: -0.05 } })), null, 'EBIT caindo = lucro provavelmente nao recorrente');
  assert.equal(tent(jacare(0.30, 14, { ebit: { variacao: 0.023 } })), null, 'EGIE3: lucro +30% com EBIT +2,3% nao e recorrente (o EBIT precisa acompanhar o lucro)');
  assert.ok(tent(jacare(0.30, 14, { ebit: { variacao: 0.15 } })), 'EBIT subindo metade do lucro ou mais passa');
  assert.equal(tent(jacare(0.30, 14, { cotacao: { c12: 14, variacaoAjustada: 0.02 } })), null, 'queda so por dividendo (ajustada positiva)');
  assert.equal(tent(jacare(0.30, 10.5)), null, 'cotacao caiu menos de 10%');
  assert.equal(tent(jacare(0.05, 14)), null, 'lucro subiu menos de 10%');
  assert.equal(tent(jacare(null, 14)), null, 'lucro sem base (anterior <= 0) nao calcula');
});

test('o que continua travado: Quarentena com oportunidade nao recebe; Papel com P/VP > 1 nao recebe; SPHQ/VOO sem aporte', () => {
  const at = carteira();
  at.find(a => a.id === 'AAA3').status = 'Quarentena';
  const pap = at.find(a => a.id === 'PAP1'); pap.val.pvp = 1.2;
  const p = plano(at, 5000, comOp({ AAA3: jacare(0.5, 20) })); invariantes(p);
  assert.equal(val(p, 'AAA3'), 0, 'Quarentena nao pode receber, mesmo com boca de jacare');
  assert.equal(val(p, 'PAP1'), 0, 'Papel com P/VP > 1 travado');
  assert.equal(val(p, 'VOO'), 0, 'VOO sem aporte');
  const q = p.rank.acoes.find(r => r.a.ticker === 'AAA3'); assert.equal(q.oportunidade, null, 'ativo bloqueado nao mostra oportunidade');
});

test('papel com P/VP <= 1 e desconto continua elegivel; teto do Papel (40% dos FIIs) segue valendo', () => {
  const at = carteira(); const pap = at.find(a => a.id === 'PAP1'); pap.val.pvp = 0.6; pap.teto = 200;
  const p = plano(at, 20000); invariantes(p);
  const fiis = p.compras.filter(c => c.a.classe === 'fiis'), papV = fiis.filter(c => c.a.id === 'PAP1').reduce((s, c) => s + c.valor, 0), tot = fiis.reduce((s, c) => s + c.valor, 0) + 1400;
  assert.ok(papV <= 0.4 * 0.22 * p.Tn + 0.01, 'Papel acima de 40% do bloco-meta');
  assert.ok(papV > 0, 'papel com desconto deveria entrar');
  assert.ok(tot > 0);
});

test('ETFs: divisao fixa 20/12/68 preservada com oportunidade ligada (no maximo meia cota)', () => {
  const p = plano(carteira(), 8000, comOp({})); invariantes(p);
  const g = val(p, 'GPUS11'), o = val(p, 'GOLD11'), m = val(p, 'MUND11'), t = g + o + m;
  assert.ok(t > 0);
  for (const [v, w] of [[g, 0.20], [o, 0.12], [m, 0.68]]) assert.ok(Math.abs(v - w * t) <= 10 / 2 + 10 + 0.01, 'fatia fora da divisao fixa: ' + v + ' vs ' + w * t);
});

test('modo estrito: oportunidade so em Nivel 1 (abaixo do teto / P/VP <= 1)', () => {
  const at = carteira(); at.find(a => a.id === 'FII1').val.pvp = 0.6;
  const p = plano(at, 4000, Object.assign({ estrito: true }, comOp({ AAA3: jacare(0.4, 20) }))); invariantes(p);
  assert.equal(val(p, 'AAA3'), 0, 'AAA3 esta acima do preco-teto: no estrito nao entra, mesmo com boca de jacare');
  assert.ok(val(p, 'FII1') > 0);
});

test('sem nenhuma oportunidade: igual ao motor com a parte de oportunidade desligada', () => {
  const sem = carteira().map(a => a); // nenhum FII com P/VP <= 0,95, nenhuma acao com preco <= 95% do teto, sem dado de jacare
  const a = plano(sem, 7000), b = plano(carteira(), 7000, { semOportunidade: true });
  assert.deepEqual(a.compras.map(c => [c.a.id, c.valor]), b.compras.map(c => [c.a.id, c.valor]));
  assert.equal(a.auditoria.oportunidade.ativos.length, 0);
});

test('invariantes em varios aportes (carteira sintetica e carteira real)', () => {
  for (const A of [100, 700, 1500, 5000, 12000, 50000]) { const at = carteira(); at.find(a => a.id === 'FII1').val.pvp = 0.6; at.find(a => a.id === 'AAA3').teto = 12; invariantes(plano(at, A, comOp({ BBB3: jacare(0.3, 15) }))); }
  const f = path.join(__dirname, '..', 'carteira_dados.json'); if (!fs.existsSync(f)) return;
  const D = JSON.parse(fs.readFileSync(f, 'utf8')), o = path.join(__dirname, '..', 'oportunidade.json'), O = fs.existsSync(o) ? JSON.parse(fs.readFileSync(o, 'utf8')) : { ativos: {} };
  for (const A of [500, 5000, 50000]) for (const estrito of [false, true]) invariantes(planoAporte({ ativos: JSON.parse(JSON.stringify(D.ativos)), classes: D.classes, fx: D.fx, settings: D.settings, aporte: A, estrito, oportunidade: O }));
});

test('oportunidade_dados: janela de 4 trimestres x 4 anteriores, ajuste oficial prevalece, buraco na CVM = sem dado', () => {
  const tri = (n, ini, fim, luc, ebit) => ({ trimestre: n, inicio: ini, dtFim: fim, lucroControladores: { v: luc }, ebit: { v: ebit } });
  const q = [tri('1T25', '2025-01-01', '2025-03-31', 10, 5), tri('2T25', '2025-04-01', '2025-06-30', 10, 5), tri('3T25', '2025-07-01', '2025-09-30', 10, 5), tri('4T25', '2025-10-01', '2025-12-31', 10, 5),
    tri('1T26', '2026-01-01', '2026-03-31', 20, 8), tri('2T26', '2026-04-01', '2026-06-30', 20, 8), tri('3T26', '2026-07-01', '2026-09-30', 20, 8), tri('4T26', '2026-10-01', '2026-12-31', 20, 8)];
  const cot = { mesParcial: '2026-12', acoes: { ZZZ3: { '2025-12': { c: 20, a: 18 }, '2026-12': { c: 10, a: 10 } } } };
  const f = { trimestres: q, ttm: { dtFim: '2026-12-31', lucroControladores: { v: 80 } } };
  const r = OD.porAcao('ZZZ3', f, cot, {});
  assert.equal(r.lucro.atual, 80); assert.equal(r.lucro.anterior, 40); assert.equal(r.lucro.variacao, 1); assert.equal(r.ebit.variacao, 0.6);
  assert.equal(r.cotacao.c12, 20); assert.equal(r.cotacao.variacao, -0.5); assert.equal(r.cotacao.variacaoAjustada, -0.4444);
  const aj = OD.porAcao('ZZZ3', f, cot, { ZZZ3: { lucroRecorrente12m: 60, lucroRecorrenteAnterior12m: 50, janelaMeses: 12, fonte: 'Release 4T26 (teste)' } });
  assert.equal(aj.lucro.variacao, 0.2); assert.equal(aj.lucro.recorrenteOficial, true); assert.equal(aj.lucro.fonte, 'Release 4T26 (teste)');
  const buraco = q.slice(); buraco[5] = tri('2T26', '2026-05-01', '2026-06-30', 20, 8);
  assert.ok(OD.porAcao('ZZZ3', { trimestres: buraco }, cot, {}).erro);
  assert.ok(OD.porAcao('ZZZ3', { trimestres: q.slice(0, 6) }, cot, {}).erro);
});

// ---------------- Fase 3 (29/12/2026): correcoes do 06 e do Esquadro ----------------
const semEbit = (lv, c12, extra) => Object.assign({ lucro: { variacao: lv, fonte: 'CVM teste', recorrenteOficial: false }, cotacao: { c12, variacaoAjustada: -0.1 }, ebit: null }, extra || {});
const opAAA = o => plano(carteira(), 3000, comOp({ AAA3: o })).rank.acoes.find(r => r.a.ticker === 'AAA3').oportunidade;

test('banco/seguradora (sem EBIT): so com lucro recorrente oficial gravado; contabil da CVM sozinho = sem dado', () => {
  assert.equal(opAAA(semEbit(0.25, 14)), null, 'sem EBIT e sem recorrente oficial nao vale (PSSA3/BBDC3 com lucro contabil)');
  const of = semEbit(0.25, 14); of.lucro.recorrenteOficial = true; of.lucro.janela = '9M26 x 9M25';
  const r = opAAA(of); assert.ok(r && r.jacare, 'com recorrente oficial vale'); assert.match(r.texto, /lucro recorrente \+25,0% \(9M26 x 9M25\)/);
});

test('ultimo trimestre negativo derruba o sinal de 12 meses (PSSA3: recorrente -14,3% no 3T26)', () => {
  const o = jacare(0.30, 14); o.lucro.ultimoTrimestre = { variacao: -0.143 };
  assert.equal(opAAA(o), null);
  const ok = jacare(0.30, 14); ok.lucro.ultimoTrimestre = { variacao: 0.02 };
  assert.ok(opAAA(ok));
});

test('lucro por acao: emissao de acoes (EGIE3) anula o crescimento do lucro', () => {
  const o = jacare(0.30, 14); o.lucro.variacaoPorAcao = 0.03;   // lucro +30%, mas por acao so +3% (diluicao)
  assert.equal(opAAA(o), null);
});

test('penalidade oficial (credito do banco piorando) corta a forca da boca de jacare', () => {
  const normal = opAAA(semEbit(0.30, 14, { lucro: { variacao: 0.30, recorrenteOficial: true, fonte: 'release' } }));
  const pen = opAAA(semEbit(0.30, 14, { lucro: { variacao: 0.30, recorrenteOficial: true, fonte: 'release', penalidade: { fator: 0.5, motivo: 'inadimplencia subindo' } } }));
  assert.ok(normal && pen && pen.jacare.forca < normal.jacare.forca * 0.55 + 0.01, 'forca deveria cair pela metade: ' + normal.jacare.forca + ' -> ' + pen.jacare.forca);
  assert.match(pen.texto, /inadimplencia subindo/);
});

test('forca combinada = maior(desconto, jacare) + 25% da menor, e a formula aparece no resultado', () => {
  const at = carteira(); at.find(a => a.id === 'AAA3').teto = 12;   // preco 10 / teto 12 = desconto de 16,7% -> forca 0,56
  const p = plano(at, 3000, comOp({ AAA3: jacare(0.30, 14) }));   // jacare: (0,30 + 0,2857)/0,6 = 0,976
  const r = p.rank.acoes.find(x => x.a.ticker === 'AAA3').oportunidade;
  assert.ok(r.desconto && r.jacare);
  const esperado = Math.min(1, Math.max(r.desconto.forca, r.jacare.forca) + 0.25 * Math.min(r.desconto.forca, r.jacare.forca));
  assert.ok(Math.abs(r.f - esperado) <= 0.011, 'f=' + r.f + ' esperado ' + esperado);
  assert.match(r.formula, /maior\(.*\) \+ 25% da menor\(/);
});

test('FII: P/VP baixo sem cobertura oficial, ou com cobertura < 90%, nao e oportunidade; descartes ficam na auditoria', () => {
  const tenta = cob => { const at = carteira(); const f = at.find(a => a.id === 'FII1'); f.val.pvp = 0.85; if (cob === undefined) delete f.val.cobertura; else f.val.cobertura = cob; return plano(at, 3000); };
  assert.equal(tenta(undefined).rank.fiis.find(r => r.a.ticker === 'FII1').oportunidade, null, 'sem cobertura gravada = sem oportunidade');
  const p80 = tenta(80); assert.equal(p80.rank.fiis.find(r => r.a.ticker === 'FII1').oportunidade, null);
  assert.ok(p80.auditoria.oportunidade.descartadas.some(d => d.ticker === 'FII1' && /cobre so 80%/.test(d.motivo)));
  const p100 = tenta(100); assert.ok(p100.rank.fiis.find(r => r.a.ticker === 'FII1').oportunidade);
  const p90 = tenta(90).rank.fiis.find(r => r.a.ticker === 'FII1').oportunidade, p100f = p100.rank.fiis.find(r => r.a.ticker === 'FII1').oportunidade.f;
  assert.ok(p90.f < p100f, 'cobertura de 90% vale menos que 100%');
});

test('FII: P/VP < 0,75 limita a forca a 0,50; consenso.risco = alto = sem oportunidade; P/VP 0,91-0,95 (ruido) nao conta', () => {
  const forca = (pvp, risco) => { const at = carteira(); const f = at.find(a => a.id === 'FII1'); f.val.pvp = pvp; if (risco) f.val.consenso = { tetoExposicaoPct: 10, risco }; const r = plano(at, 3000).rank.fiis.find(x => x.a.ticker === 'FII1').oportunidade; return r ? r.f : 0; };
  assert.equal(forca(0.50), 0.5, 'P/VP 0,50 = forca limitada a 0,50');
  assert.equal(forca(0.80), 0.67, 'P/VP 0,80 (desconto 20%) = 0,20/0,30');
  assert.equal(forca(0.60, 'alto'), 0, 'risco alto no consenso = sem oportunidade ate o Comite decidir');
  assert.equal(forca(0.93), 0, 'desconto de 7% e ruido');
});

test('rotulo honesto: "oportunidade" so onde a oportunidade aumentou a compra; o resto "completar a meta"', () => {
  const at = carteira(); at.find(a => a.id === 'FII1').val.pvp = 0.80;
  for (const A of [700, 3000, 12000]) {
    const p = plano(at, A), sem = plano(at, A, { semOportunidade: true });
    for (const c of p.compras) {
      const antes = val(sem, c.a.ticker);
      if (/^oportunidade:/.test(c.motivo)) assert.ok(c.valor > antes + 0.004, c.a.ticker + ' rotulado oportunidade mas nao subiu: ' + antes + ' -> ' + c.valor);
      if (c.oportunidade && c.valor <= antes + 0.004) assert.ok(!/oportunidade:/.test(c.motivo), c.a.ticker + ' nao subiu e leva rotulo oportunidade');
    }
  }
});

test('gradual: a oportunidade nao leva o ativo a 100% do teto de uma vez, e nunca compra menos que sem oportunidade', () => {
  const at = carteira(); at.find(a => a.id === 'AAA3').qtd = 1; at.find(a => a.id === 'AAA3').val.consenso = { tetoExposicaoPct: 4, risco: 'temporario' };
  const op = comOp({ AAA3: jacare(0.5, 20) });
  const p = plano(at, 30000, op), sem = plano(at, 30000, { semOportunidade: true });
  const teto = 0.04 * p.Tn, v = 10 * 1 + val(p, 'AAA3');
  assert.ok(val(p, 'AAA3') >= val(sem, 'AAA3') - 0.005, 'oportunidade tirou compra do ativo');
  assert.ok(v <= 10 + (2 / 3) * (teto - 10) + 10 + 0.01, 'passou de 2/3 do espaco ate o teto: ' + v + ' de ' + teto);
  assert.ok(v < teto - 0.01, 'chegou a 100% do teto de uma vez');
});

test('piso da banda age: classe que ficaria abaixo do minimo recebe primeiro, e o motivo diz "piso da banda"', () => {
  const at = carteira(); at.find(a => a.id === 'Tesouro X').qtd = 1; at.find(a => a.id === 'Tesouro Y').qtd = 1;   // Renda Fixa despenca para ~2%
  const p = plano(at, 1500); invariantes(p);
  const rf = p.compras.filter(c => c.a.classe === 'tesouro'), minRf = 0.10 * p.Tn;
  assert.ok(rf.length && rf.reduce((q, c) => q + c.valor, 0) + 200 >= minRf - 0.01 || rf.reduce((q, c) => q + c.valor, 0) >= 1500 - 0.01 - p.compras.filter(c => c.a.classe !== 'tesouro').reduce((q, c) => q + c.valor, 0), 'Renda Fixa deveria ir ao piso primeiro');
  assert.ok(rf.some(c => /piso da banda/.test(c.motivo)), 'motivo deveria citar o piso: ' + rf.map(c => c.motivo));
  const base = plano(at, 1500, { semOportunidade: true }); assert.ok(rf.reduce((q, c) => q + c.valor, 0) >= base.compras.filter(c => c.a.classe === 'tesouro').reduce((q, c) => q + c.valor, 0) - 0.01, 'o piso continua com a oportunidade desligada');
});

test('auditoria expoe nivel de cada ativo, subtotal do Papel nos FIIs e a divisao dos ETFs por cota inteira', () => {
  const at = carteira(); at.find(a => a.id === 'AAA3').status = 'Quarentena'; at.find(a => a.id === 'PAP1').val.pvp = 0.8;
  const p = plano(at, 8000), au = p.auditoria;
  assert.equal(au.niveis.find(n => n.ticker === 'AAA3').nivel, 0);
  assert.equal(au.niveis.find(n => n.ticker === 'VOO').nivel, 'sem aporte');
  assert.ok([1, 2].includes(au.niveis.find(n => n.ticker === 'BBB3').nivel));
  assert.ok(au.papel && au.papel.pctDosFiis <= 40.01 && au.papel.ok && au.papel.limitePct === 40);
  assert.ok(au.etfsDivisao && au.etfsDivisao.itens.length === 3 && au.etfsDivisao.itens.every(i => i.dentroDeUmaCota));
  assert.match(au.etfsDivisao.regra, /cota inteira/);
});

test('origem do dinheiro da oportunidade: frase para o dono quando a classe passa da meta e outra fica abaixo (dentro da banda)', () => {
  const at = carteira(); at.find(a => a.id === 'FII1').val.pvp = 0.80; at.find(a => a.id === 'FII2').val.pvp = 0.80;
  let achou = null; for (const A of [1500, 3000, 6000, 10000, 20000]) { const p = plano(at, A); if (p.auditoria.origemOportunidade) achou = p.auditoria.origemOportunidade; }
  if (achou) assert.match(achou, /folga das classes que ficam abaixo da meta, mas dentro da banda/);
});

test('oportunidade_dados: ajuste oficial com janela, por acao, ultimo trimestre e penalidade', () => {
  const tri = (n, ini, fim, luc, ebit) => ({ trimestre: n, inicio: ini, dtFim: fim, lucroControladores: { v: luc }, ebit: { v: ebit } });
  const q = [tri('1T25', '2025-01-01', '2025-03-31', 10, 5), tri('2T25', '2025-04-01', '2025-06-30', 10, 5), tri('3T25', '2025-07-01', '2025-09-30', 10, 5), tri('4T25', '2025-10-01', '2025-12-31', 10, 5),
    tri('1T26', '2026-01-01', '2026-03-31', 20, 8), tri('2T26', '2026-04-01', '2026-06-30', 20, 8), tri('3T26', '2026-07-01', '2026-09-30', 20, 8), tri('4T26', '2026-10-01', '2026-12-31', 5, 8)];
  const cot = { mesParcial: '2026-12', acoes: { ZZZ3: { '2025-12': { c: 20, a: 18 }, '2026-12': { c: 10, a: 10 } } } };
  const f = { trimestres: q, ttm: { dtFim: '2026-12-31', lucroControladores: { v: 65 } } };
  const sem = OD.porAcao('ZZZ3', f, cot, {});
  assert.equal(sem.lucro.ultimoTrimestre.variacao, -0.5, 'CVM: ultimo trimestre 5 contra 10 do mesmo trimestre do ano anterior');
  const aj = OD.porAcao('ZZZ3', f, cot, { ZZZ3: { lucroRecorrenteAtual: 110, lucroRecorrenteAnterior: 100, janela: '12M x 12M', janelaMeses: 12, acoesFator: 1.1, ultimoTrimestreVar: -0.02, fatorForca: 0.5, motivoFator: 'credito', fonte: 'Release (teste)', pagina: 'p.3' } });
  assert.equal(aj.lucro.variacao, 0.1); assert.equal(aj.lucro.janela, '12M x 12M'); assert.equal(aj.lucro.variacaoPorAcao, 0);
  assert.equal(aj.lucro.ultimoTrimestre.variacao, -0.02); assert.deepEqual(aj.lucro.penalidade, { fator: 0.5, motivo: 'credito' }); assert.match(aj.lucro.fonte, /Release \(teste\) \| p\.3/);
});

test('Fase 5: ajuste com janela de 9 meses NAO vale como recorrente; so VETA quando o recorrente parcial nao mostra alta', () => {
  const tri = (n, ini, fim, luc, ebit) => ({ trimestre: n, inicio: ini, dtFim: fim, lucroControladores: { v: luc }, ebit: ebit == null ? null : { v: ebit } });
  const q = [tri('1T25', '2025-01-01', '2025-03-31', 10), tri('2T25', '2025-04-01', '2025-06-30', 10), tri('3T25', '2025-07-01', '2025-09-30', 10), tri('4T25', '2025-10-01', '2025-12-31', 10),
    tri('1T26', '2026-01-01', '2026-03-31', 14), tri('2T26', '2026-04-01', '2026-06-30', 14), tri('3T26', '2026-07-01', '2026-09-30', 14), tri('4T26', '2026-10-01', '2026-12-31', 14)];
  const cot = { mesParcial: '2026-12', acoes: { ZZZ3: { '2025-12': { c: 20, a: 18 }, '2026-12': { c: 10, a: 10 } } } };
  const f = { trimestres: q };
  const nove = ajx => OD.porAcao('ZZZ3', f, cot, { ZZZ3: Object.assign({ lucroRecorrenteAtual: 115, lucroRecorrenteAnterior: 100, janela: '9M26 x 9M25', janelaMeses: 9, fonte: 'Release (teste)' }, ajx || {}) });
  const a = nove(); assert.equal(a.lucro.recorrenteOficial, false, '9 meses nao e recorrente de 12 meses'); assert.equal(a.lucro.variacao, 0.4, 'volta a base da CVM (4T x 4T)'); assert.match(a.ajusteIgnorado, /nao cobre 12 meses/);
  assert.equal(a.lucro.vetoParcial.variacao, 0.15);
  assert.equal(OD.porAcao('ZZZ3', f, cot, { ZZZ3: { lucroRecorrenteAtual: 115, lucroRecorrenteAnterior: 100, janela: 'x', fonte: 'sem janelaMeses' } }).lucro.recorrenteOficial, false, 'sem janelaMeses tambem nao vale');
  // motor: banco sem EBIT com ajuste de 9 meses = sem oportunidade, e o motivo aparece na auditoria
  const sem = semEbit(0.40, 14); sem.lucro.vetoParcial = { variacao: 0.15, janela: '9M26 x 9M25' }; sem.ajusteIgnorado = 'ajuste oficial de 9M26 x 9M25 (9 meses) nao cobre 12 meses contra 12 meses';
  const p = plano(carteira(), 3000, comOp({ AAA3: sem }));
  assert.equal(p.rank.acoes.find(r => r.a.ticker === 'AAA3').oportunidade, null);
  assert.ok(p.auditoria.oportunidade.descartadas.some(d => d.ticker === 'AAA3' && /12 meses/.test(d.motivo)));
  // veto: lucro da CVM sobe, mas o recorrente parcial nao confirma (EGIE3/PSSA3)
  const v = jacare(0.30, 14); v.lucro.vetoParcial = { variacao: 0.006, janela: '9M26 x 9M25' };
  assert.equal(opAAA(v), null, 'recorrente parcial sem alta veta o sinal');
});

test('Fase 5: FII so conta com cobertura RECORRENTE oficial (oportunidade.fiis); o campo cobertura do carteira_dados nao conta', () => {
  const at = carteira(); const f = at.find(a => a.id === 'FII1'); f.val.pvp = 0.85; f.val.cobertura = 120;   // total alto, mas sem recorrente gravado
  const sem = planoAporte({ ativos: at, classes: CLASSES, fx: 5, settings: {}, aporte: 3000, oportunidade: { ativos: {} } });
  assert.equal(sem.rank.fiis.find(r => r.a.ticker === 'FII1').oportunidade, null);
  const nulo = planoAporte({ ativos: carteira().map(a => { if (a.id === 'FII1') a.val.pvp = 0.85; return a; }), classes: CLASSES, fx: 5, settings: {}, aporte: 3000, oportunidade: { ativos: {}, fiis: { FII1: { coberturaRecorrente: null, motivo: 'piso de guidance' } } } });
  assert.ok(nulo.auditoria.oportunidade.descartadas.some(d => d.ticker === 'FII1' && /piso de guidance/.test(d.motivo)));
  const ok = planoAporte({ ativos: carteira().map(a => { if (a.id === 'FII1') a.val.pvp = 0.85; return a; }), classes: CLASSES, fx: 5, settings: {}, aporte: 3000, oportunidade: { ativos: {}, fiis: { FII1: { coberturaRecorrente: 100 } } } });
  assert.ok(ok.rank.fiis.find(r => r.a.ticker === 'FII1').oportunidade);
});

test('oportunidade.json real (Fase 5): sem jacare em EGIE3/PSSA3 (janela < 12 meses); BBDC3 com 12 meses recorrentes oficiais (Basalto, 29/12/2026); FII so com cobertura recorrente oficial >= 90%', () => {
  const f = path.join(__dirname, '..', 'oportunidade.json'); if (!fs.existsSync(f)) return;
  const O = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const t of ['EGIE3', 'PSSA3']) { const a = O.ativos[t]; assert.ok(a && a.lucro.recorrenteOficial === false && a.ajusteIgnorado, t + ': ajuste de 9 meses deveria estar ignorado'); }
  const D = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'carteira_dados.json'), 'utf8'));
  const p = planoAporte({ ativos: JSON.parse(JSON.stringify(D.ativos)), classes: D.classes, fx: D.fx, settings: D.settings, aporte: 50000, oportunidade: O });
  const j = t => (p.rank.acoes.find(r => r.a.ticker === t).oportunidade || {}).jacare;
  assert.ok(!j('EGIE3') && !j('PSSA3'), 'nenhuma boca de jacare sem janela de 12 meses');
  const b = O.ativos.BBDC3; assert.ok(b.lucro.recorrenteOficial === true && b.lucro.janela === '4T25-3T26 x 4T24-3T25' && !b.ajusteIgnorado, 'BBDC3: 12 meses recorrentes oficiais');
  assert.ok(j('BBDC3') && j('BBDC3').forca <= 0.5, 'BBDC3: jacare com a penalidade de credito (fator 0,5)');
  const opF = t => p.rank.fiis.find(x => x.a.ticker === t).oportunidade;
  for (const t of Object.keys(O.fiis)) { const c = O.fiis[t].coberturaRecorrente; if (c == null || c < 90) assert.equal(opF(t), null, t + ': sem cobertura recorrente oficial >= 90% = sem oportunidade'); assert.ok(O.fiis[t].fonte, t + ' sem fonte'); }
  for (const t of ['HGRE11', 'JSRE11', 'PMLL11', 'XPML11', 'RBVA11', 'HGLG11', 'HGBS11']) assert.equal(opF(t), null, t);
  for (const t of ['HSLG11', 'HGCR11']) assert.ok(O.fiis[t].coberturaRecorrente >= 90, t);
  assert.equal(opF('HSLG11'), null, 'HSLG11: risco alto no consenso = sem oportunidade (06, 29/12/2026)');
});

test('v91 (Esquadro, 29/12/2026): sem nenhum ativo em oportunidade, o plano e identico ao do ramo sem oportunidade (ordem invertida nao muda nada)', () => {
  const sem = a => { for (const x of a) if (x.classe === 'acoes') x.teto = 1; return a; };   // preco muito acima do teto: nenhum desconto; FIIs com P/VP >= 1
  for (const ap of [150, 900, 5000, 50000]) {
    const com = plano(sem(carteira()), ap), off = plano(sem(carteira()), ap, { semOportunidade: true });
    assert.equal(com.auditoria.oportunidade.ativos.length, 0, 'nenhum ativo em oportunidade');
    const k = p => p.compras.map(c => c.a.ticker + ':' + c.un + ':' + c.valor.toFixed(2)).sort().join(',');
    assert.equal(k(com), k(off), 'aporte ' + ap + ': mesmo plano com e sem a camada de oportunidade');
  }
});
