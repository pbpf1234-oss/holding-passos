'use strict';
// Aviso do proprio app (Web Push): cifra RFC 8291, assinatura VAPID RFC 8292, pedido do aparelho e envio pelo robo de resultados.
const test = require('node:test');
const assert = require('node:assert');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const WP = require('../webpush.js');
const PI = require('../push_inscricao.js');
const Canal = require('../lanc_canal.js');

const hmac = (k, d) => crypto.createHmac('sha256', k).update(d).digest();
// aparelho de mentira: par de chaves do "navegador" e segredo de autenticacao
function aparelho(host = 'fcm.googleapis.com') {
  const ua = crypto.createECDH('prime256v1'); ua.generateKeys();
  const auth = crypto.randomBytes(16);
  return { ua, auth, sub: { endpoint: `https://${host}/fcm/send/${crypto.randomBytes(6).toString("hex")}`, keys: { p256dh: WP.b64u(ua.getPublicKey()), auth: WP.b64u(auth) } } };
}
// decifra como o navegador faria (RFC 8291), para conferir a ida
function decifrar(corpo, ap) {
  const sal = corpo.subarray(0, 16), idlen = corpo[20], as = corpo.subarray(21, 21 + idlen), ct = corpo.subarray(21 + idlen);
  const comum = ap.ua.computeSecret(as), uaPub = ap.ua.getPublicKey();
  const ikm = hmac(hmac(ap.auth, comum), Buffer.concat([Buffer.from('WebPush: info\0'), uaPub, as, Buffer.from([1])]));
  const prk = hmac(sal, ikm);
  const cek = hmac(prk, Buffer.from('Content-Encoding: aes128gcm\0\x01')).subarray(0, 16);
  const nonce = hmac(prk, Buffer.from('Content-Encoding: nonce\0\x01')).subarray(0, 12);
  const d = crypto.createDecipheriv('aes-128-gcm', cek, nonce); d.setAuthTag(ct.subarray(ct.length - 16));
  const claro = Buffer.concat([d.update(ct.subarray(0, ct.length - 16)), d.final()]);
  assert.strictEqual(claro[claro.length - 1], 2, 'delimitador de ultimo registro');
  return claro.subarray(0, claro.length - 1).toString();
}
function vapidTeste() {
  const k = crypto.createECDH('prime256v1'); k.generateKeys();
  return { pub: WP.b64u(k.getPublicKey()), priv: WP.b64u(k.getPrivateKey()) };
}
const chaveCanal = () => WP.b64u(crypto.randomBytes(32));

test('WP-01 cifra RFC 8291: o aparelho decifra a mensagem; cabecalho com rs 4096 e chave efemera de 65 bytes', () => {
  const ap = aparelho();
  const corpo = WP.cifrarMensagem('{"title":"Olá"}', ap.sub.keys.p256dh, ap.sub.keys.auth);
  assert.strictEqual(corpo.readUInt32BE(16), 4096);
  assert.strictEqual(corpo[20], 65);
  assert.strictEqual(decifrar(corpo, ap), '{"title":"Olá"}');
});

test('WP-02 VAPID: JWT ES256 confere com a chave publica, aud = origem do endpoint, validade 12 h', () => {
  const v = vapidTeste(), agora = 1_800_000_000;
  const h = WP.cabecalhoVapid('https://fcm.googleapis.com/fcm/send/x', v.pub, v.priv, 'https://exemplo.github.io/app/', agora);
  const m = /^vapid t=([^.]+)\.([^.]+)\.([^,]+), k=(.+)$/.exec(h); assert.ok(m);
  assert.strictEqual(m[4], v.pub);
  const carga = JSON.parse(WP.deb64u(m[2]).toString());
  assert.deepStrictEqual(carga, { aud: 'https://fcm.googleapis.com', exp: agora + 43200, sub: 'https://exemplo.github.io/app/' });
  const P = WP.deb64u(v.pub);
  const pubKey = crypto.createPublicKey({ format: 'jwk', key: { kty: 'EC', crv: 'P-256', x: WP.b64u(P.subarray(1, 33)), y: WP.b64u(P.subarray(33)) } });
  assert.ok(crypto.verify('sha256', Buffer.from(m[1] + '.' + m[2]), { key: pubKey, dsaEncoding: 'ieee-p1363' }, WP.deb64u(m[3])));
});

test('WP-03 inscricao: so https de servico de push conhecido e chaves do tamanho certo', () => {
  assert.ok(WP.inscricaoValida(aparelho().sub));
  assert.ok(WP.inscricaoValida(aparelho('web.push.apple.com').sub));
  assert.ok(!WP.inscricaoValida(aparelho('exemplo.com').sub));
  const s = aparelho().sub; s.endpoint = s.endpoint.replace('https', 'http'); assert.ok(!WP.inscricaoValida(s));
  const t = aparelho().sub; t.keys.auth = WP.b64u(crypto.randomBytes(8)); assert.ok(!WP.inscricaoValida(t));
});

test('WP-04 aviso longo e cortado para caber num registro (<= 3900 bytes de texto claro)', () => {
  const j = WP.montarAviso({ title: 'HGLG11', body: 'ação '.repeat(2000), tag: 'x', hash: '#resultado=x' });
  assert.ok(Buffer.byteLength(j) <= WP.MAX_CLARO);
  assert.ok(JSON.parse(j).body.endsWith('…'));
});

test('WP-05 envio: POST com aes128gcm, TTL e Authorization vapid; 410 = expirada; 500 = erro', async () => {
  const v = vapidTeste(), ap = aparelho(); let pedido;
  const f = status => async (url, o) => { pedido = { url, o }; return { status, ok: status < 300 }; };
  assert.strictEqual(await WP.enviar(ap.sub, { title: 'T', body: 'corpo' }, { pub: v.pub, priv: v.priv, sujeito: 'https://x.io/', fetchFn: f(201) }), 'enviado');
  assert.strictEqual(pedido.url, ap.sub.endpoint);
  assert.strictEqual(pedido.o.headers['Content-Encoding'], 'aes128gcm');
  assert.match(pedido.o.headers.Authorization, /^vapid t=/);
  assert.strictEqual(JSON.parse(decifrar(pedido.o.body, ap)).body, 'corpo');
  assert.strictEqual(await WP.enviar(ap.sub, { title: 'T' }, { pub: v.pub, priv: v.priv, sujeito: 'https://x.io/', fetchFn: f(410) }), 'expirada');
  await assert.rejects(WP.enviar(ap.sub, { title: 'T' }, { pub: v.pub, priv: v.priv, sujeito: 'https://x.io/', fetchFn: f(500) }));
});

test('WP-06 lista de aparelhos gravada cifrada: o endpoint nao aparece em texto claro e volta igual', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wp-')), arq = path.join(dir, 'push_inscricoes.json'), k = chaveCanal();
  const lista = [{ aparelho: 'aparelho01', sub: aparelho().sub, em: '2026-12-28T18:00:00.000Z' }];
  await WP.gravarInscricoes(arq, k, lista);
  const txt = fs.readFileSync(arq, 'utf8');
  assert.ok(!txt.includes('fcm.googleapis.com') && !txt.includes(lista[0].sub.keys.auth));
  assert.deepStrictEqual(await WP.lerInscricoes(arq, k), lista);
  await assert.rejects(WP.lerInscricoes(arq, chaveCanal()));
});

test('WP-07 pedido do aparelho: cifra do canal, acao valida, data recente; inscrever substitui o mesmo aparelho; cancelar tira', async () => {
  const ap = aparelho(), agora = Date.parse('2026-12-28T18:00:00Z');
  const base = { tipo: 'push', acao: 'inscrever', aparelho: 'aparelho01', em: '2026-12-28T17:59:00Z', sub: ap.sub };
  assert.ok(PI.pedidoValido(base, agora));
  assert.ok(!PI.pedidoValido({ ...base, em: '2026-12-20T00:00:00Z' }, agora));
  assert.ok(!PI.pedidoValido({ ...base, acao: 'apagar' }, agora));
  assert.ok(!PI.pedidoValido({ ...base, sub: aparelho('exemplo.com').sub }, agora));
  const l1 = PI.aplicarPedido([{ aparelho: 'aparelho01', sub: aparelho().sub, em: 'x' }, { aparelho: 'outro0001', sub: aparelho().sub, em: 'y' }], base);
  assert.strictEqual(l1.length, 2); assert.strictEqual(l1[0].sub.endpoint, ap.sub.endpoint);
  assert.deepStrictEqual(PI.aplicarPedido(l1, { ...base, acao: 'cancelar' }).map(x => x.aparelho), ['outro0001']);

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wp-')), arq = path.join(dir, 'p.json'), k = chaveCanal(), logs = [];
  const msg = await Canal.cifrar(base, k);
  assert.strictEqual(await PI.main({ PUSH_MSG: msg, LANC_KEY: k }, { arquivo: arq, agora, log: x => logs.push(x) }), 0);
  assert.strictEqual((await WP.lerInscricoes(arq, k)).length, 1);
  assert.ok(!logs.join('\n').includes('fcm.googleapis.com'), 'log publico sem endpoint');
  assert.strictEqual(await PI.main({ PUSH_MSG: await Canal.cifrar(base, chaveCanal()), LANC_KEY: k }, { arquivo: arq, agora, log: () => {} }), 1, 'outra chave = recusado');
});

test('WP-08 robo de resultados: sem chave VAPID nao liga; com chave e aparelho, entrega e tira o aparelho expirado', async () => {
  const R = require('../resultados.js');
  assert.strictEqual(await R.prepararPush({}, os.tmpdir(), () => {}, []), null);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wp-')), k = chaveCanal(), v = vapidTeste();
  const a1 = aparelho(), a2 = aparelho();
  await WP.gravarInscricoes(path.join(dir, 'push_inscricoes.json'), k, [{ aparelho: 'aparelho01', sub: a1.sub, em: 'x' }, { aparelho: 'aparelho02', sub: a2.sub, em: 'y' }]);
  const vistos = [], falhas = [];
  const fetchPush = async (url, o) => { vistos.push(o.body); return url === a2.sub.endpoint ? { status: 410, ok: false } : { status: 201, ok: true }; };
  const app = await R.prepararPush({ vapidPub: v.pub, vapidPriv: v.priv, lancKey: k, fetchPush }, dir, () => {}, falhas);
  assert.ok(app);
  const ok = await app.enviar({ titulo: 'HGLG11: relatório', corpo: 'Análise completa', it: { id: 'HGLG11-fii-2026-10' } });
  assert.strictEqual(ok, true);
  const aviso = JSON.parse(decifrar(vistos[0], a1));
  assert.deepStrictEqual(aviso, { title: 'HGLG11: relatório', body: 'Análise completa', tag: 'HGLG11-fii-2026-10', hash: '#resultado=HGLG11-fii-2026-10' });
  await app.fechar();
  assert.deepStrictEqual((await WP.lerInscricoes(path.join(dir, 'push_inscricoes.json'), k)).map(x => x.aparelho), ['aparelho01']);
  assert.deepStrictEqual(falhas, []);
});
