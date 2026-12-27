'use strict';
// Formula Magica do livro (Joel Greenblatt, versao simplificada fotografada pelo dono, 27/12/2026). SO CONSULTA:
// nao muda nota, recomendacao, Nota Final nem regra do Comite. Nao tem relacao com a Formula Magica do motor (ROIC + EV/EBIT).
// Le fundamentos/<T>.json (bloco ttm, fonte CVM no campo f) e carteira_dados.json (P/L canonico = a.val.pl). Grava formula_magica_livro.json.
const fs = require('fs');
const path = require('path');

const ROA_MIN = 25;        // % minimo
const COERENCIA_MAX = 50;  // % maximo de diferenca entre o LPA 12m do fundamentos e o do Comite
// Divergencia ja conferida no documento oficial (RI): a trava nao bloqueia, o ROA real entra e o motivo explica.
const CONFERIDO_NO_RI = {
  VALE3: 'O lucro de 12 meses foi conferido no release oficial da Vale (3T26 p. 5 e 24; 4T25 p. 3 e 20; Hematita, 27/12/2026): ele é baixo de verdade por causa da baixa contábil do níquel no 4T25; o P/L do Comitê usa o lucro médio do ciclo (mediana de 10 anos).'
};
const PL_DESCONFIAR = 5;   // P/L de 5 ou menos: o livro manda desconfiar
const SETORES_FORA = {
  'Bancos': 'banco (financeira): o livro deixa de fora financeiras',
  'Seguros': 'seguradora (financeira): o livro deixa de fora financeiras',
  'Energia Elétrica': 'energia elétrica (utilidade pública): o livro deixa de fora utilidades públicas',
  'Saneamento': 'saneamento (utilidade pública): o livro deixa de fora utilidades públicas',
};

// Arredondamento AwayFromZero (igual ao Rnd do motor), com correcao de ponto flutuante.
function rnd(x, c) { const m = Math.pow(10, c); const s = x < 0 ? -1 : 1; return s * Math.round((Math.abs(x) * m) + 1e-9) / m; }
const pct = (v) => String(rnd(v, 2)).replace('.', ',') + '%';
const num = (v) => String(rnd(v, 1)).replace('.', ',');

// e = { ticker, setor, lucro:{v,conta,f}, ativoTotal:{v,f}, dtFim, pl:{v,f,dataBase} } -> resultado (sem posicao)
function avaliarUm(e) {
  const out = { ticker: e.ticker, setor: e.setor };
  if (SETORES_FORA[e.setor]) {
    return Object.assign(out, { roa: null, pl: null, resultado: 'nao se aplica', posicao: null, desconfiar: false, motivo: 'Não se aplica: ' + SETORES_FORA[e.setor] + '.' });
  }
  // Trava de coerencia (geral): lucro por acao 12m dos controladores (CVM) x LPA do Comite. Diferenca em relacao ao valor da CVM.
  const lf = typeof e.lpaFundamentos === 'number' ? e.lpaFundamentos : null;
  const lc = typeof e.lpaComite === 'number' ? e.lpaComite : null;
  out.coerencia = { lpaFundamentos: lf, lpaComite: lc, diferencaPct: null };
  if (lf !== null && lc !== null) {
    if (lf === 0) out.coerencia.diferencaPct = lc === 0 ? 0 : null;
    else out.coerencia.diferencaPct = rnd(Math.abs(lc - lf) / Math.abs(lf) * 100, 1);
    const dif = lf === 0 ? (lc === 0 ? 0 : Infinity) : Math.abs(lc - lf) / Math.abs(lf) * 100;
    if (dif > COERENCIA_MAX && CONFERIDO_NO_RI[e.ticker]) out.coerencia.conferido = CONFERIDO_NO_RI[e.ticker];
    else if (dif > COERENCIA_MAX) {
      out.pl = e.pl ? { v: typeof e.pl.v === 'number' ? e.pl.v : null, f: e.pl.f, dataBase: e.pl.dataBase } : null;
      out.roa = null;
      return Object.assign(out, { resultado: 'sem dado', posicao: null, desconfiar: false, motivo: 'Sem dado: o lucro dos últimos 12 meses que a CVM mostra não fecha com o lucro por ação usado pelo Comitê (diferença de mais de ' + COERENCIA_MAX + '%); até alguém conferir, o livro não é aplicado aqui.' });
    }
  }
  const luc = e.lucro && typeof e.lucro.v === 'number' ? e.lucro.v : null;
  const atv = e.ativoTotal && typeof e.ativoTotal.v === 'number' && e.ativoTotal.v > 0 ? e.ativoTotal.v : null;
  const plv = e.pl && typeof e.pl.v === 'number' ? e.pl.v : null;
  out.pl = e.pl ? { v: plv, f: e.pl.f, dataBase: e.pl.dataBase } : null;
  if (luc === null || atv === null) {
    out.roa = null;
    return Object.assign(out, { resultado: 'sem dado', posicao: null, desconfiar: false, motivo: 'Sem dado: falta o lucro de 12 meses ou o ativo total na CVM; nada foi estimado.' });
  }
  const roaBruto = luc / atv * 100;
  out.roa = { v: rnd(roaBruto, 2), conta: 'lucro líquido consolidado 12m ÷ ativo total', lucro: luc, ativoTotal: atv, f: 'lucro: ' + e.lucro.f + ' | ativo total: ' + e.ativoTotal.f, dtFim: e.dtFim };
  out._roaBruto = roaBruto;
  if (roaBruto < ROA_MIN) {
    return Object.assign(out, { resultado: 'nao passa', posicao: null, desconfiar: false, motivo: 'Não passa: a empresa ganhou ' + pct(roaBruto) + ' do que tem em ativos nos últimos 12 meses; o livro exige no mínimo ' + ROA_MIN + '%.' });
  }
  if (plv === null || plv <= 0) {
    return Object.assign(out, { resultado: 'sem dado', posicao: null, desconfiar: false, motivo: 'Sem dado: passa no retorno sobre os ativos (' + pct(roaBruto) + '), mas não há P/L válido para ordenar; nada foi estimado.' });
  }
  if (plv <= PL_DESCONFIAR) {
    return Object.assign(out, { resultado: 'nao passa', posicao: null, desconfiar: true, motivo: 'Fora da lista: passa no retorno sobre os ativos (' + pct(roaBruto) + '), mas o P/L é ' + num(plv) + ' (5 ou menos); o livro manda desconfiar, porque o dado pode estar errado ou há algo fora do normal.' });
  }
  return Object.assign(out, { resultado: 'passa', posicao: null, desconfiar: false, motivo: 'Passa: ganhou ' + pct(roaBruto) + ' do que tem em ativos (mínimo ' + ROA_MIN + '%); a posição vem do P/L (menor é melhor).' });
}

// Lista de entradas -> lista avaliada, com posicao (1 = menor P/L) so entre as que passam.
function avaliar(entradas) {
  const r = entradas.map(avaliarUm);
  r.filter((x) => x.resultado === 'passa').sort((a, b) => a.pl.v - b.pl.v || a.ticker.localeCompare(b.ticker)).forEach((x, i) => { x.posicao = i + 1; });
  r.forEach((x) => { delete x._roaBruto; if (x.coerencia && x.coerencia.conferido && x.resultado !== 'sem dado') x.motivo += ' ' + x.coerencia.conferido; });
  return r;
}

function gerar(raiz) {
  raiz = raiz || __dirname;
  const dados = JSON.parse(fs.readFileSync(path.join(raiz, 'carteira_dados.json'), 'utf8'));
  const entradas = dados.ativos.filter((a) => a.classe === 'acoes').map((a) => {
    let ttm = null;
    try { ttm = JSON.parse(fs.readFileSync(path.join(raiz, 'fundamentos', a.ticker + '.json'), 'utf8')).ttm; } catch (e) { /* sem arquivo = sem dado */ }
    const plv = a.val && typeof a.val.pl === 'number' ? a.val.pl : null;
    return {
      ticker: a.ticker, setor: a.setor,
      lucro: ttm && ttm.lucroConsolidado ? Object.assign({ conta: 'lucroConsolidado' }, ttm.lucroConsolidado) : null,
      ativoTotal: ttm && ttm.ativoTotal ? ttm.ativoTotal : null,
      dtFim: ttm ? ttm.dtFim : null,
      lpaFundamentos: ttm && ttm.lpa && typeof ttm.lpa.v === 'number' ? ttm.lpa.v : null,
      lpaComite: a.val && a.val.premissas && typeof a.val.premissas.lpa === 'number' ? a.val.premissas.lpa : null,
      pl: { v: plv, f: 'P/L do Comitê (a.val.pl = preço ÷ LPA 12m do Comitê, carteira_dados.json)', dataBase: dados.dataBase, preco: a.preco },
    };
  });
  const itens = avaliar(entradas);
  const por = {};
  itens.forEach((x) => { por[x.ticker] = x; });
  return {
    geradoEm: new Date().toISOString(),
    aviso: 'Só consulta: não altera nota, recomendação, Nota Final nem regra do Comitê. Independente da Fórmula Mágica do motor (ROIC + EV/EBIT, 10% da Nota Final).',
    regras: [
      '1. Retorno sobre os ativos (ROA = lucro líquido 12 meses ÷ ativo total) de no mínimo 25%.',
      '2. Entre as que passam no ROA, ordenar pelo menor P/L (posição 1 = menor P/L).',
      '3. Ficam de fora financeiras e utilidades públicas: Bancos (inclui ITSA4), Seguros, Energia Elétrica e Saneamento = "nao se aplica".',
      '4. P/L de 5 ou menos: o livro manda desconfiar (dado errado ou algo fora do normal) e tirar da lista; fica marcado (desconfiar = true), sem posição.',
    ],
    escolhaLucro: 'Lucro líquido CONSOLIDADO (ttm.lucroConsolidado), não o dos controladores: o ativo total da CVM é consolidado (inclui a parte dos sócios minoritários das controladas), então lucro e ativo precisam ser do mesmo perímetro para o ROA fazer sentido. O lucro dos controladores dividido pelo ativo consolidado subestimaria o retorno de quem tem muito minoritário (ex.: KLBN4, VALE3). O P/L continua o do Comitê (preço ÷ LPA dos controladores) porque é o número canônico da carteira.',
    base: { dataBaseCarteira: dados.dataBase, periodoDemonstracoes: 'últimos 12 meses até o último ITR/DFP na CVM (campo dtFim de cada ativo)' },
    coerenciaRegra: 'Trava geral: se o LPA 12m dos controladores da CVM (fundamentos ttm.lpa) diferir do LPA do Comitê (premissas) em mais de ' + COERENCIA_MAX + '% (diferença sobre o valor da CVM), resultado = sem dado. Gravada em coerencia nas ações que não ficam de fora.',
    arredondamento: 'AwayFromZero; ROA em % com 2 casas, comparado ao mínimo com o valor sem arredondar',
    ranking: itens.filter((x) => x.resultado === 'passa').map((x) => x.ticker),
    ativos: por,
  };
}

if (require.main === module) {
  const saida = gerar(__dirname);
  fs.writeFileSync(path.join(__dirname, 'formula_magica_livro.json'), JSON.stringify(saida, null, 2), 'utf8');
  Object.values(saida.ativos).forEach((x) => console.log(x.ticker.padEnd(6), (x.setor || '').padEnd(18), String(x.roa ? x.roa.v : '-').padStart(7), String(x.pl && x.pl.v != null ? x.pl.v : '-').padStart(7), x.resultado, x.posicao || ''));
}
module.exports = { avaliar, avaliarUm, gerar, ROA_MIN, PL_DESCONFIAR, COERENCIA_MAX, CONFERIDO_NO_RI, SETORES_FORA };
