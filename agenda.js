'use strict';
// AGENDA DE EVENTOS (ordem do dono, 26/12/2026): aviso no celular ANTES de webcast, teleconferencia, entrevista, podcast, fala de gestor/executivo
// e fala do presidente do BC, com dia, hora, quem fala, onde e o link. Le agenda_eventos.json (escrito pelo Arauto/especialistas) e avisa pelo
// MESMO topico ntfy do robo de resultados. Estado em agenda_estado.json (nada se repete). Sem secret novo.
//  1) VESPERA: a partir das 18h (Brasilia) do dia anterior, um aviso por evento.
//  2) 1 H ANTES: de 75 min ate o inicio, um aviso por evento (se o evento so apareceu dentro dessa janela, so este sai).
//  3) Evento SEM HORA publicada (inicio = so a data): um aviso so, na vespera (ou no proprio dia se descoberto tarde), dizendo que a hora nao foi publicada.
//  4) Evento "realizado" com `resumo` gravado pelo especialista: o resumo completo vai ao celular UMA vez.
// Uso: node agenda.js  (fora do GitHub Actions = SIMULACAO: nao envia nem grava; AGENDA_ENVIAR=1 forca o envio; AGENDA_AGORA=<ISO> simula outro instante)

const fs = require('fs');
const path = require('path');

const ARQ_EV = 'agenda_eventos.json', ARQ_ST = 'agenda_estado.json';
const JANELA_H1_MIN = 75, HORA_VESPERA = 18, MAX_NTFY = 3600;
const TIPOS = { webcast: 'Webcast', teleconferencia: 'Teleconferência', entrevista: 'Entrevista', podcast: 'Podcast', gestor: 'Fala de gestor', visita: 'Visita/evento com investidores', bcb: 'Fala do Banco Central' };

const semAcento = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '');
const lerJson = (dir, f, d) => { try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8').replace(/^﻿/, '')); } catch (e) { if (d !== undefined) return d; throw e; } };
const gravarJson = (dir, f, o) => { const p = path.join(dir, f); fs.writeFileSync(p + '.tmp', JSON.stringify(o, null, 1) + '\n', 'utf8'); fs.renameSync(p + '.tmp', p); };
const https = u => { try { const x = new URL(String(u || '').trim()); return x.protocol === 'https:' ? x.href : null; } catch (e) { return null; } };
const brt = ms => new Date(ms - 3 * 36e5);                                   // Brasilia = UTC-3 fixo (sem horario de verao desde 2019)
const diaBRT = ms => brt(ms).toISOString().slice(0, 10);
const somaDias = (iso, n) => new Date(Date.parse(iso + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const dBR = iso => iso.split('-').reverse().join('/');
const SEM = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const diaSemana = iso => SEM[new Date(iso + 'T12:00:00Z').getUTCDay()];

// "2027-02-10T11:00:00-03:00" -> { ms, temHora:true, dia:'2027-02-10' (dia em Brasilia) } ; "2027-02-10" -> { ms: 00:00 Brasilia, temHora:false }
function quando(inicio) {
  const s = String(inicio || '').trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) { const ms = Date.parse(s + 'T00:00:00-03:00'); return isFinite(ms) && diaBRT(ms) === s ? { ms, temHora: false, dia: s } : null; }
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s)) {
    const ms = Date.parse(/(Z|[+-]\d{2}:?\d{2})$/.test(s) ? s : s + '-03:00');          // sem fuso informado = Brasilia
    return isFinite(ms) ? { ms, temHora: true, dia: diaBRT(ms) } : null;
  }
  return null;
}
const horaBRT = ms => brt(ms).toISOString().slice(11, 16);

// o que deve sair AGORA para um evento: devolve { fase: 'vespera'|'h1'|null, pularVespera }
function fase(ev, q, agoraMs, jaEnviado) {
  if (ev.status && ev.status !== 'agendado') return null;
  const vesperaIni = Date.parse(somaDias(q.dia, -1) + `T${String(HORA_VESPERA).padStart(2, '0')}:00:00-03:00`);
  if (!q.temHora) {                                              // so a data: vespera ate o fim do proprio dia
    const fim = Date.parse(somaDias(q.dia, 1) + 'T00:00:00-03:00');
    return !jaEnviado.vespera && agoraMs >= vesperaIni && agoraMs < fim ? { fase: 'vespera' } : null;
  }
  const h1Ini = q.ms - JANELA_H1_MIN * 60000;
  if (agoraMs >= q.ms) return null;                              // ja comecou
  if (agoraMs >= h1Ini) return jaEnviado.h1 ? null : { fase: 'h1', pularVespera: !jaEnviado.vespera };
  if (agoraMs >= vesperaIni) return jaEnviado.vespera ? null : { fase: 'vespera' };
  return null;
}

function textoEvento(ev, q, agoraMs, f) {
  const tipo = TIPOS[ev.tipo] || 'Evento', quem = ev.quem ? String(ev.quem).trim() : '';
  const link = https(ev.link), alvo = ev.ticker === 'MACRO' || !ev.ticker ? 'Macro' : ev.ticker;
  const hoje = diaBRT(agoraMs);
  const rel = q.dia === hoje ? 'HOJE' : q.dia === somaDias(hoje, 1) ? 'AMANHÃ' : `${diaSemana(q.dia)} ${dBR(q.dia).slice(0, 5)}`;
  let titulo, quandoTxt;
  if (q.temHora) {
    const falta = Math.max(1, Math.round((q.ms - agoraMs) / 60000));
    titulo = f === 'h1' ? `Em ${falta < 90 ? falta + ' min' : Math.round(falta / 60) + ' h'}: ${tipo} ${alvo} às ${horaBRT(q.ms)}` : `${rel[0] + rel.slice(1).toLowerCase()} ${horaBRT(q.ms)}: ${tipo} ${alvo}`;
    quandoTxt = `${diaSemana(q.dia)}, ${dBR(q.dia)} às ${horaBRT(q.ms)} (horário de Brasília)`;
  } else {
    titulo = `${rel === 'HOJE' ? 'Hoje' : rel === 'AMANHÃ' ? 'Amanhã' : rel}: ${tipo} ${alvo} (hora não publicada)`;
    quandoTxt = `${diaSemana(q.dia)}, ${dBR(q.dia)} — a hora NÃO foi publicada até agora; confira o link/fonte`;
  }
  const L = [ev.titulo ? String(ev.titulo).trim() : `${tipo} ${alvo}`, '', `Quando: ${quandoTxt}`];
  if (quem) L.push(`Quem fala: ${quem}`);
  if (ev.onde) L.push(`Onde: ${String(ev.onde).trim()}`);
  L.push(link ? `Link: ${link}` : 'Link: não informado');
  const fonte = https(ev.fonte) || (ev.fonte ? String(ev.fonte).trim() : ''); if (fonte && fonte !== link) L.push(`Fonte: ${fonte}`);
  return { titulo, corpo: L.join('\n'), click: link || https(ev.fonte) || undefined, prioridade: f === 'h1' ? 4 : undefined, tags: ev.tipo === 'bcb' ? 'bank' : 'calendar' };
}
function textoResumo(ev) {
  const r = typeof ev.resumo === 'string' ? ev.resumo : (ev.resumo && typeof ev.resumo.texto === 'string' ? ev.resumo.texto : '');
  const tipo = TIPOS[ev.tipo] || 'Evento', alvo = ev.ticker === 'MACRO' || !ev.ticker ? 'Macro' : ev.ticker;
  const q = quando(ev.inicio);
  const cab = [`${ev.titulo ? String(ev.titulo).trim() : tipo + ' ' + alvo}${q ? ' - ' + dBR(q.dia) : ''}`, ev.quem ? `Quem falou: ${String(ev.quem).trim()}` : null,
    https(ev.gravacao) ? `Gravação: ${https(ev.gravacao)}` : null, https(ev.transcricaoOficial) ? `Transcrição oficial: ${https(ev.transcricaoOficial)}` : null, ev.especialista ? `Resumo de: ${ev.especialista}` : null].filter(Boolean);
  const corpo = cab.join('\n') + '\n\n' + r.replace(/\*\*/g, '').trim();
  const partes = []; let resto = corpo;
  while (resto.length > MAX_NTFY && partes.length < 3) {                               // texto longo: ate 3 mensagens, cortando em fim de paragrafo/frase/espaco
    let c = Math.max(resto.lastIndexOf('\n\n', MAX_NTFY), resto.lastIndexOf('. ', MAX_NTFY) + 1, resto.lastIndexOf(' ', MAX_NTFY));
    if (c < MAX_NTFY / 2) c = MAX_NTFY;
    partes.push(resto.slice(0, c).trim()); resto = resto.slice(c).trim();
  }
  if (resto) partes.push(resto.length > MAX_NTFY ? resto.slice(0, MAX_NTFY - 1) + '…' : resto);
  return { vazio: !r.trim(), titulo: `Resumo: ${alvo} - ${TIPOS[ev.tipo] ? TIPOS[ev.tipo].toLowerCase() : 'evento'}${ev.titulo ? ' ' + String(ev.titulo).trim().slice(0, 60) : ''}`, partes, click: https(ev.transcricaoOficial) || https(ev.gravacao) || https(ev.link) || undefined };
}

async function rodar(opt = {}) {
  const dir = opt.dir || __dirname;
  const agora = opt.agora || new Date(), agoraMs = agora.getTime(), agoraISO = agora.toISOString();
  const enviarAtivo = opt.enviarAtivo != null ? opt.enviarAtivo : (process.env.AGENDA_ENVIAR === '1' || (!!process.env.GITHUB_ACTIONS && process.env.AGENDA_ENVIAR !== '0'));
  const R = opt.enviar ? null : require('./resultados.js');
  const enviar = opt.enviar || R.enviarNtfyPadrao({ fetch: opt.fetch || globalThis.fetch, url: process.env.NTFY_URL || 'https://ntfy.sh/', topico: process.env.NTFY_TOPIC || 'holding-paulo-passos-9842' });
  const log = opt.log || console.log;

  const ag = lerJson(dir, ARQ_EV, null);
  if (!ag || !Array.isArray(ag.eventos)) { log('agenda: sem agenda_eventos.json (nada a avisar)'); return { avisos: 0, msgs: [], invalidos: [], semArquivo: true }; }
  const st = lerJson(dir, ARQ_ST, { versao: 1, eventos: {} }); st.eventos = st.eventos || {};
  const invalidos = [], vistos = new Set(), msgs = [];

  for (const ev of ag.eventos) {
    if (!ev || !ev.id || vistos.has(ev.id)) { if (ev && ev.id) invalidos.push(`${ev.id}: id repetido`); else invalidos.push('evento sem id'); continue; }
    vistos.add(ev.id);
    const q = quando(ev.inicio);
    if (!q) { invalidos.push(`${ev.id}: inicio invalido (${ev.inicio})`); continue; }
    const e = st.eventos[ev.id] || {};                                   // so entra no estado quando algo e marcado (sem commit a toa)
    const f = fase(ev, q, agoraMs, e);
    if (f) msgs.push({ id: ev.id, marca: f.fase, pular: f.pularVespera, ...textoEvento(ev, q, agoraMs, f.fase) });
    if (ev.status === 'realizado' && ev.resumo && !e.resumo) {
      const r = textoResumo(ev);
      if (r.vazio) invalidos.push(`${ev.id}: resumo vazio`);
      else r.partes.forEach((p, i) => msgs.push({ id: ev.id, marca: i === 0 ? 'resumo' : null, titulo: r.titulo + (r.partes.length > 1 ? ` (${i + 1}/${r.partes.length})` : ''), corpo: p, click: r.click, tags: 'memo' }));
    }
  }
  for (const id of Object.keys(st.eventos)) {                          // limpa estado de evento que saiu da agenda ha mais de 90 dias
    if (vistos.has(id)) continue; const v = Object.values(st.eventos[id]).filter(x => /^\d{4}-/.test(x)).sort().pop();
    if (!v || Date.parse(v) < agoraMs - 90 * 864e5) delete st.eventos[id];
  }

  const res = { avisos: msgs.length, msgs, invalidos, st };
  if (!enviarAtivo) { for (const m of msgs) log(`\n[SIMULACAO] ${m.titulo}\n${m.corpo}\n→ ${m.click || '(sem link)'}`); log(`\nSIMULACAO: ${msgs.length} aviso(s)${invalidos.length ? ', dados invalidos: ' + invalidos.join(' | ') : ''}`); return res; }

  // reserva ANTES de enviar (se o push falhar, nao envia); se o envio falhar de verdade, desmarca para tentar de novo na proxima rodada
  if (!msgs.length) { log(`agenda: nada a avisar agora (${ag.eventos.length} evento(s))${invalidos.length ? ' · dados invalidos: ' + invalidos.join(' | ') : ''}`); return res; }
  for (const m of msgs) { const e = st.eventos[m.id] = st.eventos[m.id] || {}; if (m.pular && !e.vespera) e.vespera = 'pulado: evento apareceu dentro da janela de 1 h'; if (m.marca) e[m.marca] = agoraISO; }
  st.atualizadoEm = agoraISO;
  gravarJson(dir, ARQ_ST, st);
  if (opt.salvar) await opt.salvar('reserva');
  const falhas = [];
  for (const m of msgs) {
    try { await enviar(m.titulo, m.corpo, { click: m.click, tags: m.tags, prioridade: m.prioridade }); }
    catch (e) { falhas.push(`${m.id}: ${e.message}`); if (m.marca) delete st.eventos[m.id][m.marca]; }
  }
  gravarJson(dir, ARQ_ST, st);
  res.falhas = falhas;
  log(`agenda: ${msgs.length} aviso(s), ${falhas.length} falha(s)${falhas.length ? ': ' + falhas.join(' | ') : ''}${invalidos.length ? ' · dados invalidos: ' + invalidos.join(' | ') : ''}`);
  return res;
}

module.exports = { rodar, quando, fase, textoEvento, textoResumo, TIPOS };

if (require.main === module) {
  const { execSync } = require('child_process');
  const salvar = process.env.AGENDA_SALVAR_CMD ? async f => { execSync(process.env.AGENDA_SALVAR_CMD, { stdio: 'inherit', env: { ...process.env, RESULTADOS_FASE: 'agenda-' + f } }); } : null;
  rodar({ salvar, agora: process.env.AGENDA_AGORA ? new Date(process.env.AGENDA_AGORA) : undefined })
    .then(r => { if (r.falhas && r.falhas.length) process.exitCode = 1; })
    .catch(e => { console.error('ERRO agenda:', e.stack || e.message); process.exitCode = 1; });
}
