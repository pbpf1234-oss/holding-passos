'use strict';
// CONFERENCIA AUTOMATICA (ordem do dono, 26/12/2026: "nao pode ter erro"): todo AVISO DE PROVENTO que a empresa/fundo publicou (comunicados/<T>.json: CVM IPE e Fundos.NET)
// precisa ter um evento correspondente em proventos_eventos.json. Falta de evento = aviso no ntfy (uma vez por documento) e saida 1.
// Causa que motivou isto: para ACOES os eventos vem da lista da B3, que atrasa dias; o RAD so enriquece evento que ja existe. BBDC3 (JCP complementar 16/12),
// SAPR4 (JCP 17/12) e BBSE3 (18/12) ficaram de fora e nada acusou. Explicacoes aceitas ficam em proventos_avisos_oficiais.json (pendentes / semEventoEsperado).
// Uso: node proventos_conferencia.js   (fora do GitHub Actions nao envia; PROVENTOS_CONF_ENVIAR=1 forca)  ·  PROVENTOS_CONF_DIAS=45 janela

const fs = require('fs'), path = require('path');
const semAcento = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const somaDias = (iso, n) => new Date(Date.parse(iso + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const difDias = (a, b) => Math.round((Date.parse(a + 'T12:00:00Z') - Date.parse(b + 'T12:00:00Z')) / 864e5);
const RE_PROV = /dividend|juros sobre (o )?capital|juros s\/ capital|\bjcp\b|provento|remuneracao aos acionistas|credito de juros|atribuicao de proventos/;
const RE_NAO = /data prevista|voto multiplo|indicacao de candidato|homologacao|rateio de sobras|orientacoes para investidores|bonificacao|desdobramento|recompra|aquisicao de acoes|assembleia/;

// o documento e um aviso de provento? ('acao' | 'fii')
function ehAvisoProvento(d, classe) {
  const cat = semAcento(d.categoria), tipo = semAcento(d.tipo), ass = semAcento(d.assunto), tt = `${tipo} ${ass}`;
  if (classe === 'fiis') return /^aviso aos cotistas/.test(cat) && /rendimentos e amortizacoes/.test(tipo);
  if (RE_NAO.test(tt) && !RE_PROV.test(tt)) return false;
  if (/^relatorio proventos/.test(cat)) return true;
  if (/^aviso aos acionistas/.test(cat)) return RE_PROV.test(tt) && !RE_NAO.test(tt);
  if (/^(fato relevante|comunicado ao mercado)/.test(cat)) return RE_PROV.test(tt) && !/recompra|aquisicao de acoes|projecoes/.test(tt);
  return false;
}

// evento cobre o documento?
function cobre(ev, d, classe) {
  if (!ev || ev.reserva || ev.situacao === 'substituido' || ev.situacao === 'cancelado') return false;
  const p = String(d.protocolo || '');
  if (p && ((ev.anuncio && String(ev.anuncio.protocolo) === p) || String(ev.link || '').includes('=' + p))) return true;
  if (classe === 'fiis') return !!ev.dataCom && Math.abs(difDias(ev.dataCom, d.dataReferencia && /^\d{4}-\d{2}-\d{2}$/.test(d.dataReferencia) ? d.dataReferencia : d.data)) <= 3;
  const w = /pagamento/.test(semAcento(d.assunto)) ? 60 : /^relatorio proventos/.test(semAcento(d.categoria)) ? 60 : 10;   // "data de pagamento" e Relatorio de Proventos podem sair semanas depois do ato
  if (ev.aprovadoEm && ev.aprovadoEm >= somaDias(d.data, -w) && ev.aprovadoEm <= somaDias(d.data, 1)) return true;
  return !!(ev.anuncio && ev.anuncio.em && Math.abs(difDias(ev.anuncio.em.slice(0, 10), d.data)) <= 2);
}

// comunicados: { TICKER: {documentos:[...]} } · ativos: [{ticker, classe, qtd}] · spec: proventos_avisos_oficiais.json
function conferir({ comunicados, eventos, ativos, spec, hoje, dias = 45 }) {
  const corte = somaDias(hoje, -dias), explic = new Map();
  for (const x of [...((spec && spec.pendentes) || []), ...((spec && spec.semEventoEsperado) || [])]) explic.set(`${x.ticker}|${x.protocolo}`, x);
  const faltas = [], explicados = [], cobertos = [];
  for (const a of ativos) {
    if (!(a.qtd > 0) || (a.classe !== 'acoes' && a.classe !== 'fiis')) continue;
    const docs = ((comunicados[a.ticker] || {}).documentos || []).filter(d => d.data >= corte && ehAvisoProvento(d, a.classe));
    const evs = eventos.filter(e => e.ticker === a.ticker);
    for (const d of docs) {
      const reg = { ticker: a.ticker, data: d.data, categoria: d.categoria, tipo: d.tipo, assunto: d.assunto, protocolo: d.protocolo, url: d.url };
      if (evs.some(e => cobre(e, d, a.classe))) cobertos.push(reg);
      else if (explic.has(`${a.ticker}|${d.protocolo}`)) explicados.push({ ...reg, motivo: explic.get(`${a.ticker}|${d.protocolo}`).motivo });
      else faltas.push(reg);
    }
  }
  return { faltas, explicados, cobertos };
}

function carregar(dir) {
  const L = (f, d) => { try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8').replace(/^﻿/, '')); } catch (e) { if (d !== undefined) return d; throw e; } };
  const dados = L('carteira_dados.json'), comunicados = {};
  for (const a of dados.ativos || []) if (a.qtd > 0 && (a.classe === 'acoes' || a.classe === 'fiis')) { try { comunicados[a.ticker] = L(`comunicados/${a.ticker}.json`); } catch (e) { /* sem arquivo: tratado abaixo */ } }
  return { dados, comunicados, eventos: L('proventos_eventos.json').eventos || [], spec: L('proventos_avisos_oficiais.json', {}) };
}

async function rodar(opt = {}) {
  const dir = opt.dir || __dirname, agora = opt.agora || new Date(), hoje = new Date(agora.getTime() - 3 * 36e5).toISOString().slice(0, 10), log = opt.log || console.log;
  const { dados, comunicados, eventos, spec } = carregar(dir);
  const semArquivo = (dados.ativos || []).filter(a => a.qtd > 0 && (a.classe === 'acoes' || a.classe === 'fiis') && !comunicados[a.ticker]).map(a => a.ticker);
  const r = conferir({ comunicados, eventos, ativos: dados.ativos || [], spec, hoje, dias: opt.dias || +process.env.PROVENTOS_CONF_DIAS || 45 });
  const arqSt = path.join(dir, 'proventos_conferencia_estado.json');
  let st = { versao: 1, alertados: {} }; try { st = JSON.parse(fs.readFileSync(arqSt, 'utf8')); } catch (e) { /* primeira vez */ }
  st.alertados = st.alertados || {};
  const enviarAtivo = opt.enviarAtivo != null ? opt.enviarAtivo : (process.env.PROVENTOS_CONF_ENVIAR === '1' || (!!process.env.GITHUB_ACTIONS && process.env.PROVENTOS_CONF_ENVIAR !== '0'));
  const novas = r.faltas.filter(f => !st.alertados[`${f.ticker}|${f.protocolo}`]);
  log(`conferencia: ${r.cobertos.length} aviso(s) cobertos, ${r.explicados.length} explicados, ${r.faltas.length} SEM EVENTO (${novas.length} novo(s))${semArquivo.length ? ' · sem comunicados/<T>.json: ' + semArquivo.join(',') : ''}`);
  for (const f of r.faltas) log(`  FALTA EVENTO: ${f.ticker} ${f.data} ${f.categoria} | ${f.assunto || f.tipo} (protocolo ${f.protocolo}) ${f.url}`);
  if (novas.length && enviarAtivo) {
    const enviar = opt.enviar || require('./resultados.js').enviarNtfyPadrao({ fetch: opt.fetch || globalThis.fetch, url: process.env.NTFY_URL || 'https://ntfy.sh/', topico: process.env.NTFY_TOPIC || 'holding-paulo-passos-9842' });
    for (const f of novas) st.alertados[`${f.ticker}|${f.protocolo}`] = agora.toISOString();   // reserva antes de avisar (nao repete)
    fs.writeFileSync(arqSt, JSON.stringify(st, null, 1) + '\n');
    if (opt.salvar) await opt.salvar('reserva');
    const corpo = ['Saiu aviso oficial de provento e o robo NAO tem o evento correspondente (a lista da B3 costuma atrasar):', '',
      ...novas.map(f => `- ${f.ticker} (${f.data.split('-').reverse().join('/')}): ${f.categoria}${f.assunto ? ' - ' + f.assunto : ''}\n  ${f.url}`), '',
      'O que fazer: ler o documento, registrar em proventos_avisos_oficiais.json e rodar node proventos_cadastrar.js (ou explicar em pendentes/semEventoEsperado).'].join('\n');
    try { await enviar(`Provento sem evento: ${[...new Set(novas.map(f => f.ticker))].join(', ')}`, corpo, { tags: 'warning', prioridade: 4, click: novas[0].url }); }
    catch (e) { for (const f of novas) delete st.alertados[`${f.ticker}|${f.protocolo}`]; fs.writeFileSync(arqSt, JSON.stringify(st, null, 1) + '\n'); throw e; }
  }
  return { ...r, semArquivo, novas };
}

module.exports = { conferir, ehAvisoProvento, cobre, rodar };
if (require.main === module) {
  const { execSync } = require('child_process');
  const salvar = process.env.PROVENTOS_SALVAR_CMD ? async f => { execSync(process.env.PROVENTOS_SALVAR_CMD, { stdio: 'inherit', env: { ...process.env, PROVENTOS_FASE: 'conferencia-' + f } }); } : null;
  rodar({ salvar }).then(r => { process.exitCode = r.faltas.length ? 1 : 0; }).catch(e => { console.error('ERRO conferencia:', e.message); process.exitCode = 2; });
}
