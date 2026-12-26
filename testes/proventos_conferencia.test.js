'use strict';
// Conferencia de avisos de provento (comunicados/*.json) x eventos (proventos_eventos.json) + cadastro de avisos oficiais. Sem rede.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs'), os = require('os'), path = require('path');
const CF = require('../proventos_conferencia.js');
const CAD = require('../proventos_cadastrar.js');
const PC = require('../proventos_carteira.js');

const doc = (o) => ({ data: '2026-12-16', dataReferencia: '2026-12-16', categoria: 'Fato Relevante', tipo: '', especie: '', assunto: 'Pagamento de juros sobre o capital próprio complementares', protocolo: '1601458', versao: 1, url: 'https://x.com/1', ...o });
const evB3 = (o) => ({ ticker: 'BBDC3', tipo: 'JCP', valor: 0.0172, dataCom: '2026-12-01', aprovadoEm: '2025-12-18', pagamento: { tipo: 'informado', data: '2027-01-04' }, situacao: 'aprovado', ...o });
const ATIVOS = [{ ticker: 'BBDC3', classe: 'acoes', qtd: 5 }, { ticker: 'HGLG11', classe: 'fiis', qtd: 3 }, { ticker: 'XXXX3', classe: 'acoes', qtd: 0 }];
const conf = (comunicados, eventos, spec = {}, extra = {}) => CF.conferir({ comunicados, eventos, ativos: ATIVOS, spec, hoje: '2026-12-26', ...extra });

test('[CONF-01] BBDC3: Fato Relevante de JCP complementar sem evento correspondente e FALTA; com o evento cadastrado, fica coberto', () => {
  const com = { BBDC3: { documentos: [doc({}), doc({ categoria: 'Aviso aos Acionistas', tipo: 'Outros avisos', assunto: 'Dividendos/Juros sobre Capital Próprio', protocolo: '1601471' }), doc({ categoria: 'Relatório Proventos', assunto: '', data: '2026-12-18', protocolo: '1602534' })] } };
  const antes = conf(com, [evB3({})]);
  assert.deepEqual(antes.faltas.map(f => f.protocolo).sort(), ['1601458', '1601471', '1602534']);
  const evNovo = evB3({ dataCom: '2026-12-28', aprovadoEm: '2026-12-16', valor: 0.3327, anuncio: { protocolo: '1601458' } });
  const depois = conf(com, [evB3({}), evNovo]);
  assert.equal(depois.faltas.length, 0); assert.equal(depois.cobertos.length, 3);
});

test('[CONF-02] explicacao registrada (pendentes / semEventoEsperado) tira a falta; ativo sem posicao e documento velho nao contam', () => {
  const com = { BBDC3: { documentos: [doc({ protocolo: '77' }), doc({ protocolo: '78', data: '2026-09-01', dataReferencia: '2026-09-01' })] }, XXXX3: { documentos: [doc({ protocolo: '79' })] } };
  assert.deepEqual(conf(com, []).faltas.map(f => f.protocolo), ['77']);
  const r = conf(com, [], { pendentes: [{ ticker: 'BBDC3', protocolo: '77', motivo: 'valor sai em fevereiro' }] });
  assert.equal(r.faltas.length, 0); assert.equal(r.explicados[0].motivo, 'valor sai em fevereiro');
  assert.equal(conf(com, [], {}, { dias: 120 }).faltas.length, 2, 'janela maior enxerga o documento de setembro');
});

test('[CONF-03] so documento de provento: recompra, comunicado de emprestimo, ata e demais nao geram falta; "Data de Pagamento dos Dividendos" gera', () => {
  const d = (categoria, tipo, assunto, protocolo) => doc({ categoria, tipo, assunto, protocolo });
  const nao = [d('Fato Relevante', '', 'Renovação do Programa de Recompra de Ações de própria emissão', '1'), d('Comunicado ao Mercado', 'Outros', 'Emissão de Pré-Pagamento de Exportação', '2'),
    d('Aviso aos Acionistas', 'Outros avisos', 'Indicação de Candidatos AGO 2026', '3'), d('Reunião da Administração', 'Conselho de Administração', 'Distribuição de Dividendos/Juros sobre Capital Próprio', '4'),
    d('Aviso aos Acionistas', 'Outros avisos', 'Homologação do Aumento de Capital', '5'), d('Aviso aos Acionistas', 'Outros avisos', 'Bonificação/Desdobramento', '6'), d('Assembleia', 'AGO', 'Destinação dos Resultados||Distribuição de Dividendos', '7')];
  assert.equal(conf({ BBDC3: { documentos: nao } }, []).faltas.length, 0);
  const sim = d('Aviso aos Acionistas', 'Outros avisos', 'Data de Pagamento dos Dividendos relativos ao 3T26', '8');
  assert.equal(conf({ BBDC3: { documentos: [sim] } }, []).faltas.length, 1);
  assert.equal(conf({ BBDC3: { documentos: [sim] } }, [evB3({ aprovadoEm: '2026-11-05', dataCom: '2026-11-12' })]).faltas.length, 0, 'aviso de data de pagamento refere-se a ato aprovado semanas antes');
});

test('[CONF-04] FII: aviso de Rendimentos e Amortizacoes precisa de evento com data-com na data de referencia; mes perdido nao e coberto pelo vizinho', () => {
  const av = (dataRef, p) => ({ data: dataRef, dataReferencia: dataRef, categoria: 'Aviso aos Cotistas - Estruturado', tipo: 'Rendimentos e Amortizações', assunto: '', protocolo: p, versao: 1, url: 'https://x.com/f' });
  const e = (dataCom) => ({ ticker: 'HGLG11', tipo: 'RENDIMENTO', valor: 1.1, dataCom, pagamento: { tipo: 'confirmado', data: '2027-01-14' }, situacao: 'aprovado' });
  assert.equal(conf({ HGLG11: { documentos: [av('2026-12-30', 'F1')] } }, [e('2026-12-30')]).faltas.length, 0);
  assert.equal(conf({ HGLG11: { documentos: [av('2026-12-30', 'F1')] } }, [e('2026-11-30')]).faltas.length, 1);
});

test('[CONF-05] reserva (Yahoo), substituido e cancelado nao cobrem aviso', () => {
  const com = { BBDC3: { documentos: [doc({})] } };
  for (const o of [{ reserva: true }, { situacao: 'substituido' }, { situacao: 'cancelado' }]) assert.equal(conf(com, [evB3({ aprovadoEm: '2026-12-16', ...o })]).faltas.length, 1, JSON.stringify(o));
});

test('[CONF-06] rodar(): avisa UMA vez por documento no ntfy (reserva antes), nao repete, e falha de envio permite nova tentativa', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'conf-')); fs.mkdirSync(path.join(dir, 'comunicados'));
  const w = (f, o) => fs.writeFileSync(path.join(dir, f), JSON.stringify(o));
  w('carteira_dados.json', { ativos: [ATIVOS[0]] }); w('comunicados/BBDC3.json', { documentos: [doc({})] }); w('proventos_eventos.json', { eventos: [evB3({})] });
  const enviados = [], ordem = [];
  const agora = new Date('2026-12-26T15:00:00Z');
  const r1 = await CF.rodar({ dir, agora, enviarAtivo: true, enviar: async (t, c, x) => { ordem.push('enviar'); enviados.push({ t, c, x }); }, salvar: async () => { ordem.push('salvar'); }, log: () => {} });
  assert.equal(r1.faltas.length, 1); assert.equal(enviados.length, 1); assert.deepEqual(ordem, ['salvar', 'enviar']);
  assert.match(enviados[0].t, /Provento sem evento: BBDC3/); assert.match(enviados[0].c, /26\/12|16\/12/); assert.equal(enviados[0].x.prioridade, 4);
  await CF.rodar({ dir, agora, enviarAtivo: true, enviar: async (t, c) => enviados.push({ t, c }), log: () => {} });
  assert.equal(enviados.length, 1, 'nao repete');
  fs.rmSync(path.join(dir, 'proventos_conferencia_estado.json'));
  await assert.rejects(() => CF.rodar({ dir, agora, enviarAtivo: true, enviar: async () => { throw new Error('ntfy HTTP 500'); }, log: () => {} }));
  await CF.rodar({ dir, agora, enviarAtivo: true, enviar: async (t, c) => enviados.push({ t, c }), log: () => {} });
  assert.equal(enviados.length, 2, 'depois da falha de envio tenta de novo');
});

test('[CONF-07] cadastrar(): grava o aviso oficial uma vez (idempotente), com a mesma chave que a B3 usaria, sem aviso no ntfy e entrando no livro', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cad-')), w = (f, o) => fs.writeFileSync(path.join(dir, f), JSON.stringify(o));
  w('proventos_eventos.json', { versao: 2, eventos: [] }); w('proventos_cadastro.json', { ativos: { BBDC3: { isin: 'BRBBDCACNOR1' } } });
  const a = { ticker: 'BBDC3', tipo: 'JCP', tipoFonte: 'JRS CAP PROPRIO', valor: 0.332685438, aprovadoEm: '2026-12-16', dataCom: '2026-12-28', dataEx: '2026-12-29', pagamento: { tipo: 'ate', data: '2027-07-30' }, aliquotaAviso: 0.175,
    protocolo: '1601458', categoria: 'Fato Relevante', entregueEm: '2026-12-16', linkOficial: 'https://ri/x.pdf', fonteRI: 'Bradesco RI', trecho: 'R$0,332685438 por acao ordinaria' };
  w('proventos_avisos_oficiais.json', { avisos: [a] });
  assert.equal(CAD.cadastrar(dir, new Date('2026-12-26T12:00:00Z')).length, 1); assert.equal(CAD.cadastrar(dir).length, 0);
  const ev = JSON.parse(fs.readFileSync(path.join(dir, 'proventos_eventos.json'), 'utf8')).eventos;
  assert.equal(ev.length, 1); assert.equal(ev[0].chave, 'id:BRBBDCACNOR1|JRS CAP PROPRIO|2026-12-16|2026-12-28|1'); assert.equal(ev[0].tipo, 'JCP');
  assert.deepEqual([ev[0].classe, ev[0].avisos.length, ev[0].origem], ['historico', 0, 'aviso_oficial']);
  const L = PC.montar({ eventos: ev, movimentos: [{ data: '2026-10-02', papel: 'BBDC3', qtd: 5, tipo: 'compra' }], creditos: [], ativos: [{ ticker: 'BBDC3', classe: 'acoes', qtd: 5, pm: 15 }], hoje: '2026-12-26' });
  assert.equal(L.linhas.length, 1); assert.equal(L.linhas[0].status, 'anunciado'); /* data-com 28/12 ainda e futura em 26/12: so vira a_receber depois da data-com (regra do dono, 26/12/2026) */ assert.equal(L.linhas[0].bruto, 1.66); assert.equal(L.linhas[0].liquido, 1.37);
});

test('[CONF-08] os 2 avisos oficiais do repositorio estao cadastrados e o conjunto de explicacoes tem fonte', () => {
  const spec = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'proventos_avisos_oficiais.json'), 'utf8'));
  const ev = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'proventos_eventos.json'), 'utf8')).eventos;
  for (const a of spec.avisos) { assert.ok(a.fonteRI && a.trecho && a.linkOficial.startsWith('https://'), a.ticker); assert.ok(ev.some(e => e.ticker === a.ticker && e.dataCom === a.dataCom && Math.abs(e.valor - a.valor) < 1e-9 && e.situacao === 'aprovado'), `${a.ticker} ${a.dataCom} nao esta em proventos_eventos.json (rode node proventos_cadastrar.js)`); }
  for (const x of [...spec.pendentes, ...spec.semEventoEsperado]) assert.ok(x.ticker && x.protocolo && x.motivo.length > 30, x.protocolo);
});
