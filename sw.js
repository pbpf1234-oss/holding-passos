'use strict';
const V = 'hpp-v14';
const SHELL = ['./', 'index.html', 'styles.css', 'app.js', 'motor_aporte.js', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== 'hpp-data').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// stale-while-revalidate para arquivos do prÃ³prio app
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // dados do ComitÃª/robÃ´: rede primeiro (sempre a versÃ£o mais nova), cache sÃ³ offline
  if (new URL(r.url).pathname.endsWith('cotacoes.json')) {
    e.respondWith(caches.open('hpp-data').then(c => fetch(r, { cache: 'no-store' }).then(res => { if (res.ok) c.put('/__cotacoes', res.clone()); return res; }).catch(() => c.match('/__cotacoes'))));
    return;
  }
  if (new URL(r.url).pathname.endsWith('carteira_dados.json')) {
    e.respondWith(caches.open('hpp-data').then(c => fetch(r, { cache: 'no-store' }).then(res => { if (res.ok) c.put('/__carteira', res.clone()); return res; }).catch(() => c.match('/__carteira'))));
    return;
  }
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
// Push real (exige servidor com VAPID). Payload JSON: {title, body}
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Holding Paulo Passos', {
    body: d.body || 'Nova atualizaÃ§Ã£o do Maestre.', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: d.tag || 'hpp-push'
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(cs => cs.length ? cs[0].focus() : self.clients.openWindow('./')));
});
// O app envia o resumo de alertas; usado pelo Periodic Background Sync (Chrome Android, PWA instalado)
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'alerts') {
    e.waitUntil(caches.open('hpp-data').then(c => c.put('/__alerts', new Response(JSON.stringify(e.data.alerts)))));
  }
});
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'hpp-check') return;
  e.waitUntil((async () => {
    const c = await caches.open('hpp-data'); const r = await c.match('/__alerts'); if (!r) return;
    const al = await r.json(); if (!al.length) return;
    await self.registration.showNotification('Holding Paulo Passos â€” ' + al.length + ' alerta(s)', {
      body: al.slice(0, 3).join('\n'), icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'hpp-periodic'
    });
  })());
});
