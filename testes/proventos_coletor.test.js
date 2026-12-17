'use strict';
// SENTINELA (08 QA) - testes do COLETOR de proventos (proventos.js), ordem 3 do CEO (09/12/2026).
// Rede FALSA montada com as amostras reais do Rigel (saida/proventos_auditoria/amostras): suplemento da B3, lista/cabecalho/PDF do
// CVM RAD, lista/XML do Fundos.NET e Yahoo. Relogio injetado, pasta temporaria, ntfy falso. Nenhuma chamada real de rede.
// O "mundo" e a historia real das fontes; o RELOGIO do teste decide o que ja esta publicado em cada fonte:
//   - RAD e Fundos.NET: documento visivel a partir da hora de entrega;
//   - B3: linha visivel a partir do dia seguinte ao da aprovacao;
//   - Yahoo: dividendo visivel so a partir da data-ex (comportamento confirmado na auditoria).
// Rodar: node --test testes/
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

// trava de seguranca: nenhum teste pode tocar a rede real nem o topico real do ntfy
globalThis.fetch = () => { throw new Error('REDE REAL PROIBIDA NOS TESTES'); };
delete process.env.GITHUB_ACTIONS; delete process.env.PROVENTOS_ENVIAR;
process.env.NTFY_URL = 'https://ntfy.invalid/'; process.env.NTFY_TOPIC = 'topico-de-teste';

const RAIZ = path.join(__dirname, '..');
const AM = path.join(RAIZ, 'saida', 'proventos_auditoria', 'amostras');
const C = require('../proventos.js');
const R = require('../proventos_regras.js');

const BR = s => new Date(s + '-03:00');
const amostra = f => JSON.parse(fs.readFileSync(path.join(AM, f), 'utf8'));
const clone = o => JSON.parse(JSON.stringify(o));
const dBR = s => { const m = /^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?/.exec(String(s || '').trim()); return m ? new Date(`${m[3]}-${m[2]}-${m[1]}T${m[4] || '00'}:${m[5] || '00'}:${m[6] || '00'}-03:00`) : null; };
const CAD = JSON.parse(fs.readFileSync(path.join(RAIZ, 'proventos_cadastro.json'), 'utf8'));

// ───────────── o mundo (amostras reais) ─────────────
const XML_HGLG = fs.readFileSync(path.join(AM, 'fnet_downloadDocumento_HGLG11_1397199.xml'), 'utf8');
function mundo() {
  const b3f = amostra('b3_fundos_supplement_HGLG.json');
  // XML dos informes anteriores do HGLG11: mesmo molde do XML real, com data-base/valor/pagamento do suplemento real da B3
  const fnetH = amostra('fnet_rendimentos_HGLG11.json').data.map(doc => {
    if (doc.id === 1397199) return { doc, xml: XML_HGLG };
    const l = b3f.cashDividends.find(d => d.isinCode === 'BRHGLGCTF004' && d.lastDatePrior === doc.dataReferencia);
    const iso = s => s.split('/').reverse().join('-');
    return { doc, xml: XML_HGLG.replace(/<DataBase>[^<]*/g, '<DataBase>' + iso(l.lastDatePrior)).replace(/<DataPagamento>[^<]*/g, '<DataPagamento>' + iso(l.paymentDate))
      .replace(/<ValorProvento>[^<]*/g, '<ValorProvento>' + Number(l.rate.replace(',', '.'))) };
  });
  const rad = {};
  for (const [cod, f] of [['21881', 'FLRY3'], ['2453', 'CMIG4'], ['5410', 'WEGE3'], ['16659', 'PSSA3']]) rad[cod.padStart(6, '0')] = amostra(`cvm_rad_proventos_${f}.json`).proventos;
  const yahoo = {};
  for (const t of ['FLRY3', 'CMIG4', 'WEGE3', 'PSSA3', 'HGLG11']) yahoo[t] = amostra(`yahoo_${t}.json`).div;
  return {
    b3: { FLRY: amostra('b3_supplement_FLRY.json'), CMIG: amostra('b3_supplement_CMIG.json'), WEGE: amostra('b3_supplement_WEGE.json'), PSSA: amostra('b3_supplement_PSSA.json') },
    b3f: { HGLG: b3f }, rad, fnet: { '11728688000147': fnetH }, yahoo,
    fora: {},            // { b3: 403, rad: 500, fundosnet: 500, yahoo: 500, pdf: true }
    alterarB3: null,     // (linhas, emissor) => linhas   (correcao publicada pela B3)
    ntfy: { modo: 'ok', recebidos: [], tentativas: 0 },   // usado so quando o teste deixa o coletor usar o enviador padrao
    enviados: [],        // avisos recebidos pelo enviar() injetado
    chamadas: []
  };
}
const resp = (status, corpo, bin) => ({ ok: status >= 200 && status < 300, status, text: async () => String(corpo), arrayBuffer: async () => bin || Buffer.from(String(corpo)) });
function pdfDe(protocolo) {
  const f = fs.readdirSync(path.join(AM, 'pdf')).find(n => n.endsWith(`_${protocolo}.pdf`));
  return f ? fs.readFileSync(path.join(AM, 'pdf', f)) : null;
}
function linhaRad(d) { // formato bruto do ListarDocumentos: colunas separadas por $& (ver proventos_fontes.radListar)
  const i = d.especieAssunto.lastIndexOf('|');
  const c = new Array(12).fill('');
  c[0] = d.codCvm; c[1] = d.empresa; c[2] = d.categoria; c[3] = d.tipo; c[4] = `<span>${d.especieAssunto.slice(i + 1).trim()}</span>`;
  c[5] = d.dataRef; c[6] = `<spanOrder>${d.dataEntrega.slice(6, 10)}${d.dataEntrega.slice(3, 5)}${d.dataEntrega.slice(0, 2)}</spanOrder> ${d.dataEntrega}`;
  c[7] = d.status; c[8] = d.versao; c[9] = d.modalidade;
  c[10] = `<i onclick="OpenPopUpVer('frmExibirArquivoIPEExterno.aspx?NumeroProtocoloEntrega=${d.numProtocolo}')"></i><i onclick="OpenDownloadDocumentos('${d.numSequencia}','${d.numVersao}','${d.numProtocolo}','${d.descTipo}')"></i>`;
  c[11] = d.especieAssunto.slice(0, i).trim();
  return c.join('$&');
}
function redeFalsa(m, agora) {
  const diaBR = d => R.hojeBR(d);
  return async (url, o = {}) => {
    url = String(url); m.chamadas.push(url);
    if (url.startsWith(process.env.NTFY_URL)) {
      m.ntfy.tentativas++;
      if (m.ntfy.modo === '500') return resp(500, 'erro interno');
      if (m.ntfy.modo === 'timeout') { const e = new Error('This operation was aborted'); e.name = 'AbortError'; throw e; }
      if (m.ntfy.modo === 'rede') throw new TypeError('fetch failed');
      m.ntfy.recebidos.push({ titulo: o.headers.Title, corpo: String(o.body), topico: url.slice(process.env.NTFY_URL.length) });
      return resp(200, '{}');
    }
    if (url.includes('sistemaswebb3-listados.b3.com.br')) {
      if (m.fora.b3) return resp(m.fora.b3, 'Forbidden');
      const q = JSON.parse(Buffer.from(url.split('/').pop(), 'base64').toString());
      const fundo = url.includes('GetListedSupplementFunds'), s = fundo ? m.b3f[q.identifierFund] : m.b3[q.issuingCompany];
      if (!s) return resp(200, fundo ? '{}' : '[]');
      const c = clone(s);
      c.cashDividends = c.cashDividends.filter(d => !d.approvedOn || diaBR(dBR(d.approvedOn)) < diaBR(agora));
      if (m.alterarB3) c.cashDividends = m.alterarB3(c.cashDividends, fundo ? q.identifierFund : q.issuingCompany);
      return resp(200, JSON.stringify(fundo ? c : [c]));
    }
    if (url.includes('frmConsultaExternaCVM.aspx/ListarDocumentos')) {
      if (m.fora.rad) return resp(m.fora.rad, 'erro');
      const b = JSON.parse(o.body), cod = b.empresa.replace(',', ''), de = dBR(b.dataDe), ate = new Date(dBR(b.dataAte).getTime() + 864e5);
      const docs = (m.rad[cod] || []).filter(d => { const t = dBR(d.dataEntrega); return t >= de && t < ate && t <= agora; });
      return resp(200, JSON.stringify({ d: { temErro: false, msgErro: null, SolicitarCaptcha: 'N', dados: docs.map(linhaRad).join('&*') + (docs.length ? '&*' : '') } }));
    }
    if (url.includes('MontarDadosCabecalhoTela')) {
      if (m.fora.rad) return resp(m.fora.rad, 'erro');
      const p = /numeroProtocolo: '(\d+)'/.exec(o.body)[1], d = Object.values(m.rad).flat().find(x => x.numProtocolo === p), k = d.cabecalho;
      return resp(200, JSON.stringify({ d: [k.empresa, k.dri, k.categoria, k.dataDocumento, k.dataEnvio, k.protocolo, k.motivoCancelamento, k.motivoReapresentacao].join(';') }));
    }
    if (url.includes('frmDownloadDocumento.aspx')) {
      const buf = !m.fora.pdf && !m.fora.rad && pdfDe(/numProtocolo=(\d+)/.exec(url)[1]);
      return buf ? resp(200, '', buf) : resp(m.fora.pdf ? 503 : 404, 'sem pdf');
    }
    if (url.includes('pesquisarGerenciadorDocumentosDados')) {
      if (m.fora.fundosnet) return resp(m.fora.fundosnet, 'erro');
      const cnpj = /cnpjFundo=(\d+)/.exec(url)[1], n = +/[?&]l=(\d+)/.exec(url)[1];
      return resp(200, JSON.stringify({ draw: 1, data: (m.fnet[cnpj] || []).map(x => x.doc).filter(d => dBR(d.dataEntrega) <= agora).slice(0, n) }));
    }
    if (url.includes('fnet/publico/downloadDocumento')) {
      if (m.fora.fundosnet) return resp(m.fora.fundosnet, 'erro');
      const id = +/id=(\d+)/.exec(url)[1], x = Object.values(m.fnet).flat().find(y => y.doc.id === id);
      return x ? resp(200, x.xml) : resp(404, '');
    }
    if (url.includes('finance.yahoo.com')) {
      if (m.fora.yahoo) return resp(m.fora.yahoo, 'erro');
      const t = decodeURIComponent(/chart\/([^?]+)/.exec(url)[1]).replace('.SA', ''), div = {};
      for (const d of (m.yahoo[t] || [])) if (d.epoch * 1000 <= agora.getTime()) div[d.epoch] = { amount: d.v, date: d.epoch };
      return resp(200, JSON.stringify({ chart: { result: [{ meta: { symbol: t + '.SA' }, events: { dividends: div } }], error: null } }));
    }
    throw new Error('URL nao prevista na rede falsa: ' + url);
  };
}

// ───────────── pasta temporaria e execucao ─────────────
const POS = { // posicoes de teste: quantidade "redonda" de proposito, para flagrar valor total a receber no texto
  FLRY3: { ticker: 'FLRY3', classe: 'acoes', qtd: 1000, pm: 16 }, CMIG4: { ticker: 'CMIG4', classe: 'acoes', qtd: 1000, pm: 10 },
  WEGE3: { ticker: 'WEGE3', classe: 'acoes', qtd: 1000, pm: 40 }, HGLG11: { ticker: 'HGLG11', classe: 'fiis', qtd: 1000, pm: 147.17 }
};
const ARQ = 'proventos_eventos.json';
const gravar = (dir, f, o) => fs.writeFileSync(path.join(dir, f), typeof o === 'string' ? o : JSON.stringify(o, null, 1), 'utf8');
const ler = (dir, f = ARQ) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
function pasta(t, tickers, cot = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'prov-coletor-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  carteira(dir, tickers);
  gravar(dir, 'proventos_cadastro.json', CAD);
  gravar(dir, 'cotacoes.json', { versao: 'teste', cotacoes: cot });
  return dir;
}
const carteira = (dir, tickers, extras = []) => gravar(dir, 'carteira_dados.json', { versao: 'teste', ativos: tickers.map(k => POS[k]).concat(extras) });
// roda o coletor "de verdade" (simulacao desligada) com tudo injetado. Devolve so o que esta rodada enviou.
async function rodar(dir, m, quando, opt = {}) {
  const agora = BR(quando), antes = m.enviados.length, antesN = m.ntfy.recebidos.length, logs = [];
  const arq = await C.rodar({ dir, agora: () => agora, fetch: redeFalsa(m, agora), simulacao: false, pausaMs: 0, sleep: async () => {}, log: s => logs.push(String(s)),
    enviar: async (titulo, corpo, extra) => { m.enviados.push({ titulo, corpo, extra }); return 'enviado'; }, ...opt });
  return { arq, logs, env: m.enviados.slice(antes), ntfy: m.ntfy.recebidos.slice(antesN) };
}
const RESUMO = /proventos sincronizados/;
const avisos = env => env.filter(e => !RESUMO.test(e.titulo));
const resumos = env => env.filter(e => RESUMO.test(e.titulo));
const evento = (dir, pred) => ler(dir).eventos.filter(pred);
const ehFLRYnov = e => e.ticker === 'FLRY3' && e.aprovadoEm === '2026-11-30';
const semTotal = (corpo, valores) => { assert.doesNotMatch(corpo, /total|a receber|voce (vai )?receb/i, 'o aviso nao pode falar em total a receber'); for (const v of valores) assert.ok(!corpo.includes(v), `valor total (${v}) vazou no aviso:\n${corpo}`); };
// estado ja existente e SEM o anuncio de 30/11 da Fleury: 1a execucao em 27/11 (tudo historico)
async function baseFLRY(t, m, cot) {
  const dir = pasta(t, ['FLRY3'], cot || { FLRY3: { p: 14.5, prev: 14.4, t: '2026-11-30T20:07:00.000Z', moeda: 'BRL' } });
  await rodar(dir, m, '2026-11-27T10:00:00');
  return dir;
}

// ═════════════ 1. primeira execucao ═════════════
test('[ST-01] 1a execucao (sem estado): tudo historico, 0 avisos, 1 resumo, arquivo gravado com saude.status', async t => {
  const m = mundo(), dir = pasta(t, ['FLRY3', 'CMIG4', 'WEGE3', 'HGLG11']);
  const r = await rodar(dir, m, '2026-12-09T12:00:00');
  assert.equal(avisos(r.env).length, 0, 'primeira execucao nao pode avisar provento antigo:\n' + avisos(r.env).map(e => e.titulo).join('\n'));
  assert.equal(resumos(r.env).length, 1, 'exatamente 1 resumo de sincronizacao');
  assert.match(r.env[0].corpo, /Sincronizacao concluida: \d+ registro\(s\) historico\(s\)/);
  semTotal(r.env[0].corpo, []);
  const a = ler(dir);
  assert.equal(a.versao, 2);
  assert.ok(a.eventos.length >= 10, 'eventos importados: ' + a.eventos.length);
  assert.deepEqual([...new Set(a.eventos.map(e => e.classe))], ['historico']);
  assert.equal(a.eventos.reduce((s, e) => s + (e.avisos || []).length, 0), 0, 'nenhum registro de aviso individual');
  assert.equal(a.saude.status, 'atualizado', 'falhas: ' + JSON.stringify(a.saude.falhas));
  assert.equal(a.saude.ativosMonitorados, 4);
  assert.equal(a.sincronizacoes.length, 1);
  for (const k of ['FLRY3', 'CMIG4', 'WEGE3', 'HGLG11']) assert.ok(a.cobertura[k], 'cobertura registrada para ' + k);
  // contrato: o arquivo publicado nao pode conter posicao, quantidade nem preco medio
  assert.doesNotMatch(fs.readFileSync(path.join(dir, ARQ), 'utf8'), /"(qtd|pm|precoMedio|quantidade)"\s*:/);
  // so o ISIN exato da custodia: CMIG4 = PN (BRCMIGACNPR3); HGLG11 sem o recibo HGLG13
  assert.ok(a.eventos.filter(e => e.ticker === 'CMIG4').every(e => e.isin === 'BRCMIGACNPR3'));
  assert.ok(a.eventos.filter(e => e.ticker === 'HGLG11').every(e => e.isin === 'BRHGLGCTF004'));
});

test('[ST-02] reinicio com estado gravado: 0 avisos e 0 resumos', async t => {
  const m = mundo(), dir = pasta(t, ['FLRY3', 'CMIG4', 'WEGE3', 'HGLG11']);
  await rodar(dir, m, '2026-12-09T12:00:00');
  const n = ler(dir).eventos.length;
  const r = await rodar(dir, m, '2026-12-09T12:30:00');
  assert.equal(r.env.length, 0, r.env.map(e => e.titulo).join('\n'));
  assert.equal(ler(dir).eventos.length, n, 'sem evento duplicado');
  assert.equal(ler(dir).sincronizacoes.length, 1);
});

test('[ST-03] 1a execucao com anuncio oficial de ontem e data-ex futura: avisa so esse (1) + 1 resumo', async t => {
  // docs/PROVENTOS_ARQUITETURA.md: na 1a cobertura so avisa anuncio oficial <= 3 dias cuja data-ex ainda nao passou
  const m = mundo(), dir = pasta(t, ['FLRY3', 'WEGE3']);
  const r = await rodar(dir, m, '2026-12-01T09:00:00');
  assert.deepEqual(avisos(r.env).map(e => e.titulo), ['FLRY3 - JCP anunciado']);
  assert.equal(resumos(r.env).length, 1);
});

test('[ST-04] simulacao: nao envia nada e nao grava o estado', async t => {
  const m = mundo(), dir = pasta(t, ['FLRY3']);
  const r = await rodar(dir, m, '2026-12-01T09:00:00', { simulacao: true });
  assert.equal(r.env.length, 0);
  assert.equal(fs.existsSync(path.join(dir, ARQ)), false, 'simulacao nao pode gravar ' + ARQ);
  assert.ok(r.logs.some(l => /SIMULACAO/.test(l)));
});

// ═════════════ 2. anuncio noturno ═════════════
test('[AN-01] anuncio noturno: aviso RAD 30/11 18h21 (FLRY3) visto em 01/12 09h00 -> 1 aviso "Anunciado ontem, as 18h21 (apos o fechamento)"', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  const r = await rodar(dir, m, '2026-12-01T09:00:00');
  assert.equal(r.env.length, 1, 'esperado 1 aviso, veio: ' + r.env.map(e => e.titulo).join(' | '));
  const { titulo, corpo, extra } = r.env[0];
  assert.equal(titulo, 'FLRY3 - JCP anunciado');
  assert.match(corpo, /^NOVO ANUNCIO/);
  assert.match(corpo, /Anunciado ontem, as 18h21 \(apos o fechamento/);
  assert.ok(corpo.includes(`Valor bruto: R$ ${R.nfValor(0.32050693833)} por acao.`), corpo);
  assert.match(corpo, /IR de 17,5%, conforme o aviso da empresa/, 'aliquota deve vir do aviso (PDF real da Fleury)');
  assert.match(corpo, /Data-com: 03\/12\/2026/);
  assert.match(corpo, /Data-ex: 04\/12\/2026/);
  assert.match(corpo, /Pagamento ate 31\/03\/2027/, 'o aviso diz "ate 31 de marco de 2027": prazo maximo nao e data confirmada');
  assert.doesNotMatch(corpo, /confirmado para|faltam \d+ dias/);
  assert.match(corpo, /Dividend Yield bruto deste provento: 2,21% \(cotacao R\$ 14,50 de 30\/11\/2026 17h07\)/);
  assert.match(corpo, /Yield on Cost bruto: 2,00% \(seu preco medio R\$ 16,00\)/);
  assert.match(corpo, /Fonte: B3 \+ CVM RAD/);
  assert.match(String(extra && extra.click), /NumeroProtocoloEntrega=1594997$/);
  semTotal(corpo, ['320,5', '264,4']);   // 1.000 acoes x bruto / liquido
  const [e] = evento(dir, ehFLRYnov);
  assert.equal(e.anuncio.em, '2026-11-30T18:21:07-03:00', 'hora oficial com segundos, do cabecalho do RAD');
  assert.equal(e.anuncio.protocolo, '1594997');
  assert.equal(e.classe, 'novo');
  assert.deepEqual(e.avisos.map(a => a.status), ['enviado']);
  assert.deepEqual(e.pagamento, { tipo: 'ate', data: '2027-03-31' });
});

// ═════════════ 3. idempotencia ═════════════
test('[ID-03] idempotencia: rodar 2x (e 3x) = 1 aviso; revisao nao muda', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  const r1 = await rodar(dir, m, '2026-12-01T09:00:00'), rev = evento(dir, ehFLRYnov)[0].revisao;
  const r2 = await rodar(dir, m, '2026-12-01T09:30:00');
  const r3 = await rodar(dir, m, '2026-12-02T21:00:00');
  assert.equal(r1.env.length, 1);
  assert.equal(r2.env.length + r3.env.length, 0, 'reaviso indevido: ' + r2.env.concat(r3.env).map(e => e.titulo).join(' | '));
  const es = evento(dir, ehFLRYnov);
  assert.equal(es.length, 1, 'evento duplicado no estado');
  assert.equal(es[0].revisao, rev);
  assert.equal(es[0].avisos.length, 1);
  assert.deepEqual(es[0].pagamento, { tipo: 'ate', data: '2027-03-31' }, 'B3 "informado" na mesma data nao pode desfazer o "ate" lido no aviso');
});

test('[ID-06] o estado e gravado ANTES do envio (status "enviando") e logo depois (status "enviado")', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  let noEnvio = null;
  await rodar(dir, m, '2026-12-01T09:00:00', { enviar: async () => { noEnvio = evento(dir, ehFLRYnov)[0]; return 'enviado'; } });
  assert.ok(noEnvio, 'no momento do envio o evento ja deve estar no arquivo');
  assert.deepEqual(noEnvio.avisos.map(a => a.status), ['enviando']);
  assert.deepEqual(evento(dir, ehFLRYnov)[0].avisos.map(a => a.status), ['enviado']);
});

test('[ID-07] queda do robo entre gravar "enviando" e enviar: nao reenvia, mas o painel precisa mostrar o aviso sem confirmacao', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  await rodar(dir, m, '2026-12-01T09:00:00');
  const a = ler(dir); a.eventos.find(ehFLRYnov).avisos[0].status = 'enviando'; gravar(dir, ARQ, a); // como o arquivo fica se o processo morre no meio
  const r = await rodar(dir, m, '2026-12-01T09:30:00');
  assert.equal(r.env.length, 0, 'melhor faltar do que repetir');
  assert.ok(r.arq.saude.avisosIncertos >= 1, 'aviso preso em "enviando" nao aparece em saude.avisosIncertos: o dono nunca saberia que pode ter ficado sem o aviso');
});

// ═════════════ 4. falha do ntfy (enviador padrao do coletor, com fetch falso) ═════════════
test('[RE-01] ntfy HTTP 500 -> status "falhou" e reenvia na rodada seguinte', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  m.ntfy.modo = '500';
  const r1 = await rodar(dir, m, '2026-12-01T09:00:00', { enviar: null });
  assert.equal(m.ntfy.tentativas, 1);
  assert.deepEqual(evento(dir, ehFLRYnov)[0].avisos.map(a => a.status), ['falhou']);
  assert.notEqual(r1.arq.saude.status, 'atualizado', 'falha de envio nao pode aparecer como "atualizado"');
  m.ntfy.modo = 'ok';
  const r2 = await rodar(dir, m, '2026-12-01T09:30:00', { enviar: null });
  assert.equal(r2.ntfy.length, 1, 'o aviso que falhou com HTTP 500 tem de ser reenviado na rodada seguinte (nao foi)');
  assert.equal(r2.ntfy[0].titulo, 'FLRY3 - JCP anunciado');
  assert.equal(r2.ntfy[0].topico, 'topico-de-teste');
  assert.equal(evento(dir, ehFLRYnov)[0].avisos.at(-1).status, 'enviado');
  const r3 = await rodar(dir, m, '2026-12-01T10:00:00', { enviar: null });
  assert.equal(r3.ntfy.length, 0, 'depois de enviado, nao repete');
});

test('[RE-02] ntfy HTTP 500 persistente: tenta no maximo 3 vezes (uma por rodada)', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  m.ntfy.modo = '500';
  for (const h of ['09:00', '09:30', '10:00', '10:30', '11:00']) await rodar(dir, m, `2026-12-01T${h}:00`, { enviar: null });
  assert.equal(m.ntfy.tentativas, 3, 'tentativas de envio em 5 rodadas com HTTP 500');
  assert.deepEqual(evento(dir, ehFLRYnov)[0].avisos.map(a => a.status), ['falhou', 'falhou', 'falhou']);
});

test('[RE-03] ntfy timeout -> status "incerto" e NAO reenvia; painel conta o aviso incerto', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  m.ntfy.modo = 'timeout';
  const r1 = await rodar(dir, m, '2026-12-01T09:00:00', { enviar: null });
  assert.deepEqual(evento(dir, ehFLRYnov)[0].avisos.map(a => a.status), ['incerto']);
  assert.equal(r1.arq.saude.avisosIncertos, 1);
  m.ntfy.modo = 'ok';
  const r2 = await rodar(dir, m, '2026-12-01T09:30:00', { enviar: null });
  assert.equal(r2.ntfy.length, 0, 'timeout: o ntfy pode ter entregue; reenviar duplicaria');
  assert.equal(m.ntfy.tentativas, 1);
  assert.equal(r2.arq.saude.avisosIncertos, 1, 'o aviso incerto continua visivel no painel');
});

test('[RE-04] ntfy erro de rede (fetch failed) -> "incerto" e NAO reenvia', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  m.ntfy.modo = 'rede';
  await rodar(dir, m, '2026-12-01T09:00:00', { enviar: null });
  assert.deepEqual(evento(dir, ehFLRYnov)[0].avisos.map(a => a.status), ['incerto']);
  m.ntfy.modo = 'ok';
  const r2 = await rodar(dir, m, '2026-12-01T09:30:00', { enviar: null });
  assert.equal(r2.ntfy.length, 0);
});

test('[RE-05] falha no envio do RESUMO de sincronizacao nao derruba a rodada nem perde o estado', async t => {
  const m = mundo(), dir = pasta(t, ['FLRY3']);
  m.ntfy.modo = '500';
  const r = await rodar(dir, m, '2026-12-09T12:00:00', { enviar: null });
  assert.ok(fs.existsSync(path.join(dir, ARQ)));
  assert.ok(r.arq.saude.falhas.some(f => /ntfy resumo/.test(f)));
  assert.notEqual(r.arq.saude.status, 'atualizado');
});

// ═════════════ 5. estado corrompido ═════════════
for (const [nome, conteudo] of [['JSON invalido', '{ "versao": 2, "eventos": [ {"chave": '], ['arquivo vazio (gravacao truncada)', ''], ['esquema inesperado', '{"versao":1,"vistos":{}}'], ['eventos nao e lista', '{"versao":2,"eventos":{}}']]) {
  test(`[ST-05] estado corrompido (${nome}) -> lanca erro, NAO envia nada e NAO sobrescreve o arquivo`, async t => {
    const m = mundo(), dir = pasta(t, ['FLRY3']);
    gravar(dir, ARQ, conteudo);
    await assert.rejects(() => rodar(dir, m, '2026-12-01T09:00:00'), /ESTADO/);
    assert.equal(m.enviados.length, 0);
    assert.equal(fs.readFileSync(path.join(dir, ARQ), 'utf8'), conteudo, 'o arquivo corrompido deve ficar intacto para diagnostico');
    assert.equal(m.chamadas.length, 0, 'nem deve consultar as fontes');
  });
}

// ═════════════ 6. parcelas ═════════════
test('[PA-01] CMIG4: JCP de 17/09 em 2 parcelas iguais -> 1 aviso so, com as 2 parcelas listadas; 2 eventos no estado', async t => {
  const m = mundo(), dir = pasta(t, ['CMIG4'], { CMIG4: { p: 11, prev: 11, t: '2026-09-17T20:07:00.000Z', moeda: 'BRL' } });
  await rodar(dir, m, '2026-09-17T12:00:00');                      // estado anterior ao anuncio
  const r = await rodar(dir, m, '2026-09-18T09:00:00');
  assert.equal(r.env.length, 1, 'esperado 1 aviso, veio: ' + r.env.map(e => e.titulo).join(' | '));
  const { titulo, corpo } = r.env[0];
  assert.equal(titulo, 'CMIG4 - JCP anunciado');
  assert.match(corpo, /Anunciado ontem, as 18h14 \(apos o fechamento/);
  assert.ok(corpo.includes(`1) R$ ${R.nfValor(0.03495670057)} - Pagamento ate 30/06/2027`), corpo);
  assert.ok(corpo.includes(`2) R$ ${R.nfValor(0.03495670057)} - Pagamento ate 30/12/2027`), corpo);
  assert.ok(corpo.includes(R.nfValor(0.06991340114)), 'soma das parcelas (valor que o aviso da CEMIG publica)');
  assert.match(corpo, /soma das parcelas/);
  assert.match(corpo, /Data-com: 22\/09\/2026/);
  assert.doesNotMatch(corpo, /confirmado para|faltam \d+ dias/);
  semTotal(corpo, ['69,91', '34,96', '57,68']);
  const es = evento(dir, e => e.ticker === 'CMIG4' && e.aprovadoEm === '2026-09-17');
  assert.deepEqual(es.map(e => e.parcela).sort(), [1, 2]);
  assert.equal(new Set(es.map(e => e.chave)).size, 2, 'parcelas de valor igual nao podem colidir na chave');
  assert.ok(es.every(e => e.avisos.length === 1 && e.avisos[0].status === 'enviado'));
  assert.deepEqual(es.map(e => e.pagamento).sort((a, b) => a.data.localeCompare(b.data)), [{ tipo: 'ate', data: '2027-06-30' }, { tipo: 'ate', data: '2027-12-30' }]);
  const r2 = await rodar(dir, m, '2026-09-18T09:30:00');
  assert.equal(r2.env.length, 0);
});

test('[PA-02] CMIG4 em 2 parcelas: fora da lista de parcelas, nenhuma linha atribui a data da 1a parcela ao valor SOMADO', async t => {
  const m = mundo(), dir = pasta(t, ['CMIG4']);
  await rodar(dir, m, '2026-09-17T12:00:00');
  const { corpo } = (await rodar(dir, m, '2026-09-18T09:00:00')).env[0];
  const fora = corpo.split('\n').filter(l => !/^\d\) /.test(l) && /30\/06\/2027/.test(l));
  assert.deepEqual(fora, [], 'o aviso mostra o valor somado (0,0699) e logo abaixo "Pagamento ate 30/06/2027", que e so a 1a parcela');
  assert.doesNotMatch(corpo, /\. \(soma das parcelas\)/, 'pontuacao: "por acao. (soma das parcelas)"');
});

// ═════════════ 7. alteracoes ═════════════
test('[AL-01] B3 altera a data de pagamento de evento vivo -> 1 aviso de atualizacao com "Antes:"; repetir = 0', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  await rodar(dir, m, '2026-12-01T09:00:00');
  m.alterarB3 = ls => ls.map(d => d.approvedOn === '30/11/2026' ? { ...d, paymentDate: '15/03/2027' } : d);
  const r = await rodar(dir, m, '2026-12-07T10:00:00');
  assert.equal(r.env.length, 1, 'esperado 1 aviso de atualizacao, veio ' + r.env.length);
  assert.equal(r.env[0].titulo, 'FLRY3 - JCP atualizado');
  assert.match(r.env[0].corpo, /^ATUALIZACAO/);
  assert.match(r.env[0].corpo, /Antes: pagamento ate 31\/03\/2027\./);
  assert.match(r.env[0].corpo, /15\/03\/2027/);
  assert.match(r.env[0].corpo, /Anuncio original: em 30\/11\/2026, as 18h21/);
  assert.doesNotMatch(r.env[0].corpo, /NOVO ANUNCIO|Anunciado (hoje|ontem)/, 'atualizacao nao pode parecer anuncio novo');
  semTotal(r.env[0].corpo, ['320,5', '264,4']);
  assert.equal(evento(dir, ehFLRYnov)[0].historico.length, 1);
  const r2 = await rodar(dir, m, '2026-12-07T10:30:00');
  assert.equal(r2.env.length, 0, 'a mesma revisao so avisa uma vez');
});

test('[AL-05] aviso de atualizacao fica REGISTRADO no evento (avisos[]) e mantem fonte oficial, link e aliquota do aviso', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  await rodar(dir, m, '2026-12-01T09:00:00');
  m.alterarB3 = ls => ls.map(d => d.approvedOn === '30/11/2026' ? { ...d, paymentDate: '15/03/2027' } : d);
  const r = await rodar(dir, m, '2026-12-07T10:00:00'), [e] = evento(dir, ehFLRYnov);
  assert.equal(r.env.length, 1);
  assert.deepEqual(e.avisos.map(a => a.tipo + ':' + a.status), ['anuncio:enviado', 'atualizacao:enviado'], 'o registro do aviso de atualizacao se perde: sem ele nao ha reenvio apos HTTP 500 nem contagem de aviso incerto');
  assert.match(r.env[0].corpo, /Fonte: B3 \+ CVM RAD.*NumeroProtocoloEntrega=1594997/, 'a atualizacao perdeu a fonte oficial e o link do aviso');
  assert.match(r.env[0].corpo, /conforme o aviso da empresa/, 'a atualizacao perdeu a aliquota lida no aviso (volta a ser "estimado")');
  assert.equal(e.fonte, 'B3 + CVM RAD', 'o evento gravado perdeu a fonte oficial');
});

test('[AL-06] correcao vista so na B3 (sem documento): a hora em que o ROBO achou nao pode virar "Atualizacao divulgada em ..."', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  await rodar(dir, m, '2026-12-01T09:00:00');
  m.alterarB3 = ls => ls.map(d => d.approvedOn === '30/11/2026' ? { ...d, paymentDate: '15/03/2027' } : d);
  const r = await rodar(dir, m, '2026-12-07T10:07:00');
  assert.doesNotMatch(r.env[0].corpo, /divulgada em 07\/12\/2026, as 10h07/, 'a B3 nao informa quando alterou; 10h07 e a hora da varredura do robo:\n' + r.env[0].corpo);
});

test('[AL-02] B3 corrige o valor de evento vivo -> aviso com "Corrigido valor: antes ..., agora ..."', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  await rodar(dir, m, '2026-12-01T09:00:00');
  m.alterarB3 = ls => ls.map(d => d.approvedOn === '30/11/2026' ? { ...d, rate: '0,33000000000' } : d);
  const r = await rodar(dir, m, '2026-12-02T10:00:00');
  assert.equal(r.env.length, 1);
  assert.ok(r.env[0].corpo.includes(`Corrigido valor: antes R$ ${R.nfValor(0.32050693833)}, agora R$ ${R.nfValor(0.33)}.`), r.env[0].corpo);
});

test('[AL-03] mesma data de pagamento com tipo informado -> ate (releitura do aviso): silencioso', () => {
  const a = { ticker: 'FLRY3', tipo: 'JCP', valor: 0.32050693833, dataCom: '2026-12-03', situacao: 'aprovado', pagamento: { tipo: 'informado', data: '2027-03-31' } };
  assert.deepEqual(C.mudancasRelevantes(a, { ...a, pagamento: { tipo: 'ate', data: '2027-03-31' } }), []);
  assert.deepEqual(C.mudancasRelevantes({ ...a, pagamento: { tipo: 'ate', data: '2027-03-31' } }, a), []);
  // mas confirmar a data (mesmo dia) e mudar o dia continuam sendo novidade
  assert.equal(C.mudancasRelevantes(a, { ...a, pagamento: { tipo: 'confirmado', data: '2027-03-31' } }).length, 1);
  assert.equal(C.mudancasRelevantes(a, { ...a, pagamento: { tipo: 'informado', data: '2027-03-15' } }).length, 1);
});

test('[AL-04] alteracao em evento ja pago ha muito tempo (historico morto) nao gera aviso', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  m.alterarB3 = ls => ls.map(d => d.approvedOn === '06/08/2026' ? { ...d, paymentDate: '29/09/2026' } : d);
  const r = await rodar(dir, m, '2026-11-27T10:30:00');
  assert.equal(r.env.length, 0);
});

test('[FD-06] PDF do aviso fora do ar na 1a leitura: nao inventa data confirmada e RELÊ o PDF depois (silencioso)', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  m.fora.pdf = true;
  const r1 = await rodar(dir, m, '2026-12-01T09:00:00');
  assert.equal(r1.env.length, 1);
  assert.doesNotMatch(r1.env[0].corpo, /confirmado para|faltam \d+ dias/, 'data da B3 sem conferencia no aviso nao pode virar data confirmada');
  assert.match(r1.env[0].corpo, /31\/03\/2027/);
  m.fora.pdf = false;
  const r2 = await rodar(dir, m, '2026-12-01T09:30:00');
  assert.equal(r2.env.length, 0, 'releitura do aviso original nao e novidade');
  assert.deepEqual(evento(dir, ehFLRYnov)[0].pagamento, { tipo: 'ate', data: '2027-03-31' },
    'o PDF voltou e nao foi relido: o evento fica para sempre como "data registrada na B3" e sem a aliquota do aviso');
});

// ═════════════ 8. ativo novo ═════════════
test('[CA-02] ativo novo comprado (sem cobertura), so proventos antigos: historico silencioso + 1 resumo', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  carteira(dir, ['FLRY3', 'WEGE3']);
  const r = await rodar(dir, m, '2026-11-27T10:30:00');
  assert.equal(avisos(r.env).length, 0, avisos(r.env).map(e => e.titulo).join(' | '));
  assert.equal(resumos(r.env).length, 1);
  assert.match(r.env[0].corpo, /WEGE3/);
  assert.doesNotMatch(r.env[0].corpo, /FLRY3/, 'o resumo so cita o ativo recem-coberto');
  assert.ok(evento(dir, e => e.ticker === 'WEGE3').length >= 3);
  assert.ok(evento(dir, e => e.ticker === 'WEGE3').every(e => e.classe === 'historico'));
  const r2 = await rodar(dir, m, '2026-11-27T11:00:00');
  assert.equal(r2.env.length, 0);
});

test('[CA-03] ativo novo com anuncio de ontem e data-ex futura: avisa esse provento (1) + resumo', async t => {
  const m = mundo(), dir = pasta(t, ['WEGE3']);
  await rodar(dir, m, '2026-11-27T10:00:00');
  carteira(dir, ['WEGE3', 'FLRY3']);
  const r = await rodar(dir, m, '2026-12-01T09:00:00');
  assert.deepEqual(avisos(r.env).map(e => e.titulo), ['FLRY3 - JCP anunciado']);
  assert.equal(resumos(r.env).length, 1);
});

test('[CA-04] ativo novo comprado depois da data-ex (anuncio ha 7 dias): silencioso, mesmo sendo "atrasado" pela regra geral', async t => {
  const m = mundo(), dir = pasta(t, ['WEGE3']);
  await rodar(dir, m, '2026-11-27T10:00:00');
  carteira(dir, ['WEGE3', 'FLRY3']);
  const r = await rodar(dir, m, '2026-12-07T10:00:00');
  assert.equal(avisos(r.env).length, 0, 'quem comprou depois da data-ex nao tem direito a esse provento: ' + avisos(r.env).map(e => e.titulo).join(' | '));
  assert.equal(resumos(r.env).length, 1);
});

test('[CA-05] so entram acoes e FIIs com quantidade > 0 e ticker valido; o resto nem consulta fonte', async t => {
  const m = mundo(), dir = pasta(t, []);
  carteira(dir, [], [{ ticker: 'WEGE3', classe: 'acoes', qtd: 0, pm: 0 }, { ticker: 'VOO', classe: 'etfs', qtd: 3, pm: 500 }, { ticker: 'TESOURO IPCA 2035', classe: 'tesouro', qtd: 1, pm: 1 }, { ticker: 'BTC', classe: 'cripto', qtd: 1, pm: 1 }]);
  const r = await rodar(dir, m, '2026-12-01T09:00:00');
  assert.equal(m.chamadas.length, 0);
  assert.equal(r.env.length, 0);
  assert.equal(r.arq.saude.ativosMonitorados, 0);
});

test('[CA-06] ticker sem cadastro (ISIN/emissor): falha registrada, status nao e "atualizado", demais ativos seguem', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  carteira(dir, ['FLRY3'], [{ ticker: 'XPTO3', classe: 'acoes', qtd: 10, pm: 1 }]);
  const r = await rodar(dir, m, '2026-12-01T09:00:00');
  assert.deepEqual(avisos(r.env).map(e => e.titulo), ['FLRY3 - JCP anunciado']);
  assert.ok(r.arq.saude.falhas.some(f => /XPTO3.*cadastro/.test(f)));
  assert.equal(r.arq.saude.status, 'parcial');
});

// ═════════════ 9. fonte oficial fora -> Yahoo reserva ═════════════
test('[FC-01] B3 403 na data-ex: Yahoo reserva avisa com "data oficial nao confirmada"; depois o oficial chega com a mesma data-ex e NAO reavisa', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  m.fora.b3 = 403;
  const r1 = await rodar(dir, m, '2026-12-04T10:30:00');              // 04/12 = data-ex da Fleury; Yahoo so lista a partir dela
  assert.equal(r1.env.length, 1, 'esperado 1 aviso de reserva, veio ' + r1.env.length);
  assert.match(r1.env[0].corpo, /Data oficial do anuncio nao confirmada/);
  assert.match(r1.env[0].corpo, /Yahoo/);
  assert.doesNotMatch(r1.env[0].corpo, /Anunciado (hoje|ontem|em)|NOVO ANUNCIO/, 'data-ex do Yahoo nao pode virar data de anuncio');
  assert.match(r1.env[0].corpo, /0,320507/);
  semTotal(r1.env[0].corpo, ['320,5']);
  assert.equal(r1.arq.saude.fontes.b3.ok, false);
  assert.notEqual(r1.arq.saude.status, 'atualizado');
  assert.ok(r1.arq.saude.falhas.some(f => /FLRY3: HTTP 403/.test(f)));
  const r1b = await rodar(dir, m, '2026-12-04T11:00:00');
  assert.equal(r1b.env.length, 0, 'reserva tambem e idempotente');
  m.fora.b3 = 0;
  const r2 = await rodar(dir, m, '2026-12-07T10:00:00');
  assert.equal(r2.env.length, 0, 'o evento oficial com a mesma data-ex (04/12) nao pode reavisar: ' + r2.env.map(e => e.titulo).join(' | '));
  const of = evento(dir, ehFLRYnov)[0];
  assert.equal(of.dataEx, '2026-12-04');
  assert.ok(of.jaAvisadoPor, 'evento oficial marcado como ja avisado pela reserva');
  assert.equal(evento(dir, e => e.reserva && e.ticker === 'FLRY3')[0].situacao, 'substituido');
});

test('[FC-02] B3 403 com data-ex ja passada: Yahoo NAO avisa (informacao antiga nao e novidade)', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  m.fora.b3 = 403;
  const r = await rodar(dir, m, '2026-12-08T10:00:00');
  assert.equal(r.env.length, 0, r.env.map(e => e.titulo + '\n' + e.corpo).join('\n'));
});

test('[FC-03] provento JA avisado pela fonte oficial; B3 cai na data-ex -> o Yahoo reserva NAO pode avisar de novo', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  const r1 = await rodar(dir, m, '2026-12-01T09:00:00');
  assert.equal(r1.env.length, 1);
  m.fora.b3 = 403;
  const r2 = await rodar(dir, m, '2026-12-04T10:30:00');
  assert.equal(r2.env.length, 0, 'aviso duplicado do mesmo provento (ticker + data-ex 04/12 ja avisado em 01/12):\n' + r2.env.map(e => e.titulo + '\n' + e.corpo).join('\n'));
});

test('[FC-04] Fundos.NET fora: FII segue pela B3, status "parcial" com a fonte indisponivel nomeada', async t => {
  const m = mundo(), dir = pasta(t, ['HGLG11', 'FLRY3']);
  m.fora.fundosnet = 503;
  const r = await rodar(dir, m, '2026-12-09T12:00:00');
  assert.equal(r.arq.saude.status, 'parcial');
  assert.match(r.arq.saude.rotulo, /fundosnet/);
  assert.equal(r.arq.saude.fontes.fundosnet.ok, false);
  assert.equal(r.arq.saude.fontes.b3.ok, true);
  assert.ok(evento(dir, e => e.ticker === 'HGLG11').length >= 5, 'eventos do FII vindos da B3');
  assert.equal(avisos(r.env).length, 0);
});

test('[FC-05] todas as fontes fora (com estado): status "falha", 0 avisos, eventos preservados, ultimaExecucaoOk mantida', async t => {
  const m = mundo(), dir = pasta(t, ['FLRY3', 'HGLG11']);
  const r0 = await rodar(dir, m, '2026-12-09T12:00:00'), n = r0.arq.eventos.length;
  m.fora = { b3: 403, rad: 500, fundosnet: 500, yahoo: 500 };
  const r = await rodar(dir, m, '2026-12-09T12:30:00');
  assert.equal(r.env.length, 0);
  assert.equal(r.arq.saude.status, 'falha');
  assert.equal(r.arq.eventos.length, n);
  assert.equal(r.arq.saude.ultimaExecucaoOk, r0.arq.saude.ultimaExecucao, 'ultima execucao BOA continua sendo a anterior');
  assert.equal(r.arq.saude.ultimaExecucao, BR('2026-12-09T12:30:00').toISOString());
  assert.ok(evento(dir, e => e.situacao === 'nao_localizado').length === 0, 'fonte fora do ar nao e cancelamento');
});

// ═════════════ 10. transicao do robo antigo ═════════════
test('[TR-01] sem o estado antigo: anuncio de 7 dias atras entra como "identificado com atraso" (1 aviso)', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  const r = await rodar(dir, m, '2026-12-07T10:00:00');
  assert.equal(r.env.length, 1);
  assert.match(r.env[0].corpo, /^IDENTIFICADO COM ATRASO\nAnunciado em 30\/11\/2026, as 18h21/);
  assert.match(r.env[0].corpo, /O robo so encontrou este anuncio agora\./);
});

test('[TR-02] transicao: evento oficial cujo ticker|data-ex ja esta no proventos_estado.json antigo -> nao avisa', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  gravar(dir, 'proventos_estado.json', { vistos: { 'FLRY3|2026-12-04|0.320507': '2026-12-07', 'CMIG4|2026-09-23|0.069913': '2026-12-07' } });
  const r = await rodar(dir, m, '2026-12-07T10:00:00');
  assert.equal(r.env.length, 0, r.env.map(e => e.titulo).join(' | '));
  const [e] = evento(dir, ehFLRYnov);
  assert.match(String(e.jaAvisadoPor), /anterior/);
  assert.deepEqual(e.avisos, []);
});

// ═════════════ FII (Fundos.NET + B3) ═════════════
test('[FII-01] HGLG11: informe do Fundos.NET de 30/11 17h19 visto as 18h00 -> 1 aviso; B3 no dia seguinte nao duplica', async t => {
  const m = mundo(), dir = pasta(t, ['HGLG11'], { HGLG11: { p: 156, prev: 155, t: '2026-11-30T20:07:00.000Z', moeda: 'BRL' } });
  await rodar(dir, m, '2026-11-27T10:00:00');
  const r = await rodar(dir, m, '2026-11-30T18:00:00');
  assert.equal(r.env.length, 1, 'esperado 1 aviso, veio: ' + r.env.map(e => e.titulo).join(' | '));
  const { titulo, corpo } = r.env[0];
  assert.equal(titulo, 'HGLG11 - Rendimento anunciado');
  assert.match(corpo, /Anunciado hoje, as 17h19\./);
  assert.doesNotMatch(corpo, /apos o fechamento/, '17h19 ainda e pregao');
  assert.ok(corpo.includes(`Valor: R$ ${R.nfValor(1.17)} por cota (rendimento de FII isento`), corpo);
  assert.match(corpo, /Dividend Yield deste provento: 0,75%/);
  assert.match(corpo, /Yield on Cost: 0,79%/);
  assert.match(corpo, /Pagamento confirmado para 14\/12\/2026 \(faltam 14 dias\)/);
  assert.match(corpo, /Fonte: Fundos\.NET/);
  semTotal(corpo, ['1.170']);
  const r2 = await rodar(dir, m, '2026-12-01T09:00:00');             // a linha da B3 aparece: mesma identidade
  assert.equal(r2.env.length, 0);
  assert.equal(evento(dir, e => e.ticker === 'HGLG11' && e.dataCom === '2026-11-30').length, 1, 'Fundos.NET e B3 sao o mesmo evento');
});

// ═════════════ 11. saude ═════════════
test('[SA-01] saude: fontes, contadores do dia e tempo medio de deteccao (anuncio 30/11 18:21:07 -> detectado 01/12 09:00 = 879 min)', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  const { arq } = await rodar(dir, m, '2026-12-01T09:00:00'), s = arq.saude;
  assert.equal(s.status, 'atualizado', JSON.stringify(s.falhas));
  assert.equal(s.rotulo, 'Atualizado nas fontes monitoradas');
  assert.equal(s.ultimaExecucao, '2026-12-01T12:00:00.000Z');
  assert.equal(s.ultimaExecucaoOk, '2026-12-01T12:00:00.000Z');
  assert.equal(s.tempoMedioDeteccaoMin, 879);
  assert.equal(s.ativosMonitorados, 1);
  assert.deepEqual(Object.keys(s.fontes).sort(), ['b3', 'cvm_rad', 'fundosnet', 'yahoo']);
  assert.equal(s.fontes.b3.ok, true); assert.equal(s.fontes.b3.chamadas, 1);
  assert.equal(s.fontes.cvm_rad.ok, true); assert.ok(s.fontes.cvm_rad.chamadas >= 2);
  assert.equal(s.fontes.yahoo.chamadas, 0, 'Yahoo so e consultado quando a fonte oficial falha');
  assert.ok(s.fontes.b3.ultimaConsultaOk);
  assert.equal(s.avisosIncertos, 0);
  assert.equal(s.proximaExecucaoPrevista, '2026-12-01T12:30:00.000Z');
  assert.equal(s.dias['2026-12-01'].novos, 1); assert.equal(s.dias['2026-12-01'].execucoes, 1);
});

test('[SA-03] saude.dias: avisos enviados e falhas de envio do dia sao contados', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  const a = await rodar(dir, m, '2026-12-01T09:00:00');
  assert.equal(a.arq.saude.dias['2026-12-01'].avisosEnviados, 1, 'avisosEnviados do dia (1 aviso foi enviado)');
  assert.equal(ler(dir).saude.hoje.avisosEnviados, 1, 'tambem no arquivo gravado');
  const m2 = mundo(), dir2 = await baseFLRY(t, m2);
  m2.ntfy.modo = '500';
  const b = await rodar(dir2, m2, '2026-12-01T09:00:00', { enviar: null });
  assert.equal(b.arq.saude.dias['2026-12-01'].falhas, 1, 'falhas de envio do dia (1 HTTP 500)');
});

test('[SA-02] proximaExecucaoPrevista bate com o cron real de .github/workflows/proventos.yml', () => {
  const yml = fs.readFileSync(path.join(RAIZ, '.github', 'workflows', 'proventos.yml'), 'utf8');
  const crons = [...yml.matchAll(/cron:\s*"([^"]+)"/g)].map(x => x[1].trim().split(/\s+/));
  assert.ok(crons.length >= 1, 'cron nao encontrado no workflow');
  const lista = s => s === '*' ? null : new Set(s.split(',').flatMap(p => { const [a, b] = p.split('-').map(Number); return b == null ? [a] : Array.from({ length: b - a + 1 }, (_, i) => a + i); }));
  const ok = (set, v) => !set || set.has(v);
  const peloCron = agora => { // avaliador independente: proximo minuto UTC que casa com algum cron
    for (let k = 1; k <= 8 * 1440; k++) { const x = new Date(agora.getTime() + k * 6e4); if (crons.some(([mi, h, , , dw]) => ok(lista(mi), x.getUTCMinutes()) && ok(lista(h), x.getUTCHours()) && ok(lista(dw), x.getUTCDay()))) return x.toISOString(); }
    return null;
  };
  const casos = ['2026-12-01T09:00:00', '2026-12-01T07:10:00', '2026-12-04T20:45:00', '2026-12-04T23:40:00', '2026-12-05T01:00:00', '2026-12-05T10:00:00', '2026-12-06T19:00:00', '2026-12-07T05:00:00'];
  const erros = [];
  for (const c of casos) { const a = BR(c), esp = peloCron(a), obt = C.proximaExecucao(a); if (esp !== obt) erros.push(`${c} (Brasilia): cron real dispara ${esp}, robo previu ${obt}`); }
  assert.deepEqual(erros, []);
});

// ═════════════ chaves de simulacao ═════════════
test('[SIM-01] no GitHub Actions com PROVENTOS_ENVIAR=0 (botao "simulacao" do workflow) o robo NAO pode enviar', async t => {
  // proventos.yml: workflow_dispatch com simulacao=1 define PROVENTOS_ENVIAR=0 e PULA o passo que salva o estado.
  // Se o robo enviar mesmo assim, o aviso sai de verdade, o estado nao e commitado e a rodada seguinte reenvia tudo.
  const m = mundo(), dir = await baseFLRY(t, m);
  process.env.GITHUB_ACTIONS = 'true'; process.env.PROVENTOS_ENVIAR = '0';
  t.after(() => { delete process.env.GITHUB_ACTIONS; delete process.env.PROVENTOS_ENVIAR; });
  const r = await rodar(dir, m, '2026-12-01T09:00:00', { simulacao: undefined });
  assert.equal(r.env.length, 0, 'enviou aviso real numa execucao pedida como simulacao: ' + r.env.map(e => e.titulo).join(' | '));
});

test('[SIM-02] fora do GitHub Actions e sem PROVENTOS_ENVIAR=1 o padrao e simular (nao envia, nao grava)', async t => {
  const m = mundo(), dir = await baseFLRY(t, m), antes = fs.readFileSync(path.join(dir, ARQ), 'utf8');
  const r = await rodar(dir, m, '2026-12-01T09:00:00', { simulacao: undefined });
  assert.equal(r.env.length, 0);
  assert.equal(fs.readFileSync(path.join(dir, ARQ), 'utf8'), antes);
});

test('[SIM-03] estado gravado em simulacao (gravarEmSimulacao) nao pode calar o aviso real depois', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  const s = await rodar(dir, m, '2026-12-01T09:00:00', { simulacao: true, gravarEmSimulacao: true });
  assert.equal(s.env.length, 0);
  const r = await rodar(dir, m, '2026-12-01T09:30:00');
  assert.deepEqual(r.env.map(e => e.titulo), ['FLRY3 - JCP anunciado'], 'o aviso so foi SIMULADO; o robo real tem de enviar');
});
