'use strict';
// Página completa da ação (pagina_acao.js): adaptadores dos arquivos do Rigel e contas de apresentação.
// O app não recalcula valuation: aqui só se confere leitura da CVM/cotações e o retorno de R$ 100.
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

test('fundamentos da CVM viram linhas em R$ mi e %, lucro do acionista separado do consolidado', () => {
  const T = carregar(), f = T.norm(json('fundamentos/KLBN4.json'));
  const ltm = f.ltm;
  assert.ok(Math.abs(ltm.lucroLiquidoControlador - 69.421) < 0.01, 'lucro dos controladores 12m = R$ 69,4 mi');
  assert.ok(Math.abs(ltm.lucroLiquidoConsolidado - 451.225) < 0.01, 'consolidado 12m = R$ 451,2 mi');
  const anos = T.anual(f); assert.strictEqual(anos.length, 10); assert.strictEqual(anos[9].ano, 2025);
  assert.ok(Math.abs(anos[9].receitaLiquida - 20697.507) < 0.01);
  assert.ok(Math.abs(anos[9].roe - 17.7929) < 0.001, 'ROE em %');
  assert.match(f.fonte, /CVM/);
});

test('banco sem EBITDA nem dívida: campo fica nulo (vira "sem dado"), nunca zero', () => {
  const T = carregar(), f = T.norm(json('fundamentos/BBAS3.json'));
  const u = T.anual(f).slice(-1)[0];
  assert.strictEqual(u.ebitda, null); assert.strictEqual(u.dividaLiquida, null);
  assert.ok(u.lucroLiquidoControlador > 0);
});

test('cotações longas: mês fechado comum, IPCA e CDI na mesma janela do preço (Lince 26/12/2026)', () => {
  const T = carregar(), raw = json('cotacoes_longas.json'), cl = T.normCot(raw), mp = raw.acoes.KLBN4;
  assert.ok(T.serie(cl, 'KLBN4').length >= 118 && T.serie(cl, 'IBOV').length >= 118);
  const fimP = T.fimComum(cl, [[mp, 'p']]);
  assert.notStrictEqual(fimP, raw.mesParcial, 'o mês em curso não entra nas contas');
  const fim = T.fimComum(cl, [[mp, 'p'], [raw.cdi, 'i'], [raw.ipca, 'i']]);
  assert.ok(fim <= fimP && Object.prototype.hasOwnProperty.call(raw.ipca, fim), 'mês final comum existe em todas');
  const r1 = T.retPreco(mp, fim, 12), ini = T.mesAdd(fim, -12);
  assert.ok(Math.abs(r1 - (mp[fim].c / mp[ini].c - 1) * 100) < 1e-9, '1 ano = fim do mês M ÷ fim do mês M-12');
  let acc = 1; for (let k = T.mesAdd(ini, 1); k <= fim; k = T.mesAdd(k, 1)) acc *= 1 + raw.ipca[k] / 100;
  assert.ok(Math.abs(T.retIndice(raw.ipca, fim, 12) - (acc - 1) * 100) < 1e-9, 'IPCA soma exatamente os 12 meses seguintes ao início');
  assert.strictEqual(T.retPreco(mp, fim, 15 * 12), null, 'período maior que a série = sem dado');
  const buraco = { ...raw.ipca }; delete buraco[T.mesAdd(fim, -3)];
  assert.strictEqual(T.retIndice(buraco, fim, 12), null, 'mês faltando = sem dado, nunca pula');
  assert.strictEqual(T.serie({ series: { X: { d: ['2026-01', '2026-02', '2026-03'], c: [1, 2, 3] } } }, 'X', true).length, 0, 'sem série ajustada não finge reinvestir dividendos');
  const c1 = T.curvaPreco(mp, ini, fim), c2 = T.curvaIndice(raw.cdi, ini, fim);
  assert.strictEqual(c1.length, 13); assert.strictEqual(c2.length, 13); assert.strictEqual(c1[0][1], 0);
  assert.strictEqual(cl.fechamentoAnual.KLBN4[2025], mp['2025-12'].c);
});

test('links só http(s); javascript: e data: viram texto', () => {
  const T = carregar();
  assert.strictEqual(T.urlOk('https://dados.cvm.gov.br/x'), 'https://dados.cvm.gov.br/x');
  assert.strictEqual(T.urlOk('javascript:alert(1)'), null); assert.strictEqual(T.urlOk('data:text/html,x'), null); assert.strictEqual(T.urlOk(null), null);
});

test('arquivo quebrado não derruba: série com mês nulo e trimestres fora do formato', () => {
  const T = carregar();
  const cl = T.normCot({ acoes: { X: { '2026-01': { c: 1, a: 1 }, '2026-12': null } }, cdi: {}, ipca: {} });
  assert.strictEqual(JSON.stringify(cl.fechamentoAnual.X), '{}');
  const f = T.norm({ anos: [{ ano: 2025, receita: { v: 1e9 } }, null], ttm: null, trimestres: 'x' });
  assert.strictEqual(f.anual.length, 1); assert.strictEqual(f.trimestral.length, 0);
});

test('as 15 ações têm fundamentos e cotações, e todo arquivo é lido sem erro', () => {
  const T = carregar(), cl = T.normCot(json('cotacoes_longas.json'));
  const acoes = json('carteira_dados.json').ativos.filter(a => a.classe === 'acoes').map(a => a.ticker);
  assert.strictEqual(acoes.length, 15);
  for (const t of acoes) {
    const f = T.norm(json('fundamentos/' + t + '.json'));
    assert.ok(T.anual(f).length >= 5, t + ' com anos'); assert.ok(f.ltm, t + ' com 12 meses');
    assert.ok(T.serie(cl, t).length >= 100, t + ' com cotações');
  }
});

test('gráficos: série curta não desenha (vira "sem dado"); eixo sem cortar R$', () => {
  const T = carregar();
  assert.strictEqual(T.linhaSVG([{ pts: [[0, 1], [1, 2]] }], String, ''), null);
  const svg = T.barrasSVG([{ lab: '24', v: 10 }, { lab: '25', v: -5 }], v => 'R$ ' + v, 'x');
  assert.match(svg, /pa-neg/); assert.doesNotMatch(svg, /class="pa-ax" text-anchor="end">R\$/);
});

test('página do FII: endereço só oficial (com número), papel reconhecido, todas as abas montam sem erro', () => {
  const T = carregar();
  assert.strictEqual(T.enderecoOficial({ endereco: 'Rua Pedro I, 373', cidade: 'Fortaleza', uf: 'CE' }, null), 'Rua Pedro I, 373, Fortaleza - CE');
  assert.strictEqual(T.enderecoOficial({ endereco: 'Galpão perto da rodovia' }, null), null, 'sem número = sem mapa');
  assert.strictEqual(T.enderecoOficial({ nome: 'X' }, { endereco: { v: 'Avenida A, 450, Sem Complemento, Louveira/SP, Brasil, 13294-002' } }), 'Avenida A, 450, Louveira/SP, 13294-002');
  const cad = json('carteira_dados.json').ativos, cl = T.normCot(json('cotacoes_longas.json'));
  for (const tk of ['BTLG11', 'KNCR11', 'CDII11', 'HGBS11']) {
    const a = cad.find(x => x.ticker === tk); if (!a || !fs.existsSync(R('analises/' + tk + '.json'))) continue;
    const an = json('analises/' + tk + '.json'), f = fs.existsSync(R('fundamentos/' + tk + '.json')) ? json('fundamentos/' + tk + '.json') : null;
    assert.strictEqual(T.ehPapel(a, an), a.tipoF === 'Papel', tk + ' tijolo x papel');
    assert.ok(T.itensPort(an).length > 0, tk + ' tem portfólio');
    assert.strictEqual(JSON.stringify(T.ABAS_FII.map(x => x[0])), JSON.stringify(['geral', 'ind', 'prov', 'comp', 'port', 'hist', 'com', 'check', 'dossie', 'comite', 'conversa']));
  }
});
