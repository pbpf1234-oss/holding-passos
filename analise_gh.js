'use strict';
// Analise de resultados e comunicados pelo GitHub (decisao do dono, 28/12/2026: "Chave sim, pelo GitHub").
// O robo de resultados acha o documento novo; este modulo escolhe o que analisar, baixa os PDFs oficiais e,
// depois que o especialista (Claude Code na Action, sem rede e sem comandos) devolve a analise, confere e grava em
// carteira_dados.json -> analisesResultados. A rodada seguinte do resultados.js manda o aviso com a analise.
//
// Uso (workflow analise_resultados.yml):
//   node analise_gh.js fila <saida.json> [ids separados por virgula]   -> itens a analisar (deterministico, sem IA)
//   node analise_gh.js baixar <fila.json>                              -> PDFs oficiais em $LOCALAPPDATA/HoldingPP/pdfs
//   node analise_gh.js gravar <fila.json> <pasta das analises>         -> confere e grava (estado em analise_gh_estado.json)
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

const RAIZ = __dirname;
const MAX_POR_RODADA = 3;      // documentos por rodada (o resto fica para a proxima, 30 min depois)
const JANELA_H = 36;           // so documento novo; o historico continua com o robo das 18h30
const MAX_TENTATIVAS = 2;      // documento que falhou 2 vezes fica para o robo das 18h30 (nao gasta o limite em laco)
const MAX_LISTA = 40;          // mesmo limite da secao 0.6 do prompt diario
const VEREDITOS = ['POSITIVO', 'NEUTRO', 'NEGATIVO'];
const ACOES = { 'MANTER': 'MANTER', 'SEGUIR APORTANDO PELO MOTOR': 'SEGUIR APORTANDO PELO MOTOR', 'AGUARDAR': 'AGUARDAR', 'LEVAR AO COMITÊ': 'LEVAR AO COMITÊ', 'LEVAR AO COMITE': 'LEVAR AO COMITÊ' };
// links que podem aparecer no texto: so fonte oficial (o resto vira "[link removido]")
const HOSTS_OK = /^(fnet\.bmfbovespa\.com\.br|(www\.)?rad\.cvm\.gov\.br|(www\.|conteudo\.)?cvm\.gov\.br|(www\.)?b3\.com\.br|(www\.)?gov\.br)$/i;

const lerJSON = (a, padrao) => { try { return JSON.parse(fs.readFileSync(a, 'utf8')); } catch { return padrao; } };
const gravarJSON = (a, o) => fs.writeFileSync(a, JSON.stringify(o, null, 2) + '\n', 'utf8');

function especialistaDe(ticker, org) {
  const re = new RegExp('(^|[^A-Z0-9])' + String(ticker).replace(/[^A-Z0-9]/gi, '') + '([^A-Z0-9]|$)');
  return (org || []).find(e => re.test(e.cobertura || '')) || null;
}

function urlPdf(d) {
  const m = /^fnet:(\d+)$/.exec(d.chave || '');
  if (m) return `https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=${m[1]}`;
  if (/^rad:/.test(d.chave || '') && /^https:\/\/www\.rad\.cvm\.gov\.br\/ENET\/frmDownloadDocumento\.aspx\?/.test(d.linkCvm || '')) return d.linkCvm;
  return null;
}

// Itens a analisar: aguardando analise, detectados nas ultimas 36 h, ainda sem analise publicada, mais novo primeiro.
function montarFila({ resultados, dados, estado, org, agora = Date.now(), ids = null, max = MAX_POR_RODADA }) {
  const feitas = new Set((dados.analisesResultados || []).map(a => a && a.id));
  const tent = (estado && estado.tentativas) || {};
  let it = (resultados.itens || []).filter(i => i && i.id && i.ticker && (i.status === 'aguardando_analise' || i.reanalisar));
  if (ids && ids.length) it = it.filter(i => ids.includes(i.id));
  else it = it.filter(i => !feitas.has(i.id) && agora - Date.parse(i.detectadoEm || 0) <= JANELA_H * 3600e3 && ((tent[i.id] || {}).n || 0) < MAX_TENTATIVAS);
  it.sort((a, b) => String(b.detectadoEm || '').localeCompare(String(a.detectadoEm || '')));
  return it.slice(0, max).map(i => {
    const e = especialistaDe(i.ticker, org);
    return {
      id: i.id, ticker: i.ticker, classe: i.classe || null, tipo: i.tipo || null, rotulo: i.rotulo || null, nome: i.nome || null,
      especialista: e ? e.id : null, codinome: e ? e.codinome : null,
      docs: (i.docs || []).map(d => ({ chave: d.chave || null, nome: d.nome || null, tipo: d.tipo || null, entregaEm: d.entregaEm || null, link: d.link || null, linkCvm: d.linkCvm || null, texto: d.texto || null, pdf: urlPdf(d) })),
      leitura: i.leitura || [], sinais: i.sinais || []
    };
  });
}

// Baixa o PDF oficial (o Fundos.NET as vezes devolve base64) e entrega ao pdf_oficial.py, que corta em partes para o Read.
async function baixar(fila, { fetchFn = globalThis.fetch, python = process.env.PYTHON || 'python3', log = console.log } = {}) {
  const base = path.join(process.env.LOCALAPPDATA || path.join(RAIZ, '.pdfs'), 'HoldingPP', 'pdfs');
  for (const it of fila) for (const d of it.docs) {
    if (!d.pdf) continue;
    const rot = (it.id + '_' + String(d.chave || 'doc').replace(/[^A-Za-z0-9]/g, '')).replace(/[^A-Za-z0-9_.-]/g, '_');
    const pasta = path.join(base, String(it.ticker).replace(/[^A-Z0-9]/gi, '').toUpperCase()); fs.mkdirSync(pasta, { recursive: true });
    const arq = path.join(pasta, rot + '_original.pdf');
    try {
      const c = new AbortController(), to = setTimeout(() => c.abort(), 60000);
      const r = await fetchFn(d.pdf, { headers: { 'User-Agent': 'HoldingPP-leitor-pdf/1.0' }, signal: c.signal }); clearTimeout(to);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      let buf = Buffer.from(await r.arrayBuffer());
      if (buf.slice(0, 5).toString() !== '%PDF-' && /^"?[A-Za-z0-9+/=\s]+"?$/.test(buf.slice(0, 200).toString())) {
        const b = Buffer.from(buf.toString().replace(/^"|"$/g, ''), 'base64'); if (b.slice(0, 5).toString() === '%PDF-') buf = b;
      }
      if (buf.slice(0, 5).toString() !== '%PDF-') throw new Error('a fonte nao devolveu PDF (verificacao de robo nao se contorna)');
      fs.writeFileSync(arq, buf);
      const out = execFileSync(python, ['-I', path.join(RAIZ, 'pdf_oficial.py'), it.ticker, arq, rot], { encoding: 'utf8', timeout: 300000 });
      d.partes = out.split(/\r?\n/).filter(l => /^\s+parte\s/.test(l)).map(l => path.relative(RAIZ, l.replace(/^\s+parte\s+/, '').trim()).split(path.sep).join('/'));
      log(`${it.id}: ${d.chave} -> ${d.partes.length} parte(s)`);
    } catch (e) { d.erroPdf = String(e.message || e).slice(0, 200); log(`${it.id}: ${d.chave} sem PDF (${d.erroPdf})`); }
  }
  return fila;
}

function limparTexto(s, max) {
  if (typeof s !== 'string') return null;
  s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  s = s.replace(/https?:\/\/[^\s)\]>"']+/gi, u => { try { return HOSTS_OK.test(new URL(u).hostname) ? u : '[link removido]'; } catch { return '[link removido]'; } });
  return s && s.length <= max ? s : null;
}

// Confere a analise devolvida pelo especialista. So campos conhecidos, tamanhos limitados, fontes = links do proprio documento.
function conferir(an, item, agoraISO) {
  const erros = [];
  if (!an || typeof an !== 'object' || Array.isArray(an)) return { erros: ['nao e objeto'] };
  if (an.id !== item.id) erros.push('id diferente do item');
  if (an.ticker !== item.ticker) erros.push('ticker diferente do item');
  const v = String(an.veredito || '').toUpperCase().trim(); if (!VEREDITOS.includes(v)) erros.push('veredito invalido');
  const acao = ACOES[String(an.acao || '').toUpperCase().trim()]; if (!acao) erros.push('acao invalida');
  const gerencial = item.classe === 'fiis'; // FII: relatorio gerencial ou informe trimestral seguem o roteiro fixo (ate 5.000)
  const manchete = limparTexto(an.manchete, 240); if (!manchete) erros.push('manchete vazia ou longa');
  const resumoAviso = limparTexto(an.resumoAviso, 900); if (!resumoAviso) erros.push('resumoAviso vazio ou longo');
  const texto = limparTexto(an.texto, gerencial ? 5600 : 3000); if (!texto) erros.push('texto vazio ou longo');
  const advogado = an.advogado == null ? null : limparTexto(an.advogado, 1500);
  if (an.advogado != null && !advogado) erros.push('advogado longo');
  // cerrado fora do formato x/17 ou x/13 (ex.: "nao reavaliado") fica de fora, sem recusar a analise
  const cerrado = /^\d{1,2}\/(13|17)$/.test(String(an.cerrado == null ? '' : an.cerrado).trim()) ? String(an.cerrado).trim() : null;
  const links = new Set((item.docs || []).flatMap(d => [d.link, d.linkCvm, d.pdf]).filter(Boolean));
  let fontes = (Array.isArray(an.fontes) ? an.fontes : []).filter(f => typeof f === 'string' && links.has(f)).slice(0, 8);
  if (!fontes.length) fontes = [...links].slice(0, 1);
  if (erros.length) return { erros };
  const ok = { id: item.id, ticker: item.ticker, data: agoraISO.slice(0, 10), revisao: agoraISO, veredito: v, manchete, acao, resumoAviso, texto };
  if (cerrado) ok.cerrado = cerrado;
  if (advogado) ok.advogado = advogado;
  ok.fontes = fontes; ok.origem = 'github'; if (item.codinome) ok.autor = item.codinome;
  return { erros: [], analise: ok };
}

function gravar({ fila, pasta, dados, estado, agoraISO = new Date().toISOString(), log = console.log }) {
  estado = estado && typeof estado === 'object' ? estado : {}; estado.v = 1; estado.tentativas = estado.tentativas || {};
  const lista = Array.isArray(dados.analisesResultados) ? dados.analisesResultados : [];
  const novas = [], falhas = [];
  for (const item of fila) {
    const t = estado.tentativas[item.id] = estado.tentativas[item.id] || { n: 0 };
    t.n++; t.ultima = agoraISO;
    const arq = path.join(pasta, item.id.replace(/[^A-Za-z0-9_.-]/g, '_') + '.json');
    let an = null;
    try { an = JSON.parse(fs.readFileSync(arq, 'utf8')); } catch (e) { falhas.push(`${item.id}: sem analise (${e.code || 'json invalido'})`); t.erro = 'sem analise'; continue; }
    const r = conferir(an, item, agoraISO);
    if (r.erros.length) { falhas.push(`${item.id}: ${r.erros.join('; ')}`); t.erro = r.erros.join('; '); continue; }
    novas.push(r.analise); t.ok = agoraISO; delete t.erro;
  }
  // limpa tentativas com mais de 7 dias
  for (const [id, t] of Object.entries(estado.tentativas)) if (Date.parse(agoraISO) - Date.parse(t.ultima || 0) > 7 * 864e5) delete estado.tentativas[id];
  if (novas.length) {
    const ids = new Set(novas.map(a => a.id));
    dados.analisesResultados = [...novas, ...lista.filter(a => !(a && ids.has(a.id)))].slice(0, MAX_LISTA);
  }
  for (const f of falhas) log('::warning::' + f);
  log(`analises gravadas: ${novas.length}; falhas: ${falhas.length}`);
  return { novas, falhas, dados, estado };
}

async function main(argv = process.argv.slice(2)) {
  const [cmd, a1, a2] = argv;
  if (cmd === 'fila') {
    const ids = (a2 || process.env.ANALISE_IDS || '').split(',').map(s => s.trim()).filter(Boolean);
    const fila = montarFila({ resultados: lerJSON(path.join(RAIZ, 'resultados.json'), { itens: [] }), dados: lerJSON(path.join(RAIZ, 'carteira_dados.json'), {}),
      estado: lerJSON(path.join(RAIZ, 'analise_gh_estado.json'), {}), org: lerJSON(path.join(RAIZ, 'especialistas', 'org.json'), []), ids });
    gravarJSON(a1, fila);
    console.log(`fila: ${fila.length} documento(s)` + (fila.length ? ': ' + fila.map(i => i.id).join(', ') : ''));
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `n=${fila.length}\n`);
    return 0;
  }
  if (cmd === 'baixar') { const fila = await baixar(lerJSON(a1, [])); gravarJSON(a1, fila); return 0; }
  if (cmd === 'gravar') {
    const fila = lerJSON(a1, null); if (!Array.isArray(fila)) { console.log('::error::fila ilegivel'); return 1; }
    const arqDados = path.join(RAIZ, 'carteira_dados.json'), arqEst = path.join(RAIZ, 'analise_gh_estado.json');
    const dados = lerJSON(arqDados, null); if (!dados) { console.log('::error::carteira_dados.json ilegivel'); return 1; }
    const r = gravar({ fila, pasta: a2, dados, estado: lerJSON(arqEst, {}) });
    if (r.novas.length) gravarJSON(arqDados, r.dados);
    gravarJSON(arqEst, r.estado);
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `gravadas=${r.novas.length}\n`);
    return 0;
  }
  console.log('uso: node analise_gh.js fila|baixar|gravar ...'); return 2;
}

if (require.main === module) main().then(c => process.exit(c), e => { console.error(e); process.exit(1); });
module.exports = { montarFila, baixar, conferir, gravar, especialistaDe, urlPdf, limparTexto, MAX_POR_RODADA, JANELA_H, MAX_TENTATIVAS };
