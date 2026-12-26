'use strict';
// SENTINELA (08 QA) - REGRESSOES dos achados da revisao 2 do Lince (saida/proventos_auditoria/lince_revisao_2.md). Mesma rede falsa do coletor.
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
  PSSA3: { ticker: 'PSSA3', classe: 'acoes', qtd: 1000, pm: 30 }, WEGE3: { ticker: 'WEGE3', classe: 'acoes', qtd: 1000, pm: 40 }, HGLG11: { ticker: 'HGLG11', classe: 'fiis', qtd: 1000, pm: 147.17 }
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

// utilitarios proprios
const httpFalho = () => { const e = new Error('ntfy HTTP 500'); e.http = true; return e; }; // mesmo formato do enviador padrao
const cotCMIG = { CMIG4: { p: 11, prev: 11, t: '2026-09-17T20:07:00.000Z', moeda: 'BRL' } };
const paraFLRY = ls => ls.map(d => d.approvedOn === '30/11/2026' ? { ...d, paymentDate: '15/03/2027' } : d);

// ═════════════ ALTA 1: hora do robo apresentada como divulgacao da empresa (app.js / formatador compartilhado) ═════════════
test('[LI-A1] evento guardado + formatador compartilhado: correcao vista so na B3 nao pode imprimir "Atualizacao divulgada em <hora do robo>"', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  await rodar(dir, m, '2026-12-01T09:00:00');
  m.alterarB3 = paraFLRY;
  await rodar(dir, m, '2026-12-07T10:07:00');                       // hora do robo = 10h07 BRT
  const ev = evento(dir, ehFLRYnov)[0], mud = ev.historico.at(-1).mudancas;
  assert.ok(mud.length, 'a correcao deveria constar do historico');
  // o app repassa o evento COMPLETO do arquivo publicado ao formatador: simula isso
  const txt = R.montarAviso(ev, { precoMedio: 16, classe: 'acoes' }, null, BR('2026-12-07T10:30:00'), { classe: ev.classe }, mud).corpo;
  assert.doesNotMatch(txt, /divulgada em 07\/12\/2026, as 10h07/, 'hora do robo apresentada como hora da empresa:\n' + txt);
  // registro antigo, gravado antes da marca atualizadoDaFonte existir
  const legado = { ...ev }; delete legado.atualizadoDaFonte; legado.atualizadoEm = '2026-12-07T13:07:00.000Z';
  const txt2 = R.montarAviso(legado, { precoMedio: 16, classe: 'acoes' }, null, BR('2026-12-07T10:30:00'), { classe: ev.classe }, mud).corpo;
  assert.doesNotMatch(txt2, /divulgada em 07\/12\/2026, as 10h07/, 'registro sem a marca atualizadoDaFonte tambem nao pode atribuir a hora a empresa:\n' + txt2);
  // e quando a fonte informa a hora, ela continua aparecendo
  const oficial = { ...ev, atualizadoDaFonte: true, atualizadoEm: '2026-12-05T20:00:00.000Z' };
  assert.match(R.montarAviso(oficial, { precoMedio: 16, classe: 'acoes' }, null, BR('2026-12-07T10:30:00'), { classe: ev.classe }, mud).corpo, /divulgada em 05\/12\/2026, as 17h00/);
});

// ═════════════ ALTA 2: aviso enviado sobrevive a perda do estado (push falhou / runner antigo) ═════════════
test('[LI-A2] estado perdido depois do POST (push do estado falhou; proximo runner le o estado antigo): o aviso ja enviado nao pode sair de novo', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  const antes = fs.readFileSync(path.join(dir, ARQ), 'utf8');       // o que o git ainda tem
  const r1 = await rodar(dir, m, '2026-12-01T09:00:00');
  assert.equal(r1.env.length, 1);
  fs.writeFileSync(path.join(dir, ARQ), antes, 'utf8');             // push falhou: o proximo runner parte do estado anterior
  const r2 = await rodar(dir, m, '2026-12-01T09:30:00');
  assert.equal(r2.env.length, 0, 'reenvio do mesmo aviso: nao ha reserva duravel fora do arquivo de estado:\n' + r2.env.map(e => e.titulo).join(' | '));
});
test('[LI-A2b] o workflow atualiza a base ANTES da coleta e roda o coletor nos testes obrigatorios', () => {
  const y = fs.readFileSync(path.join(RAIZ, '.github', 'workflows', 'proventos.yml'), 'utf8');
  assert.match(y, /proventos_coletor|node --test "?testes\/(\*\.test\.js"?)?(\s|$|")/, 'proventos.yml nao roda o teste do coletor antes do robo (CI parcial)');
  const iColeta = y.search(/node proventos\.js/), iPull = y.search(/git (pull|fetch|reset)/);
  assert.ok(iPull >= 0 && iPull < iColeta, 'o workflow deve atualizar a base (git pull/fetch) antes de rodar o coletor');
});

// ═════════════ ALTA 3: reserva Yahoo x fonte oficial ═════════════
test('[LI-A3a] aviso de reserva (Yahoo) FALHOU no ntfy; a fonte oficial chega depois: alguem tem de avisar (nao pode ficar mudo)', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  m.fora.b3 = 403;
  await rodar(dir, m, '2026-12-04T10:30:00', { enviar: async () => { throw httpFalho(); } });
  assert.equal(evento(dir, e => e.reserva && e.ticker === 'FLRY3')[0].avisos.at(-1).status, 'falhou');
  m.fora.b3 = 0;
  const todos = [];
  for (const h of ['2026-12-04T11:00:00', '2026-12-07T10:00:00', '2026-12-07T10:30:00']) todos.push(...(await rodar(dir, m, h)).env);
  assert.ok(avisos(todos).length >= 1, 'nenhum aviso saiu: a reserva suprimiu o oficial e o reenvio da reserva foi excluido por "substituido"');
  assert.ok(avisos(todos).length <= 1, 'e so um');
});
test('[LI-A3b] reserva ja substituida pelo oficial: mudanca de valor do Yahoo nao pode gerar aviso de atualizacao', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  assert.equal((await rodar(dir, m, '2026-12-01T09:00:00')).env.length, 1);
  m.fora.b3 = 403;
  assert.equal((await rodar(dir, m, '2026-12-04T10:30:00')).env.length, 0);
  assert.equal(evento(dir, e => e.reserva && e.ticker === 'FLRY3')[0].situacao, 'substituido');
  m.yahoo.FLRY3 = m.yahoo.FLRY3.map(d => ({ ...d, v: d.v * 2 }));
  const r = await rodar(dir, m, '2026-12-05T10:00:00');
  assert.equal(r.env.length, 0, 'reserva substituida gerou aviso:\n' + r.env.map(e => e.titulo + '\n' + e.corpo).join('\n'));
  assert.equal(evento(dir, e => e.reserva && e.ticker === 'FLRY3')[0].situacao, 'substituido', 'a marca substituido nao pode ser perdida');
});

// ═════════════ ALTA 4: parcelas ═════════════
test('[LI-A4a] CMIG4 em 2 parcelas: HTTP 500 e depois ok -> as DUAS parcelas saem e cada uma guarda o registro da propria revisao', async t => {
  const m = mundo(), dir = pasta(t, ['CMIG4'], cotCMIG);
  await rodar(dir, m, '2026-09-17T12:00:00');
  m.ntfy.modo = '500';
  await rodar(dir, m, '2026-09-18T09:00:00', { enviar: null });
  m.ntfy.modo = 'ok';
  const r2 = await rodar(dir, m, '2026-09-18T09:30:00', { enviar: null });
  assert.equal(r2.ntfy.length, 1, 'reenvio esperado: 1 aviso');
  assert.match(r2.ntfy[0].corpo, /1\) R\$/); assert.match(r2.ntfy[0].corpo, /2\) R\$/, 'o reenvio deve listar as duas parcelas:\n' + r2.ntfy[0].corpo);
  const es = evento(dir, e => e.ticker === 'CMIG4' && e.aprovadoEm === '2026-09-17');
  assert.equal(es.length, 2);
  for (const e of es) {
    assert.equal(e.avisos.at(-1).status, 'enviado', `parcela ${e.parcela} nao ficou entregue`);
    assert.ok(e.avisos.every(a => a.rev === `${e.chave}#r${e.rev || 1}`), `parcela ${e.parcela}: registro de entrega carrega a revisao de outra parcela: ` + JSON.stringify(e.avisos.map(a => a.rev)));
  }
  assert.equal((await rodar(dir, m, '2026-09-18T10:00:00', { enviar: null })).ntfy.length, 0);
});
test('[LI-A4c] CMIG4: B3 muda a data de pagamento das DUAS parcelas -> o aviso de atualizacao descreve as duas', async t => {
  const m = mundo(), dir = pasta(t, ['CMIG4'], cotCMIG);
  await rodar(dir, m, '2026-09-17T12:00:00'); await rodar(dir, m, '2026-09-18T09:00:00');
  const novas = ['31/07/2027', '31/01/2028']; let i = 0;
  m.alterarB3 = ls => ls.map(d => d.approvedOn === '17/09/2026' ? { ...d, paymentDate: novas[i++ % 2] } : d);
  const r = await rodar(dir, m, '2026-09-19T10:00:00');
  assert.equal(avisos(r.env).length, 1, 'esperado 1 aviso de atualizacao');
  for (const d of novas) assert.ok(r.env[0].corpo.includes(d), `a atualizacao nao menciona ${d} (so descreve a mudanca da 1a parcela):\n${r.env[0].corpo}`);
  const es = evento(dir, e => e.ticker === 'CMIG4' && e.aprovadoEm === '2026-09-17');
  assert.ok(es.every(e => e.avisos.at(-1).status === 'enviado' && (e.historico || []).length === 1));
});

// ═════════════ ALTA 5: atualizacao RAD perdida apos falha transitoria do PDF ═════════════
test('[LI-A5] PSSA3: aviso de atualizacao do RAD (08/04/2026) com PDF fora do ar na 1a leitura e relido depois: o efeito nao pode se perder', async t => {
  const cot = { PSSA3: { p: 30, prev: 30, t: '2026-04-08T20:07:00.000Z', moeda: 'BRL' } };
  const controle = async () => { // mundo sem falha: define o que a atualizacao deveria produzir
    const m = mundo(), dir = pasta(t, ['PSSA3'], cot); await rodar(dir, m, '2026-04-08T10:00:00'); await rodar(dir, m, '2026-04-09T10:00:00'); await rodar(dir, m, '2026-04-10T10:00:00');
    return ler(dir).eventos.filter(e => e.ticker === 'PSSA3').map(e => `${e.chave}=${JSON.stringify(e.pagamento)}`).sort();
  };
  const esperado = await controle();
  const m = mundo(), dir = pasta(t, ['PSSA3'], cot);
  await rodar(dir, m, '2026-04-08T10:00:00');
  m.fora.pdf = true; await rodar(dir, m, '2026-04-09T10:00:00');
  m.fora.pdf = false; await rodar(dir, m, '2026-04-10T10:00:00'); await rodar(dir, m, '2026-04-10T10:30:00');
  const obtido = ler(dir).eventos.filter(e => e.ticker === 'PSSA3').map(e => `${e.chave}=${JSON.stringify(e.pagamento)}`).sort();
  assert.deepEqual(obtido, esperado, 'a falha transitoria do PDF consumiu o protocolo em radVistos e a atualizacao nunca foi reaplicada');
});

// ═════════════ ALTA 6: chave mutavel ═════════════
test('[LI-A6a] B3 corrige a data-com de provento ja avisado: nao pode haver 2o "anunciado" nem evento antigo ativo duplicado', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  assert.equal((await rodar(dir, m, '2026-12-01T09:00:00')).env.length, 1);
  m.alterarB3 = ls => ls.map(d => d.approvedOn === '30/11/2026' ? { ...d, lastDatePrior: '02/12/2026' } : d);
  const r = await rodar(dir, m, '2026-12-01T10:00:00');
  const novos = r.env.filter(e => /anunciado/.test(e.titulo));
  assert.equal(novos.length, 0, 'a correcao da data-com recriou o anuncio como novo:\n' + r.env.map(e => e.titulo + '\n' + e.corpo).join('\n'));
  const vivos = evento(dir, e => e.ticker === 'FLRY3' && e.aprovadoEm === '2026-11-30' && !['substituido', 'cancelado'].includes(e.situacao));
  assert.equal(vivos.length, 1, 'mais de um evento ativo para o mesmo ato: ' + vivos.map(e => `${e.chave}(${e.situacao})`).join(', '));
});
test('[LI-A6b] FD-03 no coletor: o evento guardado com a data-com antiga nao vira "nao_localizado" quando o ato continua na B3 com outra data-com', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  await rodar(dir, m, '2026-12-01T09:00:00');
  m.alterarB3 = ls => ls.map(d => d.approvedOn === '30/11/2026' ? { ...d, lastDatePrior: '02/12/2026' } : d);
  await rodar(dir, m, '2026-12-01T10:00:00');
  const ruins = evento(dir, e => e.ticker === 'FLRY3' && e.situacao === 'nao_localizado');
  assert.equal(ruins.length, 0, 'ato antigo ficou "nao_localizado" e ainda pode gerar lembrete: ' + ruins.map(e => e.chave).join(', '));
});

// ═════════════ MEDIA: Fundos.NET - retificacao (2 versoes da mesma data-base) ═════════════
test('[LI-M1] Fundos.NET: retificacao (versao 2, mais nova) nao pode ser revertida pela versao antiga que vem depois na lista', async t => {
  const m = mundo(), dir = pasta(t, ['HGLG11'], { HGLG11: { p: 156, prev: 155, t: '2026-11-30T20:07:00.000Z', moeda: 'BRL' } });
  await rodar(dir, m, '2026-11-27T10:00:00');
  const lista = m.fnet['11728688000147'], v1 = lista.find(x => x.doc.id === 1397199);
  lista.unshift({ doc: { ...v1.doc, id: 1397500, versao: 2, dataEntrega: '01/12/2026 10:00' }, xml: v1.xml.replace(/<ValorProvento>[^<]*/g, '<ValorProvento>1.05') });
  const todos = [];
  for (const h of ['2026-11-30T18:00:00', '2026-12-01T12:00:00', '2026-12-01T12:30:00', '2026-12-01T13:00:00']) todos.push(...(await rodar(dir, m, h)).env);
  const es = evento(dir, e => e.ticker === 'HGLG11' && e.dataCom === '2026-11-30' && e.situacao !== 'substituido');
  assert.equal(es.length, 1);
  assert.equal(es[0].valor, 1.05, 'valor vigente deveria ser o da retificacao (1,05), ficou ' + es[0].valor);
  const ult = await rodar(dir, m, '2026-12-01T13:30:00');
  assert.equal(avisos(ult.env).length, 0, 'a coleta oscila entre as duas versoes e gera avisos a cada rodada');
});

// ═════════════ MEDIA: CI ═════════════
test('[LI-M2] o workflow roda TODOS os arquivos de teste antes do robo', () => {
  const y = fs.readFileSync(path.join(RAIZ, '.github', 'workflows', 'proventos.yml'), 'utf8');
  const ln = y.split('\n').filter(l => /node --test/.test(l)).join('\n');
  assert.ok(ln, 'nenhum "node --test" no workflow');
  assert.ok(/node --test "?testes\/(\*\.test\.js"?)?(\s|$)/.test(ln) || ['proventos_regras', 'proventos_coletor', 'proventos_pdf', 'app_proventos'].every(n => ln.includes(n)), 'testes obrigatorios incompletos:\n' + ln);
});

// ═════════════ conferencia 26/12/2026: aviso oficial cadastrado enquanto a B3 atrasa ═════════════
test('[LI-AO] evento cadastrado de aviso oficial (origem aviso_oficial) nao vira "nao_localizado" so porque a B3 ainda nao o lista (sem a marca de origem, a regra normal continua valendo)', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  const est = ler(dir), base = est.eventos.find(e => e.ticker === 'FLRY3' && !e.reserva);
  const manual = { ...base, aprovadoEm: '2026-12-17', dataCom: '2026-12-30', dataEx: '2027-01-04', valor: 0.123456, pagamento: { tipo: 'ate', data: '2027-04-30' }, origem: 'aviso_oficial', parcela: 1, parcelas: 1, avisos: [], historico: [], rev: 1, situacao: 'aprovado' };
  manual.idFonte = `${base.isin}|${base.tipoFonte}|2026-12-17|2026-12-30`; manual.chave = `id:${manual.idFonte}|1`; manual.revisao = manual.chave + '#r1';
  est.eventos.push(manual); gravar(dir, ARQ, est);
  await rodar(dir, m, '2026-12-20T09:00:00');
  assert.equal(ler(dir).eventos.find(e => e.chave === manual.chave).situacao, 'aprovado', 'evento de aviso oficial foi marcado nao_localizado');
  // controle: sem a marca de origem, o mesmo evento VIRA nao_localizado (a regra normal continua valendo)
  const est2 = ler(dir); delete est2.eventos.find(e => e.chave === manual.chave).origem; gravar(dir, ARQ, est2);
  await rodar(dir, m, '2026-12-20T09:30:00');
  assert.equal(ler(dir).eventos.find(e => e.chave === manual.chave).situacao, 'nao_localizado');
});
