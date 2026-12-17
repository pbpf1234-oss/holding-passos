'use strict';
// Testes das funções puras da Central de proventos do app (bloco <PROV-PURO> de app.js) + guardas estáticas do app/sw.
// Rodar: node --test testes/     Sem rede, sem DOM, sem ntfy.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const PR = require('../proventos_regras.js');

const RAIZ = path.join(__dirname, '..');
const APP = fs.readFileSync(path.join(RAIZ, 'app.js'), 'utf8');
const SW = fs.readFileSync(path.join(RAIZ, 'sw.js'), 'utf8');
const HTML = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const ini = APP.indexOf('// <PROV-PURO>'), fim = APP.indexOf('// </PROV-PURO>');
assert.ok(ini > 0 && fim > ini, 'bloco <PROV-PURO> nao encontrado em app.js');
const NOMES = ['revisaoEv', 'relevante', 'lidaEv', 'situacaoPag', 'categoriaEv', 'ordemEv', 'filtrarEventos', 'migracaoLidas', 'agendaEventos',
  'conferirEventos', 'pagConfirmados', 'textoAvisoPagamento', 'statusMonitor', 'diaMenos', 'nomeTipo', 'unidadeEv'];
const F = new Function('PR', APP.slice(ini, fim) + '\nreturn {' + NOMES.join(',') + '};')(PR);

const BR = s => new Date(s + '-03:00');
const AGORA = BR('2026-12-09T15:00:00');          // quarta-feira, 15h em Brasilia
const ev = (o = {}) => ({
  chave: 'id:BRXXXX|DIVIDENDO|2026-12-01|2026-12-05|1', ticker: 'WEGE3', classeAtivo: 'acoes', tipo: 'DIVIDENDO', valor: 0.123456,
  dataCom: '2026-12-12', anuncio: { em: '2026-12-09T09:30:00-03:00', horaConfirmada: true, fonte: 'CVM RAD' },
  pagamento: { tipo: 'confirmado', data: '2026-12-20' }, situacao: 'aprovado', classe: 'novo', detectadoEm: '2026-12-09T12:40:00.000Z', ...o
});
const held = new Set(['WEGE3', 'HGLG11']);

test('revisao muda com pagamento/valor/situacao e respeita ev.revisao do robo', () => {
  const a = ev(), r = F.revisaoEv(a);
  assert.equal(F.revisaoEv(ev()), r);
  assert.notEqual(F.revisaoEv(ev({ pagamento: { tipo: 'ate', data: '2026-12-20' } })), r);
  assert.notEqual(F.revisaoEv(ev({ valor: 0.123457 })), r);
  assert.notEqual(F.revisaoEv(ev({ situacao: 'cancelado' })), r);
  assert.equal(F.revisaoEv(ev({ revisao: 'abc' })), 'abc');
  assert.equal(F.revisaoEv(ev({ detectadoEm: '2027-01-01T00:00:00Z' })), r, 'deteccao nao e revisao');
});

test('categoria: hoje / ontem / novo / anuncio antigo nao e novidade', () => {
  assert.equal(F.categoriaEv(ev(), AGORA).rotulo, 'Hoje');
  assert.equal(F.categoriaEv(ev({ anuncio: { em: '2026-12-08T22:00:00-03:00' } }), AGORA).rotulo, 'Ontem');
  assert.equal(F.categoriaEv(ev({ anuncio: { em: '2026-12-06T10:00:00-03:00' } }), AGORA).cod, 'novo');
  const velho = F.categoriaEv(ev({ anuncio: { em: '2026-11-20T10:00:00-03:00' } }), AGORA);
  assert.equal(velho.cod, 'anuncio'); assert.notEqual(velho.rotulo, 'Novo');
  // anuncio noturno em UTC do dia seguinte continua "ontem" em Brasilia
  assert.equal(F.categoriaEv(ev({ anuncio: { em: '2026-12-09T01:00:00Z' } }), AGORA).rotulo, 'Ontem');
});

test('categoria: atraso, historico, atualizacao, confirmacao, cancelamento, sem data oficial', () => {
  assert.equal(F.categoriaEv(ev({ classe: 'atrasado' }), AGORA).rotulo, 'Identificado com atraso');
  assert.equal(F.categoriaEv(ev({ classe: 'historico' }), AGORA).cod, 'historico');
  const h = m => ({ historico: [{ em: '2026-12-09T14:00:00-03:00', mudancas: m }] });
  assert.equal(F.categoriaEv(ev({ classe: 'historico', ...h([{ campo: 'valor', tipo: 'correcao' }]) }), AGORA).cod, 'atualizacao');
  assert.equal(F.categoriaEv(ev(h([{ campo: 'pagamento', tipo: 'confirmacao_pagamento' }])), AGORA).cod, 'confirmacao');
  assert.equal(F.categoriaEv(ev({ situacao: 'cancelado' }), AGORA).cod, 'cancelamento');
  assert.equal(F.categoriaEv(ev({ classe: 'sem_data_oficial', anuncio: null }), AGORA).cod, 'sem_data');
  assert.equal(F.categoriaEv(ev({ anuncio: { em: '2026-12-31T10:00:00-03:00' } }), AGORA).cod, 'sem_data', 'anuncio no futuro nao vira noticia');
});

test('ordem pela data OFICIAL do anuncio (nao pela deteccao); sem data oficial no fim', () => {
  const a = ev({ chave: 'a', ticker: 'A', anuncio: { em: '2026-12-01T10:00:00-03:00' }, detectadoEm: '2026-12-09T17:00:00Z' });
  const b = ev({ chave: 'b', ticker: 'B', anuncio: { em: '2026-12-08T19:00:00-03:00' }, detectadoEm: '2026-12-08T22:30:00Z' });
  const c = ev({ chave: 'c', ticker: 'C', anuncio: null, classe: 'sem_data_oficial' });
  const d = ev({ chave: 'd', ticker: 'D', anuncio: { em: '2026-12-08' } });   // so o dia
  const out = F.filtrarEventos([a, c, d, b], {}, {}, AGORA).map(x => x.chave);
  assert.deepEqual(out, ['b', 'd', 'a', 'c']);
});

test('filtros: ativo, tipo, situacao do pagamento, periodo, lidas', () => {
  const a = ev({ chave: 'a' }), b = ev({ chave: 'b', ticker: 'HGLG11', classeAtivo: 'fiis', tipo: 'RENDIMENTO', pagamento: { tipo: 'ate', data: '2027-01-15' } });
  const c = ev({ chave: 'c', tipo: 'JRS CAP PROPRIO', anuncio: { em: '2026-06-01T10:00:00-03:00' }, classe: 'historico' });
  const L = { a: F.revisaoEv(a) };
  const k = f => F.filtrarEventos([a, b, c], f, L, AGORA).map(x => x.chave).sort();
  assert.deepEqual(k({ tk: 'HGLG11' }), ['b']);
  assert.deepEqual(k({ tipo: 'JCP' }), ['c'], 'rotulo B3 "JRS CAP PROPRIO" e JCP');
  assert.deepEqual(k({ pag: 'ate' }), ['b']);
  assert.deepEqual(k({ per: '30' }), ['a', 'b']);
  assert.deepEqual(k({ lida: 'nao' }), ['b'], 'historico silencioso nao conta como nao lido');
  assert.deepEqual(k({ lida: 'sim' }), ['a', 'c']);
});

test('lida por chave + revisao: atualizacao volta a ficar nao lida', () => {
  const a = ev(), L = { [a.chave]: F.revisaoEv(a) };
  assert.equal(F.lidaEv(a, L), true);
  const a2 = ev({ pagamento: { tipo: 'confirmado', data: '2026-12-22' }, historico: [{ em: '2026-12-09T14:00:00-03:00', mudancas: [{ campo: 'pagamento', tipo: 'alteracao_pagamento' }] }] });
  assert.equal(F.lidaEv(a2, L), false);
  assert.equal(F.lidaEv(ev({ classe: 'historico' }), {}), true);
});

test('migracao: historico vira lido em silencio; so novo/atrasado/atualizacao dos ultimos 3 dias fica nao lido', () => {
  const evs = [
    ev({ chave: 'novo', detectadoEm: '2026-12-09T12:00:00Z' }),
    ev({ chave: 'atr', classe: 'atrasado', detectadoEm: '2026-12-08T12:00:00Z' }),
    ev({ chave: 'novoVelho', detectadoEm: '2026-11-20T12:00:00Z' }),
    ev({ chave: 'hist', classe: 'historico', detectadoEm: '2026-12-09T12:00:00Z' }),
    ev({ chave: 'upd', classe: 'historico', detectadoEm: '2026-10-01T12:00:00Z', atualizadoEm: '2026-12-09T13:00:00Z', historico: [{ em: '2026-12-09T13:00:00Z', mudancas: [{ tipo: 'confirmacao_pagamento' }] }] }),
    ev({ chave: 'futuro', detectadoEm: '2027-03-01T12:00:00Z' })
  ];
  const r = F.migracaoLidas(evs, AGORA);
  assert.equal(r.novos, 3); assert.equal(r.historicos, 3);
  assert.deepEqual(Object.keys(r.lidas).sort(), ['futuro', 'hist', 'novoVelho']);
});

test('lembrete de pagamento: so pagamento CONFIRMADO, de ativo em carteira, nao cancelado/pago', () => {
  const evs = [
    ev({ chave: 'ok', pagamento: { tipo: 'confirmado', data: '2026-12-09' } }),
    ev({ chave: 'ate', pagamento: { tipo: 'ate', data: '2026-12-09' } }),
    ev({ chave: 'inf', pagamento: { tipo: 'informado', data: '2026-12-09' } }),
    ev({ chave: 'prev', pagamento: { tipo: 'previsao', mes: '2026-12' } }),
    ev({ chave: 'canc', situacao: 'cancelado', pagamento: { tipo: 'confirmado', data: '2026-12-09' } }),
    ev({ chave: 'fora', ticker: 'PETR4', pagamento: { tipo: 'confirmado', data: '2026-12-09' } })
  ];
  assert.deepEqual(F.pagConfirmados(evs, held, '2026-12-09', '2026-12-09').map(x => x.chave), ['ok']);
});

test('texto do lembrete: valor por acao/cota, sem total, sem anualizar, prazo correto no dia', () => {
  const t = F.textoAvisoPagamento(ev({ pagamento: { tipo: 'confirmado', data: '2026-12-09' } }), '2026-12-09');
  assert.match(t.corpo, /\(hoje\)/);
  assert.match(t.corpo, /R\$ 0,123456 por ação/);
  assert.doesNotMatch(t.titulo + t.corpo, /total|receber|a\.a\.|faltam|em \d+ dia/i);
  const f = F.textoAvisoPagamento(ev({ ticker: 'HGLG11', classeAtivo: 'fiis', tipo: 'RENDIMENTO', valor: 1.1 }), '2026-12-09');
  assert.match(f.corpo, /por cota/);
});

test('agenda: futuro confirmado/ate/previsao; passado, cancelado e fora da carteira saem; "ate" nunca vira data confirmada', () => {
  const evs = [
    ev({ chave: 'c', pagamento: { tipo: 'confirmado', data: '2026-12-20' } }),
    ev({ chave: 'a', pagamento: { tipo: 'ate', data: '2027-06-30' } }),
    ev({ chave: 'p', pagamento: { tipo: 'previsao', mes: '2027-01' } }),
    ev({ chave: 'i', pagamento: { tipo: 'indefinido' } }),
    ev({ chave: 'iv', pagamento: { tipo: 'indefinido' }, anuncio: { em: '2025-01-10T10:00:00-03:00' }, dataCom: '2025-01-15' }),
    ev({ chave: 'x', pagamento: { tipo: 'confirmado', data: '2026-12-01' } }),
    ev({ chave: 'k', situacao: 'cancelado' }),
    ev({ chave: 'f', ticker: 'PETR4' })
  ];
  const ag = F.agendaEventos(evs, held, AGORA);
  assert.deepEqual(ag.map(x => x.chave), ['c', 'p', 'a', 'i']);
  const txt = PR.textoPagamento(ag.find(x => x.chave === 'a'), '2026-12-09').join(' ');
  assert.match(txt, /ate 30\/06\/2027/); assert.doesNotMatch(txt, /faltam|confirmado/i);
});

test('conferencia: pagamentos ja passados (60 dias) com data confirmada/informada ou pagos', () => {
  const evs = [
    ev({ chave: 'c', pagamento: { tipo: 'confirmado', data: '2026-12-01' } }),
    ev({ chave: 'a', pagamento: { tipo: 'ate', data: '2026-12-01' } }),
    ev({ chave: 'v', pagamento: { tipo: 'confirmado', data: '2026-09-01' } }),
    ev({ chave: 'h', pagamento: { tipo: 'confirmado', data: '2026-12-09' } })
  ];
  assert.deepEqual(F.conferirEventos(evs, held, AGORA).map(x => x.chave), ['c']);
});

test('status do robo: arquivo, atraso > 2h em horario util, inativo > 26h, prazo da proxima execucao, campos ausentes', () => {
  const sd = (o = {}) => ({ status: 'atualizado', ultimaExecucao: '2026-12-09T14:30:00-03:00', ...o });
  assert.equal(F.statusMonitor(null, AGORA).rotulo, 'Monitoramento ainda não publicado');
  assert.equal(F.statusMonitor(sd(), AGORA).rotulo, 'Atualizado nas fontes monitoradas');
  assert.equal(F.statusMonitor(sd({ status: 'parcial' }), AGORA).rotulo, 'Parcialmente atualizado');
  assert.equal(F.statusMonitor(sd({ status: 'falha' }), AGORA).rotulo, 'Falha de sincronização');
  assert.equal(F.statusMonitor(sd({ status: 'fonte_indisponivel' }), AGORA).rotulo, 'Fonte indisponível');
  const atr = F.statusMonitor(sd({ ultimaExecucao: '2026-12-09T11:00:00-03:00' }), AGORA);
  assert.equal(atr.cod, 'atrasado'); assert.equal(atr.ajustado, true);
  assert.equal(F.statusMonitor(sd({ ultimaExecucao: '2026-12-08T10:00:00-03:00' }), AGORA).rotulo, 'Robô inativo');
  // proxima execucao ainda nao chegou: sem alarme falso (ex.: fim de semana)
  assert.equal(F.statusMonitor(sd({ ultimaExecucao: '2026-12-08T10:00:00-03:00', proximaExecucaoPrevista: '2026-12-09T15:30:00-03:00' }), AGORA).cod, 'atualizado');
  // sabado 12h, ultima execucao 5h antes: nao e horario util, nao marca atraso
  assert.equal(F.statusMonitor(sd({ ultimaExecucao: '2026-12-12T07:00:00-03:00' }), BR('2026-12-12T12:00:00')).cod, 'atualizado');
  // quarta 23h30: fora da janela 9h-23h
  assert.equal(F.statusMonitor(sd({ ultimaExecucao: '2026-12-09T20:00:00-03:00' }), BR('2026-12-09T23:30:00')).cod, 'atualizado');
  const semNada = F.statusMonitor({}, AGORA);
  assert.equal(semNada.rotulo, '—'); assert.equal(semNada.idadeH, null);
});

test('guardas estaticas: app sem JCP 0,85, sem x12, sem aviso "an-"/"p-", sem total no aviso; sw e index carregam as regras', () => {
  assert.doesNotMatch(APP, /0\.85\s*:\s*1|líquido de 15%|líq\. 15% IR/);
  assert.doesNotMatch(APP, /y \* 12|yc \* 12|\/ meses \* 12/);
  assert.doesNotMatch(APP, /id = 'an-'|id: 'p-' \+/);
  assert.doesNotMatch(APP, /Provisionado'|st: 'Provisionado'/);
  assert.doesNotMatch(APP, /previsto: items/);
  assert.match(SW, /'proventos_regras\.js'/);
  assert.match(SW, /proventos_eventos\.json/);
  assert.doesNotMatch(SW, /al\.slice\(0, 3\)\.join/, 'periodic sync antigo (textos congelados) removido');
  assert.ok(HTML.indexOf('proventos_regras.js') > 0 && HTML.indexOf('proventos_regras.js') < HTML.indexOf('src="app.js"'));
  assert.doesNotMatch(SW, /Ã|â€/, 'sw sem mojibake');
});
