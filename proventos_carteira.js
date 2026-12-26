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
      const qtd = qtdEm(movs, ev.ticker, ev.dataCom);
      if (!(qtd > 0)) continue; // nao tinha o ativo na data-com: o provento nao e dele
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
        liquidoEstimado: liqEstimado, amortizacao, qtdConfirmada: c.ok, fonte: ev.fonte || null,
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

  // ───────────── MAPA DE DIVIDENDOS (pedido do dono, 26/12/2026): por ativo x mes ─────────────
  // Mes = mes do PAGAMENTO. Por ativo e mes:
  //   recebido / aReceber / anunciado = do livro (aReceber = data-com ja passou; anunciado = data-com futura, quantidade de hoje so como previsao);
  //   extraordinario = as mesmas tres, separado (nunca entra no costume nem no garantido de rotina);
  //   costume = {anosComPagamento, anosObservados, frequencia, estimativaRS, estimativa: true}: media, por acao, do liquido pago naquele mes nos anos COM pagamento
  //     (so anos fechados, antes do ano de hoje; extraordinario fora) x quantidade de hoje. Sem historico do papel = costume null.
  // Totais por mes e por classe (acoes, fiis, outros): garantido = recebido + aReceber; estimado = soma dos costumes. GARANTIDO E ESTIMADO NUNCA SAO SOMADOS (campos separados, sem "total geral").
  // historico = proventos_historico.json (array ou {eventos, cobertura}); evento {ticker, tipo, valor (bruto por acao/cota), dataCom, pagamento (ISO ou {data}), extraordinario, fonte}.
  function mapaDividendos(livro, historico, { hoje, ativos = [], movimentos = [], janela = 'ano', aliquotaJcp = 0.175 } = {}) {
    const ano = +hoje.slice(0, 4), mesHoje = +hoje.slice(5, 7);
    const ym = (y, m) => y + '-' + String(m).padStart(2, '0');
    const meses = []; for (let i = 0; i < 12; i++) { const k = janela === 'prox12' ? mesHoje - 1 + i : i; meses.push(ym(ano + Math.floor(k / 12), (k % 12) + 1)); }
    const mesesSet = new Set(meses);
    const vazioTri = () => ({ recebido: 0, aReceber: 0, anunciado: 0 });
    const classeDe = {}, qtdDe = {}; for (const a of ativos || []) if (a && a.ticker) { classeDe[a.ticker] = a.classe; qtdDe[a.ticker] = +a.qtd || 0; }
    const qtdHoje = p => (p in qtdDe ? qtdDe[p] : qtdEm((movimentos || []).filter(m => m && ehDia(m.data)), p, hoje));
    // historico por papel
    const evs = Array.isArray(historico) ? historico : historico && Array.isArray(historico.eventos) ? historico.eventos : null;
    const cobertura = (historico && !Array.isArray(historico) && historico.cobertura) || {};
    const dataPg = e => (typeof e.pagamento === 'string' ? e.pagamento : e.pagamento && e.pagamento.data) || null;
    const hist = {};
    for (const e of evs || []) {
      if (!e || !e.ticker || !(e.valor > 0)) continue;
      const tipo = tipoN(e.tipo); if (tipo === 'AMORTIZACAO' || FORA.has(e.situacao) || e.reserva) continue;
      const pg = dataPg(e); if (!ehDia(pg)) continue;
      (hist[e.ticker] = hist[e.ticker] || []).push({ tipo, valor: +e.valor, pg, ano: +pg.slice(0, 4), mes: pg.slice(5, 7), extra: !!e.extraordinario || tipo === 'EXTRAORDINARIO' });
    }
    const costumeDe = (p, mm) => {
      const h = hist[p]; if (!h || !h.length) return null;
      const cob = cobertura[p] && ehDia(cobertura[p].desde) ? +cobertura[p].desde.slice(0, 4) : Math.min(...h.map(x => x.ano));
      const anosObs = []; for (let y = cob; y < ano; y++) anosObs.push(y);
      if (!anosObs.length) return null;
      const q = qtdHoje(p), porAno = {};
      for (const x of h) if (!x.extra && x.mes === mm && x.ano >= cob && x.ano < ano) porAno[x.ano] = (porAno[x.ano] || 0) + x.valor * (x.tipo === 'JCP' ? 1 - aliquotaJcp : 1);
      const anos = Object.keys(porAno), media = anos.length ? anos.reduce((s, y) => s + porAno[y], 0) / anos.length : 0;
      return { anosComPagamento: anos.length, anosObservados: anosObs.length, frequencia: Math.round(anos.length / anosObs.length * 100) / 100,
        estimativaRS: anos.length && q > 0 ? r2(media * q) : 0, estimativa: true, base: 'liquido estimado por acao (JCP a ' + aliquotaJcp * 100 + '%) x quantidade de hoje' };
    };
    const linhas = (livro && livro.linhas || []).filter(l => l && l.qtdConfirmada !== false && !l.amortizacao && l.liquido != null && (l.status === 'recebido' || l.status === 'a_receber' || l.status === 'anunciado'));
    const papeis = new Set(linhas.map(l => l.papel));
    for (const a of ativos || []) if (a && a.ticker && +a.qtd > 0 && ['acoes', 'fiis', 'etfs'].includes(a.classe)) papeis.add(a.ticker);
    const grupo = c => (c === 'acoes' || c === 'fiis' ? c : 'outros');
    const novoTot = () => ({ recebido: 0, aReceber: 0, anunciado: 0, garantido: 0, estimado: 0, extraordinario: vazioTri() });
    const totaisMes = {}; for (const m of meses) totaisMes[m] = { acoes: novoTot(), fiis: novoTot(), outros: novoTot() };
    const totaisAno = { acoes: novoTot(), fiis: novoTot(), outros: novoTot() }, semData = { acoes: vazioTri(), fiis: vazioTri(), outros: vazioTri() };
    const porAtivo = [];
    for (const p of [...papeis].sort()) {
      const cl = classeDe[p] || (linhas.find(l => l.papel === p) || {}).classe || null, g = grupo(cl);
      const mm = {}; for (const m of meses) mm[m] = { recebido: 0, aReceber: 0, anunciado: 0, extraordinario: vazioTri(), costume: costumeDe(p, m.slice(5, 7)) };
      const sd = { ...vazioTri(), extraordinario: vazioTri() };
      for (const l of linhas.filter(x => x.papel === p)) {
        const campo = l.status === 'recebido' ? 'recebido' : l.status === 'a_receber' ? 'aReceber' : 'anunciado';
        if (!l.pagamento) { if (l.extraordinario) sd.extraordinario[campo] += l.liquido; else sd[campo] += l.liquido; continue; }
        const m = l.pagamento.slice(0, 7); if (!mesesSet.has(m)) continue;
        if (l.extraordinario) mm[m].extraordinario[campo] += l.liquido; else mm[m][campo] += l.liquido;
      }
      for (const m of meses) {
        const x = mm[m], T = totaisMes[m][g], A = totaisAno[g];
        for (const c of ['recebido', 'aReceber', 'anunciado']) { x[c] = r2(x[c]); x.extraordinario[c] = r2(x.extraordinario[c]); T[c] += x[c]; T.extraordinario[c] += x.extraordinario[c]; A[c] += x[c]; A.extraordinario[c] += x.extraordinario[c]; }
        const est = x.costume ? x.costume.estimativaRS : 0; T.estimado += est; A.estimado += est;
      }
      for (const c of ['recebido', 'aReceber', 'anunciado']) { sd[c] = r2(sd[c]); sd.extraordinario[c] = r2(sd.extraordinario[c]); semData[g][c] += sd[c]; }
      porAtivo.push({ papel: p, classe: cl, qtd: qtdHoje(p), meses: mm, semData: sd, semHistorico: !hist[p] });
    }
    const fecha = T => { for (const c of ['recebido', 'aReceber', 'anunciado', 'estimado']) T[c] = r2(T[c]); for (const c of Object.keys(T.extraordinario)) T.extraordinario[c] = r2(T.extraordinario[c]); T.garantido = r2(T.recebido + T.aReceber); };
    for (const m of meses) for (const g of Object.keys(totaisMes[m])) fecha(totaisMes[m][g]);
    for (const g of Object.keys(totaisAno)) { fecha(totaisAno[g]); for (const c of Object.keys(semData[g])) if (c !== 'extraordinario') semData[g][c] = r2(semData[g][c]); }
    return { hoje, janela, meses, porAtivo, totaisMes, totaisAno, semData,
      aviso: 'garantido (recebido + a receber, data-com ja passou) e estimado (costume dos anos anteriores) NUNCA sao somados; anunciado (data-com futura) e extraordinario ficam separados.',
      historicoDisponivel: !!(evs && evs.length) };
  }
  return { qtdEm, conciliar, eventosValidos, montar, resumir, custoBRL, mapaDividendos };
});
