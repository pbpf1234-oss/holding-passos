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
  async function decifrarObj(msg, chave) {
    try {
      const p = String(msg).split('.'); if (p.length !== 3 || p[0] !== 'HPP1') return null;
      const k = await importar(chave, 'decrypt');
      const claro = await C.subtle.decrypt({ name: 'AES-GCM', iv: deb64u(p[1]) }, k, deb64u(p[2]));
      const j = JSON.parse(new TextDecoder().decode(claro));
      return j && typeof j === 'object' ? j : null;
    } catch (e) { return null; }
  }
  // lancamentos: so objeto com lista de operacoes
  async function decifrar(msg, chave) { const j = await decifrarObj(msg, chave); return j && Array.isArray(j.ops) ? j : null; }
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

  // Envio pela API do GitHub (dono, 26/12/2026: "quero que seja automatico"; o ntfy.sh recusa POST do navegador).
  // Dispara a Action lancamentos.yml (workflow_dispatch) com as mensagens JA CIFRADAS na entrada "msgs".
  // Token: fine-grained do dono, so este repositorio, so "Actions: read and write"; fica no aparelho (cofre), nunca no codigo.
  const GH_REPO = 'pbpf1234-oss/holding-passos', GH_WF = 'lancamentos.yml', GH_MAX_CLARO = 30000, GH_MAX_ENTRADA = 65000;
  const tokenValido = t => /^github_pat_[A-Za-z0-9_]{40,255}$/.test(String(t || '').trim());
  async function dispararWorkflow(wf, inputs, token, fetchFn) {
    if (!tokenValido(token)) throw new Error('token invalido');
    const f = fetchFn || raiz.fetch.bind(raiz);
    const ac = typeof AbortController === 'function' ? new AbortController() : null;
    const t = ac && setTimeout(() => ac.abort(), 20000);
    try {
      const r = await f('https://api.github.com/repos/' + GH_REPO + '/actions/workflows/' + wf + '/dispatches', {
        method: 'POST', signal: ac ? ac.signal : undefined,
        headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + String(token).trim(), 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json' },
        body: JSON.stringify({ ref: 'main', inputs })
      });
      if (r.status !== 204 && !r.ok) { const e = new Error('GitHub HTTP ' + r.status); e.status = r.status; throw e; }
    } finally { if (t) clearTimeout(t); }
  }
  async function enviarGitHub(bloco, par, token, fetchFn) {
    if (!tokenValido(token)) throw new Error('token invalido');
    const msgs = []; for (const parte of partir(bloco, GH_MAX_CLARO)) msgs.push(await cifrar(parte, par.chave));
    const entrada = msgs.join('\n');
    if (entrada.length > GH_MAX_ENTRADA) throw new Error('lote grande demais para um disparo');
    return dispararWorkflow(GH_WF, { msgs: entrada }, token, fetchFn);
  }

  // Aviso do proprio app (Web Push). Chave PUBLICA do servidor (a privada so no secret VAPID_PRIVATE). Vazia = ainda nao gerada.
  const VAPID_PUB = 'BMlc-j01XkXecr6rcxGLgMqyWj8wDQW4GCjV0-09P2HpA_91PHq0HbnaPpAEfCZN1UVUAKY7dFA2wrUFHEudFC8';
  const PUSH_WF = 'push_inscricao.yml';
  // Pedido do aparelho (inscrever / cancelar / teste), cifrado com a chave do canal e entregue pela Action push_inscricao.yml
  async function pedirPush(pedido, chave, token, fetchFn) {
    const msg = await cifrar({ tipo: 'push', ...pedido }, chave);
    return dispararWorkflow(PUSH_WF, { msg }, token, fetchFn);
  }

  const api = { BASE, MAX_CLARO, GH_REPO, GH_WF, GH_MAX_CLARO, tokenValido, enviarGitHub, dispararWorkflow, VAPID_PUB, PUSH_WF, pedirPush, decifrarObj, IDENTIDADE, chaveLocal, identidadeConfere, b64u, deb64u, lerPareamento, cifrar, decifrar, partir, enviar };
  if (typeof module === 'object' && module.exports) module.exports = api; else raiz.LancCanal = api;
})(typeof self !== 'undefined' ? self : globalThis);
