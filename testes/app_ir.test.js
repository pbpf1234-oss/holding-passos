'use strict';
// Integração do app com o módulo de IR (Lince 19): irDados repassa setor/tipo ao motor (FI-Infra sem código de FII),
// CNPJ dos ETFs locais chega ao motor mesmo com falha de rede, e pDarf não inventa código 6015 nem vencimento.
// Rodar: node --test testes/     Sem rede, sem DOM (trechos de app.js avaliados com stubs).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const IR = require('../imposto_renda.js');

const APP = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8').replace(/\r\n/g, '\n');
const corta = (de, ate) => { const i = APP.indexOf(de), j = APP.indexOf(ate, i); assert.ok(i >= 0 && j > i, 'trecho nao encontrado: ' + de); return APP.slice(i, j); };
const TRECHO = corta('let IR_CNPJ = null', 'const IR_SECS') + '\n' + corta('async function pDarf(box)', '// ── Agenda de dividendos');

function monta({ ativos, movimentos, linhas = [], rede = false }) {
  const S = { ativos, dados: { movimentos, dataBase: '2026-12-31' } };
  const env = {
    window: { ImpostoRenda: IR }, S,
    livroProv: () => ({ linhas }),
    getJSON: async () => { if (!rede) throw new Error('sem rede'); return { ativos: {} }; },
    lerLS: () => ({}), esc: s => String(s), brl: x => 'R$ ' + x, mesRotA: m => m, console
  };
  const f = new Function(...Object.keys(env), TRECHO + '\nreturn { irDados, irCnpjs, pDarf, fmtCnpj };');
  return f(...Object.values(env));
}

test('[L19-infra] irDados repassa setor: CDII11 (FI-Infra cadastrado como fiis) fica sem 07/03 e o rendimento fora de Isentos', async () => {
  const ativos = [{ ticker: 'CDII11', classe: 'fiis', setor: 'FI-Infra', tipoF: 'Papel', moeda: 'BRL', qtd: 10, pm: 90 }, { ticker: 'HGLG11', classe: 'fiis', setor: 'Logística', tipoF: 'Tijolo', moeda: 'BRL', qtd: 1, pm: 150 }];
  const movimentos = [{ data: '2026-01-10', papel: 'CDII11', qtd: 10, tipo: 'compra', preco: 90 }, { data: '2026-01-10', papel: 'HGLG11', qtd: 1, tipo: 'compra', preco: 150 }];
  const linhas = [{ papel: 'CDII11', classe: 'fiis', tipo: 'RENDIMENTO', status: 'recebido', pagamento: '2026-03-15', liquido: 9 }, { papel: 'HGLG11', classe: 'fiis', tipo: 'RENDIMENTO', status: 'recebido', pagamento: '2026-03-15', liquido: 1.1 }];
  const A = monta({ ativos, movimentos, linhas });
  const R = A.irDados(2026, await A.irCnpjs());
  const b = R.secoes.bens.find(x => x.ticker === 'CDII11'); assert.equal(b.grupo, null); assert.equal(b.codigo, null);
  assert.equal(R.secoes.bens.find(x => x.ticker === 'HGLG11').grupo, '07');
  assert.ok(!R.secoes.isentos.some(x => x.ticker === 'CDII11'));
});

test('[L19-cnpj] sem rede: os 3 ETFs locais chegam ao motor pelo mapa devolvido (e a falha nao fica em cache)', async () => {
  const ativos = [{ ticker: 'GPUS11', classe: 'etfs', moeda: 'BRL', qtd: 2, pm: 60 }];
  const A = monta({ ativos, movimentos: [{ data: '2026-01-10', papel: 'GPUS11', qtd: 2, tipo: 'compra', preco: 60 }] });
  const CN = await A.irCnpjs();
  assert.equal(CN.GPUS11, '60.832.345/0001-33');
  assert.equal(A.irDados(2026, CN).secoes.bens.find(x => x.ticker === 'GPUS11').cnpj, '60.832.345/0001-33');
  assert.equal(A.fmtCnpj('191'), '00.000.000/0001-91'); assert.equal(A.fmtCnpj('19'), null); assert.equal(A.fmtCnpj('192'), null);
});

test('[L19-darf] pDarf: venda isolada de BTC sem codigo nem vencimento; mes misto com acao mantem 6015 e pendente', async () => {
  const caixa = () => ({ innerHTML: '' });
  const btc = monta({ ativos: [{ ticker: 'BTC', classe: 'cripto', moeda: 'BRL', qtd: 0, pm: 10 }], movimentos: [{ data: '2026-01-10', papel: 'BTC', qtd: 1, tipo: 'compra', preco: 10 }, { data: '2026-04-10', papel: 'BTC', qtd: -1, tipo: 'venda', preco: 12 }] });
  const b1 = caixa(); await btc.pDarf(b1);
  assert.ok(!/6015/.test(b1.innerHTML), 'BTC isolado nao pode mostrar 6015'); assert.ok(!/vence no/.test(b1.innerHTML)); assert.match(b1.innerHTML, /sem código/);
  const misto = monta({ ativos: [{ ticker: 'BTC', classe: 'cripto', moeda: 'BRL', qtd: 0, pm: 10 }, { ticker: 'AAAA3', classe: 'acoes', moeda: 'BRL', qtd: 0, pm: null }],
    movimentos: [{ data: '2026-01-10', papel: 'BTC', qtd: 1, tipo: 'compra', preco: 10 }, { data: '2026-04-10', papel: 'BTC', qtd: -1, tipo: 'venda', preco: 12 }, { data: '2026-04-11', papel: 'AAAA3', qtd: -10, tipo: 'venda' }] });
  const b2 = caixa(); await misto.pDarf(b2);
  assert.match(b2.innerHTML, /código 6015/); assert.match(b2.innerHTML, /pendente/);
});
