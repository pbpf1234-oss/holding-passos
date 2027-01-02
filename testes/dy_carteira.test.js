'use strict';
// DY da carteira hoje e yield on cost por classe (Prumo, 29/12/2026). Casos feitos a mao + base real.
const test = require('node:test'), assert = require('node:assert/strict');
const C = require('../proventos_carteira.js');
const HOJE = '2026-12-29';
const ev = (tipo, valor, dataCom, pagamento, extra = {}) => ({ tipo, valor, valorAjustado: valor, dataCom, pagamento, extraordinario: false, aprovadoEm: dataCom, fonte: { oficial: true }, ...extra });
const hist = (eventos, classe) => ({ eventos, classe, resumoPorAno: { 2025: { oficial: true }, 2026: { oficial: true } } });
const H = { anoInicial: 2025, ativos: {
  AAA3: hist([ev('DIV', 0.50, '2026-03-10', '2026-03-20'), ev('JCP', 1.00, '2026-09-10', '2026-09-20'), ev('DIV', 9.99, '2025-12-28', '2026-01-10')], 'acoes'),   // o ultimo esta 1 dia FORA da janela de data-com (lim12 = 2025-12-29)
  BBB3: hist([ev('DIV', 0.40, '2026-05-05', '2026-05-15'), ev('DIV', 2.00, '2026-06-05', '2026-06-15', { extraordinario: true })], 'acoes'),
  FFF11: hist([ev('RENDIMENTO', 0.10, '2026-01-31', '2026-02-10'), ev('RENDIMENTO', 0.10, '2026-02-28', '2026-03-10')], 'fiis')
} };
const ativos = [
  { ticker: 'AAA3', classe: 'acoes', qtd: 10, pm: 8, preco: 10, moeda: 'BRL' },
  { ticker: 'BBB3', classe: 'acoes', qtd: 5, pm: 15, preco: 20, moeda: 'BRL' },
  { ticker: 'FFF11', classe: 'fiis', qtd: 10, pm: 9, preco: 10, moeda: 'BRL' },
  { ticker: 'Tesouro X', classe: 'tesouro', qtd: 1, pm: 100, preco: 100, moeda: 'BRL' },
  { ticker: 'SEMDADO3', classe: 'acoes', qtd: 3, pm: 5, preco: 5, moeda: 'BRL' }
];
const livro = C.montar({ eventos: [], movimentos: [], creditos: [], ativos, hoje: HOJE });
const R = (o = {}) => C.dyCarteira(livro, { historico: H, hoje: HOJE, ativos, movimentos: [], ...o });

test('[DY-01] regra unica: data-com em (hoje-365, hoje]; evento 1 dia antes fica fora; extraordinario separado', () => {
  const r = R(), a = r.classes.acoes.ativosDetalhe;
  const A = a.find(x => x.papel === 'AAA3'), B = a.find(x => x.papel === 'BBB3');
  assert.equal(A.dy, 15);                       // (0,50 + 1,00) / 10 = 15%
  assert.equal(A.proventos12m, 15);             // 10 cotas x 1,50
  assert.equal(B.dy, 2);                        // 0,40 / 20; o extraordinario de 2,00 nao entra
  assert.equal(r.classes.acoes.extraordinario12m, 10);   // 5 x 2,00
  assert.equal(r.classes.acoes.dyComExtra, round4((15 + 2 + 10) / (100 + 100)));
});
const round4 = x => Math.round(x * 1e6) / 1e4;

test('[DY-02] DY da classe = soma(qtd x provento) / valor so dos ativos COM dado; sem dado fica fora dos dois lados e e listado', () => {
  const r = R();
  assert.equal(r.classes.acoes.ativos, 2);
  assert.equal(r.classes.acoes.valor, 200);
  assert.equal(r.classes.acoes.proventos12m, 17);         // 15 + 2
  assert.equal(r.classes.acoes.dy, 8.5);                  // 17 / 200
  assert.deepEqual(r.semDado.map(x => x.papel), ['SEMDADO3']);
});

test('[DY-03] liquido: JCP perde 17,5%, dividendo e rendimento de FII nao', () => {
  const r = R();
  assert.equal(r.classes.acoes.proventos12mLiquido, round2(10 * (0.50 + 1.00 * 0.825) + 5 * 0.40));  // 13,25 + 2,00 = 15,25
  assert.equal(r.classes.fiis.proventos12mLiquido, 2);                                                  // 10 cotas x 0,20
  assert.equal(r.classes.fiis.dyLiquido, r.classes.fiis.dy);
});
const round2 = x => Math.round(x * 100) / 100;

test('[DY-04] carteira: Tesouro e BTC entram com 0 no denominador; acoes+FIIs separado', () => {
  const r = R();
  assert.equal(r.classes.tesouro.dy, 0);
  assert.equal(r.carteira.valor, 200 + 100 + 100);        // acoes 200 + FII 100 + Tesouro 100
  assert.equal(r.carteira.proventos12m, 19);              // 17 + 2
  assert.equal(r.carteira.dy, round4(19 / 400));          // 4,75%
  assert.equal(r.grupos.acoes_fiis.valor, 300);
  assert.equal(r.grupos.acoes_fiis.dy, round4(19 / 300));
});

test('[DY-05] yield on cost projetado = mesmos proventos / custo (qtd x PM); realizado continua separado e parcial', () => {
  const r = R();
  assert.equal(r.classes.acoes.custo, 10 * 8 + 5 * 15);   // 155 (so os com dado entram? SEMDADO3 nao entra: fora dos dois lados)
  assert.equal(r.classes.acoes.yocProjetado, round4(17 / 155));
  assert.equal(r.classes.fiis.yocProjetado, round4(2 / 90));
  assert.equal(r.classes.acoes.yocRealizadoParcial, true);
  assert.equal(r.classes.acoes.yocRealizado, null);       // livro vazio: nada recebido
});

test('[DY-06] lista por ativo: pesos fecham 100% da classe e contribuicoes somam o DY da classe', () => {
  const c = R().classes.acoes;
  assert.ok(Math.abs(c.ativosDetalhe.reduce((s, x) => s + x.pesoNaClasse, 0) - 100) < 0.01);
  assert.ok(Math.abs(c.ativosDetalhe.reduce((s, x) => s + x.contribuicaoPp, 0) - c.dy) < 0.01);
});

test('[DY-07] criterio pagamento (variante): conta o pago na janela, nao a data-com', () => {
  const r = R({ criterio: 'pagamento' });
  assert.equal(r.classes.acoes.ativosDetalhe.find(x => x.papel === 'AAA3').dy, 114.9);  // o de 9,99 pago em 10/01/2026 entra: (0,5+1+9,99)/10
});

test('[DY-08] confirmacao com fonte: ano sem evento vira zero confirmado; sem fonte nao vale; evento acrescentado entra so se a janela o alcanca', () => {
  const H2 = { anoInicial: 2025, ativos: { ZZZ4: { classe: 'acoes', eventos: [ev('DIV', 0.3, '2025-12-15', '2026-02-27')], resumoPorAno: { 2025: { oficial: true } } } } };
  const at = [{ ticker: 'ZZZ4', classe: 'acoes', qtd: 100, pm: 3, preco: 3, moeda: 'BRL' }];
  const lv = C.montar({ eventos: [], movimentos: [], creditos: [], ativos: at, hoje: HOJE });
  const sem = C.dyCarteira(lv, { historico: H2, hoje: HOJE, ativos: at });
  assert.equal(sem.semDado[0].papel, 'ZZZ4', '2026 sem dado oficial: fora');
  const semFonte = C.dyCarteira(lv, { historico: H2, hoje: HOJE, ativos: at, confirmacoes: { anosOk: { ZZZ4: { anos: [2026], oficial: true } } } });
  assert.equal(semFonte.semDado[0].papel, 'ZZZ4', 'sem fonte nao vale');
  const com = C.dyCarteira(lv, { historico: H2, hoje: HOJE, ativos: at, confirmacoes: { anosOk: { ZZZ4: { anos: [2026], oficial: true, fonte: 'RI X 29/12/2026' } } } });
  assert.equal(com.classes.acoes.dy, 0, 'data-com 15/12/2025 esta fora da janela: zero confirmado');
  const comPg = C.dyCarteira(lv, { historico: H2, hoje: HOJE, ativos: at, criterio: 'pagamento', confirmacoes: { anosOk: { ZZZ4: { anos: [2026], oficial: true, fonte: 'RI X 29/12/2026' } } } });
  assert.equal(comPg.classes.acoes.dy, 10, 'pelo pagamento (27/02/2026) entra: 0,30 / 3,00');
});

test('[DY-09] FII recorrente: so fundos com cobertura oficial, limitada a 100%, mesmo conjunto para comparar', () => {
  const r = R({ coberturaRecorrente: { FFF11: 50 } });
  const rec = r.classes.fiis.recorrente;
  assert.equal(rec.dyTotalDoConjunto, 2);
  assert.equal(rec.dyRecorrente, 1);
  assert.equal(R({ coberturaRecorrente: { FFF11: 120 } }).classes.fiis.recorrente.dyRecorrente, 2);
  assert.equal(R({ coberturaRecorrente: {} }).classes.fiis.recorrente, null);
});

test('[DY-10] base real: FIIs batem com a conta de referencia; KLBN4 zero confirmado; PETR4 sem o extraordinario; SAPR4 sem JCP do 1S26', () => {
  const P0 = require('../premissas.json'), pe = require('../proventos_eventos.json'), d0 = require('../carteira_dados.json'), h = require('../proventos_historico.json'), conf = require('../proventos_dy_confirmacoes.json'), aj = require('../oportunidade_ajustes.json');
  // Conta de referencia = carteira de HOJE (29/12/2026). Compras/vendas lancadas depois (ex.: 30/12) mudam a posicao real
  // e nao podem quebrar este teste (ele trava o robo de proventos): tira os movimentos posteriores e a quantidade deles.
  const depois = {}; for (const m of P0.movimentos) if (m.data > HOJE) depois[m.papel] = (depois[m.papel] || 0) + (+m.qtd || 0);
  const P = { ...P0, movimentos: P0.movimentos.filter(m => m.data <= HOJE) };
  const d = { ...d0, ativos: d0.ativos.map(a => (depois[a.ticker] ? { ...a, qtd: Math.round((a.qtd - depois[a.ticker]) * 1e8) / 1e8 } : a)) };
  const lv = C.montar({ eventos: pe.eventos, movimentos: P.movimentos, creditos: P.proventosB3, ativos: d.ativos, hoje: HOJE });
  const cot = {}; for (const a of d.ativos) if (a.preco > 0) cot[a.ticker] = a.preco;  // preco-base (teste nao depende do cotacoes.json do dia)
  const r = C.dyCarteira(lv, { historico: h, hoje: HOJE, ativos: d.ativos, movimentos: P.movimentos, cotacoes: cot, fx: d.fx, confirmacoes: conf });
  assert.ok(Math.abs(r.classes.fiis.proventos12m - 148.33) < 0.05, 'FIIs: R$ 148,33 em 12 meses (conta de referencia)');
  const ac = Object.fromEntries(r.classes.acoes.ativosDetalhe.map(x => [x.papel, x]));
  assert.equal(ac.KLBN4.dy, 0);
  assert.ok(Math.abs(ac.PETR4.proventos12m * 1 - 3.8995) < 0.01, 'PETR4: R$ 3,8995 por acao sem o extraordinario de 1,2104');
  assert.ok(Math.abs(ac.SAPR4.proventos12m - 5 * 0.11252854) < 0.01, 'SAPR4: so o JCP do 2S25 (data-com 30/12/2025)');
  assert.equal(r.semDado.filter(x => x.classe === 'acoes').length, 0, 'as 15 acoes tem dado');
  // fechamento: soma dos ativos = classe; soma das classes = carteira
  for (const c of ['acoes', 'fiis']) assert.ok(Math.abs(r.classes[c].ativosDetalhe.reduce((s, x) => s + x.proventos12m, 0) - r.classes[c].proventos12m) < 0.03 * r.classes[c].ativosDetalhe.length);
  assert.ok(Math.abs(Object.values(r.classes).reduce((s, c) => s + c.proventos12m, 0) - r.carteira.proventos12m) < 0.05);
  assert.ok(Math.abs(Object.values(r.classes).reduce((s, c) => s + c.valor, 0) - r.carteira.valor) < 0.05);
});
