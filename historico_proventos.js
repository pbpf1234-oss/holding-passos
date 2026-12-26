#!/usr/bin/env node
'use strict';
// historico_proventos.js - mapa de dividendos pelo costume de cada ativo (pedido do dono, 26/12/2026).
//   node historico_proventos.js [TICKER...] [--sem-yahoo] [--sem-ri] [--sem-ajuste]
// Escreve proventos_historico.json: 2021-2026 de TODAS as acoes e FIIs da carteira e do radar (carteira_dados.json) que tem cadastro
// em proventos_cadastro.json (ISIN/CNPJ/emissor). Evento = { ticker, tipo (DIV|JCP|RENDIMENTO|AMORTIZACAO|OUTRO|null), valor (R$ por acao/cota, bruto),
// dataCom, dataEx, pagamento, extraordinario (true|false|null), fonte { nome, oficial, link } }.
// Fontes, em ordem de confianca:
//   1. FIIs: Fundos.NET (B3), informe "Rendimentos e Amortizacoes" (XML estruturado de cada anuncio) - OFICIAL, 2021-2026.
//   2. Acoes e fundos em 2026: B3 (Empresas Listadas), lista de proventos do ISIN - OFICIAL (so cobre o ano corrente; a B3 nao devolve historico mais antigo).
//   3. Acoes de 2021 a 2025: site de RI de cada empresa (historico_proventos_ri.js, chamado no fim) - OFICIAL onde mapeado; onde nao, Yahoo Finance (fonte nao oficial, so pista; sem tipo e sem data-com) - marcado oficial:false.
// Regra da casa: sem dado = fica fora (e vai para semDado); nada e estimado. User-Agent honesto; nao contorna bloqueio (Cloudflare => para o ativo e registra).
const fs = require('fs'), path = require('path');
const P = require('./proventos_fontes.js');
const DIR = __dirname;
const UA = 'HoldingPP-historico-proventos/1.0 (leitura de dados publicos; uso pessoal)';
const ANO_INI = 2021;
const FNET = 'https://fnet.bmfbovespa.com.br/fnet/publico/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
// lista paginada (a API do Fundos.NET recusa l > 200): 100 por pagina
async function listarFnet(ctx, cnpj, maxPaginas = 6) {
  const out = [];
  for (let p = 0; p < maxPaginas; p++) {
    const u = `${FNET}pesquisarGerenciadorDocumentosDados?d=1&s=${p * 100}&l=100&o%5B0%5D%5BdataEntrega%5D=desc&tipoFundo=1&idCategoriaDocumento=14&idTipoDocumento=41&idEspecieDocumento=0&cnpjFundo=${cnpj}`;
    const j = JSON.parse(await P.req(ctx, 'fundosnet', u, { headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' } }));
    if (!Array.isArray(j.data)) throw new Error('Fundos.NET: resposta sem data');
    out.push(...j.data.map(d => ({ id: d.id, entrega: d.dataEntrega, versao: Number(d.versao) || 1, situacao: d.situacaoDocumento, status: d.descricaoStatus })));
    const ult = out.length ? P.isoBR(String(out[out.length - 1].entrega).slice(0, 10)) : null;
    if (j.data.length < 100 || (ult && Number(ult.slice(0, 4)) < ANO_INI - 1)) break;
    await sleep(300);
  }
  return out;
}
const lerJson = f => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8').replace(/^﻿/, ''));

// tipo da B3 -> tipo do mapa
function tipoB3(label) {
  const t = String(label || '').toUpperCase();
  if (/JRS|JUROS|JCP/.test(t)) return 'JCP';
  if (/DIVID/.test(t)) return 'DIV';
  if (/AMORTIZ/.test(t)) return 'AMORTIZACAO';
  if (/RENDIM/.test(t)) return 'RENDIMENTO';
  return 'OUTRO';
}
const ehExtra = txt => /extraordin|especial/i.test(String(txt || ''));

// Leiaute antigo do Fundos.NET (ate ~2022): <InformeRendimentos><Rendimento>...<ValorProventoCota> sem o bloco <Provento>
function eventosXmlAntigo(xml, ativo, doc) {
  const tag = (n, s) => { const m = new RegExp(`<${n}>([^<]*)</${n}>`).exec(s); return m ? m[1].trim() : null; };
  const isin = tag('CodISINCota', xml), cod = tag('CodNegociacaoCota', xml);
  if (isin !== ativo.isin && cod !== ativo.ticker) return [];
  const out = [], link = `${FNET}exibirDocumento?id=${doc.id}&cvm=true`;
  for (const [bloco, tipo] of [['Rendimento', 'RENDIMENTO'], ['Amortizacao', 'AMORTIZACAO']]) {
    const m = new RegExp(`<${bloco}(?:\\s[^>]*)?>([\\s\\S]*?)</${bloco}>`).exec(xml); if (!m) continue;
    const v = Number(tag('ValorProventoCota', m[1])), base = tag('DataBase', m[1]), pg = tag('DataPagamento', m[1]);
    if (!(v > 0) || !base) continue;
    out.push({ tipoFonte: tipo, valor: v, dataCom: base, pagamento: pg ? { data: pg } : null, situacao: 'aprovado', isentoIR: tag('RendimentoIsentoIR', m[1]), link });
  }
  return out;
}
// eventos oficiais de um fundo (Fundos.NET); deduplica por (tipo, data-base, valor) ficando com a entrega mais nova nao cancelada
function eventosFundosNet(ativo, docs, xmls) {
  const por = new Map();
  for (const d of docs) {
    const xml = xmls.get(d.id); if (!xml) continue;
    for (const e of (xml.includes('<Provento>') ? P.fnetXmlParaEventos(xml, ativo, d) : eventosXmlAntigo(xml, ativo, d))) {
      if (e.situacao === 'cancelado') continue;
      const ano = Number(String(e.dataCom).slice(0, 4)); if (ano < ANO_INI) continue;
      const k = `${e.tipoFonte}|${e.dataCom}`, entrega = P.instBR(d.entrega) || '';
      const velho = por.get(k); if (velho && velho.entrega >= entrega) continue;
      por.set(k, {
        entrega, ev: {
          ticker: ativo.ticker, tipo: e.tipoFonte, valor: e.valor, dataCom: e.dataCom, dataEx: null, pagamento: e.pagamento && e.pagamento.data || null,
          extraordinario: ehExtra(e.obs) ? true : false, isentoIR: e.isentoIR === 'true' ? 'Sim' : e.isentoIR === 'false' ? 'Nao' : (e.isentoIR || null),
          fonte: { nome: 'Fundos.NET (B3) - Rendimentos e Amortizacoes', oficial: true, link: e.link, entregueEm: entrega || null, versao: d.versao }
        }
      });
    }
  }
  return [...por.values()].map(x => x.ev);
}
// eventos oficiais da B3 (ano corrente): usa as linhas ja agrupadas do proventos_fontes.js
function eventosB3(ativo, linhasEv, classe) {
  return linhasEv.map(e => ({
    ticker: ativo.ticker, tipo: tipoB3(e.tipoFonte), tipoFonte: e.tipoFonte, valor: e.valor, dataCom: e.dataCom, dataEx: null, pagamento: e.pagamento && e.pagamento.data || null,
    aprovadoEm: e.aprovadoEm || null, relativoA: e.relativoA || null,
    extraordinario: ehExtra(e.relativoA) || ehExtra(e.obsFonte) ? true : false,
    fonte: { nome: 'B3 - Empresas Listadas (proventos do ISIN)', oficial: true, link: 'https://sistemaswebb3-listados.b3.com.br/' + (classe === 'fiis' ? 'fundsPage/main/' + ativo.emissor + '/' + (ativo.tipoFundoB3 || 'FII') + '/overview' : 'listedCompaniesPage/main/' + ativo.codCvm + '/' + 'overview') }
  }));
}
// pista nao oficial: Yahoo (data = ex-dividendos; sem tipo, sem data-com, sem pagamento)
async function yahooHistorico(ctx, ticker) {
  const tx = await P.req(ctx, 'yahoo', `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker + '.SA')}?range=10y&interval=1mo&events=div`, { headers: { Accept: 'application/json' }, timeoutMs: 20000 });
  const j = JSON.parse(tx), r = j.chart && j.chart.result && j.chart.result[0], d = r && r.events && r.events.dividends;
  if (!d) return [];
  return Object.values(d).filter(x => x.amount > 0).map(x => {
    const dt = new Date(x.date * 1000), iso = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(dt);
    return { ticker, tipo: null, valor: Math.round(x.amount * 1e8) / 1e8, dataCom: null, dataEx: iso, pagamento: null, extraordinario: null,
      fonte: { nome: 'Yahoo Finance (fonte nao oficial; pista: sem tipo DIV/JCP, sem data-com, sem pagamento)', oficial: false, link: `https://finance.yahoo.com/quote/${ticker}.SA/history/?filter=div` } };
  }).filter(e => Number(e.dataEx.slice(0, 4)) >= ANO_INI);
}

function resumo(evs) {
  const anos = {};
  for (const e of evs) { const a = (e.dataCom || e.aprovadoEm || e.dataEx || '').slice(0, 4); if (!a) continue; const o = anos[a] = anos[a] || { eventos: 0, total: 0, oficial: true }; o.eventos++; o.total = Math.round((o.total + e.valor) * 1e8) / 1e8; if (!e.fonte.oficial) o.oficial = false; }
  return anos;
}
const chaveData = e => e.dataCom || e.aprovadoEm || e.dataEx || '';

async function main(argv) {
  const args = argv.slice(2), pedidos = args.filter(a => !a.startsWith('--')).map(a => a.toUpperCase()), semYahoo = args.includes('--sem-yahoo');
  const dados = lerJson('carteira_dados.json'), cad = lerJson('proventos_cadastro.json').ativos;
  let prev = {}; try { prev = lerJson('proventos_historico.json'); } catch (e) { prev = {}; }
  const alvos = dados.ativos.filter(a => (a.classe === 'acoes' || a.classe === 'fiis' || /^(GPUS11|GOLD11|MUND11)$/.test(a.ticker)) && !/\s/.test(a.ticker)).filter(a => !pedidos.length || pedidos.includes(a.ticker));
  const ctx = { fetch: (u, o) => fetch(u, { ...o, headers: { ...(o && o.headers), 'User-Agent': UA } }), tel: {} };
  // P.req injeta o User-Agent do proventos_fontes.js depois dos headers; reaplica o nosso (honesto, proprio deste script)
  const out = { versao: 1, geradoEm: new Date().toISOString(), descricao: 'Historico de proventos 2021-2026 por evento. valor = R$ por acao/cota, bruto. Fonte oficial quando oficial:true; Yahoo so como pista (oficial:false). Sem dado = ausente, nunca estimado.',
    anoInicial: ANO_INI, userAgent: UA, ativos: {}, semDado: [], avisos: [] };
  for (const a of alvos) {
    const t = a.ticker, c = cad[t], res = { ticker: t, classe: a.classe, emCarteira: (a.qtd || 0) > 0, eventos: [], fontesUsadas: [], avisos: [] };
    try {
      if (a.classe === 'fiis') {
        if (!c) { res.avisos.push('sem cadastro (ISIN/CNPJ) em proventos_cadastro.json'); }
        else {
          const ativo = { ticker: t, ...c }, docs = (await listarFnet(ctx, c.cnpj)).filter(d => d.situacao === 'A' || d.situacao == null);
          const xmls = new Map();
          for (const d of docs) {
            if (Number(String(P.isoBR(String(d.entrega).slice(0, 10)) || '0').slice(0, 4)) < ANO_INI - 1) continue;
            try { xmls.set(d.id, await P.fnetXml(ctx, d.id)); } catch (e) { res.avisos.push(`informe ${d.id} nao baixou: ${e.message}`); }
            await sleep(250);
          }
          res.eventos.push(...eventosFundosNet(ativo, docs, xmls)); if (docs.length) res.fontesUsadas.push('Fundos.NET');
          if (!docs.length) res.avisos.push('Fundos.NET sem informes de rendimentos para este CNPJ (FI-Infra/outro regime)');
          try {   // B3: so 2026, serve de conferencia dos valores do Fundos.NET
            const b = await P.b3Fundo(ctx, ativo); res.conferenciaB3 = b.eventos.length;
            const tem = new Set(res.eventos.map(e => `${e.tipo}|${e.dataCom}`));
            for (const e of eventosB3(ativo, b.eventos, 'fiis')) if (!tem.has(`${e.tipo}|${e.dataCom}`)) { res.eventos.push(e); res.fontesUsadas.includes('B3') || res.fontesUsadas.push('B3'); }
          } catch (e) { res.avisos.push('B3: ' + e.message); }
        }
      } else if (c) {
        const ativo = { ticker: t, ...c };
        try { const b = await P.b3Acao(ctx, ativo); res.eventos.push(...eventosB3(ativo, b.eventos, 'acoes')); res.fontesUsadas.push('B3'); }
        catch (e) { res.avisos.push('B3: ' + e.message); }
        if (!semYahoo) {
          try {
            const y = await yahooHistorico(ctx, t), tem2026 = res.eventos.some(e => (e.dataCom || '').startsWith('2026'));
            for (const e of y) { if (e.dataEx.startsWith('2026') && tem2026) continue; res.eventos.push(e); }   // 2026 = so o oficial quando ele existe
            if (y.length) res.fontesUsadas.push('Yahoo (nao oficial)');
          } catch (e) { res.avisos.push('Yahoo: ' + e.message); }
        }
      } else if (!c) res.avisos.push('sem cadastro em proventos_cadastro.json (ETF acumulativo ou ativo fora do cadastro)');
      if (!c && a.classe !== 'fiis' && !semYahoo) {   // ETFs da B3 sem cadastro: so a pista do Yahoo
        try { const y = await yahooHistorico(ctx, t); res.eventos.push(...y); if (y.length) res.fontesUsadas.push('Yahoo (nao oficial)'); } catch (e) { res.avisos.push('Yahoo: ' + e.message); }
      }
    } catch (e) { res.avisos.push('falhou: ' + e.message); }
    res.eventos.sort((x, y) => chaveData(x).localeCompare(chaveData(y)) || x.valor - y.valor);
    res.resumoPorAno = resumo(res.eventos);
    res.anosSemDado = []; for (let y = ANO_INI; y <= new Date().getFullYear(); y++) if (!res.resumoPorAno[y]) res.anosSemDado.push(y);   // ano sem evento = sem dado nas fontes (ou fundo/empresa nao pagou); nunca preenchido
    if (res.anosSemDado.length && res.eventos.length) res.avisos.push('anos sem nenhum evento nas fontes: ' + res.anosSemDado.join(', ') + ' (informes antigos do Fundos.NET podem nao ter XML estruturado; conferir no RI se necessario)');
    if (!res.eventos.length) out.semDado.push({ ticker: t, motivo: res.avisos.join(' | ') || 'nenhum provento encontrado nas fontes consultadas desde ' + ANO_INI });
    out.ativos[t] = res;
    console.log(`${t}: ${res.eventos.length} eventos ${JSON.stringify(Object.fromEntries(Object.entries(res.resumoPorAno).map(([k, v]) => [k, v.eventos])))} [${res.fontesUsadas.join(', ')}]${res.avisos.length ? ' avisos: ' + res.avisos.slice(0, 2).join(' | ') : ''}`);
    await sleep(300);
  }
  if (!args.includes('--sem-ri')) { const acoes = alvos.filter(a => a.classe === 'acoes').map(a => a.ticker); await require('./historico_proventos_ri.js').aplicarRi(out, acoes, m => console.log(m)); for (const a of Object.values(out.ativos)) a.resumoPorAno = resumo(a.eventos); }
  if (!args.includes('--sem-ajuste')) { await require('./historico_proventos_ajuste.js').aplicarAjustes(out, Object.keys(out.ativos), m => console.log(m)); }
  if (pedidos.length && prev.ativos) { for (const [k, v] of Object.entries(prev.ativos)) if (!out.ativos[k]) out.ativos[k] = v; }
  out.totais = { ativos: Object.keys(out.ativos).length, comEventos: Object.values(out.ativos).filter(x => x.eventos.length).length, eventos: Object.values(out.ativos).reduce((s, x) => s + x.eventos.length, 0) };
  fs.writeFileSync(path.join(DIR, 'proventos_historico.json'), JSON.stringify(out, null, 1), 'utf8');
  console.log(`proventos_historico.json: ${out.totais.comEventos}/${out.totais.ativos} ativos com eventos, ${out.totais.eventos} eventos`);
}
module.exports = { eventosXmlAntigo, tipoB3, eventosFundosNet, eventosB3, resumo, ehExtra };
if (require.main === module) main(process.argv).catch(e => { console.error(e.stack); process.exit(1); });
