'use strict';
// PROVENTOS DA CARTEIRA (refeito em 25/12/2026, pedido do dono): o que ele RECEBEU e o que tem A RECEBER, em reais.
// Regra unica (app, testes e auditoria usam este arquivo):
//   valor = R$ por acao/cota do anuncio oficial (proventos_eventos.json: B3/CVM/Fundos.NET)
//         x quantidade que ele TINHA NA DATA-COM (historico de posicao em premissas.json -> movimentos, base: extratos da B3)
//   liquido = bruto - IR na fonte do JCP (ProvRegras.brutoLiquido: 15% ate 2025, 17,5% desde 2026); dividendo e rendimento de FII = isentos
//   credito do extrato da B3 (premissas.json -> proventosB3) prevalece e marca a linha como "conferido na B3"
// Ativo cujo historico nao fecha com a quantidade atual fica "quantidade nao confirmada" e FORA dos totais (sem chute).
(function (raiz, fab) {
  const PR = (typeof module === 'object' && module.exports) ? require('./proventos_regras.js') : raiz.ProvRegras;
  const m = fab(PR);
  if (typeof module === 'object' && module.exports) module.exports = m; else raiz.ProvCarteira = m;
})(typeof self !== 'undefined' ? self : this, function (PR) {
  const r2 = x => Math.round((x + Math.sign(x) * 1e-9) * 100) / 100;
  // REGRA DE CENTAVOS (deduzida em 26/12/2026 contra 39 linhas do app da B3: 26 recebidas + 13 a receber, 100% de acerto):
  // bruto da linha = qtd x valor por acao TRUNCADO em centavos; IR = bruto truncado x aliquota, TRUNCADO em centavos; liquido = bruto - IR.
  // (arredondar em vez de truncar erra BBDC3 30/04: 1,3359 viraria 1,34 e a B3 mostra 1,33.)
  const tr2 = x => Math.floor(x * 100 + 1e-7) / 100;
  const ehDia = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
  const somaDias = (iso, n) => new Date(Date.parse(iso + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
  const difDias = (a, b) => Math.round((Date.parse(a + 'T12:00:00Z') - Date.parse(b + 'T12:00:00Z')) / 864e5);
  const tipoN = t => (PR && PR.normalizarTipo ? PR.normalizarTipo(t) : String(t || '').toUpperCase()) || 'OUTRO';
  const FORA = new Set(['substituido', 'cancelado', 'nao_localizado']);

  // quantidade na data D = soma dos movimentos com data <= D (compra na propria data-com da direito)
  function qtdEm(movs, papel, data) {
    let q = 0;
    for (const m of movs) if (m.papel === papel && m.data <= data) q += +m.qtd || 0;
    return Math.round(q * 1e8) / 1e8;
  }
  // historico fecha com a posicao atual? (papel fora da carteira precisa somar 0)
  function conciliar(movs, ativos) {
    const atual = {}; for (const a of ativos || []) if (a && a.ticker) atual[a.ticker] = +a.qtd || 0;
    const papeis = new Set([...movs.map(m => m.papel), ...Object.keys(atual)]), out = {};
    for (const p of papeis) {
      const soma = Math.round(movs.filter(m => m.papel === p).reduce((s, m) => s + (+m.qtd || 0), 0) * 1e8) / 1e8;
      out[p] = { soma, atual: atual[p] || 0, ok: Math.abs(soma - (atual[p] || 0)) < 1e-6, temHistorico: movs.some(m => m.papel === p) };
    }
    return out;
  }

  // eventos oficiais validos e sem duplicidade (mesmo papel, tipo, data-com, parcela e valor = um so)
  function eventosValidos(eventos) {
    const vistos = new Map();
    for (const ev of eventos || []) {
      if (!ev || !ev.ticker || !(ev.valor > 0) || FORA.has(ev.situacao) || ev.reserva) continue;
      const com = ehDia(ev.dataCom) ? ev.dataCom : null; if (!com) continue;
      const k = [ev.ticker, tipoN(ev.tipo), com, ev.parcela || 1, (+ev.valor).toFixed(8)].join('|');
      const ja = vistos.get(k);
      if (!ja || (ev.atualizadoEm || '') > (ja.atualizadoEm || '')) vistos.set(k, ev);
    }
    return [...vistos.values()];
  }

  // monta o livro de proventos. ativos = carteira_dados.ativos (classe, qtd, pm); hoje = 'AAAA-MM-DD' (Brasilia)
  function montar({ eventos, movimentos, creditos, ativos, hoje, aReceberB3 }) {
    const movs = (movimentos || []).filter(m => m && m.papel && ehDia(m.data) && Number.isFinite(+m.qtd));
    const RENDA = new Set(['acoes', 'fiis', 'etfs']); // classes que podem pagar provento pela B3 (ETF da B3 como MUND11 tambem)
    const conc = conciliar(movs, (ativos || []).filter(a => RENDA.has(a.classe)));
    const classeDe = {}; for (const a of ativos || []) classeDe[a.ticker] = a.classe;
    // origem do credito: extrato da B3 (padrao) ou informado pelo dono (ex.: dividendo da conta no exterior). So o da B3 ganha o selo "conferido na B3".
    const cred = (creditos || []).filter(c => c && c.papel && ehDia(c.data) && c.valor > 0).map(c => ({ ...c, usado: false, ehB3: (c.origem || 'B3') === 'B3' }));
    const linhas = [], naoConfirmados = new Set();
    for (const ev of eventosValidos(eventos)) {
      const c = conc[ev.ticker];
      if (!c || !c.temHistorico) { if (RENDA.has(classeDe[ev.ticker])) naoConfirmados.add(ev.ticker); continue; }
      const qtdTotal = qtdEm(movs, ev.ticker, ev.dataCom);
      // Fracao de acao/cota da B3 (ex.: 0,73 cota de HGLG11 da incorporacao do LVBI11) vai a leilao e NAO recebe provento:
      // so as unidades inteiras entram; a fracao fica como "a confirmar no extrato da B3", nunca somada (Prumo + CEO, 02/01/2027).
      const clsB3 = classeDe[ev.ticker] || ev.classeAtivo, soInteiras = clsB3 === 'acoes' || clsB3 === 'fiis';
      const qtd = soInteiras ? Math.floor(qtdTotal + 1e-9) : qtdTotal, qtdFracao = soInteiras ? Math.round((qtdTotal - qtd) * 1e8) / 1e8 : 0;
      if (!(qtd > 0)) continue; // nao tinha o ativo na data-com (ou so a fracao): o provento nao e dele
      const tipo = tipoN(ev.tipo), pg = ev.pagamento || {}, dataPg = ehDia(pg.data) ? pg.data : null;
      const bl = PR && PR.brutoLiquido ? PR.brutoLiquido(ev, hoje) : { bruto: ev.valor, liquido: ev.valor, aliquota: 0 };
      const unBruto = bl ? bl.bruto : ev.valor; // fonte que informa so o liquido: bruto desconhecido (null), nunca igual ao liquido
      let unLiq = bl && bl.liquido != null ? bl.liquido : null, aliq = bl ? bl.aliquota : null, liqEstimado = !!(bl && bl.estimado);
      if (unLiq == null && tipo === 'JCP' && unBruto != null) { unLiq = unBruto * (1 - 0.175); aliq = 0.175; liqEstimado = true; } // JCP aprovado em 2025 e pago em 2026: pior caso
      const amortizacao = tipo === 'AMORTIZACAO';
      let bruto = null, liquido = null;
      if (unBruto != null) {
        bruto = tr2(qtd * unBruto);
        if (amortizacao) liquido = null;
        else if (aliq > 0) liquido = r2(bruto - tr2(bruto * aliq));
        else if (aliq === 0 || unLiq == null) liquido = bruto;
        else liquido = tr2(qtd * unLiq); // fonte informou o liquido por acao (sem aliquota)
      } else if (unLiq != null) liquido = tr2(qtd * unLiq); // fonte so informa o liquido: bruto desconhecido
      const futuro = ev.dataCom >= hoje; // data-com de hoje ainda nao garante o direito: so e "a receber" DEPOIS da data-com
      const l = { chave: ev.chave || null, papel: ev.ticker, classe: classeDe[ev.ticker] || ev.classeAtivo || null, tipo, dataCom: ev.dataCom,
        pagamento: dataPg, pagamentoTipo: pg.tipo || 'indefinido', parcela: ev.parcela || 1, parcelas: ev.parcelas || 1,
        qtd, porUnidade: unBruto != null ? unBruto : unLiq, bruto, liquido, liquidoCalculado: liquido, aliquota: aliq, qtdPrevisao: futuro, extraordinario: !!ev.extraordinario,
        liquidoEstimado: liqEstimado, amortizacao, qtdConfirmada: c.ok, fonte: ev.fonte || null, qtdFracao: qtdFracao > 0 ? qtdFracao : undefined,
        status: futuro ? 'anunciado' : dataPg && dataPg <= hoje ? 'recebido' : 'a_receber', conferidoB3: false };
      // credito da B3: mesmo papel, ate 5 dias do pagamento e valor a 2 centavos (o extrato arredonda)
      const k = cred.find(x => !x.usado && x.papel === l.papel && dataPg && Math.abs(difDias(x.data, dataPg)) <= 5 && Math.abs(x.valor - (l.liquido || 0)) <= 0.02 + 0.005 * qtd);
      if (k) { k.usado = true; l.conferidoB3 = k.ehB3; l.origemCredito = k.origem || 'B3'; l.creditoB3 = k.ehB3 ? k.valor : null; l.liquido = k.valor; l.pagamento = k.data; l.status = k.data <= hoje ? 'recebido' : l.status; }
      if (!c.ok) naoConfirmados.add(ev.ticker);
      linhas.push(l);
    }
    // credito da B3 sem anuncio correspondente: entra pelo extrato (a fonte mais forte do que foi pago)
    for (const k of cred.filter(x => !x.usado)) linhas.push({ chave: null, papel: k.papel, classe: classeDe[k.papel] || null, tipo: tipoN(k.tipo), dataCom: null, pagamento: k.data,
      pagamentoTipo: 'pago', parcela: 1, parcelas: 1, qtd: k.qtd || null, porUnidade: k.qtd ? k.valor / k.qtd : null, bruto: null, liquido: k.valor, aliquota: null,
      liquidoEstimado: false, amortizacao: false, qtdConfirmada: true, fonte: k.fonte, status: k.data <= hoje ? 'recebido' : 'a_receber', conferidoB3: k.ehB3, origemCredito: k.origem || 'B3', creditoB3: k.ehB3 ? k.valor : null, soNoExtrato: true });
    for (const l of linhas) l.ir = l.bruto != null && l.liquido != null && !l.amortizacao ? r2(l.bruto - l.liquido) : null; // IR retido = bruto - o que cai na conta (bruto - IR = liquido, ao centavo)
    // confronto com a lista "Proventos a receber" do app da B3 (opcional): papel + data de pagamento + tipo. Linha a receber que a B3 ainda nao mostra = aindaNaoNaB3.
    let soNaB3 = [];
    if (Array.isArray(aReceberB3)) {
      const b3 = aReceberB3.filter(x => x && x.papel && ehDia(x.pagamento) && x.valor > 0).map(x => ({ ...x, usado: false }));
      for (const l of linhas.filter(x => x.status === 'a_receber')) {
        const m = b3.find(x => !x.usado && x.papel === l.papel && x.pagamento === l.pagamento && tipoN(x.tipo) === l.tipo && Math.abs(x.valor - (l.liquido || 0)) <= 0.011);
        if (m) { m.usado = true; l.naB3 = true; l.liquidoB3 = m.valor; l.aindaNaoNaB3 = false; } else { l.naB3 = false; l.liquidoB3 = null; l.aindaNaoNaB3 = true; }
      }
      soNaB3 = b3.filter(x => !x.usado);
    }
    linhas.sort((a, b) => (b.pagamento || '9999-99-99').localeCompare(a.pagamento || '9999-99-99') || a.papel.localeCompare(b.papel));
    return { linhas, soNaB3, conciliacao: conc, naoConfirmados: [...naoConfirmados].sort(), inicio: movs.length ? movs.map(m => m.data).sort()[0] : null };
  }

  // resumo para a tela: filtros de classe e periodo; so entram linhas com quantidade confirmada e que sao renda (amortizacao fora)
  // custo em R$ de um ativo (base do yield on cost): R$ = qtd x PM; ativo em US$ = soma dos movimentos (preco x qtd + taxas, ou total em US$) x cambio da compra.
  // Sem dado para fechar = null (fora do yield on cost, nunca estimado).
  function custoBRL(a, movimentos) {
    if (!a || !(a.qtd > 0) || !(a.pm > 0)) return null;
    if (a.moeda !== 'USD') return a.qtd * a.pm;
    const ms = (movimentos || []).filter(m => m && m.papel === a.ticker && (m.tipo || 'compra') === 'compra');
    if (!ms.length || Math.abs(ms.reduce((s, m) => s + (+m.qtd || 0), 0) - a.qtd) > 1e-6) return null;
    let c = 0;
    for (const m of ms) {
      const us = m.total > 0 ? +m.total : m.preco > 0 ? m.preco * m.qtd + (+m.taxas || 0) : null;
      if (us == null || !(m.cambio > 0)) return null;
      c += us * m.cambio;
    }
    return c;
  }
  function resumir(livro, { hoje, classe = 'todos', periodo = '12m', ativos = [], movimentos = [] } = {}) {
    const ok = livro.linhas.filter(l => l.qtdConfirmada && !l.amortizacao && l.liquido != null && (classe === 'todos' || l.classe === classe));
    const lim12 = somaDias(hoje, -365), ano = hoje.slice(0, 4);
    const noPeriodo = l => periodo === 'tudo' ? true : periodo === 'ano' ? (l.pagamento || '').slice(0, 4) === ano : (l.pagamento || '') > lim12;
    const rec = ok.filter(l => l.status === 'recebido'), arec = ok.filter(l => l.status === 'a_receber'), anun = ok.filter(l => l.status === 'anunciado'); // anunciado = data-com ainda nao passou: fora do total a receber
    const soma = ls => r2(ls.reduce((s, l) => s + l.liquido, 0));
    const recPer = rec.filter(noPeriodo), rec12 = rec.filter(l => (l.pagamento || '') > lim12);
    // media mensal: recebido em 12 meses / meses com posicao (no maximo 12), sem anualizar provento isolado
    const ini = livro.inicio || hoje;
    const meses = Math.max(1, Math.min(12, (+hoje.slice(0, 4) - +ini.slice(0, 4)) * 12 + (+hoje.slice(5, 7) - +ini.slice(5, 7)) + 1));
    // yield on cost = proventos LIQUIDOS dos ultimos 12 meses / custo atual (qtd x PM), no mesmo conjunto de ativos (acoes, FIIs e ETFs com custo em R$ conhecido).
    // Numerador e denominador sempre do mesmo conjunto: provento de ativo sem custo conhecido fica fora dos dois.
    const comCusto = {};
    for (const a of ativos || []) { if (!a || !['acoes', 'fiis', 'etfs'].includes(a.classe)) continue; const c = custoBRL(a, movimentos); if (c != null) comCusto[a.ticker] = c; }
    const noYoc = l => comCusto[l.papel] != null && (classe === 'todos' || l.classe === classe);
    const custo = Object.keys(comCusto).filter(t => { const a = ativos.find(k => k.ticker === t); return classe === 'todos' || a.classe === classe; }).reduce((s, t) => s + comCusto[t], 0);
    // barras por mes: recebido (passado) e a receber (futuro com data)
    const porMes = {};
    for (const l of ok) { if (!l.pagamento || l.status === 'anunciado') continue; const mm = l.pagamento.slice(0, 7); const x = porMes[mm] = porMes[mm] || { recebido: 0, aReceber: 0 }; x[l.status === 'recebido' ? 'recebido' : 'aReceber'] += l.liquido; }
    for (const mm of Object.keys(porMes)) { porMes[mm].recebido = r2(porMes[mm].recebido); porMes[mm].aReceber = r2(porMes[mm].aReceber); }
    // por ativo (no periodo escolhido + a receber)
    const pa = {};
    for (const l of ok) {
      const x = pa[l.papel] = pa[l.papel] || { papel: l.papel, classe: l.classe, recebido: 0, aReceber: 0, anunciado: 0, pagamentos: 0 };
      if (l.status === 'recebido' && noPeriodo(l)) { x.recebido += l.liquido; x.pagamentos++; } else if (l.status === 'a_receber') x.aReceber += l.liquido; else if (l.status === 'anunciado') x.anunciado += l.liquido;
    }
    const custoDe = p => (comCusto[p] != null ? comCusto[p] : null);
    const porAtivo = Object.values(pa).map(x => ({ ...x, recebido: r2(x.recebido), aReceber: r2(x.aReceber), anunciado: r2(x.anunciado), yoc: custoDe(x.papel) ? r2(rec12.filter(l => l.papel === x.papel).reduce((s, l) => s + l.liquido, 0) / custoDe(x.papel) * 10000) / 100 : null }))
      .filter(x => x.recebido > 0 || x.aReceber > 0 || x.anunciado > 0).sort((a, b) => (b.recebido - a.recebido) || (b.aReceber - a.aReceber));
    const total12 = soma(rec12), total12Yoc = soma(rec12.filter(noYoc));
    // bruto e IR: so das linhas com bruto conhecido (fonte que informa so o liquido ou credito so do extrato nao tem bruto); bruto - IR = liquido dessas linhas
    const comBruto = recPer.filter(l => l.bruto != null && l.ir != null);
    const brutoPeriodo = r2(comBruto.reduce((s, l) => s + l.bruto, 0)), irPeriodo = r2(comBruto.reduce((s, l) => s + l.ir, 0)), liquidoComBruto = r2(comBruto.reduce((s, l) => s + l.liquido, 0));
    return {
      recebidoPeriodo: soma(recPer), recebido12m: total12, recebidoTotal: soma(rec), aReceber: soma(arec), aReceberSemData: soma(arec.filter(l => !l.pagamento)), aReceberAindaNaoNaB3: soma(arec.filter(l => l.aindaNaoNaB3)), aReceberNaB3: soma(arec.filter(l => l.naB3)), anunciado: soma(anun), anunciadoLista: anun.slice().sort((a, b) => (a.dataCom || '').localeCompare(b.dataCom || '')),
      mediaMensal: r2(total12 / meses), meses, yoc: custo > 0 && total12Yoc > 0 ? r2(total12Yoc / custo * 10000) / 100 : null, yocParcial: meses < 12, custoYoc: r2(custo),
      brutoPeriodo, irPeriodo, liquidoComBruto, linhasSemBruto: recPer.length - comBruto.length,
      porMes, porAtivo, recebidos: recPer, aReceberLista: arec.slice().sort((a, b) => (a.pagamento || '9999').localeCompare(b.pagamento || '9999')),
      conferidosB3: rec.filter(l => l.conferidoB3).length
    };
  }

  // ───────────── MAPA DE DIVIDENDOS (pedido do dono, 26/12/2026; contrato de dados do Paleta: pareceres/design_mapa_dividendos_2026-12-26.md, secao 4) ─────────────
  // mapa(livro, { historico, hoje, janela: 'prox'|'ano', ano, ativos, movimentos }) -> { janela, meses, linhas, extras, vemAi, fonte }.  Mes = mes do PAGAMENTO.
  //   rec  = recebido (pagamento <= hoje);  anun = ja anunciado e ainda nao pago (status a_receber = data-com passou, ou anunciado = data-com futura; cada item traz `status`);
  //   extra = extraordinario (separado de tudo, fora do costume);  est = "costuma pagar" (estimativa: media do liquido por acao nos anos COM pagamento x quantidade de hoje).
  //   COSTUMA PAGAR (regra do CEO): pagou naquele mes em >= 3 dos 5 anos observados; com menos anos observados (2 a 4): >= 60% deles e no minimo 2. Menos de 2 anos observados = semHistorico.
  //   MES FRACO (regra do CEO): total do mes (rec + anun + est) < 50% da media mensal da janela. So um marcador: a tela NUNCA soma estimativa ao garantido, e o total
  //   do mes para o marcador conta est so onde a celula nao tem rec nem anun (senao a mesma renda seria contada duas vezes). Extraordinario fica fora do total.
  // historico = proventos_historico.json (array ou {eventos, cobertura:{TICKER:{desde}}}); evento {ticker, tipo, valor (bruto por acao/cota), dataCom, pagamento (ISO ou {data}), extraordinario, fonte}.
  const NOME_MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const brl2 = x => 'R$ ' + (Math.round(x * 100) / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  // DIVIDEND YIELD no mapa (pedido do dono, 26/12/2026; escolheu DY, nao yield on cost): opcoes `precos` (= historico.json: {dias, precos:{T:[...]}}) e `cotacoes` ({T: preco ao vivo}).
  //   item.dy = bruto por acao / fechamento DIARIO da data-com (data-com sem fechamento no historico, inclusive futura = null; mensal de cotacoes_longas.json nao e usado); item.dyBase {preco, data, fonte}.
  //   est.dyEst = bruto por acao estimado / cotacao de hoje (ao vivo, senao ultimo fechamento), est.dyEstimativa = true.
  //   meses[ym].dyMes {recAnun, est} = total em R$ do mes (acoes + FIIs) / valor de hoje da carteira de acoes + FIIs (mesma base nos 12 meses). Nunca soma de percentuais.
  //   linhas[].dy12m = soma bruta por acao dos ultimos 12 meses (historico oficial; so se a cobertura alcanca 12 meses) / cotacao de hoje; linhas[].yocDetalhe = yield on cost (so para o toque).
  //   Sem cotacao ou sem historico = null (nunca estimar). Percentuais com 4 casas.
  // a janela [lim12, hoje] tem dado OFICIAL em todos os anos que toca? (sem isso o DY de 12 meses fica "sem dado", nunca estimado)
  const monitorado = lv => !!(lv && Array.isArray(lv.linhas) && lv.linhas.some(l => l && l.chave));
  // anoMonitorado (virada de ano, 01/01/2027): o ano corrente conta como coberto quando o robo de proventos monitora em tempo real
  // (livro com eventos do proventos_eventos.json). Sem isso, em janeiro nenhum ativo tinha "ano com dado oficial" e o DY ia a zero.
  function janelaCoberta(cobertura, hist, p, lim12, hoje, anoMonitorado) {
    const hp = hist[p] || [], ok = cobertura[p] && Array.isArray(cobertura[p].anosOk) ? cobertura[p].anosOk : null, yHoje = +hoje.slice(0, 4);
    if (ok) { if (!hp.length) return false; for (let y = +lim12.slice(0, 4); y <= yHoje; y++) if (!ok.includes(y) && !(anoMonitorado && y === yHoje && ok.includes(y - 1))) return false; return true; }
    const cobAno = hp.length ? (cobertura[p] && ehDia(cobertura[p].desde) ? +cobertura[p].desde.slice(0, 4) : Math.min(...hp.map(x => x.ano))) : null;
    return cobAno != null && cobAno + '-01-01' <= lim12;
  }
  // Leitura unica do historico de proventos (usada pelo mapa e pelo DY da carteira): devolve {evs, cobertura, hist, ajusteAusente, ajusteNulo}.
  function lerHistorico(historico, aliquotaJcp) {
    // aceita: array de eventos; {eventos, cobertura:{T:{desde}}}; ou o formato do Rigel {anoInicial, ativos:{T:{eventos, desde?}}} (evento com fonte.oficial === false = so pista, fica fora)
    let evs = null, cobertura = {};
    if (Array.isArray(historico)) evs = historico;
    else if (historico && Array.isArray(historico.eventos)) { evs = historico.eventos; cobertura = historico.cobertura || {}; }
    else if (historico && historico.ativos && typeof historico.ativos === 'object') {
      evs = []; const ini = +historico.anoInicial || null;
      for (const [t, a] of Object.entries(historico.ativos)) {
        const es = ((a && a.eventos) || []).filter(e => !(e && e.fonte && typeof e.fonte === 'object' && e.fonte.oficial === false));
        for (const e of es) evs.push({ ...e, ticker: e.ticker || t, _classe: a.classe || null, _socDatas: [].concat(Array.isArray(a.eventosSocietarios) ? a.eventosSocietarios : [], (historico.ri && historico.ri.eventosSocietarios && historico.ri.eventosSocietarios[t]) || []).map(x => (x && x.data) || x).filter(ehDia) });
        // ano so conta como OBSERVADO se tem dado OFICIAL (resumoPorAno[ano].oficial) e nao esta em anosSemDado: ano so com Yahoo ou sem dado nao e "ano sem pagamento"
        const anosOk = a && a.resumoPorAno ? Object.keys(a.resumoPorAno).filter(y => a.resumoPorAno[y] && a.resumoPorAno[y].oficial === true && !((a.anosSemDado || []).map(String).includes(y))).map(Number) : null;
        if (es.length || anosOk) cobertura[t] = { desde: (a && ehDia(a.desde) ? a.desde : ini ? ini + '-01-01' : null), anosOk };
      }
    }
    const dataPg = e => (typeof e.pagamento === 'string' ? e.pagamento : e.pagamento && e.pagamento.data) || null;
    const hist = {}; let ajusteAusente = 0, ajusteNulo = 0;
    // tipo CONFIRMADO do pagamento no historico: DIVIDENDO | JCP | MISTO (a fonte soma os dois, ex.: BBSE3 "DIV+JCP") | OUTRO | null (sem tipo)
    const tipoH = t => { const u = String(t || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); if (!u) return null; const j = /JCP|JURO|JRS CAP|CAPITAL PROPRIO/.test(u), d = /DIV|RENDIMENTO/.test(u); return j && d ? 'MISTO' : j ? 'JCP' : d ? 'DIVIDENDO' : 'OUTRO'; };
    for (const e of evs || []) {
      if (!e || !e.ticker || !(+e.valor > 0)) continue;
      const tipo = tipoN(e.tipo); if (tipo === 'AMORTIZACAO' || FORA.has(e.situacao) || e.reserva) continue;
      const pg = dataPg(e); if (!ehDia(pg)) continue;
      // VALOR AJUSTADO (desdobramento/bonificacao): com a chave `valorAjustado` no evento, ela manda (null = fora das medias); sem a chave, vale o nominal,
      // salvo evento societario marcado (e.eventoSocietario) ou anterior a uma data de `eventosSocietarios` do papel: sem ajuste = fora das medias.
      const temAj = Object.prototype.hasOwnProperty.call(e, 'valorAjustado'), dRef = e.dataCom || e.aprovadoEm || pg;
      const soc = !!e.eventoSocietario || (e._socDatas || []).some(d => dRef < d);
      // FALLBACK SEGURO (CEO, 26/12/2026): evento OFICIAL de ACAO sem a chave valorAjustado = null (fora da media), nunca o nominal; so FII e evento de 2026 usam o valor direto.
      const acaoAntiga = e._classe === 'acoes' && +pg.slice(0, 4) < 2026;
      const vUso = temAj ? (+e.valorAjustado > 0 ? +e.valorAjustado : null) : (soc || acaoAntiga ? null : +e.valor);
      if (e._socDatas !== undefined && !temAj) ajusteAusente++; if (temAj && vUso == null) ajusteNulo++;
      (hist[e.ticker] = hist[e.ticker] || []).push({ tipo, tipoC: tipoH(e.tipo), valor: +e.valor, vUso, dc: e.dataCom || e.aprovadoEm || pg, dcAprox: !e.dataCom, pg, ano: +pg.slice(0, 4), mes: pg.slice(5, 7), extra: !!e.extraordinario || tipo === 'EXTRAORDINARIO' });
    }
    return { evs, cobertura, hist, ajusteAusente, ajusteNulo };
  }
  function mapa(livro, { historico, hoje, janela = 'prox', ano, ativos = [], movimentos = [], aliquotaJcp = 0.175, precos = null, cotacoes = {} } = {}) {
    const anoH = +hoje.slice(0, 4), mesH = +hoje.slice(5, 7);
    const ym = (y, m) => y + '-' + String(m).padStart(2, '0');
    const meses = []; for (let i = 0; i < 12; i++) { if (janela === 'ano') meses.push(ym(+ano || anoH, i + 1)); else { const k = mesH - 1 + i; meses.push(ym(anoH + Math.floor(k / 12), (k % 12) + 1)); } }
    const noMapa = new Set(meses), anoRef = janela === 'ano' ? (+ano || anoH) : anoH;
    const classeDe = {}, qtdDe = {}, ativoDe = {}; for (const a of ativos || []) if (a && a.ticker) { classeDe[a.ticker] = a.classe; qtdDe[a.ticker] = +a.qtd || 0; ativoDe[a.ticker] = a; }
    const pct4 = x => (x == null || !Number.isFinite(x) ? null : Math.round(x * 1e6) / 1e4);
    const dias = precos && Array.isArray(precos.dias) ? precos.dias : [], serie = p => (precos && precos.precos && Array.isArray(precos.precos[p]) ? precos.precos[p] : null);
    const FONTE_FECH = 'fechamento diário (historico.json)';
    // fechamento do dia (ou do pregao anterior, ate 7 dias, se a data-com cair em dia sem pregao); data depois do ultimo dia do historico = null
    const fechamentoEm = (p, data) => {
      const sr = serie(p); if (!sr || !dias.length || !ehDia(data) || data > dias[dias.length - 1] || data < dias[0]) return null;
      let i = dias.length - 1; while (i >= 0 && dias[i] > data) i--;
      for (let k = i; k >= 0 && difDias(data, dias[k]) <= 7; k--) if (sr[k] > 0) return { preco: +sr[k], data: dias[k], fonte: FONTE_FECH };
      return null;
    };
    const cotacaoHoje = p => {
      if (cotacoes && cotacoes[p] > 0) return { preco: +cotacoes[p], data: hoje, fonte: 'cotação ao vivo', vivo: true };
      const a = ativoDe[p]; if (a && a.precoVivo > 0) return { preco: +a.precoVivo, data: hoje, fonte: 'cotação ao vivo', vivo: true };
      const sr = serie(p); if (!sr) return null;
      for (let k = Math.min(sr.length, dias.length) - 1; k >= 0; k--) if (sr[k] > 0) return { preco: +sr[k], data: dias[k], fonte: 'último ' + FONTE_FECH, vivo: false };
      return null;
    };
    const qtdHoje = p => (p in qtdDe ? qtdDe[p] : qtdEm((movimentos || []).filter(m => m && ehDia(m.data)), p, hoje));
    const { evs, cobertura, hist, ajusteAusente, ajusteNulo } = lerHistorico(historico, aliquotaJcp);
    // anos fechados observados do papel: ate 5, terminando no ano anterior ao de referencia
    const anosObs = p => {
      const h = hist[p]; if (!h || !h.length) return [];
      if (cobertura[p] && Array.isArray(cobertura[p].anosOk)) return cobertura[p].anosOk.filter(y => y < anoRef).sort((x, y) => x - y).slice(-5);
      const cob = cobertura[p] && ehDia(cobertura[p].desde) ? +cobertura[p].desde.slice(0, 4) : Math.min(...h.map(x => x.ano));
      const out = []; for (let y = Math.max(cob, anoRef - 5); y < anoRef; y++) out.push(y); return out;
    };
    const costuma = (pagou, obs) => (obs >= 5 ? pagou >= 3 : obs >= 2 && pagou >= Math.max(2, Math.ceil(obs * 0.6 - 1e-9)));
    const estDe = (p, mm) => {
      const obs = anosObs(p); if (obs.length < 2) return null;
      const porAno = {}, porAnoB = {}, pagou = new Set(), misto = new Set(), semValor = new Set();
      for (const x of hist[p]) {
        if (x.extra || x.mes !== mm || !obs.includes(x.ano)) continue;
        if (x.vUso == null) { semValor.add(x.ano); if (x.tipoC && x.tipoC !== 'OUTRO') pagou.add(x.ano); continue; }   // sem valor ajustado: so conta "pagou" se o tipo esta confirmado
        pagou.add(x.ano); porAnoB[x.ano] = (porAnoB[x.ano] || 0) + x.vUso;
        if (x.tipoC === 'MISTO') misto.add(x.ano); else porAno[x.ano] = (porAno[x.ano] || 0) + x.vUso * (x.tipo === 'JCP' ? 1 - aliquotaJcp : 1);
      }
      const lista = Object.keys(porAnoB).map(Number).filter(y => !semValor.has(y)).sort(), q = qtdHoje(p);   // ano com qualquer evento sem ajuste fica fora da media
      if (!costuma(pagou.size, obs.length) || !(q > 0) || !lista.length) return null;
      const bruto = lista.reduce((s2, y) => s2 + porAnoB[y], 0) / lista.length, semLiq = lista.some(y => misto.has(y));
      const media = semLiq ? null : lista.reduce((s2, y) => s2 + porAno[y], 0) / lista.length;
      return { valor: semLiq ? null : r2(media * q), brutoPorAcao: Math.round(bruto * 1e6) / 1e6, liquidoIndisponivel: semLiq, anos: lista.length, anosComPagamento: pagou.size, anosSemAjuste: [...semValor].sort(), de: obs.length, lista,
        porAno: semLiq ? null : Object.fromEntries(lista.map(y => [y, Math.round(porAno[y] * 1e6) / 1e6])),
        base: semLiq ? `só bruto: a fonte soma dividendo e JCP (sem separar); média dos ${lista.length} anos em valor ajustado × quantidade de hoje; líquido indisponível`
          : `média dos ${lista.length} anos em que pagou (valor ajustado por ação, líquido; JCP a ${aliquotaJcp * 100}%) × quantidade de hoje`, qtd: q, estimativa: true };
    };
    const itemDe = l => {
      const porAcao = l.bruto != null && l.porUnidade > 0 ? l.porUnidade : null, f = porAcao != null && l.dataCom ? fechamentoEm(l.papel, l.dataCom) : null;
      return { valor: l.liquido, bruto: l.bruto, tipo: l.tipo, dataCom: l.dataCom, pagamento: l.pagamento, b3: !!l.conferidoB3, status: l.status, qtd: l.qtd, qtdPrevisao: !!l.qtdPrevisao,
        porAcao, dy: f ? pct4(porAcao / f.preco) : null, dyBase: f ? { preco: f.preco, data: f.data, fonte: f.fonte } : null };
    };
    const linhasL = (livro && livro.linhas || []).filter(l => l && l.qtdConfirmada !== false && !l.amortizacao && l.liquido != null && ['recebido', 'a_receber', 'anunciado'].includes(l.status));
    const papeis = new Set(linhasL.filter(l => l.pagamento && noMapa.has(l.pagamento.slice(0, 7))).map(l => l.papel));
    for (const a of ativos || []) if (a && a.ticker && +a.qtd > 0 && ['acoes', 'fiis', 'etfs'].includes(a.classe)) papeis.add(a.ticker);
    const grupo = c => (c === 'acoes' || c === 'fiis' ? c : 'outros');
    const novoG = () => ({ rec: 0, anun: 0, est: 0, extra: 0 });
    const tot = {}; for (const m of meses) tot[m] = { acoes: novoG(), fiis: novoG(), outros: novoG() };
    const linhas = [];
    for (const p of [...papeis].sort()) {
      const cl = classeDe[p] || (linhasL.find(l => l.papel === p) || {}).classe || null, g = grupo(cl), obs = anosObs(p), semHist = obs.length < 2;
      const cel = {}, cell = m => (cel[m] = cel[m] || { rec: [], anun: [], extra: [], est: null });
      for (const l of linhasL.filter(x => x.papel === p && x.pagamento && noMapa.has(x.pagamento.slice(0, 7)))) {
        const c = cell(l.pagamento.slice(0, 7));
        if (l.extraordinario) c.extra.push(itemDe(l)); else if (l.status === 'recebido') c.rec.push(itemDe(l)); else c.anun.push(itemDe(l));
      }
      const ch = cotacaoHoje(p);
      // estimativa so de mes SEGUINTE ao corrente em diante (provento nao anunciado ate hoje nao cai mais no mes corrente nem em meses passados)
      if (!semHist) for (const m of meses) {
        if (m <= hoje.slice(0, 7)) continue;
        const e = estDe(p, m.slice(5, 7));
        if (e) { e.dyEst = ch ? pct4(e.brutoPorAcao / ch.preco) : null; e.dyEstBase = ch ? { preco: ch.preco, data: ch.data, fonte: ch.fonte } : null; e.dyEstimativa = true; cell(m).est = e; }
      }
      for (const m of Object.keys(cel)) {
        const c = cel[m], T = tot[m][g], soma = a => a.reduce((s, x) => s + x.valor, 0);
        T.rec += soma(c.rec); T.anun += soma(c.anun); T.extra += soma(c.extra);
        if (c.est && !c.rec.length && !c.anun.length) { if (c.est.valor == null) (T.semLiq = T.semLiq || []).push({ papel: p, brutoPorAcao: c.est.brutoPorAcao }); else T.est += c.est.valor; } // estimativa so conta onde nao ha recebido nem anunciado; sem liquido (DIV+JCP) fica fora da soma
        if (!c.rec.length && !c.anun.length && !c.extra.length && !c.est) delete cel[m];
      }
      const semData = linhasL.filter(x => x.papel === p && !x.pagamento && !x.extraordinario && x.status !== 'recebido').map(itemDe);
      // DY dos ultimos 12 meses (historico oficial, so se a cobertura alcanca 12 meses) e yield on cost (so para o toque)
      const lim12 = somaDias(hoje, -365), hp = hist[p] || [];
      let dy12m = null, dy12mExtra = null, dy12mBase = null;
      const cobre = janelaCoberta(cobertura, hist, p, lim12, hoje, monitorado(livro)); // todo ano da janela precisa ter dado oficial
      if (ch && cobre) {
        // JANELA POR DATA-COM (convencao do DY; conferido contra RI/Status Invest/Investidor10): sem data-com usa a data da aprovacao (marcada aproximada), sem as duas o pagamento
        const jan = hp.filter(x => x.dc > lim12 && x.dc <= hoje), semAj = jan.some(x => x.vUso == null), so = jan.filter(x => !x.extra).reduce((s2, x) => s2 + (x.vUso || 0), 0), ex = jan.filter(x => x.extra).reduce((s2, x) => s2 + (x.vUso || 0), 0);
        if (!semAj) dy12m = pct4(so / ch.preco); if (!semAj) dy12mExtra = ex > 0 ? pct4(ex / ch.preco) : null;
        dy12mBase = semAj ? { semValorAjustado: true, eventos: jan.length, de: lim12, ate: hoje } : { somaBrutaPorAcao: Math.round(so * 1e6) / 1e6, extraordinarioPorAcao: Math.round(ex * 1e6) / 1e6, eventos: jan.length, datasAproximadas: jan.filter(x => x.dcAprox).length, criterio: 'data-com', de: lim12, ate: hoje, preco: ch.preco, data: ch.data, fonte: ch.fonte };
      }
      const rec12 = linhasL.filter(x => x.papel === p && x.status === 'recebido' && x.pagamento && x.pagamento > lim12).reduce((s2, x) => s2 + x.liquido, 0);
      const custoP = custoBRL(ativoDe[p], movimentos), primeiro = (movimentos || []).filter(m => m && m.papel === p && ehDia(m.data)).map(m => m.data).sort()[0] || null;
      const yocDetalhe = custoP > 0 ? { yoc: pct4(rec12 / custoP), recebido12m: r2(rec12), custo: r2(custoP), parcial: !primeiro || primeiro > lim12, desde: primeiro } : null;
      linhas.push({ papel: p, classe: cl, qtdHoje: qtdHoje(p), semHistorico: semHist, anosHistorico: obs.length, celulas: cel, semData, dy12m, dy12mExtra, dy12mBase, yocDetalhe });
    }
    // base do DY do mes: valor de hoje da carteira de acoes + FIIs (a mesma nos 12 meses). Falta cotacao de algum ativo = base nula (nunca estimar).
    const semPreco = []; let valorCarteira = 0;
    for (const a of ativos || []) if (a && a.ticker && +a.qtd > 0 && (a.classe === 'acoes' || a.classe === 'fiis')) { const c = cotacaoHoje(a.ticker); if (c) valorCarteira += c.preco * a.qtd; else semPreco.push(a.ticker); }
    const dyBase = { valorCarteira: semPreco.length ? null : r2(valorCarteira), data: hoje, semPreco, fonte: 'quantidade de hoje x cotação ao vivo ou último fechamento (ações + FIIs)' };
    // totais por mes (r2) e marcador de mes fraco
    const totMes = {}, mediaBase = [];
    for (const m of meses) {
      const o = {}; let marc = 0;
      for (const g of ['acoes', 'fiis', 'outros']) { const T = tot[m][g]; o[g] = { rec: r2(T.rec), anun: r2(T.anun), est: r2(T.est), extra: r2(T.extra) }; if (T.semLiq) o[g].estSemLiquido = T.semLiq; marc += T.rec + T.anun + T.est; }
      const baseDy = dyBase.valorCarteira;   // total em R$ do mes (acoes + FIIs) / valor da carteira; realizado+anunciado e estimado ficam em campos separados
      o.dyMes = { recAnun: baseDy > 0 ? pct4((tot[m].acoes.rec + tot[m].acoes.anun + tot[m].fiis.rec + tot[m].fiis.anun) / baseDy) : null, est: baseDy > 0 ? pct4((tot[m].acoes.est + tot[m].fiis.est) / baseDy) : null };
      o.fraco = false; o.frase = null; totMes[m] = o; mediaBase.push(marc); o._marc = marc;
    }
    const media = mediaBase.reduce((a, b) => a + b, 0) / 12;
    for (const m of meses) {
      const o = totMes[m], marc = o._marc; delete o._marc;
      if (media > 0 && marc < 0.5 * media) { o.fraco = true; o.frase = `Em ${NOME_MES[+m.slice(5, 7) - 1]} entram ${o.acoes.est + o.fiis.est + o.outros.est > 0 ? '≈ ' : ''}${brl2(marc)}, ${Math.round(marc / media * 100)}% da média de ${brl2(media)}/mês`; }
    }
    // extraordinarios (do livro) e "vem ai" (anunciado, agrupado pela data-com mais proxima)
    const extras = linhasL.filter(l => l.extraordinario).map(l => ({ papel: l.papel, tipo: l.tipo, dataCom: l.dataCom, pagamento: l.pagamento, valor: l.liquido, motivo: l.motivo || null, status: l.status }))
      .sort((a, b) => (a.pagamento || '9999').localeCompare(b.pagamento || '9999'));
    const porCom = {};
    for (const l of linhasL.filter(x => x.status === 'anunciado' && !x.extraordinario)) (porCom[l.dataCom || ''] = porCom[l.dataCom || ''] || []).push(l);
    const vemAi = Object.keys(porCom).sort().map(d => ({ dataCom: d || null, itens: porCom[d].map(l => ({ papel: l.papel, tipo: l.tipo, valorLiquido: l.liquido, pagamento: l.pagamento })), subtotal: r2(porCom[d].reduce((s, l) => s + l.liquido, 0)) }));
    return { janela: { de: meses[0], ate: meses[11], meses }, meses: totMes, linhas, extras, vemAi, mediaMensal: r2(media), dyBase, ajuste: { eventosSemCampoValorAjustado: ajusteAusente, eventosComValorAjustadoNulo: ajusteNulo },
      fonte: 'Anúncios oficiais (CVM/Fundos.NET/RI) e extrato B3 · quantidade na data-com pelo livro de proventos · histórico: proventos_historico.json',
      historicoDisponivel: !!(evs && evs.length), aviso: 'Recebido/anunciado e estimativa (costuma pagar) são campos separados e nunca são somados; o total do mês só serve ao marcador de mês fraco.' };
  }

  // ───────────── DY DA CARTEIRA HOJE E YIELD ON COST POR CLASSE (ordem do dono, 29/12/2026; Prumo) ─────────────
  // dyCarteira(livro, { historico, hoje, ativos, movimentos, cotacoes, fx, criterio, aliquotaJcp }) -> { regra, classes, grupos, carteira, ativos, semDado, aviso }
  // REGRA UNICA DE JANELA (vale para DY, para o "projetado" do yield on cost e para a conta de cada ativo):
  //   evento entra se a DATA-COM esta em (hoje - 365 dias, hoje]  (sem data-com: data da aprovacao, marcada aproximada; sem as duas: pagamento).
  //   `criterio: 'pagamento'` e so a variante de comparacao: entra o que foi PAGO na mesma janela. A tela usa 'data-com'.
  //   Valor = bruto por acao/cota ajustado (valorAjustado) do historico OFICIAL; extraordinario fica separado (nunca no yield recorrente).
  //   Ativo sem dado oficial em todos os anos da janela, sem valor ajustado, sem preco ou sem custo = "sem dado": fora do numerador E do denominador (listado em semDado).
  //   Tesouro e Bitcoin nao pagam provento: entram com 0 no total da carteira.
  // DY do ativo = proventos por acao dos 12 meses / preco de hoje (cotacao ao vivo, senao preco-base do Comite). DY da classe = soma(qtd de hoje x provento por acao) / valor de hoje dos ativos COM dado.
  // Liquido: JCP x (1 - aliquota); MISTO (DIV+JCP somados pela fonte) e tipo desconhecido = pior caso (tudo como JCP), contado em `liquidoPiorCaso`.
  // YIELD ON COST: (a) realizado = livro.resumir (liquido recebido nos ultimos 12 meses / custo; parcial enquanto a posicao tem < 12 meses);
  //   (b) projetado = mesmos proventos de 12 meses (qtd de hoje x provento por acao) / custo (qtd x PM). E uma projecao do que foi pago, nao promessa.
  function dyCarteira(livro, { historico, hoje, ativos = [], movimentos = [], cotacoes = {}, fx = null, criterio = 'data-com', aliquotaJcp = 0.175, confirmacoes = null, coberturaRecorrente = null } = {}) {
    const { hist, cobertura } = lerHistorico(historico, aliquotaJcp);
    const lim12 = somaDias(hoje, -365);
    // confirmacoes (proventos_dy_confirmacoes.json, cada uma com fonte): ano sem evento CONFIRMADO no oficial, extraordinario marcado e evento que o historico ainda nao tem
    const notas = [];
    for (const [t, c] of Object.entries((confirmacoes && confirmacoes.anosOk) || {})) {
      if (!c || !c.oficial || !c.fonte) continue;
      const ok = cobertura[t] && Array.isArray(cobertura[t].anosOk) ? cobertura[t].anosOk : (cobertura[t] = { ...(cobertura[t] || {}), anosOk: (hist[t] || []).length ? [...new Set(hist[t].map(x => x.ano))] : [] }).anosOk;
      for (const y of c.anos || []) if (!ok.includes(y)) ok.push(y);
      notas.push(t + ': ano(s) ' + (c.anos || []).join(',') + ' confirmado(s) sem evento novo (' + c.fonte.slice(0, 60) + '…)');
    }
    for (const e of (confirmacoes && confirmacoes.eventosExtras) || []) {
      if (!e || !e.fonte || !(+e.valor > 0) || !ehDia(e.pagamento)) continue;
      const c = cobertura[e.papel] = cobertura[e.papel] || {}; c.anosOk = Array.isArray(c.anosOk) ? c.anosOk : [];
      (hist[e.papel] = hist[e.papel] || []).push({ tipo: 'DIVIDENDO', tipoC: 'DIVIDENDO', valor: +e.valor, vUso: +e.valor, dc: e.dataCom, dcAprox: e.dataComOficial === false, pg: e.pagamento, ano: +e.pagamento.slice(0, 4), mes: e.pagamento.slice(5, 7), extra: false, confirmado: true });
      notas.push(e.papel + ': evento acrescentado da fonte oficial (' + e.fonte.slice(0, 60) + '…)');
    }
    for (const e of (confirmacoes && confirmacoes.extraordinarios) || []) {
      const x = (hist[e.papel] || []).find(h => h.dc === e.dataCom && Math.abs(h.valor - e.valor) < 1e-6);
      if (x) { x.extra = true; x.extraNaoOficial = e.oficial === false; notas.push(e.papel + ': ' + e.dataCom + ' tratado como extraordinário' + (e.oficial === false ? ' (confirmação NÃO oficial)' : '')); }
    }
    const pct = x => (x == null || !Number.isFinite(x) ? null : Math.round(x * 1e6) / 1e4);
    const dentro = x => criterio === 'pagamento' ? (x.pg > lim12 && x.pg <= hoje) : (x.dc > lim12 && x.dc <= hoje);
    const CL = ['acoes', 'fiis', 'etfs', 'tesouro', 'cripto'];
    const linhas = [], semDado = [];
    for (const a of ativos || []) {
      if (!a || !CL.includes(a.classe) || !(+a.qtd > 0)) continue;
      const t = a.ticker, qtd = +a.qtd, cambio = a.moeda === 'USD' ? (fx > 0 ? +fx : null) : 1;
      const cot = cotacoes && cotacoes[t] > 0 ? +cotacoes[t] : (a.precoVivo > 0 ? +a.precoVivo : (a.preco > 0 ? +a.preco : null));
      const preco = cot != null && cambio != null ? cot * cambio : null, valor = preco != null ? qtd * preco : null;
      const custo = custoBRL(a, movimentos);
      const base = { papel: t, classe: a.classe, qtd, precoR$: preco, valor: valor != null ? r2(valor) : null, custo: custo != null ? r2(custo) : null };
      if (a.classe === 'tesouro' || a.classe === 'cripto') { linhas.push({ ...base, semProvento: true, porAcao: 0, brutoR$: 0, liquidoR$: 0, extraR$: 0, dy: 0, eventos: 0 }); continue; }
      if (preco == null) { semDado.push({ papel: t, classe: a.classe, motivo: 'sem preço' }); continue; }
      const hp = hist[t] || [];
      if (a.moeda === 'USD') { semDado.push({ papel: t, classe: a.classe, motivo: 'ETF no exterior: sem histórico oficial de proventos no livro (o crédito é informado pelo dono em R$)' }); continue; }
      // ancora: a lista oficial da B3 (so 2026 marcado oficial) prova que cobre o inicio da janela se traz evento com data-com ate 45 dias antes dele
      const okAnos = cobertura[t] && Array.isArray(cobertura[t].anosOk) ? cobertura[t].anosOk : [];
      const ancora = okAnos.includes(+hoje.slice(0, 4)) && hp.some(x => x.dc <= lim12 && x.dc > somaDias(lim12, -45));
      if (!janelaCoberta(cobertura, hist, t, lim12, hoje, monitorado(livro)) && !ancora) { semDado.push({ papel: t, classe: a.classe, motivo: hp.length ? 'histórico oficial não cobre todos os anos da janela' : 'sem histórico oficial de proventos' }); continue; }
      const jan = hp.filter(dentro);
      if (jan.some(x => x.vUso == null)) { semDado.push({ papel: t, classe: a.classe, motivo: 'evento da janela sem valor ajustado' }); continue; }
      const ord = jan.filter(x => !x.extra), ext = jan.filter(x => x.extra);
      const porAcao = ord.reduce((s, x) => s + x.vUso, 0), liqPA = ord.reduce((s, x) => s + x.vUso * (x.tipoC === 'DIVIDENDO' ? 1 : 1 - aliquotaJcp), 0);
      const extraPA = ext.reduce((s, x) => s + x.vUso, 0);
      const piorCaso = ord.filter(x => x.tipoC === 'MISTO' || x.tipoC == null).length;
      linhas.push({ ...base, semProvento: false, porAcao: Math.round(porAcao * 1e6) / 1e6, brutoR$: qtd * porAcao, liquidoR$: qtd * liqPA, extraR$: qtd * extraPA, dy: pct(porAcao / preco), dyLiquido: pct(liqPA / preco), dyExtra: extraPA > 0 ? pct(extraPA / preco) : null, eventos: jan.length, datasAproximadas: jan.filter(x => x.dcAprox).length, liquidoPiorCaso: piorCaso });
    }
    const agrega = ls => {
      const valor = ls.reduce((s, l) => s + l.valor, 0), bruto = ls.reduce((s, l) => s + l.brutoR$, 0), liq = ls.reduce((s, l) => s + l.liquidoR$, 0), ext = ls.reduce((s, l) => s + l.extraR$, 0);
      const cc = ls.filter(l => l.custo != null), custo = cc.reduce((s, l) => s + l.custo, 0), brutoCc = cc.reduce((s, l) => s + l.brutoR$, 0), liqCc = cc.reduce((s, l) => s + l.liquidoR$, 0);
      return {
        ativos: ls.length, valor: r2(valor), proventos12m: r2(bruto), proventos12mLiquido: r2(liq), extraordinario12m: r2(ext),
        dy: valor > 0 ? pct(bruto / valor) : null, dyLiquido: valor > 0 ? pct(liq / valor) : null, dyComExtra: valor > 0 ? pct((bruto + ext) / valor) : null,
        custo: r2(custo), custoAtivos: cc.length, yocProjetado: custo > 0 ? pct(brutoCc / custo) : null, yocProjetadoLiquido: custo > 0 ? pct(liqCc / custo) : null,
        liquidoPiorCaso: ls.reduce((s, l) => s + (l.liquidoPiorCaso || 0), 0)
      };
    };
    const classes = {};
    for (const c of CL) {
      const ls = linhas.filter(l => l.classe === c); if (!ls.length) continue;
      const o = agrega(ls), real = resumir(livro, { hoje, classe: c, ativos, movimentos });
      o.yocRealizado = real.yoc; o.yocRealizadoParcial = real.yocParcial; o.yocRealizadoMeses = real.meses; o.recebido12mLiquido = real.recebido12m; o.custoYocRealizado = real.custoYoc;
      o.ativosDetalhe = ls.map(l => ({ papel: l.papel, pesoNaClasse: o.valor > 0 ? pct(l.valor / o.valor) : null, dy: l.dy, dyLiquido: l.dyLiquido ?? null, contribuicaoPp: o.valor > 0 && l.dy != null ? pct(l.brutoR$ / o.valor) : null, proventos12m: r2(l.brutoR$), valor: l.valor, custo: l.custo, yocProjetado: l.custo > 0 ? pct(l.brutoR$ / l.custo) : null, eventos: l.eventos, semProvento: l.semProvento }))
        .sort((x, y) => (y.valor || 0) - (x.valor || 0));
      classes[c] = o;
    }
    // FII: yield so do rendimento RECORRENTE, apenas nos fundos com cobertura recorrente OFICIAL (oportunidade_ajustes.json -> fiis[T].coberturaRecorrente, relatorio gerencial).
    // Conta: proventos 12m x min(1, cobertura recorrente). E uma aproximacao (a cobertura e de um relatorio, nao dos 12 meses) e vale so para o conjunto com dado; o mesmo conjunto mostra o DY total para comparar.
    if (classes.fiis && coberturaRecorrente) {
      const lf = linhas.filter(l => l.classe === 'fiis' && coberturaRecorrente[l.papel] != null && Number.isFinite(+coberturaRecorrente[l.papel]));
      const v = lf.reduce((a, l) => a + l.valor, 0), tot = lf.reduce((a, l) => a + l.brutoR$, 0), rec = lf.reduce((a, l) => a + l.brutoR$ * Math.min(1, +coberturaRecorrente[l.papel] / 100), 0);
      classes.fiis.recorrente = v > 0 ? { ativos: lf.map(l => ({ papel: l.papel, coberturaRecorrente: +coberturaRecorrente[l.papel], dy: l.dy, dyRecorrente: pct(l.brutoR$ * Math.min(1, +coberturaRecorrente[l.papel] / 100) / l.valor) })), valorDoConjunto: r2(v), pesoNaClasse: pct(v / classes.fiis.valor), dyTotalDoConjunto: pct(tot / v), dyRecorrente: pct(rec / v), semDado: linhas.filter(l => l.classe === 'fiis' && !lf.includes(l)).map(l => l.papel), conta: 'proventos 12m × min(1, cobertura recorrente oficial); aproximação' } : null;
    }
    const grupo = cs => agrega(linhas.filter(l => cs.includes(l.classe)));
    const total = linhas.reduce((s, l) => s + l.valor, 0);
    const realTodos = resumir(livro, { hoje, classe: 'todos', ativos, movimentos });
    const carteira = grupo(CL); carteira.yocRealizado = realTodos.yoc; carteira.yocRealizadoParcial = realTodos.yocParcial; carteira.yocRealizadoMeses = realTodos.meses;
    const ag = grupo(['acoes', 'fiis']);
    return {
      regra: { janela: `data-com em (${lim12}, ${hoje}]`, criterio, valor: 'bruto por ação/cota ajustado, histórico oficial; extraordinário separado', liquido: `JCP × (1 − ${aliquotaJcp * 100}%); DIV+JCP somado pela fonte = pior caso`, preco: 'cotação ao vivo, senão preço-base do Comitê', texto: 'Projeção do que foi pago nos últimos 12 meses, não promessa.' },
      hoje, notas, classes, grupos: { acoes_fiis: ag }, carteira, ativosBase: linhas.length, valorBase: r2(total), semDado,
      aviso: 'Projeção do que foi pago nos últimos 12 meses, não promessa. O yield on cost realizado ainda é parcial (posição com menos de 12 meses).'
    };
  }

  const mapaDividendos = (livro, historico, opts) => mapa(livro, { ...(opts || {}), historico });
  return { qtdEm, conciliar, eventosValidos, montar, resumir, custoBRL, mapa, mapaDividendos, dyCarteira, lerHistorico };
});
