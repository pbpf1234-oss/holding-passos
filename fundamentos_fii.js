#!/usr/bin/env node
'use strict';
// fundamentos_fii.js - dados oficiais dos FIIs da Carteira Ideal (pedido do dono, 26/12/2026; pagina completa do FII).
//   node fundamentos_fii.js [TICKER...] [--so-fundamentos] [--so-cotacoes]
// Fonte dos numeros: CVM, dados abertos de FII (informe mensal e informe trimestral estruturados):
//   https://dados.cvm.gov.br/dados/FII/DOC/INF_MENSAL/DADOS/inf_mensal_fii_AAAA.zip
//   https://dados.cvm.gov.br/dados/FII/DOC/INF_TRIMESTRAL/DADOS/inf_trimestral_fii_AAAA.zip
// Escreve fundamentos/<FII>.json e acrescenta o bloco fiis{} (e ifix) em cotacoes_longas.json (Yahoo, so cotacao).
// Regra da casa: numero so com fonte oficial; sem fonte = campo ausente + item em naoConfirmado; nunca estimado.
// Sem dependencia nova (reaproveita o leitor de .zip de fundamentos.js).
const fs = require('fs'), path = require('path'), os = require('os');
const F = require('./fundamentos.js');
const DIR = __dirname, SAIDA = path.join(DIR, 'fundamentos');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const ANOS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
const URL_BASE = 'https://dados.cvm.gov.br/dados/FII/DOC/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rnd = (v, d = 6) => v == null || !Number.isFinite(v) ? null : Math.round(v * 10 ** d) / 10 ** d;

// CNPJ do fundo (conferido pelo nome/ISIN nos proprios arquivos da CVM em 26/12/2026). FI-Infra nao esta nos informes de FII.
const FIIS = {
  BTLG11: { cnpj: '11.839.593/0001-09', nome: 'BTG Pactual Logistica (BTGP LOGISTICA FII)' },
  HGLG11: { cnpj: '11.728.688/0001-47', nome: 'Patria Log (HGLG11)' },
  LVBI11: { cnpj: '30.629.603/0001-18', nome: 'VBI Logistico (LVBI11)' },
  HSLG11: { cnpj: '32.903.621/0001-71', nome: 'HSI Logistica (HSLG11)' },
  KNRI11: { cnpj: '12.005.956/0001-65', nome: 'Kinea Renda Imobiliaria (KNRI11)' },
  HGRE11: { cnpj: '09.072.017/0001-29', nome: 'Patria Escritorios (HGRE11)' },
  JSRE11: { cnpj: '13.371.132/0001-71', nome: 'JS Real Estate Multigestao (JSRE11)' },
  ALZR11: { cnpj: '28.737.771/0001-85', nome: 'Alianza Trust (ALZR11)' },
  HGRU11: { cnpj: '29.641.226/0001-53', nome: 'Patria Renda Urbana (HGRU11)' },
  RBVA11: { cnpj: '15.576.907/0001-70', nome: 'Rio Bravo Renda Varejo (RBVA11)' },
  XPML11: { cnpj: '28.757.546/0001-00', nome: 'XP Malls (XPML11)' },
  PMLL11: { cnpj: '26.499.833/0001-32', nome: 'Patria Malls (PMLL11)' },
  HGBS11: { cnpj: '08.431.747/0001-06', nome: 'Hedge Brasil Shopping (HGBS11)' },
  HGCR11: { cnpj: '11.160.521/0001-22', nome: 'Patria Recebiveis Imobiliarios (HGCR11)' },
  AFHI11: { cnpj: '36.642.293/0001-58', nome: 'AF Invest CRI (AFHI11)' },
  KNSC11: { cnpj: '35.864.448/0001-38', nome: 'Kinea Securities (KNSC11)' },
  KNCR11: { cnpj: '16.706.958/0001-32', nome: 'Kinea Rendimentos Imobiliarios (KNCR11)' },
  CDII11: { cnpj: null, nome: 'Sparta Infra CDI (FI-Infra)', semInforme: 'FI-Infra nao entrega informe mensal/trimestral de FII na CVM (nao consta nos dados abertos de FII); fonte oficial e o relatorio gerencial/Fundos.NET.' },
  JURO11: { cnpj: null, nome: 'Sparta Infra IPCA (FI-Infra)', semInforme: 'FI-Infra nao entrega informe mensal/trimestral de FII na CVM (nao consta nos dados abertos de FII); fonte oficial e o relatorio gerencial/Fundos.NET.' },
  IFRI11: { cnpj: null, nome: 'Itau FIC FI-Infra CDI (monitoramento)', semInforme: 'FI-Infra nao entrega informe mensal/trimestral de FII na CVM (nao consta nos dados abertos de FII); fonte oficial e o relatorio gerencial/Fundos.NET.' }
};

async function baixarZip(url, destino, tentativas = 4) {
  if (fs.existsSync(destino) && fs.statSync(destino).size > 1000) return fs.readFileSync(destino);
  let ultimo;
  for (let i = 0; i < tentativas; i++) {
    try {
      const c = new AbortController(), to = setTimeout(() => c.abort(), 300000);
      try {
        const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: c.signal });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const buf = Buffer.from(await r.arrayBuffer());
        if (process.env.FUND_SECO !== '1') { fs.mkdirSync(path.dirname(destino), { recursive: true }); fs.writeFileSync(destino + '.tmp', buf); fs.renameSync(destino + '.tmp', destino); }
        return buf;
      } finally { clearTimeout(to); }
    } catch (e) { ultimo = e; await sleep(1500 * (i + 1)); }
  }
  throw new Error(url + ': ' + (ultimo && ultimo.message));
}

const num = s => { if (s == null || s === '') return null; const v = Number(String(s).replace(',', '.')); return Number.isFinite(v) ? v : null; };
const mesDe = d => String(d).slice(0, 7);

// CSV de FII: em alguns arquivos (geral) a 1a coluna e o tipo e o CNPJ vem na 2a; por isso procura o CNPJ em qualquer coluna inicial.
function lerCsvLivre(buf, cnpjs) {
  const linhas = buf.toString('latin1').split('\n'), cab = (linhas[0] || '').replace(/\r$/, '').split(';'), out = [];
  const iC = Math.max(0, cab.findIndex(h => /^CNPJ_Fundo/.test(h)));
  for (let i = 1; i < linhas.length; i++) {
    const l = linhas[i]; if (l.length < 18) continue;
    const c = l.replace(/\r$/, '').split(';'); if (!cnpjs.has(c[iC])) continue;
    const o = {}; for (let k = 0; k < cab.length; k++) o[cab[k]] = c[k]; out.push(o);
  }
  return out;
}
// Le os CSVs de um zip (informe mensal ou trimestral) e devolve { <arquivo-sem-ano>: [linhas dos CNPJs pedidos] }.
function linhasDoZip(buf, cnpjs, zipNome) {
  const z = F.lerZip(buf), out = {};
  for (const n of z.nomes) {
    const m = n.match(/^inf_(?:mensal|trimestral)_fii_(.+)_(\d{4})\.csv$/); if (!m) continue;
    out[m[1]] = lerCsvLivre(z.ler(n), cnpjs).map(r => { r.__arq = n; r.__zip = zipNome; return r; });
  }
  return out;
}
// versao mais alta por (cnpj, data de referencia [, chave extra])
function ultimas(linhas, chaveExtra) {
  const m = new Map();
  for (const r of linhas || []) {
    const cnpj = r.CNPJ_Fundo_Classe || r.CNPJ_Fundo, k = `${cnpj}|${r.Data_Referencia}|${chaveExtra ? chaveExtra(r) : ''}`;
    const v = parseInt(r.Versao || '1', 10) || 1, a = m.get(k);
    if (!a || v > a.v) m.set(k, { v, r });
  }
  return [...m.values()].map(x => x.r);
}
const cnpjDe = r => r.CNPJ_Fundo_Classe || r.CNPJ_Fundo;
const urlDe = (tipo, zip) => `${URL_BASE}${tipo === 'm' ? 'INF_MENSAL' : 'INF_TRIMESTRAL'}/DADOS/${zip}`;

// ───────────────────────── montagem de um fundo ─────────────────────────
function montarFii(ticker, info, d) {
  const o = { ticker, fundo: info.nome, cnpj: info.cnpj, tipo: 'FII', geradoEm: new Date().toISOString(), moeda: 'BRL', fonte: { site: URL_BASE, arquivos: [] }, notas: [], meses: [], trimestres: [], imoveis: [], avisos: [], naoConfirmado: [] };
  if (!info.cnpj) { o.naoConfirmado.push(info.semInforme); return o; }
  const arquivos = new Set();
  const fonte = (r, tipo, extra) => { arquivos.add(urlDe(tipo, r.__zip)); const ent = r.__entrega ? ` · entregue em ${r.__entrega}` : ''; return `${r.__zip} > ${r.__arq} · Data_Referencia ${r.Data_Referencia} · versao ${r.Versao || '1'}${ent}${extra ? ' · ' + extra : ''}`; };
  const A = (v, f) => v == null ? undefined : { v, f };
  const entregas = new Map();
  for (const r of ultimas(d.mensal.geral)) entregas.set(`${cnpjDe(r)}|${r.Data_Referencia}|${r.Versao}`, r.Data_Entrega);
  const entregasT = new Map();
  for (const r of ultimas(d.tri.geral)) entregasT.set(`${cnpjDe(r)}|${r.Data_Referencia}|${r.Versao}`, r.Data_Entrega);
  const seg = ultimas(d.tri.geral).concat(ultimas(d.mensal.geral)).filter(r => cnpjDe(r) === info.cnpj).sort((a, b) => b.Data_Referencia.localeCompare(a.Data_Referencia))[0];
  if (seg) { o.segmentoCvm = seg.Segmento_Atuacao || null; o.administrador = seg.Nome_Administrador || null; o.gestao = seg.Tipo_Gestao || null; o.isin = seg.Codigo_ISIN || null; o.inicioFuncionamento = seg.Data_Funcionamento || null; o.site = seg.Site || null; o.nomeCvm = seg.Nome_Fundo_Classe || seg.Nome_Fundo || null; o.encerramentoExercicio = seg.Encerramento_Exercicio_Social || null; }

  // ---- mensal ----
  const ap = new Map(); for (const r of ultimas(d.mensal.ativo_passivo)) if (cnpjDe(r) === info.cnpj) ap.set(r.Data_Referencia + '|' + r.Versao, r);
  for (const r of ultimas(d.mensal.complemento).filter(r => cnpjDe(r) === info.cnpj).sort((a, b) => a.Data_Referencia.localeCompare(b.Data_Referencia))) {
    r.__entrega = entregas.get(`${info.cnpj}|${r.Data_Referencia}|${r.Versao}`);
    const m = { mes: mesDe(r.Data_Referencia) }, f = fonte(r, 'm');
    const g = (k, esc) => { const x = num(r[k]); return x == null ? null : esc ? x * esc : x; };
    for (const [nome, col, esc] of [['vpCota', 'Valor_Patrimonial_Cotas'], ['patrimonio', 'Patrimonio_Liquido'], ['cotasEmitidas', 'Cotas_Emitidas'], ['cotistas', 'Total_Numero_Cotistas'], ['valorAtivo', 'Valor_Ativo'],
      ['dyMes', 'Percentual_Dividend_Yield_Mes'], ['rentabilidadeEfetivaMes', 'Percentual_Rentabilidade_Efetiva_Mes'], ['rentabilidadePatrimonialMes', 'Percentual_Rentabilidade_Patrimonial_Mes'], ['amortizacaoMes', 'Percentual_Amortizacao_Cotas_Mes']]) {
      const v = g(col, esc); if (v != null) m[nome] = { v, f: `${f} · coluna ${col}` + (nome === 'dyMes' ? ' (fracao decimal; 0,0091 = 0,91%; base de calculo definida pelo fundo no informe)' : '') };
    }
    const a = ap.get(r.Data_Referencia + '|' + r.Versao); if (a) { const rd = num(a.Rendimentos_Distribuir); if (rd != null) m.rendimentosADistribuir = { v: rd, f: fonte({ ...a, Versao: a.Versao, __entrega: r.__entrega }, 'm', 'coluna Rendimentos_Distribuir (saldo a pagar no fim do mes, R$)') }; }
    if (m.dyMes && m.dyMes.v === 0 && m.vpCota) o.avisos.push(`${m.mes}: o informe traz dyMes = 0 (informe ainda sem rendimento publicado ou fundo sem distribuicao no mes); conferir no Fundos.NET`);
    o.meses.push(m);
  }
  // ---- trimestral: resultado, rendimentos, imoveis ----
  const dtsT = new Set();
  const res = ultimas(d.tri.resultado_contabil_financeiro).filter(r => cnpjDe(r) === info.cnpj).sort((a, b) => a.Data_Referencia.localeCompare(b.Data_Referencia));
  const cotasT = new Map(); for (const r of ultimas(d.tri.geral)) if (cnpjDe(r) === info.cnpj) cotasT.set(r.Data_Referencia, num(r.Quantidade_Cotas_Emitidas));
  const imoveisPorData = new Map(); for (const r of ultimas(d.tri.imovel, r => r.Nome_Imovel).filter(r => cnpjDe(r) === info.cnpj)) { if (!imoveisPorData.has(r.Data_Referencia)) imoveisPorData.set(r.Data_Referencia, []); imoveisPorData.get(r.Data_Referencia).push(r); }
  const venc = new Map(); for (const r of ultimas(d.tri.complemento)) if (cnpjDe(r) === info.cnpj) venc.set(r.Data_Referencia, r);
  const datas = [...new Set([...res.map(r => r.Data_Referencia), ...imoveisPorData.keys()])].sort();
  const resPor = new Map(res.map(r => [r.Data_Referencia, r]));
  for (const dt of datas) {
    const t = { dtRef: dt }, r = resPor.get(dt);
    if (r) {
      r.__entrega = entregasT.get(`${info.cnpj}|${dt}|${r.Versao}`); const f = fonte(r, 't');
      for (const [nome, col] of [['receitaAluguelFinanceiro', 'Receita_Aluguel_Investimento_Financeiro'], ['receitaAluguelContabil', 'Receita_Aluguel_Investimento_Contabil'], ['resultadoLiquidoFinanceiro', 'Resultado_Liquido_Total_Financeiro'], ['resultadoLiquidoContabil', 'Resultado_Liquido_Total_Contabil'], ['rendimentosDeclarados', 'Rendimentos_Declarados']]) {
        const v = num(r[col]); if (v != null) t[nome] = { v, f: `${f} · coluna ${col} (R$ no trimestre)` };
      }
      const cotas = cotasT.get(dt);
      if (t.rendimentosDeclarados && cotas) t.rendimentoCotaTrimestre = { v: rnd(t.rendimentosDeclarados.v / cotas, 6), f: `calculado: rendimentos declarados no trimestre (${t.rendimentosDeclarados.f}) / cotas emitidas na data-base ${cotas} (Quantidade_Cotas_Emitidas do informe trimestral); media simples por cota, nao o valor pago mes a mes` };
    }
    const im = imoveisPorData.get(dt);
    if (im && im.length) {
      let area = 0, aV = 0, ok = true;
      for (const x of im) { const ar = num(x.Area), va = num(x.Percentual_Vacancia); if (ar == null || va == null) { ok = false; continue; } area += ar; aV += ar * va; }
      t.nImoveis = { v: im.length, f: fonte(im[0], 't', 'contagem das linhas do arquivo de imoveis') };
      if (area > 0) t.areaTotalM2 = { v: rnd(area, 2), f: fonte(im[0], 't', 'soma da coluna Area dos imoveis') };
      if (area > 0 && ok) t.vacanciaFisicaPonderada = { v: rnd(aV / area, 6), f: `calculado: soma(Area x Percentual_Vacancia) / soma(Area) sobre ${im.length} imoveis do informe trimestral (${fonte(im[0], 't')}); vacancia fisica, nao a financeira` };
      else if (area > 0) o.avisos.push(`${dt}: vacancia ponderada nao calculada (imovel sem Area ou sem vacancia no informe)`);
    }
    const vv = venc.get(dt); if (vv) {
      const faixas = [], cols = Object.keys(vv).filter(k => /^Percentual_Vencimento_Valor_Total_Faixa_/.test(k));
      for (const k of cols) { const v = num(vv[k]); const kr = k.replace('Valor_Total', 'Receita_FII'); const vr = num(vv[kr]); if (v != null) faixas.push({ faixa: k.replace('Percentual_Vencimento_Valor_Total_Faixa_', '').replace(/_/g, ' '), pctContratos: v, pctReceitaFii: vr }); }
      if (faixas.length) t.vencimentoContratos = { v: faixas, f: fonte({ ...vv, __arq: vv.__arq, __zip: vv.__zip, __entrega: entregasT.get(`${info.cnpj}|${dt}|${vv.Versao}`) }, 't', 'colunas Percentual_Vencimento_*_Faixa_* (fracao do valor total dos contratos e da receita do fundo que vence em cada faixa)') };
    }
    if (Object.keys(t).length > 1) o.trimestres.push(t);
  }
  // ---- imoveis do ultimo informe trimestral ----
  const ult = datas.filter(dt => imoveisPorData.has(dt)).pop();
  if (ult) {
    const inqs = ultimas(d.tri.imovel_renda_acabado_inquilino, r => r.Nome_Imovel + '|' + r.Setor_Atuacao).filter(r => cnpjDe(r) === info.cnpj && r.Data_Referencia === ult);
    const ctr = ultimas(d.tri.imovel_renda_acabado_contrato, r => r.Nome_Endereco_Imovel).filter(r => cnpjDe(r) === info.cnpj && r.Data_Referencia === ult);
    for (const x of imoveisPorData.get(ult).sort((a, b) => (num(b.Percentual_Receitas_FII) || 0) - (num(a.Percentual_Receitas_FII) || 0))) {
      x.__entrega = entregasT.get(`${info.cnpj}|${ult}|${x.Versao}`); const f = fonte(x, 't');
      const im = { nome: x.Nome_Imovel, classe: x.Classe || null, endereco: { v: x.Endereco || null, f } };
      const set = (k, col, esc) => { const v = num(x[col]); if (v != null) im[k] = { v: esc ? v * esc : v, f: `${f} · coluna ${col}` }; };
      set('areaM2', 'Area'); set('unidades', 'Numero_Unidades'); set('vacancia', 'Percentual_Vacancia'); set('inadimplencia', 'Percentual_Inadimplencia'); set('pctReceitasFii', 'Percentual_Receitas_FII'); set('percentualLocado', 'Percentual_Locado');
      if (im.vacancia) im.ocupacao = { v: rnd(1 - im.vacancia.v, 6), f: `calculado: 1 - vacancia (${im.vacancia.f})` };
      if (x.Outras_Caracteristicas_Relevantes) im.caracteristica = x.Outras_Caracteristicas_Relevantes;
      im.inquilinos = inqs.filter(q => q.Nome_Imovel === x.Nome_Imovel).map(q => ({ setor: q.Setor_Atuacao, pctReceitaImovel: num(q.Percentual_Receita_Imovel), pctReceitasFii: num(q.Percentual_Receitas_FII) }));
      const c = ctr.find(q => q.Nome_Endereco_Imovel === x.Nome_Imovel); if (c && c.Caracteristicas_Contratuais) im.caracteristicasContratuais = c.Caracteristicas_Contratuais;
      im.dtRef = ult; o.imoveis.push(im);
    }
    o.imoveisDtRef = ult;
    o.notas.push('Inquilinos: o informe trimestral da CVM traz o SETOR de atuacao e o peso na receita, nao o nome do locatario. Nome do inquilino so no relatorio gerencial (nao confirmado aqui).');
  } else o.naoConfirmado.push('Lista de imoveis: o informe trimestral da CVM nao trouxe imoveis para este fundo (fundo de papel/cotas ou sem imoveis de renda).');
  if (!o.meses.length) o.naoConfirmado.push('Informe mensal: nenhuma linha encontrada na CVM para este CNPJ.');
  o.naoConfirmado.push('rendimentoCota mensal em R$ por cota: o informe mensal estruturado da CVM so traz o percentual (dyMes); o valor em R$ por cota de cada mes esta no informe em XML/relatorio gerencial do Fundos.NET (nao nos dados abertos). Ha o rendimento por cota por trimestre em trimestres[].rendimentoCotaTrimestre.');
  o.naoConfirmado.push('vacancia mensal: o informe mensal nao traz vacancia; o dado e trimestral (trimestres[].vacanciaFisicaPonderada e imoveis[].vacancia).');
  if (!o.trimestres.length) o.avisos.push('sem informe trimestral nos dados abertos');
  o.fonte.arquivos = [...arquivos].sort();
  return o;
}

async function carregar(cnpjs, cache, log) {
  const set = new Set(cnpjs), d = { mensal: {}, tri: {} };
  const juntar = (alvo, parte) => { for (const [k, v] of Object.entries(parte)) (alvo[k] = alvo[k] || []).push(...v); };
  for (const [tipo, pre, alvo] of [['m', 'inf_mensal_fii_', d.mensal], ['t', 'inf_trimestral_fii_', d.tri]]) {
    for (const ano of ANOS) {
      const nome = `${pre}${ano}.zip`;
      try { const buf = await baixarZip(urlDe(tipo, nome), path.join(cache, nome)); juntar(alvo, linhasDoZip(buf, set, nome)); log(`  ${nome} ok`); }
      catch (e) { log(`  aviso: ${nome} indisponivel (${e.message})`); (d.falhas = d.falhas || []).push(`${nome}: ${e.message}`); }
    }
  }
  return d;
}

// ───────────────────────── cotacoes (bloco fiis{} + ifix) ─────────────────────────
async function cotacoesFii(tickers) {
  const out = { fiis: {}, falhas: [] }; let i = 0;
  await Promise.all([1, 2, 3].map(async () => { while (i < tickers.length) { const t = tickers[i++]; try { out.fiis[t] = await F.yahooMensal(t + '.SA'); } catch (e) { out.falhas.push(`FII ${t}: ${e.message}`); } } }));
  try { const s = await F.yahooMensal('IFIX.SA'); const n = Object.keys(s).length, u = Object.values(s).map(x => x.c); if (n < 60 || Math.max(...u) < 500) throw new Error('serie IFIX.SA do Yahoo nao confiavel (' + n + ' meses)'); out.ifix = s; }
  catch (e) { out.falhas.push('IFIX: sem serie gratuita confiavel (' + e.message + '); o indice oficial da B3 nao e publicado em fonte gratuita estavel'); }
  return out;
}

async function main(argv) {
  const args = argv.slice(2), soF = args.includes('--so-fundamentos'), soC = args.includes('--so-cotacoes');
  const pedidos = args.filter(a => !a.startsWith('--')).map(a => a.toUpperCase()), seco = process.env.FUND_SECO === '1';
  const lista = pedidos.length ? pedidos : Object.keys(FIIS); for (const t of lista) if (!FIIS[t]) throw new Error('FII desconhecido: ' + t);
  const log = m => console.log(m);
  if (!soC) {
    const cache = process.env.FUND_CACHE ? path.join(process.env.FUND_CACHE, 'fii') : path.join(os.tmpdir(), 'hpp_cvm_cache', 'fii');
    const d = await carregar(lista.filter(t => FIIS[t].cnpj).map(t => FIIS[t].cnpj), cache, log);
    if (!seco) fs.mkdirSync(SAIDA, { recursive: true });
    for (const t of lista) {
      try {
        const o = montarFii(t, FIIS[t], d); if (d.falhas) o.avisos.push(...d.falhas);
        if (!seco) fs.writeFileSync(path.join(SAIDA, t + '.json'), JSON.stringify(o, null, 1), 'utf8');
        log(`${t}: ${o.meses.length} meses, ${o.trimestres.length} trimestres, ${o.imoveis.length} imoveis, ${o.avisos.length} aviso(s), ${o.naoConfirmado.length} nao confirmado(s)`);
      } catch (e) { console.error(`${t}: FALHOU - ${e.stack}`); process.exitCode = 1; }
    }
  }
  if (!soF && !pedidos.length) {
    const arq = path.join(DIR, 'cotacoes_longas.json'); let c = {}; try { c = JSON.parse(fs.readFileSync(arq, 'utf8').replace(/^﻿/, '')); } catch (e) { c = {}; }
    const r = await cotacoesFii(Object.keys(FIIS)); c.fiis = Object.assign({}, c.fiis, r.fiis); if (r.ifix) c.ifix = r.ifix;
    c.falhas = (c.falhas || []).filter(x => !/^(FII |IFIX)/.test(x)).concat(r.falhas);
    if (!seco) fs.writeFileSync(arq, JSON.stringify(c), 'utf8');
    log(`cotacoes_longas.json: ${Object.keys(c.fiis).length} FIIs, ifix ${c.ifix ? Object.keys(c.ifix).length + ' meses' : 'sem serie'}, falhas FII/IFIX ${r.falhas.length}`); r.falhas.forEach(x => log('    - ' + x));
  }
}
module.exports = { FIIS, montarFii, linhasDoZip, ultimas, cotacoesFii };
if (require.main === module) main(process.argv).catch(e => { console.error(e.message); process.exit(1); });
