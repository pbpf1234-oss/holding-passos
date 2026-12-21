'use strict';
// Canal cifrado dos lancamentos (lanc_canal.js) e receptor da Action (lancamentos_receber.js). Sem rede.
const test = require('node:test');
const assert = require('node:assert/strict');
const nc = require('node:crypto');
const Canal = require('../lanc_canal.js');
const R = require('../lancamentos_receber.js');

const CHAVE = Canal.b64u(nc.randomBytes(32)), TOPICO = 'hpp-' + Canal.b64u(nc.randomBytes(24));
const op = (o = {}) => ({ id: 'op-1', ticker: 'KLBN4', tipo: 'compra', data: '2026-12-15', qtd: 90, preco: 3.05, taxas: 0, criadoEm: '2026-12-15T12:00:00Z', ...o });
const msg = (b, chave = CHAVE) => Canal.cifrar({ v: 1, enviadoEm: '2026-12-21T12:00:00.000Z', ops: [], ...b }, chave);
const BASE = JSON.stringify({ lancamentosAplicados: ['op-0'], acoes: [{ ticker: 'KLBN4', qtd: 130, pm: 3.52 }], outros: [{ ticker: 'Caixa BTG', qtd: 1, investido: 100, saldo: 100 }] }, null, 2);
const cx = (valor, ts) => ({ valor, em: ts.slice(0, 10), ts });
const rodar = async (texto, ...msgs) => R.aplicar(texto, await R.juntar(msgs, CHAVE));

test('[CAN-01] ida e volta app <-> node, e interoperavel com node:crypto (AES-256-GCM)', async () => {
  const b = { v: 1, ops: [op({ ticker: 'Tesouro IPCA+ 2032' })], caixa: cx(267.28, '2026-12-21T12:00:00.000Z') };
  const m = await Canal.cifrar(b, CHAVE);
  assert.ok(!m.includes('Tesouro') && !m.includes('267'));
  assert.deepEqual(await Canal.decifrar(m, CHAVE), b);
  const [, iv, ct] = m.split('.'), bruto = Canal.deb64u(ct);
  const d = nc.createDecipheriv('aes-256-gcm', Canal.deb64u(CHAVE), Canal.deb64u(iv));
  d.setAuthTag(bruto.slice(-16));
  assert.deepEqual(JSON.parse(Buffer.concat([d.update(bruto.slice(0, -16)), d.final()]).toString('utf8')), b);
});
test('[CAN-02] mensagem invalida, adulterada ou de outra chave e ignorada', async () => {
  const boa = await msg({ ops: [op()] });
  const adulterada = boa.slice(0, -3) + (boa.endsWith('AAA') ? 'BBB' : 'AAA');
  const outra = await msg({ ops: [op({ id: 'op-x' })] }, Canal.b64u(nc.randomBytes(32)));
  const j = await R.juntar(['lixo', '', 'HPP1.a.b', adulterada, outra, boa], CHAVE);
  assert.equal(j.ignoradas, 5); assert.deepEqual(j.ops.map(o => o.id), ['op-1']);
  const ruim = await R.juntar([await msg({ ops: [op({ qtd: -1 }), op({ id: 'b', preco: 'x' }), null] })], CHAVE);
  assert.equal(ruim.ops.length, 0);
});
test('[CAN-03] merge: ops unidas por id, desfeitos removidos, ultimo caixa informado vence', async () => {
  const a = await msg({ ops: [op(), op({ id: 'op-2', qtd: 10 })], caixa: cx(50, '2026-12-21T13:00:00.000Z') });
  const b = await msg({ ops: [op(), op({ id: 'op-3', qtd: 1 })], cancelados: ['op-2'], caixa: cx(40, '2026-12-21T11:00:00.000Z') });
  const j = await R.juntar([a, b], CHAVE);
  assert.deepEqual(j.ops.map(o => o.id).sort(), ['op-1', 'op-3']); assert.equal(j.caixa.valor, 50);
});
test('[CAN-04] idempotente: aplicar de novo as mesmas mensagens nao muda nada', async () => {
  const m = await msg({ ops: [op()], caixa: cx(267.28, '2026-12-21T12:00:00.000Z') });
  const r1 = await rodar(BASE, m, m);
  const P = JSON.parse(r1.texto);
  assert.equal(P.acoes[0].qtd, 220); assert.equal(P.outros[0].saldo, 267.28); assert.deepEqual(P.lancamentosAplicados, ['op-0', 'op-1']);
  assert.deepEqual(r1.resumo, ['KLBN4 +90', 'caixa']);
  const r2 = await rodar(r1.texto, m);
  assert.equal(r2.texto, r1.texto); assert.deepEqual(r2.resumo, []);
});
test('[CAN-05] caixa antigo ainda no cache nao sobrescreve um caixa gravado depois pelo Comite', async () => {
  const m = await msg({ caixa: cx(200, '2026-12-21T12:00:00.000Z') });
  const comite = (await rodar(BASE, m)).texto.replace(/"saldo": 200/, '"saldo": 999');
  assert.equal((await rodar(comite, m)).texto, comite);
  const novo = await msg({ caixa: cx(10, '2026-12-22T12:00:00.000Z') });
  assert.equal(JSON.parse((await rodar(comite, m, novo)).texto).outros[0].saldo, 10);
});
test('[CAN-06] ativo nao cadastrado nao trava os demais e fica fora de lancamentosAplicados', async () => {
  const r = await rodar(BASE, await msg({ ops: [op(), op({ id: 'op-z', ticker: 'ZZZZ3' })] }));
  assert.deepEqual(r.falhas, ['ZZZZ3']); assert.deepEqual(JSON.parse(r.texto).lancamentosAplicados, ['op-0', 'op-1']);
});
test('[CAN-07] muitos lancamentos sao divididos em mensagens abaixo do limite do ntfy (4096)', async () => {
  const ops = Array.from({ length: 80 }, (_, i) => op({ id: 'op-1797723889874-' + i }));
  const enviados = [];
  await Canal.enviar({ enviadoEm: 'x', ops, cancelados: ['z'] }, { topico: TOPICO, chave: CHAVE }, async (url, o) => { assert.equal(url, 'https://ntfy.sh/' + TOPICO); enviados.push(o.body); return { ok: true }; });
  assert.ok(enviados.length > 1); for (const m of enviados) assert.ok(m.length < 4096);
  assert.equal((await R.juntar(enviados, CHAVE)).ops.length, 80);
});
test('[CAN-08] falha HTTP lanca (o app reenvia); receptor le o NDJSON do ntfy', async () => {
  await assert.rejects(Canal.enviar({ ops: [] }, { topico: TOPICO, chave: CHAVE }, async () => ({ ok: false, status: 429 })));
  const linhas = [{ event: 'open' }, { event: 'message', message: 'a' }, { event: 'keepalive' }].map(JSON.stringify).join('\n') + '\n{quebrado';
  assert.deepEqual(await R.baixar(TOPICO, async () => ({ ok: true, text: async () => linhas })), ['a']);
});
test('[CAN-09] link de pareamento: aceita o link inteiro ou o fragmento; rejeita o resto', () => {
  const esperado = { topico: TOPICO, chave: CHAVE };
  assert.deepEqual(Canal.lerPareamento(`https://pbpf1234-oss.github.io/holding-passos/#par=${TOPICO}.${CHAVE}`), esperado);
  assert.deepEqual(Canal.lerPareamento(`#par=${TOPICO}.${CHAVE} `), esperado);
  for (const ruim of ['', '#par=curto.' + CHAVE, `#par=${TOPICO}.abc`, TOPICO]) assert.equal(Canal.lerPareamento(ruim), null);
});
