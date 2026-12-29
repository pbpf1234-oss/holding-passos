'use strict';
// RESULTADOS DA CARTEIRA (pedido do dono, 25/12/2026): quando uma EMPRESA (CVM RAD) ou um FII (Fundos.NET) que esta na carteira
// publica resultado, relatorio gerencial ou informe mensal, avisa no ntfy NA HORA (GitHub Actions, de 30 em 30 min) com uma
// primeira leitura automatica tirada SO do documento oficial (trechos literais e numeros do XML; nada inventado).
// A analise completa (cards 02/03 ou 04 + Advogado do Diabo) e feita pelo robo das 18h30 (prompts/varredura_diaria.md, secao 1b),
// que grava em carteira_dados.json -> analisesResultados; a rodada seguinte deste robo copia para resultados.json e avisa no ntfy.
// Uso: node resultados.js   (fora do GitHub Actions = SIMULACAO: nao envia ntfy nem grava; RESULTADOS_ENVIAR=1 forca o envio)
//      RESULTADOS_DEMO_DIAS=20 node resultados.js  -> simula como se a base estivesse vazia ha 20 dias (mostra os avisos que teriam saido)

const fs = require('fs');
const path = require('path');
const F = require('./proventos_fontes.js');
const P = require('./proventos_pdf.js');

const ARQ = 'resultados.json';
const PASTA_TXT = 'resultados_textos';
const APP = 'https://pbpf1234-oss.github.io/holding-passos/';
const FNET = 'https://fnet.bmfbovespa.com.br/fnet/publico/';
const MAX_ITENS = 200, MAX_TXT = 120000, MAX_NTFY = 3800;

const lerJson = (dir, f, d) => { try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8').replace(/^﻿/, '')); } catch (e) { if (d !== undefined) return d; throw e; } };
const gravarJson = (dir, f, o) => { const p = path.join(dir, f); fs.writeFileSync(p + '.tmp', JSON.stringify(o, null, 1) + '\n', 'utf8'); fs.renameSync(p + '.tmp', p); };
const semAcento = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '');
const hojeBR = (agora = new Date()) => new Date(agora.getTime() - 3 * 36e5).toISOString().slice(0, 10);
const somaDias = (iso, n) => new Date(Date.parse(iso + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const dBR = iso => iso ? iso.slice(0, 10).split('-').reverse().join('/') : '';
const pct = (x, c = 2) => (x * 100).toFixed(c).replace('.', ',') + '%';
const n2 = (x, c = 2) => Number(x).toFixed(c).replace('.', ',');
const brlMi = x => 'R$ ' + (x / 1e6).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' mi';
const limpaAssunto = s => String(s || '').replace(/^\s*\|\s*/, '').replace(/\s*\|\s*-?\s*$/, '').trim();

// ───────────── classificacao dos documentos oficiais ─────────────
// periodo: "30/09/2026" -> "2026-09-30"; "11/2026" -> "2026-11"
function periodoDe(ref) {
  const s = String(ref || '').trim();
  let m = /^(\d{2})\/(\d{2})\/(\d{4})/.exec(s); if (m) return `${m[3]}-${m[2]}-${m[1]}`;
  m = /^(\d{2})\/(\d{4})$/.exec(s); if (m) return `${m[2]}-${m[1]}`;
  return null;
}
// trimestre pelo mes de referencia: 03=1T 06=2T 09=3T 12=4T (outro mes = mes/ano)
function rotuloTri(iso) {
  if (!iso) return '';
  const [a, m] = iso.split('-'); const t = { '03': '1T', '06': '2T', '09': '3T', '12': '4T' }[m];
  return t ? `${t}${a.slice(2)}` : `${m}/${a}`;
}
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const rotuloMes = iso => iso ? `${MESES[+iso.slice(5, 7) - 1]}/${iso.slice(0, 4)}` : '';

// documento do RAD (acoes) que e divulgacao de resultado: release/press-release, DFs anuais completas, ITR/DFP, fato relevante de resultado
function radTipo(d) {
  if (/inativo|cancelad/i.test(d.status || '')) return null;
  const cat = semAcento(d.categoria), tipo = semAcento(d.tipo), ass = semAcento(d.assunto);
  if (/^\s*(ITR|DFP)\s*$/i.test(cat)) return /DFP/i.test(cat) ? 'dfp' : 'itr';
  if (/ingles|english|version in english/i.test(tipo + ' ' + ass)) return null;
  // documento operacional periodico oficial (pedido do dono, 26/12/2026): informativo mensal da seguradora, reporte setorial,
  // relatorio de producao e vendas, previa operacional. O titulo muda de mes para mes: a regra olha o assunto.
  if (/comunicado ao mercado|dados economico-financeiros/i.test(cat) && /informativo mensal|reporte setorial|desempenho mensal|relatorio de producao|producao e vendas|previa operacional|dados operacionais/i.test(ass) && !/apresenta|transcri|teleconfer|webcast|calendario|datas? de divulga/i.test(tipo + ' ' + ass)) return 'operacional';
  if (/dados economico-financeiros/i.test(cat)) {
    if (/apresenta|transcri|teleconfer|webcast/i.test(ass)) return null;
    if (/press-release|release/i.test(tipo) || /resultad/i.test(ass)) return 'release';
    if (/demonstracoes financeiras anuais completas|informacoes trimestrais/i.test(tipo)) return 'dfp';
    return null;
  }
  if (/fato relevante|comunicado ao mercado/i.test(cat) && /(release|divulgacao) de resultad/i.test(ass) && !/apresenta|transcri|teleconfer|webcast|agenda|calendario|convite|data de divulga/i.test(tipo + ' ' + ass)) return 'release';
  return null;
}
// documento do Fundos.NET (FIIs): relatorio gerencial, informe mensal e trimestral estruturados
function fnetTipo(d) {
  if (d.st && d.st !== 'A') return null;
  const cat = semAcento(d.cat), tipo = semAcento(d.tipo);
  if (/^relatorios/i.test(cat) && /relatorio gerencial/i.test(tipo)) return 'relatorio';
  if (/informes periodicos/i.test(cat) && /informe mensal estruturado/i.test(tipo)) return 'informe_mensal';
  if (/informes periodicos/i.test(cat) && /informe trimestral estruturado/i.test(tipo)) return 'informe_trimestral';
  return null;
}
const NOME_TIPO = { operacional: 'Relatório operacional (mensal/trimestral)', release: 'Release de resultados', itr: 'ITR (balanço trimestral)', dfp: 'Demonstrações financeiras', relatorio: 'Relatório gerencial', informe_mensal: 'Informe mensal (CVM)', informe_trimestral: 'Informe trimestral (CVM)' };

// ───────────── comunicados em geral (pedido do dono, 26/12/2026: "me avisar tudo que sai, de acordo com a relevancia") ─────────────
// Relevancia: alta = aviso ntfy na hora (prioridade alta); media = aviso normal (um por ativo por rodada); rotina = so registro (vistos + comunicados/<T>.json).
// Mesma classificacao para CVM (RAD: categoria/tipo/assunto) e Fundos.NET (categoria/tipo/especie). Resultados (release, ITR/DFP, relatorio gerencial, informes)
// continuam no fluxo proprio (radTipo/fnetTipo) e nao passam por aqui.
const RE_PROV = /dividend|juros sobre (o )?capital|\bjcp\b|provento|rendimento|amortiza|bonifica/;
const RE_NEGOCIO = /aquisicao|alienacao|desinvestimento|(compra|venda|permuta) d[eoa]s? (um |uma )?(imove|ativo|participa|fazenda|terreno|galpa|shopping|laje|edific)|(compra|venda) (de|do) (imove|ativo)/;
function comClasse(d) {
  const n = x => semAcento(x).toLowerCase().replace(/\s+/g, ' ').trim();
  const cat = n(d.categoria), tipo = n(d.tipo), esp = n(d.especie), ass = n(d.assunto), tt = `${tipo} ${esp} ${ass}`, todo = `${cat} ${tt}`;
  const R = (slug, nome, relevancia) => ({ slug, nome, relevancia });
  if (/ingles|english/.test(tt)) return R('ingles', 'Versão em inglês', 'rotina');
  if (/^fato relevante/.test(cat)) return RE_PROV.test(tt) ? R('provento', 'Fato relevante (proventos)', 'media') : R('fato_relevante', 'Fato relevante', 'alta');
  if (/^relatorio proventos|^aviso aos cotistas/.test(cat) || /rendimentos e amortizacoes/.test(tipo)) return R('provento', 'Aviso de proventos', 'media');
  if (/laudo de avaliacao \(conclusao de negocio\)/.test(cat)) return R('compra_venda', 'Conclusão de negócio (compra/venda de ativo)', 'alta');
  if (/aquisicao\/alienacao de participacao acionaria/.test(tt)) return R('participacao_acionaria', 'Aquisição/alienação de participação acionária (art. 12)', 'media');
  if (/^(comunicado ao mercado|aviso aos acionistas|aviso ao mercado)/.test(cat)) {
    if (/^comunicado ao mercado/.test(cat) && /apresenta[cç]oes? a analistas/.test(tipo)) return R('apresentacao', 'Apresentação a analistas', 'rotina');
    if (RE_PROV.test(tt) && !/data prevista para a assembleia/.test(tt)) return R('provento', 'Aviso de proventos', 'media');
    if (RE_NEGOCIO.test(tt)) return R('compra_venda', 'Compra/venda de ativo ou participação', 'alta');
    if (/^aviso aos acionistas/.test(cat)) return R('aviso_acionistas', 'Aviso aos acionistas', 'media');
    if (/esclarecimentos/.test(tipo)) return R('esclarecimento', 'Esclarecimento à B3/CVM', 'media');
    return R('comunicado', 'Comunicado ao mercado', 'media');
  }
  if (/^reuniao da administracao/.test(cat)) return /conselho de administracao|conselho fiscal/.test(tipo) ? R('ata', `Ata: ${/fiscal/.test(tipo) ? 'Conselho Fiscal' : 'Conselho de Administração'}`, 'media') : R('ata_outros', 'Ata (comitê/diretoria)', 'rotina');
  if (/^assembleia/.test(cat)) return R('assembleia', `Assembleia (${String(d.tipo || '').trim() || 'AGO/AGE'})`, 'media');
  if (/^valores mobiliarios negociados e detidos/.test(cat)) return R('negociacao_administradores', 'Valores mobiliários negociados e detidos (administradores/controladores)', 'media');
  if (/^comunicacao sobre transacao entre partes relacionadas/.test(cat)) return R('partes_relacionadas', 'Transação entre partes relacionadas', 'media');
  if (/^(oferta publica de distribuicao|documentos de oferta de distribuicao)/.test(cat)) return /anuncio de inicio|aviso ao mercado|modificacao/.test(tt) ? R('oferta', 'Oferta pública de distribuição', 'media') : R('oferta_docs', 'Documento de oferta', 'rotina');
  if (/^atos de deliberacao do administrador/.test(cat)) return /emissao de cotas|alteracao do regulamento/.test(tt) ? R('ato_administrador', 'Ato do administrador (emissão de cotas/regulamento)', 'media') : R('ato_outros', 'Ato do administrador', 'rotina');
  if (/aumento de capital|mudanca de auditor/.test(todo)) return R('governanca', 'Aumento de capital / troca de auditor', 'media');
  return R('rotina', 'Documento de rotina', 'rotina');
}
const KW_COM = /aquisi|aliena|venda|compra|im[oó]ve|propriedade|participa[cç]|valor|R\$|dividend|rendimento|amortiza|juros|data[- ]com|pagamento|emiss[aã]o|cotas|assembleia|delibera|aprov|acordo|contrato|rating|taxa|multa|processo|decis[aã]o|total/i;
const NUNCA = /(?!)/;
// primeira leitura LITERAL: frases do proprio texto (ou, se nenhuma servir, o inicio do documento); nada estimado
function trechosCom(txt) {
  const ds = destaques(txt, KW_COM, 4, NUNCA); if (ds.length) return ds;
  const ini = String(txt || '').replace(/\s+/g, ' ').trim().slice(0, 400);
  return ini.length >= 40 ? ['Início do documento: ' + ini + (String(txt).length > 400 ? '…' : '')] : [];
}

// ───────────── leitura automatica (so o que esta no documento) ─────────────
const KW_ACAO = /receita|ebitda|lucro|preju[ií]zo|margem|roe\b|roic|d[ií]vida l[ií]quida|alavancagem|dividend|juros sobre|provent|guidance|carteira de cr[eé]dito|inadimpl|basileia|sinistralidade|produ[cç][aã]o|volume|capex|fluxo de caixa/i;
const FORA_ACAO = /envie uma mensagem|clique (aqui|no)|cadastre-se|mailing|\(\d{2}\)\s?\d{4}|^[¹²³⁴⁵⁶⁷⁸⁹]|copyright|all rights|disclaimer|aviso legal|este material|n[aã]o constitui|recomenda[cç][aã]o de investimento/i;
const FORA_FII = /ganho de capital|imposto|tributa|\bIR\b|isen[cç][aã]o|PF:|taxa de (administra|gest|performance)|administra[cç][aã]o, gest|escritura|cen[aá]rio (externo|internacional|macro)|\bEUA\b|petr[oó]leo|\bFed\b|treasur|rentabilidade passada|n[aã]o (representa|é garantia)|FGC/i;
const KW_FII = /vac[aâ]ncia|inadimpl|rendimento|distribu|resultado|ffo|ltv|cap rate|aluguel|loca[cç]|aquisi[cç]|aliena|venda|reserva|res[ií]duo|spread|cri|ipca|cdi|amortiza|emiss[aã]o|revisional|renova/i;
function destaques(texto, kw, max = 5, fora = FORA_ACAO) {
  const t = String(texto || '').slice(0, 20000).replace(/\r/g, '').replace(/([a-zà-ú,;])\n(?=[a-zà-ú(])/g, '$1 ').replace(/[ \t]+/g, ' ');
  const frases = t.split(/(?<=[.;!?])\s+|\n{2,}|\n(?=[A-ZÁÉÍÓÚ•\-–])/).map(s => s.replace(/\s*\n\s*/g, ' ').replace(/^[\s•·\-–▪●*|✓]+/, '').trim());
  const out = [], vistos = new Set();
  for (const f of frases) {
    if (f.length < 40 || f.length > 420 || !/\d/.test(f) || !kw.test(f)) continue;
    if (FORA_ACAO.test(f) || fora.test(f)) continue;
    if (/^\(?\d{1,2}\)\s/.test(f)) continue; // nota de rodape
    if ((f.match(/(?<![A-Za-z\d])[+-]?\d[\d.,]*%?(?![A-Za-z\d])/g) || []).length > 6) continue; // linha de tabela, nao frase
    if (f === f.toUpperCase() && f.length > 60) continue; // manchete em caixa alta cortada
    const k = f.slice(0, 60).toLowerCase(); if (vistos.has(k)) continue; vistos.add(k);
    out.push(f.length > 300 ? f.slice(0, 297).replace(/\s+\S*$/, '') + '…' : f);
    if (out.length >= max) break;
  }
  return out;
}
// Informe Mensal Estruturado (XML do Fundos.NET)
function lerInformeMensal(xml) {
  const tag = t => { const m = new RegExp(`<${t}(?:\\s[^>]*)?>([^<]*)</${t}>`).exec(xml); return m ? m[1].trim() : null; };
  const attr = (t, a) => { const m = new RegExp(`<${t}\\s[^>]*${a}="([^"]*)"`).exec(xml); return m ? m[1] : null; };
  const num = v => (v == null || v === '' ? null : (isFinite(+v) ? +v : null));
  const r = { competencia: tag('Competencia'), pl: num(tag('PatrimonioLiquido')), cotas: num(tag('NumCotasEmitidas')), vpCota: num(tag('ValorPatrCotas')),
    rentPatrimonial: num(tag('RentPatrimonialMes')), dyMes: num(tag('DividendYieldMes')), rentTotal: num(attr('RentEfetivaMensal', 'total')),
    cotistas: num(attr('Cotistas', 'total')), ativo: num(tag('Ativo')) };
  if (!(r.vpCota > 0) && r.pl > 0 && r.cotas > 0) r.vpCota = r.pl / r.cotas;
  return r;
}
function leituraInforme(inf, anterior, preco) {
  const L = [];
  if (inf.vpCota > 0) {
    let s = `Valor patrimonial: R$ ${n2(inf.vpCota)} por cota`;
    if (anterior && anterior.vpCota > 0 && anterior.competencia !== inf.competencia) { const v = inf.vpCota / anterior.vpCota - 1; s += ` (${v >= 0 ? '+' : ''}${pct(v)} vs. ${rotuloMes(anterior.competencia)})`; }
    L.push(s);
    if (preco > 0) { const pvp = preco / inf.vpCota; L.push(`P/VP ${n2(pvp)} com a cota a R$ ${n2(preco)} (${pvp < 1 ? 'abaixo' : pvp > 1 ? 'acima' : 'igual'} do patrimonial)`); }
  }
  const vazio = !inf.dyMes && !inf.rentPatrimonial; // XML sem rentabilidade preenchida: nao mostra 0,00% como se fosse dado
  if (!vazio && inf.dyMes != null) L.push(`Rendimento distribuído no mês: ${pct(inf.dyMes)} sobre o patrimônio`);
  if (!vazio && inf.rentPatrimonial != null) L.push(`Variação patrimonial no mês: ${pct(inf.rentPatrimonial)}`);
  if (inf.pl > 0) L.push(`Patrimônio líquido: ${brlMi(inf.pl)}${inf.cotistas ? ` · ${inf.cotistas.toLocaleString('pt-BR')} cotistas` : ''}`);
  return L;
}
// sinais objetivos da leitura automatica (nao e veredito: o veredito vem da analise completa)
function sinaisInforme(inf, anterior, preco) {
  const S = [];
  if (anterior && anterior.vpCota > 0 && inf.vpCota > 0 && anterior.competencia !== inf.competencia) {
    const v = inf.vpCota / anterior.vpCota - 1;
    if (v <= -0.02) S.push(`atenção: valor patrimonial caiu ${pct(-v, 1)} no mês`);
  }
  if (inf.rentPatrimonial != null && inf.rentPatrimonial <= -0.02) S.push(`atenção: perda patrimonial de ${pct(-inf.rentPatrimonial, 1)} no mês`);
  if (preco > 0 && inf.vpCota > 0 && preco / inf.vpCota < 0.9) S.push('cota negociando mais de 10% abaixo do patrimonial');
  return S;
}

// ───────────── ntfy ─────────────
function enviarNtfyPadrao({ fetch, url, topico }) {
  return async (titulo, corpo, extra = {}) => {
    const c = new AbortController(), to = setTimeout(() => c.abort(), 15000);
    try {
      const h = { Title: semAcento(titulo), Tags: extra.tags || 'bar_chart' };
      if (extra.click) h.Click = extra.click;
      if (extra.prioridade) h.Priority = String(extra.prioridade);
      h.Actions = `view, Abrir o app, ${APP}`;
      const r = await fetch(url + topico, { method: 'POST', headers: h, body: corpo.length > MAX_NTFY ? corpo.slice(0, MAX_NTFY - 1) + '…' : corpo, signal: c.signal });
      if (!r.ok) throw new Error('ntfy HTTP ' + r.status);
      return 'enviado';
    } finally { clearTimeout(to); }
  };
}

// ───────────── aviso do proprio app (Web Push) ─────────────
// Liga sozinho quando existem: chave publica (lanc_canal.js VAPID_PUB), secret VAPID_PRIVATE, secret LANC_KEY e ao menos um aparelho inscrito.
async function prepararPush(opt, dir, log, falhas) {
  if (opt.push === false) return null;
  const Canal = require('./lanc_canal.js'), WP = opt.webpush || require('./webpush.js');
  const pub = opt.vapidPub || Canal.VAPID_PUB, priv = opt.vapidPriv || process.env.VAPID_PRIVATE, chave = opt.lancKey || process.env.LANC_KEY;
  if (!pub || !priv || !chave) return null;
  const arq = path.join(dir, 'push_inscricoes.json');
  let lista; try { lista = await WP.lerInscricoes(arq, chave); } catch (e) { falhas.push('aviso do app: lista de aparelhos ilegível'); return null; }
  if (!lista.length) return null;
  const fora = new Set(), diag = []; let enviados = 0, erros = 0;
  // diagnostico sem dado sensivel (repositorio publico): so o tipo de servico de push, a data da inscricao e o resultado; nunca endpoint nem chave
  const cat = u => { const h = String(u || ''); return /fcm\.googleapis|android\.googleapis/.test(h) ? 'Chrome/Android (FCM)' : /mozilla/.test(h) ? 'Firefox' : /push\.apple/.test(h) ? 'Safari/iPhone' : /notify\.windows/.test(h) ? 'Edge/Windows' : 'outro'; };
  return {
    async enviar(m) {
      let ok = false;
      const aviso = { title: m.titulo, body: m.corpo, tag: m.it.id, hash: '#resultado=' + encodeURIComponent(m.it.id) };
      for (const x of lista) {
        if (fora.has(x)) continue;
        try { const r = await WP.enviar(x.sub, aviso, { pub, priv, sujeito: APP, fetchFn: opt.fetchPush || opt.fetch || globalThis.fetch }); diag.push(cat(x.sub && x.sub.endpoint) + ', inscrito em ' + String(x.em || '?').slice(0, 16) + ': ' + r); if (r === 'expirada') fora.add(x); else { ok = true; enviados++; } }
        catch (e) { erros++; diag.push(cat(x.sub && x.sub.endpoint) + ', inscrito em ' + String(x.em || '?').slice(0, 16) + ': erro ' + String(e.message).slice(0, 60)); }
      }
      return ok;
    },
    async fechar() {
      if (fora.size) await WP.gravarInscricoes(arq, chave, lista.filter(x => !fora.has(x)));
      if (erros) falhas.push(`aviso do app: ${erros} envio(s) falharam`);
      log(`aviso do app: ${enviados} entregue(s) ao serviço de push, ${fora.size} aparelho(s) expirado(s), ${erros} falha(s)` + (diag.length ? ' [' + diag.join(' | ') + ']' : ''));
    }
  };
}

// ───────────── coleta ─────────────
async function fnetListarTodos(ctx, cnpj, n = 12) {
  const u = `${FNET}pesquisarGerenciadorDocumentosDados?d=1&s=0&l=${n}&o%5B0%5D%5BdataEntrega%5D=desc&tipoFundo=1&idCategoriaDocumento=0&idTipoDocumento=0&idEspecieDocumento=0&cnpjFundo=${cnpj}`;
  const j = JSON.parse(await F.req(ctx, 'fundosnet', u, { headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' } }));
  if (!Array.isArray(j.data)) throw new Error('Fundos.NET: resposta sem data');
  return j.data.map(d => ({ id: d.id, cat: d.categoriaDocumento || '', tipo: d.tipoDocumento || '', ref: d.dataReferencia || '', esp: d.especieDocumento || '', ass: d.assuntos || '', ent: d.dataEntrega || '', st: d.situacaoDocumento || 'A', versao: Number(d.versao) || 1 }));
}
async function fnetBaixar(ctx, id) {
  const t0 = Date.now(), c = new AbortController(), to = setTimeout(() => c.abort(), 45000);
  try {
    const r = await ctx.fetch(`${FNET}downloadDocumento?id=${id}`, { headers: { 'User-Agent': F.UA }, signal: c.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    let buf = Buffer.from(await r.arrayBuffer());
    if (buf.slice(0, 5).toString() !== '%PDF-' && /^"?[A-Za-z0-9+/=\s]+"?$/.test(buf.slice(0, 200).toString())) { // algumas versoes devolvem base64
      const b = Buffer.from(buf.toString().replace(/^"|"$/g, ''), 'base64'); if (b.slice(0, 5).toString() === '%PDF-') buf = b;
    }
    return buf;
  } finally { clearTimeout(to); const tel = ctx.tel.fundosnet; if (tel) tel.ms += Date.now() - t0; }
}
const linkFnet = id => `${FNET}exibirDocumento?id=${id}&cvm=true`;
const linkFnetPdf = id => `${FNET}downloadDocumento?id=${id}`;
// Acoes: visualizador da CVM pelo protocolo (o frmDownloadDocumento entrega o arquivo sem nome .pdf e nao abre no Android) = mesma regra do linkDoc do app.js.
const linkRadDoc = d => F.linkRad(d.protocolo);
// forma de download da CVM: so para comunicados.js (o app converte para o visualizador pelo numProtocolo)
const linkRadForm = d => d.seq && d.ver ? `https://www.rad.cvm.gov.br/ENET/frmDownloadDocumento.aspx?Tela=ext&descTipo=IPE&CodigoInstituicao=1&numProtocolo=${d.protocolo}&numSequencia=${d.seq}&numVersao=${d.ver}` : null;
// Fundos.NET: documento estruturado/informe e XML (nao e PDF) -> exibirDocumento; os demais vem como PDF com nome .pdf -> downloadDocumento.
const fnetXml = d => /estruturado|informe (mensal|trimestral|anual)/i.test(`${d.tipo || ''} ${d.cat || ''}`);

// ───────────── nucleo ─────────────
async function rodar(opt = {}) {
  const dir = opt.dir || __dirname;
  const ctx = { fetch: opt.fetch || globalThis.fetch, tel: {}, sleep: opt.sleep || (ms => new Promise(r => setTimeout(r, ms))) };
  const agora = opt.agora || new Date(), hoje = hojeBR(agora), agoraISO = agora.toISOString();
  const enviarAtivo = opt.enviarAtivo != null ? opt.enviarAtivo : (process.env.RESULTADOS_ENVIAR === '1' || (!!process.env.GITHUB_ACTIONS && process.env.RESULTADOS_ENVIAR !== '0'));
  const enviar = opt.enviar || enviarNtfyPadrao({ fetch: ctx.fetch, url: process.env.NTFY_URL || 'https://ntfy.sh/', topico: process.env.NTFY_TOPIC || 'holding-paulo-passos-9842' });
  const pausa = () => ctx.sleep(opt.pausaMs != null ? opt.pausaMs : 400);
  const log = opt.log || console.log;
  const demoDias = opt.demoDias != null ? opt.demoDias : (+process.env.RESULTADOS_DEMO_DIAS || 0);

  const dados = lerJson(dir, 'carteira_dados.json');
  const cad = (lerJson(dir, 'proventos_cadastro.json', { ativos: {} }).ativos) || {};
  const cot = (lerJson(dir, 'cotacoes.json', { cotacoes: {} }).cotacoes) || {};
  let est = demoDias ? null : lerJson(dir, ARQ, null);
  const semear = !est && !demoDias; // 1a rodada: marca tudo que ja existe como visto, sem avisar (nao inunda o celular)
  est = est || { versao: 1, criadoEm: agoraISO, vistos: {}, ultimoInforme: {}, itens: [] };
  est.vistos = est.vistos || {}; est.ultimoInforme = est.ultimoInforme || {}; est.itens = est.itens || []; est.comSemeado = est.comSemeado || {};
  const semeadoCom = t => !demoDias && !est.comSemeado[t];     // comunicados: cada ativo e semeado uma vez (sem avisar o historico), inclusive ativo que entra na carteira depois
  const MAX_PDF = 8; let lidos = 0, rotinas = 0; const comNovos = [];
  const corteDemo = demoDias ? somaDias(hoje, -demoDias) : null;

  const alvos = (dados.ativos || []).filter(a => a.qtd > 0 && (a.classe === 'acoes' || a.classe === 'fiis') && !/\s/.test(a.ticker));
  const precoDe = a => { const c = cot[a.ticker]; return c && c.p > 0 ? c.p : (a.preco > 0 ? a.preco : null); };
  const falhas = [], novosAvisos = [];
  const porId = new Map(est.itens.map(i => [i.id, i]));
  const textoArq = id => `${PASTA_TXT}/${id.replace(/[^A-Za-z0-9_-]/g, '_')}.txt`;
  const gravarTexto = (rel, txt) => { if (!enviarAtivo && !opt.gravarSempre) return; const p = path.join(dir, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, String(txt).slice(0, MAX_TXT), 'utf8'); };

  // registra um documento novo no item (ticker + periodo); devolve o item e se ele e novo
  function registrar(a, tipo, periodo, doc) {
    const fii = a.classe === 'fiis', per = fii ? periodo.slice(0, 7) : periodo;
    const id = `${a.ticker}-${fii ? 'fii' : 'res'}-${per}`;
    let it = porId.get(id), novo = false;
    if (!it) {
      it = { id, ticker: a.ticker, classe: a.classe, periodo: per, rotulo: fii ? rotuloMes(per) : rotuloTri(per), detectadoEm: agoraISO, docs: [], leitura: [], sinais: [], status: 'aguardando_analise', analise: null };
      porId.set(id, it); est.itens.unshift(it); novo = true;
    }
    it.docs.push(doc); it.atualizadoEm = agoraISO;
    if (it.status === 'analisado' && !novo) it.reanalisar = true; // documento novo depois da analise: o robo das 18h30 revisa
    return { it, novo };
  }

  // comunicado novo (alta/media): item proprio em resultados.json (status aguardando_analise) + primeira leitura literal do PDF
  async function registrarCom(a, cls, meta, doc, lerPdf) {
    const id = `${a.ticker}-com-${doc.protocolo}`; if (porId.has(id)) return;
    const dia = (doc.entregaEm || agoraISO).slice(0, 10);
    const it = { id, ticker: a.ticker, classe: a.classe, tipo: cls.slug, nome: cls.nome, relevancia: cls.relevancia, categoria: meta.categoria, tipoDoc: meta.tipoDoc, assunto: doc.assunto, protocolo: String(doc.protocolo),
      periodo: dia, rotulo: dBR(dia), detectadoEm: agoraISO, atualizadoEm: agoraISO, docs: [doc], leitura: [], sinais: [], status: 'aguardando_analise', analise: null };
    porId.set(id, it); est.itens.unshift(it);
    if (lerPdf && cls.slug !== 'negociacao_administradores' && lidos < MAX_PDF) {   // formularios de negociacao nao tem texto util; limite de PDFs por rodada
      lidos++;
      try { const txt = P.textoPdf(await lerPdf()); await pausa(); const rel = textoArq(`${id}__${doc.chave}`); gravarTexto(rel, txt); doc.texto = rel; it.leitura = trechosCom(txt); }
      catch (e) { doc.erroTexto = e.message; }
    }
    comNovos.push(it);
  }

  for (const a of alvos) {
    const c = cad[a.ticker];
    try {
      if (!c) throw new Error('sem cadastro em proventos_cadastro.json');
      if (a.classe === 'acoes') {
        if (!c.codCvm) throw new Error('sem codigo CVM');
        const de = corteDemo || somaDias(hoje, semear ? -120 : -4);
        const docs = await F.radListar(ctx, c.codCvm, de, hoje); await pausa();
        for (const d of docs) {
          const tipo = radTipo(d); if (!tipo || !d.protocolo) continue;
          const chave = `rad:${d.protocolo}v${d.versao}`;
          if (est.vistos[chave]) continue;
          est.vistos[chave] = agoraISO.slice(0, 10);
          if (semear) continue;
          const periodo = periodoDe(d.dataRef) || hoje;
          const doc = { chave, tipo, nome: NOME_TIPO[tipo], assunto: limpaAssunto(d.assunto), entregaEm: F.instBR(d.entrega), fonte: 'CVM (RAD)', link: F.linkRad(d.protocolo) };
          const { it, novo } = registrar(a, tipo, periodo, doc);
          // primeira leitura: trechos literais do PDF (release/DF/relatorio operacional; ITR/DFP sao formularios)
          if (tipo === 'release' || tipo === 'dfp' || tipo === 'operacional') {
            try {
              const txt = P.textoPdf(await F.radPdf(ctx, d)); await pausa();
              const rel = textoArq(`${it.id}__${chave}`); gravarTexto(rel, txt); doc.texto = rel;
              if (!it.leitura.length) it.leitura = destaques(txt, KW_ACAO);
            } catch (e) { doc.erroTexto = e.message; }
          }
          novosAvisos.push({ it, doc, novo });
        }
        // demais documentos (comunicados em geral)
        const semC = semeadoCom(a.ticker);
        for (const d of docs) {
          if (!d.protocolo || radTipo(d) || /inativo|cancelad/i.test(d.status || '')) continue;
          const chave = `rad:${d.protocolo}v${d.versao}`;
          if (est.vistos[chave]) continue;
          const entregaEm = F.instBR(d.entrega);
          if (corteDemo && entregaEm && entregaEm.slice(0, 10) < corteDemo) continue;
          est.vistos[chave] = agoraISO.slice(0, 10);
          if (semear || semC) continue;
          const assunto = limpaAssunto(d.assunto), cls = comClasse({ categoria: d.categoria, tipo: d.tipo, assunto });
          if (cls.relevancia === 'rotina') { rotinas++; continue; }
          const doc = { chave, tipo: cls.slug, nome: cls.nome, assunto, entregaEm, fonte: 'CVM (RAD)', protocolo: String(d.protocolo), link: linkRadDoc(d), linkCvm: linkRadForm(d), rotuloLink: 'Documento' };
          await registrarCom(a, cls, { categoria: d.categoria, tipoDoc: d.tipo }, doc, d.seq && d.ver ? () => F.radPdf(ctx, d) : null);
        }
        est.comSemeado[a.ticker] = est.comSemeado[a.ticker] || agoraISO;
      } else {
        if (!c.cnpj) throw new Error('sem CNPJ');
        const semC = semeadoCom(a.ticker);
        const docs = await fnetListarTodos(ctx, c.cnpj, semear || demoDias || semC ? 60 : 30); await pausa();
        for (const d of docs.sort((x, y) => String(x.id).localeCompare(String(y.id), 'en', { numeric: true }))) {
          const tipo = fnetTipo(d); if (!tipo) continue;
          const chave = `fnet:${d.id}`;
          if (est.vistos[chave]) continue;
          const entregaEm = F.instBR(d.ent);
          if (corteDemo && entregaEm && entregaEm.slice(0, 10) < corteDemo) continue;
          est.vistos[chave] = agoraISO.slice(0, 10);
          const periodo = periodoDe(d.ref) || hoje;
          if (tipo === 'informe_mensal' && (semear || !est.ultimoInforme[a.ticker] || est.ultimoInforme[a.ticker].competencia < periodo.slice(0, 7))) {
            // guarda o ultimo informe (base para a variacao do mes seguinte), inclusive na semeadura
            try {
              const inf = lerInformeMensal((await fnetBaixar(ctx, d.id)).toString('utf8')); await pausa();
              if (!semear) {
                const ant = est.ultimoInforme[a.ticker] || null, preco = precoDe(a);
                const doc = { chave, tipo, nome: NOME_TIPO[tipo], assunto: `Competência ${rotuloMes(periodo)}`, entregaEm, fonte: 'Fundos.NET (B3/CVM)', link: linkFnet(d.id), numeros: { ...inf, preco } };
                const { it, novo } = registrar(a, tipo, periodo, doc);
                it.numeros = doc.numeros; it.leitura = [...leituraInforme(inf, ant, preco), ...it.leitura.filter(l => !/^(Valor patrimonial|P\/VP|Rendimento distribu|Varia[cç][aã]o patrimonial|Patrim[oô]nio l[ií]quido)/.test(l))].slice(0, 8);
                it.sinais = sinaisInforme(inf, ant, preco);
                novosAvisos.push({ it, doc, novo });
              }
              if (inf.competencia) est.ultimoInforme[a.ticker] = { competencia: inf.competencia.slice(0, 7), vpCota: inf.vpCota, pl: inf.pl, dyMes: inf.dyMes };
            } catch (e) { falhas.push(`Informe ${a.ticker}: ${e.message}`); delete est.vistos[chave]; }
            continue;
          }
          if (semear) continue;
          const doc = { chave, tipo, nome: NOME_TIPO[tipo], assunto: tipo === 'relatorio' ? `Referência ${rotuloMes(periodo)}` : `Referência ${d.ref}`, entregaEm, fonte: 'Fundos.NET (B3/CVM)', link: linkFnet(d.id) };
          const { it, novo } = registrar(a, tipo, periodo, doc);
          if (tipo === 'relatorio') {
            try {
              const buf = await fnetBaixar(ctx, d.id); await pausa();
              if (buf.slice(0, 5).toString() === '%PDF-') {
                const txt = P.textoPdf(buf); const rel = textoArq(`${it.id}__${chave}`); gravarTexto(rel, txt); doc.texto = rel;
                const ds = destaques(txt, KW_FII, 5, FORA_FII);
                it.leitura = [...it.leitura.filter(l => /^(Valor patrimonial|P\/VP|Rendimento distribu|Varia[cç][aã]o patrimonial|Patrim[oô]nio l[ií]quido)/.test(l)), ...ds].slice(0, 8);
              }
            } catch (e) { doc.erroTexto = e.message; }
          }
          novosAvisos.push({ it, doc, novo });
        }
        // demais documentos do fundo (fato relevante, comunicado, aviso de rendimentos, assembleia, compra/venda de imovel...)
        for (const d of docs) {
          if (d.st !== 'A' || fnetTipo(d)) continue;
          const chave = `fnet:${d.id}`;
          if (est.vistos[chave]) continue;
          const entregaEm = F.instBR(d.ent);
          if (corteDemo && entregaEm && entregaEm.slice(0, 10) < corteDemo) continue;
          est.vistos[chave] = agoraISO.slice(0, 10);
          if (semear || semC) continue;
          const assunto = String(d.ass || '').trim(), cls = comClasse({ categoria: d.cat, tipo: d.tipo, especie: d.esp, assunto });
          if (cls.relevancia === 'rotina') { rotinas++; continue; }
          const doc = { chave, tipo: cls.slug, nome: cls.nome, assunto: assunto || [d.cat, d.tipo].map(x => String(x).trim()).filter(Boolean).join(' - '), entregaEm, fonte: 'Fundos.NET (B3/CVM)', protocolo: String(d.id), link: fnetXml(d) ? linkFnet(d.id) : linkFnetPdf(d.id), rotuloLink: fnetXml(d) ? 'Documento' : 'PDF', visualizar: linkFnet(d.id) };
          await registrarCom(a, cls, { categoria: String(d.cat).trim(), tipoDoc: String(d.tipo).trim() }, doc, async () => { const b = await fnetBaixar(ctx, d.id); if (b.slice(0, 5).toString() !== '%PDF-') throw new Error('nao e PDF'); return b; });
        }
        est.comSemeado[a.ticker] = est.comSemeado[a.ticker] || agoraISO;
      }
    } catch (e) { falhas.push(`${a.ticker}: ${e.message}`); }
  }

  // analises completas publicadas pelo robo das 18h30 (carteira_dados.json -> analisesResultados) -> resultados.json + ntfy
  const analisesNovas = [];
  for (const an of Array.isArray(dados.analisesResultados) ? dados.analisesResultados : []) {
    if (!an || !an.id) continue;
    const it = porId.get(an.id); if (!it) continue;
    const rev = an.revisao || an.data || '';
    if (it.analise && (it.analise.revisao || it.analise.data || '') === rev) continue;
    it.analise = an; it.status = 'analisado'; it.analisadoEm = agoraISO; delete it.reanalisar;
    // semAviso (dono, 28/12/2026: relatorios antigos lidos para o especialista conhecer a evolucao): entra no app sem aviso;
    // o aviso do fundo sai uma vez, na analise mais nova, com o resumo da evolucao
    if (an.semAviso) { delete it.avisoPendente; continue; }
    analisesNovas.push(it);
  }

  // avisos: um por ticker+periodo nesta rodada (junta documentos que sairam juntos)
  const grupos = new Map();
  for (const x of novosAvisos) { const g = grupos.get(x.it.id) || { it: x.it, docs: [], novo: false }; g.docs.push(x.doc); g.novo = g.novo || x.novo; grupos.set(x.it.id, g); }
  const msgs = [];
  // Aviso unico com a analise (dono, 28/12/2026: "rodou, viu que tem, ja passa para o analista e me notifica depois que o
  // analista devolver"). Com espera > 0 o documento novo NAO gera aviso seco: fica avisoPendente ate a analise chegar;
  // passado o prazo sem analise (PC desligado, falha), sai um aviso curto dizendo que o documento saiu e a analise esta pendente.
  const esperaMin = opt.esperaAnaliseMin != null ? opt.esperaAnaliseMin : (+process.env.RESULTADOS_ESPERA_ANALISE_MIN || 0);
  for (const g of grupos.values()) {
    const it = g.it, fii = it.classe === 'fiis';
    if (esperaMin > 0 && !it.analise) { if (!it.avisoPendente) it.avisoPendente = agoraISO; continue; }
    const titulo = `${fii ? 'FII' : 'Resultado'}: ${it.ticker} ${it.rotulo} - ${g.docs.map(d => d.nome).join(' + ')}`;
    const L = [];
    for (const d of g.docs) L.push(`${d.nome} publicado ${d.entregaEm ? 'em ' + dBR(d.entregaEm) + ' ' + d.entregaEm.slice(11, 16) : ''} (${d.fonte})${d.assunto && !fii ? ': ' + d.assunto : ''}`);
    if (it.sinais && it.sinais.length) L.push('', ...it.sinais.map(s => '⚠ ' + s));
    if (it.leitura.length) L.push('', 'Primeira leitura (trechos do documento oficial):', ...it.leitura.map(s => '• ' + s));
    else L.push('', 'Não consegui extrair o texto do documento; a análise completa vai ler direto da fonte.');
    L.push('', `Análise completa: robô das 18h30 (${fii ? 'Mesa FIIs' : 'Mesas Ações'} + Advogado do Diabo), também no app em Alertas > Resultados.`);
    msgs.push({ titulo, corpo: L.join('\n'), click: g.docs[0].link, it, tags: fii ? 'office' : 'bar_chart' });
  }
  if (esperaMin > 0) for (const it of est.itens) {
    if (!it.avisoPendente || it.analise || agora - Date.parse(it.avisoPendente) < esperaMin * 60e3) continue;
    const d = (it.docs || [])[0] || {}, fii = it.classe === 'fiis';
    const L = [`${(it.docs || []).map(x => x.nome).join(' + ') || 'Documento'} publicado${d.entregaEm ? ' em ' + dBR(d.entregaEm) + ' ' + d.entregaEm.slice(11, 16) : ''} (${d.fonte || 'fonte oficial'}).`,
      '', 'A análise do especialista ainda não ficou pronta; ela chega num novo aviso assim que sair.'];
    if (it.leitura && it.leitura.length) L.push('', 'Primeira leitura (trechos do documento oficial):', ...it.leitura.slice(0, 3).map(x => '• ' + x));
    msgs.push({ titulo: `${fii ? 'FII' : 'Resultado'}: ${it.ticker} ${it.rotulo} - análise pendente`, corpo: L.join('\n'), click: d.link || APP, it, tags: fii ? 'office' : 'bar_chart' });
    delete it.avisoPendente;
  }
  for (const it of analisesNovas) {
    const an = it.analise, v = String(an.veredito || '').toUpperCase();
    delete it.avisoPendente;
    const nomeDoc = (it.docs || []).map(d => d.nome).join(' + ');
    const titulo = `${it.ticker} ${it.rotulo}${nomeDoc ? ': ' + nomeDoc : ''} analisado${v ? ' - ' + v : ''}`;
    const L = [];
    if (an.manchete) L.push(an.manchete);
    if (an.acao) L.push('O que fazer: ' + an.acao);
    // resumoAviso = conclusao em poucas linhas para o celular; a analise inteira fica no app (toque no aviso)
    if (an.resumoAviso) L.push('', String(an.resumoAviso).replace(/\*\*/g, ''), '', 'Análise completa no app: Alertas > Resultados (toque no aviso).');
    else if (an.texto) L.push('', String(an.texto).replace(/\*\*/g, ''));
    if (an.advogado && !an.resumoAviso) L.push('', 'Advogado do Diabo: ' + an.advogado);
    msgs.push({ titulo, corpo: L.join('\n'), click: APP, it, tags: v === 'NEGATIVO' ? 'warning' : v === 'POSITIVO' ? 'white_check_mark' : 'memo', prioridade: v === 'NEGATIVO' ? 4 : 3 });
  }

  // comunicados: alta = um aviso por documento (prioridade alta); media = um aviso por ativo na rodada
  const dh = e => e ? `${dBR(e)} ${e.slice(11, 16)}` : '';
  const linhaCom = it => { const d = it.docs[0]; return [`${it.nome} publicado em ${dh(d.entregaEm)} (${d.fonte})${d.assunto ? ': ' + d.assunto : ''}`]; };
  for (const it of comNovos.filter(i => i.relevancia === 'alta')) {
    const d = it.docs[0], L = [...linhaCom(it), `Relevância: ALTA`];
    if (it.leitura.length) L.push('', 'Primeira leitura (trechos do documento oficial):', ...it.leitura.map(x => '• ' + x)); else L.push('', 'Não consegui extrair o texto do documento; abra o link e a análise completa lê direto da fonte.');
    L.push('', `${d.rotuloLink || 'Documento'}: ` + d.link, '', 'Análise completa: robô das 18h30, também no app em Alertas.');
    msgs.push({ titulo: `${it.nome}: ${it.ticker}`, corpo: L.join('\n'), click: d.link, it, tags: 'rotating_light', prioridade: 4 });
  }
  const porTicker = new Map();
  for (const it of comNovos.filter(i => i.relevancia === 'media')) { const g = porTicker.get(it.ticker) || []; g.push(it); porTicker.set(it.ticker, g); }
  for (const [tk, its] of porTicker) {
    const L = [];
    for (const it of its) { const d = it.docs[0]; L.push(`• ${it.nome} - ${dh(d.entregaEm)}${d.assunto ? ': ' + d.assunto : ''}`, ...it.leitura.slice(0, 1).map(x => '   ' + x), `   ${d.rotuloLink || 'Documento'}: ` + d.link); }
    msgs.push({ titulo: `Comunicado${its.length > 1 ? 's' : ''}: ${tk}${its.length > 1 ? ' (' + its.length + ')' : ' - ' + its[0].nome}`, corpo: L.join('\n'), click: its[0].docs[0].link, it: its[0], its, tags: 'page_facing_up' });
  }

  est.itens = est.itens.slice(0, MAX_ITENS);
  const corte = somaDias(hoje, -500);
  for (const k of Object.keys(est.vistos)) if (est.vistos[k] < corte) delete est.vistos[k];
  est.atualizadoEm = agoraISO; est.ultimaVarredura = { em: agoraISO, ativos: alvos.length, falhas, semeadura: semear || undefined };

  const res = { semeadura: semear, avisos: msgs.length, comunicadosNovos: comNovos.length, comunicadosRotina: rotinas, documentosNovos: novosAvisos.length, analisesNovas: analisesNovas.length, falhas, est, msgs };
  if (!enviarAtivo) { for (const m of msgs) log(`\n[SIMULACAO] ${m.titulo}\n${m.corpo}\n→ ${m.click}`); log(`\nSIMULACAO: ${msgs.length} aviso(s), ${falhas.length} falha(s)${falhas.length ? ': ' + falhas.join(' | ') : ''}`); return res; }

  // grava ANTES de avisar (se o push falhar, a proxima rodada nao repete; melhor faltar um aviso do que repetir)
  gravarJson(dir, ARQ, est);
  if (opt.salvar) await opt.salvar('reserva');
  // aviso do proprio app (Web Push) junto com o ntfy; o ntfy fica de reserva ate o dono confirmar que o do app chega (RESULTADOS_NTFY=0 desliga)
  const app = msgs.length ? await prepararPush(opt, dir, log, falhas) : null;
  const ntfyLigado = opt.ntfy != null ? opt.ntfy : process.env.RESULTADOS_NTFY !== '0' || !app;
  for (const m of msgs) {
    let ok = false;
    if (ntfyLigado) {
      try { await enviar(m.titulo, m.corpo, { click: m.click, tags: m.tags, prioridade: m.prioridade }); ok = true; }
      catch (e) { falhas.push(`ntfy ${m.it.ticker}: ${e.message}`); }
    }
    const noApp = app ? await app.enviar(m) : false;
    const em = new Date().toISOString();
    for (const x of (m.its || [m.it])) { if (ok || noApp) x.avisadoEm = em; if (noApp) x.avisadoAppEm = em; }
  }
  if (app) await app.fechar();
  gravarJson(dir, ARQ, est);
  log(`resultados: ${semear ? 'SEMEADURA (nada avisado), ' : ''}${novosAvisos.length} documento(s) novo(s), ${comNovos.length} comunicado(s) (${rotinas} de rotina so registrado), ${analisesNovas.length} análise(s) nova(s), ${msgs.length} aviso(s), ${falhas.length} falha(s)${falhas.length ? ': ' + falhas.join(' | ') : ''}`);
  return res;
}

module.exports = { enviarNtfyPadrao, prepararPush, rodar, comClasse, trechosCom, radTipo, fnetTipo, periodoDe, rotuloTri, rotuloMes, destaques, lerInformeMensal, leituraInforme, sinaisInforme, KW_ACAO, KW_FII };

if (require.main === module) {
  const { execSync } = require('child_process');
  const salvar = process.env.RESULTADOS_SALVAR_CMD ? async fase => { execSync(process.env.RESULTADOS_SALVAR_CMD, { stdio: 'inherit', env: { ...process.env, RESULTADOS_FASE: fase } }); } : null;
  rodar({ salvar }).then(r => { if (r.falhas.length && r.falhas.length >= 10) process.exitCode = 1; }).catch(e => { console.error('ERRO resultados:', e.stack || e.message); process.exitCode = 1; });
}
