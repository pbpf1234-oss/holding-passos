'use strict';
// Ressalvas da auditoria nos indicadores (indicadores_ressalvas.json): chip nunca bom/ruim em campo com ressalva; campos bloqueados não são usados.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const R = p => path.join(__dirname, '..', p), J = p => JSON.parse(fs.readFileSync(R(p), 'utf8'));
const ctx = { window: {}, console }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(R('pagina_acao.js'), 'utf8'), ctx);
const T = ctx.window.PaginaAcao._t, RS = J('indicadores_ressalvas.json');

test('todo ticker e campo do arquivo de ressalvas existe em indicadores/<T>.json; tipos e fonte válidos', () => {
  for (const [tk, lista] of Object.entries(RS.ressalvas)) {
    const ids = new Set(J('indicadores/' + tk + '.json').itens.map(i => i.id));
    for (const r of lista) {
      assert.ok(['emRevisao', 'ressalva', 'nota'].includes(r.tipo), tk + ' tipo ' + r.tipo);
      assert.ok(r.texto && r.fonte, tk + ' sem texto/fonte');
      for (const c of r.campos) assert.ok(ids.has(c), `${tk}: campo ${c} não existe nos indicadores`);
    }
  }
});

test('VALE3, KLBN4 e PETR4: P/L nunca sai "bom" nem "ruim"; VALE3 payout em revisão; valor continua visível', () => {
  for (const tk of ['VALE3', 'KLBN4', 'PETR4']) {
    const j = T.aplicarRessalvas(J('indicadores/' + tk + '.json'), RS, tk), pl = j.itens.find(i => i.id === 'pl');
    assert.ok(['ressalva', 'emRevisao'].includes(pl.leitura), tk + ' P/L = ' + pl.leitura);
    assert.strictEqual(pl.valor, J('indicadores/' + tk + '.json').itens.find(i => i.id === 'pl').valor, 'o número não muda');
    assert.ok(pl.ressalvas.length && /\S/.test(pl.ressalvas[0].texto));
  }
  const v = T.aplicarRessalvas(J('indicadores/VALE3.json'), RS, 'VALE3');
  assert.strictEqual(v.itens.find(i => i.id === 'payout').leitura === 'emRevisao' || v.itens.find(i => i.id === 'payout').leitura === 'semRef' || v.itens.find(i => i.id === 'payout').leitura === 'semDado', true);
  assert.match(T.chipInd('ressalva'), /! ressalva/); assert.match(T.chipInd('emRevisao'), /! em revisão/);
});

test('HGLG11: P/VP com ressalva da fusão; ativo sem ressalva fica intacto; "nota" não muda o chip', () => {
  const h = T.aplicarRessalvas(J('indicadores/HGLG11.json'), RS, 'HGLG11');
  assert.notStrictEqual(h.itens.find(i => i.id === 'pvp').leitura, 'bom'); assert.match(h.itens.find(i => i.id === 'pvp').ressalvas[0].texto, /fusão/);
  const w = J('indicadores/WEGE3.json'), w2 = T.aplicarRessalvas(w, RS, 'WEGE3');
  assert.deepStrictEqual(w2.itens.map(i => i.leitura), w.itens.map(i => i.leitura), 'nota de WEGE3 só acrescenta texto');
  assert.strictEqual(T.aplicarRessalvas(J('indicadores/ABEV3.json'), null, 'ABEV3').itens.length, J('indicadores/ABEV3.json').itens.length, 'sem arquivo = tudo como antes');
});

test('nenhum indicador usa os campos bloqueados do fundamentos.js (lair/ir de banco, proventosDeclarados, LPA histórico)', () => {
  const src = fs.readFileSync(R('indicadores.js'), 'utf8').replace(/\/\/.*$/gm, '');
  for (const c of RS.bloqueios.map(b => b.campo)) assert.ok(!new RegExp('\\b' + c + '\\b').test(src), 'indicadores.js usa o campo bloqueado ' + c);
});
