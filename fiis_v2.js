'use strict';
// fiis_v2.js - funcao dos FIIs para o valuation_v2_aplicar.js (02/01/2027, card 04; regra em pareceres/revisao_metodologia_2027-01/31_fiis_v2.md).
// PURO: sem IO no calculo, nao grava nada. `calcular` devolve um mapa ticker -> objeto v2; `aplicar` poe o objeto em `ativo.val.v2` na COPIA em memoria
// (quem grava carteira_dados.json e o valuation_v2_aplicar.js). Nao altera campos antigos (teto, justo, pvp, nota...).
//
// O que faz, por fundo:
//  Tijolo: retorno real implicito (isento) vs NTN-B real LIQUIDA de IR -> spread liquido -> fator 0,30-1,00 (SEM bonus acima de 1,00, sem zero),
//          preco de conforto (retorno real = NTN-B liquida + 2,0 pp), faixa pess/base/otim, confianca, Gordon so como valor de referencia.
//  Papel:  retorno esperado sobre o preco (rendimento ajustado ao ciclo x VP / preco) vs NTN-B nominal liquida + 1,5 pp de credito -> fator 0,30-1,00.
//          A TRAVA P/VP > 1,00 e do dono e fica INTACTA: `travado` = true nao recebe aporte, o fator nao a substitui.
// Regra unica do dado estimado (06, F4): fundo cujo recorrente NAO e numero de relatorio oficial (HGLG11, HGRU11, XPML11, RBVA11) e Papel sem composicao
// oficial (CDII11, JURO11, IFRI11) ficam NEUTROS: fator 1,00, rotulo "indicativo", confianca Baixa. O retorno e o spread continuam calculados (para mostrar).
// Limites de fator, piso e benchmark estao em PARAMETROS (nenhuma taxa escondida no codigo); mudar um valor muda o resultado (teste).

const fs = require('fs'), path = require('path');

// ---------------- FOLHA MACRO UNICA (mesma do card 03; fontes e datas) ----------------
const MACRO = {
  ntnbReal: 0.072,       // NTN-B longa real: media IPCA+ 2040 (7,26) e 2050 (7,21), Tesouro Transparente, base 28/12/2026
  ipcaLongo: 0.04,       // Focus 18/12/2026, mediana 2028 4,07 / 2029 4,00 / 2030 3,95
  ipcaHoje: 0.052,       // Focus 18/12/2026, IPCA 2026 = 5,20
  cdiHoje: 0.1365,       // Copom 283 (09/12/2026); CDI 13,65 (radar RF 28/12)
  selicMedia3a: 0.1142,  // Focus 18/12/2026: Selic fim 2027 12,75 / 2028 11,0 / 2029 10,5; media simples = 11,42
  ir: 0.15               // IR regressivo acima de 720 dias; rendimento de FII isento para PF (Leao + Fisco 26/12/2026; RECONFERIR na edicao 2027 do IRPF)
};

const PARAMETROS = {
  folgaConfortoPp: 0.02,         // preco de conforto: retorno real liquido = NTN-B real liquida + 2,0 pp (limite em que o fator e pleno)
  spreadFatorPleno: 0.02,        // spread liquido >= +2,0 pp -> fator 1,00
  spreadFatorMinimo: -0.01,      // spread liquido <= -1,0 pp -> fator 0,30
  fatorMinimo: 0.30, fatorMaximo: 1.00,   // NUNCA acima de 1,00 (o opMult do motor ja premia) e nunca zero
  friccaoG: 0.01,                // g = ipcaLongo x fatiaEfetiva - 1,0 pp
  gSemFatia: 0.015,              // fatia indexada nao confirmada no gerencial: g = 1,5% (fixo)
  pesoIgpmNaFatia: 0.5,          // fatiaEfetiva = %IPCA + 0,5 x %IGP-M
  creditoPp: 0.015,              // Papel: premio de credito descontado
  papelExcessoMinimo: -0.025,    // excesso <= -2,5 pp -> fator 0,30; >= 0 -> 1,00
  pessRecFator: 0.90, otimAlta: 1.08,    // faixa pelo recorrente: pess = rec x 0,90 ; otim = max(rec, pago) limitado a rec x 1,08
  pessPapelPp: 0.01,             // Papel: pessimista = rendimento ajustado ao ciclo - 1 pp
  // Gordon so como VALOR DE REFERENCIA (nunca teto): Ke isento = NTN-B nominal liquida + premio real do segmento x (1 + IPCA)
  premioSegmento: { 'Logística': 0.020, 'Shoppings': 0.025, 'Lajes Corporativas': 0.030, 'Renda Urbana': 0.025, 'Híbrido': 0.025 },
  premioPadrao: 0.025
};

// Fatia indexada CONFIRMADA em relatorio gerencial (fonte e pagina em conhecimento/fii-*.md). Os demais usam g = 1,5% e confianca Media/Baixa.
const FATIA_INDEXADA = {
  HGLG11: { ipca: 0.88, igpm: 0.0, fonte: 'gerencial nov/26 (conhecimento/fii-logistica.md)' },
  HGRE11: { ipca: 0.64, igpm: 0.36, fonte: 'gerencial (conhecimento/fii-lajes.md)' },
  RBVA11: { ipca: 0.773, igpm: 0.227, fonte: 'gerencial (conhecimento/fii-renda-urbana.md)' }
};
// Recorrente estimado pelo especialista (nao e numero do relatorio oficial) -> fator neutro, rotulo indicativo (06 F4 / 36_advogado 9.3)
const RECORRENTE_ESTIMADO = new Set(['HGLG11', 'HGRU11', 'XPML11', 'RBVA11']);
// Piso do recorrente informado pelo especialista (pessimista), com o motivo
const PISO_REC = { HGLG11: { v: 0.84, f: 'piso do especialista (cadastro)' }, JSRE11: { v: 0.44, f: 'recorrente sem a subordinada (especialista)' } };
// HGLG11: VP do informe de 30/11 (pre-fusao) x cotacao pos-fusao. Enquanto o VP do cadastro for este, o P/VP e "pro forma".
const PRO_FORMA = {
  HGLG11: {
    vpReferencia: 166.91,
    nota: 'P/VP pro forma, NAO CONFIRMADO: VP R$ 166,91 e do informe de 30/11/2026 (pre-fusao LVBI11 -> HGLG11 de 14/12/2026) e a cotacao e pos-fusao. ' +
      'Conferencia: PL pos-fusao R$ 9,768 bi / 58.521.212 cotas = R$ 166,91 (troca VP por VP, relacao 0,73155207316). O informe pos-14/12 nao foi confirmado.'
  }
};
const FORA = new Set(['LVBI11']);   // fundido no HGLG11 em 14/12/2026: fora das contas

// ---------------- util ----------------
const rnd = (x, n) => { if (x == null || !isFinite(x)) return null; const k = Math.pow(10, n), s = x < 0 ? -1 : 1; return s * Math.round(Math.abs(x) * k + 1e-9) / k; };   // AwayFromZero
const nom = (r, pi) => (1 + r) * (1 + pi) - 1;
const real = (n, pi) => (1 + n) / (1 + pi) - 1;
const lin = (x, x0, x1, f0, f1) => x >= x1 ? f1 : x <= x0 ? f0 : f0 + (f1 - f0) * (x - x0) / (x1 - x0);

function benchmark(M, P) {
  const nomBruta = nom(M.ntnbReal, M.ipcaLongo), nomLiq = nomBruta * (1 - M.ir);
  return { nomBruta, nomLiq, realLiq: real(nomLiq, M.ipcaLongo) };
}
function fatorTijolo(spread, P) { return lin(spread, P.spreadFatorMinimo, P.spreadFatorPleno, P.fatorMinimo, P.fatorMaximo); }
function fatorPapel(excesso, P) { return lin(excesso, P.papelExcessoMinimo, 0, P.fatorMinimo, P.fatorMaximo); }

function gTijolo(t, M, P) {
  const fi = FATIA_INDEXADA[t];
  if (!fi) return { g: P.gSemFatia, fatia: null, confirmada: false };
  const fe = fi.ipca + P.pesoIgpmNaFatia * fi.igpm;
  return { g: M.ipcaLongo * fe - P.friccaoG, fatia: fe, confirmada: true, fonte: fi.fonte };
}
const retornoReal = (y, g, M) => real(y * (1 + g) + g, M.ipcaLongo);       // y = rec x 12 / preco, isento
const precoConforto = (rec, g, M, B, P) => {
  const alvo = nom(B.realLiq + P.folgaConfortoPp, M.ipcaLongo);
  return alvo > g ? rec * 12 * (1 + g) / (alvo - g) : null;
};

function tijolo(a, M, B, P) {
  const t = a.ticker, rec = +a.rec, px = +a.preco, vp = +a.vp, pago = +a.rendPago;
  const G = gTijolo(t, M, P), y = rec * 12 / px;
  const ret = retornoReal(y, G.g, M), spL = ret - B.realLiq, spB = ret - M.ntnbReal;
  const spMenos = retornoReal(y, G.g - 0.005, M) - B.realLiq, spMais = retornoReal(y, G.g + 0.005, M) - B.realLiq;   // sensibilidade de g (+-0,5 pp)
  const neutro = RECORRENTE_ESTIMADO.has(t), fRegua = fatorTijolo(spL, P);
  const fator = neutro ? 1 : fRegua;
  const pisoRec = PISO_REC[t] ? PISO_REC[t].v : rec * P.pessRecFator;
  const otimRec = Math.min(Math.max(pago, rec), rec * P.otimAlta);
  const conf = precoConforto(rec, G.g, M, B, P);
  const premio = P.premioSegmento[a.setor] != null ? P.premioSegmento[a.setor] : P.premioPadrao;
  const keIsento = B.nomLiq + premio * (1 + M.ipcaLongo);
  const gordonRef = keIsento > G.g ? rec * 12 * (1 + G.g) / (keIsento - G.g) : null;
  const pf = PRO_FORMA[t], proForma = pf && Math.abs(vp - pf.vpReferencia) < 0.005;
  const confianca = neutro ? 'Baixa' : 'Média';   // 'Alta' so com recorrente, fatia, cap rate e NOI oficiais (nenhum fundo tem hoje)
  return {
    bloco: 'Tijolo', indicativo: neutro,
    retornoRealImplicito: rnd(ret, 4), spreadLiquidoPp: rnd(spL * 100, 2), spreadBrutoPp: rnd(spB * 100, 2),
    spreadLiquidoPpGMenos: rnd(spMenos * 100, 2), spreadLiquidoPpGMais: rnd(spMais * 100, 2),
    yRecorrente: rnd(y, 4), gAdotado: rnd(G.g, 4), fatiaIndexada: G.fatia != null ? rnd(G.fatia, 3) : null, fatiaConfirmada: G.confirmada,
    fator: rnd(fator, 2), fatorDaRegua: rnd(fRegua, 2), neutro,
    motivoNeutro: neutro ? 'recorrente estimado pelo especialista (nao e numero de relatorio oficial): fator neutro 1,00, indicativo' : null,
    precoConforto: rnd(conf, 2), precoConfortoPess: rnd(precoConforto(pisoRec, G.g, M, B, P), 2), precoConfortoOtim: rnd(precoConforto(otimRec, G.g, M, B, P), 2),
    cotacaoVsConfortoPct: conf ? rnd((px / conf - 1) * 100, 1) : null,
    valorReferenciaGordon: rnd(gordonRef, 2), keIsentoReferencia: rnd(keIsento, 4),
    confianca, notaProForma: proForma ? pf.nota : null, pvpProForma: !!proForma,
    faixa: { recorrentePess: rnd(pisoRec, 4), recorrenteBase: rnd(rec, 4), recorrenteOtim: rnd(otimRec, 4) },
    benchmark: { ntnbRealLiquida: rnd(B.realLiq, 4), ntnbReal: M.ntnbReal },
    trava: null
  };
}

function papel(a, ix, M, B, P) {
  const t = a.ticker, rec = +a.rec, px = +a.preco, vp = +a.vp, y0 = rec * 12 / vp;
  const travado = px / vp > 1;                       // trava do dono, intacta
  const comp = ix && ix.composicao ? ix.composicao : null;
  const base = {
    bloco: 'Papel', travado, trava: travado ? 'P/VP > 1,00: nao recebe aporte (regra do dono, intacta)' : null, pvp: rnd(px / vp, 2)
  };
  if (!comp) {
    return { ...base, indicativo: true, neutro: true, fator: 1, confianca: 'Baixa', retornoSobrePreco: null, excessoPp: null, precoConforto: null,
      motivoNeutro: 'sem composicao oficial (CDI x IPCA) no relatorio gerencial: fator neutro 1,00, indicativo', valorReferenciaGordon: null };
  }
  const cdi = (comp.CDI || 0) / 100, ip = (comp.IPCA || 0) / 100;
  const y1 = y0 + cdi * (M.selicMedia3a - M.cdiHoje) + ip * (M.ipcaLongo - M.ipcaHoje);   // rendimento ajustado ao ciclo (CDI cai, IPCA cai)
  const alvo = B.nomLiq + P.creditoPp;               // excesso 0
  const ret = y1 * vp / px, ex = ret - alvo;
  const pv = yy => yy * vp / alvo;
  return { ...base, indicativo: false, neutro: false, confianca: 'Média',
    composicao: comp, y0: rnd(y0, 4), y1: rnd(y1, 4), retornoSobrePreco: rnd(ret, 4), excessoPp: rnd(ex * 100, 1),
    fator: rnd(fatorPapel(ex, P), 2), precoConforto: rnd(pv(y1), 2), precoConfortoPess: rnd(pv(y1 - P.pessPapelPp), 2), precoConfortoOtim: rnd(pv(y0), 2),
    cotacaoVsConfortoPct: rnd((px / pv(y1) - 1) * 100, 1), benchmark: { ntnbNominalLiquida: rnd(B.nomLiq, 4), creditoPp: P.creditoPp * 100 }, valorReferenciaGordon: null };
}

// ativos = lista de ativos de carteira_dados.json (so classe 'fiis'); indexadores = fii_indexadores.json -> .fundos; opc = { macro, parametros }
function calcular(ativos, indexadores, opc) {
  const M = { ...MACRO, ...((opc && opc.macro) || {}) }, P = { ...PARAMETROS, ...((opc && opc.parametros) || {}) };
  const B = benchmark(M, P), out = {};
  for (const a of ativos) {
    if (a.classe !== 'fiis' || FORA.has(a.ticker)) continue;
    if (!(+a.preco > 0) || !(+a.rec > 0) || !(+a.vp > 0)) { out[a.ticker] = { bloco: a.tipoF, sem: 'preco, recorrente ou VP ausente: sem calculo (fator neutro 1,00)', fator: 1, neutro: true, indicativo: true, confianca: 'Baixa', travado: a.tipoF === 'Papel' && +a.preco > +a.vp }; continue; }
    out[a.ticker] = a.tipoF === 'Papel' ? papel(a, (indexadores || {})[a.ticker], M, B, P) : tijolo(a, M, B, P);
  }
  return out;
}
function aplicar(carteira, indexadores, opc) {
  const r = calcular(carteira.ativos, indexadores, opc);
  for (const a of carteira.ativos) if (r[a.ticker]) { a.val = a.val || {}; a.val.v2 = r[a.ticker]; }
  return carteira;
}
function carregarIndexadores(raiz) {
  try { return JSON.parse(fs.readFileSync(path.join(raiz || __dirname, 'fii_indexadores.json'), 'utf8')).fundos; } catch (e) { return {}; }
}

module.exports = { MACRO, PARAMETROS, FATIA_INDEXADA, RECORRENTE_ESTIMADO, PRO_FORMA, calcular, aplicar, carregarIndexadores, benchmark };
