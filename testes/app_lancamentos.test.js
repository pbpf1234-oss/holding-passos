'use strict';
// Testes dos lancamentos (compras/vendas) do app (bloco <LANC-PURO> de app.js) e do aplicar_lancamentos.js.
// Rodar: node --test testes/     Sem rede, sem DOM.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const AL = require('../aplicar_lancamentos.js');

const RAIZ = path.join(__dirname, '..');
const APP = fs.readFileSync(path.join(RAIZ, 'app.js'), 'utf8');
const SW = fs.readFileSync(path.join(RAIZ, 'sw.js'), 'utf8');
const ini = APP.indexOf('// <LANC-PURO>'), fim = APP.indexOf('// </LANC-PURO>');
assert.ok(ini > 0 && fim > ini, 'bloco <LANC-PURO> nao encontrado em app.js');
const F = new Function(APP.slice(ini, fim) + '\nreturn { lancRnd, lancAplica, lancSimular, lancRecomputar };')();

const op = (o = {}) => ({ id: 'op-1', ticker: 'KLBN4', tipo: 'compra', data: '2026-12-15', qtd: 90, preco: 3.05, taxas: 0, criadoEm: '2026-12-15T12:00:00Z', ...o });
const carteira = () => [{ id: 'KLBN4', ticker: 'KLBN4', classe: 'acoes', qtd: 130, pm: 3.52 }, { id: 'BTC', ticker: 'BTC', classe: 'cripto', qtd: 0.0002158, pm: 449656 }];
// simula o que aplicarDados faz: base = valores do servidor
const servidor = (ats, qtd, pm) => { for (const a of ats) if (a.ticker === 'KLBN4') { a.qtd = qtd; a.pm = pm; a.qtdBase = qtd; a.pmBase = pm; } };
const criar = o => ({ id: o.ticker, ticker: o.ticker, classe: o.classe || 'acoes', qtd: 0, pm: null });

test('compra: 130 @ 3,52 + 90 @ 3,05 => 220 @ 3,3277', () => {
  const r = F.lancAplica({ qtd: 130, pm: 3.52 }, op());
  assert.equal(r.qtd, 220); assert.equal(r.pm, 3.3277);
});
test('compra com taxas entra no PM; arredondamento away-from-zero em 4 casas', () => {
  assert.equal(F.lancAplica({ qtd: 100, pm: 10 }, op({ qtd: 100, preco: 10, taxas: 1 })).pm, 10.005);
  assert.equal(F.lancRnd(1.00005, 4), 1.0001);
  assert.equal(F.lancRnd(-1.00005, 4), -1.0001);
});
test('compra em ativo novo (qtd 0): PM = preco + taxas/qtd; fracionado BTC mantem 8 casas', () => {
  assert.equal(F.lancAplica({ qtd: 0, pm: null }, op({ qtd: 10, preco: 5, taxas: 1 })).pm, 5.1);
  assert.equal(F.lancAplica({ qtd: 0.0002158, pm: 449656 }, op({ ticker: 'BTC', qtd: 0.00012345678, preco: 500000 })).qtd, 0.00033926);
});
test('PM desconhecido com saldo: nao inventa (fica null)', () => {
  assert.equal(F.lancAplica({ qtd: 5, pm: null }, op()).pm, null);
});
test('venda mantem PM; zerar posicao mantem PM; venda acima da carteira e rejeitada', () => {
  const v = F.lancAplica({ qtd: 130, pm: 3.52 }, op({ tipo: 'venda', qtd: 30 }));
  assert.equal(v.qtd, 100); assert.equal(v.pm, 3.52);
  const z = F.lancAplica({ qtd: 130, pm: 3.52 }, op({ tipo: 'venda', qtd: 130 }));
  assert.equal(z.qtd, 0); assert.equal(z.pm, 3.52);
  assert.ok(F.lancAplica({ qtd: 130, pm: 3.52 }, op({ tipo: 'venda', qtd: 131 })).erro);
  assert.ok(F.lancAplica({ qtd: 130, pm: 3.52 }, op({ qtd: 0 })).erro);
});
test('ordem cronologica: venda so vale depois da compra que a sustenta', () => {
  const r = F.lancSimular({ qtd: 0, pm: null }, [op({ id: 'v', tipo: 'venda', qtd: 5, data: '2026-12-12', criadoEm: 'b' }), op({ id: 'c', qtd: 10, preco: 2, data: '2026-12-10', criadoEm: 'a' })]);
  assert.deepEqual(r.erros, {}); assert.equal(r.res.qtd, 5); assert.equal(r.res.pm, 2);
});

test('reaplicacao sobre nova versao do servidor nao conta duas vezes', () => {
  const ats = carteira(), ops = [op()];
  F.lancRecomputar(ats, ops, [], criar);
  assert.equal(ats[0].qtd, 220); assert.equal(ats[0].pm, 3.3277);
  F.lancRecomputar(ats, ops, [], criar);                    // chamada repetida: mesmo resultado
  assert.equal(ats[0].qtd, 220); assert.equal(ats[0].pm, 3.3277);
  servidor(ats, 130, 3.52);                                  // nova versao do servidor (sem o lancamento)
  F.lancRecomputar(ats, ops, [], criar);
  assert.equal(ats[0].qtd, 220); assert.equal(ats[0].pm, 3.3277);
  assert.equal(ats[1].qtd, 0.0002158);                       // ativo sem lancamento intacto
});
test('lancamento listado em lancamentosAplicados nao e reaplicado (servidor ja o contem)', () => {
  const ats = carteira(), ops = [op(), op({ id: 'op-2', qtd: 10, preco: 4, criadoEm: '2026-12-16T12:00:00Z', data: '2026-12-16' })];
  servidor(ats, 220, 3.3277);                                // servidor ja incorporou op-1
  F.lancRecomputar(ats, ops, ['op-1'], criar);
  assert.equal(ops[0].aplicado, true); assert.equal(ops[1].aplicado, false);
  assert.equal(ats[0].qtd, 230);
  assert.equal(ats[0].pm, F.lancRnd((220 * 3.3277 + 40) / 230, 4));
});
test('desfazer lancamento pendente restaura a base; ativo novo e criado pelo lancamento', () => {
  const ats = carteira(), ops = [op()];
  F.lancRecomputar(ats, ops, [], criar); ops.length = 0; F.lancRecomputar(ats, ops, [], criar);
  assert.equal(ats[0].qtd, 130); assert.equal(ats[0].pm, 3.52);
  const novo = [op({ ticker: 'XPML11', classe: 'fiis', qtd: 2, preco: 100 })];
  F.lancRecomputar(ats, novo, [], criar);
  const x = ats.find(a => a.ticker === 'XPML11'); assert.equal(x.qtd, 2); assert.equal(x.pm, 100); assert.equal(x.classe, 'fiis');
});
test('venda invalida na reaplicacao e sinalizada e ignorada (nao corrompe a quantidade)', () => {
  const ats = carteira(), ops = [op({ tipo: 'venda', qtd: 200 })];
  F.lancRecomputar(ats, ops, [], criar);
  assert.ok(ops[0].erro); assert.equal(ats[0].qtd, 130);
});

test('estaticas: app le lancamentosAplicados, cartao/regra dos lancamentos sem rede direta (o envio fica em lanc_canal.js), e sw foi atualizado', () => {
  assert.match(APP, /j\.lancamentosAplicados/);
  const bloco = APP.slice(APP.indexOf('function lancCard'), APP.indexOf('// ───────────────────────── ABA 2'));
  assert.doesNotMatch(bloco, /fetch\(|ntfy|XMLHttpRequest/);
  assert.match(bloco, /LANCAMENTOS HOLDING PP/);
  assert.match(SW, /hpp-v(1[7-9]|[2-9]\d|[1-9]\d{2,})\b/);
});

// ───── aplicar_lancamentos.js numa copia temporaria de premissas.json ─────
const tmpDir = () => fs.mkdtempSync(path.join(os.tmpdir(), 'lanc-'));
function rodar(dir, ops) {
  const bl = path.join(dir, 'bloco.txt');
  fs.writeFileSync(bl, 'LANCAMENTOS HOLDING PP\n' + JSON.stringify({ ops }));
  return spawnSync(process.execPath, [path.join(RAIZ, 'aplicar_lancamentos.js'), bl, path.join(dir, 'premissas.json')], { encoding: 'utf8' });
}
test('aplicar_lancamentos.js: aplica uma vez, e idempotente, preserva o resto e grava sem BOM', () => {
  const dir = tmpDir(), alvo = path.join(dir, 'premissas.json');
  fs.copyFileSync(path.join(RAIZ, 'premissas.json'), alvo);
  const orig = fs.readFileSync(alvo, 'utf8'), P0 = JSON.parse(orig);
  const k0 = P0.acoes.find(a => a.ticker === 'KLBN4');
  const r1 = rodar(dir, [op()]);
  assert.equal(r1.status, 0, r1.stderr);
  const txt = fs.readFileSync(alvo, 'utf8'), P1 = JSON.parse(txt);
  assert.notEqual(txt.charCodeAt(0), 0xFEFF);
  const k1 = P1.acoes.find(a => a.ticker === 'KLBN4');
  assert.equal(k1.qtd, k0.qtd + 90); assert.equal(k1.pm, F.lancRnd((k0.qtd * k0.pm + 90 * 3.05) / (k0.qtd + 90), 4));
  assert.deepEqual(P1.lancamentosAplicados, [...(P0.lancamentosAplicados || []), 'op-1']); // a base real pode ja ter ids
  const semK = o => { const c = JSON.parse(JSON.stringify(o)); c.acoes = c.acoes.filter(a => a.ticker !== 'KLBN4'); delete c.lancamentosAplicados; delete c.movimentos; if (c.lancamentosLinhagem) delete c.lancamentosLinhagem._assin; return c; };   // _assin = conteudo do id aplicado (variante divergente depois = conciliar)
  assert.deepEqual(semK(P1), semK(P0));
  // historico de posicao (base dos proventos): a compra entra uma vez em movimentos, com a chave "papel" e o preco/taxas do lancamento (achado 8 do Lince)
  assert.deepEqual(P1.movimentos.slice(-1)[0], { data: op().data, papel: 'KLBN4', qtd: 90, tipo: 'compra', preco: 3.05, taxas: 0, fonte: 'app (canal de lancamentos)', ref: 'op-1' });
  assert.equal(P1.movimentos.length, (P0.movimentos || []).length + 1);
  const r2 = rodar(dir, [op()]);                             // segunda vez: nada muda
  assert.equal(r2.status, 0); assert.equal(fs.readFileSync(alvo, 'utf8'), txt);
  assert.match(r2.stdout, /Nada a aplicar/);
});
test('aplicar_lancamentos.js: ticker inexistente aborta sem gravar; outros (ETF) atualiza investido/saldo', () => {
  const dir = tmpDir(), alvo = path.join(dir, 'premissas.json');
  fs.copyFileSync(path.join(RAIZ, 'premissas.json'), alvo);
  const orig = fs.readFileSync(alvo, 'utf8');
  const r = rodar(dir, [op(), op({ id: 'op-9', ticker: 'ZZZZ3' })]);
  assert.equal(r.status, 1); assert.match(r.stderr, /ZZZZ3/); assert.equal(fs.readFileSync(alvo, 'utf8'), orig);
  const o0 = JSON.parse(orig).outros.find(o => o.ticker === 'VOO');
  const r2 = rodar(dir, [op({ id: 'op-v', ticker: 'VOO', qtd: 1, preco: 600 })]);
  assert.equal(r2.status, 0, r2.stderr);
  const o1 = JSON.parse(fs.readFileSync(alvo, 'utf8')).outros.find(o => o.ticker === 'VOO');
  assert.equal(o1.qtd, F.lancRnd(o0.qtd + 1, 8)); assert.ok(Math.abs(o1.investido - (o0.investido + 600)) < 1e-4);
  assert.ok(Math.abs(o1.saldo / o1.qtd - o0.saldo / o0.qtd) < 1e-6);
});
test('aplicar_lancamentos.js: mesma matematica do app', () => {
  for (const [b, o] of [[{ qtd: 130, pm: 3.52 }, op()], [{ qtd: 7, pm: 12.3456 }, op({ qtd: 3.3, preco: 11.1111, taxas: 0.9 })], [{ qtd: 10, pm: 2 }, op({ tipo: 'venda', qtd: 4 })]])
    assert.deepEqual(AL.aplica(b, o), F.lancAplica(b, o));
});
