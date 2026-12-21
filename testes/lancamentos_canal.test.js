'use strict';
// Canal cifrado dos lancamentos (lanc_canal.js) e receptor da Action (lancamentos_receber.js). Sem rede.
const test = require('node:test');
const assert = require('node:assert/strict');
const nc = require('node:crypto');
const Canal = require('../lanc_canal.js');
const R = require('../lancamentos_receber.js');
const AL = require('../aplicar_lancamentos.js');

const CHAVE = Canal.b64u(nc.randomBytes(32)), TOPICO = 'hpp-' + Canal.b64u(nc.randomBytes(24));
const op = (o = {}) => ({ id: 'op-1', ticker: 'KLBN4', tipo: 'compra', data: '2026-12-15', qtd: 90, preco: 3.05, taxas: 0, criadoEm: '2026-12-15T12:00:00Z', ...o });
let nLote = 0;
const msg = (b, chave = CHAVE) => Canal.cifrar({ v: 2, lote: 'L' + (++nLote), i: 0, n: 1, enviadoEm: '2026-12-21T12:00:00.000Z', cancelados: [], ops: [], ...b }, chave);
const BASE = JSON.stringify({ lancamentosAplicados: ['op-0'], acoes: [{ ticker: 'KLBN4', qtd: 130, pm: 3.52 }], outros: [{ ticker: 'Caixa BTG', qtd: 1, investido: 100, saldo: 100 }] }, null, 2);
const cx = (valor, ts, o = {}) => ({ valor, em: ts.slice(0, 10), ts, base: 100, rev: 1, ap: 'celular', cid: 'cx-' + String(valor).replace('.', '_') + '-' + (o.ap || 'celular'), ...o });
const rodar = async (texto, rev, ...msgs) => R.aplicar(texto, await R.juntar(msgs, CHAVE), {}, rev);
const J = r => JSON.parse(r.texto);
const saldo = r => J(r).outros[0].saldo;
const comSaldo = (texto, v) => AL.aplicarCaixa(texto, { valor: v, em: '2026-12-21' }).texto; // escrita manual do Comite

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
test('[CAN-03] merge: ops unidas por id e desfeitos removidos', async () => {
  const a = await msg({ ops: [op(), op({ id: 'op-2', qtd: 10 })] });
  const b = await msg({ ops: [op(), op({ id: 'op-3', qtd: 1 })], cancelados: ['op-2'] });
  assert.deepEqual((await R.juntar([a, b], CHAVE)).ops.map(o => o.id).sort(), ['op-1', 'op-3']);
});
test('[CAN-04] idempotente: aplicar de novo as mesmas mensagens nao muda nada', async () => {
  const m = await msg({ ops: [op()], caixa: cx(267.28, '2026-12-21T12:00:00.000Z') });
  const r1 = await rodar(BASE, 1, m, m);
  assert.equal(J(r1).acoes[0].qtd, 220); assert.equal(saldo(r1), 267.28); assert.deepEqual(J(r1).lancamentosAplicados, ['op-0', 'op-1']);
  const r2 = await rodar(r1.texto, 2, m);
  assert.equal(r2.texto, r1.texto); assert.equal(r2.aplicados, 0);
});
// ── Lince Alta 2: desfazer duravel ──
test('[LIN-2a] compra + cancelamento nao aplica; a compra reapresentada sozinha depois continua recusada (130, nao 220)', async () => {
  const r1 = await rodar(BASE, 1, await msg({ ops: [op()] }), await msg({ cancelados: ['op-1'] }));
  assert.equal(J(r1).acoes[0].qtd, 130); assert.deepEqual(J(r1).lancamentosCancelados, ['op-1']); assert.equal(r1.cancelados, 1);
  const r2 = await rodar(r1.texto, 1, await msg({ ops: [op()] }));
  assert.equal(J(r2).acoes[0].qtd, 130); assert.equal(r2.texto, r1.texto);
  assert.equal(JSON.parse(AL.aplicarNoTexto(r1.texto, [op()]).texto).acoes[0].qtd, 130, 'copia manual tambem respeita');
});
test('[LIN-2b] cancelar o que ja foi aplicado pede conciliacao, nao reverte e nunca reaplica', async () => {
  const r1 = await rodar(BASE, 1, await msg({ ops: [op()] }));
  const r2 = await rodar(r1.texto, 1, await msg({ cancelados: ['op-1'] }));
  assert.equal(r2.conciliar, 1); assert.deepEqual(J(r2).lancamentosConciliar, ['op-1']); assert.equal(J(r2).acoes[0].qtd, 220);
  const r3 = await rodar(r2.texto, 1, await msg({ ops: [op()], cancelados: ['op-1'] }));
  assert.equal(r3.texto, r2.texto);
});
// ── Lince Alta 3: caixa com revisao de origem ──
test('[LIN-3a] saldo manual 999 gravado depois da mensagem: a mensagem atrasada de 200 nao grava', async () => {
  const m = await msg({ caixa: cx(200, '2026-12-21T12:00:00.000Z') });
  const r = await rodar(comSaldo(BASE, 999), 2, m);
  assert.equal(saldo(r), 999); assert.equal(r.conflitos, 1); assert.equal(J(r).caixaDecididos['cx-200-celular'], 'conflito');
  const volta = await rodar(comSaldo(r.texto, 100), 3, m); // o saldo voltar ao valor antigo nao ressuscita a mensagem
  assert.equal(saldo(volta), 100);
});
test('[LIN-3b] mesmo saldo mas revisao antiga (A-B-A): conflito', async () => {
  const r = await rodar(BASE, 3, await msg({ caixa: cx(200, '2026-12-21T12:00:00.000Z', { rev: 1 }) }));
  assert.equal(saldo(r), 100); assert.equal(r.conflitos, 1);
});
test('[LIN-3c] dois aparelhos com valores diferentes: bloqueia os dois, sem desempate pelo relogio', async () => {
  const r = await rodar(BASE, 1, await msg({ caixa: cx(50, '2026-12-21T13:00:00.000Z') }), await msg({ caixa: cx(40, '2030-01-01T00:00:00.000Z', { ap: 'tablet' }) }));
  assert.equal(saldo(r), 100); assert.equal(r.conflitos, 2);
});
test('[LIN-3d] o mesmo aparelho corrige o valor antes de ver a resposta: vale o ultimo; escrita do Comite no meio bloqueia', async () => {
  const r1 = await rodar(BASE, 1, await msg({ caixa: cx(50, '2026-12-21T13:00:00.000Z') }));
  const segundo = await msg({ caixa: cx(60, '2026-12-21T13:05:00.000Z') });
  assert.equal(saldo(await rodar(r1.texto, 2, segundo)), 60);
  const outraOrigem = await rodar(r1.texto, 2, await msg({ caixa: cx(70, '2026-12-21T13:06:00.000Z', { base: 1 }) }));
  assert.equal(saldo(outraOrigem), 50); assert.equal(outraOrigem.conflitos, 1);
  const r2 = await rodar(comSaldo(r1.texto, 999), 3, segundo);
  assert.equal(saldo(r2), 999); assert.equal(r2.conflitos, 1);
});
test('[LIN-3e] caixa sem revisao de origem (app antigo) e ignorado no canal e recusado na copia manual', async () => {
  const antigo = { valor: 5, em: '2026-12-21', ts: '2026-12-21T12:00:00.000Z' };
  assert.equal(saldo(await rodar(BASE, 1, await msg({ caixa: antigo }))), 100);
  assert.equal(AL.caixaComOrigem(AL.lerCaixa(JSON.stringify({ caixa: antigo, ops: [] }))), false);
  assert.equal(AL.caixaComOrigem(AL.lerCaixa(JSON.stringify({ caixa: cx(5, antigo.ts), ops: [] }))), true);
});
// ── Lince Media 4: lote com falha nao publica; log so com contagem ──
test('[LIN-4] ativo nao cadastrado: conta a falha e o main nao grava nada; workflow barra antes de publicar', async () => {
  const r = await rodar(BASE, 1, await msg({ ops: [op(), op({ id: 'op-z', ticker: 'ZZZZ3' })] }));
  assert.equal(r.falhas, 1);
  const fs = require('node:fs'), path = require('node:path');
  const src = fs.readFileSync(path.join(__dirname, '..', 'lancamentos_receber.js'), 'utf8');
  assert.match(src, /const mudou = !r\.falhas && /);
  const logs = src.slice(src.indexOf('async function main')).match(/console\.log\(.*/g).join('\n');
  assert.doesNotMatch(logs, /ticker|valor|cadastrados\.join/);
  const yml = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'lancamentos.yml'), 'utf8');
  assert.ok(yml.indexOf("'falhas=0\\b'") > 0 && yml.indexOf("'falhas=0\\b'") < yml.indexOf('git commit'));
  assert.match(yml, /\$LASTEXITCODE -ne 0 -or -not \(\$val -ccontains 'RESULTADO: ZERO DIVERGENCIAS'\)/);
  for (const c of ['git reset', 'git add', 'git diff', 'git commit']) assert.ok(yml.includes("Conferir '" + c + " falhou'"), c);
});
test('[CAN-07 / LIN-6] ops e cancelamentos sao divididos abaixo do limite; lote incompleto nao e usado', async () => {
  const ops = Array.from({ length: 80 }, (_, i) => op({ id: 'op-1797723889874-' + i }));
  for (const bloco of [{ ops, cancelados: ['z'] }, { ops: [], cancelados: Array.from({ length: 600 }, (_, i) => 'op-1797723889874-c' + i) }]) {
    const enviados = [];
    await Canal.enviar({ enviadoEm: '2026-12-21T12:00:00.000Z', ...bloco }, { topico: TOPICO, chave: CHAVE }, async (url, o) => { assert.equal(url, 'https://ntfy.sh/' + TOPICO); enviados.push(o.body); return { ok: true }; });
    assert.ok(enviados.length > 1); for (const m of enviados) assert.ok(m.length < 4096, 'parte com ' + m.length);
    const j = await R.juntar(enviados, CHAVE);
    assert.equal(j.ops.length, bloco.ops.length); assert.equal(j.cancelados.size, bloco.cancelados.length);
    const falta = await R.juntar(enviados.slice(0, -1), CHAVE);
    assert.equal(falta.ops.length + falta.cancelados.size, 0); assert.equal(falta.incompletos, 1);
  }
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
// ── Lince Alta 1 e Media 5: pareamento ──
test('[LIN-1] so o par oficial confere (impressao SHA-256 fixada); chave guardada nao e exportavel', async () => {
  const fixado = Canal.IDENTIDADE;
  try {
    assert.equal(await Canal.identidadeConfere({ topico: TOPICO, chave: CHAVE }), false, 'link de terceiro');
    Canal.IDENTIDADE = Canal.b64u(nc.createHash('sha256').update(TOPICO + '.' + CHAVE).digest());
    assert.equal(await Canal.identidadeConfere({ topico: TOPICO, chave: CHAVE }), true);
    assert.equal(await Canal.identidadeConfere({ topico: TOPICO, chave: Canal.b64u(nc.randomBytes(32)) }), false, 'troca so da chave');
  } finally { Canal.IDENTIDADE = fixado; }
  const k = await Canal.chaveLocal(CHAVE);
  assert.equal(k.extractable, false);
  assert.ok(await Canal.decifrar(await Canal.cifrar({ ops: [] }, k), CHAVE));
});
test('[LIN-1b] app: ativar passa pela identidade e pela confirmacao, sem mostrar chave nem topico', () => {
  const app = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'app.js'), 'utf8');
  const f = app.slice(app.indexOf('async function envParear'), app.indexOf('async function envDesconectar'));
  assert.ok(f.indexOf('identidadeConfere') < f.indexOf('sheet('));
  assert.ok(f.indexOf('sheet(') < f.indexOf('gravarLS(PAR_KEY'));
  assert.doesNotMatch(f.slice(f.indexOf('sheet('), f.indexOf('async function envAtivar')), /p\.topico|p\.chave \+|\+ p\./);
});

// ── Lince reteste 2 ──
test('[LIN-4b] compra valida + item invalido no mesmo lote: lote inteiro recusado, falha contada, nada gravado', async () => {
  const ruins = [op({ id: 'op-r', qtd: -1 }), op({ id: 'op-r', preco: 0 }), op({ id: 'op-r', ticker: 'ZZZZ3' }), op({ id: 'op-r', taxas: -5 }), null];
  for (const ruim of ruins) {
    const r = await rodar(BASE, 1, await msg({ ops: [op(), ruim] }));
    assert.equal(r.falhas, 1, JSON.stringify(ruim));
  }
  const caixaRuim = await rodar(BASE, 1, await msg({ ops: [op()], caixa: cx(-1, '2026-12-21T12:00:00.000Z') }));
  assert.equal(caixaRuim.falhas, 1); assert.equal(JSON.parse(caixaRuim.texto).acoes[0].qtd, 130);
  const desfeito = await rodar(BASE, 1, await msg({ ops: [op(), op({ id: 'op-r', qtd: -1 })] }), await msg({ cancelados: ['op-r'] }));
  assert.equal(desfeito.falhas, 0); assert.equal(JSON.parse(desfeito.texto).acoes[0].qtd, 220);
});
test('[LIN-4c] main: o caso do Lince nao grava o arquivo, mudou=0 e falhas=1', async () => {
  const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lin4-')), alvo = path.join(dir, 'premissas.json'), saida = path.join(dir, 'saida.txt');
  const m = await msg({ ops: [op(), op({ id: 'op-r', qtd: -1 })] });
  const antes = { f: global.fetch, env: { ...process.env }, argv: process.argv, log: console.log };
  try {
    fs.writeFileSync(alvo, BASE); fs.writeFileSync(saida, '');
    global.fetch = async () => ({ ok: true, text: async () => JSON.stringify({ event: 'message', message: m }) });
    Object.assign(process.env, { LANC_TOPIC: TOPICO, LANC_KEY: CHAVE, GITHUB_OUTPUT: saida }); delete process.env.LANC_MSG;
    process.argv = ['node', 'x', alvo]; console.log = () => {};
    assert.equal(await R.main(), 0);
    assert.equal(fs.readFileSync(alvo, 'utf8'), BASE);
    assert.equal(fs.readFileSync(saida, 'utf8'), 'mudou=0\nfalhas=1\n');
  } finally { global.fetch = antes.f; process.env = antes.env; process.argv = antes.argv; console.log = antes.log; }
});
// Executa o trecho de envio do app.js com o navegador simulado.
function appSimulado({ par = null, legado = null, envio = 'ok' } = {}) {
  const app = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'app.js'), 'utf8');
  const trecho = app.slice(app.indexOf('const PAR_KEY'), app.indexOf('─ INIT ─')).replace(/\/\/[^\n]*$/, '');
  const ls = new Map(), posts = [], toasts = [], S = { ops: [op()], lancCancel: [], settings: {}, envio: null };
  if (par) ls.set('hpp_par', JSON.stringify({ topico: TOPICO, confirmado: 'x' }));
  if (legado) ls.set('hpp_par', JSON.stringify(legado));
  const localStorage = { getItem: k => ls.get(k) ?? null, setItem: (k, v) => ls.set(k, v), removeItem: k => ls.delete(k) };
  const canal = { ...Canal, enviar: async b => { posts.push({ b, gravado: JSON.parse(ls.get('estado') || '{}') }); if (envio === 'falha') throw new Error('x'); } };
  const nada = () => {};
  const api = new Function('S', 'localStorage', 'LancCanal', 'toast', 'lerLS', 'gravarLS', 'KEY', 'save', 'changed', 'lancPend', 'lancRefazer', 'caixaDecisao', 'caixaInformado', '$$', 'confirm', 'renderTab', 'tab', 'lancCard', 'lancBind',
    trecho + '\ncofre = async () => "chave"; envPintar = () => {}; return { envEnviar, lancDesfazer, envDesconectar, envLimparLegado };')(
    S, localStorage, canal, t => toasts.push(t), k => { const v = ls.get(k); return v ? JSON.parse(v) : null; }, (k, v) => ls.set(k, JSON.stringify(v)), 'estado',
    () => ls.set('estado', JSON.stringify(S)), nada, () => S.ops.filter(o => !o.aplicado && !o.cancelando), nada, () => null, () => null, () => [], () => true, nada, 0, nada, nada);
  return { S, api, posts, toasts, ls };
}
test('[LIN-2c] marca "enviada" gravada antes do POST; enviar, desconectar e desfazer = cancelamento pendente, nunca desfeito', async () => {
  for (const envio of ['ok', 'falha']) {
    const a = appSimulado({ par: true, envio });
    await a.api.envEnviar();
    assert.equal(a.posts[0].gravado.ops[0].enviada, true, 'gravada antes do POST');
    await a.api.envDesconectar();
    assert.equal(a.S.ops[0].enviada, true);
    a.api.lancDesfazer(a.S.ops[0]);
    assert.equal(a.S.ops.length, 1); assert.equal(a.S.ops[0].cancelando, true); assert.deepEqual(a.S.lancCancel.map(c => c.id), ['op-1']);
    assert.match(a.toasts.at(-1), /^Cancelamento pendente/); assert.ok(!a.toasts.includes('Lançamento desfeito'));
  }
  const nunca = appSimulado();
  nunca.api.lancDesfazer(nunca.S.ops[0]);
  assert.equal(nunca.S.ops.length, 0); assert.equal(nunca.toasts.at(-1), 'Lançamento desfeito');
});
test('[LIN-5] chave legada no localStorage e apagada e o pendente conta como possivelmente enviado; par atual fica', () => {
  const a = appSimulado({ legado: { topico: TOPICO, chave: CHAVE } });
  a.api.envLimparLegado();
  assert.equal(a.ls.has('hpp_par'), false); assert.equal(a.S.ops[0].enviada, true);
  const b = appSimulado({ par: true }); b.api.envLimparLegado(); assert.equal(b.ls.has('hpp_par'), true);
});
