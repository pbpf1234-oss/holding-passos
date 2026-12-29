'use strict';
// Testes da triagem de boca de jacare (Prumo, 29/12/2026). Casos feitos a mao; regra = MotorAporte.avaliarJacare (mesma do motor).
const test = require('node:test'), assert = require('node:assert/strict');
const { triar, conferenciaValida } = require('../jacare_triagem.js');
const { avaliarJacare } = require('../motor_aporte.js');

const op = (lv, c12, extra) => Object.assign({ lucro: { variacao: lv, fonte: 'CVM teste' }, cotacao: { c12, variacaoAjustada: -0.1 }, ebit: { variacao: lv } }, extra || {});
const ativo = (t, extra) => Object.assign({ ticker: t, classe: 'acoes', setor: 'Bancos', qtd: 2, preco: 10, moeda: 'BRL', status: 'Saudavel', val: { consenso: { tetoExposicaoPct: 8, risco: 'medio' } } }, extra || {});
const cart = (ativos, ideias) => ({ fx: 5, settings: {}, ativos: [ativo('OUTRA3', { qtd: 90, classe: 'fiis', setor: 'Logistica' })].concat(ativos), ideias: ideias || [] });
const cot = m => ({ cotacoes: Object.fromEntries(Object.entries(m).map(([k, p]) => [k, { p }])) });
const conf = { veredito: 'oportunidade', porque: 'Lucro recorrente confirmado no release do 3T26, pagina 4; queda da cotacao e de mercado.', fontes: ['https://ri.exemplo.com/release.pdf#p4'], cabeNasTravas: true, data: '2026-12-30' };
const rodar = (o, c, car, ant, hoje) => triar({ oportunidade: { ativos: o }, cotacoes: cot(c), carteira: car, anterior: ant, hoje });

test('funcao pura: mesma regra do motor (abre, descarta sem EBIT acompanhando, sem dado)', () => {
  assert.equal(avaliarJacare(op(0.20, 12), 10).aberta, true);          // lucro +20%, cotacao 10/12-1 = -16,7%
  assert.equal(avaliarJacare(op(0.20, 12), 11.5).aberta, false);       // cotacao so -4,2%
  assert.equal(avaliarJacare(op(0.20, 12, { ebit: { variacao: 0.05 } }), 10).descarte.includes('EBIT'), true);
  assert.equal(avaliarJacare(null, 10).semDado, true);
  assert.equal(avaliarJacare(op(0.20, 12), null).semDado, true);
});

test('abre: nasce aguardando o especialista, sem aviso ainda', () => {
  const r = rodar({ AAA3: op(0.20, 12) }, { AAA3: 10 }, cart([ativo('AAA3')]), null, '2026-12-29');
  const e = r.ativos.AAA3;
  assert.equal(e.estado, 'aberta-aguardando-especialista'); assert.equal(e.abertaEm, '2026-12-29'); assert.equal(e.ciclo, 1);
  assert.equal(e.lucro12m, 0.2); assert.equal(e.cotacao12m, -0.1667); assert.equal(e.ideia, false);
  assert.equal(r.avisar.length, 0);
  assert.ok(e.folga.ativoFolgaBRL > 0 && e.folga.setorFolgaBRL != null);
});

test('continua aberta sem repetir; conferida libera UM aviso; depois nao repete', () => {
  const car = cart([ativo('AAA3')]), o = { AAA3: op(0.20, 12) };
  const d1 = rodar(o, { AAA3: 10 }, car, null, '2026-12-29');
  const d2 = rodar(o, { AAA3: 10 }, car, d1, '2026-12-30');
  assert.equal(d2.ativos.AAA3.abertaEm, '2026-12-29'); assert.equal(d2.avisar.length, 0); assert.equal(d2.ativos.AAA3.estado, 'aberta-aguardando-especialista');
  d2.ativos.AAA3.conferencia = conf;                      // especialista grava
  const d3 = rodar(o, { AAA3: 10 }, car, d2, '2026-12-30');
  assert.equal(d3.ativos.AAA3.estado, 'aberta-conferida'); assert.equal(d3.avisar.length, 1);
  assert.equal(d3.avisar[0].tipo, 'abriu'); assert.equal(d3.avisar[0].id, 'AAA3|abriu|2026-12-29'); assert.equal(d3.avisar[0].conferencia.veredito, 'oportunidade');
  const d4 = rodar(o, { AAA3: 10 }, car, d3, '2026-12-31');
  assert.equal(d4.avisar.length, 0); assert.equal(d4.ativos.AAA3.estado, 'aberta-conferida');
});

test('conferencia incompleta (sem fonte ou texto curto) nao libera aviso', () => {
  assert.equal(conferenciaValida(conf), true);
  assert.equal(conferenciaValida(Object.assign({}, conf, { fontes: [] })), false);
  assert.equal(conferenciaValida(Object.assign({}, conf, { porque: 'ok' })), false);
  assert.equal(conferenciaValida(Object.assign({}, conf, { veredito: 'talvez' })), false);
  const car = cart([ativo('AAA3')]), o = { AAA3: op(0.20, 12) };
  const d1 = rodar(o, { AAA3: 10 }, car, null, '2026-12-29'); d1.ativos.AAA3.conferencia = Object.assign({}, conf, { fontes: [] });
  assert.equal(rodar(o, { AAA3: 10 }, car, d1, '2026-12-30').avisar.length, 0);
});

test('armadilha conferida tambem avisa (com a opiniao)', () => {
  const car = cart([ativo('AAA3')]), o = { AAA3: op(0.20, 12) };
  const d1 = rodar(o, { AAA3: 10 }, car, null, '2026-12-29'); d1.ativos.AAA3.conferencia = Object.assign({}, conf, { veredito: 'armadilha' });
  const d2 = rodar(o, { AAA3: 10 }, car, d1, '2026-12-30');
  assert.equal(d2.avisar[0].conferencia.veredito, 'armadilha');
});

test('fecha: avisa uma vez se o dono foi avisado da abertura; fecha em silencio se nunca avisou; reabrir = ciclo 2', () => {
  const car = cart([ativo('AAA3'), ativo('BBB3')]), o = { AAA3: op(0.20, 12), BBB3: op(0.20, 12) }, c = { AAA3: 10, BBB3: 10 };
  const d1 = rodar(o, c, car, null, '2026-12-29');
  d1.ativos.AAA3.conferencia = conf;
  const d2 = rodar(o, c, car, d1, '2026-12-30');                    // AAA3 avisada; BBB3 segue sem conferencia
  assert.equal(d2.avisar.length, 1);
  const subiu = { AAA3: 12, BBB3: 12 };                              // cotacao volta: regra deixa de valer
  const d3 = rodar(o, subiu, car, d2, '2026-12-31');
  assert.equal(d3.ativos.AAA3.estado, 'fechada'); assert.equal(d3.ativos.AAA3.fechadaEm, '2026-12-31');
  assert.deepEqual(d3.avisar.map(x => x.id), ['AAA3|fechou|2026-12-31']);
  assert.equal(d3.ativos.BBB3.estado, 'fechada');                    // nunca avisada: fecha sem aviso
  const d4 = rodar(o, subiu, car, d3, '2027-01-02');
  assert.equal(d4.avisar.length, 0); assert.equal(d4.ativos.AAA3.estado, 'fechada'); assert.equal(d4.ativos.AAA3.fechadaEm, '2026-12-31');
  const d5 = rodar(o, c, car, d4, '2027-01-05');                     // reabre
  assert.equal(d5.ativos.AAA3.estado, 'aberta-aguardando-especialista'); assert.equal(d5.ativos.AAA3.ciclo, 2); assert.equal(d5.ativos.AAA3.conferencia, null); assert.equal(d5.avisar.length, 0);
});

test('sem dado = nada (sem aviso, sem estado); quem estava aberto nao fecha por falta de dado', () => {
  const car = cart([ativo('AAA3')]);
  const r = rodar({}, { AAA3: 10 }, car, null, '2026-12-29');
  assert.deepEqual(Object.keys(r.ativos), []); assert.deepEqual(r.semDado, ['AAA3']); assert.equal(r.avisar.length, 0);
  const d1 = rodar({ AAA3: op(0.20, 12) }, { AAA3: 10 }, car, null, '2026-12-29');
  const d2 = rodar({}, { AAA3: 10 }, car, d1, '2026-12-30');
  assert.equal(d2.ativos.AAA3.estado, 'aberta-aguardando-especialista'); assert.equal(d2.ativos.AAA3.semDadoHoje, true); assert.equal(d2.avisar.length, 0);
  assert.equal(rodar({ AAA3: op(0.20, 12) }, {}, Object.assign(cart([ativo('AAA3', { preco: null })]), {}), null, '2026-12-29').ativos.AAA3, undefined);   // sem preco = sem dado
});

test('qualidade e a porta: Quarentena, risco alto e teto 0% nao abrem', () => {
  const car = cart([ativo('QQQ3', { status: 'Quarentena' }), ativo('RRR3', { val: { consenso: { risco: 'alto', tetoExposicaoPct: 4 } } }), ativo('ZZZ3', { val: { consenso: { risco: 'medio', tetoExposicaoPct: 0 } } })]);
  const o = { QQQ3: op(0.20, 12), RRR3: op(0.20, 12), ZZZ3: op(0.20, 12) };
  const r = rodar(o, { QQQ3: 10, RRR3: 10, ZZZ3: 10 }, car, null, '2026-12-29');
  assert.deepEqual(Object.keys(r.ativos), []);
});

test('ideia de olheiro: marcada como ideia, sem entrar no motor; ativo que o dono tem nao vira ideia', () => {
  const ideias = [{ ticker: 'DIRR3', classe: 'acoes', setor: 'Construcao', olheiro: 'Farol', preco: 9.38 }, { ticker: 'AAA3', classe: 'acoes', setor: 'Bancos' }];
  const car = cart([ativo('AAA3')], ideias), o = { DIRR3: op(0.20, 12), AAA3: op(0.20, 12) };
  const d1 = rodar(o, { DIRR3: 10, AAA3: 10 }, car, null, '2026-12-29');
  assert.equal(d1.ativos.DIRR3.ideia, true); assert.equal(d1.ativos.DIRR3.origem, 'ideia'); assert.equal(d1.ativos.DIRR3.olheiro, 'Farol'); assert.match(d1.ativos.DIRR3.folga.aviso, /nao entra no motor/);
  assert.equal(d1.ativos.AAA3.ideia, false);
  d1.ativos.DIRR3.conferencia = conf;
  const d2 = rodar(o, { DIRR3: 10, AAA3: 10 }, car, d1, '2026-12-30');
  const av = d2.avisar.find(x => x.ticker === 'DIRR3');
  assert.equal(av.ideia, true); assert.match(av.aviso, /ideia do olheiro/);
});

// o motor usa a mesma funcao: os casos de boca de jacare em testes/motor_oportunidade.test.js (EBIT, janela, penalidade) seguem passando sem copia da regra.

test('jacare_aviso (CEO): conferencia do especialista do ciclo aberto entra, de outro ciclo nao; mensagem traz lucro, cotacao, veredito e travas', () => {
  const fs2 = require('fs'), os = require('os'), p2 = require('path');
  const { juntarConferencias, mensagem } = require('../jacare_aviso.js');
  const dir = fs2.mkdtempSync(p2.join(os.tmpdir(), 'jac-')), pasta = p2.join(dir, 'pareceres', 'especialistas', 'jacare'); fs2.mkdirSync(pasta, { recursive: true });
  const conf = { ticker: 'XXX3', abertaEm: '2026-12-29', veredito: 'oportunidade', porque: 'Lucro recorrente sobe sem ganho unico; credito sob controle.', fontes: ['https://ri.exemplo/release.pdf p. 7'], cabeNasTravas: true, especialista: 'Basalto' };
  fs2.writeFileSync(p2.join(pasta, 'XXX3.json'), JSON.stringify(conf));
  fs2.writeFileSync(p2.join(pasta, 'YYY3.json'), JSON.stringify(Object.assign({}, conf, { ticker: 'YYY3', abertaEm: '2026-11-01' })));
  const ant = { ativos: { XXX3: { estado: 'aberta-aguardando-especialista', abertaEm: '2026-12-29', conferencia: null }, YYY3: { estado: 'aberta-aguardando-especialista', abertaEm: '2026-12-29', conferencia: null } } };
  assert.deepEqual(juntarConferencias(ant, dir), ['XXX3']);
  assert.equal(ant.ativos.YYY3.conferencia, null, 'conferencia de outro ciclo nao vale');
  const m = mensagem({ tipo: 'abriu', ticker: 'XXX3', lucro12m: 0.168, cotacao12m: -0.162, janela: '4T25-3T26 x 4T24-3T25', conferencia: ant.ativos.XXX3.conferencia, folga: { ativoTetoPct: 3.5, ativoFolgaBRL: 134.06, ativoNoTeto: false, setor: 'Bancos', setorFolgaBRL: 423.56, setorNoTeto: false }, aviso: 'E so aviso.' });
  assert.match(m.titulo, /XXX3/); assert.match(m.corpo, /\+16,8%/); assert.match(m.corpo, /-16,2%/); assert.match(m.corpo, /OPORTUNIDADE/); assert.match(m.corpo, /Bancos/); assert.match(m.corpo, /so aviso/);
});
