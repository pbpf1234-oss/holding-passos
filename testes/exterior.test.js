'use strict';
// Exterior por dentro dos ETFs: exterior_composicao.json (exterior.js) e a soma pela carteira (exterior_carteira.js).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const X = require('../exterior.js');
const Ext = require('../exterior_carteira.js');

const RAIZ = path.join(__dirname, '..');
const ARQ = path.join(RAIZ, 'exterior_composicao.json');
const bruto = fs.readFileSync(ARQ);
const comp = JSON.parse(bruto.toString('utf8'));
const GRUPOS = ['EUA', 'Desenvolvidos', 'Emergentes', 'Ouro', 'Outros'];

test('[EX-01] arquivo existe, UTF-8 sem BOM, < 700 KB e com as chaves esperadas', () => {
  assert.ok(!(bruto[0] === 0xef && bruto[1] === 0xbb && bruto[2] === 0xbf), 'sem BOM');
  assert.ok(bruto.length < 700 * 1024, `tamanho ${bruto.length}`);
  for (const k of ['versao', 'classificacao', 'etfs', 'paises', 'logos']) assert.ok(k in comp, k);
  assert.ok(!Number.isNaN(Date.parse(comp.versao)));
  assert.match(comp.classificacao, /MSCI/);
});

test('[EX-02] os 5 ETFs internacionais estao no arquivo, com fonte, data e tipo', () => {
  for (const tk of ['MUND11', 'GPUS11', 'GOLD11', 'SPHQ', 'VOO']) {
    const e = comp.etfs[tk];
    assert.ok(e, tk);
    assert.match(e.fonte, /^https:\/\//, tk + ' fonte');
    assert.match(e.data, /^\d{4}-\d{2}-\d{2}$/, tk + ' data');
    assert.ok(['acoes', 'ouro'].includes(e.tipo), tk + ' tipo');
  }
  assert.equal(comp.etfs.GOLD11.tipo, 'ouro');
  assert.deepStrictEqual(comp.etfs.GOLD11.paises, { OURO: 100 });
  assert.match(comp.etfs.MUND11.subjacente, /IE000VAHT5T0/);
  assert.match(comp.etfs.GPUS11.subjacente, /VUAA/);
});

test('[EX-03] paises de cada ETF somam 100 (+-0,2) e nao ha peso negativo', () => {
  for (const [tk, e] of Object.entries(comp.etfs)) {
    const v = Object.values(e.paises);
    const s = v.reduce((a, b) => a + b, 0);
    assert.ok(Math.abs(s - 100) <= 0.2, `${tk} soma ${s}`);
    assert.ok(v.every(x => x > 0), tk + ' negativo/zero');
  }
});

test('[EX-04] todo pais presente (paises e empresas) tem nome e grupo valido; EUA, Japao e Taiwan nos grupos certos', () => {
  for (const [tk, e] of Object.entries(comp.etfs)) {
    for (const cc of Object.keys(e.paises)) {
      const p = comp.paises[cc];
      assert.ok(p && p.nome && GRUPOS.includes(p.grupo), `${tk}: pais ${cc}`);
    }
    for (const x of e.empresas) assert.ok(comp.paises[x.pais] && GRUPOS.includes(comp.paises[x.pais].grupo), `${tk}: empresa ${x.k} pais ${x.pais}`);
  }
  assert.equal(comp.paises.US.grupo, 'EUA');
  if (comp.paises.JP) assert.equal(comp.paises.JP.grupo, 'Desenvolvidos');
  if (comp.paises.TW) assert.equal(comp.paises.TW.grupo, 'Emergentes');
  if (comp.paises.KR) assert.equal(comp.paises.KR.grupo, 'Emergentes'); // MSCI (a FTSE chama de desenvolvido)
  assert.equal(comp.paises.OURO.grupo, 'Ouro');
  assert.equal(X.infoPais('GR').grupo, 'Emergentes'); // MSCI so promove a Grecia em maio/2027
  assert.equal(X.infoPais('VN').msci, 'Fronteira');
});

test('[EX-05] empresas: sem k repetido no ETF, pesos > 0 em ordem decrescente, cobertura = soma dos pesos', () => {
  for (const [tk, e] of Object.entries(comp.etfs)) {
    const ks = e.empresas.map(x => x.k);
    assert.equal(new Set(ks).size, ks.length, tk + ' k repetido');
    for (let i = 0; i < e.empresas.length; i++) {
      const x = e.empresas[i];
      assert.ok(x.peso > 0 && x.k && x.nome, `${tk} ${x.k}`);
      if (i) assert.ok(e.empresas[i - 1].peso >= x.peso, `${tk}: ${e.empresas[i - 1].k} < ${x.k}`);
    }
    const s = e.empresas.reduce((a, x) => a + x.peso, 0);
    if (e.tipo === 'acoes') assert.ok(Math.abs(s - e.cobertura) <= 0.05, `${tk} cobertura ${e.cobertura} x soma ${s}`);
    assert.ok(e.cobertura <= 100.01);
    if (e.tipo === 'acoes') assert.ok(e.empresas.length >= 50 && e.nEmpresas >= e.empresas.length, tk + ' lista curta');
  }
});

test('[EX-06] classes de acao fundidas: uma Alphabet e uma Berkshire por ETF; Samsung/Tencent/TSMC no MUND11 como emergentes', () => {
  for (const tk of ['MUND11', 'GPUS11', 'VOO']) {
    const e = comp.etfs[tk];
    assert.equal(e.empresas.filter(x => /ALPHABET/.test(x.k)).length, 1, tk + ' Alphabet');
    assert.equal(e.empresas.filter(x => /BERKSHIRE/.test(x.k)).length, 1, tk + ' Berkshire');
    assert.ok(!e.empresas.some(x => x.tk === 'GOOG'), tk + ' GOOG separado');
  }
  const m = comp.etfs.MUND11.empresas, porK = k => m.find(x => x.k === k);
  assert.equal(porK('SAMSUNG_ELECTRONICS').pais, 'KR');
  assert.equal(porK('TENCENT').pais, 'CN');
  assert.equal(porK('TAIWAN_SEMICONDUCTOR_MANUFACTURING').pais, 'TW');
});

test('[EX-07] logos apontam para arquivos de imagem existentes em logos/ext', () => {
  for (const [k, p] of Object.entries(comp.logos)) {
    assert.match(p, /^logos\/ext\/[A-Z0-9_]+\.(png|svg|webp)$/, k);
    const b = fs.readFileSync(path.join(RAIZ, p));
    const ok = (b[0] === 0x89 && b[1] === 0x50) || b.slice(0, 4).toString() === 'RIFF' || /<svg/i.test(b.slice(0, 400).toString());
    assert.ok(ok && b.length > 300, k + ' nao e imagem');
  }
});

test('[EX-08] chaves de empresa: classes e sufixos somem; nomes ficam legiveis', () => {
  assert.equal(X.chaveEmpresa('Alphabet Inc. Class A'), 'ALPHABET');
  assert.equal(X.chaveEmpresa('Alphabet Inc'), 'ALPHABET');
  assert.equal(X.chaveEmpresa('Eli Lilly & Co'), 'ELI_LILLY');
  assert.equal(X.chaveEmpresa('Procter & Gamble Co/The'), 'PROCTER_AND_GAMBLE');
  assert.equal(X.chaveEmpresa('Samsung Electronics Co Ltd'), 'SAMSUNG_ELECTRONICS');
  assert.equal(X.nomeExibicao('JPMorgan Chase & Co'), 'JPMorgan Chase');
  assert.equal(X.nomeExibicao('Toronto-Dominion Bank/The'), 'Toronto-Dominion Bank');
  assert.equal(X.normTicker('BRK/B'), 'BRK.B');
  assert.equal(X.normTicker('BRK B'), 'BRK.B');
});

test('[EX-09] montarEtf: paises fecham 100 com caixa em OUTROS e classes viram uma empresa', () => {
  const e = X.montarEtf({ nome: 't' }, [
    { nome: 'Alphabet Inc', ticker: 'GOOGL', pais: 'US', peso: 3 },
    { nome: 'Alphabet Inc', ticker: 'GOOG', pais: 'US', peso: 2 },
    { nome: 'Toyota Motor Corp', ticker: '7203', pais: 'JP', peso: 4 },
  ], { US: 60, JP: 40 }, {});
  // acoes = 9% do fundo ficticio: o resto e caixa
  assert.equal(e.paises.US, 5.4);
  assert.equal(e.paises.JP, 3.6);
  assert.equal(e.paises.OUTROS, 91);
  assert.deepStrictEqual(e.empresas.map(x => [x.k, x.tk, x.peso]), [['ALPHABET', 'GOOGL', 5], ['TOYOTA_MOTOR', '7203', 4]]);
});

test('[EX-10] agregar: grupos somam o total da carteira; ouro e ETF sem composicao separados', () => {
  const c = {
    etfs: {
      AAA: { paises: { US: 60, JP: 30, TW: 9, OUTROS: 1 }, empresas: [{ k: 'APPLE', tk: 'AAPL', nome: 'Apple', pais: 'US', peso: 5 }, { k: 'TSMC', tk: '2330', nome: 'TSMC', pais: 'TW', peso: 2 }] },
      BBB: { paises: { US: 100 }, empresas: [{ k: 'APPLE', tk: 'AAPL', nome: 'Apple', pais: 'US', peso: 10 }] },
      OUR: { paises: { OURO: 100 }, empresas: [] },
    },
    paises: { US: { nome: 'Estados Unidos', grupo: 'EUA' }, JP: { nome: 'Japão', grupo: 'Desenvolvidos' }, TW: { nome: 'Taiwan', grupo: 'Emergentes' }, OUTROS: { nome: 'Caixa', grupo: 'Outros' }, OURO: { nome: 'Ouro', grupo: 'Ouro' } },
    logos: { APPLE: 'logos/ext/APPLE.png' },
  };
  const r = Ext.agregar(c, [{ ticker: 'AAA', valor: 100 }, { ticker: 'BBB', valor: 50 }, { ticker: 'OUR', valor: 30 }, { ticker: 'ZZZ', valor: 20 }]);
  assert.equal(r.total, 200);
  const soma = Object.values(r.grupos).reduce((s, g) => s + g.valor, 0);
  assert.ok(Math.abs(soma - 200) < 0.02);
  assert.equal(r.grupos.EUA.valor, 110);
  assert.equal(r.grupos.EUA.pct, 55);
  assert.equal(r.grupos.Desenvolvidos.valor, 30);
  assert.equal(r.grupos.Emergentes.valor, 9);
  assert.equal(r.grupos.Ouro.valor, 30);
  assert.equal(r.grupos.Outros.valor, 21);
  assert.deepStrictEqual(r.grupos.EUA.empresas[0], { k: 'APPLE', tk: 'AAPL', nome: 'Apple', pais: 'US', valor: 10, pct: 5, pctGrupo: 9.09, logo: 'logos/ext/APPLE.png' });
  assert.equal(r.grupos.Emergentes.empresas[0].k, 'TSMC');
  assert.equal(r.etfs.find(e => e.ticker === 'ZZZ').semComposicao, true);
});

test('[EX-11] agregar com o arquivo real: grupos fecham 100% do bloco', () => {
  const r = Ext.agregar(comp, [{ ticker: 'MUND11', valor: 600 }, { ticker: 'GPUS11', valor: 120 }, { ticker: 'GOLD11', valor: 100 }, { ticker: 'SPHQ', valor: 300 }, { ticker: 'VOO', valor: 140 }]);
  const pct = Object.values(r.grupos).reduce((s, g) => s + g.pct, 0);
  assert.ok(Math.abs(pct - 100) < 0.1, String(pct));
  for (const n of ['EUA', 'Desenvolvidos', 'Emergentes']) assert.ok(r.grupos[n].empresas.length === 30, n);
  assert.equal(r.grupos.Ouro.pct, r2(100 / 1260 * 100));
});
function r2(x) { return Math.round(x * 100) / 100; }

// ---------- setores (pedido do dono, 29/12/2026): GICS da carteira oficial da gestora, ICB ao lado ----------
test('[EX-13] setores: cada ETF fecha 100%, com "sem setor na fonte" e caixa em grupos proprios; ouro a parte', () => {
  for (const [tk, e] of Object.entries(comp.etfs)) {
    const soma = Object.values(e.setores).reduce((a, b) => a + b, 0);
    assert.ok(Math.abs(soma - 100) <= 0.01, `${tk} setores somam ${soma}`);
    assert.ok(Object.values(e.setores).every(v => v > 0), tk);
    assert.ok(e.classificacaoSetor || e.tipo === 'ouro', tk + ' sem nome da classificacao');
  }
  assert.deepStrictEqual(comp.etfs.GOLD11.setores, { Ouro: 100 });
  for (const tk of ['MUND11', 'GPUS11', 'VOO', 'SPHQ']) {
    const e = comp.etfs[tk];
    const sem = e.setores[X.SEM_SETOR] || 0, cx = e.setores[X.OUTROS_SETOR] || 0;
    assert.ok(Math.abs(e.coberturaSetor - (100 - sem - cx)) <= 0.01, tk + ' coberturaSetor');
    assert.ok(e.coberturaSetor >= 95, `${tk} cobertura de setor ${e.coberturaSetor}`);
    assert.match(e.classificacaoSetor.sistema, /GICS/);
  }
});

test('[EX-14] empresas: setor so da fonte (string ou null); mesmo setor GICS (11) nas listas; grupos de industria somam o setor', () => {
  const GICS = new Set(['Energy', 'Materials', 'Industrials', 'Consumer Discretionary', 'Consumer Staples', 'Health Care', 'Financials',
    'Information Technology', 'Communication Services', 'Utilities', 'Real Estate']);
  for (const [tk, e] of Object.entries(comp.etfs)) {
    for (const x of e.empresas) {
      assert.ok('setor' in x && 'grupoInd' in x && 'industria' in x && 'icbSetor' in x, `${tk} ${x.k} sem campos de setor`);
      assert.ok(x.setor === null || GICS.has(x.setor), `${tk} ${x.k} setor ${x.setor}`);
      if (!x.setor) assert.equal(x.grupoInd, null, `${tk} ${x.k}: industria sem setor`);
    }
    for (const s of Object.keys(e.setores)) assert.ok(GICS.has(s) || [X.SEM_SETOR, X.OUTROS_SETOR, 'Ouro'].includes(s), `${tk} setor ${s}`);
    const porSetor = {};
    for (const [k, v] of Object.entries(e.gruposInd)) { const [s] = k.split(' | '); porSetor[s] = (porSetor[s] || 0) + v; }
    for (const [s, v] of Object.entries(porSetor)) assert.ok(Math.abs(v - e.setores[s]) <= 0.05, `${tk} ${s}: grupos ${v} x setor ${e.setores[s]}`);
  }
  const nvda = comp.etfs.GPUS11.empresas.find(x => x.k === 'NVIDIA');
  assert.equal(nvda.setor, 'Information Technology');
  assert.equal(nvda.grupoInd, 'Semiconductors & Semiconductor Equipment');
});

test('[EX-15] somarSetores: setor ausente vai para "sem setor", caixa fecha 100, sem adivinhar', () => {
  const r = X.somarSetores([
    { peso: 50, setor: 'Energy', grupoInd: 'Energy' }, { peso: 30, setor: null, grupoInd: null }, { peso: 10, setor: 'Utilities', grupoInd: 'Utilities' },
  ], 90);
  assert.deepStrictEqual(r.setores, { Energy: 50, [X.SEM_SETOR]: 30, Utilities: 10, [X.OUTROS_SETOR]: 10 });
  assert.deepStrictEqual(r.gruposInd, { 'Energy | Energy': 50, 'Utilities | Utilities': 10 });
});
