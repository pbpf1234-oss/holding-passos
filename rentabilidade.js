'use strict';
// RENTABILIDADE DA CARTEIRA (pedido do dono, 25/12/2026): quanto a carteira rendeu de verdade x CDI, IPCA e IBOV,
// sem contar compra como ganho, e a evolucao do patrimonio (investido x ganho de capital). Calculo puro, sem rede.
// Entrada: historico.json (historico.js: fechamentos diarios, CDI SGS 12, IPCA SGS 433) + carteira_dados.json.
//
// Regras (app, testes e auditoria usam este arquivo):
//   - Entram so os papeis cujo historico de movimentos (premissas.json -> movimentos, extratos da B3) fecha com a quantidade
//     atual (ou soma 0 se ja saiu). Sem historico com data (Tesouro, SPHQ, VOO, BTC), sem cotacao diaria ou em dolar = "fora",
//     com o motivo. Caixa nunca entra.
//   - Valor do dia V_t = soma(qtd_t x fechamento_t); fechamento ausente = ultimo conhecido (antes do 1o, o 1o disponivel).
//   - CUSTO PELA REGRA DECLARADA (29/12/2026, parecer do Esquadro): compra com custo conhecido (campo total do lancamento, ex.: BTC;
//     senao preco x qtd + taxas, ex.: 29/12 GOLD11 a 20,96) entra por ESSE custo e nunca e reescalada. So a compra SEM preco nem total
//     (ex.: 21/12 dos ETFs) e avaliada pelo fechamento do dia e ESCALADA para que o custo do papel (por grupo, quando houve
//     incorporacao) feche com qtd x PM da posicao atual (o resto do PM depois dos custos conhecidos). Sem compra sem preco, a
//     escala global k (centavos) fecha o grupo com qtd x PM, como antes. O dia a dia do retorno usa o fechamento.
//   - MOVIMENTO DEPOIS DO ULTIMO PREGAO do historico (ex.: compra de 29/12 com historico ate 28/12): nao e avaliado pelo fechamento
//     anterior; fica em `pendentes` ("a confirmar") e entra sozinho quando o pregao chegar ao historico.
//   - COM E SEM PROVENTOS: toda cota/indicador tem a versao sem proventos (cotaSem, carteiraSem, ganhoSem...). IFIX e IBOV ja
//     contam os proventos reinvestidos; a comparacao justa e com a carteira COM proventos.
//     Venda entra como saida de caixa pelo fechamento do dia (dinheiro recebido aproximado).
//   - Incorporacao (ex.: LVBI11 -> HGLG11 em 16/12/2026) nao e fluxo de caixa: so troca de papel; o custo passa para o novo papel.
//   - Retorno ponderado pelo tempo (cota): r_t = (V_t + D_t - F_t) / V_{t-1} - 1, F_t = aportes liquidos do dia, D_t = proventos
//     recebidos no dia (dinheiro, liquido). Aporte grande ou pequeno nao muda a rentabilidade; so a variacao dos precos e proventos.
//   - Indices na mesma base (1 no 1o dia com posicao): CDI composto dia a dia (taxa do dia d rende de d ate o pregao seguinte);
//     IPCA mensal distribuido geometricamente pelos dias uteis do mes (mes sem IPCA divulgado = parado, com aviso); IBOV fech/fech.
// UMD: module.exports no Node, self.Rentab no navegador.
(function (raiz, fab) {
  const m = fab();
  if (typeof module === 'object' && module.exports) module.exports = m; else raiz.Rentab = m;
})(typeof self !== 'undefined' ? self : this, function () {
  const r2 = x => (x == null || !Number.isFinite(x) ? null : Math.round((x + Math.sign(x) * 1e-9) * 100) / 100);
  const r6 = x => (x == null || !Number.isFinite(x) ? null : Math.round(x * 1e6) / 1e6);
  const pct = f => r2((f - 1) * 100);
  const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const nomeMes = ym => MESES[Number(ym.slice(5, 7)) - 1] + '/' + ym.slice(0, 4);
  const CLASSES = ['acoes', 'fiis', 'etfs', 'tesouro', 'cripto'];

  function menosMeses(iso, n) {
    const y = Number(iso.slice(0, 4)), m = Number(iso.slice(5, 7)) - 1 - n, d = Number(iso.slice(8, 10));
    const ult = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return new Date(Date.UTC(y, m, Math.min(d, ult))).toISOString().slice(0, 10);
  }
  function diasUteisMes(ym) { // seg-sex do mes (sem feriados): so para meses que o historico nao cobre inteiro
    const y = Number(ym.slice(0, 4)), m = Number(ym.slice(5, 7)) - 1, fim = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    let n = 0; for (let d = 1; d <= fim; d++) { const w = new Date(Date.UTC(y, m, d)).getUTCDay(); if (w > 0 && w < 6) n++; }
    return n;
  }
  // primeiro indice com dias[i] >= data (data depois do ultimo pregao -> ultimo; antes do primeiro -> 0)
  function idxDia(dias, data) {
    let lo = 0, hi = dias.length - 1;
    if (data > dias[hi]) return -1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (dias[mid] < data) lo = mid + 1; else hi = mid; }
    return lo;
  }
  function ffill(arr, n) {
    if (!Array.isArray(arr)) return null;
    let primeiro = null; for (const v of arr) if (v > 0) { primeiro = v; break; }
    if (primeiro == null) return null;
    const out = new Array(n); let ult = primeiro;
    for (let i = 0; i < n; i++) { const v = arr[i]; if (v > 0) ult = v; out[i] = ult; }
    return out;
  }
  const qtdSinal = m => { let q = Number(m.qtd) || 0; if (m.tipo === 'venda' && q > 0) q = -q; return q; };

  // ─────────── calculo ───────────
  function calcular({ historico, movimentos, ativos, proventos }) {
    const H = historico || {}, dias = Array.isArray(H.dias) ? H.dias : [], n = dias.length, avisos = [];
    const canon = {}; for (const a of ativos || []) if (a && a.ticker) canon[String(a.ticker).toUpperCase()] = a.ticker;   // movimento antigo em maiusculas (ex.: TESOURO IPCA+ 2035) = mesmo papel da posicao
    const movs = (movimentos || []).filter(m => m && m.papel && m.data).map(m => ({ data: String(m.data).slice(0, 10), papel: canon[String(m.papel).toUpperCase()] || m.papel, q: qtdSinal(m), tipo: m.tipo || 'compra', preco: Number(m.preco) || null, taxas: Number(m.taxas) || 0, total: Number(m.total) || null, cambio: Number(m.cambio) || null }))
      .filter(m => m.q !== 0).sort((a, b) => a.data.localeCompare(b.data));
    const ativoDe = {}; for (const a of ativos || []) if (a && a.ticker) ativoDe[a.ticker] = a;
    const vazio = { inicio: null, fim: null, dias: [], valor: [], investido: [], ganho: [], proventosAcum: [], cota: [], idx: { CDI: [], IPCA: [], IBOV: [] },
      mensal: [], anual: [], total: null, pendentes: [], ifixAte: null, m12: null, porAtivo: [], porClasse: {}, incluidos: [], fora: [], estimados: [], avisos };
    if (!n) { avisos.push('Histórico de preços ainda não disponível.'); return vazio; }

    // 1) quem entra
    const papeis = new Set(movs.map(m => m.papel));
    for (const a of ativos || []) if (a && a.ticker && a.classe !== 'caixa' && Number(a.qtd) > 0) papeis.add(a.ticker);
    const fora = [], ok = new Set(), px = {}, usd = new Set();
    const fxUSD = ffill((H.precos || {}).USDBRL, n);   // ativo cotado em dolar: fechamento em US$ x dolar do mesmo dia
    for (const p of [...papeis].sort()) {
      const a = ativoDe[p];
      if (a && a.classe === 'caixa') continue;
      const ms = movs.filter(m => m.papel === p), atual = a ? Number(a.qtd) || 0 : 0;
      const soma = Math.round(ms.reduce((s, m) => s + m.q, 0) * 1e8) / 1e8;
      if (!ms.length) { fora.push({ papel: p, motivo: 'sem histórico de compras com data' + (a && a.classe === 'tesouro' ? ' (título do Tesouro)' : a && a.moeda === 'USD' ? ' (ativo no exterior)' : a && a.classe === 'cripto' ? ' (Bitcoin)' : '') }); continue; }
      if (Math.abs(soma - atual) > 1e-6) { fora.push({ papel: p, motivo: `compras registradas (${soma}) não fecham com a posição atual (${atual})` }); continue; }
      const ehUSD = !!(a && a.moeda === 'USD');
      if (a && a.moeda && a.moeda !== 'BRL' && !ehUSD) { fora.push({ papel: p, motivo: 'moeda ' + a.moeda + ' sem câmbio no histórico' }); continue; }
      if (ehUSD && !fxUSD) { fora.push({ papel: p, motivo: 'cotado em dólar e sem dólar histórico' }); continue; }
      const ALIAS = { BTC: 'BTCBRL' };   // BTC da carteira = serie BTCBRL do historico
      let s = ffill((H.precos || {})[p] || (H.precos || {})[ALIAS[p]], n);
      if (!s) { fora.push({ papel: p, motivo: 'sem cotação histórica' }); continue; }
      if (ehUSD) { s = s.map((v, i) => v * fxUSD[i]); usd.add(p); }
      px[p] = s; ok.add(p);
    }
    // grupos de incorporacao (papeis com movimento "incorporacao" na mesma data): entram juntos ou saem juntos
    const pai = {}; const raizDe = p => (pai[p] && pai[p] !== p ? (pai[p] = raizDe(pai[p])) : p);
    for (const p of papeis) pai[p] = p;
    const incPorData = {}; for (const m of movs) if (m.tipo === 'incorporacao') (incPorData[m.data] = incPorData[m.data] || []).push(m.papel);
    for (const ps of Object.values(incPorData)) for (let i = 1; i < ps.length; i++) pai[raizDe(ps[i])] = raizDe(ps[0]);
    const grupos = {}; for (const p of papeis) (grupos[raizDe(p)] = grupos[raizDe(p)] || []).push(p);
    for (const g of Object.values(grupos)) {
      if (g.length < 2 || g.every(p => ok.has(p)) || !g.some(p => ok.has(p))) continue;
      for (const p of g) if (ok.has(p)) { ok.delete(p); fora.push({ papel: p, motivo: `incorporação com ${g.filter(x => x !== p).join(', ')} sem histórico completo` }); }
    }

    // 2) movimentos no eixo de dias + escala do custo por grupo
    const movIdx = [], pendentes = [];
    const custoConhecido = m => (m.total > 0 ? m.total : m.preco > 0 ? m.preco * Math.abs(m.q) + m.taxas : null);
    for (const m of movs) {
      if (!ok.has(m.papel)) continue;
      const i = idxDia(dias, m.data);
      if (i < 0) { pendentes.push({ papel: m.papel, data: m.data, tipo: m.tipo, qtd: Math.abs(m.q), custo: m.tipo === 'incorporacao' ? null : r2(custoConhecido(m)), _m: m }); continue; }
      movIdx.push({ ...m, i });
    }
    if (pendentes.length) {
      const dd = [...new Set(pendentes.map(x => x.data))].sort().map(d => d.slice(8, 10) + '/' + d.slice(5, 7)).join(', ');
      avisos.push(`${pendentes.length} movimento(s) de ${dd} a confirmar: o histórico de preços vai só até ${dias[n - 1].slice(8, 10)}/${dias[n - 1].slice(5, 7)}; entram na rentabilidade quando o pregão chegar (não avaliados pelo fechamento anterior).`);
    }
    const fluxoMov = new Map(); // movIdx -> fluxo em R$
    const estimados = new Set(); // papeis cujo custo em R$ nao tem PM e foi avaliado pelo fechamento do dia (estimativa)
    for (const g of Object.values(grupos)) {
      const gs = g.filter(p => ok.has(p)); if (!gs.length) continue;
      const todasCompras = movIdx.filter(m => gs.includes(m.papel) && m.tipo !== 'incorporacao' && m.q > 0);
      const vendas = movIdx.filter(m => gs.includes(m.papel) && m.tipo !== 'incorporacao' && m.q < 0);
      // ativo em USD: custo em R$ POR MOVIMENTO = (preco x qtd + taxas) x cambio da compra (campo cambio do movimento, senao USDBRL do dia).
      // Vale mesmo depois de zerar a posicao e a venda nunca reescala. PM so entra para movimento SEM preco (e o papel vai para "estimados").
      const direto = new Map();
      for (const m of todasCompras) {
        if (!usd.has(m.papel)) continue;
        const fx = m.cambio > 0 ? m.cambio : fxUSD[m.i], a = ativoDe[m.papel];
        const us = m.preco > 0 ? m.preco * m.q + m.taxas : m.total > 0 ? m.total : null;
        if (us != null) direto.set(m, us * fx);
        else if (a && a.pm > 0) { direto.set(m, a.pm * m.q * fx); estimados.add(m.papel); }
        else { estimados.add(m.papel); avisos.push(`${m.papel}: compra de ${m.data} sem preço nem preço médio; avaliada pelo fechamento do dia (estimativa).`); }
      }
      const compras = todasCompras.filter(m => !direto.has(m) && !(usd.has(m.papel)));
      // custo conhecido (total do lancamento, ou preco x qtd + taxas) = fixo; sem preco = avaliado pelo fechamento do dia (estimativa de DATA)
      const fixas = compras.filter(m => custoConhecido(m) != null), sem = compras.filter(m => custoConhecido(m) == null);
      const semPreco = new Set();
      const unitSem = m => { semPreco.add(m.papel); return px[m.papel][m.i]; };
      const unitVenda = m => (m.preco > 0 ? m.preco : m.total > 0 && m.q < 0 ? m.total / -m.q : px[m.papel][m.i]);
      const Bfix = fixas.reduce((s_, m) => s_ + custoConhecido(m), 0), Bsem = sem.reduce((s_, m) => s_ + m.q * unitSem(m), 0);
      let T = 0, semPm = false;
      for (const p of gs) {
        if (usd.has(p)) continue;
        const a = ativoDe[p], q = a ? Number(a.qtd) || 0 : 0;
        if (!(q > 0)) continue; if (!(a.pm > 0)) { semPm = true; estimados.add(p); continue; }
        T += q * a.pm;
      }
      for (const m of vendas) { if (usd.has(m.papel) && todasCompras.some(c => c.papel === m.papel)) continue; const a = ativoDe[m.papel]; if (usd.has(m.papel)) continue; T += -m.q * (a && a.pm > 0 ? a.pm : px[m.papel][m.i]); }
      // compras ainda a confirmar (depois do ultimo pregao) ja estao no PM: saem do custo a distribuir
      for (const x of pendentes) if (gs.includes(x.papel) && x._m.q > 0 && !usd.has(x.papel)) { const c = custoConhecido(x._m); const a = ativoDe[x.papel]; T -= c != null ? c : x._m.q * (a && a.pm > 0 ? a.pm : 0); }
      let kFix = 1, kSem = 1;
      if (!semPm && T > 0) {
        if (sem.length && Bsem > 0 && T - Bfix > 0) kSem = (T - Bfix) / Bsem;                    // so a compra sem preco absorve o resto do PM
        else if (fixas.length + sem.length && Bfix + Bsem > 0) { kFix = kSem = T / (Bfix + Bsem); }  // centavos: fecha com qtd x PM
      }
      if (semPm) avisos.push(`${gs.join(', ')}: sem preço médio; compras avaliadas pelo fechamento do dia (estimativa).`);
      for (const m of todasCompras) fluxoMov.set(m, direto.has(m) ? direto.get(m) : custoConhecido(m) != null ? custoConhecido(m) * kFix : m.q * unitSem(m) * kSem);
      for (const m of vendas) fluxoMov.set(m, m.q * unitVenda(m));
      // so e estimativa quando o papel tem compras em mais de uma data e alguma sem preco (com 1 data o custo e exatamente qtd x PM)
      for (const p of semPreco) if (new Set(movIdx.filter(m => m.papel === p && m.q > 0 && m.tipo !== 'incorporacao').map(m => m.data)).size > 1) estimados.add(p);
    }
    const movsDia = Array.from({ length: n }, () => []); for (const m of movIdx) movsDia[m.i].push(m);
    const provDia = Array.from({ length: n }, () => []);
    for (const p of proventos || []) {
      if (!p || !ok.has(p.papel) || !(Number(p.valor) > 0) || !p.data) continue;
      const i = idxDia(dias, String(p.data).slice(0, 10)); if (i >= 0) provDia[i].push({ papel: p.papel, valor: Number(p.valor) });
    }

    // 3) serie (valor, fluxos, proventos, cota) de um conjunto de papeis
    function serieDe(conj) {
      const qtd = {}, inv = {}, prov = {}, V = new Array(n).fill(0), F = new Array(n).fill(0), D = new Array(n).fill(0);
      for (const p of conj) { qtd[p] = 0; inv[p] = 0; prov[p] = 0; }
      for (let t = 0; t < n; t++) {
        const doDia = movsDia[t].filter(m => conj.has(m.papel));
        // incorporacao: o custo sai do papel incorporado e vai para quem recebeu, na proporcao das quantidades recebidas
        const saem = doDia.filter(m => m.tipo === 'incorporacao' && m.q < 0), entram = doDia.filter(m => m.tipo === 'incorporacao' && m.q > 0);
        let transf = 0;
        for (const m of saem) { const f = qtd[m.papel] > 0 ? Math.min(1, -m.q / qtd[m.papel]) : 0; transf += inv[m.papel] * f; inv[m.papel] -= inv[m.papel] * f; }
        const qEnt = entram.reduce((s, m) => s + m.q, 0);
        for (const m of entram) inv[m.papel] += qEnt > 0 ? transf * m.q / qEnt : 0;
        for (const m of doDia) {
          qtd[m.papel] += m.q;
          if (m.tipo !== 'incorporacao') { const f = fluxoMov.get(m) || 0; F[t] += f; inv[m.papel] += f; }
        }
        for (const x of provDia[t]) if (conj.has(x.papel)) { D[t] += x.valor; prov[x.papel] += x.valor; }
        let v = 0; for (const p of conj) if (Math.abs(qtd[p]) > 1e-9) v += qtd[p] * px[p][t];
        V[t] = v;
      }
      let s = V.findIndex(v => v > 0);
      const cota = new Array(n).fill(null), cotaSem = new Array(n).fill(null);   // cotaSem: mesmos precos e aportes, proventos recebidos fora (so valorizacao)
      if (s >= 0) {
        cota[s] = 1; cotaSem[s] = 1;
        for (let t = s + 1; t < n; t++) {
          cota[t] = V[t - 1] > 0 ? cota[t - 1] * ((V[t] + D[t] - F[t]) / V[t - 1]) : cota[t - 1];
          cotaSem[t] = V[t - 1] > 0 ? cotaSem[t - 1] * ((V[t] - F[t]) / V[t - 1]) : cotaSem[t - 1];
        }
      }
      return { s, V, F, D, cota, cotaSem, qtd, inv, prov };
    }
    const geral = serieDe(ok), s = geral.s;
    if (s < 0) { avisos.push('Nenhum papel com histórico completo de compras e cotações.'); return { ...vazio, fora, incluidos: [...ok].sort(), estimados: [...estimados].sort() }; }

    // 4) indices na mesma base
    const cdi = H.cdi || {}, ipca = H.ipca || {}, cdiDias = Object.keys(cdi).sort();
    const ibov = ffill((H.precos || {}).IBOV, n), ifix = ffill((H.precos || {}).IFIX, n);   // IFIX: indice de retorno total da B3 (proventos reinvestidos)
    const nMes = {}; for (const d of dias) nMes[d.slice(0, 7)] = (nMes[d.slice(0, 7)] || 0) + 1;
    const coberto = ym => { const ms = Object.keys(nMes).sort(), i = ms.indexOf(ym); return i > 0 && i < ms.length - 1; };
    const semIpca = new Set();
    const iCDI = new Array(n).fill(null), iIPCA = new Array(n).fill(null), iIBOV = new Array(n).fill(null), iIFIX = new Array(n).fill(null);
    iCDI[s] = 1; iIPCA[s] = 1; iIBOV[s] = ibov ? 1 : null; iIFIX[s] = ifix ? 1 : null;
    let c = 0; while (c < cdiDias.length && cdiDias[c] < dias[s]) c++;
    let semCdi = 0;
    for (let t = s + 1; t < n; t++) {
      let f = 1, achou = false;
      while (c < cdiDias.length && cdiDias[c] < dias[t]) { f *= 1 + cdi[cdiDias[c]] / 100; c++; achou = true; }
      if (!achou) semCdi++;
      iCDI[t] = iCDI[t - 1] * f;
      const ym = dias[t].slice(0, 7), mm = ipca[ym];
      if (mm == null) semIpca.add(ym);
      iIPCA[t] = iIPCA[t - 1] * (mm == null ? 1 : Math.pow(1 + mm / 100, 1 / (coberto(ym) ? nMes[ym] : diasUteisMes(ym))));
      if (ibov) iIBOV[t] = ibov[t] / ibov[s];
      if (ifix) iIFIX[t] = ifix[t] / ifix[s];
    }
    for (const ym of [...semIpca].sort()) avisos.push(`IPCA de ${nomeMes(ym)} ainda não divulgado: o índice fica parado nesse mês.`);
    if (semCdi > 1) avisos.push(`CDI sem taxa em ${semCdi} pregão(ões): índice parado nesses dias.`);
    if (!ibov) avisos.push('IBOV sem histórico: comparação com a Bolsa indisponível.');
    let ifixAte = null; if (ifix) { const a = (H.precos || {}).IFIX; for (let t = n - 1; t >= 0; t--) if (a[t] > 0) { ifixAte = dias[t]; break; } }
    if (!ifix) avisos.push('IFIX sem histórico: comparação com os fundos imobiliários indisponível.');
    else if (ifixAte < dias[n - 1]) avisos.push(`IFIX (B3) só tem dado até ${ifixAte.slice(8, 10)}/${ifixAte.slice(5, 7)}; depois disso fica parado no último valor.`);

    // 5) saidas
    const D_ = dias.slice(s), corta = a => a.slice(s);
    const acum = (arr) => { let x = 0; return arr.map(v => (x += v)); };
    const invA = acum(corta(geral.F)), provA = acum(corta(geral.D)), valA = corta(geral.V);
    const cotaA = corta(geral.cota), cotaSemA = corta(geral.cotaSem), idx = { CDI: corta(iCDI), IPCA: corta(iIPCA), IBOV: corta(iIBOV), IFIX: corta(iIFIX) };
    const m = D_.length, fim = D_[m - 1];
    const rel = (arr, a, b) => (arr[a] > 0 && arr[b] > 0 ? pct(arr[b] / arr[a]) : null);
    const bloco = (a, b) => ({ carteira: rel(cotaA, a, b), carteiraSem: rel(cotaSemA, a, b), CDI: rel(idx.CDI, a, b), IPCA: rel(idx.IPCA, a, b), IBOV: rel(idx.IBOV, a, b), IFIX: rel(idx.IFIX, a, b) });
    function periodos(chave) { // mensal ('AAAA-MM') ou anual ('AAAA')
      const out = []; let base = 0;
      for (let k = 0; k < m; k++) {
        const ch = chave(D_[k]); if (k < m - 1 && chave(D_[k + 1]) === ch) continue;
        out.push({ ch, a: base, b: k, aporte: invA[k] - (out.length ? invA[base] : 0), prov: provA[k] - (out.length ? provA[base] : 0) }); base = k;
      }
      return out;
    }
    const mensal = periodos(d => d.slice(0, 7)).map(x => ({ mes: x.ch, ...bloco(x.a, x.b), valorFim: r2(valA[x.b]), investidoFim: r2(invA[x.b]), ganhoFim: r2(valA[x.b] + provA[x.b] - invA[x.b]), ganhoFimSem: r2(valA[x.b] - invA[x.b]), proventosMes: r2(x.prov), aporteMes: r2(x.aporte) }));
    const anual = periodos(d => d.slice(0, 4)).map(x => ({ ano: x.ch, ...bloco(x.a, x.b) }));
    let b12 = 0; const corte = menosMeses(fim, 12); for (let k = 0; k < m; k++) if (D_[k] <= corte) b12 = k;

    const porAtivo = [...ok].map(p => {
      const a = ativoDe[p], q = geral.qtd[p], valor = Math.abs(q) > 1e-9 ? q * px[p][n - 1] : 0, inv = geral.inv[p], prov = geral.prov[p], ganho = valor + prov - inv;
      return { papel: p, classe: (a && a.classe) || null, qtd: Math.round(q * 1e8) / 1e8, investido: r2(inv), valor: r2(valor), proventos: r2(prov), ganho: r2(ganho), rent: inv > 0.005 ? r2(ganho / inv * 100) : null, ganhoSem: r2(valor - inv), rentSem: inv > 0.005 ? r2((valor - inv) / inv * 100) : null };
    }).filter(x => x.qtd > 0 || Math.abs(x.ganho) >= 0.01 || x.proventos > 0).sort((a, b) => b.valor - a.valor);

    const porClasse = {};
    for (const cl of CLASSES) {
      // papel incorporado (ex.: LVBI11 -> HGLG11) ja saiu da carteira mas fez parte da classe do destino; sem ele a classe conta o valor recebido como ganho
      const classeDoGrupo = p => (ativoDe[p] && ativoDe[p].classe) || (grupos[raizDe(p)] || []).map(q => ativoDe[q] && ativoDe[q].classe).find(Boolean) || null;
      const conj = new Set([...ok].filter(p => classeDoGrupo(p) === cl)); if (!conj.size) continue;
      const g = serieDe(conj); if (g.s < 0) continue;
      const cA = corta(g.cota), cSA = corta(g.cotaSem), iA = acum(corta(g.F)), pA = acum(corta(g.D)), vA = corta(g.V), k0 = Math.max(0, g.s - s);
      porClasse[cl] = { inicio: dias[g.s], cota: cA.map(r6), cotaSem: cSA.map(r6), ganhoSem: vA.map((v, k) => r2(v - iA[k])), valor: vA.map(r2), investido: iA.map(r2), proventosAcum: pA.map(r2), ganho: vA.map((v, k) => r2(v + pA[k] - iA[k])),
        total: { carteira: rel(cA, k0, m - 1), carteiraSem: rel(cSA, k0, m - 1), CDI: rel(idx.CDI, k0, m - 1), IPCA: rel(idx.IPCA, k0, m - 1), IBOV: rel(idx.IBOV, k0, m - 1), IFIX: rel(idx.IFIX, k0, m - 1) } };
    }

    return {
      inicio: D_[0], fim, dias: D_, valor: valA.map(r2), investido: invA.map(r2), ganho: valA.map((v, k) => r2(v + provA[k] - invA[k])), proventosAcum: provA.map(r2),
      ganhoSem: valA.map((v, k) => r2(v - invA[k])), cota: cotaA.map(r6), cotaSem: cotaSemA.map(r6), idx: { CDI: idx.CDI.map(r6), IPCA: idx.IPCA.map(r6), IBOV: idx.IBOV.map(r6), IFIX: idx.IFIX.map(r6) }, ifixAte,
      pendentes: pendentes.map(({ _m, ...x }) => x),
      mensal, anual, total: bloco(0, m - 1), m12: { desde: D_[b12], ...bloco(b12, m - 1) },
      porAtivo, porClasse, incluidos: [...ok].sort(), fora, estimados: [...estimados].sort(), avisos
    };
  }

  // recorte para os filtros do grafico: '1m'|'3m'|'6m'|'12m'|'inicio', tudo rebaseado a 1 no inicio do recorte
  // classe opcional ('acoes'|'fiis'|'etfs'|'tesouro'|'cripto'): usa a cota da classe (res.porClasse[classe].cota)
  // comProventos (padrao true): false usa a cota sem proventos (so valorizacao); IFIX/IBOV/CDI/IPCA nao mudam
  function serie(res, periodo, classe, comProventos) {
    const vazio = { periodo, dias: [], carteira: [], CDI: [], IPCA: [], IBOV: [], IFIX: [], total: null };
    if (!res || !res.dias || !res.dias.length) return vazio;
    const sem = comProventos === false, cc = classe ? (res.porClasse && res.porClasse[classe]) : res;
    const cota = cc && (sem ? cc.cotaSem : cc.cota);
    if (!cota) return vazio;
    const dias = res.dias, n = dias.length, meses = { '1m': 1, '3m': 3, '6m': 6, '12m': 12 }[periodo];
    let base = 0;
    if (meses) { const corte = menosMeses(dias[n - 1], meses); for (let k = 0; k < n; k++) if (dias[k] <= corte) base = k; }
    while (base < n - 1 && !(cota[base] > 0)) base++;
    const reb = arr => arr.slice(base).map(v => (v > 0 && arr[base] > 0 ? r6(v / arr[base]) : null));
    const out = { periodo, classe: classe || null, dias: dias.slice(base), carteira: reb(cota), CDI: reb(res.idx.CDI), IPCA: reb(res.idx.IPCA), IBOV: reb(res.idx.IBOV), IFIX: reb(res.idx.IFIX || []), comProventos: !sem };
    const ult = a => (a.length && a[a.length - 1] > 0 ? pct(a[a.length - 1]) : null);
    out.total = { carteira: ult(out.carteira), CDI: ult(out.CDI), IPCA: ult(out.IPCA), IBOV: ult(out.IBOV), IFIX: ult(out.IFIX) };
    return out;
  }

  return { calcular, serie, menosMeses };
});
