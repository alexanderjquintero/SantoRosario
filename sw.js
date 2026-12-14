/* Service Worker — Rosario de la Gospa (EDICIÓN MODULAR) v17
   - Navegaciones: primero la red (las actualizaciones llegan al instante),
     respaldo del caché para usar la app sin conexión.
   - Núcleo (html/css/js/iconos): precacheado en la instalación (~400 KB).
   - Voces e ilustraciones (assets/): se guardan en caché la PRIMERA vez que
     se usan (cache-first), para no descargar 4 MB antes de tiempo. */
const CACHE_NAME = 'rosario-gospa-modular-v19';
const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/estilos.css",
  "js/01-arranque.js",
  "js/02-datos-rezos.js",
  "js/03-datos-mensajes.js",
  "js/04-motor.js",
  "js/05-ilustraciones.js",
  "js/06-voces-1.js",
  "js/07-voces-2.js",
  "js/08-voces-3.js",
  "js/09-voces-4.js",
  "js/10-voces-5.js",
  "js/11-voces-6.js",
  "js/12-voces-7.js",
  "js/13-voces-8.js",
  "js/14-camandula.js",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  "./og-image.jpg",
  "./LEEME.txt",
  "./DESARROLLO.md"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  const mismoOrigen = url.origin === self.location.origin;
  // assets grandes (voces/imágenes): caché primero, se llenan al usarse
  if (mismoOrigen && (url.pathname.includes('/assets/audio/') || url.pathname.includes('/assets/img/'))) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(r2 => {
      try { const copy = r2.clone(); caches.open(CACHE_NAME).then(c => c.put(req, copy)); } catch (err) {}
      return r2;
    }).catch(() => Response.error())));
    return;
  }
  // navegaciones: red primero, caché de respaldo
  if (req.mode === 'navigate' || req.destination === 'document') {
    e.respondWith(
      fetch(req).then(r => {
        try { const copy = r.clone(); caches.open(CACHE_NAME).then(c => c.put('./index.html', copy)); } catch (err) {}
        return r;
      }).catch(() => caches.match('./index.html').then(r => r || fetch(req)))
    );
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req).catch(() => {
    if (mismoOrigen) return caches.match('./index.html');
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
