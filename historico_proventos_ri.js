#!/usr/bin/env node
'use strict';
// historico_proventos_ri.js - historico OFICIAL de proventos das acoes (2021-2025) pelo site de RI de cada empresa
// (pedido do dono, 26/12/2026). Complementa historico_proventos.js: onde ha fonte do RI, os eventos do RI (oficial:true, com tipo,
// data-com e pagamento) SUBSTITUEM a pista do Yahoo do mesmo periodo. Sem fonte do RI = a pista do Yahoo continua marcada como nao oficial.
//   node historico_proventos_ri.js [TICKER...]        (le e regrava proventos_historico.json)
// Regras: User-Agent honesto; nao contorna bloqueio (HTTP 403/verificacao de robo => o ativo fica sem RI e o motivo vai para riFalhas).
// Valor = R$ bruto por acao DA CLASSE DA CUSTODIA (ON para BBDC3/VALE3..., PN para PETR4/ITSA4...), como publicado, na data do anuncio:
// NAO ajustado a bonificacoes/desdobramentos posteriores (cada evento diz isso em valorBase quando a empresa fez bonificacao).
const fs = require('fs'), path = require('path'), cp = require('child_process');
const F = require('./fundamentos.js');
const DIR = __dirname;
const UA = 'HoldingPP-historico-proventos/1.0 (leitura de dados publicos; uso pessoal)';
const ANO_INI = 2021, ANO_FIM = 2025;
const sleep = ms => new Promise(r => setTimeout(r, ms));

const dec = s => String(s).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#(\d+);/g, (m, n) => String.fromCharCode(n)).replace(/\s+/g, ' ').trim();
function trs(html) {   // linhas de tabela -> celulas de texto
  const out = [];
  for (const m of html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const c = [...m[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map(x => dec(x[1].replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')));
    if (c.length) out.push(c);
  }
  return out;
}
const isoBR = s => { const m = /(\d{2})\/(\d{2})\/(\d{4})/.exec(String(s || '')); return m ? `${m[3]}-${m[2]}-${m[1]}` : null; };
const numBR = s => { const m = /(\d{1,3}(?:\.\d{3})*|\d+)(?:,(\d+))?/.exec(String(s || '').replace(/R\$\s*/g, '')); if (!m) return null; const v = Number(m[1].replace(/\./g, '') + (m[2] ? '.' + m[2] : '')); return Number.isFinite(v) ? v : null; };
const serial = n => { const v = Number(n); if (!(v > 20000 && v < 80000)) return null; return new Date(Date.UTC(1899, 11, 30) + v * 864e5).toISOString().slice(0, 10); };
const tipoDe = s => /JCP|juros/i.test(s) ? 'JCP' : /dividend/i.test(s) ? 'DIV' : null;
const extra = s => /extraordin/i.test(String(s || ''));
const noAno = (iso, a, b) => iso && Number(iso.slice(0, 4)) >= a && Number(iso.slice(0, 4)) <= b;
const refEv = e => e.dataCom || e.aprovadoEm || e.pagamento || null;   // data-com; se a empresa nao publica, a de aprovacao (dataCom fica null)
const dataFlex = s => {   // dd/mm/aaaa | dd/mm/aa | dd-mmm-aa (pt) | mm/dd/aaaa nao e usado
  const x = String(s || '').trim(); let m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(x); if (m) return `${m[3]}-${m[2]}-${m[1]}`;
  m = /^(\d{2})\/(\d{2})\/(\d{2})$/.exec(x); if (m) return `20${m[3]}-${m[2]}-${m[1]}`;
  const MES = { jan: '01', fev: '02', mar: '03', abr: '04', mai: '05', jun: '06', jul: '07', ago: '08', set: '09', out: '10', nov: '11', dez: '12' };
  m = /^(\d{1,2})-([a-z]{3})-(\d{2})$/i.exec(x); if (m && MES[m[2].toLowerCase()]) return `20${m[3]}-${MES[m[2].toLowerCase()]}-${m[1].padStart(2, '0')}`;
  return null;
};
// numero de valor POR ACAO (sempre < 100): virgula unica sem ponto = decimal pt-BR ('2,142' = 2,142, nunca 2142); com ponto e virgula, a virgula e milhar ('1,099.20')
const usNum = s => { let x = String(s).replace(/R\$|\s|per share/gi, ''); if (/^-?\d+,\d+$/.test(x)) x = x.replace(',', '.'); else x = x.replace(/,(?=\d{3}\b)/g, ''); const v = parseFloat(x); return Number.isFinite(v) ? v : null; };

async function pegar(url, binario) {
  let ultimo;
  for (let i = 0; i < 3; i++) {
    try {
      const c = new AbortController(), to = setTimeout(() => c.abort(), 40000);
      try {
        const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: c.signal });
        if (r.status === 403 || r.status === 429) throw Object.assign(new Error(`HTTP ${r.status} (bloqueio de robo; nao contornado)`), { fatal: true });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const b = Buffer.from(await r.arrayBuffer());
        if (!binario && /Just a moment|challenge-platform/i.test(b.subarray(0, 4000).toString('utf8'))) throw Object.assign(new Error('verificacao de robo (nao contornada)'), { fatal: true });
        return binario ? b : b.toString('utf8');
      } finally { clearTimeout(to); }
    } catch (e) { ultimo = e; if (e.fatal) throw e; await sleep(1500 * (i + 1)); }
  }
  throw ultimo;
}

// xlsx sem dependencia (zip + xml)
function xlsx(buf) {
  const z = F.lerZip(buf), t = n => { const b = z.ler(n); return b ? b.toString('utf8') : null; };
  const ss = []; const s = t('xl/sharedStrings.xml');
  if (s) for (const m of s.matchAll(/<si>([\s\S]*?)<\/si>/g)) ss.push(dec([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x => x[1]).join('')));
  const nomes = [...t('xl/workbook.xml').matchAll(/<sheet [^>]*name="([^"]*)"/g)].map(m => dec(m[1])), out = {};
  z.nomes.filter(n => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort((a, b) => parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/))).forEach((n, i) => {
    const rows = [];
    for (const r of t(n).matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)) {
      const row = [];
      for (const c of r[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const col = c[1].split('').reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0) - 1, v = (c[3] || '').match(/<v>([\s\S]*?)<\/v>/);
        let val = v ? v[1] : null; if (/t="s"/.test(c[2]) && val != null) val = ss[+val];
        row[col] = val;
      }
      rows.push(row);
    }
    out[nomes[i] || 's' + i] = rows;
  });
  return out;
}
function textoPdf(buf) {   // pypdf (ja usado no pdf_oficial.py); sem instalar nada
  const tmp = path.join(require('os').tmpdir(), `hpp_ri_${process.pid}_${Date.now()}.pdf`); fs.writeFileSync(tmp, buf);
  try {
    const r = cp.spawnSync('python', ['-I', '-c', 'import sys,pypdf;r=pypdf.PdfReader(sys.argv[1]);sys.stdout.buffer.write("\\n".join(p.extract_text() for p in r.pages).encode("utf-8"))', tmp], { maxBuffer: 64 * 1024 * 1024 });
    if (r.status !== 0) throw new Error('pypdf: ' + String(r.stderr).slice(0, 200)); return r.stdout.toString('utf8');
  } finally { try { fs.unlinkSync(tmp); } catch (e) { /* ignora */ } }
}

// ───────────── leitores por empresa (funcoes puras sobre o texto/linhas) ─────────────
const ev = (ticker, p, fonte) => ({ ticker, tipo: p.tipo, valor: p.valor, dataCom: p.dataCom, dataEx: p.dataEx || null, pagamento: p.pagamento || null, extraordinario: !!p.extra, aprovadoEm: p.aprov || null, detalhe: p.detalhe || null, fonte });

function lerPetr(html, ticker, fonte) {   // tabela da classe PN (PETR4); ON (PETR3) vem antes e US$ (ADR) depois
  const out = []; let sec = null, cob = null;
  for (const r of trs(html)) {
    if (r.length <= 4 && /^(ON|PN)\s*[–-]\s*PETR/.test(r[0])) { sec = r[0].replace(/\s/g, '').slice(0, 2); continue; }
    if (r.length <= 4 && /^Data de Pagamento$/.test(r[0])) { sec = null; continue; }
    if (sec !== 'PN') continue;
    const datas = r.filter(c => /^\d{2}\/\d{2}\/\d{4}$/.test(c)), vals = r.filter(c => /^R\$/.test(c)), tp = [...r].reverse().find(c => /Dividend|JCP/.test(c));
    if (datas.length < 3 || vals.length < 1 || !tp) continue;
    const dataCom = isoBR(datas[2]); if (!dataCom) continue;
    out.push(ev(ticker, { tipo: tipoDe(tp), valor: numBR(vals[0]), dataCom, pagamento: isoBR(datas[0]), aprov: isoBR(datas[1]), extra: extra(tp), detalhe: tp }, fonte));
    if (!cob || dataCom < cob) cob = dataCom;
  }
  return { eventos: out, cobertura: cob };
}
function lerBbdc(html, ticker, fonte) {   // BBDC3 = ON; tabelas por ano: Periodo | Tipo | Data-base | Pagamento | ON | PN | Documento
  const out = [];
  for (const r of trs(html)) {
    if (r.length < 6 || !/^\d{2}\/\d{2}\/\d{4}$/.test(r[2]) || !/JCP|Dividend/.test(r[1])) continue;
    const v = numBR(r[4]); if (!(v > 0)) continue;
    out.push(ev(ticker, { tipo: tipoDe(r[1]), valor: v, dataCom: isoBR(r[2]), pagamento: isoBR(r[3]), extra: extra(r[1]), detalhe: `${r[0]} - ${r[1]}` }, fonte));
  }
  return { eventos: out, cobertura: '2017-01-01' };
}
function lerItsa(html, ticker, fonte) {   // Tipo | Deliberado em | Posicao acionaria | Pagamento | Bruto | Liquido
  const out = []; let cob = null;
  for (const r of trs(html)) {
    if (r.length < 5 || !/^\d{2}\/\d{2}\/\d{4}$/.test(r[1]) || !/^\d{2}\/\d{2}\/\d{4}$/.test(r[2]) || !/JCP|Dividend/.test(r[0])) continue;
    const v = numBR(r[4]); if (!(v > 0)) continue;
    out.push(ev(ticker, { tipo: tipoDe(r[0]), valor: v, dataCom: isoBR(r[2]), pagamento: isoBR(r[3]), aprov: isoBR(r[1]), extra: extra(r[0]), detalhe: r[0] }, fonte));
    if (!cob || isoBR(r[2]) < cob) cob = isoBR(r[2]);
  }
  return { eventos: out, cobertura: cob };
}
function lerBbse(html, ticker, fonte) {   // Ano | Periodo | Pagamento | Data-base | Data-ex | Montante | Valor nominal | Valor atualizado | Payout
  const out = [];
  for (const r of trs(html)) {
    if (r.length < 8 || !/^\d{2}\/\d{2}\/\d{4}$/.test(r[3])) continue;
    const v = numBR(r[6]); if (!(v > 0)) continue;
    out.push(ev(ticker, { tipo: 'DIV+JCP', valor: v, dataCom: isoBR(r[3]), dataEx: isoBR(r[4]), pagamento: isoBR(r[2]), detalhe: `${r[1]}: valor nominal por acao; a tabela do RI soma dividendos e JCP (nao separa)` }, fonte));
  }
  return { eventos: out, cobertura: out.length ? out.map(e => e.dataCom).sort()[0] : null };
}
function lerCmig(xl, ticker, fonte) {   // planilha oficial: Exercicio | Provento | Aprovacao | Record | Ex | Pagamento | por acao ON | montante ON | por acao PN | ...
  const folha = Object.entries(xl).find(([k]) => /CMIG3 - CMIG4$/.test(k.trim()) && !/ENG/.test(k)); if (!folha) return { eventos: [], cobertura: null };
  const out = []; let at = null;
  for (const r of folha[1].slice(1)) {
    const d = x => { const s = serial(x); return s || isoBR(x); };
    if (r[1] && /JCP|Dividend/i.test(r[1])) at = { prov: r[1], aprov: d(r[2]), com: d(r[3]), ex: d(r[4]) };
    if (!at || !r[5]) continue;
    const pag = d(r[5]), v = Number(r[8]); if (!(v > 0) || !at.com) continue;   // coluna PN (CMIG4)
    out.push(ev(ticker, { tipo: tipoDe(at.prov), valor: Math.round(v * 1e9) / 1e9, dataCom: at.com, dataEx: at.ex, pagamento: pag, aprov: at.aprov, extra: extra(at.prov), detalhe: at.prov }, fonte));
  }
  return { eventos: out, cobertura: out.length ? out.map(e => e.dataCom).sort()[0] : null };
}
function lerBbas(texto, ticker, fonte) {   // PDF "Historico de remuneracao": Evento | Periodo | Anuncio | Data-base | Data-ex | Pagamento | Montante | Valor por acao ...
  const out = [], re = /^(JCP(?: \(complementar\))?|Dividendos(?: \(complementar\))?)\s+(\d[TS]\d{2})\s+(\d{2}\/\d{2}\/\d{4})\s+(\d{2}\/\d{2}\/\d{4})\s+(\d{2}\/\d{2}\/\d{4})\s+(\d{2}\/\d{2}\/\d{4})\s+([\d.]+,\d+)\s+(\d+,\d+)/;
  for (const l of texto.split('\n')) {
    const m = re.exec(l.trim()); if (!m) continue;
    out.push(ev(ticker, { tipo: tipoDe(m[1]), valor: numBR(m[8]), dataCom: isoBR(m[4]), dataEx: isoBR(m[5]), pagamento: isoBR(m[6]), aprov: isoBR(m[3]), detalhe: `${m[1]} ${m[2]}; valor bruto por acao na data do anuncio (nao ajustado a bonificacao)` }, fonte));
  }
  return { eventos: out, cobertura: out.length ? out.map(e => e.dataCom).sort()[0] : null };
}


function lerWege(html, ticker, fonte) {   // Evento | Data RCA | Data Pagamento | Unitario bruto | liquido (sem data-com)
  const out = [];
  for (const r of trs(html)) {
    if (r.length < 4 || !/^\d{2}\/\d{2}\/\d{4}$/.test(r[1]) || !/JSCP|JCP|Dividend/i.test(r[0])) continue;
    const v = numBR(r[3]); if (!(v > 0)) continue;
    out.push(ev(ticker, { tipo: tipoDe(r[0].replace(/JSCP/i, 'JCP')), valor: v, dataCom: null, pagamento: isoBR(r[2]), aprov: isoBR(r[1]), extra: extra(r[0]), detalhe: r[0] + ' (a tabela do RI nao traz data-com; aprovadoEm = data da RCA)' }, fonte));
  }
  return { eventos: out, cobertura: out.length ? out.map(e => e.aprovadoEm).sort()[0] : null };
}
function lerAbev(html, ticker, fonte) {   // ANO | Aprovacao | Pagamento | VLR ORD bruto | liquido | montantes | forma (JCP/DIVID)
  const out = [];
  for (const rr of trs(html)) {
    const r = /^\d{4}$/.test(rr[0]) ? rr.slice(1) : rr; if (r.length < 7) continue;
    const aprov = dataFlex(r[0]), v = usNum(r[2]), forma = r[r.length - 1]; if (!aprov || !(v > 0) || !/JCP|DIVID/i.test(forma)) continue;
    out.push(ev(ticker, { tipo: /JCP/i.test(forma) ? 'JCP' : 'DIV', valor: v, dataCom: null, pagamento: dataFlex(r[1]), aprov, extra: extra(forma), detalhe: `${forma}; pagamento: ${r[1]} (a tabela do RI nao traz data-com; aprovadoEm = data da aprovacao)` }, fonte));
  }
  return { eventos: out, cobertura: out.length ? out.map(e => e.aprovadoEm).sort()[0] : null };
}
function lerFlry(html, ticker, fonte) {   // Exercicio | Aprovacao | Data base | Pagamento | Valor bruto por acao | total | forma; parcelas separadas por ' - '
  const out = [];
  for (const r of trs(html)) {
    if (r.length < 7 || !/^\d{4}$/.test(r[0]) || !dataFlex(r[2])) continue;
    const vals = r[4].split(/\s+[–-]\s+/).map(numBR), pags = (r[3].match(/\d{2}\/\d{2}\/\d{2,4}/g) || []).map(dataFlex), tp = tipoDe(r[6]); if (!tp) continue;
    if (!vals.length || vals.some(v => !(v > 0))) continue;
    if (vals.length > 1 && pags.length !== vals.length) continue;   // parcelas sem data para cada uma: nao arrisca
    vals.forEach((v, i) => out.push(ev(ticker, { tipo: tp, valor: v, dataCom: dataFlex(r[2]), pagamento: pags[i] || null, aprov: dataFlex(r[1]), extra: extra(r[6]), detalhe: vals.length > 1 ? `parcela ${i + 1} de ${vals.length}` : r[6] }, fonte)));
  }
  return { eventos: out, cobertura: out.length ? out.map(e => e.dataCom).sort()[0] : null };
}
function lerKlbn(xl, ticker, fonte) {   // uma aba por ano; cada reuniao tem linha Dividendos e linha JCP; 1o valor = por acao (KLBN4), o seguinte (linha de baixo) = por unit
  const out = [], valor = s => { const x = String(s == null ? '' : s).trim(); if (/^[\d.]+(?:E-?\d+)?$/i.test(x)) return Number(x); const m = x.match(/R\$\s*([\d.]+,\d+)/); return m ? numBR(m[1]) : null; };
  for (const [ano, rows] of Object.entries(xl)) {
    if (!/^20\d\d$/.test(ano)) continue;
    let reuniao = null, item = null;
    const fecha = () => { if (item && item.v > 0 && reuniao) out.push(ev(ticker, { tipo: item.tipo, valor: item.v, dataCom: null, pagamento: item.pag, aprov: reuniao, detalhe: `${item.tipo === 'JCP' ? 'JCP' : 'Dividendos'}; valor por acao PN (a planilha traz tambem o valor por unit, na linha de baixo; nao traz data-com; aprovadoEm = data da reuniao)` }, fonte)); item = null; };
    for (const r of rows.slice(1)) {
      if (r[1] === 'Total') { fecha(); break; }
      const reun = serial(r[1]), tp = r[2] && /Dividend|JCP/i.test(r[2]) ? tipoDe(r[2]) : null;
      if (reun) { fecha(); reuniao = reun; }
      if (tp) { fecha(); item = { tipo: tp, pag: serial(r[3]), v: valor(r[5]), temValor: r[5] != null }; continue; }
      if (item && item.v == null && r[5] != null) { item.v = valor(r[5]); continue; }   // valor na linha seguinte (sem o da linha do tipo)
    }
    fecha();
  }
  return { eventos: out, cobertura: out.length ? out.map(e => e.aprovadoEm).sort()[0] : null };
}
function lerSapr(texto, ticker, fonte) {   // PDF: Exercicio | Periodo | Evento | Tipo | Bruto | qtd ON | qtd PN | valor ON | valor PN (SAPR4) | valor Unit | Data do direito | ex | pagamento
  const out = [], re = /^(\d[SH]\d{2})\s+\S+\s+\S+\s+(JCP|Dividendos?)\s+([\d.]+,\d+)\s+[\d.]+\s+[\d.]+\s+(\d+,\d+)\s+(\d+,\d+)\s+(\d+,\d+)\s+(\d{2}\/\d{2}\/\d{4})\s+(\d{2}\/\d{2}\/\d{4})\s*(\d{2}\/\d{2}\/\d{4})?/;
  for (const l of texto.split('\n')) {
    const m = re.exec(l.trim()); if (!m) continue;
    out.push(ev(ticker, { tipo: tipoDe(m[2]), valor: numBR(m[5]), dataCom: isoBR(m[7]), dataEx: isoBR(m[8]), pagamento: isoBR(m[9]), detalhe: `${m[1]}; valor por acao PN (SAPR4); pagamento ${m[9] ? '' : 'a definir em assembleia'}` }, fonte));
  }
  return { eventos: out, cobertura: out.length ? out.map(e => e.dataCom).sort()[0] : null };
}
function lerVale(html, xl, ticker, fonte) {   // pagina (EN): Ano | Release | Parcela | Pagamento | R$/acao | US$ | Tipo | Total ; planilha oficial cobre os anos mais novos
  const out = [], vistos = new Set(), us = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})/.exec(String(s || '').replace(/[​\s]/g, '')); return m ? `${m[3]}-${m[1]}-${m[2]}` : null; };
  const add = (aprov, pag, v, tp, parc) => { if (!aprov || !(v > 0) || !tp) return; if (out.some(o => o.aprovadoEm === aprov && o.tipo === tp && o.pagamento === pag && Math.abs(o.valor - v) <= 1e-6 * Math.max(1, v))) return; const k = `${aprov}|${tp}|${v}`; if (vistos.has(k)) return; vistos.add(k);
    out.push(ev(ticker, { tipo: tp, valor: v, dataCom: null, pagamento: pag, aprov, extra: /extraord/i.test(parc), detalhe: `${parc}; valor em R$ por acao (a fonte nao traz data-com; aprovadoEm = data de divulgacao)` }, fonte)); };
  for (const r of trs(html)) { if (r.length < 7 || !/^\d{4}$/.test(r[0].replace(/\D/g, '')) || !us(r[1])) continue;
    const tp = /IOC|JCP|interest/i.test(r[6]) ? 'JCP' : /Dividend/i.test(r[6]) ? 'DIV' : null; add(us(r[1]), us(r[3]), usNum(r[4].replace(/R\$ per share/i, '')), tp, r[2].replace(/[​]/g, '').trim()); }
  const ap = Object.values(xl || {})[0] || [];
  for (const r of ap) { if (/Reference Fiscal Year/i.test(String(r[1] || ''))) break;   // a planilha repete a tabela em ingles abaixo da portuguesa (com valores sem separador decimal)
    const aprov = serial(r[2]); if (!aprov) continue; const tp = /JCP/i.test(r[7]) ? 'JCP' : /Dividend/i.test(r[7]) ? 'DIV' : null; add(aprov, serial(r[4]), Number(r[5]), tp, String(r[3] || '')); }
  return { eventos: out, cobertura: out.length ? out.map(e => e.aprovadoEm).sort()[0] : null };
}

function lerPssaAnual(html) {   // so total anual: Ano | Lucro | Lucro/acao | Proventos (R$ mi) | Proventos por acao | Payout | DY
  const out = {};
  for (const r of trs(html)) if (r.length >= 5 && /^20\d\d$/.test(r[0]) && Number(r[0]) >= ANO_INI && Number(r[0]) <= ANO_FIM) out[r[0]] = { proventosPorAcao: numBR(r[4]), proventosRsMilhoes: numBR(r[3]), payout: r[5] || null };
  return out;
}
// ───────────── fontes por ticker ─────────────
const FONTES = {
  PETR4: { nome: 'Petrobras RI - Proventos Declarados: Pagos e a Pagar', url: 'https://www.investidorpetrobras.com.br/acoes-dividendos-e-dividas/dividendos-e-jcp/', ler: async (t, f) => lerPetr(await pegar(f.url), t, f) },
  BBDC3: { nome: 'Bradesco RI - Remuneracao aos Acionistas', url: 'https://www.bradescori.com.br/informacoes-ao-mercado/remuneracao-aos-acionistas/', ler: async (t, f) => lerBbdc(await pegar(f.url), t, f) },
  ITSA4: { nome: 'Itausa RI - Remuneracao aos Acionistas', url: 'https://ri.itausa.com.br/informacoes-financeiras/remuneracao-aos-acionistas/', ler: async (t, f) => lerItsa(await pegar(f.url), t, f) },
  BBSE3: { nome: 'BB Seguridade RI - Historico de Dividendos', url: 'https://www.bbseguridaderi.com.br/servicos-aos-acionistas/dividendos-e-recompras', ler: async (t, f) => lerBbse(await pegar(f.url), t, f) },
  WEGE3: { nome: 'WEG RI - Dividendos e JCP', url: 'https://ri.weg.net/nossas-acoes/dividendos-e-jcp/', ler: async (t, f) => lerWege(await pegar(f.url), t, f) },
  ABEV3: { nome: 'Ambev RI - Dividendos e JCP', url: 'https://ri.ambev.com.br/informacoes-aos-acionistas/dividendos-e-jcp/', ler: async (t, f) => lerAbev(await pegar(f.url), t, f) },
  FLRY3: { nome: 'Fleury RI - JCP e Dividendos', url: 'https://ri.fleury.com.br/jcp-e-dividendos/', ler: async (t, f) => lerFlry(await pegar(f.url), t, f) },
  KLBN4: { nome: 'Klabin RI - Historico de Proventos (planilha)', url: 'https://ri.klabin.com.br/divulgacoes-de-resultados/dividendos-e-jcp/', ler: async (t, f) => {
    const pag = await pegar(f.url), m = pag.match(/href="(https:\/\/api\.mziq\.com\/mzfilemanager\/[^"]+)"/); if (!m) throw new Error('planilha de proventos nao encontrada na pagina');
    f.url = m[1]; return lerKlbn(xlsx(await pegar(m[1], true)), t, f); } },
  SAPR4: { nome: 'Sanepar RI - Historico de proventos 2016 a 2026 (PDF)', url: 'https://ri.sanepar.com.br/informacoes-financeiras/dividendos-e-jcp', ler: async (t, f) => {
    const pag = await pegar(f.url), m = pag.match(/"postUrl":"(https:[^"]+\.pdf)"/); if (!m) throw new Error('PDF do historico nao encontrado na pagina');
    f.url = m[1]; return lerSapr(textoPdf(await pegar(m[1], true)), t, f); } },
  VALE3: { nome: 'Vale - Dividends, debts and debentures + planilha de historico de pagamentos', url: 'https://www.vale.com/dividends-debts-and-debentures', ler: async (t, f) => {
    const pag = await pegar(f.url); let xl = {}; try { xl = xlsx(await pegar('https://vale.com/documents/d/guest/historico-de-pagamentos-de-dividendos-e-juros-sobre-capital-proprio', true)); } catch (e) { /* so a pagina */ }
    return lerVale(pag, xl, t, f); } },
  CMIG4: { nome: 'Cemig RI - planilha de dividendos', url: 'https://ri.cemig.com.br/informacoes-financeiras/dividendos', ler: async (t, f) => {
    const pag = await pegar(f.url), m = pag.match(/href="(https:\/\/ri\.cemig\.com\.br\/docs\/[^"]+\.xlsx)"/); if (!m) throw new Error('planilha de dividendos nao encontrada na pagina');
    f.url = m[1]; return lerCmig(xlsx(await pegar(m[1], true)), t, f); } },
  BBAS3: { nome: 'Banco do Brasil RI - Historico de Remuneracao ao Acionista (PDF)', url: 'https://ri.bb.com.br/servicos-para-investidores/historico-de-remuneracao-ao-acionista/', ler: async (t, f) => {
    const pag = await pegar(f.url), m = pag.match(/href="(https:\/\/api\.mziq\.com\/mzfilemanager\/[^"]+)"/); if (!m) throw new Error('PDF do historico nao encontrado na pagina');
    f.url = m[1]; return lerBbas(textoPdf(await pegar(m[1], true)), t, f); } }
};
const NAO_LIDOS = {
  EGIE3: 'site de RI da Engie devolve 403 a leitores automaticos (nao contornado)',
  ALUP4: 'pagina de historico de dividendos da Alupar e montada por JavaScript e nao entrega os dados ao leitor simples (nao confirmado)',
  PSSA3: 'o RI da Porto publica so o total anual por acao (nao por evento: tipo, data-com e pagamento nao confirmados); os totais anuais oficiais ficam em ri.totaisAnuais.PSSA3 e a pista do Yahoo segue marcada como nao oficial'
};

function fonteObj(ticker, f, lidoEm) { return { nome: f.nome, oficial: true, tipoFonte: 'RI da empresa', link: f.url, lidoEm }; }
function aplicarEventos(ativo, novos, cobertura) {
  // tira a pista do Yahoo do periodo coberto pelo RI e os eventos RI antigos (reexecucao); mantem B3/Fundos.NET
  const de = cobertura && cobertura > `${ANO_INI}-01-01` ? cobertura : `${ANO_INI}-01-01`;
  ativo.eventos = ativo.eventos.filter(e => !(e.fonte && e.fonte.tipoFonte === 'RI da empresa')).filter(e => !(e.fonte && e.fonte.oficial === false && (e.dataEx || '') >= de && (e.dataEx || '') <= `${ANO_FIM}-12-31`));
  const tem2026B3 = ativo.eventos.some(e => (e.dataCom || '').startsWith('2026') && e.fonte && e.fonte.oficial);
  for (const e of novos) {
    if (!noAno(refEv(e), ANO_INI, tem2026B3 ? ANO_FIM : 2026)) continue;
    ativo.eventos.push(e);
  }
  ativo.eventos.sort((x, y) => (refEv(x) || x.dataEx || '').localeCompare(refEv(y) || y.dataEx || '') || x.valor - y.valor);
}
async function aplicarRi(out, tickers, log = () => {}) {
  out.ri = out.ri || { lidoEm: null, fontes: {}, falhas: {} };
  for (const t of tickers) {
    const a = out.ativos[t]; if (!a) continue;
    if (t === 'PSSA3') { try { const u = 'https://ri.portoseguro.com.br/governanca-corporativa/dividendos-e-jcp/'; out.ri.totaisAnuais = out.ri.totaisAnuais || {}; out.ri.totaisAnuais.PSSA3 = { fonte: { nome: 'Porto RI - Dividendos e JCP (total anual por acao)', oficial: true, link: u, lidoEm: new Date().toISOString() }, anos: lerPssaAnual(await pegar(u)) }; } catch (e) { out.ri.falhas[t] = e.message; continue; } }
    if (NAO_LIDOS[t]) { out.ri.falhas[t] = NAO_LIDOS[t]; continue; }
    const f0 = FONTES[t]; if (!f0) { out.ri.falhas[t] = 'fonte do RI ainda nao mapeada'; continue; }
    const f = { ...f0 }, lidoEm = new Date().toISOString();
    try {
      const r = await f.ler(t, f), novos = r.eventos.map(e => ({ ...e, fonte: fonteObj(t, f, lidoEm) }));
      const dentro = novos.filter(e => noAno(refEv(e), ANO_INI, ANO_FIM));
      if (!dentro.length) throw new Error('RI lido, mas sem eventos 2021-2025 (formato da pagina mudou?)');
      aplicarEventos(a, novos, r.cobertura); delete out.ri.falhas[t];
      out.ri.fontes[t] = { nome: f.nome, link: f.url, lidoEm, coberturaOficialDesde: r.cobertura, eventos2021a2025: dentro.length };
      const anos = {}; for (const e of dentro) anos[refEv(e).slice(0, 4)] = (anos[refEv(e).slice(0, 4)] || 0) + 1;
      log(`${t}: RI ${dentro.length} eventos 2021-2025 ${JSON.stringify(anos)} (oficial desde ${r.cobertura})`);
    } catch (e) { out.ri.falhas[t] = e.message; log(`${t}: RI falhou - ${e.message}`); }
    await sleep(500);
  }
  out.ri.lidoEm = new Date().toISOString();
  return out;
}
module.exports = { usNum, lerPssaAnual, lerWege, lerAbev, lerFlry, lerKlbn, lerSapr, lerVale, refEv, dataFlex, aplicarRi, trs, xlsx, lerPetr, lerBbdc, lerItsa, lerBbse, lerCmig, lerBbas, aplicarEventos, FONTES };
if (require.main === module) (async () => {
  const arq = path.join(DIR, 'proventos_historico.json'), out = JSON.parse(fs.readFileSync(arq, 'utf8')); const pedidos = process.argv.slice(2).map(s => s.toUpperCase());
  const acoes = Object.values(out.ativos).filter(a => a.classe === 'acoes').map(a => a.ticker).filter(t => !pedidos.length || pedidos.includes(t));
  await aplicarRi(out, acoes, m => console.log(m));
  for (const a of Object.values(out.ativos)) { // reconta resumo e anos sem dado
    a.resumoPorAno = {}; for (const e of a.eventos) { const y = (refEv(e) || e.dataEx || '').slice(0, 4); const o = a.resumoPorAno[y] = a.resumoPorAno[y] || { eventos: 0, total: 0, oficial: true }; o.eventos++; o.total = Math.round((o.total + e.valor) * 1e8) / 1e8; if (!e.fonte.oficial) o.oficial = false; }
  }
  for (const a of Object.values(out.ativos)) { a.anosSemDado = []; for (let y = ANO_INI; y <= new Date().getFullYear(); y++) if (!a.resumoPorAno[y]) a.anosSemDado.push(y); }
  out.totais = { ativos: Object.keys(out.ativos).length, comEventos: Object.values(out.ativos).filter(x => x.eventos.length).length, eventos: Object.values(out.ativos).reduce((s, x) => s + x.eventos.length, 0) };
  fs.writeFileSync(arq, JSON.stringify(out, null, 1), 'utf8');
  console.log(`proventos_historico.json atualizado: ${out.totais.eventos} eventos`);
})().catch(e => { console.error(e.stack); process.exit(1); });
