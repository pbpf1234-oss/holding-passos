'use strict';
// agenda.js: avisos de eventos (webcast, entrevista, podcast, BC) na vespera e ~1 h antes, sem repetir; resumo do especialista uma vez. Sem rede real.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs'), os = require('os'), path = require('path');
const A = require('../agenda.js');

const ev = (o) => ({ id: 'KLBN4-20270210-webcast', ticker: 'KLBN4', tipo: 'webcast', quem: 'Cristiano Teixeira, CEO', titulo: 'Webcast de resultados 4T26', inicio: '2027-02-10T11:00:00-03:00',
  onde: 'Zoom (RI)', link: 'https://ri.klabin.com.br/webcast', fonte: 'https://ri.klabin.com.br/agenda', status: 'agendado', resumo: null, ...o });
function pasta(eventos, estado) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-'));
  fs.writeFileSync(path.join(d, 'agenda_eventos.json'), JSON.stringify({ atualizadoEm: '2027-02-01T00:00:00Z', eventos }));
  if (estado) fs.writeFileSync(path.join(d, 'agenda_estado.json'), JSON.stringify(estado));
  return d;
}
const emiss = [];
function run(dir, iso, extra = {}) {
  const enviados = [];
  return A.rodar({ dir, agora: new Date(iso), enviarAtivo: true, log: () => {}, enviar: async (t, c, x) => { if (extra.falha) throw new Error('ntfy HTTP 500'); enviados.push({ t, c, ...x }); }, salvar: extra.salvar, ...extra.opt }).then(r => ({ r, enviados }));
}
const st = dir => JSON.parse(fs.readFileSync(path.join(dir, 'agenda_estado.json'), 'utf8'));

test('[AG-01] quando(): fuso -03:00, outro fuso convertido para Brasilia, so data, invalido', () => {
  const a = A.quando('2027-02-10T11:00:00-03:00'); assert.deepEqual([a.temHora, a.dia, a.ms], [true, '2027-02-10', Date.parse('2027-02-10T14:00:00Z')]);
  const b = A.quando('2027-02-10T09:30:00-05:00'); assert.equal(b.ms, Date.parse('2027-02-10T14:30:00Z'));   // Nova York 09:30 = 11:30 em Brasilia
  const c = A.quando('2027-02-10T01:00:00Z'); assert.equal(c.dia, '2027-02-09');                              // 22h do dia 9 em Brasilia
  assert.deepEqual([A.quando('2027-02-10').temHora, A.quando('2027-02-10').dia], [false, '2027-02-10']);
  assert.equal(A.quando('amanha'), null); assert.equal(A.quando('2027-13-45'), null); assert.equal(A.quando(''), null);
});

test('[AG-02] vespera as 18h (nada antes) -> ~1 h antes (prioridade alta) -> nada depois; nunca repete', async () => {
  const dir = pasta([ev()]);
  assert.equal((await run(dir, '2027-02-09T20:59:00Z')).enviados.length, 0, '17h59: ainda nao');
  const v = (await run(dir, '2027-02-09T21:00:00Z')).enviados; assert.equal(v.length, 1);
  assert.match(v[0].t, /^Amanhã 11:00: Webcast KLBN4/); assert.match(v[0].c, /quarta, 10\/02\/2027 às 11:00 \(horário de Brasília\)/);
  assert.match(v[0].c, /Quem fala: Cristiano Teixeira, CEO/); assert.match(v[0].c, /Onde: Zoom \(RI\)/); assert.match(v[0].c, /Link: https:\/\/ri\.klabin\.com\.br\/webcast/);
  assert.equal(v[0].click, 'https://ri.klabin.com.br/webcast'); assert.equal(v[0].prioridade, undefined);
  assert.equal((await run(dir, '2027-02-09T23:30:00Z')).enviados.length, 0, 'nao repete a vespera');
  assert.equal((await run(dir, '2027-02-10T12:44:00Z')).enviados.length, 0, '76 min antes: fora da janela');
  const h = (await run(dir, '2027-02-10T12:50:00Z')).enviados; assert.equal(h.length, 1);       // 09:50 Brasilia = 70 min antes
  assert.match(h[0].t, /^Em 70 min: Webcast KLBN4 às 11:00/); assert.equal(h[0].prioridade, 4);
  assert.equal((await run(dir, '2027-02-10T13:10:00Z')).enviados.length, 0, 'nao repete o de 1 h');
  assert.equal((await run(dir, '2027-02-10T14:00:00Z')).enviados.length, 0, 'depois do inicio nada');
  const s = st(dir).eventos['KLBN4-20270210-webcast']; assert.ok(s.vespera && s.h1);
});

test('[AG-03] evento que so apareceu dentro da janela de 1 h: sai so o de 1 h (sem vespera atrasada)', async () => {
  const dir = pasta([ev()]);
  const x = (await run(dir, '2027-02-10T13:00:00Z')).enviados; assert.equal(x.length, 1); assert.match(x[0].t, /^Em 60 min/);
  assert.equal((await run(dir, '2027-02-10T13:20:00Z')).enviados.length, 0);
  assert.match(st(dir).eventos['KLBN4-20270210-webcast'].vespera, /pulado/);
});

test('[AG-04] evento sem hora: UM aviso na vespera dizendo que a hora nao foi publicada; no dia nao repete; descoberto tarde avisa uma vez', async () => {
  const dir = pasta([ev({ id: 'ITSA4-20270210-podcast', ticker: 'ITSA4', tipo: 'podcast', inicio: '2027-02-10', quem: 'Milton Maluhy, CEO', onde: 'Spotify' })]);
  assert.equal((await run(dir, '2027-02-09T20:59:00Z')).enviados.length, 0);
  const v = (await run(dir, '2027-02-09T21:05:00Z')).enviados; assert.equal(v.length, 1);
  assert.match(v[0].t, /^Amanhã: Podcast ITSA4 \(hora não publicada\)/); assert.match(v[0].c, /hora NÃO foi publicada/); assert.ok(!/às \d\d:\d\d/.test(v[0].c));
  assert.equal((await run(dir, '2027-02-10T11:00:00Z')).enviados.length, 0); assert.equal((await run(dir, '2027-02-10T14:30:00Z')).enviados.length, 0);
  const tarde = pasta([ev({ inicio: '2027-02-10' })]); const t = (await run(tarde, '2027-02-10T12:00:00Z')).enviados;
  assert.equal(t.length, 1); assert.match(t[0].t, /^Hoje: Webcast KLBN4/); assert.equal((await run(tarde, '2027-02-10T13:00:00Z')).enviados.length, 0);
  assert.equal((await run(pasta([ev({ inicio: '2027-02-10' })]), '2027-02-11T12:00:00Z')).enviados.length, 0, 'dia seguinte: perdeu, nao avisa');
});

test('[AG-05] evento realizado com resumo: resumo completo UMA vez (com gravacao e transcricao); sem resumo ou agendado nao manda', async () => {
  const e1 = ev({ status: 'realizado', gravacao: 'https://youtu.be/abc', transcricaoOficial: 'https://ri.klabin.com.br/t.pdf', especialista: 'papel-celulose', resumo: '**Ponto 1:** EBITDA recorde.\n\nPonto 2: guidance mantido.' });
  const dir = pasta([e1, ev({ id: 'X-1', status: 'realizado', resumo: null }), ev({ id: 'X-2', inicio: '2027-03-01T11:00:00-03:00', resumo: 'nao deveria sair (nao realizado)' })]);
  const r = (await run(dir, '2027-02-10T20:00:00Z')).enviados; assert.equal(r.length, 1);
  assert.match(r[0].t, /^Resumo: KLBN4 - webcast/); assert.match(r[0].c, /EBITDA recorde/); assert.ok(!/\*\*/.test(r[0].c));
  assert.match(r[0].c, /Gravação: https:\/\/youtu\.be\/abc/); assert.match(r[0].c, /Transcrição oficial: https:\/\/ri\.klabin\.com\.br\/t\.pdf/); assert.equal(r[0].click, 'https://ri.klabin.com.br/t.pdf');
  assert.equal((await run(dir, '2027-02-10T21:00:00Z')).enviados.length, 0, 'uma vez so');
  const longo = pasta([ev({ status: 'realizado', resumo: ('Frase longa do resumo com numeros 123. ').repeat(250) })]);
  const p = (await run(longo, '2027-02-10T20:00:00Z')).enviados; assert.ok(p.length >= 2 && p.length <= 3); assert.ok(p.every(x => x.c.length <= 3600)); assert.match(p[0].t, /\(1\/\d\)$/);
});

test('[AG-06] fala do BC (MACRO) em outro fuso e link http descartado', async () => {
  const dir = pasta([ev({ id: 'MACRO-20270210-bcb', ticker: 'MACRO', tipo: 'bcb', quem: 'Presidente do Banco Central', inicio: '2027-02-10T10:00:00-05:00', link: 'http://bcb.gov.br/ao-vivo', fonte: 'https://www.bcb.gov.br/agenda' })]);
  const x = (await run(dir, '2027-02-09T21:00:00Z')).enviados[0];
  assert.match(x.t, /^Amanhã 12:00: Fala do Banco Central Macro/); assert.match(x.c, /Link: não informado/); assert.match(x.c, /Fonte: https:\/\/www\.bcb\.gov\.br\/agenda/); assert.equal(x.click, 'https://www.bcb.gov.br/agenda'); assert.equal(x.tags, 'bank');
});

test('[AG-07] estado e gravado/reservado ANTES do envio; envio que falha desmarca para tentar na proxima rodada', async () => {
  const dir = pasta([ev()]); let reservouAntes = null;
  const ordem = []; const salvar = async fase => { ordem.push('salvar:' + fase); reservouAntes = fs.existsSync(path.join(dir, 'agenda_estado.json')) && !!st(dir).eventos['KLBN4-20270210-webcast'].vespera; };
  await run(dir, '2027-02-09T21:00:00Z', { salvar }); assert.deepEqual(ordem, ['salvar:reserva']); assert.equal(reservouAntes, true);
  const dir2 = pasta([ev()]); const r = await run(dir2, '2027-02-09T21:00:00Z', { falha: true });
  assert.equal(r.r.falhas.length, 1); assert.ok(!(st(dir2).eventos['KLBN4-20270210-webcast'] || {}).vespera);
  assert.equal((await run(dir2, '2027-02-09T21:30:00Z')).enviados.length, 1, 'reenvia na proxima rodada');
});

test('[AG-08] dados ruins nao derrubam: sem arquivo, id repetido, inicio invalido; rodada sem aviso nao grava estado', async () => {
  const vazio = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-')); assert.equal((await run(vazio, '2027-02-09T21:00:00Z')).r.semArquivo, true);
  const dir = pasta([ev(), ev(), ev({ id: 'B-1', inicio: 'em breve' }), { ticker: 'X' }]);
  const { r, enviados } = await run(dir, '2027-02-09T21:00:00Z'); assert.equal(enviados.length, 1); assert.equal(r.invalidos.length, 3);
  const dir3 = pasta([ev()]); await run(dir3, '2027-01-01T12:00:00Z'); assert.ok(!fs.existsSync(path.join(dir3, 'agenda_estado.json')), 'sem aviso, sem commit a toa');
});

test('[AG-09] simulacao (enviarAtivo=false) nao envia nem grava', async () => {
  const dir = pasta([ev()]); const out = [];
  const r = await A.rodar({ dir, agora: new Date('2027-02-09T21:00:00Z'), enviarAtivo: false, enviar: async () => { throw new Error('nao deveria enviar'); }, log: m => out.push(m) });
  assert.equal(r.avisos, 1); assert.ok(!fs.existsSync(path.join(dir, 'agenda_estado.json'))); assert.ok(out.join('\n').includes('SIMULACAO'));
});
