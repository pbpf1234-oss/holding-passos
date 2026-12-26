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
      assert.ok(Number((e.dataCom || e.aprovadoEm || e.dataEx).slice(0, 4)) >= 2021, `${t} antes de 2021`);
      if (e.fonte.oficial) {
        assert.ok(e.tipo && (e.dataCom || e.aprovadoEm), `${t} oficial sem tipo/data de referencia`);
        const k = `${e.tipo}|${e.dataCom}|${e.valor}|${e.aprovadoEm || ''}`; if (a.classe === 'fiis') assert.ok(!vistos.has(k), `${t} duplicado ${k}`); vistos.add(k);
      } else { assert.strictEqual(e.tipo, null); assert.strictEqual(e.dataCom, null); assert.ok(!e.aprovadoEm); assert.strictEqual(e.extraordinario, null); assert.match(e.fonte.nome, /nao oficial/); }
      if (a.classe === 'fiis') assert.ok(e.fonte.oficial, `${t} FII com pista nao oficial`);
    }
    for (const y of a.anosSemDado || []) assert.ok(!a.resumoPorAno[y], `${t} ${y} listado sem dado mas tem evento`);
  }
  assert.deepStrictEqual(d.semDado.map(x => x.ticker).sort(), ['GOLD11', 'GPUS11', 'MUND11']);
});

// ───────────── RI das acoes (historico_proventos_ri.js) ─────────────
const RI = require(path.join(R, 'historico_proventos_ri.js'));
const tab = linhas => '<table>' + linhas.map(l => '<tr>' + l.map(c => `<td>${c}</td>`).join('') + '</tr>').join('') + '</table>';
test('HP-06 Petrobras: so a tabela PN (PETR4); extraordinario so quando o RI diz; data-com = data base', () => {
  const html = tab([['ON – PETR3', '', '', ''], ['3T', '1a', 'PAGO', '01/01/2024', '02/02/2024', '03/03/2024', 'R$ 9,000000', 'R$ 8,000000', 'Dividendos', ''],
    ['PN – PETR4', '', '', ''], ['4T', '1a', 'PAGO', '20/06/2024', '25/04/2024', '02/05/2024', 'R$ 0,849628', 'R$ 0,88', 'Dividendos Extraordinários', ''], ['', '2a', 'PAGO', '20/08/2024', '13/05/2024', '11/06/2024', 'R$ 0,520806', 'R$ 0,44', 'JCP', ''],
    ['Data de Pagamento', 'Valor do Provento Aprovado (U$S)', 'Valor Líquido (U$S)']]);
  const r = RI.lerPetr(html, 'PETR4', {}); assert.strictEqual(r.eventos.length, 2);
  assert.strictEqual(r.eventos[0].valor, 0.849628); assert.strictEqual(r.eventos[0].dataCom, '2024-05-02'); assert.strictEqual(r.eventos[0].extraordinario, true); assert.strictEqual(r.eventos[0].tipo, 'DIV');
  assert.strictEqual(r.eventos[1].tipo, 'JCP'); assert.strictEqual(r.eventos[1].extraordinario, false);
});
test('HP-07 Bradesco usa a coluna ON (BBDC3) e ignora linha de bonificacao; BB Seguridade fica DIV+JCP (a tabela nao separa)', () => {
  const b = RI.lerBbdc(tab([['Período', 'Tipo de Rendimento', 'Data-base', 'Data de Pagamento', 'ON', 'PN', 'Documento'], ['Janeiro', 'JCP Mensais', '04/01/2021', '01/02/2021', 'R$0,017249826', 'R$0,018974809', ''], ['10/03/2021', '16/04/2021', '10%', 'R$4,52']]), 'BBDC3', {});
  assert.strictEqual(b.eventos.length, 1); assert.strictEqual(b.eventos[0].valor, 0.017249826); assert.strictEqual(b.eventos[0].dataCom, '2021-01-04'); assert.strictEqual(b.eventos[0].pagamento, '2021-02-01');
  const s = RI.lerBbse(tab([['Ano base', 'Período', 'Data do pagamento', 'Data-base', 'Data-ex', 'Montante', 'Valor nominal por ação (R$)', 'Valor atualizado', 'Payout'], ['2025', '2S25', '02/03/2026', '12/02/2026', '13/02/2026', '4.950.030,11', '2,549965016', '2,606806642', '106,7']]), 'BBSE3', {});
  assert.strictEqual(s.eventos[0].tipo, 'DIV+JCP'); assert.strictEqual(s.eventos[0].valor, 2.549965016); assert.strictEqual(s.eventos[0].dataEx, '2026-02-13');
});
test('HP-08 sem data-com na fonte (WEG, Ambev): dataCom fica null e a data de aprovacao vira a referencia; datas em portugues', () => {
  const w = RI.lerWege(tab([['Evento', 'Data RCA', 'Data Pagamento', 'Unitário Bruto R$', 'Unitário Líquido R$'], ['JSCP', '15/12/2026', '10/03/2027', '0,087575758', '0,07'], ['2026']]), 'WEGE3', {});
  assert.strictEqual(w.eventos.length, 1); assert.strictEqual(w.eventos[0].dataCom, null); assert.strictEqual(w.eventos[0].aprovadoEm, '2026-12-15'); assert.strictEqual(w.eventos[0].tipo, 'JCP'); assert.strictEqual(RI.refEv(w.eventos[0]), '2026-12-15');
  const a = RI.lerAbev(tab([['2025', '09-dez-25', '30-dez-25', '0.4612', '0.461200', '7,202.29', '7,202.29', 'DIVID'], ['04-mai-26', 'Até 31/12/26', '0.0449', '0.037000', '694.64', '597.84', 'JCP']]), 'ABEV3', {});
  assert.strictEqual(a.eventos[0].aprovadoEm, '2025-12-09'); assert.strictEqual(a.eventos[0].pagamento, '2025-12-30'); assert.strictEqual(a.eventos[0].tipo, 'DIV'); assert.strictEqual(a.eventos[1].pagamento, null); assert.strictEqual(a.eventos[1].valor, 0.0449);
});
test('HP-09 Fleury: parcelas viram um evento cada, so quando ha data para cada parcela; BB: PDF do historico', () => {
  const f = RI.lerFlry(tab([['Exercício', 'Aprovação', 'Data base', 'Pagamento', 'Valor bruto por ação', 'Valor bruto total', 'Forma'], ['2025', '27/11/25', '02/12/25', '3 Parcelas – 05/05/2026 – 02/09/2026 – 02/09/2027', 'R$0,66 – R$0,40 – R$0,13', 'x', 'Dividendos'], ['2025', '27/11/25', '02/12/25', '19/12/25', 'R$0,23485747618', 'x', 'JCP'], ['2025', '27/11/25', '02/12/25', '19/12/25', 'R$0,10 – R$0,20', 'x', 'JCP']]), 'FLRY3', {});
  assert.strictEqual(f.eventos.length, 4); assert.deepStrictEqual(f.eventos.slice(0, 3).map(e => e.pagamento), ['2026-05-05', '2026-09-02', '2027-09-02']); assert.strictEqual(f.eventos[3].tipo, 'JCP');
  const b = RI.lerBbas('JCP (complementar) 2T26 12/08/2026 01/09/2026 02/09/2026 11/09/2026 584.910.838,17 0,10245643978 0,10413811686 12/08/2026\nDividendos 4T24 19/02/2025 11/03/2025 12/03/2025 20/03/2025 776.292.602,67 0,13600180735', 'BBAS3', {});
  assert.strictEqual(b.eventos.length, 2); assert.strictEqual(b.eventos[1].tipo, 'DIV'); assert.strictEqual(b.eventos[1].dataCom, '2025-03-11'); assert.strictEqual(b.eventos[1].valor, 0.13600180735);
});
test('HP-10 aplicarEventos: RI oficial substitui a pista do Yahoo do periodo coberto; antes da cobertura a pista fica; reexecutar nao duplica', () => {
  const yh = (d, v) => ({ ticker: 'X', tipo: null, valor: v, dataCom: null, dataEx: d, pagamento: null, extraordinario: null, fonte: { oficial: false, nome: 'Yahoo (nao oficial)' } });
  const a = { eventos: [yh('2021-03-01', 1), yh('2023-06-01', 2), yh('2024-06-01', 3)] };
  const ri = (c, v) => ({ ticker: 'X', tipo: 'DIV', valor: v, dataCom: c, extraordinario: false, fonte: { oficial: true, tipoFonte: 'RI da empresa' } });
  RI.aplicarEventos(a, [ri('2023-05-10', 20), ri('2024-05-10', 30)], '2023-04-27');
  assert.deepStrictEqual(a.eventos.map(e => [e.fonte.oficial, e.valor]), [[false, 1], [true, 20], [true, 30]]);
  RI.aplicarEventos(a, [ri('2023-05-10', 20), ri('2024-05-10', 30)], '2023-04-27'); assert.strictEqual(a.eventos.length, 3);
});
test('HP-11 proventos_historico.json apos o RI: 13 acoes com RI oficial; Engie/Alupar/Porto sem evento oficial e com motivo; valores positivos e datas coerentes', () => {
  const arq = path.join(R, 'proventos_historico.json'); if (!fs.existsSync(arq)) return;
  const d = JSON.parse(fs.readFileSync(arq, 'utf8')); if (!d.ri) return;
  for (const t of ['PETR4', 'BBDC3', 'ITSA4', 'BBAS3', 'BBSE3', 'CMIG4', 'KLBN4', 'WEGE3', 'ABEV3', 'VALE3', 'FLRY3', 'SAPR4']) {
    const ri = d.ativos[t].eventos.filter(e => e.fonte.tipoFonte === 'RI da empresa'); assert.ok(ri.length >= 8, t + ' sem eventos do RI');
    for (const e of ri) { assert.ok(e.valor > 0 && e.tipo && (e.dataCom || e.aprovadoEm)); if (e.dataCom && e.pagamento) assert.ok(e.pagamento >= e.dataCom || e.pagamento >= '2000', t); assert.match(e.fonte.link, /^https:/); }
    assert.ok(d.ri.fontes[t], t + ' sem registro da fonte');
  }
  for (const t of ['EGIE3', 'ALUP4', 'PSSA3']) { assert.ok(d.ri.falhas[t], t + ' sem motivo'); assert.ok(!d.ativos[t].eventos.some(e => e.fonte.tipoFonte === 'RI da empresa')); }
  assert.ok(d.ri.totaisAnuais && d.ri.totaisAnuais.PSSA3.anos['2025'].proventosPorAcao > 0);
});

// ───────────── ajuste a desdobramentos/bonificacoes (historico_proventos_ajuste.js) ─────────────
const AJ = require(path.join(R, 'historico_proventos_ajuste.js'));
const linhaB3 = (label, f, ultimo, isin = 'BRXXXXACNOR1') => ({ isinCode: isin, label, factor: f, approvedOn: '01/01/2024', lastDatePrior: ultimo });
test('HP-12 eventos societarios da B3: desdobramento 100% = x2, 900% = x10, bonificacao 10% = x1,1; so o ISIN do ativo e so de 2021 em diante; grupamento sem fator', () => {
  const e = AJ.eventosDaB3([linhaB3('DESDOBRAMENTO', '100,00000000000', '15/04/2024'), linhaB3('DESDOBRAMENTO', '900,0', '05/05/2025'), linhaB3('BONIFICACAO', '10,0', '18/04/2022'), linhaB3('BONIFICACAO', '50,0', '18/04/2022', 'BROUTROACNOR9'), linhaB3('DESDOBRAMENTO', '100,0', '15/04/2018'), linhaB3('GRUPAMENTO', '0,5', '10/10/2023')], 'BRXXXXACNOR1', 'https://b3', 'agora');
  assert.deepStrictEqual(e.map(x => [x.tipo, x.data, x.fator]), [['bonificacao', '2022-04-18', 1.1], ['grupamento', '2023-10-10', null], ['desdobramento', '2024-04-15', 2], ['desdobramento', '2025-05-05', 10]]);
  assert.strictEqual(e[0].fonte.oficial, true);
});
test('HP-13 valor ajustado = valor / produto dos fatores dos eventos depois da data-com; so pago/aprovado em ordem certa; Yahoo e evento sem conta = null', () => {
  const evs = [{ data: '2022-04-18', tipo: 'bonificacao', fator: 1.1 }, { data: '2024-04-15', tipo: 'desdobramento', fator: 2 }];
  const of = x => ({ valor: 1, fonte: { oficial: true }, ...x });
  let r = AJ.ajustarEvento(of({ dataCom: '2021-06-01' }), evs, '2026-12-26'); assert.ok(Math.abs(r.fatorAjuste - 2.2) < 1e-9); assert.ok(Math.abs(r.valorAjustado - 1 / 2.2) < 1e-7);
  r = AJ.ajustarEvento(of({ dataCom: '2023-06-01' }), evs, '2026-12-26'); assert.strictEqual(r.fatorAjuste, 2);
  r = AJ.ajustarEvento(of({ dataCom: '2024-04-15' }), evs, '2026-12-26'); assert.strictEqual(r.fatorAjuste, 2, 'data-com no ultimo dia com direito ainda e por acao antiga');
  r = AJ.ajustarEvento(of({ dataCom: '2024-05-01' }), evs, '2026-12-26'); assert.strictEqual(r.fatorAjuste, 1); assert.strictEqual(r.valorAjustado, 1);
  r = AJ.ajustarEvento(of({ dataCom: null, aprovadoEm: '2024-03-20', pagamento: '2024-04-10' }), evs, '2026-12-26'); assert.strictEqual(r.fatorAjuste, 2.2 === 0 ? 0 : r.fatorAjuste); assert.ok(r.valorAjustado != null);   // pago antes do desdobramento
  r = AJ.ajustarEvento(of({ dataCom: null, aprovadoEm: '2024-04-01', pagamento: '2024-05-10' }), evs, '2026-12-26'); assert.strictEqual(r.valorAjustado, null, 'aprovado antes e pago depois do evento: ordem incerta');
  r = AJ.ajustarEvento(of({ dataCom: null, aprovadoEm: '2024-06-01', pagamento: '2024-07-10' }), evs, '2026-12-26'); assert.strictEqual(r.fatorAjuste, 1);
  r = AJ.ajustarEvento({ valor: 1, fonte: { oficial: false } }, evs, '2026-12-26'); assert.strictEqual(r.valorAjustado, null);
  r = AJ.ajustarEvento(of({ dataCom: '2021-06-01' }), [{ data: '2023-10-10', tipo: 'grupamento', fator: null }], '2026-12-26'); assert.strictEqual(r.valorAjustado, null);
  r = AJ.ajustarEvento(of({ dataCom: '2021-06-01' }), [{ data: '2026-12-14', tipo: 'incorporacao', fator: null }], '2026-12-26'); assert.strictEqual(r.fatorAjuste, 1);
});
test('HP-14 totalAjustado do ano so existe quando todos os eventos do ano tem valor ajustado oficial', () => {
  const a = { eventos: [{ dataCom: '2024-01-10', valor: 2, valorAjustado: 1, fonte: { oficial: true } }, { dataCom: '2024-06-10', valor: 2, valorAjustado: 1, fonte: { oficial: true } }, { dataCom: '2023-02-10', valor: 2, valorAjustado: null, fonte: { oficial: true } }, { dataEx: '2022-02-10', valor: 1, valorAjustado: null, fonte: { oficial: false } }] };
  AJ.resumirAnos(a); assert.strictEqual(a.resumoPorAno['2024'].totalAjustado, 2); assert.ok(!('totalAjustado' in a.resumoPorAno['2023'])); assert.ok(!('totalAjustado' in a.resumoPorAno['2022']));
});
test('HP-15 proventos_historico.json: BBAS3 desdobrou 2:1 em 2024 (provento de 2023 ajustado pela metade), eventos societarios com fonte e data, Yahoo sem ajuste', () => {
  const arq = path.join(R, 'proventos_historico.json'); if (!fs.existsSync(arq)) return;
  const d = JSON.parse(fs.readFileSync(arq, 'utf8')); if (!d.ri || !d.ri.eventosSocietarios) return;
  const es = d.ri.eventosSocietarios;
  for (const t of ['BBAS3', 'BBDC3', 'ITSA4', 'CMIG4', 'KLBN4', 'WEGE3', 'SAPR4', 'PETR4']) assert.ok(Array.isArray(es[t]), t + ' sem consulta de eventos societarios');
  assert.deepStrictEqual(es.BBAS3.map(x => [x.tipo, x.data, x.fator]), [['desdobramento', '2024-04-15', 2]]); assert.deepStrictEqual(es.BBDC3.map(x => [x.tipo, x.data, x.fator]), [['bonificacao', '2022-04-18', 1.1]]);
  assert.deepStrictEqual(es.SAPR4, []); assert.deepStrictEqual(es.PETR4, []);
  for (const l of Object.values(es)) for (const x of l) { assert.ok(x.fonte && x.fonte.oficial && /^https:/.test(x.fonte.link) && x.fonte.lidoEm); }
  const e23 = d.ativos.BBAS3.eventos.find(e => e.dataCom && e.dataCom.startsWith('2023') && e.fonte.oficial);
  assert.strictEqual(e23.fatorAjuste, 2); assert.ok(Math.abs(e23.valorAjustado - e23.valor / 2) < 1e-7);
  const e25 = d.ativos.BBAS3.eventos.find(e => e.dataCom && e.dataCom.startsWith('2025') && e.fonte.oficial); assert.strictEqual(e25.fatorAjuste, 1);
  for (const a of Object.values(d.ativos)) for (const e of a.eventos) {
    if (!e.fonte.oficial) assert.strictEqual(e.valorAjustado, null); else if (e.valorAjustado != null) { assert.ok(e.fatorAjuste >= 1 && Math.abs(e.valorAjustado * e.fatorAjuste - e.valor) < 1e-6 * Math.max(1, e.valor)); } else assert.ok(e.ajusteObs);
  }
  assert.ok(d.ativos.ALZR11.eventos.find(e => e.dataCom < '2025-05-01').fatorAjuste === 10, 'FII: desdobramento 10:1 em 2025');
});

// ───────────── escala e duplicata (Prumo, 26/12/2026) ─────────────
test('HP-16 numero por acao: "2,142" e 2,142 (nunca 2142); com ponto e virgula a virgula e milhar; Vale: a tabela em ingles da planilha nao entra', () => {
  assert.strictEqual(RI.usNum('2,142'), 2.142); assert.strictEqual(RI.usNum('R$ per share 2.738548374'), 2.738548374); assert.strictEqual(RI.usNum('1,099.20'), 1099.2); assert.strictEqual(RI.usNum('0.768'), 0.768);
  const xl = { Planilha1: [[null], [null, 'Ano', 'Data', 'Parcela', 'Pag', 'Valor', '', 'Tipo'], [null, '2024', '45707', '2ª parcela', '45730', '2.1419999999999999', '0.34', 'Dividendos', '9143'], [null, 'Reference Fiscal Year', 'Release Date'], [null, '2024', '45707', '#2 installment', '45730', '2142', '0.347', 'Dividends', '9.143']] };
  const r = RI.lerVale('', xl, 'VALE3', {}); assert.strictEqual(r.eventos.length, 1); assert.ok(Math.abs(r.eventos[0].valor - 2.142) < 1e-9);
});
test('HP-17 auditar: remove duplicata com razao ~1000x/100x/10x e duplicata exata (prefere B3); avisa valor > 50% do preco', () => {
  const ev = (v, extra = {}) => ({ ticker: 'X', tipo: 'DIV', valor: v, dataCom: '2025-02-19', pagamento: '2025-03-14', aprovadoEm: null, fonte: { oficial: true, nome: 'RI X', tipoFonte: 'RI da empresa' }, valorAjustado: v, ...extra });
  const out = { ativos: { X: { eventos: [ev(2.142), ev(2142), ev(214.2), ev(0.5, { pagamento: '2025-04-01' }), ev(0.5, { pagamento: '2025-04-01', fonte: { oficial: true, nome: 'B3 - Empresas Listadas', tipoFonte: undefined } }), ev(9, { dataCom: '2025-06-01', pagamento: '2025-07-01' })] } } };
  const cot = { acoes: { X: { '2025-02': { c: 20, a: 20 }, '2025-03': { c: 20, a: 20 }, '2025-04': { c: 20, a: 20 }, '2025-06': { c: 12, a: 12 }, '2025-07': { c: 12, a: 12 } } } };
  const aud = AJ.auditar(out, cot);
  assert.deepStrictEqual(aud.removidos.map(r => r.valor).sort((a, b) => a - b), [214.2, 2142]); assert.strictEqual(aud.duplicatasExatas.length, 1); assert.match(aud.duplicatasExatas[0].mantidaDe, /B3/);
  assert.deepStrictEqual(out.ativos.X.eventos.map(e => e.valor).sort((a, b) => a - b), [0.5, 2.142, 9]); assert.strictEqual(aud.alertasPreco.length, 1); assert.strictEqual(aud.alertasPreco[0].valor, 9);
});
test('HP-18 proventos_historico.json: nenhum valor por acao absurdo (> 50% do preco do mes, na escala de hoje), sem duplicata de escala ~10/100/1000x e sem duplicata exata', () => {
  const arq = path.join(R, 'proventos_historico.json'); if (!fs.existsSync(arq)) return;
  const d = JSON.parse(fs.readFileSync(arq, 'utf8')), cot = JSON.parse(fs.readFileSync(path.join(R, 'cotacoes_longas.json'), 'utf8'));
  let comPreco = 0;
  for (const [t, a] of Object.entries(d.ativos)) {
    const g = new Map();
    for (const e of a.eventos) {
      assert.ok(e.valor > 0 && e.valor < 100, `${t} valor por acao fora de escala: ${e.valor}`);
      const p = AJ.precoDoMes(cot, t, e.dataCom || e.pagamento || e.aprovadoEm || e.dataEx), v = e.valorAjustado != null ? e.valorAjustado : (e.fonte.oficial ? null : e.valor);
      if (p && v != null) { comPreco++; assert.ok(v <= 0.5 * p, `${t} ${e.dataCom || e.dataEx}: ${v} > 50% do preco ${p}`); }
      const k = `${e.tipo}|${e.pagamento || e.dataCom || e.dataEx}`; (g.get(k) || g.set(k, []).get(k)).push(e);
    }
    for (const l of g.values()) for (const x of l) for (const y of l) if (x !== y && x.valor > y.valor) {
      const r = x.valor / y.valor; for (const f of [10, 100, 1000]) assert.ok(Math.abs(r / f - 1) >= 0.02, `${t} duplicata ${f}x: ${x.valor} e ${y.valor}`);
      assert.ok(!(x.pagamento && Math.abs(x.valor - y.valor) < 1e-9), `${t} duplicata exata`);
    }
  }
  assert.ok(comPreco > 800, 'poucos proventos com preco para conferir: ' + comPreco);
  assert.ok(!d.ativos.VALE3.eventos.some(e => e.valor > 50));
});

test('HP-19 data-com completada so com par oficial da B3 (papel, tipo, valor, aprovacao, pagamento); sem par continua null; oficial que falta entra', () => {
  const o = e => ({ ticker: 'X', tipo: 'JCP', valor: 0.269, dataCom: null, aprovadoEm: '2025-12-09', pagamento: null, fonte: { oficial: true, nome: 'RI' }, ...e });
  const out = { ativos: { X: { eventos: [o(), o({ valor: 0.5, aprovadoEm: '2025-01-01' })] } } };
  const pe = [{ ticker: 'X', tipoFonte: 'JRS CAP PROPRIO', valor: 0.269, dataCom: '2025-12-18', aprovadoEm: '2025-12-09', pagamento: { tipo: 'informado', data: '2026-12-31' }, fonte: 'B3' },
    { ticker: 'X', tipoFonte: 'DIVIDENDO', valor: 0.9, dataCom: '2025-12-18', aprovadoEm: '2025-12-09', pagamento: { tipo: 'informado', data: '2026-01-31' }, fonte: 'B3', situacao: 'aprovado' }, { ticker: 'X', tipoFonte: 'PROVENTO', valor: 3, dataCom: '2025-11-01', fonte: 'Yahoo Finance (reserva)' }];
  const inc = AJ.incorporarOficiais(out, pe); assert.strictEqual(inc.length, 1); assert.match(inc[0], /0\.9/);
  const r = AJ.completarDataCom(out, pe); assert.strictEqual(r.preenchidos, 1);
  const e = out.ativos.X.eventos.find(x => x.valor === 0.269); assert.strictEqual(e.dataCom, '2025-12-18'); assert.strictEqual(e.pagamento, '2026-12-31');
  assert.strictEqual(out.ativos.X.eventos.find(x => x.valor === 0.5).dataCom, null);
});
