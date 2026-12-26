'use strict';
// Roda na Action lancamentos.yml: le o topico secreto do ntfy, decifra, junta e aplica em premissas.json.
// Repositorio PUBLICO = log publico: so imprimir categorias e contagens. Nunca topico, chave, ticker ou valores.
// Uso: LANC_TOPIC=... LANC_KEY=... node lancamentos_receber.js [premissas.json]
const fs = require('node:fs');
const path = require('node:path');
const Canal = require('./lanc_canal.js');
const AL = require('./aplicar_lancamentos.js');

const reData = /^\d{4}-\d{2}-\d{2}$/;
const reInstante = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;
const reId = /^[A-Za-z0-9_-]{1,64}$/;
const opValida = o => !!o && typeof o.id === 'string' && reId.test(o.id) && typeof o.ticker === 'string' && o.ticker.length <= 60 &&
  ['compra', 'venda'].includes(o.tipo) && reData.test(o.data) && Number.isFinite(o.qtd) && o.qtd > 0 && Number.isFinite(o.preco) && o.preco > 0 &&
  (o.taxas === undefined || (Number.isFinite(o.taxas) && o.taxas >= 0));
const caixaValido = x => !!x && Number.isFinite(x.valor) && x.valor >= 0 && reData.test(x.em) && reInstante.test(x.ts) && AL.caixaComOrigem(x);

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

// Uniao das mensagens: so lotes completos e INTEIRAMENTE validos. Um item invalido recusa o lote todo e conta como
// falha (nada e publicado). Item invalido que o dono ja desfez nao conta: senao o lote ruim travaria ate sair do cache.
async function juntar(mensagens, chave) {
  const lotes = new Map(); let ignoradas = 0;
  for (const m of mensagens) {
    const j = await Canal.decifrar(m, chave);
    if (!j || typeof j.lote !== 'string' || !Number.isInteger(j.n) || !Number.isInteger(j.i) || j.i < 0 || j.i >= j.n) { ignoradas++; continue; }
    (lotes.get(j.lote) || lotes.set(j.lote, new Map()).get(j.lote)).set(j.i, j);
  }
  const completos = []; let incompletos = 0;
  for (const partes of lotes.values()) {
    if (partes.size !== [...partes.values()][0].n) incompletos++; else completos.push([...partes.values()]);
  }
  const listaIds = j => j.cancelados === undefined || (Array.isArray(j.cancelados) && j.cancelados.every(id => typeof id === 'string' && reId.test(id)));
  const desfeitos = new Set(completos.flat().filter(listaIds).flatMap(j => j.cancelados || []));
  const ops = new Map(), cancelados = new Set(), caixas = []; let recusados = 0;
  for (const partes of completos) {
    const valido = partes.every(j => listaIds(j) && (j.caixa === undefined || caixaValido(j.caixa)) && j.ops.every(o => opValida(o) || (!!o && desfeitos.has(o.id))));
    if (!valido) { recusados++; continue; }
    for (const j of partes) {
      for (const o of j.ops) if (opValida(o) && !ops.has(o.id)) ops.set(o.id, { ...o, taxas: o.taxas || 0 });
      for (const id of j.cancelados || []) cancelados.add(id);
      if (j.caixa) caixas.push(j.caixa);
    }
  }
  const ordenadas = [...ops.values()].sort((a, b) => a.data.localeCompare(b.data) || String(a.criadoEm || '').localeCompare(String(b.criadoEm || '')));
  return { ops: ordenadas.filter(o => !cancelados.has(o.id)), cancelados, caixas, ignoradas, incompletos, recusados };
}

// Aplica no texto do premissas.json. Com QUALQUER falha, o workflow nao publica nada deste lote.
function aplicar(texto, { ops, cancelados, caixas, recusados = 0 }, tesouro, revCaixa = 0) {
  const can = AL.registrarCancelados(texto, [...cancelados]); texto = can.texto;
  const P0 = JSON.parse(texto), apl0 = new Set((P0.lancamentosAplicados || []).map(String)), canc0 = new Set((P0.lancamentosCancelados || []).map(String));
  // correcao de um lancamento (o.substitui = id antigo): so entra com a antiga cancelada; se a antiga ja foi aplicada, a correcao vai para conciliar (o Comite decide); sem decisao ainda, espera
  const concNovos = [];
  const conc0 = new Set((P0.lancamentosConciliar || []).map(String));
  // cadeia inteira (A -> B -> C): se QUALQUER antecessora ja foi aplicada ou esta em conciliacao, a correcao vai para conciliar (nunca soma em cima da aplicada)
  ops = ops.filter(o => { if (!o.substitui) return true; const s = String(o.substitui), cad = (Array.isArray(o.cadeia) ? o.cadeia : [s]).map(String).concat(s);
    if (cad.some(x => apl0.has(x) || conc0.has(x) || concNovos.includes(x))) { if (!canc0.has(String(o.id))) concNovos.push(String(o.id)); return false; }
    return canc0.has(s); });
  if (concNovos.length) { const c = new Set([...(P0.lancamentosConciliar || []).map(String), ...concNovos]); texto = AL.gravarRaiz(texto, 'lancamentosConciliar', [...c]); }
  const P = JSON.parse(texto);
  const ja = new Set([...(P.lancamentosAplicados || []), ...(P.lancamentosCancelados || [])].map(String));
  const porTicker = new Map();
  for (const o of ops) if (!ja.has(o.id)) (porTicker.get(o.ticker) || porTicker.set(o.ticker, []).get(o.ticker)).push(o);
  let aplicados = 0, falhas = recusados, cadastrados = 0;
  for (const grupo of porTicker.values()) {
    try {
      const r = AL.aplicarNoTexto(texto, grupo, { tesouro });
      texto = r.texto; cadastrados += r.cadastrados.length; aplicados += r.aplicados;
    } catch (e) { falhas++; }
  }
  const k = AL.decidirCaixas(texto, caixas, revCaixa); texto = k.texto;
  return { texto, aplicados, falhas, cadastrados, cancelados: can.novos, conciliar: can.conciliar, caixa: k.aplicado, conflitos: k.conflitos };
}

// Log e mensagem de commit sao publicos: so categorias e contagens.
async function main() {
  const { LANC_TOPIC: topico, LANC_KEY: chave } = process.env;
  if (!topico || !chave) { console.error('LANC_TOPIC/LANC_KEY ausentes nos secrets.'); return 1; }
  const alvo = path.resolve(process.argv[2] || path.join(__dirname, 'premissas.json'));
  let msgs;
  try { msgs = await baixar(topico); } catch (e) { console.error('Nao foi possivel ler o canal (rede ou ntfy).'); return 1; }
  const j = await juntar(msgs, chave);
  const orig = fs.readFileSync(alvo, 'utf8').replace(/^\uFEFF/, '');
  const r = aplicar(orig, j, AL.lerTesouro(alvo), AL.lerRevCaixa(alvo));
  console.log(`Mensagens: ${msgs.length} | invalidas: ${j.ignoradas} | lotes incompletos: ${j.incompletos}`);
  if (r.conciliar) console.log(`::warning::Cancelamento de lancamento ja aplicado (conciliar): ${r.conciliar}`);
  if (r.conflitos) console.log(`::warning::Caixa com divergencia, nao aplicado: ${r.conflitos}`);
  if (r.falhas) console.log(`::warning::Falhas: ${r.falhas} (lotes recusados por item invalido: ${j.recusados}; ativos nao cadastrados ou venda maior que a posicao: ${r.falhas - j.recusados}). Nada sera publicado.`);
  const resumo = [['lancamento(s)', r.aplicados], ['ativo(s) novo(s)', r.cadastrados], ['cancelamento(s)', r.cancelados], ['conciliacao(oes)', r.conciliar], ['caixa', r.caixa ? 1 : 0], ['divergencia(s) de caixa', r.conflitos]]
    .filter(([, n]) => n).map(([c, n]) => n + ' ' + c).join(', ');
  const mudou = !r.falhas && r.texto !== orig;
  if (mudou) { fs.writeFileSync(alvo + '.tmp', r.texto, 'utf8'); fs.renameSync(alvo + '.tmp', alvo); }
  console.log(mudou ? 'Aplicando: ' + (resumo || 'registro') : 'Nada a publicar.');
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `mudou=${mudou ? 1 : 0}\nfalhas=${r.falhas}\n`);
  if (process.env.LANC_MSG && mudou) fs.writeFileSync(process.env.LANC_MSG, 'Lancamentos do app: ' + (resumo || 'registro') + '\n', 'utf8');
  return 0;
}
if (require.main === module) main().then(c => { process.exitCode = c; }, () => { console.error('Falha inesperada ao processar lancamentos.'); process.exitCode = 1; });
module.exports = { baixar, juntar, aplicar, main };
