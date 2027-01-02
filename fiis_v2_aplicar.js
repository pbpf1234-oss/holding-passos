'use strict';
// fiis_v2_aplicar.js - ponte dos FIIs para o valuation_v2_aplicar.js (card 04, 02/01/2027). FUNCAO PURA, sem IO no calculo (so le fii_indexadores.json).
// aplicar(dados, premissas) -> { TICKER: {...} }. Quem grava em val.v2 (tipo "fii") e o valuation_v2_aplicar.js. Regra em 31_fiis_v2.md; calculo em fiis_v2.js.
const path = require('path');
const F = require('./fiis_v2.js');
const f2 = x => x == null ? '—' : x.toFixed(2).replace('.', ',');

function resumo(t, v) {
  if (v.sem) return t + ': sem calculo (' + v.sem + ').';
  const conf = v.precoConforto != null ? 'preço de conforto R$ ' + f2(v.precoConforto) : 'sem preço de conforto (sem composição oficial)';
  if (v.bloco === 'Papel') {
    const trava = v.travaPvp ? ' TRAVADO: P/VP acima de 1,00, não recebe aporte (regra do dono).' : '';
    return t + ': ' + conf + '; retorno sobre o preço ' + (v.retornoSobrePreco != null ? f2(v.retornoSobrePreco * 100) + '%' : 'n/d') + ', fator ' + f2(v.fator) + (v.neutro ? ' (neutro, indicativo)' : '') + ', confiança ' + v.confianca + '.' + trava;
  }
  return t + ': ' + conf + '; retorno real implícito ' + f2(v.retornoRealImplicito * 100) + '% (' + (v.spreadLiquidoPp >= 0 ? '+' : '') + f2(v.spreadLiquidoPp) + ' p.p. sobre a NTN-B líquida), fator ' + f2(v.fator) + (v.neutro ? ' (neutro, indicativo)' : '') + ', confiança ' + v.confianca + '.' + (v.notaProForma ? ' P/VP pro forma, não confirmado.' : '');
}

function aplicar(dados, premissas) {
  const idx = F.carregarIndexadores(__dirname);
  const r = F.calcular(dados.ativos || [], idx, premissas && premissas.fiisV2 ? premissas.fiisV2 : undefined), out = {};
  for (const t of Object.keys(r)) {
    const v = r[t];
    out[t] = { ...v, travaPvp: v.bloco === 'Papel' ? !!v.travado : false, motivo: v.motivoNeutro || null };
    delete out[t].travado;
    out[t].resumo = resumo(t, out[t]);
  }
  return out;
}
module.exports = { aplicar };
