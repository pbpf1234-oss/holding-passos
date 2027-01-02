'use strict';
// ROBO DE PROVENTOS v2 (09/12/2026). Roda no GitHub Actions (.github/workflows/proventos.yml).
// Monitora os ANUNCIOS OFICIAIS dos ativos em carteira (CVM RAD para acoes, Fundos.NET para FIIs) e os dados estruturados
// da B3; classifica pela DATA OFICIAL do anuncio; avisa no ntfy UMA vez por revisao do evento; grava proventos_eventos.json
// (lido pelo app). Regras: proventos_regras.js. Arquitetura e contrato: docs/PROVENTOS_ARQUITETURA.md.
// Uso: node proventos.js            (fora do GitHub Actions roda em SIMULACAO: nao envia ntfy, so mostra)
//      PROVENTOS_ENVIAR=1 node proventos.js   (envia de verdade, use so se souber o que faz)
const fs = require('fs');
const path = require('path');
const R = require('./proventos_regras.js');
const F = require('./proventos_fontes.js');
let PDF = null; try { PDF = require('./proventos_pdf.js'); } catch (e) { PDF = null; }

const ARQ = 'proventos_eventos.json', ARQ_ENVIOS = 'proventos_envios.json'; // envios: livro-razao das reservas/entregas por revisao (commitado junto com o estado)
const MAX_TENTATIVAS_AVISO = 3;
// Feriados sem pregao na B3 (2026-2027). Fora desta lista, so fim de semana e considerado.
const FERIADOS_B3 = new Set(['2026-01-01', '2026-02-16', '2026-02-17', '2026-04-03', '2026-04-21', '2026-05-01', '2026-06-04', '2026-09-07', '2026-10-12', '2026-11-02', '2026-11-20', '2026-12-24', '2026-12-25', '2026-12-31',
  '2027-01-01', '2027-02-08', '2027-02-09', '2027-03-26', '2027-04-21', '2027-05-27', '2027-09-07', '2027-10-12', '2027-11-02', '2027-11-15', '2027-11-20', '2027-12-24', '2027-12-31']);
const somaDias = (iso, n) => new Date(Date.parse(iso + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
function proximoPregao(iso) { // data-ex = 1o pregao depois da data-com
  let d = somaDias(iso, 1);
  for (let i = 0; i < 10; i++) { const w = new Date(d + 'T12:00:00Z').getUTCDay(); if (w !== 0 && w !== 6 && !FERIADOS_B3.has(d)) return d; d = somaDias(d, 1); }
  return d;
}
const lerJson = (dir, f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8').replace(/^﻿/, ''));
function gravarAtomico(dir, f, obj) { // arquivo temporario + troca: nunca deixa JSON pela metade
  const alvo = path.join(dir, f), tmp = alvo + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 1) + '\n', 'utf8');
  fs.renameSync(tmp, alvo);
}

// ───────────── estado ─────────────
function carregarEstado(dir) {
  const p = path.join(dir, ARQ);
  if (!fs.existsSync(p)) return { inicial: true, est: { versao: 2, eventos: [], cobertura: {}, radVistos: {}, fnetVistos: {}, pdfLidos: {}, saude: {}, sincronizacoes: [] } };
  let est;
  try { est = lerJson(dir, ARQ); } catch (e) { throw new Error(`ESTADO ILEGIVEL (${ARQ}): ${e.message}. Abortado sem enviar nada.`); }
  if (est.versao !== 2 || !Array.isArray(est.eventos)) throw new Error(`ESTADO COM ESQUEMA INESPERADO (${ARQ}). Abortado sem enviar nada.`);
  for (const k of ['cobertura', 'radVistos', 'fnetVistos', 'pdfLidos', 'saude']) est[k] = est[k] || {};
  est.sincronizacoes = est.sincronizacoes || [];
  return { inicial: false, est };
}
// chaves do robo antigo (Yahoo: ticker|data-ex|valor) = provento ja tratado pelo sistema anterior; evita reaviso na transicao
function legadoYahoo(dir) {
  try { const v = lerJson(dir, 'proventos_estado.json').vistos || {}; const s = new Set(); for (const k of Object.keys(v)) { const [t, d] = k.split('|'); s.add(t + '|' + d); } return s; } catch (e) { return new Set(); }
}

// ───────────── aviso ntfy ─────────────
function enviarNtfyPadrao({ fetch, url, topico }) {
  return async (titulo, corpo, extra = {}) => {
    const c = new AbortController(), to = setTimeout(() => c.abort(), 15000);
    try {
      const h = { Title: titulo.normalize('NFD').replace(/[̀-ͯ]/g, ''), Tags: extra.tags || 'moneybag' };
      if (extra.click) h.Click = extra.click;
      const r = await fetch(url + topico, { method: 'POST', headers: h, body: corpo, signal: c.signal });
      if (!r.ok) { const e = new Error('ntfy HTTP ' + r.status); e.http = true; throw e; }
      return 'enviado';
    } finally { clearTimeout(to); }
  };
}

// ───────────── utilitarios do evento ─────────────
function prepararEvento(ev) {
  ev.tipo = R.normalizarTipo(ev.tipoFonte || ev.tipo) || 'OUTRO';
  if (ev.dataCom && !ev.dataEx) ev.dataEx = proximoPregao(ev.dataCom);
  ev.chave = R.chaveEvento(ev);
  return ev;
}
// troca entre "informado" (B3), "ate" e "indefinido" na MESMA data e leitura nossa do aviso original, nao novidade da empresa
function mudancasRelevantes(antigo, novo) {
  return R.diferencas(antigo, novo).filter(m => !(m.campo === 'pagamento' && (m.de.data || '') === (m.para.data || '') && m.de.tipo !== 'confirmado' && m.para.tipo !== 'confirmado'));
}
const revisao = ev => `${ev.chave}#r${ev.rev || 1}`;

// ───────────── execucao ─────────────
async function rodar(opt = {}) {
  const dir = opt.dir || __dirname, agora = opt.agora ? opt.agora() : new Date(), hoje = R.hojeBR(agora), log = opt.log || console.log;
  const ctx = { fetch: opt.fetch || fetch, tel: {}, agora }, sleep = opt.sleep || (ms => new Promise(r => setTimeout(r, ms)));
  const env = process.env.PROVENTOS_ENVIAR, simulacao = opt.simulacao != null ? opt.simulacao : env === '0' ? true : !(process.env.GITHUB_ACTIONS === 'true' || env === '1');
  const enviar = opt.enviar || enviarNtfyPadrao({ fetch: ctx.fetch, url: process.env.NTFY_URL || 'https://ntfy.sh/', topico: process.env.NTFY_TOPIC || 'holding-paulo-passos-9842' });
  const { inicial, est } = carregarEstado(dir);
  const dados = lerJson(dir, 'carteira_dados.json'), cad = lerJson(dir, 'proventos_cadastro.json').ativos || {};
  let cot = {}; try { cot = lerJson(dir, 'cotacoes.json').cotacoes || {}; } catch (e) { cot = {}; }
  const legado = legadoYahoo(dir);
  let razao = {}; // livro-razao: ausente = comeca vazio; ilegivel = ERRO (apagar reservas causaria reenvio)
  if (fs.existsSync(path.join(dir, ARQ_ENVIOS))) { try { razao = lerJson(dir, ARQ_ENVIOS).envios || {}; } catch (e) { throw new Error(`LIVRO DE ENVIOS ILEGIVEL (${ARQ_ENVIOS}): ${e.message}. Abortado sem enviar nada.`); } }
  const gravarRazao = () => { const corte = somaDias(hoje, -400); for (const k of Object.keys(razao)) if ((razao[k].em || '').slice(0, 10) < corte) delete razao[k]; gravarAtomico(dir, ARQ_ENVIOS, { versao: 1, envios: razao }); };
  const porChave = new Map(est.eventos.map(e => [e.chave, e]));
  const falhas = [], vistosAgora = new Set(), okB3Acao = new Set(), okOficial = new Set();
  const cont = { novos: 0, atrasados: 0, atualizacoes: 0, historicos: 0, avisosEnviados: 0, falhas: 0, semDataOficial: 0 };
  const pend = []; // avisos a enviar: { ev, cls, mud, grupo }
  const alvos = (dados.ativos || []).filter(a => a.qtd > 0 && (a.classe === 'acoes' || a.classe === 'fiis') && !/\s/.test(a.ticker));
  let movs = []; try { movs = (lerJson(dir, 'premissas.json').movimentos || []); } catch (e) { movs = []; } // so para a quantidade na data-com do aviso do app
  const pausa = () => sleep(opt.pausaMs != null ? opt.pausaMs : 350);

  // 1) coleta por ativo
  const coletados = [];
  for (const a of alvos) {
    const c = cad[a.ticker];
    const ativo = c ? { ticker: a.ticker, isin: c.isin, emissor: c.emissor, codCvm: c.codCvm, cnpj: c.cnpj } : null;
    let evs = [], oficialOk = false;
    try {
      if (!ativo || !ativo.isin || !ativo.emissor) throw new Error('sem cadastro (ISIN/emissor) em proventos_cadastro.json');
      if (a.classe === 'acoes') {
        evs = (await F.b3Acao(ctx, ativo)).eventos; oficialOk = true; okB3Acao.add(a.ticker); await pausa();
        if (ativo.codCvm) { try { await anunciosRad(ctx, est, ativo, evs, hoje, pausa); } catch (e) { falhas.push(`CVM RAD ${a.ticker}: ${e.message}`); } }
      } else {
        if (ativo.cnpj) {
          try { evs = await eventosFnet(ctx, est, ativo, pausa); oficialOk = true; } catch (e) { falhas.push(`Fundos.NET ${a.ticker}: ${e.message}`); }
        }
        try { // B3 confere/complementa (sem hora); mesma chave do Fundos.NET
          const b3 = (await F.b3Fundo(ctx, ativo)).eventos; await pausa(); oficialOk = true;
          const ja = new Set(evs.map(e => e.idFonte));
          for (const e of b3) if (!ja.has(e.idFonte)) evs.push(e);
        } catch (e) { if (!oficialOk) throw e; falhas.push(`B3 fundos ${a.ticker}: ${e.message}`); }
      }
    } catch (e) { falhas.push(`${a.ticker}: ${e.message}`); }
    if (!oficialOk) { // rede de seguranca: Yahoo (so data-ex)
      try {
        for (const y of await F.yahooDiv(ctx, a.ticker)) {
          if (y.dataEx < somaDias(hoje, -5)) continue;
          evs.push({ ticker: a.ticker, classeAtivo: a.classe, tipoFonte: a.classe === 'fiis' ? 'RENDIMENTO' : 'PROVENTO', valor: y.valor, valorBase: 'bruto', dataEx: y.dataEx,
            pagamento: { tipo: 'indefinido' }, situacao: 'aprovado', idFonte: `yh:${a.ticker}|${y.dataEx}`, reserva: true,
            fonte: 'Yahoo Finance (reserva: fonte oficial indisponivel; valor pode somar parcelas e tipos)' });
        }
        await pausa();
      } catch (e) { falhas.push(`Yahoo ${a.ticker}: ${e.message}`); }
    }
    if (oficialOk) okOficial.add(a.ticker);
    for (const ev of evs) { ev.classeAtivo = ev.classeAtivo || a.classe; coletados.push(prepararEvento(ev)); }
  }

  // 2) reconciliacao com o estado
  const novosPorTicker = {};
  const chavesColetadas = new Set(coletados.map(e => e.chave));
  // A6: a chave pode mudar quando a fonte completa a aprovacao ou corrige a data-com; o registro antigo (que sumiu da fonte) e o MESMO ato
  const acharAlias = ev => { const c = est.eventos.filter(e => !e.reserva && !ev.reserva && e.chave !== ev.chave && !chavesColetadas.has(e.chave) && e.situacao !== 'substituido'
    && e.ticker === ev.ticker && e.tipo === ev.tipo && (e.parcela || 1) === (ev.parcela || 1) && e.isin === ev.isin
    && ((e.dataCom && e.dataCom === ev.dataCom) || (e.aprovadoEm && e.aprovadoEm === ev.aprovadoEm && e.dataCom !== ev.dataCom))); return c.length === 1 ? c[0] : null; }; // so concilia candidato UNICO (inclui "nao_localizado" de uma rodada de lacuna)
  for (const ev of coletados) {
    vistosAgora.add(ev.chave);
    let ant = porChave.get(ev.chave);
    if (!ant) { const al = acharAlias(ev); if (al) { // a identidade de ENTREGA acompanha o ato: registros de aviso e livro-razao passam para a chave nova
        const pre = al.chave + '#', nova = ev.chave + '#';
        for (const r of al.avisos || []) if (String(r.rev || '').startsWith(pre)) r.rev = nova + r.rev.slice(pre.length);
        for (const k of Object.keys(razao)) if (k.startsWith(pre)) { razao[nova + k.slice(pre.length)] = razao[k]; delete razao[k]; }
        porChave.delete(al.chave); ev.aliases = (al.aliases || []).concat([al.chave]); if (!ev.aprovadoEm && al.aprovadoEm) ev.aprovadoEm = al.aprovadoEm; ant = al; } }
    if (!ant) {
      // ja visto pela reserva (Yahoo) com a mesma data-ex? funde: nao e evento novo
      const reserva = !ev.reserva && est.eventos.find(e => e.reserva && e.ticker === ev.ticker && e.dataEx === ev.dataEx && e.situacao !== 'substituido');
      // C-02: reserva (Yahoo) de provento que a fonte oficial ja registrou (mesmo ticker + data-ex): nao e novidade
      const oficial = ev.reserva && est.eventos.find(e => !e.reserva && e.ticker === ev.ticker && e.dataEx === ev.dataEx && e.situacao !== 'substituido' && e.situacao !== 'cancelado');
      const primeiraCobertura = inicial || !est.cobertura[ev.ticker];
      ev.detectadoEm = agora.toISOString(); ev.atualizadoEm = ev.detectadoEm; ev.rev = 1; ev.historico = []; ev.avisos = [];
      let cls = R.classificar(ev, { agora, sincronizacaoInicial: false });
      // 1a cobertura do ticker (ativo novo / estado perdido): tudo historico, exceto anuncio oficial recente cuja data-ex ainda nao chegou
      // (o robo antigo, pelo Yahoo, so via o provento na data-ex: entao nao foi avisado)
      if (primeiraCobertura && !(cls.classe === 'novo' && ev.dataEx && ev.dataEx > hoje)) cls = { classe: 'historico', avisar: false, rotulo: 'Informacao historica', sincronizacao: true };
      if (cls.avisar && legado.has(ev.ticker + '|' + ev.dataEx)) cls = { ...cls, avisar: false, jaAvisadoPor: 'robo anterior (Yahoo)' };
      if (reserva) { // A3: so cala o oficial se a reserva foi entregue (ou ficou incerta); reserva que falhou/foi simulada nao avisou ninguem
        const entregue = (reserva.avisos || []).some(x => x.status === 'enviado' || x.status === 'incerto' || x.status === 'enviando');
        reserva.situacao = 'substituido'; reserva.substituidoPor = ev.chave;
        if (cls.avisar && entregue) cls = { ...cls, avisar: false, jaAvisadoPor: 'aviso de reserva' };
      }
      if (cls.avisar && oficial) { cls = { ...cls, avisar: false, jaAvisadoPor: 'fonte oficial' }; ev.situacao = 'substituido'; ev.substituidoPor = oficial.chave; }
      ev.classe = cls.classe; if (cls.jaAvisadoPor) ev.jaAvisadoPor = cls.jaAvisadoPor;
      porChave.set(ev.chave, ev); est.eventos.push(ev);
      if (cls.classe === 'historico') { cont.historicos++; if (cls.sincronizacao) (novosPorTicker[ev.ticker] = novosPorTicker[ev.ticker] || { h: 0 }).h++; }
      else if (cls.classe === 'atrasado') cont.atrasados++;
      else if (cls.classe === 'sem_data_oficial') cont.semDataOficial++;
      else cont.novos++;
      if (cls.avisar) pend.push({ ev, cls, mud: null });
    } else {
      // preserva o que o robo ja sabia: anuncio oficial, leitura do aviso (ate/confirmado) e historico
      if (!ev.anuncio && ant.anuncio) ev.anuncio = ant.anuncio;
      if (ev.pagamento && ant.pagamento && ev.pagamento.tipo === 'informado' && ant.pagamento.data === ev.pagamento.data) ev.pagamento = ant.pagamento;
      if (ant.valorEstimado && ev.valorEstimado == null) ev.valorEstimado = ant.valorEstimado;
      // C-03: o que veio do aviso oficial (aliquota, link, fonte) nao se perde quando a B3 so repete o evento
      if (ant.aliquotaAviso != null && ev.aliquotaAviso == null) ev.aliquotaAviso = ant.aliquotaAviso;
      if (ant.link && !ev.link) ev.link = ant.link;
      if (ant.anuncio && /CVM RAD/.test(ant.fonte || '') && !/CVM RAD/.test(ev.fonte || '')) ev.fonte = ant.fonte;
      if (ant.situacao === 'substituido' && ev.reserva) { ev.situacao = 'substituido'; ev.substituidoPor = ant.substituidoPor; }
      const mud = mudancasRelevantes(ant, ev);
      for (const k of ['detectadoEm', 'classe', 'historico', 'avisos', 'rev', 'jaAvisadoPor', 'anuncioBuscadoEm']) if (ant[k] !== undefined && ev[k] === undefined) ev[k] = ant[k];
      if (ant.atualizadoEm && !mud.length) ev.atualizadoEm = ant.atualizadoEm;
      if (mud.length && ant.situacao === 'substituido') { /* A3: registro substituido nao entra em nenhuma fila de aviso */ }
      else if (mud.length) {
        ev.rev = (ant.rev || 1) + 1; ev.atualizadoDaFonte = !!ev.atualizadoDaFonte; ev.atualizadoEm = ev.atualizadoEm || agora.toISOString(); // C-04: sem hora da fonte, atualizadoEm e so a hora do robo
        ev.historico = (ant.historico || []).concat([{ em: agora.toISOString(), mudancas: mud }]);
        cont.atualizacoes++;
        const vivo = !ev.pagamento || !ev.pagamento.data || ev.pagamento.data >= somaDias(hoje, -3);
        Object.assign(ant, ev); // atualiza no lugar (mesmo objeto da lista)
        if (vivo && ant.classe !== 'historico' || vivo && mud.some(m => /cancelamento|confirmacao_pagamento|alteracao_pagamento|correcao/.test(m.tipo))) pend.push({ ev: ant, cls: { classe: ant.classe }, mud }); // C-03: registra o aviso no objeto guardado
      } else Object.assign(ant, ev);
      if (ant.origem === 'aviso_oficial' && !ev.reserva) delete ant.origem; // a B3 ja publicou o ato: volta a valer a regra normal de desaparecimento
      porChave.set(ant.chave, ant); // (A6) mantem o indice certo se a chave migrou
    }
  }
  // evento de acao com pagamento futuro que sumiu da B3 (ticker lido com sucesso): possivel cancelamento ou correcao da data-com
  for (const e of est.eventos) {
    if (vistosAgora.has(e.chave) || e.reserva || e.classeAtivo !== 'acoes' || !okB3Acao.has(e.ticker)) continue;
    if (e.origem === 'aviso_oficial') continue; // cadastrado de aviso oficial da empresa (proventos_cadastrar.js) enquanto a B3 atrasa: sumir da B3 nao e cancelamento
    if (e.situacao === 'aprovado' && e.pagamento && e.pagamento.data && e.pagamento.data >= hoje) {
      e.situacao = 'nao_localizado'; e.historico = (e.historico || []).concat([{ em: agora.toISOString(), mudancas: [{ campo: 'situacao', tipo: 'nao_localizado' }] }]);
    }
  }
  for (const t of okOficial) if (!est.cobertura[t]) est.cobertura[t] = agora.toISOString(); // 1a leitura oficial completa do ticker

  // C-01/C-06: aviso que falhou (HTTP) ou so foi simulado volta para a fila (limite de MAX_TENTATIVAS_AVISO falhas por revisao)
  const jaNaFila = new Set(pend.map(p => p.ev));
  for (const e of est.eventos) {
    if (jaNaFila.has(e) || e.situacao === 'substituido') continue;
    const rv = revisao(e), regs = (e.avisos || []).filter(x => x.rev === rv), ult = regs[regs.length - 1];
    if (!ult || (ult.status !== 'falhou' && ult.status !== 'simulado' && ult.status !== 'pendente')) continue;
    if (regs.some(x => x.status === 'enviado' || x.status === 'incerto' || x.status === 'enviando')) continue;
    if (Date.parse(ult.em) < agora.getTime() - 3 * 864e5) continue; // aviso velho demais: nao ressuscita
    const mud = ult.tipo === 'atualizacao' ? ((e.historico || []).slice(-1)[0] || {}).mudancas || null : null;
    pend.push({ ev: e, cls: { classe: ult.classe || e.classe }, mud });
  }

  // 3) avisos (agrupa parcelas do mesmo ato num aviso so)
  const grupos = new Map();
  for (const p of pend) { const g = (p.mud ? 'm:' : 'n:') + (p.ev.idFonte || p.ev.chave); if (!grupos.has(g)) grupos.set(g, []); grupos.get(g).push(p); }
  // persistencia duravel: opt.persistir(fase) ou, no workflow, PROVENTOS_SALVAR_CMD (commit + push + conferencia no remoto). Erro = lanca.
  const persistir = async fase => {
    if (simulacao) return;
    if (opt.persistir) return opt.persistir(fase);
    const cmd = process.env.PROVENTOS_SALVAR_CMD;
    if (cmd) require('child_process').execSync(cmd, { stdio: 'inherit', timeout: 300000, cwd: dir, env: { ...process.env, PROVENTOS_FASE: fase } });
  };
  const salvar = () => { est.eventos = [...porChave.values()]; gravarAtomico(dir, ARQ, montarArquivo(est, ctx, agora, cont, falhas, alvos.length)); };
  const emAndamento = st => st === 'enviado' || st === 'incerto' || st === 'enviando';
  // FASE A: monta a fila INTEIRA (nada e enviado ainda)
  const fila = []; // { ps, titulo, corpo, tipo, click, resumo? }
  for (const grupo of grupos.values()) {
    // A4: cada parcela responde pela PROPRIA revisao (idempotencia e limite de tentativas item a item)
    const ps = grupo.filter(x => {
      if (x.ev.situacao === 'substituido') return false;
      const led = razao[revisao(x.ev)];
      if (led && emAndamento(led.status)) { // reserva/entrega ja registrada no livro-razao: se o estado perdeu o registro, restaura
        const rv = revisao(x.ev);
        if (!(x.ev.avisos || []).some(r => r.rev === rv && emAndamento(r.status))) x.ev.avisos = (x.ev.avisos || []).concat([{ em: led.em, rev: rv, tipo: led.tipo || 'anuncio', status: led.status, recuperado: true }]);
        return false;
      }
      const ult = (x.ev.avisos || []).filter(r => r.rev === revisao(x.ev));
      if (ult.some(r => emAndamento(r.status))) return false; // idempotencia (simulado/pendente nao contam: nada foi enviado)
      return ult.filter(r => r.status === 'falhou').length < MAX_TENTATIVAS_AVISO;
    });
    if (!ps.length) continue;
    ps.sort((x, y) => (x.ev.parcela || 1) - (y.ev.parcela || 1));
    const p0 = ps[0], ev0 = p0.ev, at = alvos.find(a => a.ticker === ev0.ticker) || {};
    const mudAll = p0.mud ? (() => { const v = new Set(), o = []; for (const x of ps) for (const m of x.mud || []) { const k = JSON.stringify(m); if (!v.has(k)) { v.add(k); o.push(m); } } return o; })() : null;
    const base = ps.length > 1 && !p0.mud ? { ...ev0, valor: ps.reduce((s, x) => s + x.ev.valor, 0), parcela: undefined } : ev0;
    const q = cot[ev0.ticker];
    const m = R.montarAviso(base, { precoMedio: at.pm, classe: at.classe }, q && q.p ? { preco: q.p, em: q.t } : null, agora, p0.cls, mudAll);
    let corpo = m.corpo;
    if (ps.length > 1 && p0.mud) { // atualizacao de varias parcelas: lista a situacao de pagamento de cada uma
      const geral = R.textoPagamento(base, hoje).join('\n') + '\nFonte:';
      const bl = ps.map(x => `${x.ev.parcela}) ${R.textoPagamento(x.ev, hoje)[0].replace(/\.$/, '')}`).join('\n');
      if (corpo.includes(geral)) corpo = corpo.replace(geral, () => `Parcelas (situacao atual):\n${bl}\nFonte:`);
    }
    if (ps.length > 1 && !p0.mud) {
      const linhas = ps.map(x => `${x.ev.parcela}) R$ ${R.nfValor(x.ev.valor)} - ${R.textoPagamento(x.ev, hoje)[0].replace(/\.$/, '')}`);
      const bloco = `Parcelas (valor por ${at.classe === 'fiis' ? 'cota' : 'acao'}):\n${linhas.join('\n')}\nFonte:`;
      const geral = R.textoPagamento(base, hoje).join('\n') + '\nFonte:'; // C-10: a linha geral de pagamento seria so a da 1a parcela
      corpo = (corpo.includes(geral) ? corpo.replace(geral, () => bloco) : corpo.replace(/\nFonte:/, () => '\n' + bloco))
        .replace(/^(Valor[^\n]*?)\.?$/m, '$1 (soma das parcelas).');
    }
    fila.push({ ps, titulo: m.titulo, corpo, tipo: p0.mud ? 'atualizacao' : 'anuncio', classe: p0.cls && p0.cls.classe, click: ev0.anuncio && ev0.anuncio.link || ev0.link || undefined, ticker: ev0.ticker,
      receber: textoReceber(base, at, movs, hoje) });
  }
  // resumo unico da sincronizacao (ativo novo ou primeira execucao): entra na MESMA fila
  if (!simulacao) for (const reg of est.sincronizacoes) if (reg.envio === 'pendente') fila.push({ resumo: true, reg, titulo: 'Holding PP - proventos sincronizados', corpo: reg.resumo, ticker: 'resumo' }); // resumo que nao saiu por falha da reserva
  const sinc = Object.entries(novosPorTicker);
  if (sinc.length) {
    const h = sinc.reduce((s, [, v]) => s + v.h, 0), n = pend.filter(p => !p.mud).length;
    const resumo = `Sincronizacao concluida: ${h} registro(s) historico(s) importado(s) sem aviso individual (${sinc.map(([t]) => t).join(', ')}) e ${n} novo(s) anuncio(s) identificado(s).`;
    const reg = { em: agora.toISOString(), historicos: h, novos: n, tickers: sinc.map(([t]) => t), resumo };
    est.sincronizacoes = (est.sincronizacoes || []).concat([reg]).slice(-20);
    if (simulacao) log('\n[SIMULACAO] ' + resumo);
    else fila.push({ resumo: true, reg, titulo: 'Holding PP - proventos sincronizados', corpo: resumo, ticker: 'resumo' });
  }
  const itensReais = fila.filter(f => !f.resumo);
  if (simulacao) {
    for (const f of itensReais) {
      for (const x of f.ps) x.ev.avisos = (x.ev.avisos || []).concat([{ em: agora.toISOString(), tipo: f.tipo, classe: f.classe, titulo: f.titulo, status: 'simulado', rev: revisao(x.ev) }]);
      log(`\n[SIMULACAO - nao enviado] ${f.titulo}\n${f.corpo}` + (f.receber ? `\n[aviso do app] ${f.receber}` : ''));
    }
  } else if (fila.length) {
    // FASE B: marca TODOS como "enviando", grava e persiste UMA vez ANTES de qualquer POST
    for (const f of itensReais) for (const x of f.ps) {
      x.ev.avisos = (x.ev.avisos || []).concat([{ em: agora.toISOString(), tipo: f.tipo, classe: f.classe, titulo: f.titulo, status: 'enviando', rev: revisao(x.ev) }]);
      razao[revisao(x.ev)] = { em: agora.toISOString(), tipo: f.tipo, status: 'enviando' };
    }
    for (const f of fila) if (f.resumo) f.reg.envio = 'enviando';
    salvar(); gravarRazao();
    try { await persistir('reserva'); }
    catch (e) { // nada foi enviado: devolve os itens a fila (status "pendente", elegivel a reenvio sem gastar tentativa) e termina com erro
      for (const f of itensReais) for (const x of f.ps) { x.ev.avisos[x.ev.avisos.length - 1].status = 'pendente'; delete razao[revisao(x.ev)]; }
      for (const f of fila) if (f.resumo) f.reg.envio = 'pendente'; // sai na proxima rodada
      salvar(); gravarRazao();
      throw new Error(`RESERVA DURAVEL FALHOU (${e.message}): ${fila.length} aviso(s) NAO enviado(s); nada foi enviado nesta rodada.`);
    }
    // FASE C: envia todos
    for (const f of fila) {
      let st;
      try { await enviar(f.titulo, f.corpo, f.resumo ? { tags: 'arrows_counterclockwise' } : { click: f.click }); st = 'enviado'; if (!f.resumo) cont.avisosEnviados++; }
      catch (e) { st = e.http ? 'falhou' : 'incerto'; if (!f.resumo) cont.falhas++; falhas.push(`ntfy ${f.ticker}: ${e.message}`); }
      if (f.resumo) { f.reg.envio = st; continue; }
      for (const x of f.ps) { x.ev.avisos[x.ev.avisos.length - 1].status = st; if (st === 'falhou') delete razao[revisao(x.ev)]; else razao[revisao(x.ev)].status = st; }
    }
    // FASE C2 (dono, 01/01/2027: "anunciou, tem que chegar no meu celular quanto vou receber"): aviso do APP (Web Push cifrado,
    // so o aparelho inscrito le) com o valor a receber pela quantidade lancada. O ntfy (topico publico) continua SEM o total.
    if (!simulacao && opt.push !== false) {
      const reais = fila.filter(f => !f.resumo && f.receber);
      if (reais.length) {
        let push = null; try { push = await require('./resultados.js').prepararPush(opt, dir, log, falhas); } catch (e) { falhas.push('aviso do app (proventos): ' + e.message); }
        if (push) {
          for (const f of reais) {
            const corpoApp = f.receber + '\n\n' + f.corpo.replace(/^(NOVO ANUNCIO|ATUALIZACAO|ANUNCIO|IDENTIFICADO COM ATRASO)\n/, '');
            try { await push.enviar({ titulo: f.titulo, corpo: corpoApp, it: { id: 'prov-' + (f.ps[0].ev.idFonte || f.ps[0].ev.chave) } }); } catch (e) { falhas.push(`aviso do app ${f.ticker}: ${e.message}`); }
          }
          try { await push.fechar(); } catch (e) { falhas.push('aviso do app (proventos): ' + e.message); }
        }
      }
    }
    // FASE D: grava os resultados e persiste de novo. Se isto falhar, o remoto fica com "enviando" = incerto na proxima rodada (nunca reenvia)
    salvar(); gravarRazao();
    try { await persistir('desfecho'); } catch (e) { falhas.push('desfecho dos avisos nao gravado no remoto (ficam como incertos): ' + e.message); }
  }
  // poda: guarda 400 dias de historico e tudo com pagamento futuro
  const corte = somaDias(hoje, -400);
  for (const [k, e] of porChave) if ((e.dataCom || e.dataEx || '9999') < corte && !(e.pagamento && e.pagamento.data >= hoje)) porChave.delete(k);
  est.eventos = [...porChave.values()];
  const arq = montarArquivo(est, ctx, agora, cont, falhas, alvos.length, true);
  if (!simulacao || opt.gravarEmSimulacao) gravarAtomico(dir, ARQ, arq);
  if (!simulacao) gravarRazao(); // garante que o arquivo exista (checkout limpo sem avisos nao pode quebrar o git add)
  log(`proventos v2: ${alvos.length} ativos | novos ${cont.novos} | atrasados ${cont.atrasados} | sem data oficial ${cont.semDataOficial} | atualizacoes ${cont.atualizacoes} | historicos ${cont.historicos} | avisos ${cont.avisosEnviados} | falhas ${falhas.length} | status ${arq.saude.status}${simulacao ? ' | SIMULACAO' : ''}`);
  falhas.forEach(f => log('  falha ' + f));
  return arq;
}

// Anuncio oficial das acoes: documento do RAD que divulgou o ato (entrega mais antiga entre aprovacao e aprovacao+3 dias)
async function anunciosRad(ctx, est, ativo, evs, hoje, pausa) {
  // recarga unica de ate 300 dias (o RAD volta vazio em janelas muito longas); depois so os atos dos ultimos 5 dias sao rebuscados
  const buscado = e => { const x = est.eventos.find(y => y.chave === R.chaveEvento(e)); return x && x.anuncioBuscadoEm; };
  const precisa = evs.filter(e => e.aprovadoEm && e.aprovadoEm >= somaDias(hoje, -300) && (pdfPendente(est, e) || !temAnuncio(est, e) && (!buscado(e) || e.aprovadoEm >= somaDias(hoje, -5))));
  const janelas = [[somaDias(hoje, -7), hoje]];
  if (precisa.length) { const ds = precisa.map(e => e.aprovadoEm).sort(); janelas.push([ds[0], [somaDias(ds[ds.length - 1], 3), hoje].sort()[0]]); }
  const docs = new Map();
  for (const [de, ate] of janelas) { for (const d of await F.radListar(ctx, ativo.codCvm, de, ate)) if (d.protocolo) docs.set(d.protocolo + 'v' + d.versao, d); await pausa(); }
  const doDia = d => F.instBR(d.entrega);
  const cands = [...docs.values()].filter(F.radEhProvento).map(d => ({ ...d, inst: doDia(d), dia: (doDia(d) || '').slice(0, 10) })).filter(d => d.inst).sort((a, b) => a.inst.localeCompare(b.inst));
  for (const e of evs) {
    const ja = anuncioSalvo(est, e);
    if (ja) {
      e.anuncio = ja;
      if (pdfPendente(est, e) && e.aprovadoEm) { // C-05: PDF do aviso falhou antes: tenta reler (silencioso)
        const av = cands.find(x => F.radAssunto(x) === 'anuncio' && /aviso aos acionistas|fato relevante|comunicado/i.test(x.categoria) && x.dia >= e.aprovadoEm && x.dia <= somaDias(e.aprovadoEm, 3)) || cands.find(x => x.protocolo === ja.protocolo);
        if (av) await lerAvisoPdf(ctx, est, av, e, pausa); else e.pdfPendente = true;
      }
      continue;
    }
    if (!e.aprovadoEm) continue;
    if (precisa.includes(e)) e.anuncioBuscadoEm = hoje;
    const d = cands.find(x => F.radAssunto(x) === 'anuncio' && x.dia >= e.aprovadoEm && x.dia <= somaDias(e.aprovadoEm, 3));
    if (!d) continue;
    let em = d.inst;
    try { const cab = await F.radCabecalho(ctx, d.protocolo); em = F.instBR(cab.envio) || em; await pausa(); } catch (err) { /* fica com hh:mm da lista */ }
    e.anuncio = { em, horaConfirmada: true, fonte: 'CVM RAD (' + d.categoria.trim() + ')', protocolo: d.protocolo, link: F.linkRad(d.protocolo) };
    e.link = e.anuncio.link; e.fonte = 'B3 + CVM RAD';
    // o tipo de pagamento ("ate", data firme, a definir) se le no Aviso aos Acionistas do mesmo ato, se houver
    const aviso = cands.find(x => F.radAssunto(x) === 'anuncio' && /aviso aos acionistas|fato relevante|comunicado/i.test(x.categoria) && x.dia >= e.aprovadoEm && x.dia <= somaDias(e.aprovadoEm, 3)) || d;
    await lerAvisoPdf(ctx, est, aviso, e, pausa);
  }
  // avisos de atualizacao (data de pagamento definida / ajuste) ainda nao lidos: aplicam aos eventos do ticker
  for (const d of cands.filter(x => F.radAssunto(x) !== 'anuncio' && !est.radVistos[x.protocolo + 'v' + x.versao])) {
    const kd = d.protocolo + 'v' + d.versao, prev = est.pdfLidos[kd];
    if (prev && prev.erro && Date.parse(prev.em) > ctx.agora.getTime() - 36e5) continue; // A5: retentativa espacada (1h) enquanto o PDF nao abre
    const r = await lerAvisoPdf(ctx, est, d, null, pausa);
    const falhou = !r && est.pdfLidos[kd] && est.pdfLidos[kd].erro;
    if (falhou) continue; // A5: segue pendente (nao marca como visto) ate o PDF abrir
    let casou = false;
    if (r && r.pagamento && r.pagamento.tipo === 'confirmado' && r.pagamento.data) {
      for (const e of evs) if (e.pagamento && e.pagamento.data === r.pagamento.data && e.pagamento.tipo !== 'confirmado') {
        e.pagamento = { tipo: 'confirmado', data: r.pagamento.data }; e.atualizadoEm = d.inst; e.atualizadoDaFonte = true; e.linkAtualizacao = F.linkRad(d.protocolo); casou = true;
      }
      if (!casou && d.dia >= somaDias(hoje, -6)) continue; // A5: a B3 ainda nao trouxe o evento correspondente: mantem pendente (sai da janela de 7 dias do RAD sozinho)
    }
    est.radVistos[kd] = d.inst;
  }
}
function anuncioSalvo(est, e) { const k = R.chaveEvento(e); const x = est.eventos.find(y => y.chave === k); return x && x.anuncio ? x.anuncio : null; }
const temAnuncio = (est, e) => !!anuncioSalvo(est, e);
const pdfPendente = (est, e) => { const k = R.chaveEvento(e), x = est.eventos.find(y => y.chave === k); return !!(x && x.pdfPendente); };
// Le o PDF do aviso (se o modulo proventos_pdf.js existir) para saber se o pagamento e "ate", confirmado ou a definir
async function lerAvisoPdf(ctx, est, doc, ev, pausa) {
  if (!PDF || !doc.seq) { if (ev) ev.pdfPendente = false; return null; }
  const k = doc.protocolo + 'v' + doc.versao;
  let r = est.pdfLidos[k] && est.pdfLidos[k].r;
  if (!r) {
    try { const buf = await F.radPdf(ctx, doc); await pausa(); r = PDF.lerAviso(PDF.textoPdf(buf)); est.pdfLidos[k] = { em: (ctx.agora || new Date()).toISOString(), r }; }
    catch (err) { est.pdfLidos[k] = { em: (ctx.agora || new Date()).toISOString(), erro: err.message }; if (ev) ev.pdfPendente = true; return null; }
  }
  if (ev) ev.pdfPendente = false;
  if (ev && r && ev.pagamento && ev.pagamento.tipo === 'informado') {
    const pp = (r.pagamento && r.pagamento.porParcela) || [];
    const alvo = pp[(ev.parcela || 1) - 1] || r.pagamento;
    // a data da B3 manda: se o aviso original falava em outra data, a B3 ja registrou uma definicao posterior
    const mesmaData = !alvo || !alvo.data || alvo.data === ev.pagamento.data;
    if (alvo && alvo.tipo === 'ate' && mesmaData) ev.pagamento = { tipo: 'ate', data: ev.pagamento.data };
    else if (alvo && alvo.tipo === 'confirmado' && alvo.data === ev.pagamento.data) ev.pagamento = alvo.termo ? { tipo: 'confirmado', data: alvo.data, termo: alvo.termo } : { tipo: 'confirmado', data: alvo.data };
    else if (alvo && alvo.tipo === 'indefinido' && mesmaData) ev.pagamento = ev.pagamento.data ? { tipo: 'ate', data: ev.pagamento.data } : { tipo: 'indefinido' };
    if (r.valorEstimado) ev.valorEstimado = true;
    if (typeof r.aliquotaJcp === 'number') ev.aliquotaAviso = r.aliquotaJcp;
  }
  return r;
}
// FIIs: documentos "Rendimentos e Amortizacoes" do Fundos.NET; XML so de documento novo ou nova versao
async function eventosFnet(ctx, est, ativo, pausa) {
  const out = [];
  const docs = await F.fnetListar(ctx, ativo.cnpj, 4); await pausa();
  for (const d of docs) {
    const k = d.id + 'v' + d.versao;
    if (est.fnetVistos[k]) { out.push(...(est.fnetVistos[k].eventos || []).map(e => JSON.parse(JSON.stringify(e)))); continue; }
    const xml = await F.fnetXml(ctx, d.id); await pausa();
    const evs = F.fnetXmlParaEventos(xml, ativo, d);
    est.fnetVistos[k] = { em: new Date().toISOString(), eventos: evs };
    out.push(...evs);
  }
  // versao vigente por ato: duas versoes da mesma base/tipo nao podem coexistir (a antiga nao reverte a retificacao)
  const vig = new Map();
  for (const e of out) {
    const k = R.chaveEvento(e), a = vig.get(k), v = x => (x.anuncio && x.anuncio.em || '') + '|' + String(x.anuncio && x.anuncio.versao || 0).padStart(4, '0');
    if (!a || v(e) > v(a)) vig.set(k, e);
  }
  return [...vig.values()];
}

// ───────────── arquivo publicado (contrato do app) ─────────────
function proximaExecucao(agora) { // espelha o cron de proventos.yml (que e em UTC; Brasilia = UTC-3): seg-sex 11-23h UTC e ter-sab 0-2h UTC a cada 30 min; sab/dom as 0,3,12,15,18,21h UTC (minuto 15)
  const base = Math.floor(agora.getTime() / 6e4) * 6e4;
  for (let k = 1; k <= 8 * 1440; k++) {
    const t = new Date(base + k * 6e4), w = t.getUTCDay(), h = t.getUTCHours(), mi = t.getUTCMinutes();
    if ((mi === 0 || mi === 30) && ((h >= 11 && w >= 1 && w <= 5) || (h <= 2 && w >= 2 && w <= 6))) return t.toISOString();
    if (mi === 15 && (w === 0 || w === 6) && [0, 3, 12, 15, 18, 21].includes(h)) return t.toISOString();
  }
  return null;
}
function montarArquivo(est, ctx, agora, cont, falhas, nAtivos, final) {
  const hoje = R.hojeBR(agora), ontem = somaDias(hoje, -1), fontes = {};
  const antes = (est.saude && est.saude.fontes) || {};
  for (const f of ['b3', 'cvm_rad', 'fundosnet', 'yahoo']) {
    const t = ctx.tel[f], a = antes[f] || {};
    fontes[f] = t ? { ok: t.erros === 0, chamadas: t.chamadas, erros: t.erros, ultimaConsultaOk: t.ultimaConsultaOk || a.ultimaConsultaOk || null, ultimoErro: t.erros ? t.ultimoErro : null, msTotal: t.ms }
      : { ok: null, chamadas: 0, erros: 0, ultimaConsultaOk: a.ultimaConsultaOk || null, ultimoErro: null };
  }
  const primarias = ['b3', 'cvm_rad', 'fundosnet'].map(f => fontes[f]).filter(f => f.chamadas > 0);
  const todasFalharam = primarias.length && primarias.every(f => f.erros === f.chamadas);
  const indisp = ['b3', 'cvm_rad', 'fundosnet'].filter(f => fontes[f].chamadas > 0 && fontes[f].erros === fontes[f].chamadas);
  const status = !primarias.length || todasFalharam ? 'falha' : falhas.length ? 'parcial' : 'atualizado';
  const rotulo = status === 'falha' ? 'Falha de sincronizacao' : status === 'parcial' ? (indisp.length ? `Fonte indisponivel: ${indisp.join(', ')}` : 'Parcialmente atualizado') : 'Atualizado nas fontes monitoradas';
  const dias = { ...((est.saude && est.saude.dias) || {}) };
  const d = dias[hoje] = dias[hoje] || { novos: 0, atrasados: 0, semDataOficial: 0, atualizacoes: 0, historicos: 0, avisosEnviados: 0, falhas: 0, execucoes: 0 };
  /* C-07: so conta no arquivo final (os intermediarios, antes do envio, congelavam 0) */ if (final && !cont._contado) { for (const k of Object.keys(cont)) if (k !== '_contado') d[k] = (d[k] || 0) + cont[k]; d.execucoes = (d.execucoes || 0) + 1; cont._contado = true; }
  for (const k of Object.keys(dias)) if (k < somaDias(hoje, -14)) delete dias[k];
  const det = est.eventos.filter(e => e.anuncio && e.anuncio.em && e.detectadoEm && e.classe !== 'historico' && e.detectadoEm >= somaDias(hoje, -30))
    .map(e => (Date.parse(e.detectadoEm) - Date.parse(R.instante(e.anuncio.em) || e.anuncio.em)) / 6e4).filter(x => isFinite(x) && x >= 0);
  const incertos = est.eventos.reduce((s, e) => s + (e.avisos || []).filter(a => a.status === 'incerto' || a.status === 'enviando').length, 0);
  const saude = {
    status, rotulo, ultimaExecucao: agora.toISOString(),
    ultimaExecucaoOk: status === 'atualizado' ? agora.toISOString() : (est.saude && est.saude.ultimaExecucaoOk) || null,
    proximaExecucaoPrevista: proximaExecucao(agora), ativosMonitorados: nAtivos, fontes, dias,
    hoje: dias[hoje], ontem: dias[ontem] || null,
    tempoMedioDeteccaoMin: det.length ? Math.round(det.reduce((s, x) => s + x, 0) / det.length) : null,
    avisosIncertos: incertos, falhas: falhas.slice(0, 40)
  };
  est.saude = saude;
  const ord = e => (e.anuncio && (R.instante(e.anuncio.em) || {}).toISOString ? R.instante(e.anuncio.em).toISOString() : e.anuncio && e.anuncio.em) || e.dataCom || e.dataEx || '';
  const eventos = est.eventos.slice().sort((a, b) => String(ord(b)).localeCompare(String(ord(a)))).map(e => ({ ...e, revisao: revisao(e) }));
  return { versao: 2, geradoEm: agora.toISOString(), config: { NOVO_ATE_DIAS: R.CONFIG.NOVO_ATE_DIAS, ATRASO_ATE_DIAS: R.CONFIG.ATRASO_ATE_DIAS },
    saude, eventos, sincronizacoes: est.sincronizacoes || [], cobertura: est.cobertura, radVistos: est.radVistos, fnetVistos: est.fnetVistos, pdfLidos: est.pdfLidos };
}

// Quanto o dono recebe deste provento: quantidade LANCADA no app na data-com (data-com futura = quantidade de hoje,
// "se mantiver ate a data-com"). So vai no aviso do app (cifrado); nunca no ntfy publico.
function textoReceber(ev, at, movs, hoje) {
  if (!at || !(at.qtd > 0) || !(ev && ev.valor > 0)) return null;
  const R = require('./proventos_regras.js'), fii = at.classe === 'fiis', un = fii ? 'cota' : 'acao', uns = fii ? 'cotas' : 'acoes';
  const dc = ev.dataCom || null, futura = !dc || dc >= hoje;
  let q = +at.qtd;
  if (!futura) for (const m of movs || []) if (m.papel === at.ticker && m.data > dc) q -= (+m.qtd || 0);
  q = Math.round(q * 1e8) / 1e8;
  q = Math.floor(q + 1e-9); // fracao de acao/cota da B3 vai a leilao e nao recebe provento (ex.: HGLG11 da incorporacao)
  if (!(q > 0)) return `Voce nao tinha ${uns} de ${at.ticker} na data-com (${R.dataBR(dc)}) pelos lancamentos do app: nada a receber.`;
  const bl = R.brutoLiquido(ev, hoje) || {}, liq = bl.liquido != null ? bl.liquido : ev.valor, bruto = bl.bruto != null ? bl.bruto : ev.valor;
  const tot = Math.floor(q * liq * 100 + 1e-9) / 100;
  const qs = String(q).replace('.', ',');
  const ir = bl.aliquota > 0 ? ` (liquido de IR; bruto R$ ${R.nf(Math.floor(q * bruto * 100 + 1e-9) / 100, 2)})` : '';
  return futura
    ? `Voce vai receber R$ ${R.nf(tot, 2)}${ir}: ${qs} ${q === 1 ? un : uns} x R$ ${R.nfValor(liq)}, se mantiver as ${uns} ate a data-com${dc ? ' (' + R.dataBR(dc) + ')' : ''}.`
    : `Voce vai receber R$ ${R.nf(tot, 2)}${ir}: ${qs} ${q === 1 ? un : uns} x R$ ${R.nfValor(liq)} (${uns} que voce tinha na data-com, ${R.dataBR(dc)}).`;
}

module.exports = { textoReceber, rodar, proximoPregao, proximaExecucao, mudancasRelevantes, carregarEstado, montarArquivo, FERIADOS_B3 };
if (require.main === module) rodar().catch(e => { console.error('ERRO: ' + (e && e.stack || e)); process.exit(1); });
