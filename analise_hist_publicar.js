'use strict';
// Publica as analises feitas pelos especialistas fora do robo das 18h30 (pedido do dono, 28/12/2026: "Faca as analises por aqui"
// e leitura dos relatorios antigos de FII). Le pareceres/especialistas/resultados_hist/<id>.json, confere cada campo com a mesma
// regra da analise pelo GitHub (analise_gh.js -> conferir) e poe em carteira_dados.json -> analisesResultados.
// Relatorio antigo entra com semAviso (vai ao app sem aviso no celular); o mais novo de cada fundo avisa, com o resumo da evolucao.
// Analise que o resultados.js ja copiou para resultados.json sai de analisesResultados (o app le de resultados.json).
// Uso: node analise_hist_publicar.js [--simular]
const fs = require('fs'), path = require('path');
const G = require('./analise_gh.js');
const RAIZ = __dirname, PASTA = path.join(RAIZ, 'pareceres', 'especialistas', 'resultados_hist');
const MESES = { jan: 1, fev: 2, mar: 3, abr: 4, mai: 5, jun: 6, jul: 7, ago: 8, set: 9, out: 10, nov: 11, dez: 12 };
const ordem = it => { const m = /^(\w{3})\/(\d{4})$/.exec(it.rotulo || ''); return m ? m[2] + String(MESES[m[1]] || 0).padStart(2, '0') : String(it.detectadoEm || ''); };

function publicar({ resultados, dados, arquivos, org, advogados = {}, agoraISO = new Date().toISOString(), log = console.log }) {
  const porId = new Map((resultados.itens || []).map(i => [i.id, i]));
  const novas = [], falhas = [];
  for (const [nome, an] of arquivos) {
    const it = porId.get(an && an.id);
    if (!it) { falhas.push(`${nome}: id fora de resultados.json`); continue; }
    if (it.analise) { log(`${an.id}: ja publicado no app, mantido`); continue; }
    const e = G.especialistaDe(it.ticker, org);
    const item = { id: it.id, ticker: it.ticker, classe: it.classe, codinome: e ? e.codinome : null,
      docs: (it.docs || []).map(d => ({ tipo: d.tipo, link: d.link, linkCvm: d.linkCvm, pdf: G.urlPdf(d) })) };
    // relatorio de FII so publica depois do contraponto do 06 (<TICKER>_advogado.json), regra da casa
    if (it.classe === 'fiis' && !advogados[it.ticker]) { log(`${an.id}: aguardando o 06`); continue; }
    const r = G.conferir(an, item, agoraISO);
    if (r.erros.length) { falhas.push(`${an.id}: ${r.erros.join('; ')}`); continue; }
    r.analise.origem = 'especialista';
    novas.push({ an: r.analise, it });
  }
  // o mais novo de cada ticker avisa; os antigos entram sem aviso
  const maisNovo = {};
  for (const { it } of novas) if (!maisNovo[it.ticker] || ordem(it) > ordem(maisNovo[it.ticker])) maisNovo[it.ticker] = it;
  for (const x of novas) if (maisNovo[x.it.ticker] !== x.it) x.an.semAviso = true;
    else if (advogados[x.it.ticker] && !x.an.advogado) { const t = G.limparTexto(advogados[x.it.ticker], 1500); if (t) x.an.advogado = t; }
  const ids = new Set(novas.map(x => x.an.id));
  // tira o que o resultados.js ja copiou (mesma revisao em resultados.json)
  const antes = Array.isArray(dados.analisesResultados) ? dados.analisesResultados : [];
  const fica = antes.filter(a => a && !ids.has(a.id) && !(porId.get(a.id) && porId.get(a.id).analise && (porId.get(a.id).analise.revisao || porId.get(a.id).analise.data) === (a.revisao || a.data)));
  dados.analisesResultados = [...novas.map(x => x.an), ...fica];
  for (const f of falhas) log('RECUSADA ' + f);
  log(`publicadas: ${novas.length} (${novas.filter(x => !x.an.semAviso).length} com aviso); ja copiadas retiradas: ${antes.length - fica.length - antes.filter(a => a && ids.has(a.id)).length}; recusadas: ${falhas.length}; lista: ${dados.analisesResultados.length}`);
  return { novas: novas.map(x => x.an), falhas, dados };
}

if (require.main === module) {
  const ler = a => JSON.parse(fs.readFileSync(a, 'utf8'));
  const advogados = {};
  for (const f of fs.readdirSync(PASTA).filter(f => /_advogado\.json$/.test(f))) { try { const a = ler(path.join(PASTA, f)); if (a && a.ticker && typeof a.advogado === 'string') advogados[a.ticker] = a.advogado; } catch (e) { } }
  // acoes: contraponto do 06 vai para analises/<T>.json -> evolucaoTrimestres.advogado
  for (const [t, txt] of Object.entries(advogados)) {
    const arq = path.join(RAIZ, 'analises', t + '.json'); if (!fs.existsSync(arq)) continue;
    try { const a = ler(arq); const e = a.evolucaoTrimestres; const lim = G.limparTexto(txt, 1500);
      if (e && lim && e.advogado !== lim) { e.advogado = lim; fs.writeFileSync(arq, JSON.stringify(a, null, 2) + '\n', 'utf8'); console.log(`${t}: contraponto do 06 na evolucao dos trimestres`); } } catch (er) { console.log(`${t}: analises ilegivel (${er.message})`); }
  }
  const arquivos = fs.readdirSync(PASTA).filter(f => /\.json$/.test(f) && !/_advogado\.json$/.test(f)).map(f => { try { return [f, ler(path.join(PASTA, f))]; } catch (e) { return [f, null]; } });
  const arqDados = path.join(RAIZ, 'carteira_dados.json');
  const r = publicar({ resultados: ler(path.join(RAIZ, 'resultados.json')), dados: ler(arqDados), arquivos, advogados, org: ler(path.join(RAIZ, 'especialistas', 'org.json')) });
  if (!process.argv.includes('--simular') && r.novas.length) fs.writeFileSync(arqDados, JSON.stringify(r.dados, null, 2) + '\n', 'utf8');
  process.exit(r.falhas.length && !r.novas.length ? 1 : 0);
}
module.exports = { publicar };
