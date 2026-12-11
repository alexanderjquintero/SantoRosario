const CACHE_NAME = 'rosario-gospa-v15';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './og-image.jpg'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  // Navegaciones: primero la red (así cada actualización de la app llega al
  // instante) y respaldo del caché para usarla sin conexión.
  if (req.mode === 'navigate' || req.destination === 'document') {
    e.respondWith(
      fetch(req).then(r => {
        try {
          const copy = r.clone();
          caches.open(CACHE_NAME).then(c => c.put('./index.html', copy));
        } catch (err) {}
        return r;
      }).catch(() => caches.match('./index.html').then(r => r || fetch(req)))
    );
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req).catch(() => {
    /* respaldo offline solo para recursos del propio origen;
       peticiones externas (YouTube, etc.) fallan de verdad sin conexión */
    if (req.url.indexOf(self.location.origin) === 0) return caches.match('./index.html');
    return Response.error();
  })));
});

/* Recordatorio diario — 9:00 pm hora de Venezuela */
const REM_TITULO = '9:00 pm — Tiempo de agradecer y rezar el Rosario';
const REM_OPTS = {
  body: 'No termines el día sin agradecer. Reza el Rosario de la Gospa — Comunidad MIR Venezuela.',
  tag: 'rosario-diario',
  vibrate: [350, 150, 350, 150, 650],
  data: { url: './index.html' }
};
let reminderTimer = null;
let reminderIcon = '';
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'arm-reminder') {
    clearTimeout(reminderTimer);
    if (d.icon) reminderIcon = d.icon;
    if (!d.at) return;
    reminderTimer = setTimeout(() => {
      self.registration.showNotification(REM_TITULO, Object.assign({}, REM_OPTS, { icon: reminderIcon })).catch(() => {});
    }, Math.max(0, d.at - Date.now()));
  }
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
self.addEventListener('periodicsync', e => {
  if (e.tag === 'rosario-reminder') {
    e.waitUntil(self.registration.showNotification(REM_TITULO, Object.assign({}, REM_OPTS, { icon: reminderIcon })).catch(() => {}));
  }
});
