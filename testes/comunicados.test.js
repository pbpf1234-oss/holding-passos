'use strict';
// Testes de comunicados.js: rede falsa (sem rede real), pasta temporaria, relogio injetado.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs'), os = require('os'), path = require('path');
const C = require('../comunicados.js');
const RAIZ = path.join(__dirname, '..');

// zip minimo (sem compressao) com um unico arquivo; o leitor do projeto nao confere CRC
function zipDe(nome, conteudo) {
  const n = Buffer.from(nome), d = Buffer.from(conteudo, 'latin1');
  const lh = Buffer.alloc(30); lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(0, 8); lh.writeUInt32LE(d.length, 18); lh.writeUInt32LE(d.length, 22); lh.writeUInt16LE(n.length, 26);
  const ch = Buffer.alloc(46); ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(0, 10); ch.writeUInt32LE(d.length, 20); ch.writeUInt32LE(d.length, 24); ch.writeUInt16LE(n.length, 28); ch.writeUInt32LE(0, 42);
  const loc = Buffer.concat([lh, n, d]), cen = Buffer.concat([ch, n]);
  const e = Buffer.alloc(22); e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(1, 8); e.writeUInt16LE(1, 10); e.writeUInt32LE(cen.length, 12); e.writeUInt32LE(loc.length, 16);
  return Buffer.concat([loc, cen, e]);
}
const CAB = 'CNPJ_Companhia;Nome_Companhia;Codigo_CVM;Data_Referencia;Categoria;Tipo;Especie;Assunto;Data_Entrega;Tipo_Apresentacao;Protocolo_Entrega;Versao;Link_Download';
const lin = (cnpj, ref, cat, assunto, ent, prot, v, link) => `${cnpj};EMPRESA;1;${ref};${cat};Tipo X;Esp;${assunto};${ent};AP;${prot};${v};${link}`;
const KLBN = '89.637.490/0001-45';
const csv = anos => ({
  2025: [CAB, lin(KLBN, '2025-03-01', 'Fato Relevante', 'Fato antigo', '2025-03-02', 'P1', 1, 'https://rad.cvm.gov.br/a1'),
    lin(KLBN, '2025-03-01', 'Fato Relevante', 'Fato antigo', '2025-03-02', 'P1', 1, 'https://rad.cvm.gov.br/a1'),            // duplicata exata
    lin('00.000.000/0001-91', '2025-03-01', 'Fato Relevante', 'Outra empresa', '2025-03-02', 'PX', 1, 'https://rad.cvm.gov.br/x')].join('\r\n'),
  2026: [CAB, lin(KLBN, '2026-12-18', 'Comunicado ao Mercado', 'Ação Ç', '2026-12-18', 'P3', 1, 'https://rad.cvm.gov.br/a3'),
    lin(KLBN, '2026-06-01', 'Fato Relevante', 'Inseguro', '2026-06-02', 'P2', 1, 'http://rad.cvm.gov.br/inseguro'),             // http: descartado
    lin(KLBN, '2026-06-01', 'Fato Relevante', 'Versao 2', '2026-06-05', 'P2b', 2, 'https://rad.cvm.gov.br/a2')].join('\r\n'),
}[anos]);

function raizFalsa() {
  const r = fs.mkdtempSync(path.join(os.tmpdir(), 'com-')); fs.mkdirSync(path.join(r, 'fundamentos'));
  fs.writeFileSync(path.join(r, 'carteira_dados.json'), JSON.stringify({ ativos: [{ ticker: 'KLBN4', classe: 'acoes' }, { ticker: 'HGLG11', classe: 'fiis' }, { ticker: 'BTLG11', classe: 'fiis' }, { ticker: 'SEMCNPJ11', classe: 'fiis' }] }));
  fs.writeFileSync(path.join(r, 'fundamentos', 'KLBN4.json'), JSON.stringify({ cnpj: KLBN, cdCvm: '012653' }));
  fs.writeFileSync(path.join(r, 'proventos_cadastro.json'), JSON.stringify({ ativos: { BTLG11: { cnpj: '11839593000109' }, HGLG11: { cnpj: '11728688000147' } } }));
  return r;
}
const resp = (corpo, ok = true, status = 200) => ({ ok, status, text: async () => (Buffer.isBuffer(corpo) ? corpo.toString() : String(corpo)), arrayBuffer: async () => (Buffer.isBuffer(corpo) ? corpo : Buffer.from(String(corpo))) });
const fn = (id, ent, over = {}) => ({ id, dataEntrega: ent, dataReferencia: '11/2026', categoriaDocumento: 'Informes Periódicos', tipoDocumento: 'Informe Mensal Estruturado ', especieDocumento: '', situacaoDocumento: 'A', versao: 1, assuntos: null, ...over });
function redeFalsa({ fnet, ipeFalha, fnetBloqueio } = {}) {
  const chamadas = [];
  const f = async (url) => {
    chamadas.push(url);
    let m;
    if ((m = /ipe_cia_aberta_(\d{4})\.zip/.exec(url))) { if (ipeFalha) return resp('erro', false, 503); return resp(zipDe(`ipe_cia_aberta_${m[1]}.csv`, csv(m[1]) || CAB)); }
    if (/pesquisarGerenciadorDocumentosDados/.test(url)) {
      if (fnetBloqueio) return resp('<html><title>Just a moment</title></html>');
      const cnpj = /cnpjFundo=(\d+)/.exec(url)[1], s = Number(/[?&]s=(\d+)/.exec(url)[1]);
      if (cnpj === '99999999999999') return resp('x', false, 403);
      const todos = (fnet && fnet[cnpj]) || []; return resp(JSON.stringify({ data: todos.slice(s, s + 100) }));
    }
    throw new Error('rede inesperada: ' + url);
  };
  f.chamadas = chamadas; return f;
}
const AGORA = new Date('2026-12-26T12:00:00Z');
const run = (raiz, f, extra = {}) => C.rodar({ raiz, fetch: f, agora: AGORA, sleep: async () => {}, ...extra });
const ler = (raiz, t) => JSON.parse(fs.readFileSync(path.join(raiz, 'comunicados', t + '.json'), 'utf8'));

test('CO-ACAO: IPE casa pelo CNPJ, ordena (mais recente primeiro), sem duplicata, so https, texto como esta', async () => {
  const raiz = raizFalsa(); await run(raiz, redeFalsa(), { tickers: ['KLBN4'] });
  const o = ler(raiz, 'KLBN4');
  assert.deepStrictEqual(o.documentos.map(d => d.protocolo), ['P3', 'P2b', 'P1']);       // P2 (http) fora, duplicata de P1 fora, outra empresa fora
  assert.strictEqual(o.total, 3); assert.strictEqual(o.documentos[0].assunto, 'Ação Ç');
  assert.ok(o.documentos.every(d => d.url.startsWith('https://')));
  assert.strictEqual(o.cnpj, KLBN); assert.deepStrictEqual(Object.keys(o.documentos[0]), ['data', 'dataReferencia', 'categoria', 'tipo', 'especie', 'assunto', 'protocolo', 'protocoloEntrega', 'versao', 'url']);
  assert.ok(o.falhas.some(x => /sem link https/.test(x)), 'a descartada por http deve ser registrada');
  assert.strictEqual(o.geradoEm, AGORA.toISOString());
});

test('CO-JANELA: so ultimos 24 meses e baixa os anos certos (2024..2026)', async () => {
  const raiz = raizFalsa(); const f = redeFalsa(); await run(raiz, f, { tickers: ['KLBN4'] });
  assert.deepStrictEqual(f.chamadas.filter(u => /ipe_/.test(u)).map(u => /(\d{4})\.zip/.exec(u)[1]), ['2024', '2025', '2026']);
  assert.strictEqual(ler(raiz, 'KLBN4').periodo.de, '2024-12-26');
  const raiz2 = raizFalsa(); await run(raiz2, redeFalsa(), { tickers: ['KLBN4'], agora: new Date('2027-06-01T00:00:00Z') });
  assert.ok(ler(raiz2, 'KLBN4').documentos.every(d => d.data >= '2025-06-01'));
});

test('CO-FII: Fundos.NET pagina, so versao vigente, ordem, sem duplicata, url https, BTLG11 primeiro', async () => {
  const raiz = raizFalsa(), todos = [];
  for (let i = 0; i < 130; i++) todos.push(fn(1000 + i, `${String(1 + (i % 27)).padStart(2, '0')}/${String(12 - Math.floor(i / 27)).padStart(2, '0')}/2026 10:00`));
  todos.sort((a, b) => b.dataEntrega.split(' ')[0].split('/').reverse().join('').localeCompare(a.dataEntrega.split(' ')[0].split('/').reverse().join('')));
  todos.push(fn(1000, '01/12/2026 10:00'), fn(5, '02/12/2026 09:00', { situacaoDocumento: 'I' }));   // duplicata de id e versao substituida
  const f = redeFalsa({ fnet: { 11839593000109: todos } }); const res = await run(raiz, f, { tickers: ['BTLG11'] });
  const o = ler(raiz, 'BTLG11');
  assert.strictEqual(o.documentos.length, 130); assert.strictEqual(new Set(o.documentos.map(d => d.protocolo)).size, 130);
  assert.ok(!o.documentos.some(d => d.protocolo === '5'));
  for (let i = 1; i < o.documentos.length; i++) assert.ok((o.documentos[i - 1].data + o.documentos[i - 1].hora) >= (o.documentos[i].data + o.documentos[i].hora), 'ordem decrescente');
  assert.ok(o.documentos.every(d => d.url.startsWith('https://') && d.urlDownload.startsWith('https://') && /exibirDocumento\?id=\d+/.test(d.url)));
  assert.strictEqual(o.documentos[0].tipo, 'Informe Mensal Estruturado'); assert.strictEqual(o.documentos[0].dataReferencia, '2026-11');
  assert.ok(f.chamadas.filter(u => /pesquisarGerenciador/.test(u)).length >= 2, 'paginou');
  assert.ok(res.BTLG11 && !res.HGLG11);
});

test('CO-ORDEM-FII: BTLG11 e o primeiro dos FIIs', () => {
  const raiz = raizFalsa(); assert.deepStrictEqual(C.listaAtivos(raiz).fiis, ['BTLG11', 'HGLG11', 'SEMCNPJ11']);
});

test('CO-BLOQUEIO: Fundos.NET bloqueado vai para falhas[] e nao e contornado; ativo sem CNPJ tambem', async () => {
  const raiz = raizFalsa(); const f = redeFalsa({ fnetBloqueio: true });
  await run(raiz, f, { tickers: ['BTLG11', 'SEMCNPJ11'] });
  const o = ler(raiz, 'BTLG11'); assert.strictEqual(o.total, 0); assert.ok(/nao e JSON/.test(o.falhas[0]));
  assert.strictEqual(f.chamadas.filter(u => /BTLG|11839593000109/.test(u)).length, 1, 'uma tentativa so, sem insistir');
  assert.deepStrictEqual(ler(raiz, 'SEMCNPJ11').falhas, ['sem CNPJ cadastrado']);
});

test('CO-FALHA-MANTEM: falha total da fonte preserva o arquivo anterior e registra a falha', async () => {
  const raiz = raizFalsa(); await run(raiz, redeFalsa(), { tickers: ['KLBN4'] });
  await run(raiz, redeFalsa({ ipeFalha: true }), { tickers: ['KLBN4'], agora: new Date('2026-12-27T12:00:00Z') });
  const o = ler(raiz, 'KLBN4'); assert.strictEqual(o.total, 3);
  assert.ok(o.falhas.some(x => /HTTP 503/.test(x)) && o.falhas.some(x => /mantido o conteudo/.test(x)));
});

test('CO-PROTOCOLO: acao usa o numProtocolo do link (o mesmo do robo e do app); sem ele, o codigo longo', () => {
  const d = C.docIpe({ Data_Entrega: '2026-12-18', Protocolo_Entrega: '012653IPE18', Versao: '1', Link_Download: 'https://www.rad.cvm.gov.br/ENET/frmDownloadDocumento.aspx?Tela=ext&descTipo=IPE&CodigoInstituicao=1&numProtocolo=1602627&numSequencia=1127333&numVersao=1' });
  assert.strictEqual(d.protocolo, '1602627'); assert.strictEqual(d.protocoloEntrega, '012653IPE18');
  assert.strictEqual(C.docIpe({ Data_Entrega: '2026-01-01', Protocolo_Entrega: 'LONGO', Link_Download: 'https://x.com/a' }).protocolo, 'LONGO');
});

test('CO-ROBO: documentos que o robo de resultados ja viu entram na lista (tempo real), sem duplicar o IPE', async () => {
  const raiz = raizFalsa();
  fs.writeFileSync(path.join(raiz, 'resultados.json'), JSON.stringify({ itens: [
    { ticker: 'KLBN4', categoria: 'Fato Relevante', protocolo: '1700001', docs: [{ link: 'https://www.rad.cvm.gov.br/ENET/frmDownloadDocumento.aspx?Tela=ext&descTipo=IPE&CodigoInstituicao=1&numProtocolo=1700001&numSequencia=5&numVersao=1', entregaEm: '2026-12-26T10:05:00-03:00', assunto: 'Novo fato', protocolo: '1700001' }] },
    { ticker: 'KLBN4', docs: [{ link: 'https://x.com/r', entregaEm: '2026-12-26T10:05:00-03:00' }], protocolo: '9' },          // item de resultado (sem categoria): ignorado
    { ticker: 'WEGE3', categoria: 'Fato Relevante', protocolo: '1', docs: [] }] }));
  await run(raiz, redeFalsa(), { tickers: ['KLBN4'] });
  const o = ler(raiz, 'KLBN4'); assert.strictEqual(o.documentos[0].protocolo, '1700001'); assert.strictEqual(o.documentos[0].data, '2026-12-26'); assert.strictEqual(o.total, 4);
});

test('CO-SEM-MUDANCA: rodada sem novidade nao regrava o arquivo (sem commit vazio); com novidade regrava', async () => {
  const raiz = raizFalsa(); await run(raiz, redeFalsa(), { tickers: ['KLBN4'] });
  const p = path.join(raiz, 'comunicados', 'KLBN4.json'), t0 = fs.statSync(p).mtimeMs; await new Promise(r => setTimeout(r, 30));
  await run(raiz, redeFalsa(), { tickers: ['KLBN4'], agora: new Date('2026-12-26T14:00:00Z') });
  assert.strictEqual(fs.statSync(p).mtimeMs, t0); assert.strictEqual(ler(raiz, 'KLBN4').geradoEm, AGORA.toISOString());
  await run(raiz, redeFalsa(), { tickers: ['KLBN4'], agora: new Date('2026-12-28T14:00:00Z') });        // passou de 24 h: regrava
  assert.strictEqual(ler(raiz, 'KLBN4').geradoEm, '2026-12-28T14:00:00.000Z');
});

test('CO-UTIL: so https, data e referencia', () => {
  assert.strictEqual(C.soHttps('http://x.com/a'), null); assert.strictEqual(C.soHttps('javascript:alert(1)'), null); assert.strictEqual(C.soHttps(''), null);
  assert.ok(C.soHttps('https://x.com/a b'));
  assert.deepStrictEqual(C.isoBR('15/12/2026 19:25'), { data: '2026-12-15', hora: '19:25' });
  assert.strictEqual(C.refBR('11/2026'), '2026-11'); assert.strictEqual(C.refBR('15/12/2026'), '2026-12-15');
});

// valida os arquivos gerados no repositorio (se existirem)
const DIR = path.join(RAIZ, 'comunicados');
test('CO-ARQUIVOS: comunicados/*.json do repositorio respeitam o formato', { skip: !fs.existsSync(DIR) && 'pasta comunicados/ ainda nao gerada' }, () => {
  const arqs = fs.readdirSync(DIR).filter(f => /\.json$/.test(f)); assert.ok(arqs.length > 0);
  for (const a of arqs) {
    const o = JSON.parse(fs.readFileSync(path.join(DIR, a), 'utf8')), t = a.replace('.json', '');
    assert.strictEqual(o.ticker, t, a); assert.ok(o.fonte && o.geradoEm && Array.isArray(o.falhas), a);
    assert.strictEqual(o.total, o.documentos.length, a);
    const vistos = new Set();
    o.documentos.forEach((d, i) => {
      assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(d.data), `${a}: data ${d.data}`);
      assert.ok(d.url.startsWith('https://'), `${a}: url ${d.url}`);
      for (const c of ['dataReferencia', 'categoria', 'tipo', 'especie', 'assunto', 'protocolo']) assert.strictEqual(typeof d[c], 'string', `${a}.${c}`);
      assert.ok(Number.isInteger(d.versao) && d.versao >= 1, a);
      assert.ok(d.data >= o.periodo.de, `${a}: fora da janela`);
      const k = d.protocolo + '|' + d.versao; assert.ok(!vistos.has(k), `${a}: duplicata ${k}`); vistos.add(k);
      if (i) assert.ok((o.documentos[i - 1].data + (o.documentos[i - 1].hora || '')) >= (d.data + (d.hora || '')), `${a}: ordem na posicao ${i}`);
    });
  }
});
