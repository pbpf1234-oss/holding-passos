'use strict';
// Canal cifrado dos lancamentos: app (navegador) <-> GitHub Action (node). Uma unica implementacao (WebCrypto) nos dois lados.
// Mensagem: HPP1.<iv base64url>.<cifra+tag base64url> (AES-GCM 256). Topico e chave NUNCA ficam no codigo: chegam pelo
// link de pareamento (app) e pelos secrets LANC_TOPIC / LANC_KEY (Action).
(function (raiz) {
  const C = (raiz.crypto && raiz.crypto.subtle) ? raiz.crypto : require('node:crypto').webcrypto;
  const BASE = 'https://ntfy.sh/';
  const MAX_CLARO = 2600; // o ntfy vira anexo acima de 4096 bytes; 2600 de texto claro da ~3500 cifrados

  // Impressao SHA-256 do par oficial do Comite ("topico.chave"). Publicar e seguro (o par tem mais de 256 bits aleatorios);
  // o app recusa qualquer outro link. Trocou os secrets = atualizar esta linha.
  const IDENTIDADE = '1-S78ZeulkieMHFsU0PV6vKIu02rqlNqargN_mHqfLw';

  const b64u = u8 => { let s = ''; for (const b of u8) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const deb64u = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

  // "#par=<topico>.<chave>" (ou o link inteiro colado) -> {topico, chave} | null
  function lerPareamento(texto) {
    const m = /#par=([A-Za-z0-9_-]{32,64})\.([A-Za-z0-9_-]{43})\s*$/.exec(String(texto || '').trim());
    return m ? { topico: m[1], chave: m[2] } : null;
  }
  const importar = (chave, uso) => C.subtle.importKey('raw', deb64u(chave), { name: 'AES-GCM' }, false, [uso]);
  // chave para o app guardar: CryptoKey nao exportavel
  const chaveLocal = chave => importar(chave, 'encrypt');
  async function identidadeConfere(par) {
    const d = await C.subtle.digest('SHA-256', new TextEncoder().encode(par.topico + '.' + par.chave));
    return b64u(new Uint8Array(d)) === api.IDENTIDADE;
  }
  async function cifrar(obj, chave) {
    const iv = C.getRandomValues(new Uint8Array(12));
    const k = typeof chave === 'string' ? await importar(chave, 'encrypt') : chave;
    const ct = await C.subtle.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(JSON.stringify(obj)));
    return 'HPP1.' + b64u(iv) + '.' + b64u(new Uint8Array(ct));
  }
  // null para qualquer mensagem malformada, adulterada ou de outra chave
  async function decifrar(msg, chave) {
    try {
      const p = String(msg).split('.'); if (p.length !== 3 || p[0] !== 'HPP1') return null;
      const k = await importar(chave, 'decrypt');
      const claro = await C.subtle.decrypt({ name: 'AES-GCM', iv: deb64u(p[1]) }, k, deb64u(p[2]));
      const j = JSON.parse(new TextDecoder().decode(claro));
      return j && typeof j === 'object' && Array.isArray(j.ops) ? j : null;
    } catch (e) { return null; }
  }
  // Divide o bloco (cancelamentos e operacoes) em partes que cabem numa mensagem. Cada parte leva lote/i/n:
  // o receptor so usa o lote quando todas as partes chegaram.
  function partir(bloco, max = MAX_CLARO) {
    const tam = o => new TextEncoder().encode(JSON.stringify(o)).length;
    const lote = b64u(C.getRandomValues(new Uint8Array(9)));
    const nova = () => ({ v: 2, lote, i: 999, n: 999, enviadoEm: bloco.enviadoEm, cancelados: [], ops: [] });
    const partes = [nova()];
    if (bloco.caixa) partes[0].caixa = bloco.caixa;
    const por = (campo, item) => {
      let p = partes[partes.length - 1]; p[campo].push(item);
      if (tam(p) <= max) return;
      p[campo].pop(); p = nova(); p[campo].push(item); partes.push(p);
      if (tam(p) > max) throw new Error('item grande demais para o canal');
    };
    for (const id of bloco.cancelados || []) por('cancelados', id);
    for (const o of bloco.ops || []) por('ops', o);
    partes.forEach((p, i) => { p.i = i; p.n = partes.length; });
    return partes;
  }
  // Publica o bloco no topico secreto. Lanca se qualquer parte falhar (o app tenta de novo depois).
  async function enviar(bloco, par, fetchFn) {
    const f = fetchFn || raiz.fetch.bind(raiz);
    for (const parte of partir(bloco)) {
      const ac = typeof AbortController === 'function' ? new AbortController() : null;
      const t = ac && setTimeout(() => ac.abort(), 15000);
      try {
        const r = await f(BASE + par.topico, { method: 'POST', body: await cifrar(parte, par.chave), signal: ac ? ac.signal : undefined });
        if (!r.ok) throw new Error('HTTP ' + r.status);
      } finally { if (t) clearTimeout(t); }
    }
  }

  const api = { BASE, MAX_CLARO, IDENTIDADE, chaveLocal, identidadeConfere, b64u, deb64u, lerPareamento, cifrar, decifrar, partir, enviar };
  if (typeof module === 'object' && module.exports) module.exports = api; else raiz.LancCanal = api;
})(typeof self !== 'undefined' ? self : globalThis);
