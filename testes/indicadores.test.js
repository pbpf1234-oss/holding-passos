'use strict';
// Indicadores (indicadores.js): cálculo nosso a partir de documento oficial. Fixtures sintéticas + conferência dos arquivos gerados.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const I = require('../indicadores.js');
const R = p => path.join(__dirname, '..', p);
const J = p => JSON.parse(fs.readFileSync(R(p), 'utf8'));
const c = (v, f) => ({ v, f: f || 'calculado: teste' });
const faixas = J('indicadores_faixas.json').faixas;
const achar = (j, id) => j.itens.find(x => x.id === id);

function fundInd(over) {
  const anos = [2020, 2021, 2022, 2023, 2024, 2025].map((ano, i) => ({ ano, receita: c(1000e6 * (1 + i * 0.2)), lucroControladores: c(100e6 * (1 + i * 0.1)), roe: c(0.16 + i * 0.01) }));
  const ttm = { dtFim: '2026-09-30', receita: c(2000e6, 'itr_cia_aberta_2026.zip > x.csv · conta 3.01 (Receita) · entregue em 2026-11-10'), lucroBruto: c(800e6), ebit: c(400e6), ebitda: c(500e6), lucroControladores: c(200e6), patrimonioControladores: c(1000e6), patrimonioConsolidado: c(1100e6), patrimonioNaoControladores: c(100e6),
    dividaBruta: c(900e6), caixa: c(400e6), dividaLiquida: c(500e6), divLiqEbitda: c(1), roe: c(0.2), roic: c(0.15, 'calculado: EBIT x (1 - 34%) / capital'), lpa: c(2), vpa: c(10), acoes: { on: 100e6, pn: 0, total: 100e6, tesouraria: 0, f: 'x' },
    margens: { bruta: c(0.4), ebit: c(0.2), ebitda: c(0.25), liquida: c(0.11), liquidaControladores: c(0.10) } };
  return Object.assign({ ticker: 'TSTE3', tipo: 'industrial', anos, ttm }, over || {});
}
const ent = (o) => Object.assign({ ticker: 'TSTE3', classe: 'acoes', tipo: 'industrial', f: fundInd(), eventos: [], precoBase: { preco: 20, data: '2026-12-29' }, circ: { ativo: c(600e6), passivo: c(300e6) }, faixas, dComite: null }, o || {});

test('P/L, P/VP, EV e DY saem da cotação e das contas da CVM, com a conta escrita', () => {
  const ev = [{ ticker: 'TSTE3', situacao: 'aprovado', dataCom: '2026-06-01', valor: 0.5, tipoFonte: 'DIVIDENDO' }, { ticker: 'TSTE3', situacao: 'aprovado', dataCom: '2026-11-01', valor: 0.5, tipoFonte: 'JCP' }, { ticker: 'TSTE3', situacao: 'aprovado', dataCom: '2025-01-01', valor: 9, tipoFonte: 'DIVIDENDO' }];
  const j = I.gerar(ent({ eventos: ev }));
  assert.strictEqual(achar(j, 'pl').valor, 10);                       // 20 / 2
  assert.strictEqual(achar(j, 'pvp').valor, 2);                       // 20 / 10
  assert.strictEqual(achar(j, 'dy12').valor, 5);                      // 1,00 / 20 (o de 2025 fica fora da janela)
  assert.strictEqual(achar(j, 'payout').valor, 50);                   // 1,00 / 2
  const evx = achar(j, 'evEbitda');                                   // mercado 20 x 100mi = 2.000mi + dívida 500mi + NCI 100mi = 2.600mi / 500mi
  assert.strictEqual(evx.valor, 5.2); assert.match(evx.conta, /EV R\$ 2,60 bi/);
  assert.strictEqual(achar(j, 'evEbit').valor, 6.5);
  assert.ok(achar(j, 'pl').conta.includes('20,00') && achar(j, 'pl').insumos.length >= 2);
  assert.strictEqual(achar(j, 'liqCorrente').valor, 2);
});

test('banco: EBITDA, EV e dívida são "não se aplica" (diferente de "sem dado"); Basileia sem fonte fica "sem dado" com onde procurou', () => {
  const j = I.gerar(ent({ tipo: 'banco', f: fundInd({ tipo: 'banco' }) }));
  for (const id of ['evEbitda', 'evEbit', 'divEbitda', 'divLiq', 'liqCorrente', 'mEbitda', 'roic']) assert.strictEqual(achar(j, id).leitura, 'naoSeAplica', id);
  const b = achar(j, 'basileia'); assert.strictEqual(b.leitura, 'semDado'); assert.ok(b.naoInforma.procurei.length > 20);
  assert.strictEqual(achar(j, 'pl').leitura, 'bom');                   // P/L 10 < 15 (faixa da casa, com fonte)
});

test('eficiência do banco: conta da DRE da CVM e rótulo de que não é o índice do release', () => {
  const b = { pessoal: c(-20e9), adm: c(-10e9), resBruto: c(70e9), servicos: c(30e9), provisao: c(-35e9) };
  const j = I.gerar(ent({ tipo: 'banco', f: fundInd({ tipo: 'banco' }), banco: b }));
  assert.strictEqual(achar(j, 'eficiencia').valor, 30);               // 30 / 100
  assert.match(achar(j, 'eficiencia').conta, /não é o índice que o banco publica/);
  assert.strictEqual(achar(j, 'custoCredito').valor, 50);             // 35 / 70
  assert.strictEqual(achar(j, 'eficiencia').leitura, 'semRef');       // sem faixa para a versão simplificada
});

test('bom/atenção/ruim só existe com faixa que tem fonte; sem fonte vira "sem referência"', () => {
  const sem = JSON.parse(JSON.stringify(faixas)); sem.pl[0].fonte = '';
  assert.strictEqual(achar(I.gerar(ent({ faixas: sem })), 'pl').leitura, 'semRef');
  const com = achar(I.gerar(ent()), 'pl'); assert.strictEqual(com.leitura, 'bom'); assert.ok(com.faixa.fonte.includes('03_DIAGRAMA_CERRADO'));
  assert.strictEqual(I.ler(null, null), 'semDado'); assert.strictEqual(I.ler(3, { bom: { op: '<', v: 2 }, ruim: { op: '>', v: 5 } }), 'atencao');
});

test('CAGR de 5 anos: lucro ou receita zero/negativo num extremo não tem taxa', () => {
  const f = fundInd(); f.anos[0].lucroControladores = c(-50e6);
  const j = I.gerar(ent({ f }));
  assert.strictEqual(achar(j, 'cagrLucro').valor, null); assert.strictEqual(achar(j, 'cagrLucro').leitura, 'semDado');
  assert.ok(Math.abs(achar(j, 'cagrReceita').valor - (Math.pow(2000 / 1000, 1 / 5) - 1) * 100) < 0.05);
});

test('dividendo: base de proventos muito diferente do Comitê não é exibida (base incompleta)', () => {
  const ev = [{ ticker: 'TSTE3', situacao: 'aprovado', dataCom: '2026-06-01', valor: 0.4, tipoFonte: 'DIVIDENDO' }];
  const j = I.gerar(ent({ eventos: ev, dComite: 1.2 }));
  assert.strictEqual(achar(j, 'dy12').valor, null); assert.strictEqual(achar(j, 'dy12').leitura, 'semDado');
  assert.strictEqual(achar(j, 'dy12').valorAlternativo.valor, 2); assert.match(achar(j, 'dy12').conta, /Uma das duas está incompleta/);
  assert.strictEqual(achar(j, 'payout').valor, null);
  const ok = I.gerar(ent({ eventos: ev, dComite: 0.42 })); assert.strictEqual(achar(ok, 'dy12').valor, 2);   // dentro de 25%: mostra
});

test('precoDia refaz só os de cotação, com rótulo "de hoje", sem mexer nos de balanço nem no arquivo original', () => {
  const j = I.gerar(ent()), antes = JSON.stringify(j), d = I.precoDia(j, 40, '2027-01-04T13:05:00-03:00');
  assert.strictEqual(achar(d, 'pl').valor, 20); assert.strictEqual(achar(d, 'pvp').valor, 4);
  assert.match(achar(d, 'pl').origemPreco, /^de hoje/); assert.match(achar(j, 'pl').origemPreco, /base do Comitê/);
  assert.strictEqual(achar(d, 'roe12').valor, achar(j, 'roe12').valor); assert.strictEqual(JSON.stringify(j), antes);
  assert.strictEqual(achar(d, 'pl').leitura, 'atencao');              // 20 >= 15
  assert.strictEqual(I.precoDia(j, null), j);
});

test('FII: P/VP pela cotação, vacância da CVM, papel sem vacância ("não se aplica")', () => {
  const fii = { ticker: 'TSTF11', meses: [{ mes: '2026-11', vpCota: c(100), patrimonio: c(1e9), cotasEmitidas: c(10e6), cotistas: c(5000), valorAtivo: c(1.1e9) }],
    trimestres: [{ dtRef: '2026-09-30', resultadoLiquidoContabil: c(80e6), rendimentosDeclarados: c(100e6), vacanciaFisicaPonderada: c(0.04), nImoveis: c(5), areaTotalM2: c(1000), vencimentoContratos: c([{ faixa: 'Ate 3Meses', pctReceitaFii: 0.1 }, { faixa: '9a12Meses', pctReceitaFii: 0.05 }, { faixa: 'Acima 36Meses', pctReceitaFii: 0.6 }]) }],
    imoveis: [{ nome: 'A', pctReceitasFii: c(0.3), dtRef: '2026-09-30' }, { nome: 'B', pctReceitasFii: c(0.1) }] };
  const ev = Array.from({ length: 12 }, (_, i) => ({ ticker: 'TSTF11', situacao: 'aprovado', dataCom: `2026-${String(i + 1).padStart(2, '0')}-28`, valor: 1 }));
  const j = I.gerar({ ticker: 'TSTF11', classe: 'fiis', f: fii, eventos: ev, precoBase: { preco: 90, data: '2026-12-29' }, faixas });
  assert.strictEqual(achar(j, 'pvp').valor, 0.9); assert.strictEqual(achar(j, 'pvp').leitura, 'bom');
  assert.strictEqual(achar(j, 'dy12').valor, 13.3333);
  assert.strictEqual(achar(j, 'vacFisica').valor, 4); assert.strictEqual(achar(j, 'vacFisica').leitura, 'bom');
  assert.strictEqual(achar(j, 'cobertura').valor, 80);
  assert.strictEqual(achar(j, 'prazoContratos').valor, 15); assert.strictEqual(achar(j, 'concImovel').valor, 30);
  assert.strictEqual(achar(j, 'passivoAtivo').valor, 9.09);
  assert.strictEqual(achar(j, 'vacFin').leitura, 'semDado'); assert.strictEqual(achar(j, 'capRate').leitura, 'semDado');
  const p = I.gerar({ ticker: 'TSTF11', classe: 'fiis', papel: true, f: fii, eventos: ev, precoBase: { preco: 90, data: '2026-12-29' }, faixas });
  assert.strictEqual(achar(p, 'vacFisica').leitura, 'naoSeAplica'); assert.strictEqual(achar(p, 'ltv').leitura, 'semDado');
  assert.strictEqual(achar(I.precoDia(j, 110), 'pvp').valor, 1.1); assert.strictEqual(achar(I.precoDia(j, 110), 'pvp').leitura, 'atencao');
});

test('arquivos gerados: todo item tem leitura válida; número sem fonte não existe; WEGE3 bate com a CVM', () => {
  const VAL = new Set(['bom', 'atencao', 'ruim', 'semRef', 'semDado', 'naoSeAplica']);
  const dir = R('indicadores'); const arqs = fs.readdirSync(dir).filter(x => x.endsWith('.json'));
  assert.ok(arqs.length >= 30, 'ações e FIIs gerados');
  for (const a of arqs) for (const i of JSON.parse(fs.readFileSync(path.join(dir, a), 'utf8')).itens) {
    assert.ok(VAL.has(i.leitura), a + ' ' + i.id);
    if (i.valor != null) assert.ok(i.conta && (i.insumos.length || i.unidade === 'texto'), `${a} ${i.id}: valor sem conta/insumo`);
    if (i.leitura === 'semDado') assert.ok(i.naoInforma && i.naoInforma.procurei, `${a} ${i.id}: sem dado precisa dizer onde procurou`);
    if (['bom', 'atencao', 'ruim'].includes(i.leitura)) assert.ok(i.faixa && i.faixa.fonte, `${a} ${i.id}: leitura sem faixa com fonte`);
  }
  const w = JSON.parse(fs.readFileSync(path.join(dir, 'WEGE3.json'), 'utf8')), f = J('fundamentos/WEGE3.json');
  assert.ok(Math.abs(achar(w, 'roe12').valor - f.ttm.roe.v * 100) < 0.01);
  assert.ok(Math.abs(achar(w, 'mLiquida').valor - f.ttm.margens.liquidaControladores.v * 100) < 0.01);
});

// ───── tela: a aba Indicadores lê o arquivo e mostra chip com TEXTO e símbolo (não só cor), selo de cotação e folha com a conta ─────
const vm = require('vm');
function telaT() {
  const ctx = { window: {}, console }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(R('pagina_acao.js'), 'utf8'), ctx);
  const T = ctx.window.PaginaAcao._t; const abertas = [];
  T.ini({ nf: (v, d = 2) => Number(v).toFixed(d).replace('.', ','), brl: v => 'R$ ' + Number(v).toFixed(2).replace('.', ','), esc: s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;'), S: { dados: { dataBase: '2026-12-29' } }, sheet: (t, h) => { abertas.push([t, h]); return { hidden: false, querySelector: () => null }; } });
  return { T, abertas };
}
test('tela: chips com texto e símbolo, grupos, selo "de hoje" e folha com conta e documento', () => {
  const { T, abertas } = telaT(), ind = J('indicadores/WEGE3.json'), lib = I;
  const base = T.indicadoresHTML({ ind });
  assert.match(base, /✓ bom/); assert.match(base, /◌ sem referência/); assert.match(base, /Valuation/); assert.match(base, /preço-base do Comitê/);
  assert.match(base, /data-paind2="pl"/);
  const vivo = lib.precoDia(ind, 50, '2027-01-04T13:05:00-03:00'), html = T.indicadoresHTML({ ind, indVivo: vivo });
  assert.match(html, /de hoje 13:05/);
  T.folhaIndicador({ ind, indVivo: vivo, ex: { pl: { oQueE: 'Quantos anos de lucro.' } } }, 'pl');
  assert.match(abertas[0][1], /A conta:/); assert.match(abertas[0][1], /Quantos anos de lucro/); assert.match(abertas[0][1], /03_DIAGRAMA_CERRADO/); assert.match(abertas[0][1], /não é o valuation do Comitê/);
  const b = JSON.parse(fs.readFileSync(R('indicadores/BBAS3.json'), 'utf8'));
  T.folhaIndicador({ ind: b }, 'evEbitda'); assert.match(abertas[1][1], /Por que não se aplica/);
  T.folhaIndicador({ ind: b }, 'basileia'); assert.match(abertas[2][1], /procurei em/);
});
