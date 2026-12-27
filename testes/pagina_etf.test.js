'use strict';
// Página completa dos ETFs e do Bitcoin (pagina_acao.js): séries do Rigel, conversão US$ → R$ e abas.
// O app não calcula nota nem preço justo de ETF/BTC: aqui só se confere a leitura das séries e das abas.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const R = p => path.join(__dirname, '..', p);
function carregar() {
  const ctx = { window: {}, console }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(R('pagina_acao.js'), 'utf8'), ctx);
  const T = ctx.window.PaginaAcao._t;
  T.ini({ nf: (v, d = 2) => Number(v).toFixed(d).replace('.', ','), brl: v => 'R$ ' + v, esc: s => String(s ?? ''), S: { dados: { dataBase: '2026-12-26' } } });
  return T;
}
const json = p => JSON.parse(fs.readFileSync(R(p), 'utf8'));

test('ETF em US$ vira R$ pelo dólar do mesmo mês; mês sem dólar fica fora', () => {
  const T = carregar();
  const cl = { dolar: { '2026-10': { c: 5 }, '2026-11': { c: 5.5 } }, etfs: { VOO: { '2026-09': { c: 600, a: 600 }, '2026-10': { c: 610, a: 612 }, '2026-11': { c: 620, a: 623 } } } };
  const m = T.mapaP(cl, 'VOO');
  assert.deepStrictEqual(Object.keys(m).sort(), ['2026-10', '2026-11'], 'set/2026 sem dólar não entra (nunca estimado)');
  assert.strictEqual(m['2026-11'].c, 620 * 5.5);
  assert.strictEqual(m['2026-10'].a, 612 * 5);
});

test('ETF da B3 usa a série em R$ direto; Bitcoin usa BTCBRL', () => {
  const T = carregar();
  const cl = { dolar: { '2026-11': { c: 5 } }, etfs: { GOLD11: { '2026-11': { c: 21, a: 21 } } }, cripto: { BTCBRL: { '2026-11': { c: 300000, a: 300000 } }, BTCUSD: {} } };
  assert.strictEqual(T.mapaP(cl, 'GOLD11')['2026-11'].c, 21);
  assert.strictEqual(T.mapaP(cl, 'BTC')['2026-11'].c, 300000);
  assert.strictEqual(T.mapaP(cl, 'XYZW11'), null);
});

test('arquivo real: séries de ETFs e BTC normalizadas para o gráfico', () => {
  const T = carregar(), cl = T.normCot(json('cotacoes_longas.json'));
  for (const t of ['GPUS11', 'MUND11', 'GOLD11', 'SPHQ', 'VOO', 'BTC']) assert.ok(cl.series[t] && cl.series[t].d.length >= 2, t + ' tem série');
  assert.ok(T.serie(cl, 'VOO').every(p => p[1] > 100), 'VOO em reais (cota × dólar)');
});

test('abas: ETF sem Comunicados (lista oficial ainda não cobre), Bitcoin com Halvings; toda aba tem tela', () => {
  const T = carregar();
  assert.ok(!T.ABAS_ETF.some(a => a[0] === 'com'));
  for (const [k] of T.ABAS_ETF) assert.strictEqual(typeof T.RENDER_ETF[k], 'function', 'ETF ' + k);
  for (const [k] of T.ABAS_BTC) assert.strictEqual(typeof T.RENDER_BTC[k], 'function', 'BTC ' + k);
  assert.ok(T.ABAS_BTC.some(a => a[0] === 'ciclos'));
});

test('análises dos ETFs e do Bitcoin: ficha e conversa presentes, sem código de IR', () => {
  for (const t of ['GPUS11', 'MUND11', 'GOLD11', 'SPHQ', 'VOO', 'BTC']) {
    const an = json('analises/' + t + '.json');
    assert.ok(an.ficha && typeof an.ficha === 'object', t + ' tem ficha');
    assert.ok(an.conversa && typeof an.conversa === 'object', t + ' tem conversa');
    assert.ok(!/(grupo|c[oó]digo)\s+0?[0-9]{1,2}\s*[\/,]\s*(c[oó]digo\s+)?0?[0-9]{1,2}\b|bens e direitos/i.test(JSON.stringify(an.ficha)), t + ": ficha sem código de bem do IR");
  }
});
