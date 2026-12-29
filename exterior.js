'use strict';
// EXTERIOR POR DENTRO DOS ETFs (pedido do dono, 25/12/2026): de que paises e empresas e feito o bloco Internacional.
// Gera exterior_composicao.json a partir das carteiras OFICIAIS (gestora do fundo final), sem estimar nada.
// Node >= 18, sem dependencias. Uso: node exterior.js [--sem-logos]
//
// O que cada ETF e de verdade (confirmado nos documentos oficiais, 25/12/2026):
//   - MUND11 (Investo, adm. BTG): fundo de indice FTSE Global All Cap que compra cotas do Vanguard FTSE Global All-Cap UCITS ETF
//     USD Acc (IE000VAHT5T0; comunicado de inicio de negociacao, B3/FNET, 24/09/2026). Carteira final = Vanguard, portId E161.
//   - GPUS11 (Investo, adm. BTG): replica o Vanguard S&P 500 UCITS ETF USD Acc (VUAA, IE00BFMXXD54; lamina Investo 30/11/2026).
//     Carteira final = Vanguard, portId 9694.
//   - GOLD11 (Trend/XP): investe em cotas do iShares Gold Trust (IAU), indice LBMA Gold Price (B3, 16/12/2020). Grupo "Ouro".
//   - SPHQ (Invesco S&P 500 Quality ETF, EUA) e VOO (Vanguard S&P 500 ETF, EUA): carteiras proprias.
//
// Fontes (publicas, sem token):
//   - Vanguard Europa (www.vanguard.co.uk/gpx/graphql, o mesmo servico das paginas de produto): carteira completa (borHoldings)
//     e alocacao por pais (marketAllocation, conjunto MSCTYATPCS = paises pela classificacao MSCI).
//   - Vanguard EUA (investor.vanguard.com/vmf/api/VOO/portfolio-holding/stock.json): carteira completa do VOO.
//   - Invesco (dng-api.invesco.com): carteira diaria e pais do SPHQ.
//   - Logos (uma vez so; baixa apenas o que falta): financialmodelingprep.com/image-stock/<SIMBOLO>.png (publico, sem chave).
//
// Regras:
//   - paises = % do ETF (soma 100): acoes por pais (classificacao MSCI da propria gestora quando ela publica; S&P 500 = 100% EUA)
//     x parcela em acoes; caixa, futuros, swaps e moeda vao para OUTROS. Ouro vai para OURO.
//   - Grupos pela CLASSIFICACAO DE MERCADO MSCI (EUA / Desenvolvidos ex-EUA / Emergentes; fronteira e standalone contam como
//     Emergentes, marcados msci "Fronteira"). Grecia: MSCI decidiu (31/03/2026) promover a Desenvolvido a partir de maio/2027;
//     ate la segue Emergente.
//   - Empresa: classes de acao e listagens do mesmo emissor viram uma chave so (k), ex.: GOOGL+GOOG = ALPHABET,
//     Samsung ON+PN = SAMSUNG_ELECTRONICS. Pais da empresa = pais de listagem (Bloomberg ISO) da Vanguard, exceto empresas
//     chinesas listadas em Hong Kong/EUA/Singapura (membros do Vanguard FTSE Emerging Markets UCITS, portId 9678) = China,
//     como no MSCI/FTSE.
//   - Mantem por ETF as 600 maiores empresas + as 150 maiores de cada grupo; "cobertura" = % do ETF coberto pela lista.
//   - Fonte que falhar: mantem os dados anteriores daquele ETF e registra em "falhas".
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DIR = __dirname;
const ARQ = path.join(DIR, 'exterior_composicao.json');
const DIR_LOGOS = path.join(DIR, 'logos', 'ext');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const MAX_EMPRESAS = 600, MAX_POR_GRUPO = 150;

// ---------- paises (nomes em portugues) e classificacao de mercado MSCI ----------
const DM = 'US CA AT BE DK FI FR DE IE IL IT NL NO PT ES SE CH GB AU HK JP NZ SG'.split(' ');
const EM = 'BR CL CO MX PE CZ EG GR HU KW PL QA SA ZA TR AE CN IN ID KR MY PH TW TH'.split(' ');
const NOMES = {
  US: 'Estados Unidos', CA: 'Canadá', AT: 'Áustria', BE: 'Bélgica', DK: 'Dinamarca', FI: 'Finlândia', FR: 'França', DE: 'Alemanha',
  IE: 'Irlanda', IL: 'Israel', IT: 'Itália', NL: 'Holanda', NO: 'Noruega', PT: 'Portugal', ES: 'Espanha', SE: 'Suécia', CH: 'Suíça',
  GB: 'Reino Unido', AU: 'Austrália', HK: 'Hong Kong', JP: 'Japão', NZ: 'Nova Zelândia', SG: 'Singapura',
  BR: 'Brasil', CL: 'Chile', CO: 'Colômbia', MX: 'México', PE: 'Peru', CZ: 'República Tcheca', EG: 'Egito', GR: 'Grécia', HU: 'Hungria',
  KW: 'Kuwait', PL: 'Polônia', QA: 'Catar', SA: 'Arábia Saudita', ZA: 'África do Sul', TR: 'Turquia', AE: 'Emirados Árabes Unidos',
  CN: 'China', IN: 'Índia', ID: 'Indonésia', KR: 'Coreia do Sul', MY: 'Malásia', PH: 'Filipinas', TW: 'Taiwan', TH: 'Tailândia',
  VN: 'Vietnã', IS: 'Islândia', RO: 'Romênia', BH: 'Bahrein', KE: 'Quênia', NG: 'Nigéria', MA: 'Marrocos', KZ: 'Cazaquistão',
  PK: 'Paquistão', AR: 'Argentina', BG: 'Bulgária', HR: 'Croácia', EE: 'Estônia', LT: 'Lituânia', LV: 'Letônia', SI: 'Eslovênia',
  RS: 'Sérvia', JO: 'Jordânia', OM: 'Omã', TN: 'Tunísia', MU: 'Maurício', LK: 'Sri Lanka', BD: 'Bangladesh', UA: 'Ucrânia',
  LU: 'Luxemburgo', MO: 'Macau', CY: 'Chipre', MT: 'Malta', PA: 'Panamá', BM: 'Bermudas', KY: 'Ilhas Cayman', JE: 'Jersey',
  GG: 'Guernsey', IM: 'Ilha de Man', LR: 'Libéria', CW: 'Curaçao', UY: 'Uruguai',
};
function infoPais(cc) {
  if (cc === 'OURO') return { nome: 'Ouro', grupo: 'Ouro', msci: null };
  if (cc === 'OUTROS') return { nome: 'Caixa, futuros e outros', grupo: 'Outros', msci: null };
  if (cc === 'US') return { nome: NOMES.US, grupo: 'EUA', msci: 'Desenvolvido' };
  if (DM.includes(cc)) return { nome: NOMES[cc] || cc, grupo: 'Desenvolvidos', msci: 'Desenvolvido' };
  if (EM.includes(cc)) return { nome: NOMES[cc] || cc, grupo: 'Emergentes', msci: 'Emergente' };
  return { nome: NOMES[cc] || cc, grupo: 'Emergentes', msci: 'Fronteira' }; // fronteira/standalone/sem classificacao
}
const CLASSIFICACAO = 'MSCI Market Classification (revisão anual de 23/06/2026): EUA; Desenvolvidos = os outros 22 mercados ' +
  'desenvolvidos; Emergentes = 24 emergentes + fronteira/standalone. Grécia segue Emergente até a promoção a Desenvolvido em maio/2027. ' +
  'Pesos por país do MUND11 e do GPUS11 = alocação MSCI publicada pela Vanguard (MSCTYATPCS).';

const CLASS_VANGUARD = { sistema: 'GICS (S&P/MSCI), com ICB (FTSE) ao lado', origem: 'carteira oficial do ETF na Vanguard (campos gicsSector/IndustryGroup/Industry e icbSector, mesmo servico das paginas de produto)' };
const CLASS_VIA_VUAA = { sistema: 'GICS (S&P/MSCI), com ICB (FTSE) ao lado', origem: 'VOO e SPHQ nao publicam setor por empresa (Vanguard EUA so traz peso; a API da Invesco recusa acesso automatico, HTTP 406). Setor da mesma empresa na carteira oficial da Vanguard S&P 500 UCITS (GPUS11/VUAA), casada pelo ticker; sem par = sem setor na fonte' };

// ---------- utilitarios ----------
const sleep = ms => new Promise(r => setTimeout(r, ms));
const r4 = x => Math.round(x * 1e4) / 1e4;
const r3 = x => Math.round(x * 1e3) / 1e3;
const decod = s => String(s || '').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();

async function pedir(url, opc = {}, tentativas = 3) {
  let erro;
  for (let t = 0; t < tentativas; t++) {
    const c = new AbortController(); const to = setTimeout(() => c.abort(), 60000);
    try {
      const r = await fetch(url, { ...opc, headers: { 'User-Agent': UA, Accept: 'application/json', ...(opc.headers || {}) }, signal: c.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } catch (e) { erro = e.name === 'AbortError' ? new Error('timeout') : e; await sleep(2000 * (t + 1)); } finally { clearTimeout(to); }
  }
  throw erro;
}

// ---------- nomes e chaves de empresa ----------
const SUFIXOS = new Set(('INC CORP CORPORATION CO COMPANY LTD LIMITED PLC SA AG NV SE ASA AB OYJ SPA HOLDINGS HOLDING GROUP ' +
  'CLASS A B C CL ADR ADS PREF PFD THE LLC LP REIT TRUST SAB DE CV AND').split(' '));
function chaveEmpresa(nome) {
  let p = decod(nome).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase()
    .replace(/\/THE\b/g, ' ').replace(/&/g, ' AND ').replace(/[^A-Z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
  if (p[0] === 'THE' && p.length > 1) p = p.slice(1);
  while (p.length > 1 && SUFIXOS.has(p[p.length - 1])) p.pop();
  return p.join('_').slice(0, 40) || 'SEM_NOME';
}
function nomeExibicao(nome) {
  let s = decod(nome).replace(/\/The$/i, '').replace(/,?\s+Class [A-C]$/i, '').replace(/\.$/, '');
  for (let i = 0; i < 3; i++) {
    s = s.replace(/,?\s+(Inc|Corp|Corporation|Co Ltd|Co|Ltd|Limited|PLC|plc|SA|AG|NV|SE|SpA|A\/S|ASA|AB|Oyj|Holdings|Holding|Group Holding)\.?$/i, '')
      .replace(/\s+&$/, '').trim();
  }
  return s || decod(nome);
}
const normTicker = t => String(t || '').toUpperCase().trim().replace(/[\s/.]+/g, '.').replace(/\.$/, '');

// ---------- fontes ----------
async function vanguardEuropa(port) {
  const gql = (query, variables) => pedir('https://www.vanguard.co.uk/gpx/graphql', {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-consumer-id': 'uk0' }, body: JSON.stringify({ query, variables }),
  });
  const M = 'query M($portIds:[String!]){ funds(portIds:$portIds){ profile{ fundFullName } marketAllocation{ date countryCode fundMktPercent holdingStatCode } } }';
  const H = 'query H($portIds:[String!],$lastItemKey:String){ borHoldings(portIds:$portIds){ holdings(limit:1500, lastItemKey:$lastItemKey){ ' +
    'items{ issuerName securityLongDescription marketValuePercentage sedol1 ticker securityType effectiveDate bloombergIsoCountry ' +
    'gicsSectorDescription gicsIndustryGroupDescription gicsIndustryDescription icbSectorDescription } totalHoldings lastItemKey } } }';
  const m = await gql(M, { portIds: [port] });
  if (m.errors || !m.data || !m.data.funds || !m.data.funds[0]) throw new Error('vanguard ' + port + ': alocacao sem dados');
  const f = m.data.funds[0];
  const itens = []; let chave = null, total = 0, paginas = 0;
  do {
    const d = await gql(H, { portIds: [port], lastItemKey: chave });
    if (d.errors) throw new Error('vanguard ' + port + ': ' + JSON.stringify(d.errors).slice(0, 200));
    const h = d.data.borHoldings[0].holdings;
    itens.push(...h.items); total = h.totalHoldings; chave = h.lastItemKey;
    if (++paginas > 30) throw new Error('vanguard ' + port + ': paginas demais');
  } while (chave);
  if (!itens.length || itens.length !== total) throw new Error(`vanguard ${port}: ${itens.length}/${total} posicoes`);
  const aloc = cod => (f.marketAllocation || []).filter(x => x.holdingStatCode === cod && x.countryCode);
  return { nome: f.profile.fundFullName, itens, alocMSCI: aloc('MSCTYATPCS'), alocFTSE: aloc('FTCTYATPCS') };
}

async function vanguardEUA(ticker) {
  const itens = []; let inicio = 1, data = null;
  for (let p = 0; p < 10; p++) {
    const d = await pedir(`https://investor.vanguard.com/vmf/api/${ticker}/portfolio-holding/stock.json?start=${inicio}&count=1000`);
    const e = (d.fund && d.fund.entity) || [];
    itens.push(...e); data = data || d.asOfDate;
    if (!d.next || !e.length || itens.length >= d.size) break;
    inicio += e.length;
  }
  if (!itens.length) throw new Error('vanguard EUA ' + ticker + ': sem posicoes');
  return { itens, data: String(data || itens[0].asOfDate || '').slice(0, 10) };
}

async function invesco(cusip) {
  const base = 'https://dng-api.invesco.com/cache/v1/accounts/en_US/shareclasses/' + cusip;
  const hd = { Accept: '*/*', Referer: 'https://www.invesco.com/' }; // com Origin a API responde 406
  const h = await pedir(base + '/holdings/fund?idType=cusip&productType=ETF', { headers: hd });
  let paises = null;
  try { paises = await pedir(base + '/weightedHoldings/fund?idType=cusip&breakdown=country&productType=ETF', { headers: hd }); } catch (e) { paises = null; }
  if (!h.holdings || !h.holdings.length) throw new Error('invesco ' + cusip + ': sem posicoes');
  return { itens: h.holdings, data: h.effectiveBusinessDate || h.effectiveDate, paises };
}

// ---------- montagem ----------
const EM_LISTADA_FORA = new Set(['HK', 'US', 'SG']);
// linhas: [{ nome, ticker, pais, lst (pais de listagem), peso }] so acoes. paisesAcoes: { cc: % das acoes } (soma ~100) ou null.
const SEM_SETOR = 'Sem setor na fonte', OUTROS_SETOR = 'Caixa, futuros e outros';
// % do ETF por setor GICS e por grupo de industria GICS, sobre TODAS as empresas da carteira (nao so as da lista mantida).
// Fecha 100: empresa sem setor na fonte = "Sem setor na fonte"; o que nao e acao (caixa, futuros) = "Caixa, futuros e outros".
function somarSetores(todas, parcelaAcoes) {
  const set = {}, gr = {};
  for (const e of todas) {
    const s = e.setor || SEM_SETOR;
    set[s] = (set[s] || 0) + e.peso;
    if (e.setor && e.grupoInd) gr[e.setor + ' | ' + e.grupoInd] = (gr[e.setor + ' | ' + e.grupoInd] || 0) + e.peso;
  }
  const out = Math.max(0, 100 - Math.min(parcelaAcoes, 100));
  if (out > 0) set[OUTROS_SETOR] = (set[OUTROS_SETOR] || 0) + out;
  const ord = o => { const r = {}; for (const [k, v] of Object.entries(o).sort((a, b) => b[1] - a[1])) { const x = r3(v); if (x > 0) r[k] = x; } return r; };
  const setores = ord(set), gruposInd = ord(gr);
  const soma = Object.values(setores).reduce((a, v) => a + v, 0);
  if (Math.abs(soma - 100) > 0.0005) { const k = setores[OUTROS_SETOR] != null ? OUTROS_SETOR : Object.keys(setores)[0]; setores[k] = r3(setores[k] + 100 - soma); }
  return { setores, gruposInd };
}
// lista ja gravada (so pesos) + mapa ticker -> classificacao: preenche setor/industria e recalcula os totais por setor
function reclassificar(etf, mapa) {
  const empresas = etf.empresas.map(x => { const c = mapa.get(normTicker(x.tk)) || {}; return { ...x, setor: c.setor || null, grupoInd: c.grupoInd || null, industria: c.industria || null, icbSetor: c.icbSetor || null }; });
  const { setores, gruposInd } = somarSetores(empresas, etf.parcelaAcoes);
  return { ...etf, empresas, setores, gruposInd, coberturaSetor: r3(100 - (setores[SEM_SETOR] || 0) - (setores[OUTROS_SETOR] || 0)) };
}
function montarEtf(meta, linhas, paisesAcoes, extra) {
  const parcelaAcoes = linhas.reduce((s, l) => s + l.peso, 0);
  // paises: % do ETF
  const paises = {};
  let base = paisesAcoes;
  if (!base) { base = {}; for (const l of linhas) base[l.pais || 'OUTROS'] = (base[l.pais || 'OUTROS'] || 0) + l.peso / parcelaAcoes * 100; }
  const somaBase = Object.values(base).reduce((s, v) => s + v, 0) || 100;
  for (const [cc, v] of Object.entries(base)) {
    const k = /^[A-Z]{2}$/.test(cc) && cc !== 'OT' ? cc : 'OUTROS';
    paises[k] = (paises[k] || 0) + v / somaBase * Math.min(parcelaAcoes, 100);
  }
  paises.OUTROS = (paises.OUTROS || 0) + Math.max(0, 100 - Math.min(parcelaAcoes, 100));
  const paisesR = {};
  for (const [cc, v] of Object.entries(paises).sort((a, b) => b[1] - a[1])) { const x = r3(v); if (x > 0) paisesR[cc] = x; }
  const soma = Object.values(paisesR).reduce((s, v) => s + v, 0);
  if (Math.abs(soma - 100) > 0.0005) paisesR.OUTROS = r3((paisesR.OUTROS || 0) + 100 - soma); // fecha o arredondamento
  // empresas (classes fundidas)
  const mapa = new Map();
  for (const l of linhas) {
    const k = l.k || chaveEmpresa(l.nome);
    const e = mapa.get(k) || { k, tk: null, nome: null, pais: null, peso: 0, _maior: -1, lst: null, setor: null, grupoInd: null, industria: null, icbSetor: null };
    e.peso += l.peso;
    if (l.peso > e._maior) { e._maior = l.peso; e.tk = l.ticker || e.tk; e.nome = nomeExibicao(l.nome); e.pais = l.pais; e.lst = l.lst; }
    for (const c of ['setor', 'grupoInd', 'industria', 'icbSetor']) if (!e[c] && l[c]) e[c] = l[c]; // classes fundidas: a primeira que tiver classificacao
    mapa.set(k, e);
  }
  const todas = [...mapa.values()].sort((a, b) => b.peso - a.peso || (a.k < b.k ? -1 : 1));
  const manter = new Set(todas.slice(0, MAX_EMPRESAS).map(e => e.k));
  const porGrupo = {};
  for (const e of todas) { const g = infoPais(e.pais || 'OUTROS').grupo; porGrupo[g] = (porGrupo[g] || 0) + 1; if (porGrupo[g] <= MAX_POR_GRUPO) manter.add(e.k); }
  const lista = todas.filter(e => manter.has(e.k));
  const empresas = lista.map(e => ({ k: e.k, tk: e.tk || '', nome: e.nome, pais: e.pais || 'OUTROS', peso: r4(e.peso), setor: e.setor, grupoInd: e.grupoInd, industria: e.industria, icbSetor: e.icbSetor })).filter(e => e.peso > 0);
  const { setores, gruposInd } = somarSetores(todas, parcelaAcoes);
  const lstPorK = {}; for (const e of lista) lstPorK[e.k] = e.lst;
  return {
    ...meta, tipo: 'acoes', paises: paisesR, empresas,
    cobertura: r3(empresas.reduce((s, e) => s + e.peso, 0)), nEmpresas: todas.length, parcelaAcoes: r3(parcelaAcoes), setores, gruposInd,
    coberturaSetor: r3(100 - (setores[SEM_SETOR] || 0) - (setores[OUTROS_SETOR] || 0)), ...extra,
    _lst: lstPorK,
  };
}

// Classificacao da PROPRIA carteira oficial da Vanguard (campos GICS e ICB do servico das paginas de produto). Vazio = null (nunca adivinhado).
const vazioNull = v => { const t = String(v == null ? '' : v).trim(); return t || null; };
function setorDe(x) {
  return { setor: vazioNull(x.gicsSectorDescription), grupoInd: vazioNull(x.gicsIndustryGroupDescription), industria: vazioNull(x.gicsIndustryDescription), icbSetor: vazioNull(x.icbSectorDescription) };
}
function linhasVanguardEuropa(itens, emSedols) {
  return itens.filter(x => /^EQ\./.test(x.securityType) && x.marketValuePercentage > 0).map(x => {
    const lst = x.bloombergIsoCountry || null;
    const pais = lst && EM_LISTADA_FORA.has(lst) && emSedols && x.sedol1 && emSedols.has(x.sedol1) ? 'CN' : (lst || 'OUTROS');
    return { nome: x.issuerName || x.securityLongDescription, ticker: lst === 'US' ? normTicker(x.ticker) : (x.ticker || '').replace(/\/$/, ''), pais, lst, peso: x.marketValuePercentage, ...setorDe(x), _tkUS: lst === 'US' ? normTicker(x.ticker) : null };
  });
}
function alocParaPaises(aloc) {
  if (!aloc || !aloc.length) return null;
  const o = {}; for (const a of aloc) if (a.fundMktPercent > 0) o[a.countryCode] = (o[a.countryCode] || 0) + a.fundMktPercent;
  return Object.keys(o).length ? o : null;
}
const dataAloc = aloc => (aloc && aloc[0] && aloc[0].date) || null;

async function construir(anterior, log = console.log) {
  const falhas = [];
  const etfs = {};
  const prev = (anterior && anterior.etfs) || {};
  const manterAnterior = (tk, e) => { falhas.push({ etf: tk, erro: String(e.message || e) }); if (prev[tk]) etfs[tk] = { ...prev[tk], empresas: (prev[tk].empresas || []).map(x => ({ ...x, nome: nomeExibicao(x.nome) })) }; log(`FALHA ${tk}: ${e.message || e}${prev[tk] ? ' (mantido o anterior)' : ''}`); };

  let emSedols = null;
  try { const em = await vanguardEuropa('9678'); emSedols = new Set(em.itens.map(x => x.sedol1).filter(Boolean)); log('EM (9678):', emSedols.size, 'sedols'); } catch (e) { falhas.push({ etf: 'EM-9678', erro: String(e.message || e) }); }

  // GPUS11 -> VUAA (Vanguard S&P 500 UCITS, port 9694)
  const mapaUS = new Map(); // ticker EUA normalizado -> k (para fundir VOO/SPHQ com as mesmas chaves)
  const classUS = new Map(); // ticker EUA -> classificacao GICS/ICB da carteira oficial da Vanguard (usada por VOO e SPHQ, que nao publicam setor)
  const registrarUS = linhas => { for (const l of linhas) if (l._tkUS) { const k = chaveEmpresa(l.nome); if (!mapaUS.has(l._tkUS)) mapaUS.set(l._tkUS, k); if (l.setor && !classUS.has(l._tkUS)) classUS.set(l._tkUS, { setor: l.setor, grupoInd: l.grupoInd, industria: l.industria, icbSetor: l.icbSetor }); } };
  const semSetor = { setor: null, grupoInd: null, industria: null, icbSetor: null };
  const setorUS = t => classUS.get(t) || semSetor;
  for (const [tk, port, meta] of [
    ['GPUS11', '9694', { nome: 'Investo GP ETF S&P 500', gestora: 'Investo (adm. BTG Pactual)', indice: 'S&P 500 Net Total Return', subjacente: 'VUAA (Vanguard S&P 500 UCITS ETF USD Acc, IE00BFMXXD54)' }],
    ['MUND11', 'E161', { nome: 'Investo FTSE Global All Cap', gestora: 'Investo (adm. BTG Pactual)', indice: 'FTSE Global All Cap', subjacente: 'Vanguard FTSE Global All-Cap UCITS ETF USD Acc (IE000VAHT5T0)' }],
  ]) {
    try {
      const v = await vanguardEuropa(port);
      const linhas = linhasVanguardEuropa(v.itens, tk === 'MUND11' ? emSedols : null);
      registrarUS(linhas);
      const aloc = v.alocMSCI.length ? v.alocMSCI : v.alocFTSE;
      const data = (v.itens[0] && v.itens[0].effectiveDate) || dataAloc(aloc);
      etfs[tk] = montarEtf({ ...meta, classificacaoSetor: CLASS_VANGUARD, fonte: 'https://www.vanguard.co.uk/professional/product/etf/equity/' + port + '/ (carteira completa e alocação por país, Vanguard)', data }, linhas, alocParaPaises(aloc), {
        obs: `Carteira final do ${v.nome} em ${data}: ${v.itens.length} posições. Países = alocação ${v.alocMSCI.length ? 'MSCI' : 'FTSE'} da Vanguard ` +
          `x parcela em ações; caixa/futuros/swaps em OUTROS.` + (tk === 'MUND11' ? ' Empresas chinesas listadas em Hong Kong/EUA (membros do Vanguard FTSE Emerging Markets) contam como China.' + (emSedols ? '' : ' (lista de emergentes indisponível nesta rodada)') : ''),
      });
      log(tk, 'ok', v.itens.length, 'posicoes', data);
    } catch (e) { manterAnterior(tk, e); }
  }
  if (!mapaUS.size) for (const e of Object.values(prev)) for (const x of (e.empresas || [])) if (x.pais === 'US' && x.tk) mapaUS.set(normTicker(x.tk), x.k);

  // VOO
  try {
    const v = await vanguardEUA('VOO');
    const linhas = v.itens.filter(x => Number(x.percentWeight) > 0).map(x => {
      const t = normTicker(x.ticker);
      return { k: mapaUS.get(t) || chaveEmpresa(x.longName || x.shortName), nome: x.longName || x.shortName, ticker: t, pais: 'US', lst: 'US', peso: Number(x.percentWeight), ...setorUS(t) };
    });
    etfs.VOO = montarEtf({ nome: 'Vanguard S&P 500 ETF', gestora: 'Vanguard', indice: 'S&P 500', subjacente: null, classificacaoSetor: CLASS_VIA_VUAA, fonte: 'https://investor.vanguard.com/investment-products/etfs/profile/voo#portfolio-composition', data: v.data }, linhas, { US: 100 }, {
      obs: `Carteira completa (${v.itens.length} ações) em ${v.data}. S&P 500 = empresas dos EUA (critério de domicílio da S&P): 100% EUA; o que falta para 100% é caixa (OUTROS).`,
    });
    log('VOO ok', v.itens.length, v.data);
  } catch (e) { manterAnterior('VOO', e); }

  // SPHQ (--sem-invesco: nao consulta a Invesco; mantem a lista anterior e so acrescenta o setor)
  try {
    if (process.argv.includes('--sem-invesco')) throw new Error('Invesco pulada (--sem-invesco)');
    const v = await invesco('46137V241');
    const linhas = v.itens.filter(x => ['COM', 'REIT', 'ADR', 'PFD'].includes(x.securityTypeCode) && x.percentageOfTotalNetAssets > 0).map(x => {
      const t = normTicker(x.ticker);
      return { k: mapaUS.get(t) || chaveEmpresa(x.issuerName), nome: decod(x.issuerName), ticker: t, pais: 'US', lst: 'US', peso: x.percentageOfTotalNetAssets, ...setorUS(t) };
    });
    const hw = v.paises && v.paises.holdingWeights;
    const base = {};
    if (hw && hw.length) for (const p of hw) { const cc = p.name === 'United States' ? 'US' : Object.keys(NOMES).find(c => NOMES[c] === p.name) || 'OUTROS'; base[cc] = (base[cc] || 0) + Number(p.value); }
    etfs.SPHQ = montarEtf({ nome: 'Invesco S&P 500 Quality ETF', gestora: 'Invesco', indice: 'S&P 500 Quality', subjacente: null, classificacaoSetor: CLASS_VIA_VUAA, fonte: 'https://www.invesco.com/us/en/financial-products/etfs/invesco-sp-500-quality-etf.html (holdings)', data: v.data }, linhas, Object.keys(base).length ? base : { US: 100 }, {
      obs: `Carteira diária completa (${linhas.length} ações) em ${v.data}; país pela Invesco (${hw && hw.length ? 'Estados Unidos 100%' : 'S&P 500 = EUA'}); fundo monetário e futuros em OUTROS.`,
    });
    log('SPHQ ok', linhas.length, v.data);
  } catch (e) { manterAnterior('SPHQ', e); }

  // listas mantidas de rodada anterior (fonte falhou ou foi pulada): acrescenta o setor pelo ticker, sem mexer nos pesos
  for (const tk of ['VOO', 'SPHQ']) if (etfs[tk] && !etfs[tk].setores) { etfs[tk] = reclassificar(etfs[tk], classUS); etfs[tk].classificacaoSetor = CLASS_VIA_VUAA; }

  // GOLD11: ouro (sem pais nem empresa)
  etfs.GOLD11 = {
    nome: 'Trend ETF LBMA Ouro', gestora: 'XP (Trend ETF)', indice: 'LBMA Gold Price', subjacente: 'IAU (iShares Gold Trust)',
    fonte: 'https://www.b3.com.br/pt_br/noticias/negociacao-8AE490C97640023D01766C932F6A4000.htm', data: (prev.GOLD11 && prev.GOLD11.data) || '2020-12-16',
    tipo: 'ouro', paises: { OURO: 100 }, empresas: [], cobertura: 100, nEmpresas: 0, setores: { Ouro: 100 }, gruposInd: {}, coberturaSetor: 0,
    obs: 'Investe em cotas do iShares Gold Trust (IAU), que guarda ouro físico; exposição 100% ouro (grupo Ouro).',
  };
  return { etfs, falhas };
}

// ---------- logos (uma vez so; baixa o que falta) ----------
const SUFIXO = { HK: '.HK', TW: '.TW', KR: '.KS', JP: '.T', GB: '.L', CH: '.SW', FR: '.PA', DE: '.DE', NL: '.AS', CA: '.TO', AU: '.AX', IN: '.NS', BR: '.SA', ES: '.MC', IT: '.MI', SE: '.ST', DK: '.CO', NO: '.OL', FI: '.HE', BE: '.BR', SG: '.SI', ZA: '.JO', SA: '.SR', MX: '.MX', IE: '.IR', AT: '.VI', PT: '.LS', IL: '.TA', NZ: '.NZ', ID: '.JK', TH: '.BK', MY: '.KL' };
// tickers Bloomberg que nao batem com o simbolo do provedor de logos
const SIMBOLO_LOGO = {
  ROCHE: 'ROG.SW', NOVO_NORDISK_A_S: 'NOVO-B.CO', HDFC_BANK: 'HDFCBANK.NS', ICICI_BANK: 'ICICIBANK.NS', BHARTI_AIRTEL: 'BHARTIARTL.NS',
  INFOSYS: 'INFY.NS', TATA_CONSULTANCY_SERVICES: 'TCS.NS', INVESTOR: 'INVE-B.ST', ATLAS_COPCO: 'ATCO-A.ST', BROOKFIELD: 'BN.TO',
  ROLLS_ROYCE: 'RR.L', BP: 'BP.L', BAE_SYSTEMS: 'BA.L', NATIONAL_GRID: 'NG.L', SCHNEIDER_ELECTRIC: 'SU.PA', SUNCOR_ENERGY: 'SU.TO',
  AXA: 'CS.PA', BANCO_SANTANDER: 'SAN.MC', SANOFI: 'SAN.PA', AL_RAJHI_BANK: '1120.SR', SAUDI_ARABIAN_OIL: '2222.SR',
  AXIS_BANK: 'AXISBANK.NS', KOTAK_MAHINDRA_BANK: 'KOTAKBANK.NS', BAJAJ_FINANCE: 'BAJFINANCE.NS', QATAR_NATIONAL_BANK_QPSC: 'QNBK.QA',
  LARSEN_AND_TOUBRO: 'LT.NS', STATE_BANK_OF_INDIA: 'SBIN.NS', MAHINDRA_AND_MAHINDRA: 'M&M.NS', NU: 'NU', BERKSHIRE_HATHAWAY: 'BRK-B',
  SIEMENS: 'SIEGY', ROYAL_BANK_OF_CANADA: 'RY', SHELL: 'SHEL',
};
// conferidos a olho em 25/12/2026: o provedor devolve foto de predio (nao logo) -> ficam com as iniciais
const SEM_LOGO = new Set(['BANK_OF_CHINA', 'CHINA_CONSTRUCTION_BANK']);
// Obs.: ABBVIE, ANALOG_DEVICES, APPLOVIN, LOCKHEED_MARTIN, MARVELL_TECHNOLOGY, UNITEDHEALTH e VISA vinham brancos (invisiveis no tema
// claro) e foram trocados a mao por .webp de companiesmarketcap.com/img/company-logos/128/<TICKER>.webp. Arquivo existente nunca e
// rebaixado; logos novos (empresa que entrar no top 30) nao sao conferidos a olho: vale olhar logos/ext depois da rodada.
function simboloLogo(e, lst) {
  if (SIMBOLO_LOGO[e.k]) return SIMBOLO_LOGO[e.k];
  const t = String(e.tk || '');
  if (!t) return null;
  const l = lst || e.pais;
  if (l === 'US') return t.replace(/\./g, '-');
  if (l === 'HK') return t.padStart(4, '0') + '.HK';
  if (l === 'CN') return t + (/^6/.test(t) ? '.SS' : '.SZ');
  return SUFIXO[l] ? t + SUFIXO[l] : null;
}
async function baixarLogos(etfs, log = console.log) {
  fs.mkdirSync(DIR_LOGOS, { recursive: true });
  // uniao das 60 maiores de cada grupo em cada ETF (a tela mostra as 50 maiores por grupo)
  const alvo = new Map();
  for (const e of Object.values(etfs)) {
    const cont = {};
    for (const x of (e.empresas || [])) {
      const g = infoPais(x.pais).grupo; cont[g] = (cont[g] || 0) + 1;
      if (cont[g] <= 60 && !alvo.has(x.k)) alvo.set(x.k, { e: x, lst: e._lst && e._lst[x.k] });
    }
  }
  const logos = {};
  const existentes = fs.readdirSync(DIR_LOGOS);
  for (const [k, { e, lst }] of alvo) {
    const ja = existentes.find(f => f.replace(/\.(png|svg|webp)$/, '') === k);
    if (ja) { logos[k] = 'logos/ext/' + ja; continue; }
    if (SEM_LOGO.has(k)) continue;
    const s = simboloLogo(e, lst);
    if (!s) continue;
    try {
      const r = await fetch('https://financialmodelingprep.com/image-stock/' + encodeURIComponent(s) + '.png', { headers: { 'User-Agent': UA } });
      const b = Buffer.from(await r.arrayBuffer());
      const png = b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47;
      const lado = png && b.length > 24 ? Math.min(b.readUInt32BE(16), b.readUInt32BE(20)) : 0; // IHDR: largura/altura
      if (r.ok && png && lado >= 32 && b.length > 300 && b.length < 60000) { fs.writeFileSync(path.join(DIR_LOGOS, k + '.png'), b); logos[k] = 'logos/ext/' + k + '.png'; }
    } catch (err) { /* sem logo: o app usa as iniciais */ }
    await sleep(150);
  }
  // remove imagens genericas (mesmo arquivo para empresas diferentes = placeholder do provedor)
  const porHash = {};
  for (const [k, p] of Object.entries(logos)) { const h = crypto.createHash('md5').update(fs.readFileSync(path.join(DIR, p))).digest('hex'); (porHash[h] = porHash[h] || []).push(k); }
  for (const ks of Object.values(porHash)) if (ks.length > 1) for (const k of ks) { try { fs.unlinkSync(path.join(DIR, logos[k])); } catch (e) { /* */ } delete logos[k]; log('logo generico removido:', k); }
  // logo ja existente de empresa que saiu do top 30 continua valendo enquanto a empresa estiver na lista
  const ks = new Set(); for (const e of Object.values(etfs)) for (const x of (e.empresas || [])) ks.add(x.k);
  for (const f of fs.readdirSync(DIR_LOGOS)) { const k = f.replace(/\.(png|svg|webp)$/, ''); if (k !== f && ks.has(k) && !logos[k]) logos[k] = 'logos/ext/' + f; }
  return logos;
}

async function main() {
  let anterior = null;
  try { anterior = JSON.parse(fs.readFileSync(ARQ, 'utf8')); } catch (e) { anterior = null; }
  const { etfs, falhas } = await construir(anterior);
  const okNovos = Object.keys(etfs).filter(k => etfs[k].tipo === 'acoes' && !falhas.some(f => f.etf === k));
  if (!okNovos.length && anterior) { console.log('nenhuma fonte respondeu: arquivo mantido'); process.exitCode = 1; return; }
  const paises = {};
  for (const e of Object.values(etfs)) for (const cc of Object.keys(e.paises || {})) paises[cc] = infoPais(cc);
  for (const e of Object.values(etfs)) for (const x of (e.empresas || [])) if (!paises[x.pais]) paises[x.pais] = infoPais(x.pais);
  let logos = (anterior && anterior.logos) || {};
  if (!process.argv.includes('--sem-logos')) logos = await baixarLogos(etfs);
  else { // so confere que os arquivos existem
    const l = {}; for (const [k, p] of Object.entries(logos)) if (p && fs.existsSync(path.join(DIR, p))) l[k] = p; logos = l;
  }
  for (const e of Object.values(etfs)) delete e._lst;
  const ordem = ['MUND11', 'GPUS11', 'GOLD11', 'SPHQ', 'VOO'];
  const etfsOrd = {}; for (const k of ordem) if (etfs[k]) etfsOrd[k] = etfs[k];
  const saida = {
    versao: new Date().toISOString(), classificacao: CLASSIFICACAO, etfs: etfsOrd,
    paises: Object.fromEntries(Object.entries(paises).sort((a, b) => (a[0] < b[0] ? -1 : 1))),
    logos: Object.fromEntries(Object.entries(logos).sort((a, b) => (a[0] < b[0] ? -1 : 1))), falhas,
  };
  fs.writeFileSync(ARQ, JSON.stringify(saida, null, 1) + '\n', 'utf8');
  console.log('gravado', path.basename(ARQ), Math.round(fs.statSync(ARQ).size / 1024) + ' KB;', Object.keys(logos).length, 'logos;', falhas.length, 'falhas');
}

module.exports = { somarSetores, SEM_SETOR, OUTROS_SETOR, reclassificar, chaveEmpresa, nomeExibicao, normTicker, infoPais, montarEtf, simboloLogo, CLASSIFICACAO };
if (require.main === module) main().catch(e => { console.error(e); process.exitCode = 1; });
