'use strict';
// COMUNICADOS OFICIAIS POR ATIVO (pedido do dono, 26/12/2026) — sem dependencia nova, Node >= 18.
//  - Acoes (classe 'acoes' de carteira_dados.json): dados abertos da CVM, conjunto IPE
//    (dados.cvm.gov.br/dados/CIA_ABERTA/DOC/IPE/DADOS/ipe_cia_aberta_<ANO>.zip, anos corrente e anterior), casando pelo CNPJ.
//  - FIIs (classe 'fiis'): listagem publica do Fundos.NET da B3, pelo CNPJ do fundo (proventos_cadastro.json).
// Saida: comunicados/<TICKER>.json = { ticker, tipo, cnpj, fonte, geradoEm, periodo, total, documentos[], falhas[] }.
// Cada documento: { data, hora?, dataReferencia, categoria, tipo, especie, assunto, protocolo, versao, url } (so https), mais recentes primeiro.
// Se uma fonte bloquear ou falhar: registra em falhas[] e NAO contorna; com falha total mantem os documentos do arquivo anterior.
// Uso: node comunicados.js [TICKER ...]   (COM_SECO=1 nao grava; COM_MESES=24 janela)

const fs = require('fs');
const path = require('path');
const { lerZip } = require('./fundamentos.js');

const RAIZ = __dirname;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const IPE = 'https://dados.cvm.gov.br/dados/CIA_ABERTA/DOC/IPE/DADOS/';
const FNET = 'https://fnet.bmfbovespa.com.br/fnet/publico/';
const PAGINA_FNET = 100, MAX_PAGINAS = 40;

const dig = s => String(s == null ? '' : s).replace(/\D/g, '');
const fmtCnpj = s => { const d = dig(s).padStart(14, '0'); return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`; };
const soHttps = u => { try { const x = new URL(String(u || '').trim()); return x.protocol === 'https:' ? x.href : null; } catch (e) { return null; } };
const isoBR = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/.exec(String(s || '').trim()); return m ? { data: `${m[3]}-${m[2]}-${m[1]}`, hora: m[4] ? `${m[4]}:${m[5]}` : '' } : null; };
// data de referencia do Fundos.NET: "11/2026" (mes) | "15/12/2026" | "2026" -> ISO parcial
const refBR = s => { s = String(s || '').trim(); let m;
  if ((m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s))) return `${m[3]}-${m[2]}-${m[1]}`;
  if ((m = /^(\d{2})\/(\d{4})$/.exec(s))) return `${m[2]}-${m[1]}`;
  return s; };

function corteIso(agora, meses) { const d = new Date(agora); d.setUTCMonth(d.getUTCMonth() - meses); return d.toISOString().slice(0, 10); }

// ───────────── CVM / IPE ─────────────
function lerCsvIpe(buf, cnpjs) {            // cnpjs: Set de 14 digitos; devolve linhas dos CNPJs pedidos
  const txt = buf.toString('latin1'); const linhas = txt.split('\n'); const cab = linhas[0].replace(/\r$/, '').split(';'), out = [];
  for (let i = 1; i < linhas.length; i++) {
    const l = linhas[i]; if (l.length < 20) continue;
    const c = l.replace(/\r$/, '').split(';'); if (!cnpjs.has(dig(c[0]))) continue;
    const o = {}; for (let k = 0; k < cab.length; k++) o[cab[k]] = c[k]; out.push(o);
  }
  return out;
}
// protocolo = numero do protocolo do RAD (numProtocolo do link): e o mesmo que o robo de resultados.js registra e que o app usa para casar a analise;
// protocoloEntrega = codigo longo do IPE. Sem numProtocolo no link, cai no codigo longo.
const numProtocolo = url => { const m = /[?&]numProtocolo=(\d+)/i.exec(String(url || '')); return m ? m[1] : null; };
function docIpe(r) {
  const url = soHttps(r.Link_Download); if (!url) return null;
  return { data: String(r.Data_Entrega || '').slice(0, 10), dataReferencia: String(r.Data_Referencia || '').slice(0, 10), categoria: r.Categoria || '', tipo: r.Tipo || '', especie: r.Especie || '',
    assunto: r.Assunto || '', protocolo: numProtocolo(url) || r.Protocolo_Entrega || '', protocoloEntrega: r.Protocolo_Entrega || '', versao: Number(r.Versao) || 1, url };
}
// itens de comunicado que o robo de resultados.js ja viu (CVM RAD em tempo real; o conjunto IPE so e atualizado de tempos em tempos)
function docsDoRobo(raiz, ticker) {
  let rs; try { rs = JSON.parse(fs.readFileSync(path.join(raiz, 'resultados.json'), 'utf8')); } catch (e) { return []; }
  const out = [];
  for (const it of (rs.itens || [])) {
    if (it.ticker !== ticker || !it.categoria || !it.protocolo) continue;
    for (const d of (it.docs || [])) {
      const url = soHttps(d.linkCvm || d.link); const e = isoBR(d.entregaEm && /^\d{4}-/.test(d.entregaEm) ? d.entregaEm.slice(8, 10) + '/' + d.entregaEm.slice(5, 7) + '/' + d.entregaEm.slice(0, 4) + ' ' + d.entregaEm.slice(11, 16) : '');
      if (!url || !e) continue;
      const ver = /[?&]numVersao=(\d+)/i.exec(url);
      out.push({ data: e.data, dataReferencia: e.data, categoria: it.categoria, tipo: it.tipoDoc || '', especie: '', assunto: d.assunto || it.assunto || '', protocolo: String(d.protocolo || it.protocolo), protocoloEntrega: '', versao: ver ? Number(ver[1]) : 1, url, origem: 'robo' });
    }
  }
  return out;
}

// ───────────── Fundos.NET ─────────────
async function fnetPagina(ctx, cnpj, s) {
  const u = `${FNET}pesquisarGerenciadorDocumentosDados?d=1&s=${s}&l=${PAGINA_FNET}&o%5B0%5D%5BdataEntrega%5D=desc&tipoFundo=1&idCategoriaDocumento=0&idTipoDocumento=0&idEspecieDocumento=0&cnpjFundo=${dig(cnpj)}`;
  const r = await ctx.fetch(u, { headers: { 'User-Agent': UA, Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' } });
  if (!r.ok) throw new Error('Fundos.NET HTTP ' + r.status);
  const tx = await r.text(); let j;
  try { j = JSON.parse(tx); } catch (e) { throw new Error('Fundos.NET devolveu resposta que nao e JSON (bloqueio/automacao?): ' + tx.slice(0, 80).replace(/\s+/g, ' ')); }
  if (!Array.isArray(j.data)) throw new Error('Fundos.NET: resposta sem data');
  return j.data;
}
function docFnet(d) {
  const e = isoBR(d.dataEntrega); if (!e || d.id == null) return null;
  if (d.situacaoDocumento && d.situacaoDocumento !== 'A') return null;       // so a versao vigente (I = substituida)
  const url = soHttps(`${FNET}exibirDocumento?id=${encodeURIComponent(d.id)}&cvm=true`);
  return { data: e.data, hora: e.hora, dataReferencia: refBR(d.dataReferencia), categoria: String(d.categoriaDocumento || '').trim(), tipo: String(d.tipoDocumento || '').trim(),
    especie: String(d.especieDocumento || '').trim(), assunto: String(d.assuntos || '').trim(), protocolo: String(d.id), versao: Number(d.versao) || 1, url,
    urlDownload: soHttps(`${FNET}downloadDocumento?id=${encodeURIComponent(d.id)}`) };
}

// ───────────── comum ─────────────
const chaveDoc = d => `${d.protocolo}|${d.versao}`;
function ordenar(docs) {
  const vistos = new Set(), out = [];
  for (const d of docs) { const k = chaveDoc(d); if (vistos.has(k)) continue; vistos.add(k); out.push(d); }
  return out.sort((a, b) => (b.data + (b.hora || '')).localeCompare(a.data + (a.hora || '')) || String(b.protocolo).localeCompare(String(a.protocolo)) || b.versao - a.versao);
}
function arquivo(dir, ticker) { return path.join(dir, `${ticker}.json`); }
function anterior(dir, ticker) { try { return JSON.parse(fs.readFileSync(arquivo(dir, ticker), 'utf8')); } catch (e) { return null; } }

function cnpjDe(ticker, raiz) {
  try { const f = JSON.parse(fs.readFileSync(path.join(raiz, 'fundamentos', ticker + '.json'), 'utf8')); if (f.cnpj) return { cnpj: dig(f.cnpj), cdCvm: dig(f.cdCvm) }; } catch (e) { /* cai no cadastro */ }
  try { const c = JSON.parse(fs.readFileSync(path.join(raiz, 'proventos_cadastro.json'), 'utf8')).ativos[ticker]; if (c && c.cnpj) return { cnpj: dig(c.cnpj), cdCvm: dig(c.codCvm) }; } catch (e) { /* sem cnpj */ }
  return null;
}
function listaAtivos(raiz) {
  const d = JSON.parse(fs.readFileSync(path.join(raiz, 'carteira_dados.json'), 'utf8'));
  const por = c => d.ativos.filter(a => a.classe === c).map(a => a.ticker);
  const fiis = por('fiis'); fiis.sort((a, b) => (b === 'BTLG11') - (a === 'BTLG11'));      // BTLG11 primeiro
  return { acoes: por('acoes'), fiis };
}

// ───────────── execucao ─────────────
// ctx = { fetch, agora (Date|ms), raiz, saida, meses, sleep, seco, log }
async function rodar(opt = {}) {
  const ctx = { fetch: opt.fetch || globalThis.fetch, agora: opt.agora ? new Date(opt.agora) : new Date(), raiz: opt.raiz || RAIZ, meses: opt.meses || 24, sleep: opt.sleep || (ms => new Promise(r => setTimeout(r, ms))), log: opt.log || (() => {}) };
  const saida = opt.saida || path.join(ctx.raiz, 'comunicados');
  const geradoEm = ctx.agora.toISOString(), de = corteIso(ctx.agora, ctx.meses), ate = geradoEm.slice(0, 10);
  const { acoes, fiis } = listaAtivos(ctx.raiz);
  const filtro = opt.tickers && opt.tickers.length ? new Set(opt.tickers) : null;
  const resumo = {};
  const gravar = (ticker, tipo, cnpj, fonte, docs, falhas, falhouTudo) => {
    let documentos = ordenar(docs.filter(d => d.data >= de));
    if (falhouTudo) { const ant = anterior(saida, ticker); if (ant && Array.isArray(ant.documentos)) { documentos = ant.documentos; falhas.push('mantido o conteudo da geracao anterior'); } }
    const o = { ticker, tipo, cnpj: cnpj ? fmtCnpj(cnpj) : null, fonte, geradoEm, periodo: { de, ate }, total: documentos.length, documentos, falhas };
    const ant = anterior(saida, ticker);   // sem mudanca (mesmos documentos e falhas) e gerado ha menos de 24 h: nao regrava (evita commit vazio a cada rodada)
    const igual = ant && JSON.stringify(ant.documentos) === JSON.stringify(documentos) && JSON.stringify(ant.falhas) === JSON.stringify(falhas) && Date.parse(geradoEm) - Date.parse(ant.geradoEm) < 24 * 36e5;
    if (!opt.seco && !igual) { fs.mkdirSync(saida, { recursive: true }); fs.writeFileSync(arquivo(saida, ticker) + '.tmp', JSON.stringify(o, null, 1) + '\n'); fs.renameSync(arquivo(saida, ticker) + '.tmp', arquivo(saida, ticker)); }
    resumo[ticker] = { total: documentos.length, falhas }; ctx.log(`${ticker}: ${documentos.length} documentos${falhas.length ? ' · falhas: ' + falhas.join(' | ') : ''}`);
  };

  // ações: um download por ano, todas as empresas de uma vez
  const alvoA = acoes.filter(t => !filtro || filtro.has(t));
  if (alvoA.length) {
    const ids = {}, falhasGerais = [];
    for (const t of alvoA) ids[t] = cnpjDe(t, ctx.raiz);
    const cnpjs = new Set(Object.values(ids).filter(Boolean).map(x => x.cnpj));
    const anos = [...new Set([new Date(de).getUTCFullYear(), ctx.agora.getUTCFullYear() - 1, ctx.agora.getUTCFullYear()])].filter(a => a >= new Date(de).getUTCFullYear()).sort();
    const linhas = []; let okAnos = 0;
    for (const ano of anos) {
      const u = `${IPE}ipe_cia_aberta_${ano}.zip`;
      try {
        const r = await ctx.fetch(u, { headers: { 'User-Agent': UA } }); if (!r.ok) throw new Error('HTTP ' + r.status);
        const z = lerZip(Buffer.from(await r.arrayBuffer())); const nome = z.nomes.find(n => /\.csv$/i.test(n)); if (!nome) throw new Error('zip sem csv');
        linhas.push(...lerCsvIpe(z.ler(nome), cnpjs)); okAnos++;
      } catch (e) { falhasGerais.push(`ipe_cia_aberta_${ano}.zip: ${e.message}`); }
    }
    for (const t of alvoA) {
      const id = ids[t], falhas = [...falhasGerais];
      if (!id) { gravar(t, 'acao', null, 'CVM dados abertos - IPE', [], [...falhas, 'sem CNPJ cadastrado'], true); continue; }
      const docs = docsDoRobo(ctx.raiz, t); let descartados = 0;
      for (const r of linhas) { if (dig(r.CNPJ_Companhia) !== id.cnpj) continue; const d = docIpe(r); if (d) docs.push(d); else descartados++; }
      if (descartados) falhas.push(`${descartados} documento(s) sem link https descartado(s)`);
      gravar(t, 'acao', id.cnpj, `CVM dados abertos - IPE (${anos.map(a => 'ipe_cia_aberta_' + a + '.zip').join(', ')}), casado pelo CNPJ`, docs, falhas, okAnos === 0);
    }
  }

  // FIIs: Fundos.NET, um fundo por vez
  for (const t of fiis.filter(t => !filtro || filtro.has(t))) {
    const id = cnpjDe(t, ctx.raiz), falhas = [], docs = [], fonte = 'B3 Fundos.NET (listagem publica de documentos do fundo, pelo CNPJ)';
    if (!id) { gravar(t, 'fii', null, fonte, [], ['sem CNPJ cadastrado'], true); continue; }
    let falhou = false;
    try {
      for (let p = 0, s = 0; p < MAX_PAGINAS; p++, s += PAGINA_FNET) {
        const pag = await fnetPagina(ctx, id.cnpj, s);
        for (const d of pag) { const x = docFnet(d); if (x) docs.push(x); }
        const ultimo = pag.length ? isoBR(pag[pag.length - 1].dataEntrega) : null;
        if (pag.length < PAGINA_FNET || (ultimo && ultimo.data < de)) break;
        await ctx.sleep(300);
      }
    } catch (e) { falhou = true; falhas.push(e.message); }
    gravar(t, 'fii', id.cnpj, fonte, docs, falhas, falhou && !docs.length);
    await ctx.sleep(300);
  }
  return resumo;
}

module.exports = { rodar, docsDoRobo, numProtocolo, lerCsvIpe, docIpe, docFnet, ordenar, soHttps, refBR, isoBR, fmtCnpj, cnpjDe, listaAtivos };

if (require.main === module) {
  rodar({ tickers: process.argv.slice(2), seco: !!process.env.COM_SECO, meses: Number(process.env.COM_MESES) || 24, log: m => console.log(m) })
    .then(r => { const n = Object.values(r).reduce((s, x) => s + x.falhas.length, 0); console.log(`${Object.keys(r).length} ativos, ${n} falha(s)`); })
    .catch(e => { console.error('ERRO: ' + e.message); process.exit(1); });
}
