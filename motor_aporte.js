/* motor_aporte.js (v2, 02/01/2027; Prumo; ordem do dono). O motor anterior esta em motor_aporte_v1.js (volta atras: copiar v1 por cima).
 * REGRAS DO v2 (fallback GLOBAL: ligam so se ALGUM ativo traz val.v2 valido; se nenhum traz, o plano e IDENTICO ao do v1. Com v2 ligado, ativo com val.v2 invalido/NaN = g no PISO 0,10, conf minima 0,5, qualidade pura: nunca pesa mais que valido no piso; nao volta ao v1 so para ele):
 *  - peso = qualidade PURA^3 (sem P/L, P/VP nem preco-valor, para nao contar preco duas vezes) x fator de risco do consenso x oportunidade x g(preco) x confianca do dado (acoes) | x fator de spread (FIIs)
 *  - g(preco) das acoes: 1 ate o teto, 0,25 no preco justo, piso 0,10, monotonica e <= 1 (nunca premio); dado em revisao ou sem preco justo = g neutro = MEDIANA do g das acoes com dado (nunca 1,0)
 *  - acao EM REVISAO (val.v2.revisao): teto 0 e peso x0,5
 *  - FII: val.v2.fator (0,30 a 1,00; Papel e neutros ja vem do card 04) x trava suave de P/VP do Tijolo; abaixo do teto = P/VP <= 1 e spread >= 1 p.p.
 * CONTRATO val.v2 (gravado por valuation_v2_aplicar.js, card 03/04):
 *   acoes: { teto, justo, conf (0-100 = minimo entre as confiancas do 03 e do 02), revisao (bool) }   FIIs: { fator (0,30-1), spreadLiquidoPp ou spreadPP (p.p. sobre a NTN-B liquida; Papel nao traz), neutro (bool) }   qualquer: { fora (bool) }
 * Modo estrito (so abaixo do teto) + ultima gota (25/12/2026): o que nao couber em acao abaixo do teto vai para as outras classes/Tesouro/BTC dentro das travas.
 */
'use strict';
/* motor_aporte.js - Motor de Aporte POS-APORTE em CASCATA (fonte unica de verdade; usado pelo app.js e pela simulacao do dia 25).
 *
 * Entrada : { ativos, classes, fx, settings, aporte }   (ativos = formato de carteira_dados.json / S.ativos do app)
 * FILOSOFIA (ordem do dono, 03/12/2026): COMITE HUMANIZADO - sem guilhotinas de planilha.
 *  - BLOQUEIO TOTAL (Nivel 0, aporte R$ 0,00) so para "o bicho pegou": status Quarentena / Perda de Fundamento (quebra, fraude, prejuizo cronico,
 *    governanca terminal), sem preco, ou Papel de FII com P/VP > 1,00 (nao pagar agio em papel).
 *  - Todo o resto e ELEGIVEL e recebe peso proporcional a (qualidade x risco): o consenso do Comite grava em val.consenso.tetoExposicaoPct o teto de
 *    exposicao calibrado do ativo (ex.: 2% ou 4% em vez de 10%); o peso na distribuicao e reduzido na mesma proporcao (teto/10).
 *  - Base = Patrimonio POS-APORTE Tn = Atual + Aporte (caixa liberado). Metas de classe (35/25/22/15/3), teto 10%/ativo, 15%/setor, Papel <= 40% dos FIIs.
 *  - Internacional (dono, 21/12/2026): so os ETFs da B3 com val.pesoFixo (nota AUVP) recebem aporte, em divisao FIXA e cotas inteiras;
 *    val.semAporte (ETFs no exterior) conta no peso da classe, mas nao compra. O excedente do teto de 10% nao vai para os outros ETFs.
 *  - OPORTUNIDADE (dono, 29/12/2026): alem da meta da classe, o aporte olha preco. 1) PISO: classe que ficaria abaixo do minimo da banda recebe primeiro o que falta.
 *    2) OPORTUNIDADE: ativo elegivel com desconto (acao: preco <= 95% do preco-teto do Comite; FII: P/VP <= 0,95) ou BOCA DE JACARE (lucro 12m dos controladores
 *    +10% ou mais sobre os 12m anteriores, com EBIT tambem subindo, e cotacao 12m -10% ou menos, cotacao ajustada tambem negativa; dado em inp.oportunidade, de oportunidade_dados.js)
 *    ganha peso (1 + 3 x forca) e pode levar a classe acima da meta ate o MAXIMO da banda. Teto por ativo/setor, Papel <= 40%, Nivel 0, pesos fixos e modo estrito nao mudam.
 *    Sem dado = sem oportunidade (nunca estimado). Cada compra traz 'motivo'. inp.semOportunidade=true desliga so a parte de oportunidade (o piso continua).
 *    Fase 3 (29/12/2026, 06 + Esquadro): boca de jacare so com lucro que NAO e ganho unico (banco/seguradora sem EBIT = so com lucro recorrente oficial gravado; os demais com EBIT
 *    acompanhando o lucro), por acao quando ha diluicao, e ultimo trimestre nao negativo; FII exige cobertura RECORRENTE oficial do rendimento >= 90% (oportunidade_ajustes.json -> fiis; nao o campo cobertura do carteira_dados) (forca x (cobertura-80)/20),
 *    P/VP <= 0,90, forca limitada a 0,50 se P/VP < 0,75 (pode ser risco, nao desconto) ; consenso.risco = alto = sem oportunidade (aguarda o Comite). Forca = maior (desconto, jacare) + 25% da menor.
 *    GRADUAL: ativo com oportunidade sobe no maximo 2/3 do espaco ate o teto por aporte (o resto fica para a rodada seguinte), nunca abaixo do que compraria sem oportunidade.
 *    Rotulo honesto: 'oportunidade' so onde a oportunidade AUMENTOU a compra (compara com o mesmo plano sem oportunidade); senao 'completar a meta'.
 *    ORDEM INVERTIDA (dono, 29/12/2026, "Sim, pode inverter"): 1) piso da banda, 2) oportunidade ate o maximo da banda, 3) meta com o que sobrar
 *    (antes a meta vinha antes da oportunidade e consumia quase todo aporte pequeno). O dinheiro da oportunidade conta para a meta da classe.
 *    PASSO INTEIRO (dono, 29/12/2026): a verba de oportunidade da classe = soma do passo dos ativos em oportunidade (2/3 do espaco ate o teto), ate o maximo da banda;
 *    a forca ordena e pesa (1 + 3 x forca) dentro da classe, mas nao encolhe mais o valor.
 *  - Rotulos: Nivel 1 (Abaixo do Teto) = preco <= preco-teto (acoes) / P/VP <= 1 ou teto Gordon (FIIs); Nivel 2 (Qualidade Plausivel) = acima do teto,
 *    mas com qualidade; modo estrito = so Nivel 1 e sobra em caixa.
 */
(function (root) {
  const R2 = v => Math.round(v * 100) / 100;
  const NF_MIN2 = 7.5;
  const ORDEM = ['acoes', 'fiis', 'etfs', 'tesouro', 'cripto'];
  const LOTE = { acoes: true, fiis: true };
  const FRAC = { etfs: 6, tesouro: 4, cripto: 8 };
  const PCT_GRUPO = { Tijolo: 70, Papel: 30 };

  // BOCA DE JACARE: funcao PURA e unica fonte da regra (motor de aporte e aviso do celular usam esta mesma). Prumo, 29/12/2026.
  // o = oportunidade.json -> ativos[ticker]; p = preco atual. Devolve { aberta, forca, texto, lv, cv, ... } ou { descarte } (dado existe mas nao passa) ou { semDado }.
  // A porta de qualidade (Quarentena, risco alto, teto 0%) fica com quem chama; aqui so a regra de dados.
  function avaliarJacare(o, p) {
    const F1 = v => String(R2(v).toFixed(1)).replace('.', ',');
    if (!(o && o.lucro && o.cotacao && o.lucro.variacao != null && o.cotacao.c12 > 0 && p > 0)) return { aberta: false, semDado: true };
    const L = o.lucro, lv = L.variacaoPorAcao != null ? +L.variacaoPorAcao : +L.variacao, cv = p / +o.cotacao.c12 - 1, ca = o.cotacao.variacaoAjustada, eb = o.ebit && o.ebit.variacao != null ? +o.ebit.variacao : null;
    const ult = L.ultimoTrimestre && L.ultimoTrimestre.variacao != null ? +L.ultimoTrimestre.variacao : null;
    const pen = L.penalidade && L.penalidade.fator > 0 && L.penalidade.fator < 1 ? +L.penalidade.fator : 1;
    const base = { lucro12m: lv, cotacao12m: cv, ebit: eb, ultimoTrimestre: ult, janela: L.recorrenteOficial ? (L.janela || null) : null, recorrenteOficial: !!L.recorrenteOficial, fonte: L.fonte || null };
    if (!(lv >= 0.10 && cv <= -0.10 && (ca == null || +ca < 0))) return Object.assign({ aberta: false }, base);
    let d = null;
    // lucro precisa ser RECORRENTE: com EBIT, o EBIT acompanha o lucro (>= metade da alta, nunca negativo); sem EBIT (banco/seguradora), so com lucro recorrente oficial gravado
    if (L.vetoParcial && L.vetoParcial.variacao < 0.10) d = 'lucro da CVM +' + F1(lv * 100) + '%, mas o recorrente oficial de ' + (L.vetoParcial.janela || 'janela parcial') + ' mostra so ' + F1(L.vetoParcial.variacao * 100) + '%: a alta nao se confirma (janela de 12 meses completa ainda nao existe)';
    else if (eb == null && !L.recorrenteOficial) d = 'boca de jacare sem EBIT e sem lucro recorrente oficial de 12 meses gravado (oportunidade_ajustes.json)' + (o.ajusteIgnorado ? ' [' + o.ajusteIgnorado + ']' : '') + ': sem dado, sem oportunidade';
    else if (eb != null && !(eb > 0 && eb >= 0.5 * lv)) d = 'lucro +' + F1(lv * 100) + '% mas o EBIT sobe so ' + F1(eb * 100) + '%: ganho nao recorrente provavel';
    else if (ult != null && ult < 0) d = 'lucro de 12 meses sobe, mas o ultimo trimestre caiu ' + F1(ult * 100) + '%: a empresa acabou de piorar';
    if (d) return Object.assign({ aberta: false, descarte: d }, base);
    const F2 = v => String(R2(v).toFixed(2)).replace('.', ',');
    const forca = Math.min(1, (lv - cv) / 0.60) * pen;
    const texto = 'boca de jacare: lucro ' + (L.recorrenteOficial ? 'recorrente ' : '') + (L.variacaoPorAcao != null ? 'por acao ' : '') + '+' + F1(lv * 100) + '%' + (L.janela && L.recorrenteOficial ? ' (' + L.janela + ')' : '') + ', cotacao ' + F1(cv * 100) + '%' + (pen < 1 ? '; forca x ' + F2(pen) + ' (' + L.penalidade.motivo + ')' : '');
    return Object.assign({ aberta: true, forca, texto }, base);
  }

  function planoAporte(inp) {
    const fx = inp.fx || 1, st = inp.settings || {}, A = +inp.aporte || 0;
        const qOf = a => { const n = a.nota != null ? +a.nota : 5, nb = V(a).buffett && V(a).buffett.nota != null ? +V(a).buffett.nota : n; return a.classe === 'acoes' ? (nb + n) / 2 : n; };   // sem nota = neutro 5 (nunca bloqueia)
    const capAPct = st.capAtivo > 0 ? st.capAtivo : 10, capSPct = st.capSetor > 0 ? st.capSetor : 15, minNota = st.minNota != null ? st.minNota : 7;
    const px = a => (a.precoVivo > 0 ? a.precoVivo : a.preco) || 0;
    const pB = a => px(a) * (a.moeda === 'USD' ? fx : 1);
    const vAt = a => (a.qtd || 0) * pB(a);
    const V = a => (a.val && typeof a.val === 'object') ? a.val : {};
    const nfOf = a => { const v = V(a).notaFinal; return v != null ? +v : null; };
    const tipo = a => a.tipoF || (a.setor === 'Papel' ? 'Papel' : 'Tijolo');
    const v2Of = a => (a.val && typeof a.val === 'object' && a.val.v2 && typeof a.val.v2 === 'object') ? a.val.v2 : null;
    const v2RevOf = m => !!(m && (m.emRevisao != null ? m.emRevisao : m.revisao));
    const v2Valido = a => { const m = v2Of(a); return !!m && (a.classe === 'acoes' ? (v2RevOf(m) || (+m.teto > 0 && +m.justo > 0)) : a.classe === 'fiis' ? (m.neutro === true || +m.fator > 0) : false); };   // val.v2 NaN/nulo = dado invalido: o ativo cai no comportamento anterior
    const v2Auto = !inp.v2 && inp.ativos.some(a => v2Valido(a));   // v2 automatico: so liga se algum ativo traz val.v2 valido (sem val.v2 = motor anterior)
    const foraV2 = a => { const m = v2Of(a); return !!(m && m.fora) || (a.ticker === 'LVBI11' && !(a.qtd > 0)); };   // LVBI11 (fundido no HGLG11) fica fora
    const ativos = (v2Auto ? inp.ativos.filter(a => !foraV2(a)).map(a => { const m = v2Of(a); return (a.classe === 'acoes' && v2Valido(a)) ? Object.assign({}, a, { teto: v2RevOf(m) ? 0 : +m.teto, justo: +m.justo > 0 ? +m.justo : a.justo }) : a; }) : inp.ativos).filter(a => !(a.radar && !(px(a) > 0)) || true);
    const T = ativos.reduce((s, a) => s + vAt(a), 0);
    const caixa = ativos.filter(a => a.classe === 'caixa').reduce((s, a) => s + vAt(a), 0);
    const Tn = T + A, investivel = A + caixa;
    const capA = capAPct / 100 * Tn, capS = capSPct / 100 * Tn;

    const clsVal = {}; for (const a of ativos) clsVal[a.classe] = (clsVal[a.classe] || 0) + vAt(a);
    const setAtual = {}; for (const a of ativos) if (a.setor && a.setor !== '—' && vAt(a) > 0) setAtual[a.setor] = (setAtual[a.setor] || 0) + vAt(a);
    const ctx = { bv: {}, secAdd: {}, capA, capS };
    // o teto de 10% vale para todo ativo/titulo, exceto quem o dono liberou (val.semTetoAtivo: MUND11, ETF global, decisao 21/12/2026)
    const semTetoAtivo = a => !!V(a).semTetoAtivo;
    const setorDe = a => (a.setor && a.setor !== '—' && (a.classe === 'acoes' || a.classe === 'fiis')) ? a.setor : null;
    // consenso do Comite: teto de exposicao calibrado (% do patrimonio pos-aporte) e fator de risco proporcional (teto / teto padrao)
    const tetoPct = a => { if (semTetoAtivo(a)) return 100; const c = V(a).pesoFixo > 0 ? null : V(a).consenso; return (c && c.tetoExposicaoPct != null && +c.tetoExposicaoPct >= 0) ? Math.min(+c.tetoExposicaoPct, capAPct) : capAPct; };
    const capAx = a => tetoPct(a) / 100 * Tn;
    const fixo = a => V(a).pesoFixo > 0;
    const emCotas = a => LOTE[a.classe] || (a.classe === 'etfs' && a.moeda !== 'USD');   // B3 so vende cota inteira
    // ===== V2 (Prumo 02/01/2027) =====
    const V2 = inp.v2 || (v2Auto ? { piso: 0.10, revMult: 0.5, auto: true } : null);
    const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
    const LAM = Math.log(4), GPISO = V2 && V2.piso != null ? V2.piso : 0.10;
    const metaA = a => { if (V2 && V2.auto) { const m = v2Of(a); return (m && v2Valido(a)) ? { conf: m.confianca != null ? m.confianca : m.conf, revisao: v2RevOf(m), ok: true } : { ok: false }; } return ((V2 && V2.acoes) || {})[a.ticker] || {}; };
    function gAcaoBruto(a) {   // null = sem preco justo utilizavel (revisao, DCF invalido, sem teto): neutro pela mediana
      const p = px(a), T = +a.teto, J = +a.justo;
      if (metaA(a).revisao || (V2.auto && !metaA(a).ok) || !(p > 0) || !(T > 0) || !(J > T) || V(a).dcfValido === false) return null;
      if (p <= T) return 1;
      if (V2.curva === 'irr') { const m = metaA(a); if (m.irr0 == null || m.neutroIrr) return null;   // PETR4 (janela) e SAPR4 (revisao) ficam neutros
        const gN = +m.gN || 0, rOf = P => gN + Math.max(0, m.irr0 - gN) * m.p0 / P, rT = rOf(T), h = +m.h;   // retorno implicito ao preco P (Gordon: r = g + (r0-g)*P0/P)
        if (!(rT > h)) return null;
        return Math.max(GPISO, Math.min(1, (rOf(p) - h) / (rT - h))); }   // 1 no teto, cai com o retorno implicito, piso 0,10 quando o retorno encosta na NTN-B liquida
      const x = Math.log(p / T) / Math.max(0.10, Math.log(J / T));   // 0 no teto, 1 no preco justo
      if (x <= 1) return Math.exp(-LAM * x);
      if (V2.curva === 'pj') { const Je = T * Math.exp(Math.max(0.10, Math.log(J / T))); return Math.max(GPISO, 0.25 * Math.pow(Je / p, Math.log(0.25 / GPISO) / Math.log(2))); }   // acima do justo: decai com P/J (0,25 no justo, piso em 2x o justo)
      return Math.max(GPISO, 0.25 * Math.exp(-LAM * (x - 1)));
    }
    let medG = null;
    const medianaG = () => { if (medG == null) { const v = ativos.filter(a => a.classe === 'acoes').map(gAcaoBruto).filter(x => x != null).sort((p, q) => p - q); medG = v.length ? (v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2) : 1; } return medG; };
    const pvpTij = a => { const pv = V(a).pvp != null ? +V(a).pvp : null; return (pv == null || pv <= 1) ? 1 : Math.max(GPISO, Math.exp(-LAM * (pv - 1) / 0.15)); };
    const fiiMemo = {};
    function fFii(a) {   // { f, spread, motivo }
      if (fiiMemo[a.id]) return fiiMemo[a.id];
      const F = (V2 && V2.fiis) || {}, t = a.ticker, p = px(a); let r;
      if (V2 && V2.auto) { const m = v2Valido(a) ? v2Of(a) : null; r = (!m || m.neutro || !(+m.fator > 0)) ? { f: 1, spread: null, motivo: 'neutro (sem dado oficial suficiente)' } : { f: clamp(+m.fator, 0.30, 1), spread: (m.spreadPP != null ? +m.spreadPP : m.spreadLiquidoPp != null ? +m.spreadLiquidoPp : null) != null ? (m.spreadPP != null ? +m.spreadPP : +m.spreadLiquidoPp) / 100 : null, motivo: 'fator de spread do card 04' }; }
      else if ((F.neutros || []).indexOf(t) >= 0) r = { f: 1, spread: null, motivo: 'neutro (sem dado oficial suficiente)' };
      else if (F.papel && F.papel[t] != null) r = { f: +F.papel[t], spread: null, motivo: 'Papel: fator do card 04 (excesso sobre a NTN-B nominal liquida)' };
      else {
        const rec = V(a).premissas && V(a).premissas.recMensal != null ? +V(a).premissas.recMensal : null;
        if (!(rec > 0) || !(p > 0)) r = { f: 1, spread: null, motivo: 'sem recorrente: neutro' };
        else {
          const y = rec * 12 / p, g = (F.gPorFii && F.gPorFii[t] != null) ? +F.gPorFii[t] : (F.gFixo != null ? +F.gFixo : 0.015), ret = (y * (1 + g) + g + 1) / (1 + (F.ipca != null ? F.ipca : 0.04)) - 1, sp = ret - (F.ntnbLiqReal != null ? F.ntnbLiqReal : 0.0555);
          r = { f: clamp(0.30 + 0.70 * (sp * 100 + 1) / 3, 0.30, 1), spread: sp, retorno: ret, motivo: 'spread liquido de ' + (sp * 100).toFixed(1).replace('.', ',') + ' p.p. sobre a NTN-B liquida' };
        }
      }
      r.f = Math.min(1, r.f) * pvpTij(a); return (fiiMemo[a.id] = r);
    }
    const gAcao = a => { if (V2 && V2.semG) return 1; if (V2 && V2.auto && !metaA(a).ok) return GPISO;   // val.v2 invalido com v2 ligado: g = piso (decisao do CEO 02/01/2027)
      const b = gAcaoBruto(a); return b == null ? Math.min(1, medianaG()) : Math.min(1, b); };
    const cfAcao = a => { if (V2 && V2.auto && !metaA(a).ok) return 0.5;   // invalido: confianca minima (nunca pesa mais que valido no piso)
      const c = metaA(a).conf; return c != null ? 0.5 + 0.5 * clamp(+c, 0, 100) / 100 : 0.75; };
    const nbPura = a => { const p = V(a).buffett && V(a).buffett.pilares; if (!p) return null; const k = ['competencia', 'moat', 'roe_roic', 'ownerEarnings', 'gestao'].map(x => +p[x]).filter(isFinite); return k.length === 5 ? k.reduce((q, x) => q + x, 0) / 5 : null; };
    const qPuraOf = a => {   // qualidade SEM preco (Cerrado sem 16/17 nas acoes e sem P/VP nos FIIs; Buffett sem precoValor)
      const cr = V(a).criterios; if (!Array.isArray(cr) || !cr.length) return qOf(a);
      if (a.classe === 'acoes') { const k = cr.filter(c => !/^P\/L|^Preco <=|^Pre.o <=/i.test(c.c)), n = k.length ? k.filter(c => c.ok).length / k.length * 10 : qOf(a), b = nbPura(a); return b != null ? (b + n) / 2 : n; }
      const k = cr.filter(c => !/^P\/VP/i.test(c.c)); return k.length ? k.filter(c => c.ok).length / k.length * 13 : qOf(a);
    };
    const qualW = a => Math.pow(V2 ? qPuraOf(a) : qOf(a), 3);
    const pMult = a => !V2 ? 1 : a.classe === 'acoes' ? gAcao(a) * cfAcao(a) * (V2.revMult != null && metaA(a).revisao ? V2.revMult : 1) : a.classe === 'fiis' ? fFii(a).f : 1;
    const fRisco = a => Math.min(1, Math.max(0.05, tetoPct(a) / capAPct));
    // GRADUAL: ativo em oportunidade (acao/FII) compra no maximo a metade do espaco ate o teto por aporte; o resto fica para a proxima rodada
    // o passo nunca fica abaixo do que o ativo ja compraria sem oportunidade (a oportunidade so acrescenta, nao tira)
    const PASSO = 2 / 3;
    const capPasso = a => { const c = capAx(a); if (!opOn || !(a.classe === 'acoes' || a.classe === 'fiis') || !(fOp(a) > 0)) return c; return Math.min(c, vAt(a) + Math.max(PASSO * Math.max(0, c - vAt(a)), (baseVal && baseVal[a.id]) || 0)); };
    const headA = (a, T0) => capPasso(a) - vAt(a) - (ctx.bv[a.id] || 0) - ((T0 && T0[a.id]) || 0);
    // grupo Papel/FI-Infra: no maximo 40% da classe FIIs pos-aporte (banda Tijolo x Papel 70/30, ate 60/40)
    const metaFii = ((inp.classes || []).find(c => c.id === 'fiis') || { meta: 22 }).meta;
    const capPapel = 0.40 * metaFii / 100 * Tn; setAtual['G:Papel'] = ativos.filter(a => a.classe === 'fiis' && tipo(a) === 'Papel').reduce((s, a) => s + vAt(a), 0);
    const keysDe = a => { const k = []; const s = setorDe(a); if (s) k.push(s); if (a.classe === 'fiis' && tipo(a) === 'Papel') k.push('G:Papel'); return k; };
    const headS = (s, T0, acc) => (s === 'G:Papel' ? capPapel : capS) - (setAtual[s] || 0) - (ctx.secAdd[s] || 0) - (acc[s] || 0);

    // ---------- OPORTUNIDADE (dado oficial ja gravado; sem dado, sem oportunidade) ----------
    const K_OP = 3, F1 = v => String(R2(v).toFixed(1)).replace('.', ','), F2 = v => String(R2(v).toFixed(2)).replace('.', ',');
    const OPD = ((inp.oportunidade && inp.oportunidade.ativos) || {}), opOn = !inp.semOportunidade, opMemo = {}, OPF = ((inp.oportunidade && inp.oportunidade.fiis) || {});
    // plano de referencia SEM oportunidade (mesma base, mesmo aporte): serve de piso para o passo e para o rotulo honesto da compra
    let baseVal = null;
    if (opOn && !inp._base) { try { const b0 = planoAporte(Object.assign({}, inp, { semOportunidade: true, _base: true })); baseVal = {}; for (const c of b0.compras) baseVal[c.a.id] = c.valor; } catch (e) { baseVal = null; } }
    const opDescarte = {};   // ticker -> por que a oportunidade NAO conta (auditoria)
    function oportunidade(a) {
      if (!opOn) return null;
      if (opMemo[a.id] !== undefined) return opMemo[a.id];
      let r = null; const c = a.classe, v = V(a), p = px(a);
      // risco alto no consenso do Comite = sem oportunidade ate o Comite decidir (06, 29/12/2026: HSLG11 com evento binario em 31/01/2027); continua completando a meta
      if ((c === 'acoes' || c === 'fiis') && String((v.consenso && v.consenso.risco) || '').toLowerCase() === 'alto') { opDescarte[a.ticker] = 'risco alto no consenso do Comite: sem oportunidade ate o Comite decidir (so completa a meta)'; opMemo[a.id] = null; return null; }
      if ((c === 'acoes' || c === 'fiis') && p > 0 && tetoPct(a) > 0) {   // teto de exposicao 0% (consenso) = sem espaco: nao mostra oportunidade
        let fd = 0, md = null, fj = 0, mj = null; const lim = [];
        if (c === 'acoes' && a.teto > 0 && p <= 0.95 * a.teto) { const d = 1 - p / a.teto; fd = Math.min(1, d / 0.30); md = 'desconto de ' + F1(d * 100) + '% sobre o preco-teto do Comite'; }
        if (c === 'fiis' && v.pvp != null && +v.pvp > 0 && +v.pvp <= 0.90) {
          // FII: o P/VP baixo so vale com cobertura oficial do rendimento pelo resultado recorrente; P/VP muito baixo ou risco alto do Comite = sinal limitado (pode ser risco, nao desconto)
          // cobertura RECORRENTE oficial (oportunidade_ajustes.json -> fiis): o campo v.cobertura do carteira_dados mede o resultado TOTAL e nao conta
          const fo = OPF[a.ticker], cob = fo && fo.coberturaRecorrente != null && isFinite(+fo.coberturaRecorrente) ? +fo.coberturaRecorrente : null, risco = String((v.consenso && v.consenso.risco) || '').toLowerCase();
          if (cob == null) opDescarte[a.ticker] = 'FII sem cobertura RECORRENTE oficial gravada' + (fo && fo.motivo ? ' (' + fo.motivo + ')' : '') + ': sem dado, sem oportunidade';
          else if (cob < 90) opDescarte[a.ticker] = 'P/VP ' + F2(+v.pvp) + ' mas o resultado recorrente cobre so ' + Math.round(cob) + '% do rendimento (minimo 90%): desconto pode ser armadilha';
          else {
            const d = 1 - +v.pvp; let f0 = Math.min(1, d / 0.30), fc = Math.min(1, (cob - 80) / 20); fd = f0 * fc;
            if (fc < 1) lim.push('cobertura de ' + Math.round(cob) + '% do rendimento (forca x ' + F2(fc) + ')');
            if (+v.pvp < 0.75 && fd > 0.5) { fd = 0.5; lim.push('P/VP abaixo de 0,75 pode ser risco e nao desconto (forca limitada a 0,50)'); }
            if (risco === 'alto' && fd > 0.3) { fd = 0.3; lim.push('risco alto no consenso do Comite (forca limitada a 0,30)'); }
            md = 'P/VP ' + F2(+v.pvp) + ' (desconto de ' + F1(d * 100) + '% sobre o valor patrimonial)' + (lim.length ? '; ' + lim.join('; ') : '');
          }
        }
        const o = c === 'acoes' ? OPD[a.ticker] : null;
        { const jc = avaliarJacare(o, p); if (jc.descarte) opDescarte[a.ticker] = jc.descarte; else if (jc.aberta) { fj = jc.forca; mj = jc.texto; } }
        // forca = a maior das duas + 25% da menor (limitada a 1)
        const f = Math.min(1, Math.max(fd, fj) + 0.25 * Math.min(fd, fj));
        if (f > 0) r = { f: R2(f), desconto: fd > 0 ? { forca: R2(fd), texto: md } : null, jacare: fj > 0 ? { forca: R2(fj), texto: mj } : null, texto: [md, mj].filter(Boolean).join(' + '), formula: fd > 0 && fj > 0 ? 'forca = maior(' + F2(Math.max(fd, fj)) + ') + 25% da menor(' + F2(Math.min(fd, fj)) + ') = ' + F2(f) : null, fonte: o && fj > 0 ? o.lucro.fonte : null };
      }
      return (opMemo[a.id] = r);
    }
    const fOp = a => { const o = oportunidade(a); return o ? o.f : 0; };
    const opMult = a => 1 + K_OP * fOp(a);

    // ---------- classificacao: Nivel 0 x elegivel ----------
    function classificar(a) {
      const r = [], v = V(a), c = a.classe;
      if (c === 'caixa') return { ok: false, reasons: ['caixa: liberado para investir'] };
      if (v.semAporte) return { ok: false, n1ok: false, reasons: [v.semAporte], semAporte: true };
      // NIVEL 0 = so "o bicho pegou" (status gravado pelo Comite) + impossibilidade pratica (sem preco) + trava de agio do Papel
      if (a.status && !/^Sa/i.test(a.status)) r.push(/^Quar/i.test(a.status) ? 'em quarentena (risco real de quebra/fraude/prejuizo cronico/governanca terminal)' : 'perda de fundamento');
      if (!(px(a) > 0)) r.push('sem preco atual');
      if ((a.badge && /^TRAVADO/i.test(a.badge)) || v.trava) r.push('TRAVA P/VP > 1,00 (Papel nao paga agio)');
      else if (c === 'fiis' && tipo(a) === 'Papel' && v.pvp != null && +v.pvp > 1.0) r.push('TRAVA P/VP > 1,00 (Papel nao paga agio)');
      return { ok: r.length === 0, n1ok: r.length === 0, reasons: r };
    }
    // Nivel 1 (Abaixo do Teto) x Nivel 2 (Qualidade Plausivel)
    const abaixoTeto = a => (V2 && a.classe === 'fiis') ? ((V(a).pvp != null && +V(a).pvp <= 1.0) && (fFii(a).spread == null || fFii(a).spread >= 0.01)) : a.classe === 'acoes' ? (a.teto > 0 && px(a) <= a.teto + 1e-9) : a.classe === 'fiis' ? ((V(a).pvp != null && +V(a).pvp <= 1.0) || (a.teto > 0 && px(a) <= a.teto + 1e-9)) : true;
    const nivelDe = a => abaixoTeto(a) ? 1 : 2;

    // ---------- water-fill continuo (pesos, teto por ativo e por setor) ----------
    function waterfill(items, budget) {
      const Tm = {}, acc = {}; let rem = budget, act = items.filter(i => i.w > 0 && headA(i.a, Tm) > 0.005 && keysDe(i.a).every(k => headS(k, Tm, acc) > 0.005));
      for (let g = 0; g < 300 && rem > 0.005 && act.length; g++) {
        const sw = act.reduce((s, i) => s + i.w, 0), al = act.map(i => ({ i, x: rem * i.w / sw })), sat = new Set();
        for (const o of al) { const h = headA(o.i.a, Tm); if (o.x >= h - 1e-9) { o.x = Math.max(0, h); sat.add(o.i); } }
        const bySec = {}; for (const o of al) for (const s of keysDe(o.i.a)) (bySec[s] = bySec[s] || []).push(o);
        for (const s in bySec) { const hs = headS(s, Tm, acc), sum = bySec[s].reduce((q, o) => q + o.x, 0); if (sum > hs + 1e-9) { const f = Math.max(0, hs) / sum; bySec[s].forEach(o => { o.x *= f; sat.add(o.i); }); } }
        let spent = 0; for (const o of al) { Tm[o.i.a.id] = (Tm[o.i.a.id] || 0) + o.x; spent += o.x; for (const s of keysDe(o.i.a)) acc[s] = (acc[s] || 0) + o.x; }
        rem -= spent; act = act.filter(i => !sat.has(i));
        if (spent <= 0.005) break;
      }
      return Tm;
    }

    const compras = {};  // id -> {a, un, valor, n1, n2}
    function reg(a, un, valor, nivel) {
      const c = compras[a.id] || (compras[a.id] = { a, un: 0, valor: 0, n1: 0, n2: 0, classe: null });
      c.un += un; c.valor += valor; if (nivel === 1) c.n1 += valor; else c.n2 += valor;
      ctx.bv[a.id] = (ctx.bv[a.id] || 0) + valor; for (const s of keysDe(a)) ctx.secAdd[s] = (ctx.secAdd[s] || 0) + valor;
    }
    // divisao fixa: cada ETF recebe a sua fatia do TOTAL ja colocado na classe neste plano; cota inteira, no maximo meia cota acima da fatia
    function alocarFixo(items, budget, nivel) {
      if (budget <= 0.005 || !items.length) return budget;
      const sw = items.reduce((s, i) => s + i.w, 0), ja = i => ctx.bv[i.a.id] || 0;
      const total = budget + items.reduce((s, i) => s + ja(i), 0), alvo = i => i.w / sw * total - ja(i);
      const buy = {}; let rem = budget;
      for (const min of [1, 0.5]) for (let g = 0; g < 2000; g++) {   // 1o as cotas inteiras da fatia; depois arredonda
        let best = null;
        for (const i of items) {
          const p = pB(i.a); if (!(p > 0) || p > rem + 1e-9) continue;
          const b = (buy[i.a.id] || 0) * p, def = alvo(i) - b;
          if (def < min * p - 1e-9 || vAt(i.a) + ja(i) + b + p > capAx(i.a) + 1e-9) continue;
          if (!best || def > best.def) best = { i, def, p };
        }
        if (!best) break; buy[best.i.a.id] = (buy[best.i.a.id] || 0) + 1; rem -= best.p;
      }
      for (const i of items) { const un = buy[i.a.id] || 0; if (un > 0) reg(i.a, un, un * pB(i.a), nivel); }
      return rem;
    }
    // aloca 'budget' entre 'items' (w>0); devolve a sobra nao colocada
    function alocar(items, budget, nivel, cid) {
      if (budget <= 0.005 || !items.length) return budget;
      const Tm = waterfill(items, budget); let spent = 0;
      if (LOTE[cid]) {
        const buy = {}, left = { v: Object.values(Tm).reduce((s, x) => s + x, 0) };
        for (const i of items) { const t = Tm[i.a.id] || 0, p = pB(i.a); if (!(p > 0) || t <= 0) continue; const un = Math.floor(t / p + 1e-9); if (un > 0) { buy[i.a.id] = un; left.v -= un * p; } }
        const ok = (i, extra) => { const a = i.a, p = pB(a); const b = (buy[a.id] || 0) * p; if (vAt(a) + (ctx.bv[a.id] || 0) + b + p > capPasso(a) + 1e-9) return false; for (const s of keysDe(a)) { let sb = 0; for (const k of items) if (keysDe(k.a).includes(s)) sb += (buy[k.a.id] || 0) * pB(k.a); if ((setAtual[s] || 0) + (ctx.secAdd[s] || 0) + sb + p > (s === 'G:Papel' ? capPapel : capS) + 1e-9) return false; } return true; };
        for (let g = 0; g < 500; g++) {
          let best = null;
          for (const i of items) { const p = pB(i.a); if (!(p > 0) || p > left.v + 1e-9 || i.w <= 0 || !ok(i)) continue; const def = (Tm[i.a.id] || 0) - (buy[i.a.id] || 0) * p; if (!best || def > best.def) best = { i, def, p }; }
          if (!best) break; buy[best.i.a.id] = (buy[best.i.a.id] || 0) + 1; left.v -= best.p;
        }
        for (const i of items) { const un = buy[i.a.id] || 0; if (un > 0) { const v = un * pB(i.a); reg(i.a, un, v, nivel); spent += v; } }
      } else {
        const dec = FRAC[cid] || 4;
        for (const i of items) { const t = Tm[i.a.id] || 0, p = pB(i.a); if (t < 0.01 || !(p > 0)) continue; const un = Math.floor(t / p * Math.pow(10, dec) + 1e-9) / Math.pow(10, dec), v = R2(un * p); if (!(v > 0)) continue; reg(i.a, un, v, nivel); spent += v; }   // arredonda a quantidade PARA BAIXO: nunca gasta mais que a verba
      }
      return budget - spent;
    }

    function pesosNivel(elig, nivel) {
      // pesos = qualidade^3 (Buffett+Cerrado; NAO a Nota Final) x fator de risco do consenso x oportunidade (x fator de preco no v2). FIIs normalizados por grupo Tijolo 70 / Papel 30. O 'nivel' (1/2) e so rotulo: nao muda o peso
      const out = [];
      if (elig.length && elig[0].classe === 'fiis') {
        const bw = a => qualW(a) * fRisco(a) * opMult(a) * pMult(a);
        const sg = {}; for (const a of elig) sg[tipo(a)] = (sg[tipo(a)] || 0) + bw(a);
        for (const a of elig) out.push({ a, w: (bw(a) / sg[tipo(a)]) * (PCT_GRUPO[tipo(a)] || 30) });
      } else if (elig.length && elig[0].classe === 'acoes') for (const a of elig) out.push({ a, w: qualW(a) * fRisco(a) * opMult(a) * pMult(a) });
      else if (elig.length && elig[0].classe === 'etfs' && elig.some(fixo)) for (const a of elig) out.push({ a, w: +V(a).pesoFixo || 0 });
      else if (elig.length && elig[0].classe === 'etfs') for (const a of elig) out.push({ a, w: (V(a).pesoAnticiclico != null && +V(a).pesoAnticiclico > 0 ? +V(a).pesoAnticiclico : (+a.score > 0 ? +a.score : 1)) * fRisco(a) });
      else for (const a of elig) out.push({ a, w: (V(a).pesoRF != null ? +V(a).pesoRF : 1) * fRisco(a) });
      return out;
    }

    function rodarClasse(cid, verba, extra) {
      extra = Math.min(extra || 0, verba); let rem = verba - extra;
      const todos = ativos.filter(a => a.classe === cid), cl = todos.map(a => ({ a, ...classificar(a) }));
      const elig = cl.filter(x => x.ok).map(x => x.a);
      // COMITE HUMANIZADO: o peso vem da qualidade x risco (consenso); o preco so decide o rotulo Nivel 1/2 no modo normal.
      // Modo estrito: alem da qualidade, so abaixo do preco-teto (acoes) / P/VP <= 1,00 ou teto Gordon (FIIs) e sem Nivel 2.
      if (cid === 'etfs' && elig.some(fixo)) return alocarFixo(pesosNivel(elig.filter(fixo), 1), rem, 1);
      const abaixo = abaixoTeto;
      const base = (cid === 'acoes' || cid === 'fiis') ? elig.filter(a => !inp.estrito || abaixo(a)) : elig;
      rem = alocar(pesosNivel(base, 1), rem, 1, cid);
      if (!inp.estrito && rem > 0.005) rem = alocar(pesosNivel(elig, 2), rem, 2, cid);
      // acima da meta (ate o maximo da banda): so ativo com oportunidade real
      if (extra > 0.005) {
        const opp = base.filter(a => fOp(a) > 0), n1 = opp.filter(abaixo), n2 = opp.filter(a => !abaixo(a));
        let e = alocar(pesosNivel(n1, 1), extra, 1, cid);
        if (!inp.estrito && e > 0.005) e = alocar(pesosNivel(n2, 2), e, 2, cid);
        rem += e;
      }
      return rem;
    }
    // ---------- verba por classe ----------
    const classes = inp.classes, byId = Object.fromEntries(classes.map(c => [c.id, c]));
    // ORDEM (dono, 29/12/2026, "Sim, pode inverter"): 1) PISO da banda; 2) OPORTUNIDADE ate o maximo da banda (so classe com ativo em oportunidade);
    // 3) META com o que sobrar. O dinheiro da oportunidade conta para a meta da classe (a meta so pede o que ainda falta depois dele).
    const need = {}, piso = {}, opCl = {}, extraOp = {}; let sumPiso = 0;
    for (const c of classes) {
      if (c.id === 'caixa') continue;
      need[c.id] = Math.max(0, c.meta / 100 * Tn - (clsVal[c.id] || 0));
      piso[c.id] = Math.min(need[c.id], Math.max(0, (c.min != null ? c.min : c.meta) / 100 * Tn - (clsVal[c.id] || 0))); sumPiso += piso[c.id];
      const room = Math.max(0, (c.max != null ? c.max : c.meta) / 100 * Tn - (clsVal[c.id] || 0) - piso[c.id]);   // espaco ate o maximo da banda, depois do piso
      const opps = ativos.filter(a => a.classe === c.id && fOp(a) > 0 && classificar(a).ok && (!inp.estrito || abaixoTeto(a)));
      // forca da classe = a maior entre a media (ponderada por qualidade x risco) das forcas dos elegiveis e METADE da maior forca individual:
      // FII quase sempre negocia abaixo do valor patrimonial, entao a media nao deixa a classe inteira virar "oportunidade" sozinha
      const elC = ativos.filter(a => a.classe === c.id && classificar(a).ok && (!inp.estrito || abaixoTeto(a))), wq = a => Math.pow(qOf(a), 3) * fRisco(a);
      const swq = elC.reduce((s, a) => s + wq(a), 0), media = swq > 0 ? elC.reduce((s, a) => s + wq(a) * fOp(a), 0) / swq : 0;
      const F = Math.max(media, 0.5 * opps.reduce((m, a) => Math.max(m, fOp(a)), 0)), capOpp = opps.reduce((s, a) => s + Math.max(0, capAx(a) - vAt(a)), 0);
      // PASSO INTEIRO (dono, 29/12/2026: "aproveitar melhor a oportunidade... mesmo que custe uma carteira milimetricamente nas metas"): a oportunidade leva ate o passo
      // de cada ativo (2/3 do espaco ate o teto), limitado ao maximo da banda; a forca so ordena e pesa dentro da classe (antes: forca x espaco, quase nada com forca 0,3)
      opCl[c.id] = F > 0 ? Math.min(room, opps.reduce((s, a) => s + Math.max(0, capPasso(a) - vAt(a)), 0)) : 0;
    }
    const sPiso = sumPiso > investivel ? investivel / sumPiso : 1, restoPiso = investivel - sumPiso * sPiso;
    const faltaMeta = Object.values(need).reduce((q, x) => q + x, 0) > investivel + 0.5;   // verba nao cobre as metas: ai o piso decide a ordem
    let sumOp = 0; for (const id in need) sumOp += opCl[id];
    const sOp = sumOp > restoPiso ? restoPiso / sumOp : 1, restoOp = restoPiso - sumOp * sOp;
    const metaRest = {}; let sumMeta = 0; for (const id in need) { metaRest[id] = Math.max(0, need[id] - piso[id] * sPiso - opCl[id] * sOp); sumMeta += metaRest[id]; }
    const sMeta = sumMeta > restoOp ? restoOp / sumMeta : 1;
    const verba = {}; for (const id in need) { verba[id] = piso[id] * sPiso + opCl[id] * sOp + metaRest[id] * sMeta; extraOp[id] = opCl[id] * sOp; }
    let sobra = investivel - Object.values(verba).reduce((s, x) => s + x, 0);
    const sobraCl = {};
    // banda Tijolo x Papel na composicao REAL pos-aporte: Papel <= 40% do bloco FIIs (= 2/3 do Tijolo); o excedente de Papel volta ao caixa
    function aparaPapel() {
      for (let g = 0; g < 400; g++) {
        const cf = Object.values(compras).filter(c => c.a.classe === 'fiis'), pap = cf.filter(c => tipo(c.a) === 'Papel');
        const papV = setAtual['G:Papel'] + pap.reduce((s, c) => s + c.valor, 0), totV = (clsVal.fiis || 0) + cf.reduce((s, c) => s + c.valor, 0), tijV = totV - papV;
        if (papV <= 2 / 3 * tijV + 1e-6) return;
        const c = pap.filter(x => x.un > 0).sort((p, q) => q.valor - p.valor)[0]; if (!c) return;
        const p = pB(c.a); c.un -= 1; c.valor -= p; if (c.n2 >= c.n1) c.n2 -= p; else c.n1 -= p; ctx.bv[c.a.id] -= p; for (const s of keysDe(c.a)) ctx.secAdd[s] -= p; sobraCl.fiis += p;
      }
    }
    for (const id of ORDEM) { if (verba[id] == null) continue; sobraCl[id] = rodarClasse(id, verba[id], extraOp[id]); if (id === 'fiis') aparaPapel(); }
    let left = sobra + Object.values(sobraCl).reduce((s, x) => s + x, 0);
    // ---------- cascata entre classes (so ate a META: cravar as metas, nunca estourar classe; o que nao couber fica em caixa) ----------
    for (let pass = 0; pass < 6 && left > 0.5 && !inp.estrito; pass++) {
      const cand = ORDEM.filter(id => byId[id]).map(id => ({ id, h: byId[id].meta / 100 * Tn - ((clsVal[id] || 0) + compras_classe(id)) })).filter(x => x.h > 0.5).sort((p, q) => q.h - p.h);
      let moved = false;
      for (const k of cand) { if (left <= 0.5) break; const b = Math.min(left, k.h), r = rodarClasse(k.id, b); if (b - r > 0.005) { left -= (b - r); moved = true; } }
      if (!moved) break;
    }
    function compras_classe(id) { return Object.values(compras).filter(c => c.a.classe === id).reduce((s, c) => s + c.valor, 0); }

    // ---------- ULTIMA GOTA (regra do dono, 25/12/2026): a sobra vira mais cotas DENTRO dos limites ----------
    // limites que nunca se furam: teto por ativo (calibrado; MUND11 livre), teto por setor, Papel <= 40% dos FIIs, banda MAXIMA da classe,
    // Nivel 0, semAporte (SPHQ/VOO) e, no modo estrito, so Nivel 1 em acoes/FIIs. Ordem: classe mais abaixo da meta, depois qualidade.
    const ultima = { cotas: 0, valor: 0, por: {} };
    {
      const maxCl = id => (byId[id] ? byId[id].max : 100) / 100 * Tn;
      const cabe = (a, v) => {
        if (vAt(a) + (ctx.bv[a.id] || 0) + v > capPasso(a) + 1e-9) return false;
        for (const s of keysDe(a)) if ((setAtual[s] || 0) + (ctx.secAdd[s] || 0) + v > (s === 'G:Papel' ? capPapel : capS) + 1e-9) return false;
        return (clsVal[a.classe] || 0) + compras_classe(a.classe) + v <= maxCl(a.classe) + 1e-9;
      };
      const temFixo = ativos.some(x => x.classe === 'etfs' && fixo(x));
      const eleg = ativos.filter(a => {
        if (!byId[a.classe] || a.classe === 'caixa' || !(pB(a) > 0) || !classificar(a).ok) return false;
        if (inp.estrito && (a.classe === 'acoes' || a.classe === 'fiis') && !abaixoTeto(a)) return false;
        return !(a.classe === 'etfs' && temFixo && !fixo(a));
      });
      const desvio = id => ((clsVal[id] || 0) + compras_classe(id)) / Tn * 100 - byId[id].meta;   // negativo = abaixo da meta
      const prio = a => fixo(a) ? -((ctx.bv[a.id] || 0) / (+V(a).pesoFixo || 1)) : V2 ? qualW(a) * fRisco(a) * opMult(a) * pMult(a) : qOf(a) * fRisco(a) * opMult(a);
      let resto = investivel - Object.values(compras).reduce((s, c) => s + c.valor, 0);
      for (let g = 0; g < 2000 && resto > 0.005; g++) {
        let best = null;
        for (const a of eleg) {
          if (!emCotas(a)) continue;
          const p = pB(a); if (p > resto + 1e-9 || !cabe(a, p)) continue;
          if (fixo(a)) { // divisao fixa do dono (GPUS11/GOLD11/MUND11): cota extra so se a fatia continuar a no maximo meia cota
            const fx = eleg.filter(fixo), sw = fx.reduce((q, k) => q + (+V(k).pesoFixo || 0), 0), tot = fx.reduce((q, k) => q + (ctx.bv[k.id] || 0), 0) + p;
            if ((ctx.bv[a.id] || 0) + p - (+V(a).pesoFixo || 0) / sw * tot > p / 2 + 1e-9) continue;
          }
          const k = [desvio(a.classe), -prio(a)];
          if (!best || k[0] < best.k[0] - 1e-9 || (Math.abs(k[0] - best.k[0]) <= 1e-9 && k[1] < best.k[1])) best = { a, p, k };
        }
        if (!best) break;
        reg(best.a, 1, best.p, nivelDe(best.a)); resto -= best.p; ultima.cotas++; ultima.valor += best.p; ultima.por[best.a.id] = (ultima.por[best.a.id] || 0) + best.p;
      }
      // troco: completa uma ordem fracionavel (Tesouro/Bitcoin) que JA esta no plano, sem furar limite
      if (resto > 0.01) {
        const fr = eleg.filter(a => !emCotas(a) && compras[a.id]).sort((p, q) => desvio(p.classe) - desvio(q.classe));
        for (const a of fr) {
          if (resto <= 0.01) break;
          let v = R2(resto); while (v > 0.01 && !cabe(a, v)) v = R2(v / 2);
          if (v <= 0.01) continue;
          const un = +(v / pB(a)).toFixed(FRAC[a.classe] || 4); reg(a, un, v, nivelDe(a)); resto -= v; ultima.valor += v; ultima.por[a.id] = (ultima.por[a.id] || 0) + v;
        }
      }
    }

    // ---------- saida ----------
    const lista = Object.values(compras).map(c => ({ ...c, classe: (byId[c.a.classe] || {}).nome || c.a.classe, frac: !emCotas(c.a), nivel: nivelDe(c.a) })).filter(c => c.valor > 0.004);
    // 'motivo' de cada compra: piso da banda / oportunidade / completar a meta (ou sobra da ultima gota acima da meta).
    // Rotulo honesto: 'oportunidade' so quando a oportunidade AUMENTOU a compra (contra o mesmo plano sem oportunidade).
    for (const c of lista) {
      const o = oportunidade(c.a), cid = c.a.classe, cm = byId[cid] || {}, posCl = ((clsVal[cid] || 0) + compras_classe(cid)) / Tn * 100;
      const sm = [], antes = baseVal ? (baseVal[c.a.id] || 0) : null, aumentou = !!o && (baseVal ? c.valor > antes + 0.005 : true);
      if (o) { c.oportunidade = o; c.antesOportunidade = antes == null ? null : R2(antes); c.deltaOportunidade = antes == null ? null : R2(c.valor - antes); c.oportunidadeAumentou = aumentou; }
      if (aumentou) sm.push('oportunidade: ' + o.texto + (c.a.classe === 'acoes' || c.a.classe === 'fiis' ? (vAt(c.a) + c.valor >= capPasso(c.a) - px(c.a) - 1e-9 && capPasso(c.a) < capAx(c.a) - 1e-9 ? '; passo do aporte: ate 2/3 do espaco ate o teto, o resto no proximo aporte' : '') : ''));
      const gastoCl = compras_classe(cid), noPiso = piso[cid] > 0.005 && gastoCl <= piso[cid] * sPiso + 0.01;
      if (piso[cid] * sPiso > 0.005 && faltaMeta) sm.push(aumentou ? 'a classe tambem estava abaixo do piso da banda (' + cm.min + '%) e recebe primeiro' : 'piso da banda (' + cm.min + '%): a classe estava abaixo do minimo e recebe primeiro' + (noPiso ? '' : ', depois completa a meta'));
      if (!sm.length) sm.push((ultima.por[c.a.id] || 0) * 2 > c.valor ? 'sobra do aporte (ultima gota, dentro dos limites)' : 'completar a meta');
      c.motivo = sm.join('; ');
    }
    const gasto = lista.reduce((s, c) => s + c.valor, 0);
    const sobraFinal = investivel - gasto;
    const apl = {}; for (const c of lista) apl[c.a.classe] = (apl[c.a.classe] || 0) + c.valor;
    const cl = classes.map(c => {
      const val = clsVal[c.id] || 0, ap = c.id === 'caixa' ? -caixa : (apl[c.id] || 0), pos = val + ap;
      const pct = T ? val / T * 100 : 0, st2 = pct < c.min ? 'abaixo' : pct > c.max ? 'acima' : 'dentro';
      return { c, val, pct, st: st2, apl: ap, posPct: Tn ? pos / Tn * 100 : 0, sobra: sobraCl[c.id] || 0, need: need[c.id] || 0 };
    });
    const rank = {}, notas = [];
    for (const id of ['acoes', 'fiis', 'etfs']) {
      rank[id] = ativos.filter(a => a.classe === id).map(a => {
        const r = classificar(a), c = compras[a.id];
        const dyn = []; if (r.ok && c && (vAt(a) + (ctx.bv[a.id] || 0)) >= capAx(a) - px(a) * (a.moeda === 'USD' ? fx : 1) - 1e-9) dyn.push('atingiu o teto calibrado de exposicao (' + R2(tetoPct(a)) + '% do patrimonio' + (tetoPct(a) < capAPct ? ', calibrado pelo Comite' : '') + ')');
        return { a, ok: r.ok, semAporte: !!r.semAporte, reasons: r.reasons.concat(dyn), score: (a.classe === 'acoes' || a.classe === 'fiis') ? qOf(a) : V(a).pesoFixo > 0 ? +V(a).pesoFixo : (V(a).pesoAnticiclico != null ? +V(a).pesoAnticiclico : (+a.score || 0)), nivel: !r.ok ? 0 : nivelDe(a), tetoPct: R2(tetoPct(a)), racional: (V(a).consenso && V(a).consenso.racional) || null, oportunidade: r.ok ? oportunidade(a) : null };
      }).sort((p, q) => (q.ok - p.ok) || (q.score - p.score));
    }
    // ---------- auditoria ----------
    const pos = {}; for (const a of ativos) pos[a.id] = vAt(a) + ((compras[a.id] || {}).valor || 0);
    let maxA = { id: null, pct: 0 }; const violA = [];
    for (const a of ativos) { if (semTetoAtivo(a) || a.classe === 'caixa') continue; const p = pos[a.id] / Tn * 100; if (p > maxA.pct) maxA = { id: a.ticker || a.id, pct: p }; if (pos[a.id] > capA + 0.01) violA.push(a.ticker + ' ' + p.toFixed(2) + '%'); }
    const sPos = {}; for (const a of ativos) { const s = setorDe(a); if (s) sPos[s] = (sPos[s] || 0) + pos[a.id]; }
    const violS = Object.keys(sPos).filter(s => sPos[s] > capS + 0.01).map(s => s + ' ' + (sPos[s] / Tn * 100).toFixed(2) + '%');
    const maxS = Object.keys(sPos).sort((p, q) => sPos[q] - sPos[p])[0];
    const nivel0Comprado = lista.filter(c => !classificar(c.a).ok).map(c => c.a.ticker);
    const fiisN = ativos.filter(a => a.classe === 'fiis' && a.ticker !== 'IFRI11'), etfsN = ativos.filter(a => a.classe === 'etfs');
    const auditoria = {
      patrimonioAtual: R2(T), aporte: R2(A), caixaLiberado: R2(caixa), patrimonioPosAporte: R2(Tn), verbaInvestivel: R2(investivel),
      tetoAtivo: R2(capA), tetoSetor: R2(capS), distribuido: R2(gasto), sobraNaoAlocada: R2(sobraFinal),
      maiorAtivo: maxA.id ? { ticker: maxA.id, pct: R2(maxA.pct) } : null, maiorSetor: maxS ? { setor: maxS, pct: R2(sPos[maxS] / Tn * 100) } : null,
      violacoesAtivo: violA, violacoesSetor: violS, nivel0Comprado,
      fiisComNotaETeto: fiisN.filter(a => a.nota != null && a.teto > 0).length + '/' + fiisN.length,
      etfsComNotaEPreco: etfsN.filter(a => !V(a).semAporte && (V(a).pesoFixo > 0 || a.score != null || V(a).pesoAnticiclico != null) && px(a) > 0).length + '/' + etfsN.filter(a => !V(a).semAporte).length,
      classesPosAporte: cl.map(x => ({ id: x.c.id, meta: x.c.meta, posPct: R2(x.posPct) }))
    };
    if (ultima.valor > 0.01) notas.push('Ultima gota: R$ ' + R2(ultima.valor).toFixed(2) + ' da sobra entraram no plano' + (ultima.cotas ? ' (' + ultima.cotas + ' cota(s) a mais)' : '') + ', dentro do teto por ativo/setor e da banda da classe.');
    if (sobraFinal > 1) notas.push('Sobra nao alocada: R$ ' + R2(sobraFinal).toFixed(2) + ' (nenhuma cota elegivel cabe nesse valor sem furar teto por ativo, teto por setor ou banda da classe).');
    auditoria.bandas = cl.filter(x => x.c.id !== 'caixa').map(x => ({ id: x.c.id, posPct: R2(x.posPct), min: x.c.min, meta: x.c.meta, max: x.c.max, acimaDaMeta: x.posPct > x.c.meta + 0.05, estourouMax: x.posPct > x.c.max + 0.05 }));
    auditoria.oportunidade = { ligada: opOn, ativos: ativos.filter(a => fOp(a) > 0 && classificar(a).ok).map(a => ({ ticker: a.ticker, forca: oportunidade(a).f, texto: oportunidade(a).texto })), piso: Object.fromEntries(Object.entries(piso).map(([k, x]) => [k, R2(x * sPiso)])), extraAcimaMeta: Object.fromEntries(Object.entries(extraOp).map(([k, x]) => [k, R2(x)])) };
    auditoria.ultimaGota = { cotas: ultima.cotas, valor: R2(ultima.valor) };
    auditoria.oportunidade.descartadas = Object.keys(opDescarte).map(t => ({ ticker: t, motivo: opDescarte[t] }));
    // nivel de cada ativo (0 = bloqueado, 1 = abaixo do teto, 2 = qualidade plausivel, 'sem aporte' = decisao do dono)
    auditoria.niveis = ativos.filter(a => a.classe !== 'caixa').map(a => { const r = classificar(a); return { ticker: a.ticker, classe: a.classe, nivel: r.semAporte ? 'sem aporte' : (r.ok ? nivelDe(a) : 0), compra: R2((compras[a.id] || {}).valor || 0) }; });
    // subtotal do Papel dentro dos FIIs (limite 40% do bloco, pos-aporte)
    { const fi = ativos.filter(a => a.classe === 'fiis'), vf = a => pos[a.id], tot = fi.reduce((q, a) => q + vf(a), 0), pap = fi.filter(a => tipo(a) === 'Papel').reduce((q, a) => q + vf(a), 0);
      auditoria.papel = { valorPosAporte: R2(pap), fiisPosAporte: R2(tot), pctDosFiis: tot > 0 ? R2(pap / tot * 100) : 0, limitePct: 40, ok: tot <= 0 || pap / tot * 100 <= 40 + 0.01 }; }
    // ETFs de divisao fixa: cota inteira da B3. A fatia real de cada ETF difere da fixa por menos de UMA cota do maior ETF do grupo (granularidade da cota);
    // a regra da meia cota vale so na ultima gota (cota extra so se a fatia ficar a no maximo meia cota acima do alvo)
    { const fx2 = ativos.filter(a => a.classe === 'etfs' && fixo(a) && classificar(a).ok), sw = fx2.reduce((q, a) => q + (+V(a).pesoFixo || 0), 0), tot = fx2.reduce((q, a) => q + ((compras[a.id] || {}).valor || 0), 0), maiorCota = fx2.reduce((m, a) => Math.max(m, pB(a)), 0);
      if (fx2.length && tot > 0) auditoria.etfsDivisao = { regra: 'cota inteira da B3: cada ETF fica a menos de uma cota do maior ETF do grupo (R$ ' + R2(maiorCota).toFixed(2) + ') da fatia fixa do dono (GPUS11 20% / GOLD11 12% / MUND11 68%); na ultima gota, cota extra so se a fatia ficar a no maximo meia cota acima do alvo', total: R2(tot), maiorCota: R2(maiorCota), itens: fx2.map(a => { const v2 = (compras[a.id] || {}).valor || 0, alvo = (+V(a).pesoFixo || 0) / sw * tot; return { ticker: a.ticker, comprado: R2(v2), pctReal: R2(v2 / tot * 100), pctAlvo: R2((+V(a).pesoFixo || 0) / sw * 100), diferenca: R2(v2 - alvo), cota: R2(pB(a)), dentroDeUmaCota: Math.abs(v2 - alvo) < maiorCota }; }) }; }
    // de onde sai o dinheiro da oportunidade (uma frase para o dono)
    { const comOp = new Set(lista.filter(c => c.oportunidadeAumentou).map(c => c.a.classe)), acima = auditoria.bandas.filter(b => b.posPct > b.meta + 0.05 && comOp.has(b.id)).map(b => b.id), abaixo = auditoria.bandas.filter(b => b.posPct < b.meta - 0.5 && b.posPct >= b.min - 0.05);
      const nm = id => (byId[id] || {}).nome || id;
      if (opOn && acima.length && abaixo.length) auditoria.origemOportunidade = 'O dinheiro da oportunidade sai da folga das classes que ficam abaixo da meta, mas dentro da banda (' + abaixo.map(b => nm(b.id) + ' ' + F1(b.posPct) + '% (meta ' + b.meta + '%)').join(', ') + '); ' + acima.map(nm).join(' e ') + (acima.length > 1 ? ' passam' : ' passa') + ' da meta, sem passar do maximo da banda.'; }
    if (auditoria.origemOportunidade) notas.push(auditoria.origemOportunidade);
    const sem = ['acoes', 'fiis', 'etfs'].filter(id => rank[id] && !rank[id].some(x => x.ok)); sem.forEach(id => notas.push((byId[id] || {}).nome + ': nenhum ativo elegivel.'));
    if (V2) auditoria.v2 = ativos.filter(a => a.classe === 'acoes' || a.classe === 'fiis').map(a => a.classe === 'acoes' ? { ticker: a.ticker, g: +gAcao(a).toFixed(4), neutro: gAcaoBruto(a) == null, conf: metaA(a).conf == null ? null : metaA(a).conf, cf: +cfAcao(a).toFixed(3), q: +qPuraOf(a).toFixed(2), mult: +pMult(a).toFixed(4) } : { ticker: a.ticker, f: +fFii(a).f.toFixed(4), spreadPP: fFii(a).spread == null ? null : +(fFii(a).spread * 100).toFixed(2), q: +qPuraOf(a).toFixed(2), mult: +pMult(a).toFixed(4) });
    auditoria.modo = inp.estrito ? 'estrito' : 'cascata';
    return { A, T, Tn, caixa, investivel, cl, compras: lista, rank, notas, sobra: sobraFinal, gasto, auditoria };
  }
  const api = { planoAporte, avaliarJacare };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MotorAporte = api;
})(typeof window !== 'undefined' ? window : globalThis);
