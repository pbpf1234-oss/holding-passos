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
  assert.match(net.ntfy.at(-1).titulo, /Analise completa: WEGE3 3T26 - POSITIVO/);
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
