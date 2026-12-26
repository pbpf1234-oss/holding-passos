'use strict';
// Proventos x app da B3 (Matematico Prumo, 26/12/2026): regra de centavos, status "anunciado" e confronto com a lista "a receber" da B3.
const test = require('node:test');
const assert = require('node:assert');
const PC = require('../proventos_carteira.js');

// [papel, tipo, valor bruto por acao/cota (anuncio oficial), qtd na data-com, liquido que o app da B3 mostrou]  (prints do dono de 26/12/2026: 26 recebidos + 13 a receber)
const B3 = [
  ['ALZR11', 'RENDIMENTO', 0.084, 4, 0.33], ['BTLG11', 'RENDIMENTO', 0.81, 1, 0.81], ['LVBI11', 'RENDIMENTO', 0.8, 1, 0.8], ['RBVA11', 'RENDIMENTO', 0.09, 20, 1.8],
  ['HGBS11', 'RENDIMENTO', 0.17, 4, 0.68], ['HGLG11', 'RENDIMENTO', 1.17, 1, 1.17], ['HGRE11', 'RENDIMENTO', 0.85, 1, 0.85], ['HSLG11', 'RENDIMENTO', 0.65, 1, 0.65],
  ['JSRE11', 'RENDIMENTO', 0.5, 2, 1.0], ['KNRI11', 'RENDIMENTO', 1.1, 1, 1.1], ['PMLL11', 'RENDIMENTO', 1.0, 1, 1.0], ['ALZR11', 'RENDIMENTO', 0.085, 4, 0.34],
  ['BBDC3', 'JCP', 0.017249826, 5, 0.07], ['PETR4', 'DIVIDENDO', 1.21035949, 1, 1.21],
  ['ABEV3', 'DIVIDENDO', 0.1881, 5, 0.94], ['ABEV3', 'JCP', 0.227, 5, 0.94], ['ITSA4', 'JCP', 0.0242425, 6, 0.12], ['ALUP4', 'DIVIDENDO', 0.07, 2, 0.14],
  ['EGIE3', 'JCP', 0.07236750731, 2, 0.12], ['PETR4', 'JCP', 0.59366387, 1, 0.49], ['WEGE3', 'JCP', 0.087575758, 6, 0.43], ['PETR4', 'DIVIDENDO', 0.3619396, 1, 0.36],
  ['PETR4', 'JCP', 0.23172427, 1, 0.19], ['FLRY3', 'JCP', 0.32050693833, 2, 0.53], ['BBDC3', 'JCP', 0.323858718, 5, 1.33], ['PSSA3', 'JCP', 0.5308320634, 1, 0.44]
];
const HOJE = '2026-12-26';
const ativosDe = (papel, qtd) => [{ ticker: papel, classe: /11$/.test(papel) ? 'fiis' : 'acoes', qtd, pm: 10 }];
const evDe = (papel, tipo, valor, x = {}) => ({ ticker: papel, tipo, valor, valorBase: 'bruto', dataCom: '2026-12-10', pagamento: { tipo: 'confirmado', data: '2026-12-30' }, situacao: 'aprovado', parcela: 1, parcelas: 1, chave: papel + tipo + valor, ...x });
const livro = (papel, qtd, ev, extra = {}) => PC.montar({ eventos: [ev], movimentos: [{ data: '2026-10-02', papel, qtd, tipo: 'compra' }], creditos: [], ativos: ativosDe(papel, qtd), hoje: HOJE, ...extra });

test('[B3-01] regra de centavos (bruto truncado, IR truncado) fecha 100% das 25 linhas do app da B3', () => {
  for (const [papel, tipo, valor, qtd, b3] of B3) {
    const L = livro(papel, qtd, evDe(papel, tipo, valor)), l = L.linhas[0];
    assert.equal(l.liquido, b3, `${papel} ${tipo} ${valor} x ${qtd}: livro ${l.liquido} x B3 ${b3}`);
    assert.equal(Math.round((l.bruto - l.ir) * 100) / 100, l.liquido, `${papel}: bruto - IR != liquido`);
  }
});

test('[B3-02] BBDC3 30/04: 5 x 0,323858718 = 1,6192 -> bruto 1,61; IR 17,5% = 0,28175 -> 0,28; liquido 1,33 (arredondar daria 1,34)', () => {
  const l = livro('BBDC3', 5, evDe('BBDC3', 'JCP', 0.323858718)).linhas[0];
  assert.equal(l.bruto, 1.61); assert.equal(l.ir, 0.28); assert.equal(l.liquido, 1.33);
});

test('[B3-03] data-com FUTURA = "anunciado" (vem ai): fora do total a receber, quantidade de hoje so como previsao; depois da data-com vira a_receber', () => {
  const ev = evDe('BBDC3', 'JCP', 0.332685438, { dataCom: '2026-12-28', pagamento: { tipo: 'ate', data: '2027-07-30' } });
  const L = livro('BBDC3', 5, ev), l = L.linhas[0];
  assert.equal(l.status, 'anunciado'); assert.equal(l.qtdPrevisao, true); assert.equal(l.qtd, 5);
  const X = PC.resumir(L, { hoje: HOJE, ativos: ativosDe('BBDC3', 5) });
  assert.equal(X.aReceber, 0); assert.equal(X.anunciado, 1.37); assert.equal(X.aReceberLista.length, 0); assert.equal(X.anunciadoLista.length, 1);
  assert.equal(X.porMes['2027-07'], undefined);
  // no dia 29/12 (depois da data-com 28/12) a mesma linha passa a ser "a receber"
  const L2 = PC.montar({ eventos: [ev], movimentos: [{ data: '2026-10-02', papel: 'BBDC3', qtd: 5, tipo: 'compra' }], creditos: [], ativos: ativosDe('BBDC3', 5), hoje: '2026-12-29' });
  assert.equal(L2.linhas[0].status, 'a_receber'); assert.equal(L2.linhas[0].qtdPrevisao, false);
  // no proprio dia da data-com o direito ainda nao esta garantido: continua anunciado
  assert.equal(PC.montar({ eventos: [ev], movimentos: [{ data: '2026-10-02', papel: 'BBDC3', qtd: 5, tipo: 'compra' }], creditos: [], ativos: ativosDe('BBDC3', 5), hoje: '2026-12-28' }).linhas[0].status, 'anunciado');
});

test('[B3-04] confronto com a lista "a receber" da B3: casada = naB3; linha que a B3 nao mostra = aindaNaoNaB3 (valor intacto); sobra da B3 vai para soNaB3', () => {
  const evs = [evDe('PETR4', 'JCP', 0.59366387, { pagamento: { tipo: 'confirmado', data: '2027-02-22' } }), evDe('CMIG4', 'JCP', 0.11359686721, { pagamento: { tipo: 'ate', data: '2027-06-30' } })];
  const at = [{ ticker: 'PETR4', classe: 'acoes', qtd: 1, pm: 52 }, { ticker: 'CMIG4', classe: 'acoes', qtd: 30, pm: 9.99 }];
  const mv = [{ data: '2026-10-02', papel: 'PETR4', qtd: 1, tipo: 'compra' }, { data: '2026-10-02', papel: 'CMIG4', qtd: 30, tipo: 'compra' }];
  const b3 = [{ papel: 'PETR4', tipo: 'JCP', pagamento: '2027-02-22', valor: 0.49 }, { papel: 'XXXX3', tipo: 'JCP', pagamento: '2027-01-01', valor: 1 }];
  const L = PC.montar({ eventos: evs, movimentos: mv, creditos: [], ativos: at, hoje: HOJE, aReceberB3: b3 });
  const p = L.linhas.find(l => l.papel === 'PETR4'), c = L.linhas.find(l => l.papel === 'CMIG4');
  assert.equal(p.naB3, true); assert.equal(p.aindaNaoNaB3, false); assert.equal(c.aindaNaoNaB3, true); assert.equal(c.liquido, 2.81); assert.equal(c.bruto, 3.40);
  assert.equal(L.soNaB3.length, 1);
  const X = PC.resumir(L, { hoje: HOJE, ativos: at });
  assert.equal(X.aReceber, 3.3); assert.equal(X.aReceberNaB3, 0.49); assert.equal(X.aReceberAindaNaoNaB3, 2.81);
  // sem a lista da B3 o campo nao existe (null/undefined), nada e marcado
  const sem = PC.montar({ eventos: evs, movimentos: mv, creditos: [], ativos: at, hoje: HOJE });
  assert.equal(sem.linhas[0].aindaNaoNaB3, undefined);
});
