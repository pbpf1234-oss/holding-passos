'use strict';
// Roda na Action lancamentos.yml: le o topico secreto do ntfy, decifra, junta e aplica em premissas.json.
// Repositorio PUBLICO = log publico: so imprimir ticker, quantidade e contagens. Nunca topico, chave, preco ou caixa.
// Uso: LANC_TOPIC=... LANC_KEY=... node lancamentos_receber.js [premissas.json]
const fs = require('node:fs');
const path = require('node:path');
const Canal = require('./lanc_canal.js');
const AL = require('./aplicar_lancamentos.js');

const reData = /^\d{4}-\d{2}-\d{2}$/;
const reInstante = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;
const nomeSeguro = t => String(t).replace(/[^A-Za-z0-9+ .\-]/g, '').slice(0, 40);
const opValida = o => !!o && typeof o.id === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(o.id) && typeof o.ticker === 'string' &&
  ['compra', 'venda'].includes(o.tipo) && reData.test(o.data) && Number.isFinite(o.qtd) && o.qtd > 0 && Number.isFinite(o.preco) && o.preco > 0;

async function baixar(topico, fetchFn = fetch) {
  const r = await fetchFn(Canal.BASE + topico + '/json?poll=1&since=12h', { signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error('ntfy HTTP ' + r.status);
  const out = [];
  for (const linha of (await r.text()).split('\n')) {
    if (!linha.trim()) continue;
    try { const j = JSON.parse(linha); if (j.event === 'message') out.push(String(j.message || '')); } catch (e) { /* linha estranha: ignora */ }
  }
  return out;
}

// Uniao das mensagens: ops por id, cancelamentos somados, caixa = o informado por ultimo.
async function juntar(mensagens, chave) {
  const ops = new Map(), cancelados = new Set(); let caixa = null, ignoradas = 0;
  for (const m of mensagens) {
    const j = await Canal.decifrar(m, chave);
    if (!j) { ignoradas++; continue; }
    for (const o of j.ops) if (opValida(o) && !ops.has(o.id)) ops.set(o.id, { ...o, taxas: Number(o.taxas) > 0 ? Number(o.taxas) : 0 });
    for (const id of Array.isArray(j.cancelados) ? j.cancelados : []) cancelados.add(String(id));
    const c = j.caixa;
    if (c && Number.isFinite(c.valor) && c.valor >= 0 && reData.test(c.em) && reInstante.test(c.ts) && (!caixa || c.ts > caixa.ts)) caixa = c;
  }
  const ordenadas = [...ops.values()].sort((a, b) => a.data.localeCompare(b.data) || String(a.criadoEm || '').localeCompare(String(b.criadoEm || '')));
  return { ops: ordenadas.filter(o => !cancelados.has(o.id)), cancelados, caixa, ignoradas };
}

// Aplica no texto do premissas.json. Um ticker com problema nao trava os demais (fica pendente no app).
function aplicar(texto, { ops, cancelados, caixa }, tesouro) {
  const P = JSON.parse(texto);
  const ja = new Set((P.lancamentosAplicados || []).map(String));
  const porTicker = new Map();
  for (const o of ops) if (!ja.has(o.id)) (porTicker.get(o.ticker) || porTicker.set(o.ticker, []).get(o.ticker)).push(o);
  const resumo = [], falhas = [], cadastrados = [];
  for (const [t, grupo] of porTicker) {
    try {
      const r = AL.aplicarNoTexto(texto, grupo, { tesouro });
      texto = r.texto; cadastrados.push(...r.cadastrados.map(nomeSeguro));
      const liq = AL.rnd(grupo.reduce((s, o) => s + (o.tipo === 'venda' ? -o.qtd : o.qtd), 0), 8);
      resumo.push(`${nomeSeguro(t)} ${liq >= 0 ? '+' : ''}${liq}`);
    } catch (e) { falhas.push(nomeSeguro(t)); }
  }
  // caixaAppEm impede que a mesma mensagem (12h no cache) sobrescreva um caixa gravado depois pelo Comite
  if (caixa && !(P.caixaAppEm && caixa.ts <= P.caixaAppEm)) {
    texto = AL.aplicarCaixa(texto, { valor: AL.rnd(caixa.valor, 2), em: caixa.em }).texto;
    if (/"caixaAppEm"\s*:/.test(texto)) texto = texto.replace(/("caixaAppEm"\s*:\s*)"[^"]*"/, (_, p) => p + JSON.stringify(caixa.ts));
    else texto = texto.replace(/^(\s*\{)(\r?\n)([ \t]*)/, (_, a, nl, ind) => a + nl + ind + '"caixaAppEm":  ' + JSON.stringify(caixa.ts) + ',' + nl + ind);
    JSON.parse(texto);
    resumo.push('caixa');
  }
  const desfeitosTarde = [...cancelados].filter(id => ja.has(id)).length;
  return { texto, resumo, falhas, cadastrados, desfeitosTarde };
}

async function main() {
  const { LANC_TOPIC: topico, LANC_KEY: chave } = process.env;
  if (!topico || !chave) { console.error('LANC_TOPIC/LANC_KEY ausentes nos secrets.'); return 1; }
  const alvo = path.resolve(process.argv[2] || path.join(__dirname, 'premissas.json'));
  let msgs;
  try { msgs = await baixar(topico); } catch (e) { console.error('Nao foi possivel ler o canal (rede ou ntfy).'); return 1; }
  const j = await juntar(msgs, chave);
  const orig = fs.readFileSync(alvo, 'utf8').replace(/^﻿/, '');
  const r = aplicar(orig, j, AL.lerTesouro(alvo));
  if (r.cadastrados.length) console.log('Cadastrado(s) automaticamente: ' + r.cadastrados.join(', '));
  console.log(`Mensagens: ${msgs.length} | ignoradas (invalidas): ${j.ignoradas} | lancamentos recebidos: ${j.ops.length}`);
  if (r.desfeitosTarde) console.log(`::warning::${r.desfeitosTarde} lancamento(s) desfeito(s) no app depois de ja aplicado(s): conferir.`);
  if (r.falhas.length) console.log(`::warning::Nao aplicado (ativo nao cadastrado ou venda maior que a posicao): ${r.falhas.join(', ')}`);
  const mudou = r.texto !== orig;
  if (mudou) { fs.writeFileSync(alvo + '.tmp', r.texto, 'utf8'); fs.renameSync(alvo + '.tmp', alvo); }
  console.log(mudou ? 'Aplicando: ' + r.resumo.join(', ') : 'Nada novo.');
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `mudou=${mudou ? 1 : 0}\nfalhas=${r.falhas.length}\n`);
  if (process.env.LANC_MSG && mudou) fs.writeFileSync(process.env.LANC_MSG, 'Lancamentos do app: ' + r.resumo.join(', ') + '\n', 'utf8');
  return 0;
}
if (require.main === module) main().then(c => { process.exitCode = c; }, () => { console.error('Falha inesperada ao processar lancamentos.'); process.exitCode = 1; });
module.exports = { baixar, juntar, aplicar };
