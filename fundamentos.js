'use strict';
// FUNDAMENTOS (pedido do dono, 26/12/2026): numeros oficiais das 15 acoes para a pagina de cada acao do app.
//   fundamentos/<TICKER>.json  <- DADOS ABERTOS DA CVM (dados.cvm.gov.br): DFP anual 2016-2025 e ITR 2025-2026, demonstracoes CONSOLIDADAS
//                                 (DRE, BPA, BPP, DFC, DMPL) + composicao de capital. Empresa identificada por CNPJ / CD_CVM.
//   cotacoes_longas.json        <- fechamento mensal de 10 anos (Yahoo chart v8: padrao e ajustado) das 15 acoes e do IBOV;
//                                 CDI (BCB SGS 4391) e IPCA (BCB SGS 433) mensais.
// REGRAS: so numero de fonte oficial; sem fonte = null (nunca estimado). Cada numero leva a fonte (arquivo, conta, periodo, versao, data de entrega).
// Valores em R$ (unidade, nao em milhares). Lucro dos controladores e consolidado ficam SEPARADOS.
// Node >= 18, sem dependencias.  Uso: node fundamentos.js [TICKER ...] [--so-fundamentos] [--so-cotacoes]
//   FUND_SECO=1 -> nao grava arquivos; FUND_CACHE=<pasta> -> onde ficam os zips baixados (padrao: pasta temporaria do sistema).
const fs = require('fs');
const os = require('os');
const path = require('path');
const zlib = require('zlib');

const DIR = __dirname;
const SAIDA = path.join(DIR, 'fundamentos');
const BASE_CVM = 'https://dados.cvm.gov.br/dados/CIA_ABERTA/DOC/';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const ANOS_DFP = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
const ANOS_ITR = [2025, 2026];
const ALIQUOTA_NOMINAL = 0.34;   // IRPJ 25% + CSLL 9% (lei); usada so no ROIC simples

// Companhia por ticker da custodia (CNPJ / CD_CVM conferidos nos dados abertos). tipo decide o que faz sentido calcular.
const EMPRESAS = {
  KLBN4: { cnpj: '89.637.490/0001-45', cdCvm: '012653', nome: 'KLABIN S.A.', tipo: 'industrial' },
  CMIG4: { cnpj: '17.155.730/0001-64', cdCvm: '002453', nome: 'CIA ENERGETICA DE MINAS GERAIS - CEMIG', tipo: 'industrial' },
  BBAS3: { cnpj: '00.000.000/0001-91', cdCvm: '001023', nome: 'BCO BRASIL S.A.', tipo: 'banco' },
  WEGE3: { cnpj: '84.429.695/0001-11', cdCvm: '005410', nome: 'WEG S.A.', tipo: 'industrial' },
  ITSA4: { cnpj: '61.532.644/0001-15', cdCvm: '007617', nome: 'ITAUSA S.A.', tipo: 'holding' },
  ABEV3: { cnpj: '07.526.557/0001-00', cdCvm: '023264', nome: 'AMBEV S.A.', tipo: 'industrial' },
  BBDC3: { cnpj: '60.746.948/0001-12', cdCvm: '000906', nome: 'BCO BRADESCO S.A.', tipo: 'banco' },
  VALE3: { cnpj: '33.592.510/0001-54', cdCvm: '004170', nome: 'VALE S.A.', tipo: 'industrial' },
  EGIE3: { cnpj: '02.474.103/0001-19', cdCvm: '017329', nome: 'ENGIE BRASIL ENERGIA S.A.', tipo: 'industrial' },
  FLRY3: { cnpj: '60.840.055/0001-31', cdCvm: '021881', nome: 'FLEURY S.A.', tipo: 'industrial' },
  PSSA3: { cnpj: '02.149.205/0001-69', cdCvm: '016659', nome: 'PORTO SEGURO S.A.', tipo: 'seguradora' },
  PETR4: { cnpj: '33.000.167/0001-01', cdCvm: '009512', nome: 'PETROLEO BRASILEIRO S.A. PETROBRAS', tipo: 'industrial' },
  BBSE3: { cnpj: '17.344.597/0001-94', cdCvm: '023159', nome: 'BB SEGURIDADE PARTICIPACOES S.A.', tipo: 'holding' },
  SAPR4: { cnpj: '76.484.013/0001-45', cdCvm: '018627', nome: 'CIA SANEAMENTO DO PARANA - SANEPAR', tipo: 'industrial' },
  ALUP4: { cnpj: '08.364.948/0001-38', cdCvm: '021490', nome: 'ALUPAR INVESTIMENTO S/A', tipo: 'industrial' }
};
const TIPO_NOTA = {
  banco: 'Banco: receita, custo, EBIT/EBITDA, divida e ROIC do modelo industrial nao se aplicam; ficam fora (null). Vale lucro, patrimonio, LPA, VPA e ROE.',
  seguradora: 'Seguradora: receita, custo, EBIT/EBITDA, divida e ROIC do modelo industrial nao se aplicam; ficam fora (null). Vale lucro, patrimonio, LPA, VPA e ROE.',
  holding: 'Holding: o resultado vem quase todo de equivalencia patrimonial; receita, EBIT, EBITDA e ROIC dizem pouco sobre o negocio. Lucro, patrimonio, LPA, VPA e ROE sao o que vale.'
};

// ───────────────────────── utilitarios ─────────────────────────
const sleep = ms => new Promise(r => setTimeout(r, ms));
const pad = n => String(n).padStart(2, '0');
const rnd = (v, d = 4) => v == null || !Number.isFinite(v) ? null : Math.round(v * 10 ** d) / 10 ** d;
const hojeISO = () => new Date().toISOString().slice(0, 10);

async function baixar(url, destino, tentativas = 4) {
  let ultimo;
  for (let i = 0; i < tentativas; i++) {
    try {
      const c = new AbortController(), to = setTimeout(() => c.abort(), 300000);
      try {
        const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: c.signal });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const buf = Buffer.from(await r.arrayBuffer());
        fs.writeFileSync(destino + '.tmp', buf); fs.renameSync(destino + '.tmp', destino);
        return buf.length;
      } finally { clearTimeout(to); }
    } catch (e) { ultimo = e; await sleep(1500 * (i + 1)); }
  }
  throw new Error(url + ': ' + (ultimo && ultimo.message));
}

// ───────────────────────── leitor de .zip (sem dependencia) ─────────────────────────
function lerZip(buf) {
  let e = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 70000); i--) if (buf.readUInt32LE(i) === 0x06054b50) { e = i; break; }
  if (e < 0) throw new Error('zip invalido (sem diretorio central)');
  const n = buf.readUInt16LE(e + 10); let p = buf.readUInt32LE(e + 16);
  const itens = {};
  for (let k = 0; k < n; k++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error('zip corrompido');
    const met = buf.readUInt16LE(p + 10), cs = buf.readUInt32LE(p + 20), nl = buf.readUInt16LE(p + 28), xl = buf.readUInt16LE(p + 30), cl = buf.readUInt16LE(p + 32), lo = buf.readUInt32LE(p + 42);
    itens[buf.toString('latin1', p + 46, p + 46 + nl)] = { met, cs, lo };
    p += 46 + nl + xl + cl;
  }
  return {
    nomes: Object.keys(itens),
    ler(nome) {
      const it = itens[nome]; if (!it) return null;
      const nl = buf.readUInt16LE(it.lo + 26), xl = buf.readUInt16LE(it.lo + 28), ini = it.lo + 30 + nl + xl, dados = buf.subarray(ini, ini + it.cs);
      return it.met === 0 ? Buffer.from(dados) : zlib.inflateRawSync(dados);
    }
  };
}

// CSV da CVM: ';' sem aspas, ISO-8859-1, primeira coluna = CNPJ (18 caracteres). Devolve so as linhas dos CNPJs pedidos.
function lerCsv(buf, cnpjs) {
  const txt = buf.toString('latin1'); let i = txt.indexOf('\n');
  const cab = txt.slice(0, i).replace(/\r$/, '').split(';'), out = [];
  while (i >= 0 && i < txt.length - 1) {
    const j0 = i + 1; let j = txt.indexOf('\n', j0); if (j < 0) j = txt.length;
    if (j - j0 > 18 && cnpjs.has(txt.substr(j0, 18))) {
      const c = txt.slice(j0, j).replace(/\r$/, '').split(';'), o = {};
      for (let k = 0; k < cab.length; k++) o[cab[k]] = c[k];
      out.push(o);
    }
    i = j;
  }
  return out;
}

// ───────────────────────── carga da CVM ─────────────────────────
// Devolve { <CNPJ>: { dre:[], bpa:[], bpp:[], dfc:[], dmpl:[], cap:[], docs:[] } } com linhas ja normalizadas.
async function carregarCvm(cnpjs, { cache, anosDfp = ANOS_DFP, anosItr = ANOS_ITR, log = () => {} } = {}) {
  fs.mkdirSync(cache, { recursive: true });
  const por = {}; for (const c of cnpjs) por[c] = { dre: [], bpa: [], bpp: [], dfc: [], dmpl: [], dva: [], cap: [], docs: [] };
  const zips = [], avisos = [];
  for (const [tipo, ano] of [...anosDfp.map(a => ['dfp', a]), ...anosItr.map(a => ['itr', a])]) {
    const nome = `${tipo}_cia_aberta_${ano}.zip`, arq = path.join(cache, nome), ant = fs.existsSync(arq) ? fs.statSync(arq) : null;
    const velho = !ant || (ano >= new Date().getFullYear() - 1 && Date.now() - ant.mtimeMs > 20 * 3600 * 1000);   // anos recentes: baixa de novo se o cache tem mais de 20 h
    let tam = ant && ant.size, baixadoEm = ant ? new Date(ant.mtimeMs).toISOString() : null;
    if (velho) {
      log('baixando ' + nome);
      try { tam = await baixar(`${BASE_CVM}${tipo.toUpperCase()}/DADOS/${nome}`, arq); baixadoEm = new Date().toISOString(); }
      catch (e) { if (!ant) { avisos.push('nao baixou ' + nome + ': ' + e.message); continue; } avisos.push('usando cache antigo de ' + nome + ': ' + e.message); }
    }
    zips.push({ arquivo: nome, bytes: tam, baixadoEm });
    const z = lerZip(fs.readFileSync(arq));
    const le = (sufixo) => { const n = z.nomes.find(x => x === `${tipo}_cia_aberta_${sufixo}_${ano}.csv` || (sufixo === '' && x === `${tipo}_cia_aberta_${ano}.csv`)); return n ? { n, b: z.ler(n) } : null; };
    // documentos (versao, data de entrega, link)
    const prin = le('');
    if (prin) for (const r of lerCsv(prin.b, new Set(cnpjs))) por[r.CNPJ_CIA].docs.push({ zip: nome, dtRefer: r.DT_REFER, versao: +r.VERSAO, dtReceb: r.DT_RECEB, idDoc: r.ID_DOC, link: r.LINK_DOC, nome: r.DENOM_CIA, cdCvm: r.CD_CVM });
    for (const [chave, suf] of [['dre', 'DRE_con'], ['bpa', 'BPA_con'], ['bpp', 'BPP_con'], ['dfc', 'DFC_MI_con'], ['dmpl', 'DMPL_con'], ['dva', 'DVA_con'], ['cap', 'composicao_capital']]) {
      const f = le(suf); if (!f) { if (chave !== 'dmpl' && chave !== 'cap' && chave !== 'dva') avisos.push(`${nome}: sem ${suf}`); else if (chave === 'cap') avisos.push(`${nome}: sem composicao_capital`); continue; }
      let linhas = lerCsv(f.b, new Set(cnpjs)), arqN = f.n;
      const fi = suf.endsWith('_con') ? le(suf.replace('_con', '_ind')) : null;   // empresa sem consolidadas: usa as individuais (marcado em r.base)
      if (fi) { const com = new Set(linhas.map(r => r.CNPJ_CIA)); linhas = linhas.concat(lerCsv(fi.b, new Set(cnpjs.filter(c => !com.has(c)))).map(r => ({ ...r, __ind: fi.n }))); }
      for (const r of linhas) {
        const esc = r.ESCALA_MOEDA === 'MIL' ? 1000 : 1;
        por[r.CNPJ_CIA][chave].push(chave === 'cap' ? { zip: nome, arq: f.n, dtRefer: r.DT_REFER, versao: +r.VERSAO, on: +r.QT_ACAO_ORDIN_CAP_INTEGR, pn: +r.QT_ACAO_PREF_CAP_INTEGR, tesOn: +r.QT_ACAO_ORDIN_TESOURO, tesPn: +r.QT_ACAO_PREF_TESOURO }
          : { zip: nome, arq: r.__ind || f.n, base: r.__ind ? 'ind' : 'con', dtRefer: r.DT_REFER, versao: +r.VERSAO, ultimo: !/^PEN/i.test(r.ORDEM_EXERC), ini: r.DT_INI_EXERC || '', fim: r.DT_FIM_EXERC, conta: r.CD_CONTA, ds: r.DS_CONTA, col: r.COLUNA_DF || '', v: /^3\.99/.test(r.CD_CONTA) ? +r.VL_CONTA : Math.round(+r.VL_CONTA * esc) });   // 3.99 (lucro por acao) ja vem em R$/acao, sem escala
      }
    }
  }
  return { por, zips, avisos };
}

// ───────────────────────── indice por empresa ─────────────────────────
// Mantem so a MAIOR VERSAO de cada documento (zip + data) e indexa por (periodo, conta); ULTIMO tem prioridade sobre PENULTIMO (comparativo).
function indexar(emp) {
  const maxV = {}; for (const d of emp.docs) { const k = d.zip + '|' + d.dtRefer; maxV[k] = Math.max(maxV[k] || 0, d.versao); }
  const docDe = (zip, dt, v) => emp.docs.find(d => d.zip === zip && d.dtRefer === dt && d.versao === v) || null;
  const idx = {};
  for (const stm of ['dre', 'bpa', 'bpp', 'dfc', 'dmpl', 'dva']) {
    const m = idx[stm] = new Map();
    for (const r of emp[stm] || []) {
      if (r.versao < (maxV[r.zip + '|' + r.dtRefer] || 0)) continue;
      const k = (stm === 'bpa' || stm === 'bpp' ? '' : r.ini) + '|' + r.fim + '|' + r.conta + (stm === 'dmpl' ? '|' + r.col : '');
      const pr = r.ultimo ? 2 : 1, ant = m.get(k);
      if (!ant || pr > ant.pr || (pr === ant.pr && r.dtRefer < ant.r.dtRefer && !r.ultimo)) m.set(k, { pr, r, doc: docDe(r.zip, r.dtRefer, r.versao) });
    }
  }
  idx.cap = new Map();
  for (const r of emp.cap) {
    if (r.versao < (maxV[r.zip + '|' + r.dtRefer] || 0)) continue;
    const ant = idx.cap.get(r.dtRefer); if (!ant || r.versao > ant.r.versao) idx.cap.set(r.dtRefer, { r, doc: docDe(r.zip, r.dtRefer, r.versao) });
  }
  idx.listas = {}; for (const stm of ['dre', 'bpa', 'bpp', 'dfc']) idx.listas[stm] = [...idx[stm].values()];
  return idx;
}
const fonteDe = (h, extra) => `${h.r.zip} > ${h.r.arq} · conta ${h.r.conta} (${h.r.ds})${extra || ''} · ${h.r.ini ? h.r.ini + ' a ' : 'em '}${h.r.fim} · versao ${h.r.versao}${h.doc ? ' · entregue em ' + h.doc.dtReceb : ''}`;
const iniAno = ano => `${ano}-01-01`;
const fimYtd = (ano, mes) => `${ano}-${pad(mes)}-${[0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mes] + (mes === 2 && ano % 4 === 0 ? 1 : 0)}`;

// ───────────────────────── extracao de um periodo (acumulado no ano) ─────────────────────────
const ehDA = ds => /deprecia|amortiza|exaust/i.test(ds) && !/biol[oó]g/i.test(ds) && !/transa[cç]|juros|empr[eé]st|financ|pr[eê]mio|desconto|[aá]gio|receita/i.test(ds);
const ehExaustBio = ds => /exaust/i.test(ds) && /biol[oó]g/i.test(ds);
const ehVjBio = ds => /valor justo/i.test(ds) && /biol[oó]g/i.test(ds);

function flowYtd(idx, ano, mes, aviso) {
  const ini = iniAno(ano), fim = fimYtd(ano, mes), o = {};
  const g = (stm, conta) => idx[stm].get(`${ini}|${fim}|${conta}`);
  const put = (nome, h, fn) => { o[nome] = h ? { v: h.r.v, f: fonteDe(h) } : null; if (h && fn) o[nome] = fn(h); };
  put('receita', g('dre', '3.01')); put('custo', g('dre', '3.02')); put('lucroBruto', g('dre', '3.03')); put('ebit', g('dre', '3.05'));
  put('resultadoFinanceiro', g('dre', '3.06')); put('lair', g('dre', '3.07')); put('ir', g('dre', '3.08')); put('lucroConsolidado', g('dre', '3.11'));
  const t = g('dre', '3.11'), c = g('dre', '3.11.01'), n = g('dre', '3.11.02');
  const zerada = t && c && n && t.r.v !== 0 && c.r.v === 0 && n.r.v === 0;   // DRE dos dados abertos com atribuicao zerada
  const ok = t && c && n && !zerada;
  if (ok) {
    o.lucroControladores = { v: c.r.v, f: fonteDe(c) }; o.lucroNaoControladores = { v: n.r.v, f: fonteDe(n) };
    if (Math.abs(c.r.v + n.r.v - t.r.v) > 1000) aviso && aviso(`${ano}/${pad(mes)}: no arquivo da CVM, 3.11.01 + 3.11.02 (${c.r.v + n.r.v}) difere de 3.11 (${t.r.v}); mantido como publicado`);
  }
  else if (t && !c && !n) {
    o.lucroControladores = { v: t.r.v, f: fonteDe(t) + ' · a DRE nao traz linhas de atribuicao (3.11.01/3.11.02): lucro consolidado = lucro da empresa (sem nao controladores)' };
    o.lucroNaoControladores = null;
  }
  else if (t) {
    // a DRE dos dados abertos vem zerada em alguns periodos: a mesma informacao oficial esta na DMPL (linha "Lucro Liquido do Periodo")
    const col = x => idx.dmpl.get(`${ini}|${fim}|5.05.01|${x}`) || idx.dmpl.get(`|${fim}|5.05.01|${x}`);
    const pc = col('Patrimônio Líquido'), nc = col('Participação dos Não Controladores'), cc = col('Patrimônio Líquido Consolidado');
    if (pc && nc && cc && Math.abs(pc.r.v + nc.r.v - cc.r.v) <= 1000 && Math.abs(cc.r.v - t.r.v) <= 1000) {
      o.lucroControladores = { v: pc.r.v, f: fonteDe(pc, ' (' + pc.r.col + ')') + ' · DRE dos dados abertos esta zerada em 3.11.01; valor da DMPL' };
      o.lucroNaoControladores = { v: nc.r.v, f: fonteDe(nc, ' (' + nc.r.col + ')') + ' · DRE dos dados abertos esta zerada em 3.11.02; valor da DMPL' };
      aviso && aviso(`lucro dos controladores veio da DMPL (DRE 3.11.01 zerada nos dados abertos) em: ${ano}/${pad(mes)}`, true);
    } else { o.lucroControladores = null; o.lucroNaoControladores = null; aviso && aviso(`lucro dos controladores sem valor confiavel (DRE zerada e DMPL ausente) em: ${ano}/${pad(mes)}`, true); }
  } else { o.lucroControladores = null; o.lucroNaoControladores = null; }
  // fluxo de caixa (metodo indireto): D&A = soma das linhas de depreciacao/amortizacao de 6.01.01.xx (lista das contas na fonte)
  const lo = g('dre', '3.99.01.01'), lp = g('dre', '3.99.01.02');
  o.lpaReportado = (lo || lp) ? { on: lo && lo.r.v !== 0 ? { v: lo.r.v, f: fonteDe(lo) } : null, pn: lp && lp.r.v !== 0 ? { v: lp.r.v, f: fonteDe(lp) } : null } : null;
  const dfc = idx.listas.dfc.filter(h => h.r.ini === ini && h.r.fim === fim && /^6\.01\.01\.\d\d$/.test(h.r.conta));
  const soma = (lista, nome) => lista.length ? { v: lista.reduce((s, h) => s + h.r.v, 0), f: `${lista[0].r.zip} > ${lista[0].r.arq} · contas ${lista.map(h => h.r.conta + ' ' + h.r.ds).join(' + ')} · ${ini} a ${fim} · versao ${lista[0].r.versao}${lista[0].doc ? ' · entregue em ' + lista[0].doc.dtReceb : ''}` } : null;
  o.da = soma(dfc.filter(h => ehDA(h.r.ds)));
  o.exaustaoBiologica = soma(dfc.filter(h => ehExaustBio(h.r.ds)));
  o.vjAtivosBiologicos = soma(dfc.filter(h => ehVjBio(h.r.ds)));
  if (mes === 12) {
    // proventos declarados sobre o resultado do exercicio: DVA 7.08.04.01 (JCP) + 7.08.04.02 (dividendos); so grava se a DVA fecha (itens = 7.08.04)
    const d = c => idx.dva.get(`${ini}|${fim}|${c}`), tot = d('7.08.04'), jcp = d('7.08.04.01'), div = d('7.08.04.02');
    const itens = idx.dva ? [...idx.dva.values()].filter(h => h.r.fim === fim && h.r.ini === ini && /^7\.08\.04\.\d\d$/.test(h.r.conta)) : [];
    if (tot && jcp && div && /juros sobre/i.test(jcp.r.ds) && /dividendo/i.test(div.r.ds) && Math.abs(itens.reduce((s, h) => s + h.r.v, 0) - tot.r.v) <= 1000 && jcp.r.v >= 0 && div.r.v >= 0)
      o.proventosDeclarados = { v: jcp.r.v + div.r.v, f: `${div.r.zip} > ${div.r.arq} · DVA contas 7.08.04.01 (${jcp.r.ds}: ${jcp.r.v}) + 7.08.04.02 (${div.r.ds}: ${div.r.v}) · ${ini} a ${fim} · versao ${div.r.versao}${div.doc ? ' · entregue em ' + div.doc.dtReceb : ''} · proventos atribuidos ao resultado do exercicio (como publicado na DVA; a DVA fecha: itens = 7.08.04)` };
    // caixa efetivamente pago no ano (DFC 6.03.xx): inclui dividendos de anos anteriores e a nao controladores
    const pg = dfcPag(idx, ini, fim); if (pg) o.dividendosPagos = pg;
  }
  return o;
}
function dfcPag(idx, ini, fim) {
  const l = idx.listas.dfc.filter(h => h.r.ini === ini && h.r.fim === fim && /^6\.03\.\d\d$/.test(h.r.conta) && /dividend|juros sobre (o )?capital/i.test(h.r.ds) && h.r.v <= 0);
  return l.length ? { v: -l.reduce((s, h) => s + h.r.v, 0), f: `${l[0].r.zip} > ${l[0].r.arq} · DFC ${l.map(h => h.r.conta + ' ' + h.r.ds).join(' + ')} · ${ini} a ${fim} · versao ${l[0].r.versao}${l[0].doc ? ' · entregue em ' + l[0].doc.dtReceb : ''} · dinheiro pago no ano (inclui dividendos declarados antes e pagos a nao controladores)` } : null;
}
const FLOWS = ['receita', 'custo', 'lucroBruto', 'ebit', 'resultadoFinanceiro', 'lair', 'ir', 'lucroConsolidado', 'lucroControladores', 'lucroNaoControladores', 'da', 'exaustaoBiologica', 'vjAtivosBiologicos'];

// ───────────────────────── balanco (em uma data) ─────────────────────────
function balanco(idx, data, tipo) {
  const o = {}, b = (stm, conta) => idx[stm].get(`|${data}|${conta}`);
  const par = (nome, h) => { o[nome] = h ? { v: h.r.v, f: fonteDe(h) } : null; };
  par('ativoTotal', b('bpa', '1'));
  const plh = idx.listas.bpp.find(h => h.r.fim === data && /^2\.\d\d$/.test(h.r.conta) && /^patrim[ôo]nio l[íi]quido( consolidado)?$/i.test(h.r.ds));   // banco/seguradora numeram diferente: acha pela descricao
  par('patrimonioConsolidado', plh);
  const nci = plh && idx.listas.bpp.find(h => h.r.fim === data && h.r.conta.startsWith(plh.r.conta + '.') && h.r.conta.length === plh.r.conta.length + 3 && /n[ãa]o.controlador/i.test(h.r.ds));
  par('patrimonioNaoControladores', nci);
  const pl = o.patrimonioConsolidado;
  o.patrimonioControladores = pl ? (o.patrimonioNaoControladores ? { v: pl.v - o.patrimonioNaoControladores.v, f: `calculado: patrimonio consolidado (${pl.f}) - participacao dos nao controladores (${o.patrimonioNaoControladores.f})` } : { v: pl.v, f: 'sem linha de nao controladores no BPP: patrimonio consolidado = dos controladores · ' + pl.f }) : null;
  if (tipo === 'banco' || tipo === 'seguradora') { o.dividaBruta = null; o.caixa = null; o.dividaLiquida = null; return o; }
  const cp = ['2.01.04', '2.02.01'].map(c => b('bpp', c)).filter(h => h && /empr[eé]stimo|financiamento/i.test(h.r.ds));
  const comp = idx.listas.bpp.filter(h => h.r.fim === data && /^2\.0[12]\.0[14]\.\d\d$/.test(h.r.conta) && cp.some(x => h.r.conta.startsWith(x.r.conta + '.')));
  o.dividaBruta = cp.length === 2 ? { v: cp[0].r.v + cp[1].r.v, f: `${cp[0].r.zip} > ${cp[0].r.arq} · contas 2.01.04 + 2.02.01 (${cp[0].r.ds}, circulante + nao circulante; inclui debentures e arrendamento quando a empresa os lanca ai) · em ${data} · versao ${cp[0].r.versao}${cp[0].doc ? ' · entregue em ' + cp[0].doc.dtReceb : ''}` } : null;
  o.dividaComponentes = comp.length ? comp.map(h => ({ conta: h.r.conta, nome: h.r.ds, v: h.r.v })) : null;
  const cx = [b('bpa', '1.01.01'), b('bpa', '1.01.02')].filter(Boolean);
  o.caixa = cx.length === 2 ? { v: cx[0].r.v + cx[1].r.v, f: `${cx[0].r.zip} > ${cx[0].r.arq} · contas 1.01.01 (${cx[0].r.ds}) + 1.01.02 (${cx[1].r.ds}) · em ${data} · versao ${cx[0].r.versao}${cx[0].doc ? ' · entregue em ' + cx[0].doc.dtReceb : ''}` } : null;
  o.dividaLiquida = o.dividaBruta && o.caixa ? { v: o.dividaBruta.v - o.caixa.v, f: 'calculado: divida bruta - caixa e aplicacoes financeiras circulantes' } : null;
  return o;
}
function acoesEm(idx, data) {
  const h = idx.cap.get(data); if (!h) return null;
  const r = h.r, on = r.on - r.tesOn, pn = r.pn - r.tesPn;
  if (![on, pn].every(Number.isFinite)) return null;
  const f = `${r.zip} > ${r.arq} · composicao do capital em ${data} · versao ${r.versao}${h.doc ? ' · entregue em ' + h.doc.dtReceb : ''} · acoes em circulacao = capital integralizado - tesouraria`;
  return { on, pn, total: on + pn, tesouraria: r.tesOn + r.tesPn, f };
}

// ───────────────────────── derivados (margens, EBITDA, LPA...) ─────────────────────────
function derivar(p, tipo) {
  const v = k => p[k] && p[k].v != null ? p[k].v : null, calc = (valor, f) => valor == null || !Number.isFinite(valor) ? null : { v: rnd(valor, 6), f: 'calculado: ' + f };
  const nA = tipo === 'banco' || tipo === 'seguradora';
  if (nA) for (const k of ['custo', 'lucroBruto', 'ebit', 'da', 'exaustaoBiologica', 'vjAtivosBiologicos', 'resultadoFinanceiro']) if (k in p) p[k] = null;
  p.ebitda = v('ebit') != null && v('da') != null ? calc(v('ebit') + v('da'), 'EBIT (DRE 3.05) + depreciacao e amortizacao (DFC)') : null;
  p.ebitdaAjustado = p.ebitda && v('exaustaoBiologica') != null ? calc(p.ebitda.v + v('exaustaoBiologica') + (v('vjAtivosBiologicos') || 0), 'EBITDA + exaustao dos ativos biologicos + ajuste do valor justo dos ativos biologicos no fluxo de caixa (que ja vem com sinal invertido; tira o ganho nao caixa) (definicao aproximada da usada em releases; itens nao recorrentes nao aparecem nos dados abertos)') : null;
  const rec = v('receita'), r = (n, d, f) => (n == null || d == null || d === 0) ? null : calc(n / d, f);
  p.margens = {
    bruta: r(v('lucroBruto'), rec, 'lucro bruto / receita'), ebit: r(v('ebit'), rec, 'EBIT / receita'), ebitda: r(p.ebitda && p.ebitda.v, rec, 'EBITDA / receita'),
    liquida: r(v('lucroConsolidado'), rec, 'lucro liquido consolidado / receita'), liquidaControladores: r(v('lucroControladores'), rec, 'lucro dos controladores / receita')
  };
  return p;
}
// LPA oficial de referencia (PN, senao ON) com o lucro do MESMO periodo, para conferir a escala das acoes
const lpaRef = (f) => { const l = f && f.lpaReportado, x = l && ((l.pn && l.pn.v) || (l.on && l.on.v)); return x && f.lucroControladores && f.lucroControladores.v ? { lpa: x, lucro: f.lucroControladores.v } : null; };
function derivarBalanco(p, tipo, ac, ctx0, ref) {
  const v = k => p[k] && p[k].v != null ? p[k].v : null, calc = (valor, f) => valor == null || !Number.isFinite(valor) ? null : { v: rnd(valor, 6), f: 'calculado: ' + f };
  if (!ac && ctx0 && ctx0.aviso) ctx0.aviso('sem composicao de capital nos dados abertos da CVM (arquivo so existe a partir de 2020): numero de acoes, LPA e VPA ficam fora; o LPA publicado na DRE, quando existe, esta em lpaReportado. Anos: ' .replace('Anos: ', '') + ' em: ' + p.dtFim.slice(0, 4), true);
  // Algumas empresas entregam a composicao do capital em MILHARES de acoes: confere com o LPA publicado na propria DRE (numero oficial) e corrige a escala
  if (ac && ref && ref.lpa > 0) { const r = (ref.lucro / ac.total) / ref.lpa; if (r > 300 && r < 3000) { ac = { on: ac.on * 1000, pn: ac.pn * 1000, total: ac.total * 1000, tesouraria: ac.tesouraria * 1000, f: ac.f + ' · quantidades entregues em milhares (conferido com o LPA da DRE): multiplicado por 1.000' }; } }
  p.acoes = ac ? { on: ac.on, pn: ac.pn, total: ac.total, tesouraria: ac.tesouraria, f: ac.f } : null;
  p.lpa = ac && v('lucroControladores') != null ? calc(v('lucroControladores') / ac.total, 'lucro dos controladores / acoes em circulacao (ON+PN) na data-base') : null;
  p.vpa = ac && v('patrimonioControladores') != null ? calc(v('patrimonioControladores') / ac.total, 'patrimonio dos controladores / acoes em circulacao (ON+PN) na data-base') : null;
  p.roe = v('lucroControladores') != null && v('patrimonioControladores') ? calc(v('lucroControladores') / v('patrimonioControladores'), 'lucro dos controladores / patrimonio dos controladores no fim do periodo') : null;
  const nA = tipo === 'banco' || tipo === 'seguradora';
  const nz = v('ebitda'); const ld = (num, den, rot) => num != null && den != null && den > 0 ? { v: rnd(num / den, 6), f: `calculado: divida liquida ${num} (divida bruta - caixa e aplicacoes financeiras circulantes) / ${rot} ${den}` } : null;
  p.divLiqEbitda = p.dividaLiquida && p.ebitda ? ld(v('dividaLiquida'), p.ebitda.v, 'EBITDA estrito (EBIT + D&A)') : null;
  p.divLiqEbitdaAjustado = p.dividaLiquida && p.ebitdaAjustado ? ld(v('dividaLiquida'), p.ebitdaAjustado.v, 'EBITDA ajustado (EBITDA + exaustao + ajuste do valor justo biologico)') : null;
  if (!p.divLiqEbitda) delete p.divLiqEbitda; if (!p.divLiqEbitdaAjustado) delete p.divLiqEbitdaAjustado;
  if (p.proventosDeclarados) {
    if (p.acoes && p.acoes.total) p.dpa = { v: rnd(p.proventosDeclarados.v / p.acoes.total, 6), f: `calculado: proventos declarados (${p.proventosDeclarados.f}) / acoes em circulacao na data-base (${p.acoes.total})` };
    if (v('lucroControladores') > 0) p.payout = { v: rnd(p.proventosDeclarados.v / v('lucroControladores'), 6), f: `calculado: proventos declarados / lucro dos controladores (${p.lucroControladores.f})` };
  }
  p.roic = !nA && v('ebit') != null && v('patrimonioConsolidado') != null && v('dividaLiquida') != null && (v('patrimonioConsolidado') + v('dividaLiquida')) > 0
    ? calc(v('ebit') * (1 - ALIQUOTA_NOMINAL) / (v('patrimonioConsolidado') + v('dividaLiquida')), `EBIT x (1 - ${ALIQUOTA_NOMINAL * 100}% aliquota nominal IRPJ+CSLL) / (patrimonio consolidado + divida liquida) no fim do periodo`) : null;
  return p;
}

// ───────────────────────── soma de periodos (TTM e trimestres) ─────────────────────────
function combinar(nome, termos) {   // termos: [[sinal, objetoMetrica(+rotulo)]]
  if (termos.some(([, m]) => !m)) return null;
  return { v: termos.reduce((s, [sg, m]) => s + sg * m.v, 0), f: 'calculado: ' + termos.map(([sg, m, rot]) => `${sg > 0 ? '+' : '-'} ${rot} [${m.f}]`).join(' ') };
}

// ───────────────────────── monta o JSON de uma empresa ─────────────────────────
function montarEmpresa(ticker, cfg, emp, ctx) {
  const idx = indexar(emp), avisos = [], aviso = (x, grupo) => {
    if (grupo) { const [ini, fim] = x.split(' em: '), i = avisos.findIndex(y => y.startsWith(ini + ' em: ')); if (i >= 0) { if (!avisos[i].includes(fim)) avisos[i] += ', ' + fim; } else avisos.push(x); }
    else if (!avisos.includes(x)) avisos.push(x);
  };
  const docs = emp.docs.filter(d => d.versao === Math.max(...emp.docs.filter(x => x.zip === d.zip && x.dtRefer === d.dtRefer).map(x => x.versao)));
  const nomeCvm = (docs[0] || {}).nome;
  if (!docs.length) throw new Error(`${ticker}: CNPJ ${cfg.cnpj} nao encontrado nos dados abertos`);
  if (docs.some(d => d.cdCvm !== cfg.cdCvm)) aviso(`CD_CVM diferente do esperado (${cfg.cdCvm}) em algum documento`);
  const out = { ticker, empresa: nomeCvm, cnpj: cfg.cnpj, cdCvm: cfg.cdCvm, tipo: cfg.tipo, geradoEm: new Date().toISOString(), moeda: 'BRL', unidade: 'R$ (unidade, nao em milhares); acoes em unidades', fonte: { site: 'dados.cvm.gov.br/dados/CIA_ABERTA/DOC (DFP e ITR, demonstracoes consolidadas)', arquivos: ctx.zips.map(z => ({ arquivo: z.arquivo, baixadoEm: z.baixadoEm })) }, notas: [], anos: [], ttm: null, trimestres: [], avisos };
  if (TIPO_NOTA[cfg.tipo]) out.notas.push(TIPO_NOTA[cfg.tipo]);
  if (emp.dre.length && emp.dre.every(r => r.base === 'ind')) out.notas.push('A empresa nao entrega demonstracoes consolidadas a CVM; os numeros sao das demonstracoes INDIVIDUAIS (arquivos *_ind).');
  else if (emp.dre.some(r => r.base === 'ind')) out.notas.push('Em alguns anos a empresa nao entregou consolidadas; esses anos usam as demonstracoes individuais (arquivos *_ind).');

  const ytd = {};   // ytd[ano][mes] -> fluxos acumulados
  const quer = [];
  for (const a of ANOS_DFP) quer.push([a, 12]);
  for (const a of [2024, 2025, 2026]) for (const m of [3, 6, 9]) quer.push([a, m]);
  for (const [a, m] of quer) { const f = flowYtd(idx, a, m, aviso); if (f.receita || f.ebit || f.lucroConsolidado) (ytd[a] = ytd[a] || {})[m] = f; }

  for (const a of ANOS_DFP) {
    const f = ytd[a] && ytd[a][12]; if (!f) { aviso(`sem DFP consolidada de ${a}`); continue; }
    const p = { ano: a, dtFim: `${a}-12-31`, ...f }; Object.assign(p, balanco(idx, p.dtFim, cfg.tipo)); derivar(p, cfg.tipo); derivarBalanco(p, cfg.tipo, acoesEm(idx, p.dtFim), { aviso }, lpaRef(p));
    out.anos.push(p);
  }

  // ultimo periodo divulgado (ITR mais recente ou DFP)
  const datas = emp.docs.map(d => d.dtRefer).sort(), ultima = datas[datas.length - 1];
  if (ultima) {
    const yL = +ultima.slice(0, 4), mL = +ultima.slice(5, 7);
    let ttm = null;
    if (mL === 12) { const a = out.anos.find(x => x.ano === yL); if (a) ttm = { ...a, ano: undefined, tipo: 'ano completo (DFP)', dtFim: ultima }; }
    else if (ytd[yL] && ytd[yL][mL] && ytd[yL - 1] && ytd[yL - 1][12] && ytd[yL - 1][mL]) {
      const A = ytd[yL - 1][12], B = ytd[yL][mL], C = ytd[yL - 1][mL];
      ttm = { tipo: `12 meses ate ${ultima} = ano ${yL - 1} + acumulado ${mL} meses de ${yL} - acumulado ${mL} meses de ${yL - 1}`, dtFim: ultima };
      for (const k of FLOWS) ttm[k] = combinar(k, [[1, A[k], `${yL - 1}`], [1, B[k], `${mL}m${yL}`], [-1, C[k], `${mL}m${yL - 1}`]]);
    }
    if (ttm) {
      Object.assign(ttm, balanco(idx, ultima, cfg.tipo)); derivar(ttm, cfg.tipo); derivarBalanco(ttm, cfg.tipo, acoesEm(idx, ultima), { aviso }, ytd[yL] && lpaRef(ytd[yL][mL]));
      out.ttm = ttm;
    } else aviso('nao foi possivel montar os 12 meses (faltam acumulados)');
  }

  // trimestres isolados (acumulado do trimestre - acumulado do anterior; 4T = ano - 9 meses)
  for (const a of [2024, 2025, 2026]) for (let q = 1; q <= 4; q++) {
    const cur = ytd[a] && ytd[a][3 * q], ant = q === 1 ? {} : ytd[a] && ytd[a][3 * (q - 1)];
    if (!cur || !ant) continue;
    const t = { trimestre: `${q}T${String(a).slice(2)}`, dtFim: fimYtd(a, 3 * q), inicio: q === 1 ? iniAno(a) : fimYtd(a, 3 * (q - 1)).replace(/-\d\d$/, '') + '+1' };
    t.inicio = `${a}-${pad(3 * q - 2)}-01`;
    for (const k of FLOWS) t[k] = q === 1 ? cur[k] : combinar(k, [[1, cur[k], `${3 * q}m`], [-1, ant[k], `${3 * (q - 1)}m`]]);
    derivar(t, cfg.tipo); out.trimestres.push(t);
  }
  out.esclarecimentos = esclarecer(out);
  return out;
}

// frases curtas para o app/CEO: o que cada numero "confuso" e (so com dados desta empresa)
function esclarecer(o) {
  const L = [], br = v => v == null ? null : Math.abs(v) >= 1e9 ? 'R$ ' + (v / 1e9).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' bi' : 'R$ ' + (v / 1e6).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' mi';
  const t = o.ttm, a = o.anos[o.anos.length - 1];
  if (t && t.lucroControladores && t.lucroConsolidado) L.push(`Lucro dos 12 meses ate ${t.dtFim}: dos controladores ${br(t.lucroControladores.v)} (e o que o acionista da empresa tem direito); consolidado ${br(t.lucroConsolidado.v)} (inclui a fatia dos nao controladores, ${br(t.lucroNaoControladores && t.lucroNaoControladores.v)}).`);
  if (t && t.patrimonioControladores && t.patrimonioConsolidado) L.push(`Patrimonio em ${t.dtFim}: dos controladores ${br(t.patrimonioControladores.v)}; consolidado ${br(t.patrimonioConsolidado.v)} (soma a participacao dos nao controladores, ${br(t.patrimonioNaoControladores && t.patrimonioNaoControladores.v)}). VPA usa o dos controladores.`);
  const q4 = o.trimestres.filter(x => x.receita).slice(-4);
  if (q4.length) L.push('Receita por trimestre (isolado): ' + q4.map(x => `${x.trimestre} ${br(x.receita.v)}`).join(' · ') + '. Valor de um trimestre nao e o do ano.');
  if (a && t && a.ebitda && t.ebitda) L.push(`EBITDA (EBIT + D&A): ano ${a.ano} ${br(a.ebitda.v)}; 12 meses ate ${t.dtFim} ${br(t.ebitda.v)}. Sao periodos diferentes.`);
  if (a && a.ebitdaAjustado) L.push(`EBITDA aqui = EBIT + depreciacao e amortizacao. O "EBITDA ajustado" de releases tira ganhos sem caixa (ativos biologicos) e soma a exaustao; com essa conta aproximada, ${a.ano} dá ${br(a.ebitdaAjustado.v)}. Itens nao recorrentes que o release ajusta nao aparecem nos dados abertos, entao pode sobrar diferenca.`);
  if (o.avisos.some(x => /DMPL/.test(x))) L.push('Em alguns periodos a DRE dos dados abertos da CVM traz o lucro dos controladores zerado; nesses casos o valor vem da DMPL (mesma demonstracao oficial, linha "Lucro Liquido do Periodo").');
  return L;
}

// ───────────────────────── cotacoes longas ─────────────────────────
// o Yahoo marca a barra mensal na meia-noite LOCAL do dia 1 da bolsa (02:00Z no horario de verao da B3): converte com o fuso da bolsa
// (meta.exchangeTimezoneName; sem ele, Sao Paulo), nunca com -3 h fixo. Aqui so entram .SA, ^BVSP e IFIX (Sao Paulo): rotulo igual ao antigo.
const fmtFuso = {};
function mesNoFuso(ts, tz) {
  let z = typeof tz === 'string' && tz ? tz : 'America/Sao_Paulo';
  if (!fmtFuso[z]) { try { fmtFuso[z] = new Intl.DateTimeFormat('en-CA', { timeZone: z, year: 'numeric', month: '2-digit', day: '2-digit' }); } catch (e) { z = 'America/Sao_Paulo'; } }
  if (!fmtFuso[z]) fmtFuso[z] = new Intl.DateTimeFormat('en-CA', { timeZone: z, year: 'numeric', month: '2-digit', day: '2-digit' });
  return fmtFuso[z].format(new Date(ts * 1000)).slice(0, 7);
}
const mesBRT = ts => mesNoFuso(ts, 'America/Sao_Paulo');
async function yahooMensal(sim, tentativas = 4) {
  let ultimo;
  for (let i = 0; i < tentativas; i++) for (const h of ['query1', 'query2']) {
    try {
      const c = new AbortController(), to = setTimeout(() => c.abort(), 20000);
      try {
        const r = await fetch(`https://${h}.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sim)}?range=10y&interval=1mo&events=div%2Csplit`, { headers: { 'User-Agent': UA }, signal: c.signal });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const j = await r.json(), res = j.chart && j.chart.result && j.chart.result[0]; if (!res || !res.timestamp) throw new Error('sem dados');
        const cl = res.indicators.quote[0].close, aj = (res.indicators.adjclose && res.indicators.adjclose[0] && res.indicators.adjclose[0].adjclose) || cl, m = {}, tz = res.meta && res.meta.exchangeTimezoneName;
        res.timestamp.forEach((t, k) => { if (cl[k] != null && cl[k] > 0) m[mesNoFuso(t, tz)] = { c: rnd(cl[k], 4), a: rnd(aj[k] != null ? aj[k] : cl[k], 4) }; });
        if (!Object.keys(m).length) throw new Error('serie vazia');
        return m;
      } finally { clearTimeout(to); }
    } catch (e) { ultimo = e; await sleep(800); }
  }
  throw new Error(sim + ': ' + (ultimo && ultimo.message));
}
async function bcbSerie(codigo, inicio, fim) {   // devolve { 'AAAA-MM': % no mes }; janelas <= 9 anos (limite do BCB)
  const out = {};
  for (let a = inicio.getUTCFullYear(); a <= fim.getUTCFullYear(); a += 9) {
    const di = `01/01/${a}`, df = a + 8 >= fim.getUTCFullYear() ? `${pad(fim.getUTCDate())}/${pad(fim.getUTCMonth() + 1)}/${fim.getUTCFullYear()}` : `31/12/${a + 8}`;
    let ok = false, ultimo;
    for (let i = 0; i < 4 && !ok; i++) {
      try {
        const r = await fetch(`https://api.bcb.gov.br/dados/serie/bcdata.sgs.${codigo}/dados?formato=json&dataInicial=${di}&dataFinal=${df}`, { headers: { 'User-Agent': UA } });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        for (const x of await r.json()) { const [d, m, y] = x.data.split('/'); const v = parseFloat(x.valor); if (Number.isFinite(v)) out[`${y}-${m}`] = v; }
        ok = true;
      } catch (e) { ultimo = e; await sleep(1500); }
    }
    if (!ok) throw new Error(`BCB SGS ${codigo}: ${ultimo && ultimo.message}`);
  }
  return out;
}
async function cotacoesLongas(tickers, anterior) {
  const falhas = [], ant = anterior && typeof anterior === 'object' ? anterior : {}, agora = new Date();
  const out = { versao: agora.toISOString(), descricao: 'Fechamento MENSAL (ultimo pregao do mes; o mes corrente e parcial). c = fechamento padrao (ajustado so por desdobramento/grupamento); a = fechamento ajustado por proventos (Yahoo). CDI e IPCA em % no mes.', fonte: { acoes: 'Yahoo Finance chart v8 (interval=1mo, range=10y), simbolo .SA', ibov: 'Yahoo ^BVSP', cdi: 'BCB SGS 4391 (CDI acumulado no mes, % a.m.)', ipca: 'BCB SGS 433 (IPCA, variacao mensal %)' }, mesParcial: `${agora.getUTCFullYear()}-${pad(agora.getUTCMonth() + 1)}`, acoes: {}, ibov: null, cdi: null, ipca: null, falhas };
  const fila = [...tickers.map(t => ['acoes', t, t + '.SA']), ['ibov', null, '^BVSP']];
  let i = 0;
  await Promise.all([1, 2, 3].map(async () => { while (i < fila.length) { const [k, t, sim] = fila[i++]; try { const s = await yahooMensal(sim); if (k === 'ibov') out.ibov = s; else out.acoes[t] = s; } catch (e) { falhas.push(e.message); if (k === 'ibov') out.ibov = ant.ibov || null; else if (ant.acoes && ant.acoes[t]) out.acoes[t] = ant.acoes[t]; } } }));
  const ini = new Date(Date.UTC(agora.getUTCFullYear() - 10, agora.getUTCMonth(), 1));
  for (const [k, cod] of [['cdi', 4391], ['ipca', 433]]) { try { out[k] = await bcbSerie(cod, ini, agora); } catch (e) { falhas.push(e.message); out[k] = ant[k] || null; } }
  return out;
}

// ───────────────────────── principal ─────────────────────────
function tickersDasPremissas() {
  const P = JSON.parse(fs.readFileSync(path.join(DIR, 'premissas.json'), 'utf8').replace(/^﻿/, ''));
  return (P.acoes || []).map(a => a.ticker);
}
async function main(argv) {
  const args = argv.slice(2), soF = args.includes('--so-fundamentos'), soC = args.includes('--so-cotacoes');
  const pedidos = args.filter(a => !a.startsWith('--')).map(a => a.toUpperCase());
  const todos = tickersDasPremissas(), faltam = todos.filter(t => !EMPRESAS[t]);
  if (faltam.length) throw new Error('acao sem CNPJ cadastrado em fundamentos.js: ' + faltam.join(', '));
  const lista = pedidos.length ? pedidos : todos, seco = process.env.FUND_SECO === '1';
  for (const t of lista) if (!EMPRESAS[t]) throw new Error('ticker desconhecido: ' + t);
  const log = m => console.log(m);
  if (!soC) {
    const cnpjs = lista.map(t => EMPRESAS[t].cnpj);
    const ctx = await carregarCvm(cnpjs, { cache: process.env.FUND_CACHE || path.join(os.tmpdir(), 'hpp_cvm_cache'), log });
    ctx.avisos.forEach(a => log('  aviso CVM: ' + a));
    if (!seco) fs.mkdirSync(SAIDA, { recursive: true });
    for (const t of lista) {
      try {
        const o = montarEmpresa(t, EMPRESAS[t], ctx.por[EMPRESAS[t].cnpj], ctx);
        if (!seco) fs.writeFileSync(path.join(SAIDA, t + '.json'), JSON.stringify(o, null, 1), 'utf8');   // utf8 sem BOM
        log(`${t}: ${o.anos.length} anos, 12m ate ${o.ttm ? o.ttm.dtFim : '-'}, ${o.trimestres.length} trimestres, ${o.avisos.length} aviso(s)${seco ? ' [seco]' : ''}`);
        o.avisos.forEach(a => log('    - ' + a));
      } catch (e) { console.error(`${t}: FALHOU - ${e.message}`); process.exitCode = 1; }
    }
  }
  if (!soF && !pedidos.length) {
    let ant = {}; try { ant = JSON.parse(fs.readFileSync(path.join(DIR, 'cotacoes_longas.json'), 'utf8').replace(/^﻿/, '')); } catch (e) { ant = {}; }
    const c = await cotacoesLongas(todos, ant);
    if (ant.fiis) c.fiis = ant.fiis; if (ant.ifix) c.ifix = ant.ifix; for (const k of ['etfs', 'cripto', 'dolar', 'sp500', 'fonteExtra', 'derivados']) if (ant[k]) c[k] = ant[k]; c.falhas = c.falhas.concat((ant.falhas || []).filter(x => /^(FII |IFIX|ETF\b|CRIPTO\b|DOLAR\b|SP500\b)/.test(x)));   // bloco dos FIIs e do IFIX e do fundamentos_fii.js: nao apagar
    if (!seco) fs.writeFileSync(path.join(DIR, 'cotacoes_longas.json'), JSON.stringify(c), 'utf8');
    log(`cotacoes_longas.json: ${Object.keys(c.acoes).length} acoes, ibov ${c.ibov ? Object.keys(c.ibov).length : 0} meses, cdi ${c.cdi ? Object.keys(c.cdi).length : 0}, ipca ${c.ipca ? Object.keys(c.ipca).length : 0}, falhas ${c.falhas.length}${seco ? ' [seco]' : ''}`);
    c.falhas.forEach(f => log('    - ' + f));
    if (c.falhas.length) process.exitCode = process.exitCode || 1;
  }
}
module.exports = { EMPRESAS, lerZip, lerCsv, indexar, flowYtd, balanco, acoesEm, derivar, derivarBalanco, combinar, montarEmpresa, carregarCvm, cotacoesLongas, yahooMensal, bcbSerie, mesBRT, mesNoFuso, ehDA, fimYtd };
if (require.main === module) main(process.argv).catch(e => { console.error(e.message); process.exit(1); });
