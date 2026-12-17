'use strict';
// RIGEL (rodada 3) - testes da reserva em fila unica, livro de envios, script de salvar e alias apos lacuna. Mesma rede falsa do coletor.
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
const { spawnSync } = require('node:child_process');
const lerRaw = (dir, f) => fs.readFileSync(path.join(dir, f), 'utf8');
const comWEGE = (dir) => carteira(dir, ['FLRY3', 'WEGE3']);

// ═════════════ (1) fila inteira reservada e persistida UMA vez antes de qualquer POST ═════════════
test('[R3-1] 2 itens na fila (aviso + resumo): 1 reserva antes do 1o POST, todos "enviando" nesse instante; 1 desfecho depois do ultimo POST', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  comWEGE(dir);
  const eventos = [], vistoNaReserva = [];
  const r = await rodar(dir, m, '2026-12-01T09:00:00', {
    persistir: async fase => { eventos.push('persistir:' + fase); if (fase === 'reserva') vistoNaReserva.push(ler(dir), ler(dir, 'proventos_envios.json')); },
    enviar: async (titulo, corpo, extra) => { eventos.push('POST:' + titulo); m.enviados.push({ titulo, corpo, extra }); return 'enviado'; }
  });
  assert.deepEqual(eventos, ['persistir:reserva', 'POST:FLRY3 - JCP anunciado', 'POST:Holding PP - proventos sincronizados', 'persistir:desfecho']);
  const [est, razao] = vistoNaReserva;
  assert.deepEqual(est.eventos.find(ehFLRYnov).avisos.map(a => a.status), ['enviando']);
  assert.equal(est.sincronizacoes.at(-1).envio, 'enviando', 'o resumo tambem esta reservado');
  assert.ok(Object.values(razao.envios).every(x => x.status === 'enviando'));
  assert.equal(r.env.length, 2);
  assert.deepEqual(evento(dir, ehFLRYnov)[0].avisos.map(a => a.status), ['enviado']);
  assert.equal(ler(dir).sincronizacoes.at(-1).envio, 'enviado');
});

test('[R3-2] reserva falha: NADA e enviado, a rodada termina com ERRO, os itens voltam como "pendente" e a rodada seguinte envia', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  comWEGE(dir); const n0 = m.enviados.length;
  await assert.rejects(() => rodar(dir, m, '2026-12-01T09:00:00', { persistir: async () => { throw new Error('push rejeitado'); } }), /RESERVA DURAVEL FALHOU.*push rejeitado/);
  assert.equal(m.enviados.length, n0, 'nao pode enviar nada sem reserva duravel');
  assert.deepEqual(evento(dir, ehFLRYnov)[0].avisos.map(a => a.status), ['pendente']);
  assert.deepEqual(ler(dir, 'proventos_envios.json').envios, {}, 'reserva desfeita no livro');
  assert.ok(!ler(dir).sincronizacoes.some(x => x.envio === 'enviando') && ler(dir).sincronizacoes.at(-1).envio === 'pendente', 'resumo volta como pendente');
  const r2 = await rodar(dir, m, '2026-12-01T09:30:00', { persistir: async () => {} });
  assert.deepEqual(avisos(r2.env).map(e => e.titulo), ['FLRY3 - JCP anunciado']);
  assert.equal(resumos(r2.env).length, 1);
  assert.deepEqual(evento(dir, ehFLRYnov)[0].avisos.map(a => a.status), ['pendente', 'enviado']);
  const r3 = await rodar(dir, m, '2026-12-01T10:00:00', { persistir: async () => {} });
  assert.equal(r3.env.length, 0);
});

test('[R3-3] persistencia final (desfecho) falha: nao reenvia nunca; o remoto fica "enviando" e a rodada seguinte conta como INCERTO', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  const remoto = {};
  const r1 = await rodar(dir, m, '2026-12-01T09:00:00', { persistir: async fase => {
    if (fase === 'reserva') { for (const f of [ARQ, 'proventos_envios.json']) remoto[f] = lerRaw(dir, f); return; }
    throw new Error('push do desfecho falhou');
  } });
  assert.equal(r1.env.length, 1);
  assert.ok(r1.arq.saude.falhas.some(f => /desfecho.*incertos/.test(f)));
  for (const f of Object.keys(remoto)) fs.writeFileSync(path.join(dir, f), remoto[f], 'utf8'); // o proximo runner parte do que o remoto tem
  const r2 = await rodar(dir, m, '2026-12-01T09:30:00', { persistir: async () => {} });
  assert.equal(r2.env.length, 0, 'enviando = incerto: nunca reenvia');
  assert.equal(r2.arq.saude.avisosIncertos, 1);
});

// ═════════════ (5) livro de envios ═════════════
test('[R3-5a] rodada real sem nenhum aviso grava proventos_envios.json vazio (checkout limpo nao quebra o git add)', async t => {
  const m = mundo(), dir = pasta(t, ['FLRY3']);
  assert.ok(!fs.existsSync(path.join(dir, 'proventos_envios.json')));
  await rodar(dir, m, '2026-11-27T10:00:00');
  assert.deepEqual(ler(dir, 'proventos_envios.json'), { versao: 1, envios: {} });
});
test('[R3-5b] livro ausente comeca vazio; livro ILEGIVEL aborta sem enviar e sem sobrescrever', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  fs.rmSync(path.join(dir, 'proventos_envios.json'));
  const r = await rodar(dir, m, '2026-12-01T09:00:00');
  assert.equal(r.env.length, 1);
  const m2 = mundo(), dir2 = await baseFLRY(t, m2), n2 = m2.enviados.length;
  fs.writeFileSync(path.join(dir2, 'proventos_envios.json'), '{corrompido', 'utf8');
  await assert.rejects(() => rodar(dir2, m2, '2026-12-01T09:00:00'), /LIVRO DE ENVIOS ILEGIVEL/);
  assert.equal(m2.enviados.length, n2);
  assert.equal(lerRaw(dir2, 'proventos_envios.json'), '{corrompido');
});

// ═════════════ (4) proventos_salvar.sh (git de verdade, repositorios temporarios) ═════════════
const temBash = (() => { const r = spawnSync('bash', ['-c', 'git --version'], { encoding: 'utf8' }); return r.status === 0; })();
function repoComRemoto(t) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), 'prov-git-')); t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
  const sh = (cwd, cmd) => { const r = spawnSync('bash', ['-c', cmd], { cwd, encoding: 'utf8' }); if (r.status !== 0) throw new Error(cmd + '\n' + r.stdout + r.stderr); return r.stdout.trim(); };
  sh(raiz, 'git init -q --bare remoto.git && git init -q -b main trab && cd trab && git config user.email t@t && git config user.name t && echo x > a.txt && git add a.txt && git commit -q -m i && git remote add origin ../remoto.git && git push -q origin main');
  const trab = path.join(raiz, 'trab'), script = path.join(RAIZ, 'proventos_salvar.sh').replace(/\\/g, '/');
  return { raiz, trab, sh, salvar: (fase = 'reserva') => spawnSync('bash', [script], { cwd: trab, encoding: 'utf8', env: { ...process.env, PROVENTOS_FASE: fase } }) };
}
test('[R3-4a] salvar.sh: publica, confere o remoto e funciona com so um dos arquivos presente', { skip: !temBash && 'sem bash' }, t => {
  const g = repoComRemoto(t);
  fs.writeFileSync(path.join(g.trab, 'proventos_eventos.json'), '{"a":1}\n');
  const r = g.salvar();
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(g.sh(g.raiz, 'git --git-dir=remoto.git show main:proventos_eventos.json'), /"a":1/);
  const r2 = g.salvar('desfecho'); // sem mudanca e sem commits a frente: ok
  assert.equal(r2.status, 0, r2.stdout + r2.stderr);
});
test('[R3-4b] salvar.sh: commit local a frente do remoto (push anterior falhou) e arvore limpa ainda e publicado', { skip: !temBash && 'sem bash' }, t => {
  const g = repoComRemoto(t);
  fs.writeFileSync(path.join(g.trab, 'proventos_eventos.json'), '{"b":2}\n');
  g.sh(g.trab, 'git add proventos_eventos.json && git commit -q -m local');
  const r = g.salvar('final');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(g.sh(g.raiz, 'git --git-dir=remoto.git show main:proventos_eventos.json'), /"b":2/);
});
test('[R3-4c] salvar.sh: falha de verdade (checkout sem branch) = codigo de saida diferente de zero', { skip: !temBash && 'sem bash' }, t => {
  const g = repoComRemoto(t);
  g.sh(g.trab, 'git checkout -q --detach');
  fs.writeFileSync(path.join(g.trab, 'proventos_eventos.json'), '{"c":3}\n');
  const r = g.salvar();
  assert.notEqual(r.status, 0);
  const r2 = spawnSync('bash', ['-c', 'cd /nao/existe/mesmo 2>/dev/null; bash ' + path.join(RAIZ, 'proventos_salvar.sh').replace(/\\/g, '/')], { cwd: os.tmpdir(), encoding: 'utf8' });
  assert.notEqual(r2.status, 0, 'fora de um repositorio git tem de falhar');
  assert.match(fs.readFileSync(path.join(RAIZ, 'proventos_salvar.sh'), 'utf8'), /set -euo pipefail/);
});

// ═════════════ (6) alias depois de uma rodada de lacuna ═════════════
test('[R3-6] ato some da B3 por uma rodada (nao_localizado) e volta com a data-com corrigida: concilia o alias, sem novo "anunciado"', async t => {
  const m = mundo(), dir = await baseFLRY(t, m);
  assert.equal((await rodar(dir, m, '2026-12-01T09:00:00')).env.length, 1);
  m.alterarB3 = ls => ls.filter(d => d.approvedOn !== '30/11/2026');
  await rodar(dir, m, '2026-12-01T09:30:00');
  assert.equal(evento(dir, ehFLRYnov)[0].situacao, 'nao_localizado');
  m.alterarB3 = ls => ls.map(d => d.approvedOn === '30/11/2026' ? { ...d, lastDatePrior: '02/12/2026' } : d);
  const r = await rodar(dir, m, '2026-12-01T10:00:00');
  assert.equal(r.env.filter(e => /anunciado/.test(e.titulo)).length, 0, r.env.map(e => e.titulo).join(' | '));
  const vivos = evento(dir, e => e.ticker === 'FLRY3' && e.aprovadoEm === '2026-11-30');
  assert.equal(vivos.length, 1, vivos.map(e => e.chave + '(' + e.situacao + ')').join(', '));
  assert.equal(vivos[0].situacao, 'aprovado');
  assert.ok(vivos[0].avisos.every(a => a.rev.startsWith(vivos[0].chave + '#')), 'registros de entrega seguem a chave nova: ' + JSON.stringify(vivos[0].avisos));
  assert.ok(Object.keys(ler(dir, 'proventos_envios.json').envios).every(k => k.startsWith(vivos[0].chave + '#') || !k.includes('FLRY')));
});
