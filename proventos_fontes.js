'use strict';
// COLETA DE PROVENTOS EM FONTES OFICIAIS (sem dependencias, Node >= 18). Formatos provados pelo Rigel em 09/12/2026
// (saida/proventos_auditoria/rigel_fontes.md). Cada funcao recebe `ctx` = { fetch, tel, sleep } para teste com rede falsa.
//  - B3 GetListedSupplementCompany / GetListedSupplementFunds: tipo, aprovacao, data-com, pagamento, valor (11 casas), ISIN, parcelas
//  - CVM RAD/ENET: lista de documentos (hh:mm) + cabecalho (hh:mm:ss, protocolo) = HORA OFICIAL do anuncio de acoes
//  - Fundos.NET: lista (dataEntrega hh:mm) + XML estruturado = anuncio oficial de FIIs
//  - Yahoo chart v8 events=div: rede de seguranca (so data-ex e valor somado)

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const B3 = 'https://sistemaswebb3-listados.b3.com.br/';
const RAD = 'https://www.rad.cvm.gov.br/ENET/';
const FNET = 'https://fnet.bmfbovespa.com.br/fnet/publico/';
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64');
const num = s => { const n = Number(String(s == null ? '' : s).trim().replace(/\./g, '').replace(',', '.')); return isFinite(n) ? n : null; };
const isoBR = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})/.exec(String(s || '').trim()); return m ? `${m[3]}-${m[2]}-${m[1]}` : null; };
// "15/09/2026 17:12:53" | "30/11/2026 17:19" -> "2026-09-15T17:12:53-03:00" (horario de Brasilia, sem horario de verao desde 2019)
const instBR = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})(?::(\d{2}))?/.exec(String(s || '').trim()); return m ? `${m[3]}-${m[2]}-${m[1]}T${m[4]}:${m[5]}:${m[6] || '00'}-03:00` : null; };
const ddmmaaaa = iso => iso.split('-').reverse().join('/');

// requisicao com tempo limite, User-Agent e telemetria por fonte
async function req(ctx, fonte, url, opt = {}) {
  const t0 = Date.now(), c = new AbortController(), to = setTimeout(() => c.abort(), opt.timeoutMs || 20000);
  const tel = ctx.tel[fonte] = ctx.tel[fonte] || { chamadas: 0, erros: 0, ultimoErro: null, ultimaConsultaOk: null, ms: 0 };
  tel.chamadas++;
  try {
    const r = await ctx.fetch(url, { method: opt.method || 'GET', body: opt.body, headers: { 'User-Agent': UA, ...(opt.headers || {}) }, signal: c.signal });
    const tx = await r.text();
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    if (!/^\s*([[{"]|<\?xml)/.test(tx) && /<title>\s*Just a moment|challenge-platform/i.test(tx.slice(0, 5000))) throw new Error('bloqueio Cloudflare');
    tel.ultimaConsultaOk = new Date().toISOString();
    return tx;
  } catch (e) {
    tel.erros++; tel.ultimoErro = `${e.name === 'AbortError' ? 'tempo esgotado' : e.message} (${new Date().toISOString()})`;
    throw e;
  } finally { clearTimeout(to); tel.ms += Date.now() - t0; }
}
// a B3 devolve JSON dentro de string quando ha Accept: application/json
const jsonB3 = tx => { let j = JSON.parse(tx); if (typeof j === 'string') j = JSON.parse(j); return j; };

// ───────────── B3 ─────────────
// Linhas de provento em dinheiro do ISIN exato, agrupadas por ato (tipo+aprovacao+data-com) e numeradas por parcela.
function linhasB3ParaEventos(linhas, ativo, classeAtivo) {
  const doIsin = (linhas || []).filter(d => String(d.isinCode || '').trim() === ativo.isin);
  const grupos = new Map();
  for (const d of doIsin) {
    const tipo = String(d.label || '').trim(), aprov = isoBR(d.approvedOn), com = isoBR(d.lastDatePrior), pg = isoBR(d.paymentDate), v = num(d.rate);
    if (!com || !(v > 0)) continue;
    const g = `${tipo}|${aprov || ''}|${com}`;
    if (!grupos.has(g)) grupos.set(g, []);
    grupos.get(g).push({ tipo, aprov, com, pg, v, relativoA: d.relatedTo || null, obs: String(d.remarks || '').trim() || null });
  }
  const out = [];
  for (const ps of grupos.values()) {
    ps.sort((a, b) => String(a.pg || '9999').localeCompare(String(b.pg || '9999')));
    ps.forEach((p, i) => out.push({
      ticker: ativo.ticker, classeAtivo, isin: ativo.isin, tipoFonte: p.tipo, valor: p.v, valorBase: 'bruto',
      aprovadoEm: p.aprov, dataCom: p.com, pagamento: p.pg ? { tipo: classeAtivo === 'fiis' ? 'confirmado' : 'informado', data: p.pg } : { tipo: 'indefinido' },
      situacao: 'aprovado', parcela: i + 1, parcelas: ps.length, relativoA: p.relativoA, obsFonte: p.obs,
      // FII: mesma identidade do Fundos.NET (ISIN|tipo|data-base) para as duas fontes se reconhecerem
      idFonte: classeAtivo === 'fiis' ? `${ativo.isin}|${/AMORTIZ/i.test(p.tipo) ? 'AMORTIZACAO' : 'RENDIMENTO'}|${p.com}` : `${ativo.isin}|${p.tipo}|${p.aprov || ''}|${p.com}`, fonte: 'B3'
    }));
  }
  return out;
}
// B3 responde devagar nas primeiras consultas (madrugada/frio): so tempo esgotado ganha nova tentativa,
// com espera maior; HTTP de erro e bloqueio Cloudflare falham na hora.
async function reqB3(ctx, url) {
  for (let t = 0; ; t++) {
    try { return await req(ctx, 'b3', url, { timeoutMs: t === 0 ? 20000 : 40000 }); }
    catch (e) {
      ctx.b3Novas = ctx.b3Novas ?? 6; // teto por rodada: B3 fora do ar nao pode estourar o limite de 15 min do job
      if (e.name !== 'AbortError' || t >= 2 || ctx.b3Novas <= 0) throw e;
      ctx.b3Novas--; await new Promise(r => setTimeout(r, ctx.pausaB3Ms ?? 3000)); }
  }
}
async function b3Acao(ctx, ativo) {
  const tx = await reqB3(ctx, B3 + 'listedCompaniesProxy/CompanyCall/GetListedSupplementCompany/' + b64({ issuingCompany: ativo.emissor, language: 'pt-br' }));
  const j = jsonB3(tx), s = Array.isArray(j) ? j[0] : j;
  if (!s || !Array.isArray(s.cashDividends)) throw new Error('B3: resposta sem cashDividends');
  return { eventos: linhasB3ParaEventos(s.cashDividends, ativo, 'acoes'), bonificacoes: s.stockDividends || [] };
}
async function b3Fundo(ctx, ativo) {
  const tx = await reqB3(ctx, B3 + 'fundsProxy/fundsCall/GetListedSupplementFunds/' + b64({ identifierFund: ativo.emissor, typeFund: 7 }));
  const s = jsonB3(tx);
  if (!s || !Array.isArray(s.cashDividends)) throw new Error('B3 fundos: resposta sem cashDividends');
  return { eventos: linhasB3ParaEventos(s.cashDividends, ativo, 'fiis') };
}

// ───────────── CVM RAD/ENET ─────────────
const limpa = s => String(s || '').replace(/<spanOrder>.*?<\/spanOrder>/g, '').replace(/<[^>]+>/g, '').trim();
async function radListar(ctx, codCvm, deISO, ateISO) {
  const body = { dataDe: ddmmaaaa(deISO), dataAte: ddmmaaaa(ateISO), empresa: ',' + String(codCvm).padStart(6, '0'), setorAtividade: '-1', categoriaEmissor: '-1', situacaoEmissor: '-1', tipoParticipante: '-1', dataReferencia: '', categoria: '-1', periodo: '2', horaIni: '', horaFim: '', palavraChave: '', ultimaDtRef: 'false', tipoEmpresa: '0', token: '', versaoCaptcha: '' };
  const j = JSON.parse(await req(ctx, 'cvm_rad', RAD + 'frmConsultaExternaCVM.aspx/ListarDocumentos', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) }));
  if (!j.d) throw new Error('RAD: resposta inesperada');
  if (j.d.SolicitarCaptcha === 'S') throw new Error('RAD: captcha ligado');
  if (j.d.temErro) throw new Error('RAD: ' + (j.d.msgErro || 'erro'));
  return String(j.d.dados || '').split('&*').filter(Boolean).map(l => {
    const c = l.split('$&');
    const mp = /NumeroProtocoloEntrega=(\d+)/.exec(c[10] || ''), md = /OpenDownloadDocumentos\('(\d+)','(\d+)','(\d+)','(\w+)'\)/.exec(c[10] || '');
    return { categoria: c[2] || '', tipo: c[3] || '', assunto: ((c[11] || '') + ' | ' + limpa(c[4])).trim(), dataRef: limpa(c[5]), entrega: limpa(c[6]),
      status: c[7] || '', versao: Number(c[8]) || 1, protocolo: mp ? mp[1] : (md ? md[3] : null), seq: md ? md[1] : null, ver: md ? md[2] : null };
  });
}
async function radCabecalho(ctx, protocolo) { // hora de entrega com segundos
  const j = JSON.parse(await req(ctx, 'cvm_rad', RAD + 'frmExibirArquivoIPEExterno.aspx/MontarDadosCabecalhoTela', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: `{ codigoInstituicao: '1', numeroProtocolo: '${protocolo}'}` }));
  const p = String(j.d || '').split(';');
  return { categoria: p[2] || '', envio: p[4] || '', protocoloOficial: p[5] || '', motivoCancelamento: p[6] || '', motivoReapresentacao: p[7] || '' };
}
async function radPdf(ctx, doc) {
  const url = `${RAD}frmDownloadDocumento.aspx?Tela=ext&descTipo=IPE&CodigoInstituicao=1&numProtocolo=${doc.protocolo}&numSequencia=${doc.seq}&numVersao=${doc.ver}`;
  const t0 = Date.now(), c = new AbortController(), to = setTimeout(() => c.abort(), 30000);
  try {
    const r = await ctx.fetch(url, { headers: { 'User-Agent': UA }, signal: c.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.slice(0, 5).toString() !== '%PDF-') throw new Error('nao e PDF');
    return buf;
  } finally { clearTimeout(to); (ctx.tel.cvm_rad || {}).ms += Date.now() - t0; }
}
const linkRad = protocolo => `${RAD}frmExibirArquivoIPEExterno.aspx?NumeroProtocoloEntrega=${protocolo}`;
// Documento do RAD que divulga provento (aviso, fato relevante, comunicado, ata da administracao ou relatorio de proventos)
const RX_PROV = /dividend|juros sobre|jcp|j\.?c\.?p|provent|remunera..o aos acionistas|parcela/i;
function radEhProvento(d) {
  if (/inativo/i.test(d.status)) return false;
  if (/relat.rio proventos/i.test(d.categoria)) return true;
  if (/aviso aos acionistas|fato relevante|comunicado ao mercado|reuni.o da administra|assembleia/i.test(d.categoria)) return RX_PROV.test(d.assunto);
  return false;
}
// O que o aviso trata (pelo assunto): novo provento x atualizacao de evento ja anunciado
function radAssunto(d) {
  const a = d.assunto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  if (/ajuste|retifica|altera/.test(a)) return 'ajuste';
  if (/data de pagamento|pagamento da|pagamento de|parcela/.test(a) && !/declara|aprova|delibera/.test(a)) return 'pagamento';
  return 'anuncio';
}

// ───────────── Fundos.NET (FIIs) ─────────────
async function fnetListar(ctx, cnpj, n = 6) {
  const u = `${FNET}pesquisarGerenciadorDocumentosDados?d=1&s=0&l=${n}&o%5B0%5D%5BdataEntrega%5D=desc&tipoFundo=1&idCategoriaDocumento=14&idTipoDocumento=41&idEspecieDocumento=0&cnpjFundo=${cnpj}`;
  const j = JSON.parse(await req(ctx, 'fundosnet', u, { headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' } }));
  if (!Array.isArray(j.data)) throw new Error('Fundos.NET: resposta sem data');
  return j.data.map(d => ({ id: d.id, entrega: d.dataEntrega, versao: Number(d.versao) || 1, situacao: d.situacaoDocumento, status: d.descricaoStatus, modalidade: d.modalidade }));
}
function fnetXmlParaEventos(xml, ativo, doc) {
  const tag = (t, s) => { const m = new RegExp(`<${t}>([^<]*)</${t}>`).exec(s); return m ? m[1].trim() : null; };
  const out = [];
  for (const b of String(xml).split('<Provento>').slice(1)) {
    const isin = tag('CodISIN', b), cod = tag('CodNegociacao', b);
    if (isin !== ativo.isin && cod !== ativo.ticker) continue; // ignora recibo de subscricao (outro ISIN)
    for (const [bloco, tipo] of [['Rendimento', 'RENDIMENTO'], ['Amortizacao', 'AMORTIZACAO']]) {
      const m = new RegExp(`<${bloco}>([\\s\\S]*?)</${bloco}>`).exec(b);
      if (!m) continue;
      const v = Number(tag('ValorProvento', m[1])), base = tag('DataBase', m[1]), pg = tag('DataPagamento', m[1]);
      if (!(v > 0) || !base) continue;
      out.push({ ticker: ativo.ticker, classeAtivo: 'fiis', isin: ativo.isin, tipoFonte: tipo, valor: v, valorBase: 'bruto', dataCom: base,
        pagamento: pg ? { tipo: 'confirmado', data: pg } : { tipo: 'indefinido' }, situacao: doc && doc.situacao && doc.situacao !== 'A' ? 'cancelado' : 'aprovado',
        parcela: 1, parcelas: 1, idFonte: `${ativo.isin}|${tipo}|${base}`, isentoIR: tag('RendimentoIsentoIR', m[1]),
        anuncio: doc ? { em: instBR(doc.entrega), horaConfirmada: true, fonte: 'Fundos.NET (B3)', protocolo: String(doc.id), versao: doc.versao, link: `${FNET}exibirDocumento?id=${doc.id}&cvm=true` } : null,
        fonte: 'Fundos.NET (B3)', link: doc ? `${FNET}exibirDocumento?id=${doc.id}&cvm=true` : null });
    }
  }
  return out;
}
async function fnetXml(ctx, id) { return req(ctx, 'fundosnet', `${FNET}downloadDocumento?id=${id}`); }

// ───────────── Yahoo (reserva) ─────────────
async function yahooDiv(ctx, ticker) {
  const tx = await req(ctx, 'yahoo', `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker + '.SA')}?range=1mo&interval=1d&events=div`, { headers: { Accept: 'application/json' }, timeoutMs: 15000 });
  const r = JSON.parse(tx).chart.result[0], ev = (r.events && r.events.dividends) || {};
  // date = data-ex (10h de Brasilia); valor SOMA parcelas e tipos da mesma data-ex
  return Object.values(ev).map(e => ({ dataEx: new Date(e.date * 1000 - 3 * 36e5).toISOString().slice(0, 10), valor: Number(e.amount) })).filter(e => e.valor > 0);
}

module.exports = { UA, num, isoBR, instBR, req, jsonB3, linhasB3ParaEventos, b3Acao, b3Fundo, radListar, radCabecalho, radPdf, linkRad,
  radEhProvento, radAssunto, fnetListar, fnetXml, fnetXmlParaEventos, yahooDiv };
