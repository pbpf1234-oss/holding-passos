'use strict';
// INDICADORES da página do ativo (pedido do dono, 02/01/2027; plano pareceres/revisao_metodologia_2027-01/20_plano_da_noite.md).
// Cálculo NOSSO a partir de documento oficial: CVM DFP/ITR (fundamentos/<T>.json + contas extras lidas na CVM),
// informes mensal/trimestral de FII (fundamentos/<FII>.json), proventos anunciados (proventos_eventos.json, B3/Fundos.NET)
// e composição do relatório gerencial (fii_indexadores.json). Site de terceiros nunca é dado.
//   node indicadores.js [TICKER ...]   -> grava indicadores/<TICKER>.json (FUND_CACHE=<pasta> reaproveita os zips da CVM)
//   Indicadores.gerar(entrada)          -> objeto do arquivo (puro, sem rede; é o que os testes usam)
//   Indicadores.precoDia(json, preco, horaISO) -> os indicadores que dependem da cotação refeitos com o preço do dia
//                                        (rótulo "de hoje HH:MM"); NUNCA grava em `val` nem muda o valuation do Comitê.
// Item: { id, nome, grupo, valor, unidade, leitura(bom|atencao|ruim|semRef|semDado|naoSeAplica), conta, insumos[{rotulo,valor,doc,conta,periodo,entregue}],
//         doc, periodo, entregue, faixa|null, naoInforma{procurei}|null, tipo('balanco'|'preco'), origemPreco }
// Regras: sem dado = null + "procurei em X"; "não se aplica" (EBITDA em banco) é diferente de "sem dado"; bom/atenção/ruim só existe com faixa
// que tenha fonte escrita (indicadores_faixas.json); sem faixa = "semRef", nunca inventado.
(function (root) {
  const num = v => typeof v === 'number' && isFinite(v);
  const rnd = (v, d = 6) => num(v) ? Math.round(v * 10 ** d) / 10 ** d : null;
  const br = (v, d = 2) => num(v) ? v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d }) : '—';
  const moeda = v => { if (!num(v)) return '—'; const a = Math.abs(v); return a >= 1e9 ? 'R$ ' + br(v / 1e9, 2) + ' bi' : a >= 1e6 ? 'R$ ' + br(v / 1e6, 1) + ' mi' : 'R$ ' + br(v, 2); };
  const pct = v => num(v) ? br(v, 1) + '%' : '—';
  const trimLabel = dt => { if (!dt) return null; const m = +dt.slice(5, 7); return `${Math.ceil(m / 3)}T${dt.slice(2, 4)}`; };

  // ───────── fonte de cada número: documento, conta, período, entrega (lidos do texto `f` que o fundamentos.js grava) ─────────
  function refDe(campo, rotulo, valorTxt, periodo) {
    if (!campo || !num(campo.v)) return null;
    const f = String(campo.f || ''), datas = [...f.matchAll(/entregue em (\d{4}-\d\d-\d\d)/g)].map(m => m[1]).sort();
    const doc = (f.match(/([a-z_]+_(?:cia_aberta|fii)_\d{4}\.zip)/) || [])[1] || null;
    let conta = (f.match(/conta[s]? ([\d.]+(?: \+ [\d.]+)*) \(([^)]*)\)/) || []).slice(1, 3).join(' ') || null;
    if (!conta) conta = f.replace(/^calculado: /, '').split(' [')[0].slice(0, 160) || null;
    return { rotulo, valor: valorTxt != null ? valorTxt : br(campo.v, 2), doc, conta, periodo: periodo || null, entregue: datas.length ? datas[datas.length - 1] : null };
  }
  const ins = (rotulo, valor, doc, conta, periodo, entregue) => ({ rotulo, valor, doc: doc || null, conta: conta || null, periodo: periodo || null, entregue: entregue || null });

  // ───────── faixas (indicadores_faixas.json): só vale com fonte escrita ─────────
  const cmp = (op, a, b) => op === '<' ? a < b : op === '<=' ? a <= b : op === '>' ? a > b : op === '>=' ? a >= b : false;
  function faixaDe(faixas, id, tipo) {
    const lista = (faixas && faixas[id]) || [];
    return lista.find(x => x && x.fonte && x.regra && x.bom && (!x.tipos || x.tipos.includes(tipo))) || null;
  }
  function ler(valor, faixa) {
    if (!num(valor)) return 'semDado';
    if (!faixa) return 'semRef';
    if (cmp(faixa.bom.op, valor, faixa.bom.v)) return 'bom';
    if (faixa.ruim && cmp(faixa.ruim.op, valor, faixa.ruim.v)) return 'ruim';
    return faixa.senao || 'atencao';
  }
  function novo(o) {
    return Object.assign({ id: null, nome: null, grupo: null, valor: null, unidade: null, leitura: 'semDado', conta: null, insumos: [], doc: null, periodo: null, entregue: null, faixa: null, naoInforma: null, tipo: 'balanco' }, o);
  }
  const naoAplica = (id, nome, grupo, porque) => novo({ id, nome, grupo, leitura: 'naoSeAplica', conta: porque });
  const semDado = (id, nome, grupo, unidade, procurei, extra) => novo(Object.assign({ id, nome, grupo, unidade, leitura: 'semDado', naoInforma: { procurei } }, extra || {}));
  function fecha(it, faixas, tipoFaixa) {   // aplica a faixa, copia doc/período/entrega do primeiro insumo
    if (it.leitura === 'naoSeAplica') return it;
    const fx = faixaDe(faixas, it.id, tipoFaixa);
    it.faixa = fx ? { bom: fx.bom, ruim: fx.ruim || null, senao: fx.senao || 'atencao', regra: fx.regra, fonte: fx.fonte, setorGrupo: fx.setorGrupo || 'todos' } : null;
    it.leitura = it.unidade === 'texto' && it.texto ? 'semRef' : ler(it.valor, it.faixa);
    const p = it.insumos.find(x => x && x.doc) || it.insumos[0];
    if (p) { it.doc = it.doc || p.doc; it.periodo = it.periodo || p.periodo; it.entregue = it.entregue || p.entregue; }
    return it;
  }

  // ───────── indicadores que dependem da COTAÇÃO (refeitos por precoDia) ─────────
  // base = { lpa, vpa, dpa12m, acoes, dividaLiquida, nci, ebit12m, ebitda12m, tipoEv('ok'|'naoSeAplica'), classes2 (ON e PN) }
  function calcPreco(base, preco, rotuloCot, tipoAtivo) {
    const out = {}, b = base || {}, P = num(preco) && preco > 0 ? preco : null, doc = b.docs || {}, cot = `cotação ${rotuloCot}`;
    const base2 = (id, nome, grupo, unidade, valor, conta, insumos, extra) => { out[id] = novo(Object.assign({ id, nome, grupo, unidade, valor: rnd(valor, 4), conta, insumos, tipo: 'preco', origemPreco: rotuloCot }, extra || {})); };
    const pIns = ins('Preço da ação', P ? 'R$ ' + br(P, 2) : '—', 'cotação', cot, null, null);
    if (!P) return out;
    if (tipoAtivo === 'fii') {
      if (num(b.vpCota) && b.vpCota > 0) base2('pvp', 'P/VP', 'Preço e rendimento', 'x', P / b.vpCota, `R$ ${br(P, 2)} ÷ valor patrimonial por cota R$ ${br(b.vpCota, 2)} = ${br(P / b.vpCota, 2)}`, [pIns, ins('Valor patrimonial por cota', 'R$ ' + br(b.vpCota, 2), doc.vp && doc.vp.doc, 'Valor_Patrimonial_Cotas (informe mensal)', doc.vp && doc.vp.periodo, doc.vp && doc.vp.entregue)]);
      if (num(b.dpa12m)) base2('dy12', 'Rendimento 12m (yield)', 'Preço e rendimento', '%', b.dpa12m / P * 100, `R$ ${br(b.dpa12m, 2)} de rendimentos nos últimos 12 meses ÷ R$ ${br(P, 2)} = ${br(b.dpa12m / P * 100, 2)}%`, [ins('Rendimentos anunciados em 12 meses', 'R$ ' + br(b.dpa12m, 2), 'Fundos.NET (B3)', 'soma dos rendimentos com data-com nos últimos 12 meses', null, null), pIns]);
      return out;
    }
    if (num(b.lpa) && b.lpa > 0) base2('pl', 'P/L', 'Valuation', 'x', P / b.lpa, `R$ ${br(P, 2)} ÷ LPA 12m R$ ${br(b.lpa, 2)} = ${br(P / b.lpa, 1)}`, [pIns, ins('LPA 12 meses', 'R$ ' + br(b.lpa, 2), doc.lpa && doc.lpa.doc, doc.lpa && doc.lpa.conta, doc.lpa && doc.lpa.periodo, doc.lpa && doc.lpa.entregue)]);
    else base2('pl', 'P/L', 'Valuation', 'x', null, 'Lucro por ação de 12 meses zero ou negativo: P/L sem sentido.', [], { leitura: 'semDado' });
    if (num(b.vpa) && b.vpa > 0) base2('pvp', 'P/VP', 'Valuation', 'x', P / b.vpa, `R$ ${br(P, 2)} ÷ VPA R$ ${br(b.vpa, 2)} = ${br(P / b.vpa, 2)}`, [pIns, ins('VPA (patrimônio dos controladores ÷ ações)', 'R$ ' + br(b.vpa, 2), doc.vpa && doc.vpa.doc, doc.vpa && doc.vpa.conta, doc.vpa && doc.vpa.periodo, doc.vpa && doc.vpa.entregue)]);
    if (num(b.dpa12m)) base2('dy12', 'Dividend yield 12m', 'Dividendos', '%', b.dpa12m / P * 100, `R$ ${br(b.dpa12m, 2)} de proventos brutos nos últimos 12 meses ÷ R$ ${br(P, 2)} = ${br(b.dpa12m / P * 100, 2)}%`, [ins('Proventos anunciados em 12 meses (bruto)', 'R$ ' + br(b.dpa12m, 2), 'B3 / Fundos.NET (proventos_eventos.json)', 'soma de dividendos + JCP com data-com nos últimos 12 meses', null, null), pIns]);
    // valor da empresa (EV): só industrial
    if (b.tipoEv === 'ok' && num(b.acoes) && num(b.dividaLiquida)) {
      const cap = P * b.acoes, ev = cap + b.dividaLiquida + (num(b.nci) ? b.nci : 0);
      const aprox = b.duasClasses ? ' Aproximação: usa o preço da classe cotada para todas as ações (ON + PN).' : '';
      const evIns = [pIns, ins('Ações em circulação', br(b.acoes, 0), doc.acoes && doc.acoes.doc, 'composição do capital (menos tesouraria)', doc.acoes && doc.acoes.periodo, doc.acoes && doc.acoes.entregue), ins('Dívida líquida', moeda(b.dividaLiquida), doc.div && doc.div.doc, doc.div && doc.div.conta, doc.div && doc.div.periodo, doc.div && doc.div.entregue), ins('Participação de não controladores', moeda(b.nci || 0), doc.nci && doc.nci.doc, doc.nci && doc.nci.conta, doc.nci && doc.nci.periodo, doc.nci && doc.nci.entregue)];
      const evTxt = `Valor de mercado ${moeda(cap)} + dívida líquida ${moeda(b.dividaLiquida)} + não controladores ${moeda(b.nci || 0)} = EV ${moeda(ev)}.${aprox}`;
      if (num(b.ebitda12m) && b.ebitda12m > 0) base2('evEbitda', 'EV/EBITDA', 'Valuation', 'x', ev / b.ebitda12m, `${evTxt} ÷ EBITDA 12m ${moeda(b.ebitda12m)} = ${br(ev / b.ebitda12m, 1)}`, evIns.concat(ins('EBITDA 12 meses', moeda(b.ebitda12m), doc.ebitda && doc.ebitda.doc, doc.ebitda && doc.ebitda.conta, doc.ebitda && doc.ebitda.periodo, doc.ebitda && doc.ebitda.entregue)));
      if (num(b.ebit12m) && b.ebit12m > 0) base2('evEbit', 'EV/EBIT', 'Valuation', 'x', ev / b.ebit12m, `${evTxt} ÷ EBIT 12m ${moeda(b.ebit12m)} = ${br(ev / b.ebit12m, 1)}`, evIns.concat(ins('EBIT 12 meses', moeda(b.ebit12m), doc.ebit && doc.ebit.doc, doc.ebit && doc.ebit.conta, doc.ebit && doc.ebit.periodo, doc.ebit && doc.ebit.entregue)));
    }
    return out;
  }

  // ───────── monta os itens de uma AÇÃO ─────────
  // e = { ticker, tipo (industrial|banco|seguradora|holding), f (fundamentos), eventos[], precoBase{preco,data}, circ{ativo,passivo,periodo}, banco{...}, faixas, dComite, agora }
  function itensAcao(e) {
    const f = e.f || {}, t = f.ttm || {}, tipo = e.tipo || f.tipo || 'industrial', fin = tipo === 'banco' || tipo === 'seguradora', hold = tipo === 'holding';
    const per = trimLabel(t.dtFim), perTxt = per ? `${per} (12 meses até ${t.dtFim})` : null, faixas = e.faixas, it = [];
    const push = x => it.push(fecha(x, faixas, tipo));
    const R = (campo, rot, txt) => refDe(campo, rot, txt, perTxt);
    const v = c => c && num(c.v) ? c.v : null;
    const lucroC = v(t.lucroControladores), lpa = v(t.lpa), vpa = v(t.vpa), receita = v(t.receita);
    // DPA 12m (proventos anunciados)
    const lim = new Date(new Date((e.precoBase && e.precoBase.data) || Date.now()).getTime() - 365 * 864e5).toISOString().slice(0, 10), dBase = (e.precoBase && e.precoBase.data) || new Date().toISOString().slice(0, 10);
    const evs = (e.eventos || []).filter(x => x.ticker === e.ticker && x.situacao === 'aprovado' && x.dataCom && x.dataCom > lim && x.dataCom <= dBase);
    const dpa = evs.length ? rnd(evs.reduce((s, x) => s + x.valor, 0), 4) : null;
    // base de proventos incompleta (ex.: coleta da B3 com erro 403): se diverge muito do Comitê, NÃO se mostra um DY que pode estar errado pela metade
    const diverge = e.dComite != null && e.dComite > 0 && num(dpa) && Math.abs(dpa / e.dComite - 1) > 0.25;
    const aviDiv = diverge ? `A base de proventos anunciados (B3/Fundos.NET) soma R$ ${br(dpa, 2)} em 12 meses e o Comitê usa R$ ${br(e.dComite, 2)}: diferença de ${br(Math.abs(dpa / e.dComite - 1) * 100, 0)}%. Uma das duas está incompleta (a coleta da B3 respondeu erro 403). Sem decidir qual vale, o indicador fica sem dado. O valuation do Comitê não muda.` : null;
    const base = { lpa, vpa, dpa12m: diverge ? null : dpa, acoes: t.acoes && num(t.acoes.total) ? t.acoes.total : null, dividaLiquida: v(t.dividaLiquida), nci: v(t.patrimonioNaoControladores), ebit12m: v(t.ebit), ebitda12m: v(t.ebitda), tipoEv: (fin || hold) ? 'naoSeAplica' : 'ok', duasClasses: !!(t.acoes && t.acoes.on > 0 && t.acoes.pn > 0),
      docs: { lpa: R(t.lpa, 'LPA'), vpa: R(t.vpa, 'VPA'), acoes: R(t.acoes, 'Ações'), div: R(t.dividaLiquida, 'Dívida líquida'), nci: R(t.patrimonioNaoControladores, 'NCI'), ebitda: R(t.ebitda, 'EBITDA'), ebit: R(t.ebit, 'EBIT') } };
    const preco = e.precoBase && e.precoBase.preco, rotCot = `base do Comitê (${(e.precoBase && e.precoBase.data) || 'sem data'})`;
    const pr = calcPreco(base, preco, rotCot, 'acao');
    const G = { val: 'Valuation', ren: 'Rentabilidade', mar: 'Margens', end: 'Endividamento', div: 'Dividendos', cre: 'Crescimento 5 anos', esp: fin ? (tipo === 'banco' ? 'Bancos' : 'Seguradoras') : null };
    const docTxt = d => d ? `${d.doc || ''}` : '';
    // Valuation
    push(pr.pl || semDado('pl', 'P/L', G.val, 'x', 'LPA 12m não disponível na CVM (fundamentos)'));
    push(pr.pvp || semDado('pvp', 'P/VP', G.val, 'x', 'VPA não disponível na CVM (fundamentos)'));
    if (fin || hold) {
      const motivo = fin ? `${tipo === 'banco' ? 'Banco' : 'Seguradora'}: o caixa e a dívida são a matéria-prima do negócio; EV e EBITDA não descrevem o resultado.` : 'Holding: o resultado vem da equivalência patrimonial; EV e EBITDA da controladora não descrevem o negócio.';
      push(naoAplica('evEbitda', 'EV/EBITDA', G.val, motivo)); push(naoAplica('evEbit', 'EV/EBIT', G.val, motivo));
    } else { push(pr.evEbitda || semDado('evEbitda', 'EV/EBITDA', G.val, 'x', 'EBITDA 12m ≤ 0 ou dívida/ações sem dado na CVM')); push(pr.evEbit || semDado('evEbit', 'EV/EBIT', G.val, 'x', 'EBIT 12m ≤ 0 ou dívida/ações sem dado na CVM')); }
    push(novo({ id: 'lpa', nome: 'LPA 12m', grupo: G.val, unidade: 'R$', valor: rnd(lpa, 4), conta: lpa != null ? `lucro dos controladores 12m ${moeda(lucroC)} ÷ ${br(base.acoes, 0)} ações em circulação = R$ ${br(lpa, 2)}` : null, insumos: [R(t.lucroControladores, 'Lucro dos controladores 12m', moeda(lucroC)), R(t.acoes, 'Ações em circulação', br(base.acoes, 0))].filter(Boolean), naoInforma: lpa == null ? { procurei: 'CVM: DRE (3.11.01) e composição do capital' } : null }));
    push(novo({ id: 'vpa', nome: 'VPA', grupo: G.val, unidade: 'R$', valor: rnd(vpa, 4), conta: vpa != null ? `patrimônio dos controladores ${moeda(v(t.patrimonioControladores))} ÷ ${br(base.acoes, 0)} ações = R$ ${br(vpa, 2)}` : null, insumos: [R(t.patrimonioControladores, 'Patrimônio dos controladores', moeda(v(t.patrimonioControladores))), R(t.acoes, 'Ações em circulação', br(base.acoes, 0))].filter(Boolean), naoInforma: vpa == null ? { procurei: 'CVM: BPP (patrimônio) e composição do capital' } : null }));
    // Rentabilidade
    const roe = v(t.roe), anos = (f.anos || []).filter(a => a && a.roe && num(a.roe.v)), ult5 = anos.slice(-5);
    push(novo({ id: 'roe12', nome: 'ROE 12m', grupo: G.ren, unidade: '%', valor: roe != null ? rnd(roe * 100, 2) : null, conta: roe != null ? `lucro dos controladores 12m ${moeda(lucroC)} ÷ patrimônio dos controladores ${moeda(v(t.patrimonioControladores))} = ${br(roe * 100, 1)}%` : null, insumos: [R(t.lucroControladores, 'Lucro dos controladores 12m', moeda(lucroC)), R(t.patrimonioControladores, 'Patrimônio dos controladores (fim do período)', moeda(v(t.patrimonioControladores)))].filter(Boolean), naoInforma: roe == null ? { procurei: 'CVM: DRE e BPP' } : null }));
    if (ult5.length === 5) {
      const m = ult5.reduce((s, a) => s + a.roe.v, 0) / 5 * 100;
      push(novo({ id: 'roe5a', nome: 'ROE médio 5 anos', grupo: G.ren, unidade: '%', valor: rnd(m, 2), conta: `média do ROE de ${ult5[0].ano} a ${ult5[4].ano}: ${ult5.map(a => br(a.roe.v * 100, 1) + '%').join(' · ')} = ${br(m, 1)}%`, insumos: ult5.map(a => R(a.roe, 'ROE ' + a.ano, br(a.roe.v * 100, 1) + '%')).map((x, i) => x && Object.assign(x, { periodo: 'DFP ' + ult5[i].ano })).filter(Boolean) }));
    } else push(semDado('roe5a', 'ROE médio 5 anos', G.ren, '%', 'CVM DFP: menos de 5 anos de ROE calculável'));
    if (fin || hold) push(naoAplica('roic', 'ROIC', G.ren, fin ? 'Banco/seguradora: capital investido não se separa da operação financeira.' : 'Holding: capital investido da controladora não descreve as investidas.'));
    else { const r = v(t.roic); push(novo({ id: 'roic', nome: 'ROIC', grupo: G.ren, unidade: '%', valor: r != null ? rnd(r * 100, 2) : null, conta: r != null ? String((t.roic.f || '').replace(/^calculado: /, '')).split(' [')[0].slice(0, 260) : null, insumos: [R(t.roic, 'ROIC (fundamentos.js)', br(r * 100, 1) + '%')].filter(Boolean), naoInforma: r == null ? { procurei: 'CVM: DRE, BPP e BPA' } : null })); }
    // Margens
    if (fin || hold) {
      const m = fin ? `${tipo === 'banco' ? 'Banco' : 'Seguradora'}: receita e custo do modelo industrial não se aplicam.` : 'Holding: receita da controladora não descreve as investidas.';
      ['mBruta|Margem bruta', 'mEbitda|Margem EBITDA', 'mEbit|Margem EBIT'].forEach(s => { const [id, nome] = s.split('|'); push(naoAplica(id, nome, G.mar, m)); });
      if (hold && num(receita)) { /* holding: margem líquida sobre receita fica sem sentido */ }
      push(naoAplica('mLiquida', 'Margem líquida', G.mar, m));
    } else {
      const M = t.margens || {}, mk = (id, nome, k, de) => push(novo({ id, nome, grupo: G.mar, unidade: '%', valor: M[k] && num(M[k].v) ? rnd(M[k].v * 100, 2) : null, conta: M[k] && num(M[k].v) ? `${de} ÷ receita ${moeda(receita)} = ${br(M[k].v * 100, 1)}%` : null, insumos: [R(t.receita, 'Receita 12m', moeda(receita)), R(M[k], nome, M[k] && br(M[k].v * 100, 1) + '%')].filter(Boolean), naoInforma: M[k] && num(M[k].v) ? null : { procurei: 'CVM: DRE' } }));
      mk('mBruta', 'Margem bruta', 'bruta', `lucro bruto ${moeda(v(t.lucroBruto))}`); mk('mEbitda', 'Margem EBITDA', 'ebitda', `EBITDA ${moeda(v(t.ebitda))}`); mk('mEbit', 'Margem EBIT', 'ebit', `EBIT ${moeda(v(t.ebit))}`);
      mk('mLiquida', 'Margem líquida (controladores)', 'liquidaControladores', `lucro dos controladores ${moeda(lucroC)}`);
    }
    // Endividamento
    if (fin || hold) {
      const m = fin ? 'Banco/seguradora: captação é parte do negócio; dívida líquida e EBITDA não se aplicam.' : 'Holding: a dívida relevante está nas investidas.';
      ['divEbitda|Dív. líquida/EBITDA', 'divPl|Dív. líquida/patrimônio', 'divLiq|Dívida líquida', 'liqCorrente|Liquidez corrente'].forEach(s => { const [id, nome] = s.split('|'); push(naoAplica(id, nome, 'Endividamento', m)); });
    } else {
      const dl = v(t.dividaLiquida), eb = v(t.ebitda), pl = v(t.patrimonioConsolidado), de = v(t.divLiqEbitda);
      push(novo({ id: 'divEbitda', nome: 'Dív. líquida/EBITDA', grupo: 'Endividamento', unidade: 'x', valor: de != null ? rnd(de, 2) : null, conta: de != null ? `dívida líquida ${moeda(dl)} ÷ EBITDA 12m ${moeda(eb)} = ${br(de, 2)}x${dl < 0 ? ' (negativo = mais caixa do que dívida)' : ''}` : null, insumos: [R(t.dividaLiquida, 'Dívida líquida', moeda(dl)), R(t.ebitda, 'EBITDA 12m', moeda(eb))].filter(Boolean), naoInforma: de == null ? { procurei: 'CVM: BPP (empréstimos) e BPA (caixa), DRE/DFC' } : null }));
      push(novo({ id: 'divPl', nome: 'Dív. líquida/patrimônio', grupo: 'Endividamento', unidade: 'x', valor: dl != null && pl ? rnd(dl / pl, 3) : null, conta: dl != null && pl ? `dívida líquida ${moeda(dl)} ÷ patrimônio consolidado ${moeda(pl)} = ${br(dl / pl, 2)}x` : null, insumos: [R(t.dividaLiquida, 'Dívida líquida', moeda(dl)), R(t.patrimonioConsolidado, 'Patrimônio consolidado', moeda(pl))].filter(Boolean), naoInforma: dl != null && pl ? null : { procurei: 'CVM: BPP e BPA' } }));
      push(novo({ id: 'divLiq', nome: 'Dívida líquida', grupo: 'Endividamento', unidade: 'R$ mi', valor: dl != null ? rnd(dl / 1e6, 1) : null, conta: dl != null ? `dívida bruta ${moeda(v(t.dividaBruta))} − caixa e aplicações ${moeda(v(t.caixa))} = ${moeda(dl)}` : null, insumos: [R(t.dividaBruta, 'Dívida bruta', moeda(v(t.dividaBruta))), R(t.caixa, 'Caixa e aplicações circulantes', moeda(v(t.caixa)))].filter(Boolean), naoInforma: dl == null ? { procurei: 'CVM: BPP e BPA' } : null }));
      const c = e.circ;
      if (c && c.ativo && c.passivo && num(c.ativo.v) && num(c.passivo.v) && c.passivo.v > 0) push(novo({ id: 'liqCorrente', nome: 'Liquidez corrente', grupo: 'Endividamento', unidade: 'x', valor: rnd(c.ativo.v / c.passivo.v, 3), conta: `ativo circulante ${moeda(c.ativo.v)} ÷ passivo circulante ${moeda(c.passivo.v)} = ${br(c.ativo.v / c.passivo.v, 2)}x`, insumos: [refDe(c.ativo, 'Ativo circulante (1.01)', moeda(c.ativo.v), per), refDe(c.passivo, 'Passivo circulante (2.01)', moeda(c.passivo.v), per)].filter(Boolean) }));
      else push(semDado('liqCorrente', 'Liquidez corrente', 'Endividamento', 'x', 'CVM: BPA 1.01 (ativo circulante) e BPP 2.01 (passivo circulante) do último ITR'));
    }
    // Dividendos
    if (diverge) pr.dy12 = novo({ id: 'dy12', nome: 'Dividend yield 12m', grupo: G.div, unidade: '%', leitura: 'semDado', tipo: 'preco', conta: aviDiv, naoInforma: { procurei: 'proventos_eventos.json × premissas do Comitê (divergem)' }, valorAlternativo: { valor: rnd(dpa / preco * 100, 2), fonte: 'proventos_eventos.json, incompleto' }, origemPreco: rotCot });
    push(pr.dy12 || semDado('dy12', 'Dividend yield 12m', G.div, '%', 'proventos_eventos.json (B3/Fundos.NET): nenhum provento com data-com nos últimos 12 meses'));
    push(novo({ id: 'dpa12', nome: 'Proventos por ação 12m', grupo: G.div, unidade: 'R$', valor: diverge ? null : dpa, valorAlternativo: diverge ? { valor: dpa, fonte: 'proventos_eventos.json, incompleto' } : undefined, aviso: aviDiv || undefined, conta: diverge ? aviDiv : dpa != null ? `soma de ${evs.length} provento(s) brutos com data-com entre ${lim} e ${dBase}: ${evs.map(x => br(x.valor, 4)).join(' + ')} = R$ ${br(dpa, 4)}` : null, insumos: diverge ? [] : evs.slice(0, 12).map(x => ins(`${x.tipoFonte} com data-com ${x.dataCom}`, 'R$ ' + br(x.valor, 4), x.anuncio && x.anuncio.fonte, x.anuncio && x.anuncio.protocolo ? 'protocolo ' + x.anuncio.protocolo : null, null, x.anuncio && x.anuncio.em ? x.anuncio.em.slice(0, 10) : null)), naoInforma: diverge ? { procurei: 'proventos_eventos.json × Comitê (divergem)' } : dpa == null ? { procurei: 'proventos_eventos.json (B3/Fundos.NET) — sem evento aprovado nos últimos 12 meses' } : null }));
    push(novo({ id: 'payout', nome: 'Payout 12m', grupo: G.div, unidade: '%', valor: !diverge && num(dpa) && num(lpa) && lpa > 0 ? rnd(dpa / lpa * 100, 1) : null, conta: !diverge && num(dpa) && num(lpa) && lpa > 0 ? `proventos por ação R$ ${br(dpa, 2)} ÷ LPA 12m R$ ${br(lpa, 2)} = ${br(dpa / lpa * 100, 0)}%` : null, naoInforma: !diverge && num(dpa) && num(lpa) && lpa > 0 ? null : { procurei: diverge ? 'proventos anunciados × Comitê (divergem)' : 'proventos anunciados e LPA 12m' }, insumos: [R(t.lpa, 'LPA 12m', 'R$ ' + br(lpa, 2))].filter(Boolean) }));
    // Crescimento 5 anos (último ano fechado contra 5 anos antes)
    const cagr = (id, nome, get, rotulo) => {
      const A = (f.anos || []).filter(a => a && get(a) != null), u = A[A.length - 1], p = A.find(a => u && a.ano === u.ano - 5);
      if (!u || !p) return push(semDado(id, nome, G.cre, '%', 'CVM DFP: faltam os dois extremos (ano e ano−5)'));
      const a1 = get(u), a0 = get(p);
      if (!(a0 > 0 && a1 > 0)) return push(semDado(id, nome, G.cre, '%', `CVM DFP ${p.ano} e ${u.ano}: ${rotulo} zero ou negativo em um dos extremos, a taxa composta não tem sentido`, { conta: `${rotulo} ${p.ano}: ${moeda(a0)} · ${u.ano}: ${moeda(a1)}` }));
      const g = (Math.pow(a1 / a0, 1 / 5) - 1) * 100;
      push(novo({ id, nome, grupo: G.cre, unidade: '%', valor: rnd(g, 2), conta: `(${moeda(a1)} em ${u.ano} ÷ ${moeda(a0)} em ${p.ano})^(1/5) − 1 = ${br(g, 1)}% ao ano`, insumos: [ins(`${rotulo} ${p.ano}`, moeda(a0), 'DFP ' + p.ano, rotulo, 'DFP ' + p.ano, null), ins(`${rotulo} ${u.ano}`, moeda(a1), 'DFP ' + u.ano, rotulo, 'DFP ' + u.ano, null)], periodo: `DFP ${p.ano}–${u.ano}` }));
    };
    if (fin || hold) push(naoAplica('cagrReceita', 'Crescimento da receita (5 anos)', G.cre, fin ? 'Banco/seguradora: a "receita" do modelo industrial não existe; o crescimento está no lucro.' : 'Holding: receita da controladora não descreve as investidas.'));
    else cagr('cagrReceita', 'Crescimento da receita (5 anos)', a => a.receita && num(a.receita.v) ? a.receita.v : null, 'receita');
    cagr('cagrLucro', 'Crescimento do lucro (5 anos)', a => a.lucroControladores && num(a.lucroControladores.v) ? a.lucroControladores.v : null, 'lucro dos controladores');
    // Conjunto próprio: bancos e seguradoras
    if (tipo === 'banco') itensBanco(e, push, G, per, perTxt);
    if (tipo === 'seguradora') {
      push(semDado('sinistralidade', 'Sinistralidade', G.esp, '%', 'CVM DFP/ITR (DRE consolidada, IFRS 17): sinistros e comissões estão dentro de "Despesa de contrato de seguro" (3.04.05.11) sem separar; release da Porto e SUSEP/SES não foram lidos nesta rodada'));
      push(semDado('indiceCombinado', 'Índice combinado', G.esp, '%', 'CVM DFP/ITR: sem separação de sinistros, comissões e despesas administrativas por segmento; release da Porto (reporte do segmento de seguros) ainda não lido'));
    }
    if (tipo === 'holding' && e.ticker === 'BBSE3') {
      push(naoAplica('sinistralidade', 'Sinistralidade', 'Seguros', 'BB Seguridade não subscreve risco: ganha comissões do balcão do BB e equivalência das seguradoras; o índice é das investidas.'));
    }
    // Preço de hoje depende da cotação: guarda a base para o precoDia
    return { itens: it, base, preco, rotCot };
  }

  // Bancos: só o que a DRE da CVM sustenta; Basileia e inadimplência NÃO estão nos dados estruturados da CVM
  function itensBanco(e, push, G, per, perTxt) {
    const b = e.banco;
    const gp = 'Bancos';
    if (b && [b.pessoal, b.adm, b.servicos, b.resBruto].every(x => x && num(x.v)) && (b.resBruto.v + b.servicos.v) > 0) {
      const desp = -(b.pessoal.v + b.adm.v), rec = b.resBruto.v + b.servicos.v, ef = desp / rec * 100;
      push(novo({ id: 'eficiencia', nome: 'Índice de eficiência (simplificado)', grupo: gp, unidade: '%', valor: rnd(ef, 2), conta: `(pessoal ${moeda(-b.pessoal.v)} + administrativas ${moeda(-b.adm.v)}) ÷ (resultado bruto de intermediação ${moeda(b.resBruto.v)} + serviços ${moeda(b.servicos.v)}) = ${br(ef, 1)}%. Conta NOSSA, da DRE da CVM: não é o índice que o banco publica no release (cada banco define o seu).`, insumos: [refDe(b.pessoal, 'Despesas com pessoal (3.04.03)', moeda(-b.pessoal.v), perTxt), refDe(b.adm, 'Outras despesas administrativas (3.04.04)', moeda(-b.adm.v), perTxt), refDe(b.resBruto, 'Resultado bruto de intermediação (3.03)', moeda(b.resBruto.v), perTxt), refDe(b.servicos, 'Receitas de serviços (3.04.02)', moeda(b.servicos.v), perTxt)].filter(Boolean) }));
    } else push(semDado('eficiencia', 'Índice de eficiência', gp, '%', 'CVM DFP/ITR: contas de pessoal, administrativas, resultado bruto e serviços não encontradas na DRE deste banco'));
    if (b && b.provisao && b.resBruto && num(b.provisao.v) && num(b.resBruto.v) && b.resBruto.v > 0) {
      const c = -b.provisao.v / b.resBruto.v * 100;
      push(novo({ id: 'custoCredito', nome: 'Custo do crédito sobre o resultado bruto', grupo: gp, unidade: '%', valor: rnd(c, 2), conta: `provisão para perda esperada ${moeda(-b.provisao.v)} ÷ resultado bruto de intermediação ${moeda(b.resBruto.v)} = ${br(c, 1)}%. Quanto da margem financeira é consumido pelo calote esperado.`, insumos: [refDe(b.provisao, 'Provisão para perda esperada (3.04.01)', moeda(-b.provisao.v), perTxt), refDe(b.resBruto, 'Resultado bruto de intermediação (3.03)', moeda(b.resBruto.v), perTxt)].filter(Boolean) }));
    } else push(semDado('custoCredito', 'Custo do crédito sobre o resultado bruto', gp, '%', 'CVM DFP/ITR: conta 3.04.01 ou 3.03 ausente'));
    push(semDado('basileia', 'Índice de Basileia', gp, '%', 'CVM DFP/ITR (não traz capital regulatório); IF.data do Banco Central, relatório 5 — a API respondeu erro 500 em 02/01/2027; release de resultados do banco ainda não lido'));
    push(semDado('inadimplencia', 'Inadimplência (acima de 90 dias)', gp, '%', 'CVM DFP/ITR (só a provisão); IF.data do Banco Central, relatório 8 — API fora do ar em 02/01/2027; release do banco ainda não lido'));
  }

  // ───────── FII ─────────
  function itensFii(e) {
    const f = e.f || {}, faixas = e.faixas, it = [], push = x => it.push(fecha(x, faixas, 'fii'));
    const M = f.meses || [], T = f.trimestres || [], mv = c => c && typeof c === 'object' && 'v' in c ? c.v : c;
    const m = M.length ? M[M.length - 1] : null, q = T.length ? T[T.length - 1] : null, imo = f.imoveis || [];
    const papel = !!e.papel, dBase = (e.precoBase && e.precoBase.data) || new Date().toISOString().slice(0, 10);
    const lim = new Date(new Date(dBase).getTime() - 365 * 864e5).toISOString().slice(0, 10);
    const evs = (e.eventos || []).filter(x => x.ticker === e.ticker && x.situacao === 'aprovado' && x.dataCom && x.dataCom > lim && x.dataCom <= dBase);
    const dpa = evs.length ? rnd(evs.reduce((s, x) => s + x.valor, 0), 4) : null;
    const mDoc = m ? { doc: `inf_mensal_fii_${m.mes.slice(0, 4)}.zip`, periodo: m.mes, entregue: null } : null;
    const base = { vpCota: m ? mv(m.vpCota) : null, dpa12m: dpa, docs: { vp: mDoc }, tipoEv: 'naoSeAplica' };
    const rotCot = `base do Comitê (${dBase})`, pr = calcPreco(base, e.precoBase && e.precoBase.preco, rotCot, 'fii');
    const GP = 'Preço e rendimento', GI = 'Imóveis e contratos', GR = 'Risco e estrutura';
    push(pr.pvp || semDado('pvp', 'P/VP', GP, 'x', 'informe mensal da CVM: valor patrimonial por cota do último mês'));
    push(pr.dy12 || semDado('dy12', 'Rendimento 12m (yield)', GP, '%', 'proventos_eventos.json (Fundos.NET): nenhum rendimento aprovado nos últimos 12 meses'));
    push(novo({ id: 'dpa12', nome: 'Rendimentos por cota 12m', grupo: GP, unidade: 'R$', valor: dpa, conta: dpa != null ? `soma de ${evs.length} rendimento(s) com data-com entre ${lim} e ${dBase} = R$ ${br(dpa, 2)}` : null, insumos: evs.slice(0, 13).map(x => ins(`Rendimento com data-com ${x.dataCom}`, 'R$ ' + br(x.valor, 4), x.anuncio && x.anuncio.fonte, x.anuncio && x.anuncio.protocolo ? 'protocolo ' + x.anuncio.protocolo : null, null, x.anuncio && x.anuncio.em ? x.anuncio.em.slice(0, 10) : null)), naoInforma: dpa == null ? { procurei: 'proventos_eventos.json (Fundos.NET)' } : null }));
    push(novo({ id: 'vpCota', nome: 'Valor patrimonial por cota', grupo: GP, unidade: 'R$', valor: m ? rnd(mv(m.vpCota), 4) : null, conta: m ? `patrimônio líquido ${moeda(mv(m.patrimonio))} ÷ cotas emitidas ${br(mv(m.cotasEmitidas), 0)} = R$ ${br(mv(m.vpCota), 2)}` : null, insumos: m ? [ins('Valor patrimonial por cota', 'R$ ' + br(mv(m.vpCota), 2), mDoc.doc, 'Valor_Patrimonial_Cotas', m.mes, null)] : [], naoInforma: m ? null : { procurei: 'informe mensal da CVM' } }));
    // cobertura pelo resultado contábil do trimestre (não é o "recorrente" do relatório gerencial)
    const rc = q && num(mv(q.resultadoLiquidoContabil)) ? mv(q.resultadoLiquidoContabil) : null, rd = q && num(mv(q.rendimentosDeclarados)) ? mv(q.rendimentosDeclarados) : null;
    const qDoc = q ? { doc: `inf_trimestral_fii_${q.dtRef.slice(0, 4)}.zip`, periodo: trimLabel(q.dtRef) } : null;
    push(novo({ id: 'cobertura', nome: 'Cobertura pelo resultado contábil', grupo: GP, unidade: '%', valor: rc != null && rd > 0 ? rnd(rc / rd * 100, 1) : null, conta: rc != null && rd > 0 ? `resultado líquido contábil do trimestre ${moeda(rc)} ÷ rendimentos declarados ${moeda(rd)} = ${br(rc / rd * 100, 0)}%. Leitura contábil da CVM; o recorrente (sem venda de ativo e ganho de capital) está no relatório gerencial.` : null, insumos: q ? [ins('Resultado líquido contábil', moeda(rc), qDoc.doc, 'Resultado_Trimestral_Liquido', qDoc.periodo, null), ins('Rendimentos declarados', moeda(rd), qDoc.doc, 'Total_Rendimentos_Declarados', qDoc.periodo, null)] : [], naoInforma: rc != null && rd > 0 ? null : { procurei: 'informe trimestral da CVM (não traz este fundo)' } }));
    push(semDado('recorrente', 'Rendimento recorrente', GP, 'R$', 'informe trimestral/mensal estruturado da CVM não separa o recorrente; fonte é o relatório gerencial do Fundos.NET (oportunidade_ajustes.json guarda os conferidos)'));
    if (papel) {
      ['vacFisica|Vacância física', 'vacFin|Vacância financeira', 'prazoContratos|Contratos vencendo em 12 meses', 'capRate|Cap rate', 'concImovel|Maior imóvel na receita'].forEach(s => { const [id, nome] = s.split('|'); push(naoAplica(id, nome, GI, 'Fundo de papel: o ativo são CRI/recebíveis, não imóveis físicos.')); });
      const ix = e.indexador && e.indexador.fundos && e.indexador.fundos[e.ticker];
      if (ix && ix.composicao) {
        push(novo({ id: 'indexador', nome: 'Indexador (composição)', grupo: GR, unidade: 'texto', valor: null, texto: Object.entries(ix.composicao).map(([k, x]) => `${k} ${br(x, 1)}%`).join(' · '), conta: `composição da carteira informada pelo gestor em ${ix.data}: ${Object.entries(ix.composicao).map(([k, x]) => `${k} ${br(x, 1)}%`).join(' · ')}. Base: ${ix.base}.`, insumos: [ins('Relatório gerencial', ix.data, ix.documento, 'composição por indexador', ix.data, null)], doc: ix.documento, periodo: ix.data, leitura: 'semRef' }));
      } else push(semDado('indexador', 'Indexador (composição)', GR, 'texto', 'fii_indexadores.json (relatório gerencial): fundo sem composição levantada'));
      push(semDado('spread', 'Spread sobre o Tesouro', GR, '%', 'relatório gerencial (taxa média da carteira) — não está nos informes estruturados da CVM'));
      push(semDado('ltv', 'LTV da carteira de CRI', GR, '%', 'relatório gerencial do fundo — não está nos informes estruturados da CVM'));
      push(semDado('inadimplencia', 'Inadimplência', GR, '%', 'relatório gerencial do fundo — não está nos informes estruturados da CVM'));
    } else {
      push(q && num(mv(q.vacanciaFisicaPonderada)) ? novo({ id: 'vacFisica', nome: 'Vacância física', grupo: GI, unidade: '%', valor: rnd(mv(q.vacanciaFisicaPonderada) * 100, 2), conta: `média da vacância dos ${mv(q.nImoveis)} imóveis ponderada pela área (${br(mv(q.areaTotalM2), 0)} m²) = ${br(mv(q.vacanciaFisicaPonderada) * 100, 1)}%`, insumos: [ins('Vacância ponderada pela área', br(mv(q.vacanciaFisicaPonderada) * 100, 1) + '%', qDoc.doc, 'imóveis: Vacância e Área', qDoc.periodo, null)] }) : semDado('vacFisica', 'Vacância física', GI, '%', 'informe trimestral da CVM: imóveis sem área ou sem vacância informada'));
      push(semDado('vacFin', 'Vacância financeira', GI, '%', 'informe trimestral da CVM traz só a vacância física; a financeira está no relatório gerencial'));
      const vcx = q ? mv(q.vencimentoContratos) : null, vc = Array.isArray(vcx) ? vcx : null;
      if (vc) {
        const ate12 = vc.filter(x => /^(Ate 3Meses|3a6Meses|6a9Meses|9a12Meses)$/.test(x.faixa)).reduce((s, x) => s + x.pctReceitaFii, 0), acima = (vc.find(x => x.faixa === 'Acima 36Meses') || {}).pctReceitaFii;
        push(novo({ id: 'prazoContratos', nome: 'Receita com contrato vencendo em 12 meses', grupo: GI, unidade: '%', valor: rnd(ate12 * 100, 1), conta: `soma dos contratos com vencimento até 12 meses: ${br(ate12 * 100, 1)}% da receita do fundo (acima de 36 meses: ${br(acima * 100, 1)}%). Prazo médio exato (WALT) não é informado no informe da CVM.`, insumos: [ins('Vencimento dos contratos (% da receita)', br(ate12 * 100, 1) + '%', qDoc.doc, 'Vencimento_Contratos', qDoc.periodo, null)] }));
      } else push(semDado('prazoContratos', 'Receita com contrato vencendo em 12 meses', GI, '%', 'informe trimestral da CVM: vencimento dos contratos'));
      const imo2 = imo.map(x => ({ nome: x.nome, dtRef: x.dtRef, pctReceitasFii: mv(x.pctReceitasFii) })), mx = imo2.filter(x => num(x.pctReceitasFii)).sort((a, b) => b.pctReceitasFii - a.pctReceitasFii)[0];
      push(mx ? novo({ id: 'concImovel', nome: 'Maior imóvel na receita', grupo: GI, unidade: '%', valor: rnd(mx.pctReceitasFii * 100, 1), conta: `${mx.nome}: ${br(mx.pctReceitasFii * 100, 1)}% da receita do fundo (${imo2.length} imóveis no informe)`, insumos: [ins('Receita do imóvel no fundo', br(mx.pctReceitasFii * 100, 1) + '%', qDoc && qDoc.doc, 'imóvel: % das receitas do FII', mx.dtRef, null)] }) : semDado('concImovel', 'Maior imóvel na receita', GI, '%', 'informe trimestral da CVM: imóveis com % da receita'));
      push(semDado('capRate', 'Cap rate', GI, '%', 'informe trimestral da CVM não traz NOI nem avaliação por imóvel; relatório gerencial/laudo de avaliação ainda não lidos'));
    }
    // estrutura (todos os fundos com informe)
    if (m && num(mv(m.valorAtivo)) && num(mv(m.patrimonio)) && mv(m.valorAtivo) > 0) {
      const pa = (1 - mv(m.patrimonio) / mv(m.valorAtivo)) * 100;
      push(novo({ id: 'passivoAtivo', nome: 'Passivos sobre o ativo total', grupo: GR, unidade: '%', valor: rnd(pa, 2), conta: `1 − patrimônio líquido ${moeda(mv(m.patrimonio))} ÷ ativo total ${moeda(mv(m.valorAtivo))} = ${br(pa, 1)}%. Inclui rendimentos a distribuir e contas a pagar, não só dívida.`, insumos: [ins('Patrimônio líquido', moeda(mv(m.patrimonio)), mDoc.doc, 'Patrimonio_Liquido', m.mes, null), ins('Ativo total', moeda(mv(m.valorAtivo)), mDoc.doc, 'Total_Ativo', m.mes, null)] }));
    } else push(semDado('passivoAtivo', 'Passivos sobre o ativo total', GR, '%', 'informe mensal da CVM: patrimônio e ativo total'));
    if (m) push(novo({ id: 'cotistas', nome: 'Cotistas', grupo: GR, unidade: 'n', valor: mv(m.cotistas), conta: `${br(mv(m.cotistas), 0)} cotistas no informe mensal de ${m.mes}`, insumos: [ins('Cotistas', br(mv(m.cotistas), 0), mDoc.doc, 'Total_Numero_Cotistas', m.mes, null)] }));
    if (!m) it.forEach(x => { if (x.id === 'pvp') x.naoInforma = x.naoInforma || { procurei: f.naoConfirmado && f.naoConfirmado[0] ? f.naoConfirmado[0] : 'informe mensal da CVM' }; });
    return { itens: it, base, preco: e.precoBase && e.precoBase.preco, rotCot };
  }

  function gerar(e) {
    const fii = e.classe === 'fiis';
    const r = fii ? itensFii(e) : itensAcao(e);
    const agora = e.agora || new Date().toISOString();
    return { ticker: e.ticker, classe: fii ? 'fiis' : 'acoes', tipo: fii ? (e.papel ? 'papel' : 'tijolo') : (e.tipo || (e.f && e.f.tipo) || 'industrial'), geradoEm: agora, baseComite: e.precoBase || null,
      regras: 'Cálculo nosso a partir de documento oficial (CVM, Fundos.NET). Indicador de preço = cotação do rótulo; nunca grava em val. bom/atenção/ruim só com faixa que tenha fonte escrita (indicadores_faixas.json).',
      base: r.base, itens: r.itens };
  }

  // Refaz só os de cotação com o preço do dia. Devolve cópia; os de balanço passam como estão.
  function precoDia(json, preco, horaISO) {
    if (!json || !Array.isArray(json.itens) || !(preco > 0)) return json;
    const hh = horaISO ? new Date(horaISO).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }) : '';
    const rot = `de hoje${hh ? ' ' + hh : ''}`, calc = calcPreco(json.base, preco, rot, json.classe === 'fiis' ? 'fii' : 'acao');
    const itens = json.itens.map(x => {
      if (x.tipo !== 'preco' || !calc[x.id]) return x;
      const n = Object.assign({}, calc[x.id], { faixa: x.faixa, grupo: x.grupo, aviso: x.aviso });
      n.leitura = n.valor == null ? 'semDado' : x.faixa ? ler(n.valor, x.faixa) : 'semRef';
      const p = n.insumos.find(i => i && i.doc && i.doc !== 'cotação') || null; if (p) { n.doc = p.doc; n.periodo = p.periodo; n.entregue = p.entregue; }
      return n;
    });
    return Object.assign({}, json, { itens, precoDia: { preco, rotulo: rot, hora: horaISO || null } });
  }

  const api = { gerar, precoDia, calcPreco, ler, faixaDe, refDe, trimLabel, _t: { br, moeda, cmp } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Indicadores = api;
})(typeof window !== 'undefined' ? window : globalThis);

// ───────────────────────── linha de comando (só no Node) ─────────────────────────
if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
  const fs = require('fs'), path = require('path'), os = require('os');
  const I = module.exports, F = require('./fundamentos.js');
  const DIR = __dirname, SAIDA = path.join(DIR, 'indicadores');
  const J = p => JSON.parse(fs.readFileSync(path.join(DIR, p), 'utf8').replace(/^\uFEFF/, ''));
  // valor de uma conta no período 12 meses (FY + YTD atual − YTD ano anterior) ou do balanço
  function ttmConta(idx, stm, conta, dtFim, ds) {
    const ano = +dtFim.slice(0, 4), mm = dtFim.slice(5, 7), fim = dtFim;
    const k = (ini, f, c) => idx[stm].get(`${ini}|${f}|${c}`);
    const ok = h => h && (!ds || ds.test(h.r.ds));
    if (mm === '12') { const h = k(`${ano}-01-01`, fim, conta); return ok(h) ? { v: h.r.v, f: `${h.r.zip} > ${h.r.arq} · conta ${h.r.conta} (${h.r.ds}) · ${h.r.ini} a ${h.r.fim} · versao ${h.r.versao}${h.doc ? ' · entregue em ' + h.doc.dtReceb : ''}` } : null; }
    const fy = k(`${ano - 1}-01-01`, `${ano - 1}-12-31`, conta), ytd = k(`${ano}-01-01`, fim, conta), ant = k(`${ano - 1}-01-01`, `${ano - 1}-${mm}-${fim.slice(8)}`, conta);
    if (![fy, ytd, ant].every(ok)) return null;
    const fx = h => `${h.r.zip} > ${h.r.arq} · conta ${h.r.conta} (${h.r.ds}) · ${h.r.ini} a ${h.r.fim} · versao ${h.r.versao}${h.doc ? ' · entregue em ' + h.doc.dtReceb : ''}`;
    return { v: fy.r.v + ytd.r.v - ant.r.v, f: `calculado: ${fx(fy)} + ${fx(ytd)} - ${fx(ant)}` };
  }
  const saldo = (idx, stm, conta, data, ds) => { const h = idx[stm].get(`|${data}|${conta}`); return h && (!ds || ds.test(h.r.ds)) ? { v: h.r.v, f: `${h.r.zip} > ${h.r.arq} · conta ${h.r.conta} (${h.r.ds}) · em ${data} · versao ${h.r.versao}${h.doc ? ' · entregue em ' + h.doc.dtReceb : ''}` } : null; };
  (async () => {
    const pedidos = process.argv.slice(2).filter(a => !a.startsWith('--')).map(s => s.toUpperCase());
    const carteira = J('carteira_dados.json'), ev = J('proventos_eventos.json').eventos || [], faixas = J('indicadores_faixas.json').faixas || {}, ix = (() => { try { return J('fii_indexadores.json'); } catch (e) { return null; } })();
    const base = carteira.dataBase, agora = new Date().toISOString();
    const ativos = carteira.ativos.filter(a => (a.classe === 'acoes' || a.classe === 'fiis') && fs.existsSync(path.join(DIR, 'fundamentos', a.ticker + '.json')) && (!pedidos.length || pedidos.includes(a.ticker)));
    const acoes = ativos.filter(a => a.classe === 'acoes');
    // extras da CVM (circulante; DRE de banco): lidos dos mesmos dados abertos do fundamentos.js
    const extras = {};
    if (acoes.length) {
      const cnpjs = acoes.map(a => F.EMPRESAS[a.ticker] && F.EMPRESAS[a.ticker].cnpj).filter(Boolean), cache = process.env.FUND_CACHE || path.join(os.tmpdir(), 'hpp_cvm_cache');
      const yy = Math.max(...acoes.map(a => +((J('fundamentos/' + a.ticker + '.json').ttm || {}).dtFim || '2000').slice(0, 4)));   // ano do 12m mais recente: DFP do ano anterior + ITR dos dois anos
      const { por } = await F.carregarCvm(cnpjs, { cache, anosDfp: [yy - 1], anosItr: [yy - 1, yy], log: m => console.log(m) });
      for (const a of acoes) {
        const emp = F.EMPRESAS[a.ticker]; if (!emp) continue;
        const idx = F.indexar(por[emp.cnpj]), ttm = J('fundamentos/' + a.ticker + '.json').ttm || {}, dt = ttm.dtFim; if (!dt) continue;
        const x = { periodo: dt };
        if (emp.tipo === 'industrial') { x.circ = { ativo: saldo(idx, 'bpa', '1.01', dt, /ativo circulante/i), passivo: saldo(idx, 'bpp', '2.01', dt, /passivo circulante/i) }; }
        if (emp.tipo === 'banco') x.banco = { resBruto: ttmConta(idx, 'dre', '3.03', dt, /resultado bruto/i), servicos: ttmConta(idx, 'dre', '3.04.02', dt, /presta..o de servi/i), pessoal: ttmConta(idx, 'dre', '3.04.03', dt, /pessoal/i), adm: ttmConta(idx, 'dre', '3.04.04', dt, /administrativ/i), provisao: ttmConta(idx, 'dre', '3.04.01', dt, /provis.o.*perda|perda esperada/i) };
        extras[a.ticker] = x;
      }
    }
    fs.mkdirSync(SAIDA, { recursive: true });
    const papeis = new Set(ix && ix.fundos ? Object.keys(ix.fundos) : []);
    for (const a of ativos) {
      const f = J('fundamentos/' + a.ticker + '.json'), x = extras[a.ticker] || {};
      const saida = I.gerar({ ticker: a.ticker, classe: a.classe, tipo: f.tipo, f, eventos: ev, precoBase: { preco: a.preco, data: base }, circ: x.circ, banco: x.banco, faixas, dComite: a.d12 != null ? a.d12 : null, papel: papeis.has(a.ticker) || /papel/i.test(a.tipoF || ''), indexador: ix, agora });
      fs.writeFileSync(path.join(SAIDA, a.ticker + '.json'), JSON.stringify(saida, null, 1));
      console.log(a.ticker, saida.itens.length, 'indicadores', saida.itens.filter(i => i.leitura === 'semDado').length, 'sem dado');
    }
  })().catch(e => { console.error(e); process.exit(1); });
}
