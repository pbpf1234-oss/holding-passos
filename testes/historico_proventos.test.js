'use strict';
// Testes do historico_proventos.js: mapeamento de tipos, leiaute antigo/novo do Fundos.NET, deduplicacao por entrega mais nova e conferencia
// do proventos_historico.json gerado (fonte em todo evento, nada oficial sem tipo, Yahoo sempre marcado como nao oficial). Sem rede.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const H = require(path.join(R, 'historico_proventos.js'));

test('HP-01 tipos da B3 viram DIV/JCP/RENDIMENTO/AMORTIZACAO; extraordinario so quando a fonte diz', () => {
  assert.strictEqual(H.tipoB3('DIVIDENDO'), 'DIV'); assert.strictEqual(H.tipoB3('JRS CAP PROPRIO'), 'JCP');
  assert.strictEqual(H.tipoB3('RENDIMENTO'), 'RENDIMENTO'); assert.strictEqual(H.tipoB3('AMORTIZACAO'), 'AMORTIZACAO'); assert.strictEqual(H.tipoB3('RESTIT CAP'), 'OUTRO');
  assert.ok(H.ehExtra('Dividendo extraordinario')); assert.ok(!H.ehExtra('Anual/2025')); assert.ok(!H.ehExtra(null));
});
const ativo = { ticker: 'BTLG11', isin: 'BRBTLGCTF000' };
const xmlAntigo = (v, base, pg) => `<DadosEconomicoFinanceiros><DadosGerais><CodISINCota>BRBTLGCTF000</CodISINCota><CodNegociacaoCota>BTLG11</CodNegociacaoCota></DadosGerais><InformeRendimentos><Rendimento><DataBase>${base}</DataBase><DataPagamento>${pg}</DataPagamento><ValorProventoCota>${v}</ValorProventoCota><RendimentoIsentoIR>true</RendimentoIsentoIR></Rendimento><Amortizacao tipo=""/></InformeRendimentos></DadosEconomicoFinanceiros>`;
test('HP-02 leiaute antigo do Fundos.NET: le o rendimento; outro ISIN e ignorado; amortizacao vazia nao vira evento', () => {
  const e = H.eventosXmlAntigo(xmlAntigo('0.72', '2021-12-15', '2021-12-23'), ativo, { id: 247031 });
  assert.strictEqual(e.length, 1); assert.strictEqual(e[0].valor, 0.72); assert.strictEqual(e[0].dataCom, '2021-12-15'); assert.match(e[0].link, /id=247031/);
  assert.deepStrictEqual(H.eventosXmlAntigo(xmlAntigo('0.72', '2021-12-15', '2021-12-23').replace(/BRBTLGCTF000/, 'BROUTROCTF00').replace('BTLG11', 'OUTR11'), ativo, { id: 1 }), []);
});
test('HP-03 mesmo anuncio entregue duas vezes: fica a entrega mais nova; cancelado nao entra; antes de 2021 fica fora', () => {
  const docs = [{ id: 1, entrega: '10/01/2023 10:00', versao: 1, situacao: 'A' }, { id: 2, entrega: '12/01/2023 10:00', versao: 2, situacao: 'A' }, { id: 3, entrega: '05/01/2020 10:00', versao: 1, situacao: 'A' }];
  const xmls = new Map([[1, xmlAntigo('0.70', '2023-01-13', '2023-01-23')], [2, xmlAntigo('0.75', '2023-01-13', '2023-01-23')], [3, xmlAntigo('0.60', '2020-01-14', '2020-01-23')]]);
  const ev = H.eventosFundosNet(ativo, docs, xmls);
  assert.strictEqual(ev.length, 1); assert.strictEqual(ev[0].valor, 0.75); assert.strictEqual(ev[0].fonte.oficial, true); assert.strictEqual(ev[0].tipo, 'RENDIMENTO'); assert.strictEqual(ev[0].extraordinario, false);
});
test('HP-04 resumo por ano soma valores e marca ano com pista nao oficial', () => {
  const r = H.resumo([{ dataCom: '2024-01-10', valor: 1, fonte: { oficial: true } }, { dataCom: '2024-02-10', valor: 0.5, fonte: { oficial: true } }, { dataEx: '2023-05-02', dataCom: null, valor: 2, fonte: { oficial: false } }]);
  assert.deepStrictEqual(r['2024'], { eventos: 2, total: 1.5, oficial: true }); assert.strictEqual(r['2023'].oficial, false);
});
test('HP-05 proventos_historico.json: fonte e valor em todo evento, oficial tem tipo e data-com, Yahoo e pista, sem duplicata oficial, FIIs so oficiais', () => {
  const arq = path.join(R, 'proventos_historico.json'); if (!fs.existsSync(arq)) return;
  const d = JSON.parse(fs.readFileSync(arq, 'utf8')), dados = JSON.parse(fs.readFileSync(path.join(R, 'carteira_dados.json'), 'utf8').replace(/^﻿/, ''));
  for (const a of dados.ativos.filter(a => a.classe === 'acoes' || a.classe === 'fiis')) assert.ok(d.ativos[a.ticker], a.ticker + ' ausente do historico');
  assert.ok(d.totais.eventos > 500 && d.anoInicial === 2021);
  for (const [t, a] of Object.entries(d.ativos)) {
    const vistos = new Set();
    for (const e of a.eventos) {
      assert.ok(e.valor > 0 && e.fonte && typeof e.fonte.oficial === 'boolean' && /^https:/.test(e.fonte.link), `${t} evento sem fonte/valor`);
      assert.ok(Number((e.dataCom || e.dataEx).slice(0, 4)) >= 2021, `${t} antes de 2021`);
      if (e.fonte.oficial) {
        assert.ok(e.tipo && e.dataCom, `${t} oficial sem tipo/data-com`);
        const k = `${e.tipo}|${e.dataCom}|${e.valor}|${e.aprovadoEm || ''}`; if (a.classe === 'fiis') assert.ok(!vistos.has(k), `${t} duplicado ${k}`); vistos.add(k);
      } else { assert.strictEqual(e.tipo, null); assert.strictEqual(e.dataCom, null); assert.strictEqual(e.extraordinario, null); assert.match(e.fonte.nome, /nao oficial/); }
      if (a.classe === 'fiis') assert.ok(e.fonte.oficial, `${t} FII com pista nao oficial`);
    }
    for (const y of a.anosSemDado || []) assert.ok(!a.resumoPorAno[y], `${t} ${y} listado sem dado mas tem evento`);
  }
  assert.deepStrictEqual(d.semDado.map(x => x.ticker).sort(), ['GOLD11', 'GPUS11', 'MUND11']);
});
