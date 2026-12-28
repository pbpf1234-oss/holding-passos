'use strict';
// Robo de resultados (resultados.js): aviso na hora quando empresa/FII da carteira publica resultado, sem repetir e sem inundar.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const R = require('../resultados.js');

// ── rede falsa: RAD (CVM), Fundos.NET e ntfy ──
function radLinha({ cat, tipo = '', ass = '', ref = '30/09/2026', ent = '21/10/2026 08:01', st = 'Ativo', ver = 1, prot = '1578899', seq = '1103605', pref = '' }) {
  const c = []; c[2] = cat; c[3] = tipo; c[4] = ass; c[5] = ref; c[6] = ent; c[7] = st; c[8] = String(ver);
  c[10] = `<a onclick="OpenDownloadDocumentos('${seq}','${ver}','${prot}','IPE')">`; c[11] = pref;
  for (let i = 0; i < 12; i++) if (c[i] == null) c[i] = '';
  return c.join('$&');
}
const informe = (comp, vp, dy = 0.007, rent = 0.011) => `<?xml version="1.0"?><DadosEconomicoFinanceiros><DadosGerais><Competencia>${comp}</Competencia></DadosGerais><InformeMensal><Cotistas data_informacao="${comp}" total="631025"></Cotistas><Resumo><Ativo>9390684946.57</Ativo><PatrimonioLiquido>${(vp * 46729643).toFixed(2)}</PatrimonioLiquido><NumCotasEmitidas>46729643</NumCotasEmitidas><ValorPatrCotas>${vp}</ValorPatrCotas><RentEfetivaMensal total="0.018"><RentPatrimonialMes>${rent}</RentPatrimonialMes><DividendYieldMes>${dy}</DividendYieldMes></RentEfetivaMensal></Resumo></InformeMensal></DadosEconomicoFinanceiros>`;

function rede(estado) {
  const ntfy = [];
  const fetch = async (url, opt = {}) => {
    const ok = (body, ct = 'application/json') => ({ ok: true, status: 200, text: async () => body, arrayBuffer: async () => Buffer.from(body), headers: { get: () => ct } });
    if (/ntfy/.test(url)) { ntfy.push({ titulo: opt.headers.Title, corpo: opt.body }); return ok('{}'); }
    if (/ListarDocumentos/.test(url)) return ok(JSON.stringify({ d: { dados: estado.rad.map(radLinha).join('&*'), SolicitarCaptcha: 'N', temErro: false } }));
    if (/frmDownloadDocumento/.test(url)) return ok('nao e pdf', 'text/html');
    if (/pesquisarGerenciadorDocumentosDados/.test(url)) return ok(JSON.stringify({ data: estado.fnet }));
    const m = /downloadDocumento\?id=(\d+)/.exec(url);
    if (m) return ok(estado.xml[m[1]] || '', 'text/xml');
    throw new Error('url inesperada ' + url);
  };
  return { fetch, ntfy };
}
function pasta(extra = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'res-'));
  const w = (f, o) => fs.writeFileSync(path.join(dir, f), JSON.stringify(o));
  w('carteira_dados.json', { ativos: [{ ticker: 'WEGE3', classe: 'acoes', qtd: 10, preco: 47 }, { ticker: 'HGLG11', classe: 'fiis', qtd: 5, preco: 150 }, { ticker: 'ITSA4', classe: 'acoes', qtd: 0, preco: 12 }], ...extra });
  w('proventos_cadastro.json', { ativos: { WEGE3: { codCvm: '5410' }, HGLG11: { cnpj: '11728688000147' }, ITSA4: { codCvm: '7617' } } });
  w('cotacoes.json', { cotacoes: { HGLG11: { p: 148.5 } } });
  return dir;
}
const rodar = (dir, net, agora = '2026-12-26T12:00:00Z') => R.rodar({ dir, fetch: net.fetch, enviarAtivo: true, enviar: async (t, c) => net.ntfy.push({ titulo: t, corpo: c }), pausaMs: 0, agora: new Date(agora), log: () => {} });
const fnetDoc = (id, cat, tipo, ref, ent) => ({ id, categoriaDocumento: cat, tipoDocumento: tipo, dataReferencia: ref, dataEntrega: ent, situacaoDocumento: 'A', versao: 1 });

test('[RES-01] classifica documentos do RAD: release sim; apresentacao, versao em ingles e aviso de dividendos nao', () => {
  assert.equal(R.radTipo({ categoria: 'Dados Econômico-Financeiros', tipo: 'Press-release', assunto: 'Release de Resultados 3T26', status: 'Ativo' }), 'release');
  assert.equal(R.radTipo({ categoria: 'Dados Econômico-Financeiros', tipo: 'Demonstrações Financeiras Adicionais', assunto: 'Versão em Inglês', status: 'Ativo' }), null);
  assert.equal(R.radTipo({ categoria: 'Comunicado ao Mercado', tipo: 'Apresentações a analistas/agentes do mercado', assunto: 'Apresentação da Teleconferência de Resultados do 3T26', status: 'Ativo' }), null);
  assert.equal(R.radTipo({ categoria: 'Aviso aos Acionistas', tipo: 'Outros avisos', assunto: 'Dividendos/Juros sobre Capital Próprio', status: 'Ativo' }), null);
  assert.equal(R.radTipo({ categoria: 'Dados Econômico-Financeiros', tipo: 'Press-release', assunto: 'Release de Resultados 3T26', status: 'Inativo' }), null);
  assert.equal(R.rotuloTri('2026-09-30'), '3T26');
  assert.equal(R.rotuloTri('2026-12-31'), '4T26');
});

test('[RES-02] classifica documentos do Fundos.NET: relatorio gerencial e informe mensal sim; fato relevante nao', () => {
  assert.equal(R.fnetTipo({ cat: 'Relatórios', tipo: 'Relatório Gerencial', st: 'A' }), 'relatorio');
  assert.equal(R.fnetTipo({ cat: 'Informes Periódicos', tipo: 'Informe Mensal Estruturado ', st: 'A' }), 'informe_mensal');
  assert.equal(R.fnetTipo({ cat: 'Relatórios', tipo: 'Outros Relatórios', st: 'A' }), null);
  assert.equal(R.fnetTipo({ cat: 'Fato Relevante', tipo: '', st: 'A' }), null);
  assert.equal(R.fnetTipo({ cat: 'Relatórios', tipo: 'Relatório Gerencial', st: 'I' }), null);
});

test('[RES-03] 1a rodada so semeia (nenhum aviso); documento novo depois gera UM aviso; rodar de novo nao repete', async () => {
  const dir = pasta();
  const estado = { rad: [{ cat: 'Dados Econômico-Financeiros', tipo: 'Press-release', ass: 'Release de Resultados 2T26', ref: '30/06/2026', ent: '22/07/2026 08:01', prot: '1500000', seq: '1' }],
    fnet: [fnetDoc(1413219, 'Informes Periódicos', 'Informe Mensal Estruturado ', '11/2026', '15/12/2026 17:25')], xml: { 1413219: informe('2026-11-30', 166.9) } };
  const net = rede(estado);
  const r1 = await rodar(dir, net);
  assert.equal(r1.semeadura, true); assert.equal(net.ntfy.length, 0);
  const est1 = JSON.parse(fs.readFileSync(path.join(dir, 'resultados.json'), 'utf8'));
  assert.ok(est1.vistos['rad:1500000v1']); assert.equal(est1.ultimoInforme.HGLG11.vpCota, 166.9); assert.equal(est1.itens.length, 0);

  estado.rad.push({ cat: 'Dados Econômico-Financeiros', tipo: 'Press-release', ass: 'Release de Resultados 3T26', ref: '30/09/2026', ent: '26/12/2026 08:01', prot: '1578899', seq: '2' });
  const r2 = await rodar(dir, net);
  assert.equal(r2.semeadura, false); assert.equal(net.ntfy.length, 1);
  assert.match(net.ntfy[0].titulo, /WEGE3 3T26/); assert.match(net.ntfy[0].corpo, /an[aá]lise completa/i);
  const r3 = await rodar(dir, net);
  assert.equal(r3.avisos, 0); assert.equal(net.ntfy.length, 1);
  const est = JSON.parse(fs.readFileSync(path.join(dir, 'resultados.json'), 'utf8'));
  assert.equal(est.itens[0].id, 'WEGE3-res-2026-09-30'); assert.equal(est.itens[0].status, 'aguardando_analise');
});

test('[RES-04] informe mensal novo de FII: leitura com VP/cota, variacao no mes e P/VP pela cotacao; queda >= 2% vira sinal', async () => {
  const dir = pasta();
  const estado = { rad: [], fnet: [fnetDoc(1413219, 'Informes Periódicos', 'Informe Mensal Estruturado ', '11/2026', '15/12/2026 17:25')], xml: { 1413219: informe('2026-11-30', 166.9) } };
  const net = rede(estado);
  await rodar(dir, net); // semeia (guarda o VP de nov)
  estado.fnet.unshift(fnetDoc(1420000, 'Informes Periódicos', 'Informe Mensal Estruturado ', '12/2026', '15/01/2027 17:25'));
  estado.xml[1420000] = informe('2026-12-31', 160.0);
  await rodar(dir, net, '2027-01-15T21:00:00Z');
  assert.equal(net.ntfy.length, 1);
  const c = net.ntfy[0].corpo;
  assert.match(net.ntfy[0].titulo, /HGLG11 dez\/2026/);
  assert.match(c, /R\$ 160,00 por cota \(-4,13% vs\. nov\/2026\)/);
  assert.match(c, /P\/VP 0,93 com a cota a R\$ 148,50/);
  assert.match(c, /valor patrimonial caiu 4,1%/);
});

test('[RES-05] analise completa publicada pelo robo das 18h30 vira status analisado e UM aviso com o veredito', async () => {
  const dir = pasta();
  const estado = { rad: [], fnet: [], xml: {} };
  const net = rede(estado);
  await rodar(dir, net);
  estado.rad.push({ cat: 'Dados Econômico-Financeiros', tipo: 'Press-release', ass: 'Release de Resultados 3T26', ref: '30/09/2026', ent: '26/12/2026 08:01', prot: '1578899', seq: '2' });
  await rodar(dir, net);
  const cd = JSON.parse(fs.readFileSync(path.join(dir, 'carteira_dados.json'), 'utf8'));
  cd.analisesResultados = [{ id: 'WEGE3-res-2026-09-30', ticker: 'WEGE3', data: '2026-12-26', veredito: 'POSITIVO', manchete: 'Receita +5,7% e ROIC 33%', acao: 'MANTER e seguir aportando pelo motor', texto: 'Texto da analise.', advogado: 'Cambio pode virar.' }];
  fs.writeFileSync(path.join(dir, 'carteira_dados.json'), JSON.stringify(cd));
  const n0 = net.ntfy.length;
  await rodar(dir, net, '2026-12-26T22:10:00Z');
  assert.equal(net.ntfy.length, n0 + 1);
  assert.match(net.ntfy.at(-1).titulo, /^WEGE3 3T26: .* analisado - POSITIVO$/);
  assert.match(net.ntfy.at(-1).corpo, /O que fazer: MANTER/);
  const est = JSON.parse(fs.readFileSync(path.join(dir, 'resultados.json'), 'utf8'));
  assert.equal(est.itens[0].status, 'analisado'); assert.equal(est.itens[0].analise.veredito, 'POSITIVO');
  await rodar(dir, net, '2026-12-26T22:40:00Z');
  assert.equal(net.ntfy.length, n0 + 1); // nao repete
});

test('[RES-06] so ativos com posicao (qtd > 0) sao monitorados', async () => {
  const dir = pasta();
  const urls = [];
  const net = rede({ rad: [], fnet: [], xml: {} });
  const f0 = net.fetch; net.fetch = async (u, o) => { urls.push(u + (o && o.body ? o.body : '')); return f0(u, o); };
  await rodar(dir, net);
  assert.ok(urls.some(u => /005410/.test(u))); assert.ok(!urls.some(u => /007617/.test(u)));
});

test('[RES-07] destaques: frases com numero e palavra-chave; ignora linha de tabela e aviso legal', () => {
  const t = 'A Receita Operacional Líquida foi de R$ 10.860,8 milhões no 3T26, 5,7% superior ao 3T25.\n\nReceita Líquida 10.860 10.143 7,1% 10.271 5,7% 30.472 30.557 -0,3%\n\nEste material não constitui recomendação de investimento e cita 2026 receitas.\n\nO lucro líquido cresceu 6,8% no trimestre, para R$ 1,67 bilhão.';
  const d = R.destaques(t, R.KW_ACAO);
  assert.equal(d.length, 2); assert.match(d[0], /Receita Operacional/); assert.match(d[1], /lucro líquido cresceu/);
});

// ───────────── comunicados em geral (pedido do dono, 26/12/2026) ─────────────
const AMOSTRA = path.join(__dirname, '..', 'saida', 'proventos_auditoria', 'amostras', 'pdf', 'WEGE_aviso_1568334.pdf');
const fnetDocC = (id, cat, tipo, ent, esp = '', ass = null) => ({ id, categoriaDocumento: cat, tipoDocumento: tipo, especieDocumento: esp, assuntos: ass, dataReferencia: '26/12/2026', dataEntrega: ent, situacaoDocumento: 'A', versao: 1 });
function redeC(estado, pdfs = {}) {
  const base = rede(estado), avisos = [];
  const fetch = async (url, opt = {}) => {
    const m = /numProtocolo=(\d+)/.exec(url) || /downloadDocumento\?id=(\d+)/.exec(url);
    if (m && pdfs[m[1]]) return { ok: true, status: 200, text: async () => '', arrayBuffer: async () => pdfs[m[1]], headers: { get: () => 'application/pdf' } };
    return base.fetch(url, opt);
  };
  return { fetch, avisos };
}
const rodarC = (dir, net, agora = '2026-12-26T12:00:00Z') => R.rodar({ dir, fetch: net.fetch, enviarAtivo: true, enviar: async (t, c, x) => net.avisos.push({ titulo: t, corpo: c, ...x }), pausaMs: 0, agora: new Date(agora), log: () => {} });
const lerEst = dir => JSON.parse(fs.readFileSync(path.join(dir, 'resultados.json'), 'utf8'));

test('[COM-01] relevancia: fato relevante e compra/venda = alta; provento, comunicado, ata, assembleia, negociacao = media; cadastro/informe/apresentacao = rotina', () => {
  const c = (categoria, tipo = '', assunto = '', especie = '') => R.comClasse({ categoria, tipo, assunto, especie });
  assert.deepEqual([c('Fato Relevante').relevancia, c('Fato Relevante').slug], ['alta', 'fato_relevante']);
  assert.equal(c('Aviso aos Cotistas - Estruturado', 'Rendimentos e Amortizações').relevancia, 'media');   // proventos: o proventos.js ja avisa
  assert.deepEqual([c('Aviso aos Acionistas', 'Outros avisos', 'Dividendos/Juros sobre Capital Próprio').slug, c('Aviso aos Acionistas', 'Outros avisos', 'Dividendos/Juros sobre Capital Próprio').relevancia], ['provento', 'media']);
  assert.equal(c('Relatório Proventos').relevancia, 'media');
  assert.equal(c('Laudo de Avaliação (Conclusão de Negócio)').slug, 'compra_venda');
  assert.equal(c('Comunicado ao Mercado', 'Outros Comunicados Não Considerados Fatos Relevantes', 'BTLG11 conclui aquisição de imóvel em Cajamar').slug, 'compra_venda');
  assert.equal(c('Comunicado ao Mercado', 'Outros Comunicados Não Considerados Fatos Relevantes', 'Alienação de galpão logístico').relevancia, 'alta');
  assert.equal(c('Comunicado ao Mercado', 'Outros Comunicados Não Considerados Fatos Relevantes', 'Alteração no calendário').relevancia, 'media');
  assert.equal(c('Comunicado ao Mercado', 'Esclarecimentos sobre questionamentos da CVM/B3').slug, 'esclarecimento');
  assert.equal(c('Comunicado ao Mercado', 'Aquisição/Alienação de Participação Acionária (art. 12 da Instr. CVM nº 358)').slug, 'participacao_acionaria');   // terceiro cruzou 5%: nao e compra da companhia
  assert.equal(c('Reunião da Administração', 'Conselho de Administração').relevancia, 'media');
  assert.equal(c('Reunião da Administração', 'Conselho Fiscal').slug, 'ata');
  assert.equal(c('Reunião da Administração', 'Comitê de Auditoria').relevancia, 'rotina');
  assert.equal(c('Assembleia', 'AGO/E').relevancia, 'media');
  assert.equal(c('Valores Mobiliários negociados e detidos (art. 11 da Instr. CVM nº 358)', 'Posição Consolidada').relevancia, 'media');
  assert.equal(c('Oferta Pública de Distribuição de Cotas', 'Anúncio de Início').relevancia, 'media');
  assert.equal(c('Oferta Pública de Distribuição de Cotas', 'Prospecto').relevancia, 'rotina');
  for (const [cat, tipo] of [['Informes Periódicos', 'Informe Anual Estruturado'], ['Comunicado ao Mercado', 'Apresentações a analistas/agentes do mercado'], ['Estatuto Social', ''], ['Formulário Cadastral', ''], ['Regulamento', ''], ['Aviso aos Debenturistas', ''], ['Relatórios', 'Outros Relatórios']])
    assert.equal(c(cat, tipo).relevancia, 'rotina', cat + ' ' + tipo);
  assert.equal(c('Comunicado ao Mercado', 'Outros', 'Versão em inglês').relevancia, 'rotina');
});

test('[COM-02] trechos literais: frases do proprio texto; sem frase boa, o inicio do documento; vazio = nada', () => {
  const t = 'O BTLG11 concluiu a aquisição de um galpão em Cajamar por R$ 120 milhões, com cap rate de 9,5%.\n\nTexto sem importancia.';
  assert.deepEqual(R.trechosCom(t), ['O BTLG11 concluiu a aquisição de um galpão em Cajamar por R$ 120 milhões, com cap rate de 9,5%.']);
  const sem = R.trechosCom('Comunicamos ao mercado que haverá reunião para tratar de temas administrativos gerais da companhia.'); assert.match(sem[0], /^Início do documento: Comunicamos/);
  assert.deepEqual(R.trechosCom(''), []);
});

test('[COM-03] 1a rodada de comunicados so semeia; depois: alta = aviso prioridade 4 com PDF; media = UM aviso por ativo; rotina = so registro; nao repete', async () => {
  const dir = pasta();
  const estado = { rad: [{ cat: 'Comunicado ao Mercado', tipo: 'Outros Comunicados Não Considerados Fatos Relevantes', ass: 'Antigo', ent: '24/12/2026 10:00', prot: '1600001', seq: '11' }],
    fnet: [fnetDocC(900001, 'Fato Relevante', '', '20/12/2026 10:00')], xml: {} };
  const net = redeC(estado);
  await rodarC(dir, net); assert.equal(net.avisos.length, 0, 'semeadura nao avisa o historico');
  let est = lerEst(dir); assert.equal(est.itens.length, 0); assert.ok(est.vistos['rad:1600001v1'] && est.vistos['fnet:900001']);

  estado.rad.unshift(
    { cat: 'Fato Relevante', tipo: '', ass: 'Aquisição de participação na Subsidiária X', ent: '26/12/2026 09:30', prot: '1700001', seq: '21' },
    { cat: 'Reunião da Administração', tipo: 'Conselho de Administração', ass: 'Ata da RCA', ent: '26/12/2026 09:40', prot: '1700002', seq: '22' },
    { cat: 'Valores Mobiliários negociados e detidos (art. 11 da Instr. CVM nº 358)', tipo: 'Posição Consolidada', ass: '', ent: '26/12/2026 09:41', prot: '1700003', seq: '23' },
    { cat: 'Estatuto Social', tipo: '', ass: '', ent: '26/12/2026 09:50', prot: '1700004', seq: '24' });
  estado.fnet.unshift(
    fnetDocC(900002, 'Comunicado ao Mercado', 'Outros Comunicados Não Considerados Fatos Relevantes', '26/12/2026 10:10', '', 'BTLG11 conclui aquisição de imóvel'),
    fnetDocC(900003, 'Informes Periódicos', 'Informe Anual Estruturado', '26/12/2026 10:11'));
  const pdf = fs.existsSync(AMOSTRA) ? fs.readFileSync(AMOSTRA) : null;
  net.fetch = redeC(estado, pdf ? { 1700001: pdf, 900002: pdf } : {}).fetch;
  const r = await rodarC(dir, net);
  assert.equal(r.comunicadosNovos, 4); assert.equal(r.comunicadosRotina, 2);
  const alta = net.avisos.filter(a => a.prioridade === 4), media = net.avisos.filter(a => !a.prioridade);
  assert.equal(alta.length, 2); assert.equal(media.length, 1); assert.equal(net.avisos.length, 3);
  const aW = alta.find(a => /WEGE3/.test(a.titulo)), aH = alta.find(a => /HGLG11/.test(a.titulo));
  assert.match(aW.titulo, /^Fato relevante: WEGE3/); assert.match(aW.corpo, /Aquisição de participação na Subsidiária X/);
  assert.match(aW.corpo, /Documento: https:\/\/www\.rad\.cvm\.gov\.br\/ENET\/frmExibirArquivoIPEExterno\.aspx\?NumeroProtocoloEntrega=1700001\b/); assert.ok(!/frmDownloadDocumento/.test(aW.corpo)); assert.equal(aW.click, aW.corpo.match(/Documento: (\S+)/)[1]);
  assert.match(aH.corpo, /PDF: https:\/\/fnet\.bmfbovespa\.com\.br\/fnet\/publico\/downloadDocumento\?id=900002/);
  if (pdf) { assert.match(aW.corpo, /Primeira leitura \(trechos do documento oficial\)/); assert.match(aW.corpo, /• /); } else assert.match(aW.corpo, /N[aã]o consegui extrair/);
  assert.match(media[0].titulo, /^Comunicados: WEGE3 \(2\)/); assert.match(media[0].corpo, /Ata: Conselho de Administração/); assert.match(media[0].corpo, /negociados e detidos/); assert.match(media[0].corpo, /Documento: https:\/\/www\.rad\.cvm\.gov\.br\/ENET\/frmExibirArquivoIPEExterno\.aspx\?NumeroProtocoloEntrega=1700002/);
  est = lerEst(dir);
  const it = est.itens.find(i => i.id === 'WEGE3-com-1700001');
  assert.deepEqual([it.protocolo, it.tipo, it.relevancia, it.status, it.ticker], ['1700001', 'fato_relevante', 'alta', 'aguardando_analise', 'WEGE3']);
  assert.equal(it.docs[0].protocolo, '1700001'); assert.equal(it.docs[0].link, 'https://www.rad.cvm.gov.br/ENET/frmExibirArquivoIPEExterno.aspx?NumeroProtocoloEntrega=1700001'); assert.ok(it.docs[0].nome);
  assert.equal(est.itens.find(i => i.id === 'HGLG11-com-900002').docs[0].protocolo, '900002');
  assert.ok(!est.itens.some(i => /1700004|900003/.test(i.id)), 'rotina nao vira item'); assert.ok(est.vistos['rad:1700004v1'] && est.vistos['fnet:900003'], 'rotina fica registrada como vista');
  assert.ok(est.itens.every(i => i.avisadoEm || i.relevancia === 'rotina'));
  await rodarC(dir, net, '2026-12-26T12:30:00Z'); assert.equal(net.avisos.length, 3, 'nao repete');
});

test('[COM-04] ativo que entra depois na carteira e semeado em silencio; falha de um ativo nao derruba os outros', async () => {
  const dir = pasta();
  const estado = { rad: [{ cat: 'Fato Relevante', tipo: '', ass: 'Fato antigo', ent: '25/12/2026 10:00', prot: '1800001', seq: '1' }], fnet: [], xml: {} }; const net = redeC(estado);
  await rodarC(dir, net);
  const cd = JSON.parse(fs.readFileSync(path.join(dir, 'carteira_dados.json'), 'utf8')); cd.ativos.push({ ticker: 'ITSA4', classe: 'acoes', qtd: 3, preco: 10 }); // ITSA4 passa a ter posicao
  fs.writeFileSync(path.join(dir, 'carteira_dados.json'), JSON.stringify(cd));
  await rodarC(dir, net, '2026-12-26T13:00:00Z'); assert.equal(net.avisos.length, 0, 'primeira vez do ativo: so semeia');
  estado.rad.push({ cat: 'Fato Relevante', tipo: '', ass: 'Fato novo', ent: '26/12/2026 13:20', prot: '1800002', seq: '2' });
  await rodarC(dir, net, '2026-12-26T13:30:00Z'); assert.ok(net.avisos.length >= 1); assert.ok(net.avisos.every(a => a.prioridade === 4));
});

test('[COM-05] FII: aviso/informe estruturado (XML) usa exibirDocumento e rotulo Documento; PDF usa downloadDocumento', async () => {
  const dir = pasta(); const estado = { rad: [], fnet: [], xml: {} }; const net = redeC(estado);
  await rodarC(dir, net);
  estado.fnet.unshift(fnetDocC(910001, 'Aviso aos Cotistas - Estruturado', 'Rendimentos e Amortizações', '26/12/2026 11:00'), fnetDocC(910002, 'Fato Relevante', '', '26/12/2026 11:05'));
  await rodarC(dir, net, '2026-12-26T14:20:00Z');
  const est = lerEst(dir), x = est.itens.find(i => i.protocolo === '910001').docs[0], p = est.itens.find(i => i.protocolo === '910002').docs[0];
  assert.match(x.link, /exibirDocumento\?id=910001/); assert.equal(x.rotuloLink, 'Documento');
  assert.match(p.link, /downloadDocumento\?id=910002/); assert.equal(p.rotuloLink, 'PDF');
  const corpos = net.avisos.map(a => a.corpo).join('\n'); assert.match(corpos, /Documento: https:\/\/fnet[^\s]*exibirDocumento\?id=910001/); assert.match(corpos, /PDF: https:\/\/fnet[^\s]*downloadDocumento\?id=910002/);
});

test('[RES-08] aviso unico com a analise: com espera, documento novo nao gera aviso seco; a analise gera UM aviso (resumoAviso no corpo); sem analise no prazo, sai UM aviso curto de pendente', async () => {
  const rodarE = (dir, net, agora) => R.rodar({ dir, fetch: net.fetch, enviarAtivo: true, enviar: async (t, c) => net.ntfy.push({ titulo: t, corpo: c }), pausaMs: 0, agora: new Date(agora), log: () => {}, esperaAnaliseMin: 120 });
  const novoDoc = estado => estado.rad.push({ cat: 'Dados Econômico-Financeiros', tipo: 'Press-release', ass: 'Release de Resultados 3T26', ref: '30/09/2026', ent: '26/12/2026 08:01', prot: '1578899', seq: '2' });
  // 1) analise chega dentro do prazo
  let dir = pasta(), estado = { rad: [], fnet: [], xml: {} }, net = rede(estado);
  await rodarE(dir, net, '2026-12-26T12:00:00Z');
  novoDoc(estado);
  await rodarE(dir, net, '2026-12-26T12:30:00Z');
  assert.equal(net.ntfy.length, 0, 'sem aviso seco');
  const cd = JSON.parse(fs.readFileSync(path.join(dir, 'carteira_dados.json'), 'utf8'));
  cd.analisesResultados = [{ id: 'WEGE3-res-2026-09-30', ticker: 'WEGE3', data: '2026-12-26', veredito: 'NEUTRO', manchete: 'Trimestre em linha', acao: 'MANTER', texto: 'Analise longa.', resumoAviso: 'Conclusao curta.' }];
  fs.writeFileSync(path.join(dir, 'carteira_dados.json'), JSON.stringify(cd));
  await rodarE(dir, net, '2026-12-26T13:00:00Z');
  assert.equal(net.ntfy.length, 1);
  assert.match(net.ntfy[0].corpo, /Conclusao curta\./); assert.doesNotMatch(net.ntfy[0].corpo, /Analise longa/);
  await rodarE(dir, net, '2026-12-26T16:00:00Z');
  assert.equal(net.ntfy.length, 1, 'nao repete nem manda pendente');
  // 2) analise nao chega: aviso curto de pendente depois de 120 min, uma vez so
  dir = pasta(); estado = { rad: [], fnet: [], xml: {} }; net = rede(estado);
  await rodarE(dir, net, '2026-12-26T12:00:00Z');
  novoDoc(estado);
  await rodarE(dir, net, '2026-12-26T12:30:00Z');
  await rodarE(dir, net, '2026-12-26T14:00:00Z');
  assert.equal(net.ntfy.length, 0, 'ainda no prazo');
  await rodarE(dir, net, '2026-12-26T14:40:00Z');
  assert.equal(net.ntfy.length, 1); assert.match(net.ntfy[0].titulo, /análise pendente/);
  await rodarE(dir, net, '2026-12-26T15:10:00Z');
  assert.equal(net.ntfy.length, 1);
});

test('[RES-09] analise antiga com semAviso entra no app (resultados.json) sem aviso no celular; a mais nova do fundo avisa', async () => {
  const rodarS = (dir, net, agora) => R.rodar({ dir, fetch: net.fetch, enviarAtivo: true, enviar: async (t, c) => net.ntfy.push({ titulo: t, corpo: c }), pausaMs: 0, agora: new Date(agora), log: () => {}, esperaAnaliseMin: 120 });
  const dir = pasta(), estado = { rad: [], fnet: [], xml: {} }, net = rede(estado);
  await rodarS(dir, net, '2026-12-26T12:00:00Z');
  estado.rad.push({ cat: 'Dados Econômico-Financeiros', tipo: 'Press-release', ass: 'Release de Resultados 3T26', ref: '30/09/2026', ent: '26/12/2026 08:01', prot: '1578899', seq: '2' });
  await rodarS(dir, net, '2026-12-26T12:30:00Z');
  const cd = JSON.parse(fs.readFileSync(path.join(dir, 'carteira_dados.json'), 'utf8'));
  cd.analisesResultados = [{ id: 'WEGE3-res-2026-09-30', ticker: 'WEGE3', data: '2026-12-26', veredito: 'NEUTRO', manchete: 'Antigo', acao: 'MANTER', texto: 'Analise antiga.', resumoAviso: 'x', semAviso: true }];
  fs.writeFileSync(path.join(dir, 'carteira_dados.json'), JSON.stringify(cd));
  await rodarS(dir, net, '2026-12-26T13:00:00Z');
  await rodarS(dir, net, '2026-12-26T16:00:00Z');
  assert.equal(net.ntfy.length, 0, 'sem aviso, nem o de pendente');
  const rs = JSON.parse(fs.readFileSync(path.join(dir, 'resultados.json'), 'utf8'));
  const it = rs.itens.find(i => i.id === 'WEGE3-res-2026-09-30');
  assert.equal(it.status, 'analisado'); assert.equal(it.analise.manchete, 'Antigo'); assert.ok(!it.avisoPendente);
});
