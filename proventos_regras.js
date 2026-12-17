'use strict';
// REGRAS CENTRAIS DE PROVENTOS (fonte unica: robo proventos.js no servidor E app.js no navegador).
// Funcoes puras, sem rede. Qualquer regra de DY, YoC, imposto, classificacao temporal, prazo de pagamento,
// identidade do evento ou texto de aviso mora AQUI. Testes: node --test testes/
// Principios do dono (09/12/2026): data OFICIAL do anuncio em primeiro lugar; nada antigo como novo;
// prazo maximo nao vira data confirmada; nenhum valor total a receber; nada inventado; fuso de Brasilia.
(function (raiz, fabrica) {
  const m = fabrica();
  if (typeof module === 'object' && module.exports) module.exports = m; else raiz.ProvRegras = m;
})(typeof self !== 'undefined' ? self : this, function () {

  // ───────────── configuracao (criterios ajustaveis) ─────────────
  const CONFIG = {
    TZ: 'America/Sao_Paulo',
    NOVO_ATE_DIAS: 3,        // anuncio oficial com ate N dias corridos quando detectado = novo (hoje/ontem/recente)
    ATRASO_ATE_DIAS: 30,     // de N+1 ate este limite = "identificado com atraso" (avisa, marcado como atrasado)
    // acima de ATRASO_ATE_DIAS = historico: importa em silencio (entra so no resumo da sincronizacao)
    CASAS_VALOR: 4, CASAS_PCT: 2,
    YOC_MAX_PCT: 100,        // provento isolado > preco medio = preco medio invalido (omitido)
    COTACAO_MAX_HORAS: 96    // cotacao mais velha que isto nao e usada no DY (fim de semana + feriado cabem)
  };

  // ───────────── tributacao (pessoa fisica residente) ─────────────
  // Cada regra tem vigencia por DATA DO FATO GERADOR (pagamento ou credito). Ver docs/TRIBUTACAO_PROVENTOS.md.
  // aliquota null = isento na fonte para PF; 'variavel' = depende de condicao individual que o sistema nao conhece.
  const TRIBUTACAO = [
    { tipo: 'JCP', de: '0000-01-01', ate: '2025-12-31', aliquota: 0.15, norma: 'Lei 9.249/1995, art. 9, par. 2' },
    { tipo: 'JCP', de: '2026-01-01', ate: '9999-12-31', aliquota: 0.175, norma: 'LC 224/2025, art. 8 (Lei 9.249/1995, art. 9, par. 2)' },
    { tipo: 'DIVIDENDO', de: '0000-01-01', ate: '9999-12-31', aliquota: null, norma: 'Lei 9.249/1995, art. 10',
      obs: 'Isento na fonte para o provento por acao; desde 01/01/2026 ha retencao de 10% sobre o TOTAL do mes quando a mesma empresa paga mais de R$ 50 mil no mes a mesma pessoa (Lei 9.250/1995, art. 6-A, Lei 15.270/2025) - depende da posicao, nao aplicado por acao.' },
    { tipo: 'RENDIMENTO', de: '0000-01-01', ate: '9999-12-31', aliquota: null, norma: 'Lei 11.033/2004, art. 3, III',
      obs: 'Isento para PF se: cotas so em bolsa, fundo com 100+ cotistas, cotista com menos de 10% (ligados < 30%).' }
  ];

  // ───────────── utilitarios de data (sempre em Brasilia) ─────────────
  const fmtPartes = new Intl.DateTimeFormat('en-CA', { timeZone: CONFIG.TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  function partesBR(inst) { // Date|string -> {dia:'AAAA-MM-DD', hora:'HH:MM'} no fuso de Brasilia (null se invalido)
    const d = inst instanceof Date ? inst : new Date(inst);
    if (isNaN(d)) return null;
    const p = Object.fromEntries(fmtPartes.formatToParts(d).map(x => [x.type, x.value]));
    return { dia: `${p.year}-${p.month}-${p.day}`, hora: `${p.hour}:${p.minute}` };
  }
  // dia civil valido de calendario (rejeita 2026-02-30)
  function ehDia(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    const d = new Date(s + 'T00:00:00Z');
    return !isNaN(d) && d.toISOString().slice(0, 10) === s;
  }
  // instante: ISO com hora. Sem fuso explicito = hora de Brasilia (as fontes B3/CVM publicam no horario de Brasilia).
  function instante(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s) || !ehDia(s.slice(0, 10))) return null;
    const comFuso = /(Z|[+-]\d{2}:?\d{2})$/.test(s) ? s : s + '-03:00';
    const d = new Date(comFuso);
    return isNaN(d) ? null : d;
  }
  const dataBR = iso => iso ? iso.slice(0, 10).split('-').reverse().join('/') : '';
  const diasEntre = (a, b) => Math.round((Date.parse(b.slice(0, 10) + 'T00:00:00Z') - Date.parse(a.slice(0, 10) + 'T00:00:00Z')) / 864e5);
  const hojeBR = agora => partesBR(agora || new Date()).dia;

  // Data oficial do anuncio. ev.anuncio = { em: 'AAAA-MM-DD' | ISO com hora, horaConfirmada: bool, fonte }
  // Retorna { dia, hora|null, inst|null } em Brasilia, ou null se nao confirmada OU no futuro (dado suspeito nao vira noticia).
  function anuncioOficial(ev, agora) {
    const a = ev && ev.anuncio, ref = agora || new Date();
    if (!a || !a.em) return null;
    if (ehDia(a.em)) return a.em > hojeBR(ref) ? null : { dia: a.em, hora: null, inst: null };
    const d = instante(a.em);
    if (!d || d.getTime() - ref.getTime() > 5 * 6e4) return null;
    const p = partesBR(d);
    return { dia: p.dia, hora: a.horaConfirmada === false ? null : p.hora, inst: d };
  }

  // ───────────── numeros ─────────────
  // Arredondamento unico "away from zero" (mesma regra do motor do Comite). toPrecision(15) corrige o ruido binario
  // (1,005 -> 1,01); limite conhecido: valores com 16+ algarismos significativos colados num empate tambem sobem.
  function rnd(v, casas) {
    if (v == null || !isFinite(v)) return null;
    const f = Math.pow(10, casas), x = Math.abs(v) * f;
    return Math.sign(v) * Math.round(Number(x.toPrecision(15))) / f;
  }
  function nf(v, casas) {
    if (v == null || !isFinite(v)) return '—';
    const r = rnd(v, casas);
    return (r === 0 ? 0 : r).toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
  }
  // valor por acao com as casas que a fonte usou (min 2, max 8): correcoes pequenas nao somem na tela
  function nfValor(v) {
    if (v == null || !isFinite(v)) return '—';
    const dec = (String(+v.toPrecision(12)).split('.')[1] || '').length;
    return nf(v, Math.min(8, Math.max(CONFIG.CASAS_VALOR, dec)));
  }
  const valido = v => typeof v === 'number' && isFinite(v) && v > 0;

  // ───────────── tipo e imposto ─────────────
  function normalizarTipo(t) {
    const s = String(t || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (/JCP|JURO|JRS CAP|CAPITAL PROPRIO/.test(s)) return 'JCP';
    if (/AMORTIZ/.test(s)) return 'AMORTIZACAO';
    if (/RENDIMENTO/.test(s)) return 'RENDIMENTO';
    if (/DIVIDEND/.test(s)) return 'DIVIDENDO';
    return s ? 'OUTRO' : null;
  }
  function regraImposto(tipo, dataFato) {
    const t = normalizarTipo(tipo), d = (dataFato || '').slice(0, 10);
    if (!t || !d || !TRIBUTACAO.some(r => r.tipo === t)) return null;
    return TRIBUTACAO.find(r => r.tipo === t && r.de <= d && d <= r.ate) || null;
  }
  // Valor POR ACAO bruto x liquido. Nunca aplica imposto 2x.
  //  ev.valor          = valor por acao como a fonte publicou; ev.valorBase = 'bruto' (padrao) | 'liquido'
  //  ev.valorLiquido   = liquido informado pela fonte (quando houver)
  //  ev.creditoEm      = data do credito contabil (fato gerador do JCP junto com o pagamento), se a fonte informar
  // Fato gerador do IR na fonte = pagamento OU credito (o que vier primeiro). Liquido calculado e sempre ESTIMATIVA.
  function brutoLiquido(ev, hojeISO) {
    const tipo = normalizarTipo(ev.tipo);
    if (!valido(ev.valor)) return null;
    if (ev.valorBase === 'liquido') return { bruto: null, liquido: ev.valor, aliquota: null, estimado: false, norma: 'valor liquido informado pela fonte' };
    const bruto = ev.valor;
    if (valido(ev.valorLiquido)) return { bruto, liquido: ev.valorLiquido, aliquota: null, estimado: false, norma: 'informado pela fonte' };
    if (tipo === 'JCP' && typeof ev.aliquotaAviso === 'number' && ev.aliquotaAviso > 0 && ev.aliquotaAviso < 1)
      return { bruto, liquido: bruto * (1 - ev.aliquotaAviso), aliquota: ev.aliquotaAviso, estimado: false, norma: 'aliquota informada no aviso da empresa', doAviso: true };
    if (tipo === 'AMORTIZACAO') return { bruto, liquido: null, aliquota: null, estimado: false, norma: null, obs: 'Amortizacao e devolucao de capital: nao e renda nem rendimento isento; reduz o custo da cota.' };
    const pg = ev.pagamento && ehDia(ev.pagamento.data) ? ev.pagamento.data : null;
    const datas = [ev.creditoEm, ev.pagamento && ev.pagamento.tipo === 'confirmado' ? pg : null].filter(ehDia).sort();
    const fato = datas[0] || null;
    if (tipo === 'JCP' && !ehDia(ev.creditoEm) && ev.aprovadoEm && ev.aprovadoEm < '2026-01-01' && (!pg || pg >= '2026-01-01'))
      return { bruto, liquido: null, aliquota: null, estimado: true, norma: 'LC 224/2025', obs: 'JCP aprovado em 2025 e pago em 2026: IR de 15% se o credito ocorreu em 2025, ou 17,5% se so foi creditado/pago em 2026. Confira o aviso da empresa.' };
    const r = regraImposto(tipo, fato || pg || hojeISO);
    if (!r) return { bruto, liquido: null, aliquota: null, estimado: false, norma: null };
    if (r.aliquota == null) return { bruto, liquido: bruto, aliquota: 0, estimado: false, norma: r.norma, obs: r.obs };
    return { bruto, liquido: bruto * (1 - r.aliquota), aliquota: r.aliquota, estimado: true, norma: r.norma, fatoGerador: fato };
  }

  // ───────────── indicadores (por provento isolado, nunca anualizado) ─────────────
  // cot = { preco, em: ISO do horario de mercado da cotacao }. Sem horario confiavel ou velha demais = sem DY.
  function idadeCotacaoHoras(cot, agora) {
    const d = cot && cot.em ? (instante(cot.em) || null) : null;
    if (!d) return null;
    const h = ((agora || new Date()) - d) / 36e5;
    return h < -0.1 ? null : h;
  }
  function dividendYield(valor, cot, agora) {
    if (!valido(valor) || !cot || !valido(cot.preco)) return null;
    const h = idadeCotacaoHoras(cot, agora);
    if (h == null || h > CONFIG.COTACAO_MAX_HORAS) return null;
    return valor / cot.preco * 100;
  }
  function yieldOnCost(valor, precoMedio) {
    if (!valido(valor) || !valido(precoMedio)) return null;
    const yc = valor / precoMedio * 100;
    return yc > CONFIG.YOC_MAX_PCT ? null : yc; // acima disso o preco medio cadastrado esta errado: nao exibir
  }

  // ───────────── pagamento ─────────────
  // ev.pagamento = { tipo: 'confirmado'|'informado'|'ate'|'previsao'|'indefinido', data?: 'AAAA-MM-DD', mes?: 'AAAA-MM' }
  // ev.situacao  = 'proposto' (depende de AGO/condicao) | 'aprovado' | 'cancelado' | 'pago'
  const MESES = ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  function textoPagamento(ev, hojeISO) {
    const p = ev.pagamento || { tipo: 'indefinido' }, L = [];
    if (ev.situacao === 'cancelado') return ['Provento CANCELADO pela empresa.'];
    if (p.tipo === 'confirmado' && ehDia(p.data)) {
      const dd = hojeISO ? diasEntre(hojeISO, p.data) : null;
      if (ev.situacao === 'pago') L.push(`Pagamento realizado pela empresa em ${dataBR(p.data)} (segundo a fonte).`);
      else if (dd != null && dd < 0) L.push(`Pagamento estava marcado para ${dataBR(p.data)}.`);
      else if (ev.situacao === 'proposto') L.push(`Pagamento proposto para ${dataBR(p.data)}.`);
      else if (p.termo === 'previsto') L.push(`Pagamento previsto para ${dataBR(p.data)} (data informada pela empresa).`);
      else L.push(`Pagamento confirmado para ${dataBR(p.data)}` + (dd === 0 ? ' (hoje).' : dd === 1 ? ' (amanha).' : dd != null ? ` (faltam ${dd} dias).` : '.'));
    } else if (p.tipo === 'informado' && ehDia(p.data)) {
      // data registrada na B3 sem conferencia no aviso: a B3 grava prazo maximo como se fosse data firme
      L.push(`Pagamento: ${dataBR(p.data)} (data registrada na B3; pode ser prazo maximo).`, 'Confira o aviso oficial para a data exata.');
    } else if (p.tipo === 'ate' && ehDia(p.data)) {
      L.push(`Pagamento ate ${dataBR(p.data)}.`, 'Data exata ainda nao definida.');
    } else if (p.tipo === 'previsao' && /^\d{4}-(0[1-9]|1[0-2])/.test(p.mes || p.data || '')) {
      const [y, mm] = (p.mes || p.data).split('-');
      L.push(`Previsao de pagamento: ${MESES[+mm - 1]} de ${y}.`, 'Aguardando confirmacao da data.');
    } else L.push('Data de pagamento ainda nao divulgada pela empresa.');
    if (ev.situacao === 'proposto') L.push('PROPOSTA: depende de aprovacao em assembleia; ainda nao e provento aprovado.');
    return L;
  }

  // ───────────── identidade do evento (idempotencia) ─────────────
  // Com ID oficial da fonte (ex.: protocolo CVM/Fundos.NET + parcela) usa ele. Sem ID: ticker|tipo|data-com|parcela.
  // Nao entram valor nem pagamento (podem ser corrigidos/confirmados depois) nem data de aprovacao (pode chegar depois).
  // Parcelas do mesmo ato precisam vir numeradas pelo coletor (ordem de pagamento); valores iguais nao colidem.
  function chaveEvento(ev) {
    if (ev.idFonte) return `id:${ev.idFonte}|${ev.parcela || 1}`;
    return [String(ev.ticker || '').trim().toUpperCase(), normalizarTipo(ev.tipo), ev.dataCom || ev.dataEx || '?', ev.parcela || 1].join('|');
  }
  // Mudancas relevantes entre duas versoes do MESMO evento (todas, cancelamento primeiro).
  function diferencas(antigo, novo) {
    const out = [];
    if (novo.situacao === 'cancelado' && antigo.situacao !== 'cancelado') out.push({ campo: 'situacao', tipo: 'cancelamento' });
    const pa = antigo.pagamento || { tipo: 'indefinido' }, pn = novo.pagamento || { tipo: 'indefinido' };
    const marca = p => `${p.tipo || 'indefinido'}|${p.data || ''}|${p.mes || ''}`;
    if (marca(pa) !== marca(pn)) {
      const tipo = pn.tipo === 'confirmado' && pa.tipo !== 'confirmado' ? 'confirmacao_pagamento'
        : pa.tipo === 'confirmado' && pn.tipo !== 'confirmado' ? 'retirada_confirmacao' : 'alteracao_pagamento';
      out.push({ campo: 'pagamento', tipo, de: pa, para: pn });
    }
    const casas = x => (String(+x.toPrecision(12)).split('.')[1] || '').length;
    const difNum = (a, b) => { if (!valido(a) || !valido(b)) return false; // so tolera diferenca de arredondamento quando a fonte menos precisa tem 4+ casas (ex.: Yahoo 6 x B3 11)
      const c = Math.min(casas(a), casas(b)); return c >= 4 ? rnd(a, c) !== rnd(b, c) : a !== b; };
    if (difNum(antigo.valor, novo.valor)) out.push({ campo: 'valor', tipo: 'correcao', de: antigo.valor, para: novo.valor });
    if (difNum(antigo.valorLiquido, novo.valorLiquido)) out.push({ campo: 'valorLiquido', tipo: 'correcao', de: antigo.valorLiquido, para: novo.valorLiquido });
    for (const c of ['dataCom', 'dataEx']) if (antigo[c] && novo[c] && antigo[c] !== novo[c]) out.push({ campo: c, tipo: 'correcao', de: antigo[c], para: novo[c] });
    if (antigo.situacao === 'proposto' && novo.situacao === 'aprovado') out.push({ campo: 'situacao', tipo: 'aprovacao' });
    if (novo.situacao === 'pago' && antigo.situacao !== 'pago') out.push({ campo: 'situacao', tipo: 'pagamento_realizado' });
    return out;
  }

  // ───────────── classificacao temporal ─────────────
  // ctx = { agora: Date, sincronizacaoInicial: bool }  -> { classe, avisar, rotulo }
  // classe: novo | atrasado | historico | sem_data_oficial
  function classificar(ev, ctx) {
    const agora = (ctx && ctx.agora) || new Date(), hoje = hojeBR(agora), mes = hoje.slice(0, 7);
    if (ctx && ctx.sincronizacaoInicial) return { classe: 'historico', avisar: false, rotulo: 'Informacao historica' };
    const an = anuncioOficial(ev, agora);
    if (!an) {
      // sem data oficial confiavel: avisa so se ALGUM marco ainda esta por vir, dizendo que a data do anuncio nao foi confirmada
      const p = ev.pagamento || {};
      const vivo = [ev.dataCom, ev.dataEx, p.data].some(d => ehDia(d) && d >= hoje) || (p.mes && p.mes >= mes);
      if (!vivo) return { classe: 'historico', avisar: false, rotulo: 'Informacao historica' };
      return { classe: 'sem_data_oficial', avisar: true, rotulo: 'Anuncio (data oficial nao confirmada)' };
    }
    const idade = diasEntre(an.dia, hoje);
    if (idade > CONFIG.ATRASO_ATE_DIAS) return { classe: 'historico', avisar: false, rotulo: 'Informacao historica' };
    if (idade > CONFIG.NOVO_ATE_DIAS) return { classe: 'atrasado', avisar: true, rotulo: 'Anuncio identificado com atraso' };
    return { classe: 'novo', avisar: true, rotulo: idade === 0 ? 'Anunciado hoje' : idade === 1 ? 'Anunciado ontem' : 'Novo anuncio' };
  }
  // "Anunciado hoje, as 09h30" / "ontem, as 18h45 (apos o fechamento)" / "em 05/12/2026, as 19h15"
  // Pregao regular da B3 termina no maximo 18h00 (com o call); antes das 10h00 nao ha pregao regular.
  function textoAnuncio(ev, agora) {
    const an = anuncioOficial(ev, agora);
    if (!an) return 'Data oficial do anuncio nao confirmada.';
    const d = diasEntre(an.dia, hojeBR(agora)), h = an.hora ? `, as ${an.hora.replace(':', 'h')}` : '';
    const sess = an.hora ? (an.hora >= '18:00' ? ' (apos o fechamento do mercado)' : an.hora < '10:00' ? ' (antes da abertura do mercado)' : '') : '';
    if (d === 0) return `Anunciado hoje${h}${sess}.`;
    if (d === 1) return `Anunciado ontem${h}${sess}.`;
    return `Anunciado em ${dataBR(an.dia)}${h}${sess}.`;
  }

  // ───────────── texto do aviso (NUNCA mostra valor total a receber) ─────────────
  // pos = { precoMedio, classe: 'acoes'|'fiis'|... } ; cot = { preco, em } ; cls = classificar(...) ; mudancas = diferencas(...)
  const NOME_TIPO = { DIVIDENDO: 'Dividendo', JCP: 'JCP', RENDIMENTO: 'Rendimento', AMORTIZACAO: 'Amortizacao', OUTRO: 'Provento' };
  const PRIORIDADE = ['cancelamento', 'confirmacao_pagamento', 'retirada_confirmacao', 'alteracao_pagamento', 'correcao', 'aprovacao', 'pagamento_realizado'];
  function montarAviso(ev, pos, cot, agora, cls, mudancas) {
    agora = agora || new Date();
    const hoje = hojeBR(agora), tipo = normalizarTipo(ev.tipo) || 'OUTRO';
    const cl = (pos && pos.classe) || ev.classeAtivo || ev.classe_ativo || null;
    const fii = cl ? cl === 'fiis' : (tipo === 'RENDIMENTO' || tipo === 'AMORTIZACAO');
    const un = fii ? 'cota' : 'acao', L = [], nome = NOME_TIPO[tipo];
    const muds = (mudancas || []).slice().sort((a, b) => PRIORIDADE.indexOf(a.tipo) - PRIORIDADE.indexOf(b.tipo));
    const mud = muds[0];
    let titulo;
    if (mud && mud.tipo === 'cancelamento') titulo = `${ev.ticker} - ${nome} cancelado`;
    else if (mud && mud.tipo === 'confirmacao_pagamento') titulo = `${ev.ticker} - Data de pagamento confirmada`;
    else if (mud && mud.tipo === 'pagamento_realizado') titulo = `${ev.ticker} - ${nome} pago pela empresa`;
    else if (mud) titulo = `${ev.ticker} - ${nome} atualizado`;
    else titulo = `${ev.ticker} - ${nome} anunciado`;
    const c = cls && cls.classe;
    L.push(mud ? 'ATUALIZACAO' : c === 'atrasado' ? 'IDENTIFICADO COM ATRASO' : c === 'sem_data_oficial' ? 'ANUNCIO' : c === 'historico' ? 'INFORMACAO HISTORICA' : 'NOVO ANUNCIO');
    if (mud) {
      const at = ev.atualizadoDaFonte === true && ev.atualizadoEm && instante(ev.atualizadoEm); // so a hora PUBLICADA pela fonte; hora de varredura do robo nao e divulgacao
      if (at) { const p = partesBR(at); L.push(`Atualizacao divulgada em ${dataBR(p.dia)}, as ${p.hora.replace(':', 'h')}.`); }
      L.push(`Anuncio original: ${textoAnuncio(ev, agora).replace(/^Anunciado /, '').replace(/\.$/, '')}.`);
    } else L.push(textoAnuncio(ev, agora));
    if (c === 'atrasado') L.push('O robo so encontrou este anuncio agora.');
    const bl = brutoLiquido(ev, hoje);
    if (bl && bl.bruto == null) L.push(`Valor liquido: R$ ${nfValor(bl.liquido)} por ${un} (informado pela fonte).`);
    else if (bl && bl.aliquota > 0) {
      L.push(`Valor bruto: R$ ${nfValor(bl.bruto)} por ${un}.`);
      L.push(`Valor liquido${bl.doAviso ? '' : ' estimado'}: R$ ${nf(bl.liquido, CONFIG.CASAS_VALOR)} por ${un} (IR de ${nf(bl.aliquota * 100, 1)}%${bl.doAviso ? ', conforme o aviso da empresa' : bl.fatoGerador ? ' na data do credito/pagamento' : ' na data do pagamento, se a regra atual valer'}).`);
    } else if (bl && valido(bl.liquido) && bl.aliquota == null) {
      L.push(`Valor bruto: R$ ${nfValor(bl.bruto)} por ${un}.`, `Valor liquido: R$ ${nfValor(bl.liquido)} por ${un} (informado pela fonte).`);
    } else if (bl && bl.obs && bl.liquido == null) {
      L.push(`Valor bruto: R$ ${nfValor(bl.bruto)} por ${un}.`, bl.obs);
    } else if (bl) L.push(`Valor: R$ ${nfValor(bl.bruto)} por ${un}${bl.aliquota === 0 ? (fii ? ' (rendimento de FII isento para pessoa fisica, cumpridos os requisitos legais)' : ' (dividendo: sem IR na fonte por acao)') : ''}.`);
    if (tipo !== 'AMORTIZACAO' && bl && valido(bl.bruto)) {
      const dy = dividendYield(bl.bruto, cot, agora), yc = yieldOnCost(bl.bruto, pos && pos.precoMedio), br = bl.aliquota > 0 || (bl.obs && bl.liquido == null) ? ' bruto' : '';
      if (dy != null) { const pc = partesBR(instante(cot.em)); L.push(`Dividend Yield${br} deste provento: ${nf(dy, CONFIG.CASAS_PCT)}% (cotacao R$ ${nf(cot.preco, 2)} de ${dataBR(pc.dia)} ${pc.hora.replace(':', 'h')}).`); }
      else if (cot && valido(cot.preco)) L.push('Dividend Yield: cotacao sem horario confiavel ou desatualizada; nao calculado.');
      if (yc != null) L.push(`Yield on Cost${br}: ${nf(yc, CONFIG.CASAS_PCT)}% (seu preco medio R$ ${nf(pos.precoMedio, 2)}).`);
    }
    if (ev.valorEstimado && (!ev.dataCom || ev.dataCom >= hoje)) L.push('Valor ESTIMADO pela empresa: pode mudar ate a data-com.');
    if (ev.dataCom) L.push(`Data-com: ${dataBR(ev.dataCom)}.`);
    if (ev.dataEx && ev.dataEx !== ev.dataCom) L.push(`Data-ex: ${dataBR(ev.dataEx)}.`);
    if (ev.parcela && ev.parcelas > 1) L.push(`Parcela ${ev.parcela} de ${ev.parcelas}.`);
    for (const m of muds) {
      if (m.campo === 'pagamento') {
        const a = m.de || {};
        if (a.data || a.mes) L.push(`Antes: ${a.tipo === 'ate' ? 'pagamento ate ' : a.tipo === 'previsao' ? 'previsao ' : a.tipo === 'confirmado' ? 'pagamento em ' : ''}${a.data ? dataBR(a.data) : a.mes}.`);
        if (m.tipo === 'retirada_confirmacao') L.push('A data confirmada anteriormente foi retirada pela fonte.');
      } else if (m.tipo === 'correcao') L.push(`Corrigido ${m.campo}: antes ${/data/.test(m.campo) ? dataBR(m.de) : 'R$ ' + nfValor(m.de)}, agora ${/data/.test(m.campo) ? dataBR(m.para) : 'R$ ' + nfValor(m.para)}.`);
      else if (m.tipo === 'aprovacao') L.push('A proposta foi aprovada.');
    }
    L.push(...textoPagamento(ev, hoje));
    L.push(`Fonte: ${ev.fonte || 'nao informada'}${ev.link ? ' - ' + ev.link : ''}.`);
    return { titulo, corpo: L.join('\n') };
  }

  return { CONFIG, TRIBUTACAO, partesBR, ehDia, instante, dataBR, diasEntre, hojeBR, anuncioOficial, rnd, nf, nfValor, normalizarTipo,
    regraImposto, brutoLiquido, idadeCotacaoHoras, dividendYield, yieldOnCost, textoPagamento, chaveEvento, diferencas, classificar,
    textoAnuncio, montarAviso };
});
