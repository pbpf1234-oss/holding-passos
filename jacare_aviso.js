'use strict';
/* jacare_aviso.js - aviso de boca de jacare no celular (pedido do dono, 29/12/2026: "Sim, quero o aviso"). CEO.
 * 1) junta as conferencias dos especialistas (pareceres/especialistas/jacare/<TICKER>.json, gravadas pelo robo das 18h30) ao jacare.json anterior;
 * 2) roda a triagem sem IA (jacare_triagem.js -> MotorAporte.avaliarJacare, a MESMA regra do motor de aporte) e grava jacare.json;
 * 3) com JACARE_ENVIAR=1: salva (JACARE_SALVAR_CMD = commit + push) ANTES de avisar e manda cada evento novo (abriu conferida / fechou)
 *    no aviso do app (Web Push) e no ntfy. Se salvar falhar, nao avisa (melhor faltar do que repetir). Fora disso = SIMULACAO (so mostra).
 * Conferencia (um arquivo por ativo): { "ticker", "abertaEm" (a do ciclo em jacare.json), "veredito": "oportunidade"|"armadilha",
 *   "porque" (2-4 frases), "fontes": ["link oficial com pagina"], "cabeNasTravas": true|false, "especialista", "data" }
 * E so aviso: nenhuma ordem, nao muda metas, tetos nem o motor.
 */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const T = require('./jacare_triagem.js');
const R = __dirname, APP = 'https://pbpf1234-oss.github.io/holding-passos/';
const ler = (f, pad) => { try { return JSON.parse(fs.readFileSync(path.join(R, f), 'utf8').replace(/^﻿/, '')); } catch (e) { return pad; } };
const pct = v => v == null ? 'sem dado' : (v > 0 ? '+' : '') + (v * 100).toFixed(1).replace('.', ',') + '%';
const brl = v => 'R$ ' + Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// conferencias gravadas pelos especialistas: so valem para o ciclo aberto (mesmo abertaEm)
function juntarConferencias(anterior, dir) {
  const pasta = path.join(dir || R, 'pareceres', 'especialistas', 'jacare');
  if (!anterior || !anterior.ativos || !fs.existsSync(pasta)) return [];
  const usadas = [];
  for (const f of fs.readdirSync(pasta).filter(x => /\.json$/i.test(x))) {
    let c; try { c = JSON.parse(fs.readFileSync(path.join(pasta, f), 'utf8').replace(/^﻿/, '')); } catch (e) { continue; }
    const t = String(c.ticker || f.replace(/\.json$/i, '')).toUpperCase(), a = anterior.ativos[t];
    if (!a || !/^aberta/.test(a.estado) || a.conferencia || c.abertaEm !== a.abertaEm || !T.conferenciaValida(c)) continue;
    a.conferencia = { veredito: String(c.veredito).toLowerCase(), porque: String(c.porque).trim(), fontes: c.fontes.slice(0, 5), cabeNasTravas: c.cabeNasTravas === true, especialista: c.especialista || null, data: c.data || null };
    usadas.push(t);
  }
  return usadas;
}

function mensagem(ev) {
  const c = ev.conferencia || {}, fo = ev.folga || {};
  if (ev.tipo === 'fechou') return { titulo: 'Boca de jacare fechou: ' + ev.ticker, corpo: ev.ticker + ': a boca de jacare fechou (' + (ev.motivoFechamento || 'deixou de cumprir a regra') + '). ' + ev.aviso };
  const travas = ev.ideia ? 'Ideia do olheiro ' + (ev.olheiro || '') + ': voce nao tem.' :
    'Travas: ' + (fo.ativoNoTeto ? 'ativo ja no teto (' + String(fo.ativoTetoPct).replace('.', ',') + '%)' : 'cabe mais ' + brl(fo.ativoFolgaBRL) + ' no teto do ativo (' + String(fo.ativoTetoPct).replace('.', ',') + '%)') +
    (fo.setor ? '; setor ' + fo.setor + (fo.setorNoTeto ? ' no teto' : ' com folga de ' + brl(fo.setorFolgaBRL)) : '') + '.';
  const corpo = ev.ticker + ': lucro recorrente' + (/por acao/.test(ev.texto || '') ? ' por ação' : '') + ' ' + pct(ev.lucro12m) + (ev.janela ? ' (' + ev.janela + ')' : '') + ', cotacao ' + pct(ev.cotacao12m) + ' em 12 meses.\n' +
    'Especialista' + (c.especialista ? ' (' + c.especialista + ')' : '') + ': ' + (c.veredito === 'armadilha' ? 'ARMADILHA' : 'OPORTUNIDADE') + '. ' + (c.porque || '') + '\n' + travas + '\n' + ev.aviso;
  return { titulo: (c.veredito === 'armadilha' ? 'Boca de jacare (armadilha?): ' : 'Boca de jacare aberta: ') + ev.ticker, corpo };
}

async function enviarTudo(avisar, log) {
  const falhas = []; let ok = 0;
  const Res = require('./resultados.js');
  const ntfy = Res.enviarNtfyPadrao({ fetch: globalThis.fetch, url: process.env.NTFY_URL || 'https://ntfy.sh/', topico: process.env.NTFY_TOPIC || 'holding-paulo-passos-9842' });
  let app = null; try { app = await Res.prepararPush({}, R, log, falhas); } catch (e) { falhas.push('aviso do app: ' + e.message); }
  for (const ev of avisar) {
    const m = mensagem(ev); let foi = false;
    try { await ntfy(m.titulo, m.corpo, { tags: ev.tipo === 'fechou' ? 'crocodile,white_check_mark' : 'crocodile', click: APP }); foi = true; } catch (e) { falhas.push('ntfy ' + ev.ticker + ': ' + e.message); }
    if (app) { try { if (await app.enviar({ titulo: m.titulo, corpo: m.corpo, it: { id: 'jacare-' + ev.id } })) foi = true; } catch (e) { falhas.push('app ' + ev.ticker + ': ' + e.message); } }
    if (foi) ok++;
  }
  if (app) await app.fechar();
  log('jacare: ' + ok + ' de ' + avisar.length + ' aviso(s) enviados' + (falhas.length ? '; falhas: ' + falhas.join(' | ') : ''));
  return { ok, falhas };
}

async function main() {
  const log = s => console.log(s);
  if (process.env.JACARE_TESTE === '1') {   // aviso de TESTE so pelo app (sem ntfy, sem mexer no estado): para provar o Web Push no celular do dono
    const falhas = [], hora = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
    const app = await require('./resultados.js').prepararPush({}, R, log, falhas);
    if (!app) { log('jacare TESTE: sem aparelho inscrito ou sem chave' + (falhas.length ? ': ' + falhas.join(' | ') : '')); process.exitCode = 1; return; }
    // no formato real: usa o primeiro aviso aberto e conferido do jacare.json (mesmo texto e tamanho), com TESTE no titulo
    const j = ler('jacare.json', {}), e = Object.values(j.ativos || {}).find(x => x.estado === 'aberta-conferida');
    const m = e ? mensagem({ tipo: 'abriu', ticker: e.ticker, ideia: e.ideia, olheiro: e.olheiro, lucro12m: e.lucro12m, cotacao12m: e.cotacao12m, janela: e.janela, texto: e.texto, folga: e.folga, conferencia: e.conferencia, aviso: e.ideia ? 'voce nao tem; e ideia do olheiro, nao entra no motor. E so aviso.' : 'E so aviso: nenhuma ordem, metas e tetos nao mudam.' }) : { titulo: 'aviso do app', corpo: 'Se voce leu isto, o aviso do app chega no seu celular.' };
    log('jacare TESTE: ' + Buffer.byteLength(m.corpo) + ' bytes de texto, enviado em ' + hora);
    await app.enviar({ titulo: 'TESTE ' + hora.slice(-8, -3) + ': ' + m.titulo, corpo: m.corpo, it: { id: 'teste-' + (e ? 'jacare-' + e.ticker + '|abriu|' + e.abertaEm : 'app') + '-' + Date.now() } });
    await app.fechar(); if (falhas.length) log('falhas: ' + falhas.join(' | ')); return;
  }
  const anterior = ler('jacare.json', null), usadas = juntarConferencias(anterior);
  const r = T.triar({ oportunidade: ler('oportunidade.json', {}), cotacoes: ler('cotacoes.json', {}), carteira: ler('carteira_dados.json', {}), anterior });
  const abertas = Object.values(r.ativos).filter(x => /^aberta/.test(x.estado)).map(x => x.ticker + ' (' + x.estado + ')');
  log('jacare: abertas ' + (abertas.join(', ') || 'nenhuma') + '; conferencias novas ' + (usadas.join(', ') || 'nenhuma') + '; avisos novos ' + r.avisar.length);
  const enviar = process.env.JACARE_ENVIAR === '1';
  if (!enviar) { for (const ev of r.avisar) { const m = mensagem(ev); log('\n[SIMULACAO] ' + m.titulo + '\n' + m.corpo); } return; }
  fs.writeFileSync(path.join(R, 'jacare.json'), JSON.stringify(r, null, 1) + '\n', 'utf8');
  if (!r.avisar.length) return;
  if (process.env.JACARE_SALVAR_CMD) { try { cp.execSync(process.env.JACARE_SALVAR_CMD, { cwd: R, stdio: 'inherit' }); } catch (e) { log('jacare: nao salvou o estado; aviso NAO enviado (evita repetir)'); process.exitCode = 1; return; } }
  await enviarTudo(r.avisar, log);
}

if (require.main === module) main().catch(e => { console.error(e); process.exitCode = 1; });
module.exports = { juntarConferencias, mensagem };
