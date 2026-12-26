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
  function montar({ eventos, movimentos, creditos, ativos, hoje }) {
    const movs = (movimentos || []).filter(m => m && m.papel && ehDia(m.data) && Number.isFinite(+m.qtd));
    const conc = conciliar(movs, (ativos || []).filter(a => a.classe === 'acoes' || a.classe === 'fiis'));
    const classeDe = {}; for (const a of ativos || []) classeDe[a.ticker] = a.classe;
    // origem do credito: extrato da B3 (padrao) ou informado pelo dono (ex.: dividendo da conta no exterior). So o da B3 ganha o selo "conferido na B3".
    const cred = (creditos || []).filter(c => c && c.papel && ehDia(c.data) && c.valor > 0).map(c => ({ ...c, usado: false, ehB3: (c.origem || 'B3') === 'B3' }));
    const linhas = [], naoConfirmados = new Set();
    for (const ev of eventosValidos(eventos)) {
      const c = conc[ev.ticker];
      if (!c || !c.temHistorico) { if (classeDe[ev.ticker] === 'acoes' || classeDe[ev.ticker] === 'fiis') naoConfirmados.add(ev.ticker); continue; }
      const qtd = qtdEm(movs, ev.ticker, ev.dataCom);
      if (!(qtd > 0)) continue; // nao tinha o ativo na data-com: o provento nao e dele
      const tipo = tipoN(ev.tipo), pg = ev.pagamento || {}, dataPg = ehDia(pg.data) ? pg.data : null;
      const bl = PR && PR.brutoLiquido ? PR.brutoLiquido(ev, hoje) : { bruto: ev.valor, liquido: ev.valor, aliquota: 0 };
      const unBruto = bl && bl.bruto != null ? bl.bruto : ev.valor;
      let unLiq = bl && bl.liquido != null ? bl.liquido : null, aliq = bl ? bl.aliquota : null, liqEstimado = !!(bl && bl.estimado);
      if (unLiq == null && tipo === 'JCP') { unLiq = unBruto * (1 - 0.175); aliq = 0.175; liqEstimado = true; } // JCP aprovado em 2025 e pago em 2026: pior caso
      const amortizacao = tipo === 'AMORTIZACAO';
      const l = { chave: ev.chave || null, papel: ev.ticker, classe: classeDe[ev.ticker] || ev.classeAtivo || null, tipo, dataCom: ev.dataCom,
        pagamento: dataPg, pagamentoTipo: pg.tipo || 'indefinido', parcela: ev.parcela || 1, parcelas: ev.parcelas || 1,
        qtd, porUnidade: unBruto, bruto: r2(qtd * unBruto), liquido: amortizacao ? null : r2(qtd * (unLiq != null ? unLiq : unBruto)), aliquota: aliq,
        liquidoEstimado: liqEstimado, amortizacao, qtdConfirmada: c.ok, fonte: ev.fonte || null,
        status: dataPg && dataPg <= hoje ? 'recebido' : 'a_receber', conferidoB3: false };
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
    linhas.sort((a, b) => (b.pagamento || '9999-99-99').localeCompare(a.pagamento || '9999-99-99') || a.papel.localeCompare(b.papel));
    return { linhas, conciliacao: conc, naoConfirmados: [...naoConfirmados].sort(), inicio: movs.length ? movs.map(m => m.data).sort()[0] : null };
  }

  // resumo para a tela: filtros de classe e periodo; so entram linhas com quantidade confirmada e que sao renda (amortizacao fora)
  function resumir(livro, { hoje, classe = 'todos', periodo = '12m', ativos = [] } = {}) {
    const ok = livro.linhas.filter(l => l.qtdConfirmada && !l.amortizacao && l.liquido != null && (classe === 'todos' || l.classe === classe));
    const lim12 = somaDias(hoje, -365), ano = hoje.slice(0, 4);
    const noPeriodo = l => periodo === 'tudo' ? true : periodo === 'ano' ? (l.pagamento || '').slice(0, 4) === ano : (l.pagamento || '') > lim12;
    const rec = ok.filter(l => l.status === 'recebido'), arec = ok.filter(l => l.status === 'a_receber');
    const soma = ls => r2(ls.reduce((s, l) => s + l.liquido, 0));
    const recPer = rec.filter(noPeriodo), rec12 = rec.filter(l => (l.pagamento || '') > lim12);
    // media mensal: recebido em 12 meses / meses com posicao (no maximo 12), sem anualizar provento isolado
    const ini = livro.inicio || hoje;
    const meses = Math.max(1, Math.min(12, (+hoje.slice(0, 4) - +ini.slice(0, 4)) * 12 + (+hoje.slice(5, 7) - +ini.slice(5, 7)) + 1));
    const custo = (ativos || []).filter(a => (a.classe === 'acoes' || a.classe === 'fiis') && (classe === 'todos' || a.classe === classe) && a.qtd > 0 && a.pm > 0).reduce((s, a) => s + a.qtd * a.pm, 0);
    // barras por mes: recebido (passado) e a receber (futuro com data)
    const porMes = {};
    for (const l of ok) { if (!l.pagamento) continue; const mm = l.pagamento.slice(0, 7); const x = porMes[mm] = porMes[mm] || { recebido: 0, aReceber: 0 }; x[l.status === 'recebido' ? 'recebido' : 'aReceber'] += l.liquido; }
    for (const mm of Object.keys(porMes)) { porMes[mm].recebido = r2(porMes[mm].recebido); porMes[mm].aReceber = r2(porMes[mm].aReceber); }
    // por ativo (no periodo escolhido + a receber)
    const pa = {};
    for (const l of ok) {
      const x = pa[l.papel] = pa[l.papel] || { papel: l.papel, classe: l.classe, recebido: 0, aReceber: 0, pagamentos: 0 };
      if (l.status === 'recebido' && noPeriodo(l)) { x.recebido += l.liquido; x.pagamentos++; } else if (l.status === 'a_receber') x.aReceber += l.liquido;
    }
    const custoDe = p => { const a = (ativos || []).find(k => k.ticker === p); return a && a.qtd > 0 && a.pm > 0 ? a.qtd * a.pm : null; };
    const porAtivo = Object.values(pa).map(x => ({ ...x, recebido: r2(x.recebido), aReceber: r2(x.aReceber), yoc: custoDe(x.papel) ? r2(rec12.filter(l => l.papel === x.papel).reduce((s, l) => s + l.liquido, 0) / custoDe(x.papel) * 10000) / 100 : null }))
      .filter(x => x.recebido > 0 || x.aReceber > 0).sort((a, b) => (b.recebido - a.recebido) || (b.aReceber - a.aReceber));
    const total12 = soma(rec12);
    return {
      recebidoPeriodo: soma(recPer), recebido12m: total12, recebidoTotal: soma(rec), aReceber: soma(arec), aReceberSemData: soma(arec.filter(l => !l.pagamento)),
      mediaMensal: r2(total12 / meses), meses, yoc: custo > 0 && total12 > 0 ? r2(total12 / custo * 10000) / 100 : null,
      porMes, porAtivo, recebidos: recPer, aReceberLista: arec.slice().sort((a, b) => (a.pagamento || '9999').localeCompare(b.pagamento || '9999')),
      conferidosB3: rec.filter(l => l.conferidoB3).length
    };
  }
  return { qtdEm, conciliar, eventosValidos, montar, resumir };
});
