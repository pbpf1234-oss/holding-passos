'use strict';
// Conversa no estilo release (conversa_release.js): variações t/t, a/a, m/m recalculadas contra a base; regras de fato, estimativa, lair de banco, "sem dado".
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const C = require('../conversa_release.js');
const R = p => path.join(__dirname, '..', p);
const J = p => JSON.parse(fs.readFileSync(R(p), 'utf8'));
const existe = p => fs.existsSync(R(p));
const base = T => ({ ticker: T, f: J('fundamentos/' + T + '.json'), cl: J('cotacoes_longas.json'), ev: J('proventos_eventos.json'), dataBase: '2026-12-29', comite: {} });
const v = (D, id, p, k) => { const r = k ? C.variacao(D, id, p, k) : C.valorMetrica(D, id, p); return r.ok ? r.txt : null; };

test('BBAS3: lucro e receita do 3T26 com t/t e a/a batem com a CVM (conferido à mão)', () => {
  const D = base('BBAS3');
  assert.strictEqual(v(D, 'lucroControladores', '3T26'), 'R$ 981,7 mi');
  assert.strictEqual(v(D, 'lucroControladores', '3T26', 'tt'), '−59,1%');   // 981,7 ÷ 2.397,6 − 1
  assert.strictEqual(v(D, 'lucroControladores', '3T26', 'aa'), '−56,1%');   // ÷ 2.237,3 (3T25)
  assert.strictEqual(v(D, 'receita', '3T26'), 'R$ 81,9 bi');
  assert.strictEqual(v(D, 'receita', '3T26', 'tt'), '−0,5%'); assert.strictEqual(v(D, 'receita', '3T26', 'aa'), '−3,4%');
  assert.strictEqual(v(D, 'cotacao', '2026-09'), 'R$ 23,07');
});

test('HGLG11: mensal (m/m, a/a) e trimestral; percentual em pontos percentuais', () => {
  const D = base('HGLG11');
  assert.strictEqual(v(D, 'vpCota', '2026-11'), 'R$ 166,91');
  assert.strictEqual(v(D, 'vpCota', '2026-11', 'mm'), '+1,1%'); assert.strictEqual(v(D, 'vpCota', '2026-11', 'aa'), '+0,7%');
  assert.strictEqual(v(D, 'cotistas', '2026-11', 'aa'), '+22,2%');
  assert.strictEqual(v(D, 'receitaAluguelFinanceiro', '3T26'), 'R$ 162,0 mi');
  assert.strictEqual(v(D, 'receitaAluguelFinanceiro', '3T26', 'tt'), '−15,3%'); assert.strictEqual(v(D, 'receitaAluguelFinanceiro', '3T26', 'aa'), '+36,5%');
  assert.strictEqual(v(D, 'vacanciaFisicaPonderada', '3T26'), '2,45%');
  assert.strictEqual(v(D, 'vacanciaFisicaPonderada', '3T26', 'tt'), '+0,04 p.p.');   // unidade % ⇒ diferença em p.p., não %
  assert.strictEqual(v(D, 'vacanciaFisicaPonderada', '3T26', 'aa'), '−0,45 p.p.');
  assert.ok(/x$/.test(v(D, 'pvp', '2026-11')), 'P/VP derivado: cotação do mês ÷ VP do mesmo mês');
  assert.strictEqual(v(D, 'proventos12m'), 'R$ 13,55');
});

test('sem período na base: "sem dado", nunca zero ou estimado; tt não vale para série mensal; base negativa não vira %', () => {
  const D = base('BBAS3');
  assert.strictEqual(C.variacao(D, 'lucroControladores', '4T29', 'tt').ok, false);
  assert.strictEqual(C.variacao(D, 'lucroControladores', '1T24', 'tt').ok, false);      // não há o trimestre anterior na base
  assert.strictEqual(C.variacao(D, 'cotistas', '2026-11', 'tt').ok, false);
  const x = C._t.comparar(100, -50, 'R$', 'tt'); assert.strictEqual(x.ok, false); assert.match(x.motivo, /negativo/);
  assert.strictEqual(C._t.comparar(0.05, 0.04, '%f', 'aa').txt, '+1,00 p.p.');
  const r = C.resolver('Valor {{m:lucroControladores@9T99}} e {{f:nao_existe}} e {{m:inventada@3T26}}', Object.assign({ esc: s => s }, D), {}, []);
  assert.strictEqual((r.html.match(/sem dado/g) || []).length, 3); assert.ok(r.faltou);
});

test('validador: métrica fora do catálogo, lair de banco, fato estimado em destaque, gráfico com menos de 3 pontos, fato sem página', () => {
  const D = base('BBAS3');
  const rel = { tipo: 'acao-banco', periodo: '3T26', capa: { titulo: 't', resumo: '{{m:lucroControladores@3T26}}' },
    destaques: [{ metrica: 'lair', periodo: '3T26', rotulo: 'x', var: ['tt'] }, { fato: 'est', rotulo: 'e' }, { metrica: 'receita', periodo: '3T26', rotulo: 'r', var: ['tt', 'aa'] }],
    fatos: [{ id: 'est', valor: 1.04, unidade: 'R$', periodo: '3T26', estimado: true, pagina: '3', url: 'https://x.y/z' }, { id: 'p1', valor: 1, unidade: '%', periodo: '1T26', pagina: 'a conferir', url: 'https://x.y/z' }, { id: 'p2', valor: 2, unidade: '%', periodo: '2T26', pagina: '3', url: 'https://x.y/z' }],
    secoes: [{ id: 's1', titulo: 'a', texto: ['{{f:p1}}'], grafico: { id: 'g', tipo: 'linha', fatos: ['p1', 'p2'], titulo: 'g', fonte: 'pdf' } }, { id: 's2', titulo: 'b', texto: ['x'], grafico: { id: 'g2', tipo: 'barras', metrica: 'naoExiste', titulo: 'g2' } }] };
  const r = C.validar(rel, D), t = r.erros.join('\n');
  assert.match(t, /lair de banco não é exposto/); assert.match(t, /estimado e não pode ser destaque/); assert.match(t, /menos de 3 fatos/); assert.match(t, /naoExiste/);
  assert.ok(r.avisos.some(a => /fato p1: sem página/.test(a)));
});

test('texto vindo da análise é escapado (nada de HTML solto) e token resolve com negrito', () => {
  const D = Object.assign({ esc: s => String(s).replace(/</g, '&lt;') }, base('BBAS3'));
  const r = C.resolver('<script>x</script> lucro {{m:lucroControladores@3T26}}', D, {}, []);
  assert.ok(!r.html.includes('<script>')); assert.match(r.html, /<b>R\$ 981,7 mi<\/b>/);
});

// ───── montagem completa com os pilotos da Paleta (se a pasta do 37 existir) ─────
const PIL = { BBAS3: 'pareceres/revisao_metodologia_2027-01/37_piloto_BBAS3_release.json', HGLG11: 'pareceres/revisao_metodologia_2027-01/37_piloto_HGLG11_release.json' };
function telaH() {
  const ctx = { window: {}, console }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(R('pagina_acao.js'), 'utf8'), ctx);
  const T = ctx.window.PaginaAcao._t, sheets = [];
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  T.ini({ nf: (x, d = 2) => Number(x).toFixed(d).replace('.', ','), brl: x => 'R$ ' + x, esc, S: { dados: { dataBase: '2026-12-29' } } });
  const H = { esc, linhaSVG: T.linhaSVG, barrasSVG: T.barrasSVG, tabelaNums: (cab, l) => `<details class="pa-nums"><table>${l.map(r => r.join('|')).join(';')}</table></details>`, donutSVG: () => '<svg class="donut"/>', sheet: Object.assign((t, h) => { sheets.push([t, h]); return { hidden: false, querySelector: () => null }; }, { tok: 1 }), navPush: null, KV: a => a._val, dataBase: () => '2026-12-29' };
  return { H, sheets, ctxw: ctx };
}
for (const T of ['BBAS3', 'HGLG11']) {
  test(`piloto ${T}: capa, destaques com variação, seções numeradas, gráfico com fonte embaixo, veredito do Comitê`, { skip: !existe(PIL[T]) }, () => {
    const { H, sheets } = telaH(), an = Object.assign(J('analises/' + T + '.json'), J(PIL[T]));
    const val = J('carteira_dados.json').ativos.find(a => a.ticker === T).val;
    const ctx = { a: { ticker: T, _val: val }, f: J('fundamentos/' + T + '.json'), cl: J('cotacoes_longas.json'), ev: J('proventos_eventos.json'), an };
    const h = C.html(ctx, H);
    assert.ok(h && h.includes('rel-dest') && h.includes('rel-sec') && h.includes('①') && h.includes('Texto corrido'));
    assert.match(h, /do Comitê/); assert.match(h, /Fonte: /); assert.match(h, /<svg/);
    assert.ok(!/undefined|NaN/.test(h), 'nenhum undefined/NaN na tela');
    if (T === 'BBAS3') { assert.match(h, /−59,1%/); assert.match(h, /−56,1%/); assert.match(h, /página a conferir/); assert.ok(!/ lair/.test(h)); }
    if (T === 'HGLG11') { assert.match(h, /\+22,2%/); assert.match(h, /−0,45 p\.p\./); assert.ok(h.includes('pa-bar'), 'barras horizontais dos locatários'); }
    C.clique(ctx, H, { dataset: { parel: 'card', i: '0' } }); assert.strictEqual(sheets.length, 1); assert.match(sheets[0][1], /A conta:|Leitura do indicador/);
  });
}
test('gancho em pagina_acao.js: com bloco release usa o módulo; sem ele (ou sem módulo) cai na tela antiga', () => {
  const { H, ctxw } = telaH(), T = ctxw.window.PaginaAcao._t;
  assert.strictEqual(T.tentaRelease({ an: { conversa: {} }, a: { ticker: 'X' } }), null);                  // sem release
  assert.strictEqual(T.tentaRelease({ an: { release: {} }, a: { ticker: 'X' } }), null);                   // módulo ainda não carregado
  ctxw.window.ConversaRelease = { html: () => '<i>ok</i>' }; assert.strictEqual(T.tentaRelease({ an: { release: {} }, a: { ticker: 'X' } }), '<i>ok</i>');
  ctxw.window.ConversaRelease = { html: () => { throw new Error('quebrou'); } }; assert.strictEqual(T.tentaRelease({ an: { release: {} }, a: { ticker: 'X' } }), null);   // erro ⇒ tela antiga
});

test('sentido só liga a cor com aprovação do dono (H.usarSentido); barras-horizontais filtram lista mista e tiram o "Outros" do ranking', { skip: !existe(PIL.HGLG11) }, () => {
  const { H } = telaH(), an = Object.assign(J('analises/HGLG11.json'), J(PIL.HGLG11));
  const ctx = { a: { ticker: 'HGLG11', _val: {} }, f: J('fundamentos/HGLG11.json'), cl: J('cotacoes_longas.json'), ev: J('proventos_eventos.json'), an };
  const h = C.html(ctx, H);
  assert.ok(!/rel-var (bom|ruim)/.test(h), 'sem aprovação do dono tudo fica cinza');
  const on = C.html(ctx, Object.assign({}, H, { usarSentido: true }));
  assert.match(on, /rel-var (bom|ruim)/, 'com aprovação a cor segue o sentido');
  assert.ok(!/>Outros \(demais/.test(h), '"Outros" sai do ranking'); assert.ok(!/undefined/.test(h));
  const r = C.validar(an.release, { ticker: 'HGLG11', f: ctx.f, cl: ctx.cl, ev: ctx.ev, an, dataBase: '2026-12-29' });
  assert.ok(!r.avisos.some(a => /sem o campo/.test(a)), 'lista mista filtrada de propósito não avisa');
});
