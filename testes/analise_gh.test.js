'use strict';
// Analise pelo GitHub (decisao do dono, 28/12/2026): fila deterministica, conferencia da analise e gravacao.
const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), os = require('os'), path = require('path');
const A = require('../analise_gh.js');

const org = [{ id: 'acoes-bancos', codinome: 'Basalto', cobertura: 'BBAS3, BBDC3, ITSA4 (holding com Itaú)' }, { id: 'fii-logistica', codinome: 'Rota', cobertura: 'HGLG11, LVBI11, BTLG11' }];
const agora = Date.parse('2026-12-28T22:00:00Z');
const item = (id, ticker, det, extra = {}) => ({ id, ticker, status: 'aguardando_analise', detectadoEm: det, docs: [{ chave: 'fnet:123', tipo: 'relatorio', nome: 'Relatório gerencial', link: 'https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=123&cvm=true' }], ...extra });

test('AGH-01 fila: so documento novo, sem analise, mais novo primeiro, limite por rodada', () => {
  const resultados = { itens: [
    item('HGLG11-fii-2026-11', 'HGLG11', '2026-12-28T21:00:00Z', { classe: 'fiis' }),
    item('BBAS3-com-1', 'BBAS3', '2026-12-28T21:40:00Z'),
    item('BBDC3-com-2', 'BBDC3', '2026-12-28T18:50:00Z'),
    item('ALZR11-fii-2026-08', 'ALZR11', '2026-12-26T19:15:00Z'),          // velho: fica para o robo das 18h30
    item('BTLG11-fii-2026-11', 'BTLG11', '2026-12-28T20:00:00Z'),          // ja analisado
    { ...item('LVBI11-fii-2026-11', 'LVBI11', '2026-12-28T20:30:00Z'), status: 'analisado' }
  ] };
  const dados = { analisesResultados: [{ id: 'BTLG11-fii-2026-11' }] };
  const f = A.montarFila({ resultados, dados, estado: {}, org, agora, max: 3 });
  assert.deepStrictEqual(f.map(i => i.id), ['BBAS3-com-1', 'HGLG11-fii-2026-11', 'BBDC3-com-2']);
  assert.strictEqual(f[0].especialista, 'acoes-bancos');
  assert.strictEqual(f[1].codinome, 'Rota');
  assert.strictEqual(f[1].docs[0].pdf, 'https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=123');
});

test('AGH-02 fila: documento que falhou 2 vezes nao volta (nao gasta o limite em laco); ids explicitos para teste', () => {
  const resultados = { itens: [item('BBAS3-com-1', 'BBAS3', '2026-12-28T21:40:00Z'), item('ALZR11-fii-2026-08', 'ALZR11', '2026-12-26T19:15:00Z')] };
  const estado = { tentativas: { 'BBAS3-com-1': { n: 2 } } };
  assert.strictEqual(A.montarFila({ resultados, dados: {}, estado, org, agora }).length, 0);
  assert.deepStrictEqual(A.montarFila({ resultados, dados: {}, estado, org, agora, ids: ['ALZR11-fii-2026-08'] }).map(i => i.id), ['ALZR11-fii-2026-08']);
});

test('AGH-03 especialista pelo ticker exato (BBAS3 nao casa com BBAS33)', () => {
  assert.strictEqual(A.especialistaDe('BBAS3', org).id, 'acoes-bancos');
  assert.strictEqual(A.especialistaDe('BBAS33', org), null);
});

const base = { id: 'HGLG11-fii-2026-11', ticker: 'HGLG11', classe: 'fiis', codinome: 'Rota', docs: [{ tipo: 'relatorio', link: 'https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=123&cvm=true', pdf: 'https://fnet.bmfbovespa.com.br/fnet/publico/downloadDocumento?id=123' }] };
const boa = () => ({ id: base.id, ticker: 'HGLG11', veredito: 'neutro', manchete: 'Resultado cobriu o rendimento', acao: 'SEGUIR APORTANDO PELO MOTOR', resumoAviso: 'Linha 1\nLinha 2\nLinha 3', texto: 'Texto completo (p.4). Veja https://evil.example.com/x e https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=123&cvm=true', cerrado: '11/13', advogado: 'Contraponto', fontes: ['https://evil.example.com/a', base.docs[0].link], extra: 'ignorado' });

test('AGH-04 conferir: normaliza, tira link de fora, so fontes do documento, so campos conhecidos', () => {
  const r = A.conferir(boa(), base, '2026-12-28T22:10:00.000Z');
  assert.deepStrictEqual(r.erros, []);
  const a = r.analise;
  assert.strictEqual(a.veredito, 'NEUTRO');
  assert.strictEqual(a.revisao, '2026-12-28T22:10:00.000Z');
  assert.strictEqual(a.data, '2026-12-28');
  assert.match(a.texto, /\[link removido\]/);
  assert.match(a.texto, /fnet\.bmfbovespa/);
  assert.deepStrictEqual(a.fontes, [base.docs[0].link]);
  assert.strictEqual(a.extra, undefined);
  assert.strictEqual(a.origem, 'github');
  assert.strictEqual(a.autor, 'Rota');
});

test('AGH-05 conferir: recusa id/ticker trocado, veredito ou acao fora da lista, texto longo, cerrado torto', () => {
  const casos = [['id', 'OUTRO'], ['ticker', 'BTLG11'], ['veredito', 'COMPRAR'], ['acao', 'VENDER'], ['texto', 'x'.repeat(6000)], ['resumoAviso', '']];
  for (const [k, v] of casos) { const an = boa(); an[k] = v; assert.ok(A.conferir(an, base, '2026-12-28T22:10:00Z').erros.length, k); }
  const curto = { ...base, classe: 'acoes', docs: [{ tipo: 'provento', link: 'https://www.rad.cvm.gov.br/x' }] };
  const an = boa(); an.id = curto.id; an.texto = 'y'.repeat(3500);
  assert.ok(A.conferir(an, curto, '2026-12-28T22:10:00Z').erros.length, 'comunicado: ate 3000');
  const an3 = boa(); an3.cerrado = 'não reavaliado'; const r3 = A.conferir(an3, base, '2026-12-28T22:10:00Z');
  assert.deepStrictEqual(r3.erros, []); assert.strictEqual(r3.analise.cerrado, undefined, 'cerrado fora do formato fica de fora');
  const an2 = boa(); an2.acao = 'levar ao comite';
  assert.strictEqual(A.conferir(an2, base, '2026-12-28T22:10:00Z').analise.acao, 'LEVAR AO COMITÊ');
});

test('AGH-06 gravar: poe no inicio, troca a mesma id, limita a 40 e conta tentativas', () => {
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'agh-'));
  fs.writeFileSync(path.join(pasta, base.id + '.json'), JSON.stringify(boa()));
  const falta = { ...base, id: 'BBAS3-com-1', ticker: 'BBAS3' };
  const dados = { analisesResultados: [{ id: base.id, velho: true }, ...Array.from({ length: 45 }, (_, i) => ({ id: 'x' + i }))] };
  const r = A.gravar({ fila: [base, falta], pasta, dados, estado: {}, agoraISO: '2026-12-28T22:10:00.000Z', log: () => {} });
  assert.strictEqual(r.novas.length, 1);
  assert.strictEqual(r.dados.analisesResultados.length, 40);
  assert.strictEqual(r.dados.analisesResultados[0].id, base.id);
  assert.strictEqual(r.dados.analisesResultados.filter(a => a.id === base.id).length, 1);
  assert.strictEqual(r.estado.tentativas[base.id].n, 1);
  assert.ok(r.estado.tentativas[base.id].ok);
  assert.strictEqual(r.estado.tentativas['BBAS3-com-1'].erro, 'sem analise');
  fs.rmSync(pasta, { recursive: true, force: true });
});

test('AGH-07 permissoes do analista: sem comandos, sem internet, so escreve em saida/analise_gh', () => {
  const s = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'prompts', 'analise_gh_settings.json'), 'utf8')).permissions;
  assert.strictEqual(s.defaultMode, 'dontAsk');
  for (const t of ['Bash', 'WebFetch', 'WebSearch', 'Read(//proc/**)']) assert.ok(s.deny.includes(t), t);
  for (const a of s.allow.filter(x => /^(Edit|Write)\(/.test(x))) assert.match(a, /^\w+\(\.\/saida\/analise_gh\/\*\*\)$/);
  const wf = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'analise_resultados.yml'), 'utf8');
  const analisar = wf.slice(wf.indexOf('  analisar:'), wf.indexOf('  gravar:'));
  assert.ok(!/LANC_KEY|VAPID_PRIVATE|contents: write/.test(analisar), 'analista sem outros secrets e sem escrita');
  assert.match(analisar, /persist-credentials: false/);
});
