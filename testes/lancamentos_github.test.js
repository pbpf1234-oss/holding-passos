'use strict';
// Envio dos lançamentos pela API do GitHub (workflow_dispatch) e leitura da entrada no receptor.
const test = require('node:test');
const assert = require('node:assert');
const C = require('../lanc_canal.js');
const R = require('../lancamentos_receber.js');

const chave = C.b64u(require('node:crypto').randomBytes(32));
const TOKEN = 'github_pat_' + 'A1b2'.repeat(15);
const bloco = { enviadoEm: '2026-12-26T19:00:00.000Z', cancelados: [], ops: [{ id: 'teste1', ticker: 'KLBN4', tipo: 'compra', data: '2026-12-26', qtd: 1, preco: 4, taxas: 0 }] };

test('enviarGitHub dispara a Action com a entrada cifrada e o token só no cabeçalho', async () => {
  let pedido;
  await C.enviarGitHub(bloco, { chave }, TOKEN, async (url, op) => { pedido = { url, op }; return { status: 204, ok: true }; });
  assert.strictEqual(pedido.url, 'https://api.github.com/repos/pbpf1234-oss/holding-passos/actions/workflows/lancamentos.yml/dispatches');
  assert.strictEqual(pedido.op.headers.Authorization, 'Bearer ' + TOKEN);
  const corpo = JSON.parse(pedido.op.body);
  assert.strictEqual(corpo.ref, 'main');
  assert.ok(!pedido.op.body.includes('KLBN4'), 'nada em texto claro no corpo');
  assert.ok(!pedido.op.body.includes(TOKEN), 'token fora do corpo');
  const msgs = R.mensagensDoDisparo(corpo.inputs.msgs);
  assert.strictEqual(msgs.length, 1);
  const j = await R.juntar(msgs, chave);
  assert.strictEqual(j.ops.length, 1);
  assert.strictEqual(j.ops[0].id, 'teste1');
});

test('enviarGitHub recusa token malformado e propaga recusa do GitHub', async () => {
  await assert.rejects(C.enviarGitHub(bloco, { chave }, 'ghp_curto', async () => ({ status: 204 })), /token invalido/);
  await assert.rejects(C.enviarGitHub(bloco, { chave }, TOKEN, async () => ({ status: 401, ok: false })), e => e.status === 401);
});

test('mensagensDoDisparo ignora lixo e texto claro', () => {
  assert.deepStrictEqual(R.mensagensDoDisparo('oi ; rm -rf / {"ops":[]}'), []);
  assert.deepStrictEqual(R.mensagensDoDisparo(''), []);
  assert.deepStrictEqual(R.mensagensDoDisparo(undefined), []);
});

test('mensagem de outra chave não vira lançamento', async () => {
  let corpo;
  await C.enviarGitHub(bloco, { chave }, TOKEN, async (u, op) => { corpo = JSON.parse(op.body); return { status: 204 }; });
  const outra = C.b64u(require('node:crypto').randomBytes(32));
  const j = await R.juntar(R.mensagensDoDisparo(corpo.inputs.msgs), outra);
  assert.strictEqual(j.ops.length, 0);
  assert.strictEqual(j.ignoradas, 1);
});
