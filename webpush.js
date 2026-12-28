'use strict';
// Web Push (aviso do proprio app no celular), sem biblioteca de terceiros: so node:crypto.
// Padroes: RFC 8291 (cifra da mensagem, aes128gcm / RFC 8188) e RFC 8292 (VAPID: assinatura ES256 do servidor).
// Chave privada VAPID: so no secret VAPID_PRIVATE (32 bytes em base64url). A publica fica em lanc_canal.js (VAPID_PUB).
// Inscricoes dos aparelhos: push_inscricoes.json, cifrado com a chave do canal (LANC_KEY); o endpoint nunca vai em texto claro ao git.
const crypto = require('node:crypto');

const b64u = b => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const deb64u = t => Buffer.from(String(t).replace(/-/g, '+').replace(/_/g, '/'), 'base64');
const hmac = (chave, dado) => crypto.createHmac('sha256', chave).update(dado).digest();
const MAX_CLARO = 3900;   // registro unico de 4096 bytes: 86 de cabecalho + 16 do selo + 1 do delimitador
const HOSTS = /(^|\.)(fcm\.googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)$/;

function inscricaoValida(s) {
  try {
    if (!s || typeof s.endpoint !== 'string' || s.endpoint.length > 1000 || !s.keys) return false;
    const u = new URL(s.endpoint);
    if (u.protocol !== 'https:' || !HOSTS.test(u.hostname)) return false;
    const p = deb64u(s.keys.p256dh), a = deb64u(s.keys.auth);
    return p.length === 65 && p[0] === 4 && a.length === 16;
  } catch (e) { return false; }
}

// RFC 8291: mensagem cifrada para o aparelho (so ele decifra)
function cifrarMensagem(claro, p256dh, auth, opt = {}) {
  const ua = deb64u(p256dh), segredo = deb64u(auth);
  const ecdh = crypto.createECDH('prime256v1');
  if (opt.privEfemera) ecdh.setPrivateKey(opt.privEfemera); else ecdh.generateKeys();
  const as = ecdh.getPublicKey();
  const comum = ecdh.computeSecret(ua);
  const prkKey = hmac(segredo, comum);
  const ikm = hmac(prkKey, Buffer.concat([Buffer.from('WebPush: info\0'), ua, as, Buffer.from([1])]));
  const sal = opt.sal || crypto.randomBytes(16);
  const prk = hmac(sal, ikm);
  const cek = hmac(prk, Buffer.from('Content-Encoding: aes128gcm\0\x01')).subarray(0, 16);
  const nonce = hmac(prk, Buffer.from('Content-Encoding: nonce\0\x01')).subarray(0, 12);
  const c = crypto.createCipheriv('aes-128-gcm', cek, nonce);
  const corpo = Buffer.concat([c.update(Buffer.concat([Buffer.from(claro), Buffer.from([2])])), c.final(), c.getAuthTag()]);
  const rs = Buffer.alloc(4); rs.writeUInt32BE(4096);
  return Buffer.concat([sal, rs, Buffer.from([as.length]), as, corpo]);
}

// RFC 8292: cabecalho Authorization assinado com a chave privada do servidor
function cabecalhoVapid(endpoint, pub, priv, sujeito, agoraS = Math.floor(Date.now() / 1000)) {
  const P = deb64u(pub);
  if (P.length !== 65 || P[0] !== 4) throw new Error('chave publica VAPID invalida');
  const key = crypto.createPrivateKey({ format: 'jwk', key: { kty: 'EC', crv: 'P-256', d: b64u(deb64u(priv)), x: b64u(P.subarray(1, 33)), y: b64u(P.subarray(33)) } });
  const ini = b64u(JSON.stringify({ typ: 'JWT', alg: 'ES256' }));
  const carga = b64u(JSON.stringify({ aud: new URL(endpoint).origin, exp: agoraS + 12 * 3600, sub: sujeito }));
  const ass = crypto.sign('sha256', Buffer.from(ini + '.' + carga), { key, dsaEncoding: 'ieee-p1363' });
  return `vapid t=${ini}.${carga}.${b64u(ass)}, k=${pub}`;
}

// Monta o JSON do aviso e corta o corpo para caber num registro
function montarAviso({ title, body, tag, hash }) {
  const o = { title: String(title || 'Holding Paulo Passos').slice(0, 120), body: String(body || ''), tag: tag ? String(tag).slice(0, 80) : undefined, hash: hash ? String(hash).slice(0, 200) : undefined };
  while (Buffer.byteLength(JSON.stringify(o)) > MAX_CLARO) o.body = o.body.slice(0, Math.floor(o.body.length * 0.9)).replace(/\s+\S*$/, '') + '…';
  return JSON.stringify(o);
}

// Envia a um aparelho. Retorna 'enviado' | 'expirada' (404/410: o aparelho cancelou; tirar da lista). Lanca nos demais erros.
async function enviar(insc, aviso, { pub, priv, sujeito, fetchFn = globalThis.fetch, urgencia = 'high', ttl = 86400 } = {}) {
  if (!inscricaoValida(insc)) throw new Error('inscricao invalida');
  const corpo = cifrarMensagem(montarAviso(aviso), insc.keys.p256dh, insc.keys.auth);
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 15000);
  try {
    const r = await fetchFn(insc.endpoint, { method: 'POST', signal: ac.signal, body: corpo,
      headers: { Authorization: cabecalhoVapid(insc.endpoint, pub, priv, sujeito), TTL: String(ttl), Urgency: urgencia, 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream' } });
    if (r.status === 404 || r.status === 410) return 'expirada';
    if (!r.ok) throw new Error('push HTTP ' + r.status);
    return 'enviado';
  } finally { clearTimeout(t); }
}

// push_inscricoes.json = { v, atualizadoEm, n, cifrado: "HPP1..." } (lista [{aparelho, sub, em}] cifrada com LANC_KEY)
async function lerInscricoes(arquivo, chave) {
  const Canal = require('./lanc_canal.js'), fs = require('node:fs');
  if (!fs.existsSync(arquivo)) return [];
  const j = JSON.parse(fs.readFileSync(arquivo, 'utf8'));
  const l = await Canal.decifrarObj(j.cifrado, chave);
  if (!l || !Array.isArray(l.lista)) throw new Error('inscricoes ilegiveis (chave errada?)');
  return l.lista.filter(x => x && inscricaoValida(x.sub));
}
async function gravarInscricoes(arquivo, chave, lista, agoraISO = new Date().toISOString()) {
  const Canal = require('./lanc_canal.js'), fs = require('node:fs');
  const txt = JSON.stringify({ v: 1, atualizadoEm: agoraISO, n: lista.length, cifrado: await Canal.cifrar({ lista }, chave) }, null, 1) + '\n';
  fs.writeFileSync(arquivo + '.tmp', txt, 'utf8'); fs.renameSync(arquivo + '.tmp', arquivo);
}

module.exports = { b64u, deb64u, inscricaoValida, cifrarMensagem, cabecalhoVapid, montarAviso, enviar, lerInscricoes, gravarInscricoes, MAX_CLARO };
