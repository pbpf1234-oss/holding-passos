'use strict';
// IMPOSTO DE RENDA (IRPF) - modulo PURO (26/12/2026). UMD: self.ImpostoRenda no navegador, module.exports no node.
// Monta o que o dono precisa digitar na declaracao a partir de carteira_dados.json + livro de proventos (ProvCarteira.montar).
// REGRAS: Bens e Direitos pelo CUSTO de aquisicao (nunca valor de mercado); dividendo e rendimento de FII = isentos; JCP = tributacao
// exclusiva (valor LIQUIDO); venda real = tipo 'venda' em movimentos (incorporacao NAO e venda); nada estimado: sem fonte = null + aviso.
(function (raiz, fab) {
  const m = fab();
  if (typeof module === 'object' && module.exports) module.exports = m; else raiz.ImpostoRenda = m;
})(typeof self !== 'undefined' ? self : this, function () {
  // CODIGOS (26/12/2026): levantados por Leao (tributario) e Fisco (conferente) de forma INDEPENDENTE; so entra aqui o que os dois
  // confirmaram na MESMA fonte oficial da Receita (o resto fica null + aviso, nunca chute):
  //  - Programa IRPF 2026 v1.5 (ano-calendario 2025): tabela de Bens e Direitos do proprio programa (tipoBens.xml, vigencia 05/03/2026) e
  //    Ajuda do programa (AjudaIRPF.pdf): https://downloadirpf.receita.fazenda.gov.br/irpf/2026/irpf/arquivos/IRPF2026-1.5.zip
  //    Acoes 03/01 · FII 07/03 · Tesouro Direto 04/02 · Bitcoin 08/01 · conta corrente 06/01; Isentos: dividendos linha 09 (Ajuda p. 87),
  //    rendimentos de FII linha 99 "Outros" lancados pelo bem 07/03 (Ajuda p. 113); Exclusiva: JCP linha 10 (Ajuda p. 118); DARF 6015 (FII: Ajuda p. 325).
  //  - Perguntas e Respostas IRPF 2026 v1.00 (23/04/2026): BTC 08/01 (pergunta 473, p. 219), conta 06/01 (pergunta 469), DARF 6015 (pergunta 730).
  //  - Lei 14.754/2023 (exterior): rendimentos e ganhos no proprio bem (quadro "Aplicacao Financeira"), 15% no ajuste anual; sem DARF mensal.
  // A CONFERIR (os dois nao fecharam): ETF da B3 (candidato 07/06, depende de o fundo ser "entidade de investimento" - confira no informe do
  // administrador) e ETF no exterior (07/99 pelo Fisco; um texto oficial cita 04/99). 27/12/2026: o app mostra esses dois como "sugerido" (Leao/Fisco +
  // print do Investidor10 enviado pelo dono, fonte nao oficial), com grupo/codigo ainda null ate a confirmacao dupla na fonte oficial. Edicao 2027 (ano-base 2026) ainda nao saiu: conferir de novo.
  const FONTE = {
    url: 'https://downloadirpf.receita.fazenda.gov.br/irpf/2026/irpf/arquivos/IRPF2026-1.5.zip',
    consultadoEm: '2026-12-26', documento: 'Programa IRPF 2026 v1.5 (tabela de Bens e Direitos e Ajuda do programa) + Perguntas e Respostas IRPF 2026 v1.00'
  };
  const CODIGOS = { // por classe do app; null = nao confirmado pelos dois na fonte oficial
    acoes: { grupo: '03', codigo: '01' }, fiis: { grupo: '07', codigo: '03' },
    etfs: { grupo: null, codigo: null, candidato: '07/06 (indicado pelo Leao e pelo print do Investidor10 que o dono mandou; vale se o fundo for "entidade de investimento": confirme no informe de rendimentos do administrador antes de declarar)' },
    etfsExterior: { grupo: null, codigo: null, candidato: '07/99 (indicado pelo Fisco e pelo print do Investidor10 que o dono mandou; um texto oficial cita 04/99: confirme antes de declarar)' },
    tesouro: { grupo: '04', codigo: '02' }, cripto: { grupo: '08', codigo: '01' },
    // 27/12/2026: Leao (tributario_2026-12-27_codigos.md) e Fisco (etapa 2, 26/12) confirmaram de forma independente na mesma fonte
    // (tipoBens.xml e AjudaIRPF p. 184/192 do programa IRPF 2026 v1.5): Fiagro 07/02 e FI-Infra 07/10. A ficha do rendimento do FI-Infra segue a conferir.
    fiInfra: { grupo: '07', codigo: '10' }, fiagro: { grupo: '07', codigo: '02' }
  };
  // Nomes oficiais (programa IRPF 2026 v1.5, lib/resources/tipoBens.xml, COL5 = grupo e COL2 = codigo; conferido em 26/12/2026).
  // So para os codigos confirmados acima: codigo "a conferir" nao ganha nome, para nao parecer confirmado.
  const NOME_GRUPO = { '01': 'Bens Imóveis', '02': 'Bens Móveis', '03': 'Participações Societárias', '04': 'Aplicações e Investimentos', '05': 'Créditos', '06': 'Depósito à Vista e Numerário', '07': 'Fundos', '08': 'Criptoativos', '99': 'Outros Bens e Direitos' };
  const NOME_CODIGO = { '03/01': 'Ações (inclusive as listadas em bolsa)', '04/02': 'Títulos públicos e privados sujeitos à tributação (Tesouro Direto, CDB, RDB e Outros)', '07/03': 'Fundos de Investimento Imobiliário (FII) - Lei 8.668/1993', '08/01': 'Criptoativo Bitcoin - BTC' };
  const txtFii = a => String(a.setor || '') + ' ' + String(a.tipo || '');
  const ehFiagro = a => !!a && a.classe === 'fiis' && /fiagro/i.test(txtFii(a));
  const ehInfra = a => !!a && a.classe === 'fiis' && !ehFiagro(a) && /infra/i.test(txtFii(a));
  const CODIGOS_RENDA = { dividendo: { codigo: '09' }, fii: { codigo: '99' }, jcp: { codigo: '10' } };
  const LIMITE_ISENCAO_MES = 20000;

  const r2 = x => x == null ? null : Math.round((x + Math.sign(x) * 1e-9) * 100) / 100;
  const ehDia = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
  const brl = x => x == null ? 'n/d' : 'R$ ' + r2(x).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const num = x => typeof x === 'number' && isFinite(x);
  const qtdTxt = q => String(Math.round(q * 1e8) / 1e8).replace('.', ',');
  const NOME_CLASSE = { acoes: 'acoes', fiis: 'cotas do FII', etfs: 'cotas do ETF', tesouro: 'titulo do Tesouro Direto', cripto: 'criptoativo' };

  // COMPRA: custo = bruto + taxas. O "total" do extrato de compra ja inclui as taxas (conferido nos movimentos reais: SPHQ 84,8988 x 0,67138758 + 1 = 58).
  function compraMov(mv) {
    if (num(mv.total) && mv.total > 0) return mv.total;
    if (num(mv.preco) && mv.preco > 0) return Math.abs(mv.qtd) * mv.preco + (num(mv.taxas) ? mv.taxas : 0);
    return null;
  }
  // VENDA: bruto = preco x qtd (ou total, quando nao ha preco); liquido = bruto - taxas (ou total, que na venda e o valor liquido creditado).
  function vendaMov(mv) {
    const taxas = num(mv.taxas) ? mv.taxas : 0;
    if (num(mv.preco) && mv.preco > 0) { const bruto = Math.abs(mv.qtd) * mv.preco; return { bruto, liquido: num(mv.total) && mv.total > 0 ? mv.total : bruto - taxas }; }
    if (num(mv.total) && mv.total > 0) return { bruto: mv.total + taxas, liquido: mv.total };
    return null;
  }
  const cambioMov = mv => [mv.cambio, mv.dolar, mv.fx].find(v => num(v) && v > 0) || null;

  function montar({ dados, livroProventos, anoBase, cnpjs, opcoes } = {}) {
    dados = dados || {}; opcoes = opcoes || {}; cnpjs = cnpjs || {};
    anoBase = +anoBase || (+String(dados.dataBase || '').slice(0, 4)) || null;
    const avisos = [], passos = [], av = t => { if (!avisos.includes(t)) avisos.push(t); };
    if (!anoBase) throw new Error('anoBase obrigatorio');
    const fim = anoBase + '-12-31', fimAnt = (anoBase - 1) + '-12-31', dataBase = ehDia(dados.dataBase) ? dados.dataBase : null;
    const cod = { ...CODIGOS, ...(opcoes.codigos || {}) }, codR = { ...CODIGOS_RENDA, ...(opcoes.codigosRenda || {}) };
    const ativos = dados.ativos || [], movs = (dados.movimentos || []).filter(x => x && x.papel && ehDia(x.data) && num(+x.qtd)).map(x => ({ ...x, qtd: +x.qtd }));
    const qtdEm = (p, d) => Math.round(movs.filter(x => x.papel === p && x.data <= d).reduce((s, x) => s + x.qtd, 0) * 1e8) / 1e8;
    const historicoFecha = a => movs.some(x => x.papel === a.ticker) && Math.abs(movs.filter(x => x.papel === a.ticker).reduce((s, x) => s + x.qtd, 0) - (+a.qtd || 0)) < 1e-6;
    // custo (R$) da posicao em uma data a partir dos movimentos; null se algum movimento nao tem valor/cambio
    function custoPorMov(a, ate) {
      let q = 0, c = 0;
      for (const x of movs.filter(y => y.papel === a.ticker && y.data <= ate)) {
        if (x.tipo === 'compra') {
          const v = compraMov(x); if (v == null) return null;
          if (a.moeda === 'USD') { const cb = cambioMov(x); if (cb == null) return null; c += v * cb; } else c += v;
          q += x.qtd;
        } else if (x.tipo === 'incorporacao') return null; // custo transferido: nao se calcula sem a fonte
        else if (x.qtd < 0) return null;
      }
      return Math.abs(q) < 1e-9 ? 0 : c;
    }

    if (dataBase && dataBase < fim) av(`A carteira esta na data-base ${dataBase}, antes de 31/12/${anoBase}: compras ate o fim do ano mudam o custo de 31/12. Gere de novo depois do ultimo pregao.`);
    if (dataBase && dataBase > fim) av(`A data-base (${dataBase}) e posterior a 31/12/${anoBase}: o custo de 31/12 so e calculado para ativos com compras valorizadas nos movimentos.`);

    // ───────── 1) Bens e Direitos pelo CUSTO ─────────
    const bens = [], ign = [];
    for (const a of ativos) {
      const q = +a.qtd || 0;
      if (a.classe === 'caixa') { if (q > 0) ign.push(a.ticker); continue; }
      if (!NOME_CLASSE[a.classe]) continue;
      let q31 = q, custo31 = null, custoAnt = null;
      if (!dataBase || dataBase <= fim) {
        q31 = q; custo31 = num(a.pm) && a.pm > 0 ? r2(q * a.pm) : null; // posicao da base = posicao de 31/12 (ver aviso da data-base)
      } else {
        q31 = movs.some(x => x.papel === a.ticker) ? qtdEm(a.ticker, fim) : null;
        if (q31 === q && num(a.pm) && a.pm > 0) custo31 = r2(q * a.pm); else if (q31 === 0) custo31 = 0; else if (q31 != null) { const c = custoPorMov(a, fim); custo31 = c == null ? null : r2(c); }
      }
      if (a.moeda === 'USD') { // ativo no exterior: custo em US$ convertido pelo dolar de compra, so se os movimentos trouxerem
        const c = custoPorMov(a, fim); custo31 = c == null ? null : r2(c);
        if (custo31 == null && q > 0) av(`${a.ticker}: sem dolar de compra nos movimentos (campo cambio) - custo em reais nao calculado. Custo em US$ pela carteira: US$ ${r2(q * a.pm)}.`);
      }
      if (historicoFecha(a)) { const qa = qtdEm(a.ticker, fimAnt); custoAnt = qa === 0 ? 0 : (() => { const c = custoPorMov(a, fimAnt); return c == null ? null : r2(c); })(); }
      else if (movs.some(x => x.papel === a.ticker)) av(`${a.ticker}: historico de movimentos nao fecha com a quantidade atual - custo de 31/12/${anoBase - 1} nao calculado.`);
      else av(`${a.ticker}: sem historico de movimentos - custo de 31/12/${anoBase - 1} nao calculado (se ja tinha o ativo, confira a declaracao anterior).`);
      if (!(q31 > 0) && !(q > 0)) continue;
      if (q31 === 0 && !(q > 0)) continue;
      if (custo31 == null && a.moeda !== 'USD') av(`${a.ticker}: sem preco medio na base - custo de 31/12/${anoBase} nao calculado.`);
      const chaveCod = a.classe === 'etfs' && a.moeda === 'USD' ? 'etfsExterior' : ehFiagro(a) ? 'fiagro' : ehInfra(a) ? 'fiInfra' : a.classe, cc = cod[chaveCod] || { grupo: null, codigo: null };
      const cnpj = cnpjs[a.ticker] || null;
      if (!cc.grupo || !cc.codigo) av(`Grupo/codigo de Bens e Direitos de ${chaveCod === 'etfsExterior' ? 'ETF no exterior' : chaveCod === 'fiInfra' ? 'FI-Infra' : chaveCod === 'fiagro' ? 'Fiagro' : a.classe === 'etfs' ? 'ETF da B3' : a.classe} nao confirmado na fonte oficial da Receita${cc.candidato ? ' (candidato ' + cc.candidato + ')' : ''} - confira no programa IRPF e informe em opcoes.codigos.`);
      if ((a.classe === 'acoes' || a.classe === 'fiis' || a.classe === 'etfs') && !cnpj && a.moeda !== 'USD') av(`${a.ticker}: CNPJ nao informado (mapa cnpjs).`);
      const nome = a.nome || a.ticker;
      const disc = `${qtdTxt(q31 != null ? q31 : q)} ${NOME_CLASSE[a.classe]} ${a.ticker} - ${nome}` + (cnpj ? `, CNPJ ${cnpj}` : '') +
        `. Custo de aquisicao em 31/12/${anoBase}: ${custo31 == null ? 'nao calculado' : brl(custo31)} (quantidade x preco medio, nunca valor de mercado).`;
      bens.push({ grupo: cc.grupo || null, codigo: cc.codigo || null, grupoNome: cc.grupo && cc.codigo ? NOME_GRUPO[cc.grupo] || null : null, codigoNome: cc.grupo && cc.codigo ? NOME_CODIGO[cc.grupo + '/' + cc.codigo] || null : null, candidato: cc.candidato || null, ticker: a.ticker, nome, classe: a.classe, moeda: a.moeda || 'BRL', cnpj, qtd: q31 != null ? q31 : q,
        custo31dezAnterior: custoAnt, custo31dez: custo31, discriminacao: disc });
    }
    if (ign.length) av(`Saldos em conta (${ign.join(', ')}) ficam fora de Bens e Direitos neste modulo: use o saldo de 31/12 do extrato (Grupo 06, Codigo 01 - fonte oficial acima).`);

    // ───────── 2) rendimentos recebidos no ano ─────────
    const linhas = (livroProventos && livroProventos.linhas) || [];
    const noAno = l => l.status === 'recebido' && l.qtdConfirmada !== false && (l.pagamento || '').slice(0, 4) === String(anoBase);
    const acum = (arr, l, tipoCod, desc, valor) => {
      let x = arr.find(y => y.ticker === l.papel && y.descricao === desc);
      if (!x) { x = { codigo: tipoCod.codigo || null, descricao: desc, ticker: l.papel, cnpjFontePagadora: cnpjs[l.papel] || null, valor: 0 }; arr.push(x); }
      x.valor = r2(x.valor + valor);
    };
    const isentos = [], exclusiva = [];
    let jcpEstimado = false;
    for (const l of linhas.filter(noAno)) {
      if (l.amortizacao || l.tipo === 'AMORTIZACAO') { av(`${l.papel}: amortizacao de cotas nao e renda: reduz o custo (nao entra em isentos). Confira o valor no informe do administrador.`); continue; }
      const v = l.liquido != null ? l.liquido : null;
      if (v == null) { av(`${l.papel}: provento de ${l.pagamento} sem valor liquido - fora dos totais.`); continue; }
      if (l.tipo === 'JCP') { if (l.liquidoEstimado) jcpEstimado = true; acum(exclusiva, l, codR.jcp, 'Juros sobre capital proprio (valor liquido)', v); }
      else if (l.tipo === 'RENDIMENTO' && l.classe === 'fiis' && (x => ehInfra(x) || ehFiagro(x))(ativos.find(a => a.ticker === l.papel))) av(`${l.papel}: rendimento de FI-Infra/Fiagro - a ficha do rendimento ainda nao foi confirmada pelos dois especialistas (o codigo do bem ja foi: FI-Infra 07/10, Fiagro 07/02): fora dos totais, confira no informe do administrador.`);
      else if (l.tipo === 'RENDIMENTO' && l.classe === 'fiis') acum(isentos, l, codR.fii, 'Rendimentos de FII', v);
      else if (l.tipo === 'DIVIDENDO' && (ativos.find(a => a.ticker === l.papel) || {}).moeda === 'USD') av(`${l.papel}: dividendo de ativo no exterior NAO e isento: declare no proprio bem (Bens e Direitos, quadro "Aplicacao Financeira", campo Rendimento) - 15% no ajuste anual (Lei 14.754/2023).`);
      else if (l.tipo === 'DIVIDENDO' && (l.classe === 'acoes' || (ativos.find(a => a.ticker === l.papel) || {}).classe === 'acoes')) acum(isentos, l, codR.dividendo, 'Lucros e dividendos recebidos', v);
      else av(`${l.papel}: provento do tipo ${l.tipo} em ${l.pagamento} nao classificado (fora dos totais).`);
    }
    if (jcpEstimado) av('Ha JCP com liquido estimado pela aliquota da regra, nao confirmado no extrato da B3: confira o informe de rendimentos do banco/corretora.');
    if (linhas.length && !linhas.some(noAno)) av(`Nenhum provento com status recebido em ${anoBase} no livro.`);
    if (!livroProventos) av('livroProventos nao informado: rendimentos isentos e exclusiva vazios.');
    if (isentos.some(x => !x.codigo) || exclusiva.some(x => !x.codigo)) av('Codigos das fichas Rendimentos Isentos (dividendos/FII) e Tributacao Exclusiva (JCP) nao confirmados na fonte oficial - ficam null; confira no programa IRPF.');
    if (isentos.some(x => x.descricao === 'Rendimentos de FII')) av('Rendimento de FII so e isento se o fundo e o cotista cumprirem as condicoes da lei (ex.: cotas negociadas em bolsa, cotista com menos de 10% das cotas): o modulo nao verifica.');
    if (exclusiva.length && exclusiva.some(x => !x.cnpjFontePagadora)) av('CNPJ da fonte pagadora do JCP nao informado (mapa cnpjs).');

    // ───────── 3) operacoes: so vendas reais ─────────
    const vendas = movs.filter(x => x.tipo === 'venda' && x.data.slice(0, 4) === String(anoBase));
    if (movs.some(x => x.tipo === 'incorporacao')) av('Existem incorporacoes (ex.: LVBI11 -> HGLG11): nao sao venda e ficam fora das operacoes; o custo da cota incorporada passa para a nova cota (confira o fato relevante do fundo).');
    const classeDe = {}; for (const a of ativos) classeDe[a.ticker] = a;
    // status explicito do mes: 'zero' = IR comprovado igual a zero; 'devido' = IR calculado > 0; 'pendente' = ha venda e o IR e desconhecido (null)
    const statusMes = ir => ir == null ? 'pendente' : ir > 0 ? 'devido' : 'zero';
    const mesesDe = (filtro, isento20k, aliq) => {
      const por = {};
      for (const v of vendas.filter(filtro)) {
        const mes = v.data.slice(0, 7), x = por[mes] = por[mes] || { mes, vendas: 0, liquido: 0, custo: 0, custoOk: true };
        const vv = vendaMov(v); if (vv == null) { x.vendas = null; } else if (x.vendas != null) { x.vendas = r2(x.vendas + vv.bruto); x.liquido += vv.liquido; }
        const a = classeDe[v.papel]; let custo = null;
        const prev = movs.filter(y => y.papel === v.papel && y.data < v.data && y.tipo === 'compra');
        if (prev.length && prev.every(y => compraMov(y) != null) && !movs.some(y => y.papel === v.papel && y.data < v.data && y.tipo !== 'compra')) {
          const q = prev.reduce((s, y) => s + y.qtd, 0); custo = prev.reduce((s, y) => s + compraMov(y), 0) / q * Math.abs(v.qtd);
        } else if (a) av(`${v.papel}: sem custo medio confiavel na venda de ${v.data} - lucro do mes nao calculado.`);
        if (custo == null) x.custoOk = false; else x.custo += custo;
      }
      return Object.values(por).sort((p, q) => p.mes.localeCompare(q.mes)).map(x => {
        const lucro = x.vendas != null && x.custoOk ? r2(x.liquido - x.custo) : null; // lucro = venda LIQUIDA de taxas - custo (compra + taxas)
        const iso = isento20k ? (x.vendas != null ? x.vendas <= LIMITE_ISENCAO_MES : null) : false;
        const ir = lucro == null || iso == null ? null : (lucro > 0 && !iso ? r2(lucro * aliq) : 0);
        return { mes: x.mes, vendas: x.vendas, lucro, isento20k: iso, ir, status: statusMes(ir) };
      });
    };
    const ehBR = v => classeDe[v.papel] && classeDe[v.papel].moeda !== 'USD';
    const operacoesComuns = { meses: mesesDe(v => ehBR(v) && classeDe[v.papel].classe === 'acoes', true, 0.15) };
    const fii = { meses: mesesDe(v => ehBR(v) && classeDe[v.papel].classe === 'fiis', false, 0.20) };
    const exteriorMovs = vendas.filter(v => classeDe[v.papel] && classeDe[v.papel].moeda === 'USD');
    const exterior = exteriorMovs.map(v => ({ data: v.data, papel: v.papel, qtd: Math.abs(v.qtd), valorUSD: (() => { const vv = vendaMov(v); return vv ? r2(vv.bruto) : null; })(), ganho: null }));
    if (exterior.length) av('Venda de ativo no exterior: apuracao anual (Lei 14.754/2023) com dolar de compra e de venda, sem DARF mensal (o imposto vai na declaracao); este modulo nao calcula o ganho (null).');
    const etfBR = vendas.filter(v => ehBR(v) && classeDe[v.papel].classe === 'etfs');
    if (etfBR.length) av('Venda de ETF na B3 (15% sem isencao de R$ 20 mil): nao calculada neste modulo - apure no programa/DARF.');
    // ───────── DARF (codigo 6015: P&R IRPF 2026, pergunta 730) ─────────
    const porMesDarf = {};
    const poe = (mes, ir, cod6015 = true) => { const x = porMesDarf[mes] = porMesDarf[mes] || { mes, irs: [], cod: false }; x.irs.push(ir); if (cod6015) x.cod = true; };
    for (const x of [...operacoesComuns.meses, ...fii.meses]) poe(x.mes, x.ir);
    for (const v of etfBR) poe(v.data.slice(0, 7), null); // ETF na B3: nao calculado aqui = pendente
    // venda que nenhuma regra acima cobre (ticker fora de ativos, classe desconhecida, Tesouro, cripto...) nunca vira "zero": pendente
    const cobertas = new Set([...vendas.filter(v => ehBR(v) && ['acoes', 'fiis', 'etfs'].includes(classeDe[v.papel].classe)), ...exteriorMovs]);
    const naoClassificadas = vendas.filter(v => !cobertas.has(v));
    for (const v of naoClassificadas) poe(v.data.slice(0, 7), null, false);
    if (naoClassificadas.length) av(`Venda sem regra de apuracao neste modulo (${[...new Set(naoClassificadas.map(v => v.papel))].join(', ')}: ticker fora da carteira, classe desconhecida, Tesouro ou cripto): mes marcado como pendente.`);
    const darfMeses = Object.values(porMesDarf).sort((a, b) => a.mes.localeCompare(b.mes)).map(x => {
      const ir = x.irs.some(i => i == null) ? null : r2(x.irs.reduce((t, i) => t + i, 0));
      return { mes: x.mes, status: statusMes(ir), ir, codigo: x.cod ? '6015' : null };
    });
    const primeiroMov = movs.length ? movs.map(x => x.data).sort()[0] : null;
    const semBase = !movs.length || (primeiroMov > anoBase + '-01-31');
    const darf = { status: darfMeses.some(x => x.status === 'pendente') ? 'pendente' : darfMeses.some(x => x.status === 'devido') ? 'devido' : semBase ? 'indisponivel' : 'zero',
      meses: darfMeses, codigo: darfMeses.some(x => x.codigo) ? '6015' : null, cobertura: { primeiroMovimento: primeiroMov },
      motivo: !movs.length ? 'sem movimentos: nao ha base para dizer se houve venda' : semBase ? `movimentos comecam em ${primeiroMov}: vendas de meses anteriores nao aparecem, nao da para afirmar que nao ha DARF` : null };
    if (darf.status === 'indisponivel') av(`DARF indisponivel: ${darf.motivo}.`);
    if (darf.status === 'pendente') av('DARF pendente: ha venda com custo ou valor desconhecido; nao conclua "sem DARF" antes de apurar.');
    if (!vendas.length && darf.status === 'zero') passos.push(`Operacoes: nenhuma venda real em ${anoBase} nos movimentos (incorporacao nao e venda) - sem DARF comprovado.`);
    else if (!vendas.length) passos.push(`Operacoes: nenhuma venda encontrada nos movimentos disponiveis de ${anoBase}, mas ${darf.motivo || 'a base e incompleta'} - DARF nao comprovado.`);
    else av('IR das vendas sem compensar prejuizo de meses anteriores nem IRRF "dedo-duro": confira antes de pagar o DARF.');
    if (movs.length && movs.every(x => x.data > (anoBase - 1) + '-12-31')) av(`Os movimentos comecam em ${movs.map(x => x.data).sort()[0]}: sem eles nao ha como provar o custo anterior - tenha as notas/extratos antigos.`);

    // ───────── passos ─────────
    passos.unshift(`1) Bens e Direitos: informe CADA ativo abaixo pelo custo de aquisicao em 31/12/${anoBase} (e o de 31/12/${anoBase - 1} para ativos que ja tinha). Total de itens: ${bens.length}.`);
    passos.push(`2) Rendimentos Isentos: dividendos e rendimentos de FII recebidos em ${anoBase} (${isentos.length} linha(s), ${brl(isentos.reduce((s, x) => s + x.valor, 0))}).`);
    passos.push(`3) Tributacao Exclusiva: JCP recebido em ${anoBase} pelo valor LIQUIDO (${exclusiva.length} linha(s), ${brl(exclusiva.reduce((s, x) => s + x.valor, 0))}), com o CNPJ de cada pagadora.`);
    passos.push(`4) Codigos: fonte oficial ${FONTE.documento} (${FONTE.url}, consultada em ${FONTE.consultadoEm}); onde o codigo e null, confira no programa da Receita antes de preencher.`);

    return { anoBase, exercicio: anoBase + 1, fonte: FONTE, dataBase,
      secoes: { bens, isentos, exclusiva, operacoesComuns, fii, exterior }, darf, passos, avisos };
  }
  return { montar, FONTE, CODIGOS, CODIGOS_RENDA, LIMITE_ISENCAO_MES };
});
