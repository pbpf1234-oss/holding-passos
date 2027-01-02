'use strict';
const V = 'hpp-v105';
const SHELL = ['./', 'index.html', 'styles.css', 'proventos_regras.js', 'proventos_carteira.js', 'rentabilidade.js', 'imposto_renda.js', 'pdf_simples.js', 'lanc_canal.js', 'pagina_acao.js', 'conversa_release.js', 'indicadores.js', 'indicadores_ressalvas.json', 'app.js', 'motor_aporte.js', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/logo.svg', 'fonts/inter-latin-wght-normal.woff2'];
// Dados dos robôs: rede primeiro (sempre a versão mais nova), cópia em cache só para uso offline
const DADOS = { 'cotacoes.json': '/__cotacoes', 'carteira_dados.json': '/__carteira', 'proventos_eventos.json': '/__proveventos', 'resultados.json': '/__resultados', 'historico.json': '/__historico', 'exterior_composicao.json': '/__exterior', 'proventos_cadastro.json': '/__cadastro', 'perfis.json': '/__perfis', 'fii_indexadores.json': '/__fiiix', 'carteiras_recomendadas.json': '/__carteirasrec', 'oportunidade.json': '/__oportunidade' };
const ICON = 'icons/icon-192.png';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== 'hpp-data').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const dado = DADOS[u.pathname.split('/').pop()];
  if (dado) {
    e.respondWith(caches.open('hpp-data').then(c => fetch(r, { cache: 'no-store' })
      .then(res => { if (res.ok) c.put(dado, res.clone()); return res; })
      .catch(() => c.match(dado).then(hit => hit || Response.error()))));
    return;
  }
  // Código do app (html/js/css/json): rede primeiro com limite de 3,5 s, para a versão nova valer já na 1ª abertura
  // após o deploy (evita rodar a lógica antiga de avisos uma vez). Ícones: cache primeiro.
  const codigo = r.mode === 'navigate' || /(\.(html|js|css|json)|\/)$/.test(u.pathname);
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; });
    if (!hit) return net;
    if (!codigo) { net.catch(() => {}); return hit; }
    return Promise.race([net.catch(() => hit), new Promise(ok => setTimeout(() => ok(hit), 3500))]);
  }));
});

// Aviso do proprio app (Web Push com VAPID, enviado pelos robos do GitHub). Payload JSON: {title, body, tag, hash}.
// hash = onde abrir no app ao tocar (ex.: #resultado=<id>). Sem tag = cada push e uma notificacao propria.
// Cada aviso recebido fica guardado no aparelho (cache 'hpp-data' -> '/__avisos', os 40 mais novos) para o app abrir o texto inteiro ao tocar (dono, 29/12/2026).
async function guardarAviso(a) {
  try { const c = await caches.open('hpp-data'), l = await lerJSON(c, '/__avisos', []); const novo = [a, ...(Array.isArray(l) ? l : []).filter(x => x && x.id !== a.id)].slice(0, 40);
    await c.put('/__avisos', new Response(JSON.stringify(novo), { headers: { 'Content-Type': 'application/json' } })); } catch (x) { /* sem cache: o toque abre a aba Alertas */ }
}
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data && e.data.text() }; }
  const hash = /^#[A-Za-z0-9=%_.:-]{1,200}$/.test(d.hash || '') ? d.hash : '';
  const tag = String(d.tag || 'hpp-push-' + Date.now()).slice(0, 120), title = String(d.title || 'Holding Paulo Passos'), body = String(d.body || 'Nova atualização da Holding.');
  e.waitUntil(guardarAviso({ id: tag, t: title, d: body, hash, em: new Date().toISOString() }).then(() => self.registration.showNotification(title, {
    body, icon: ICON, badge: ICON, tag, data: { hash, aviso: tag }
  })));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const dd = e.notification.data || {}, hash = dd.aviso ? '#aviso=' + encodeURIComponent(dd.aviso) : (dd.hash || '');   // toque abre o aviso inteiro no app
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async cs => {
    if (cs.length) { const c = await cs[0].focus(); if (hash) (c || cs[0]).postMessage({ type: 'abrir', hash }); return; }
    return self.clients.openWindow('./' + hash);
  }));
});

// ── Registro de avisos já mostrados (compartilhado com o app via cache 'hpp-data' → '/__shown') ──
const diaBR = d => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(d).map(x => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}`;
};
async function lerJSON(c, k, d) { try { const r = await c.match(k); return r ? await r.json() : d; } catch (x) { return d; } }
function podar(o) { const lim = Date.now() - 45 * 864e5; for (const k of Object.keys(o)) if (!(o[k] > lim)) delete o[k]; return o; }
async function marcarMostrados(c, chaves) {
  const shown = await lerJSON(c, '/__shown', {}), o = shown && typeof shown === 'object' ? shown : {};
  for (const k of chaves) o[k] = Date.now();
  await c.put('/__shown', new Response(JSON.stringify(podar(o))));
}

// O app envia: {type:'alerts', v:2, itens:[{id, t, d, dia, unico}]} (só vale no dia "dia") e {type:'shown', key} (já notificado pelo app).
// Formato antigo (lista de textos, com "em N dias" congelado) é descartado.
self.addEventListener('message', e => {
  const m = e.data || {};
  if (m.type === 'alerts') {
    const itens = m.v === 2 && Array.isArray(m.itens) ? m.itens : [];
    e.waitUntil(caches.open('hpp-data').then(c => c.put('/__alerts', new Response(JSON.stringify(itens)))));
  } else if (m.type === 'shown' && typeof m.key === 'string') {
    e.waitUntil(caches.open('hpp-data').then(c => marcarMostrados(c, [m.key])));
  }
});
// Periodic Background Sync (Chrome Android, PWA instalado): mostra só itens do DIA de hoje (Brasília), cada chave uma vez.
// Lembrete de pagamento confirmado tem faixa própria; demais alertas: no máximo 3. Registra ANTES de mostrar.
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'hpp-check') return;
  e.waitUntil((async () => {
    const c = await caches.open('hpp-data'), hoje = diaBR(new Date());
    const itens = await lerJSON(c, '/__alerts', []), shown = await lerJSON(c, '/__shown', {}) || {};
    const pend = (Array.isArray(itens) ? itens : [])
      .filter(x => x && typeof x === 'object' && typeof x.id === 'string' && x.dia === hoje)
      .map(x => ({ ...x, k: x.unico ? x.id : x.id + '@' + hoje }))
      .filter(x => !shown[x.k]);
    const sel = [...pend.filter(x => x.unico), ...pend.filter(x => !x.unico).slice(0, 3)];
    if (!sel.length) return;
    await marcarMostrados(c, sel.map(x => x.k));
    for (const x of sel) { await guardarAviso({ id: x.id, t: String(x.t || 'Holding Paulo Passos'), d: String(x.d || ''), hash: '', em: new Date().toISOString() }); await self.registration.showNotification(String(x.t || 'Holding Paulo Passos'), { body: String(x.d || ''), icon: ICON, badge: ICON, tag: x.id, data: { aviso: x.id } }); }
  })());
});
