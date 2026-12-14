// ============================================================================
// Service Worker — El Rosario de la Gospa (PWA optimizada para GitHub Pages)
// ============================================================================
const CACHE_NAME = 'rosario-gospa-v16';
const SHELL_URLs = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/app.js',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './og-image.jpg'
];
const DATA_URLs = [
  './data/oraciones.js',
  './data/conjuntos.js',
  './data/mensajes.js',
  './data/tesoro.js',
  './data/modos.js'
];

// Instalar: precache del shell (HTML, CSS, JS base, iconos)
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(SHELL_URLs);
    }).then(() => self.skipWaiting())
  );
});

// Activar: borra cachés viejas y toma control inmediato
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch: estrategia por tipo de recurso
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);

  // 1. Navegación (HTML): red primero, caché como respaldo (actualizaciones al instante en GitHub Pages)
  if (req.mode === 'navigate' || req.destination === 'document') {
    e.respondWith(
      fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put('./index.html', copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // 2. Archivos estáticos del shell (CSS, JS, imágenes del tema): caché primero
  if (SHELL_URLs.some((u) => url.pathname.endsWith(u.slice(1)) || url.pathname === u)) {
    e.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // 3. Datos (oraciones, mensajes, etc.): red primero, caché como respaldo (offline)
  if (DATA_URLs.some((u) => url.pathname.endsWith(u.slice(2)))) {
    e.respondWith(
      fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }

  // 4. Cualquier otro recurso (imágenes, audio, fuentes): caché primero, red si no hay
  e.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).catch(() => {
        // Offline y no está en caché: devuelve respaldo mínimo o error
        return new Response('Recurso no disponible sin conexión', { status: 503 });
      });
    })
  );
});

// ============================================================================
// Recordatorio diario — 9:00 pm hora de Venezuela (America/Caracas)
// ============================================================================
const REM_TITULO = '9:00 pm — Tiempo de agradecer y rezar el Rosario';
const REM_OPTS = {
  body: 'No termines el día sin agradecer. Reza el Rosario de la Gospa — Comunidad MIR Venezuela.',
  tag: 'rosario-diario',
  vibrate: [350, 150, 350, 150, 650],
  data: { url: './index.html' }
};
let reminderTimer = null;
let reminderIcon = '';

self.addEventListener('message', (e) => {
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

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
      for (const c of cs) {
        if ('focus' in c) return c.focus();
      }
      return self.clients.openWindow('./');
    })
  );
});

// Periodic Background Sync como respaldo para el recordatorio (Chrome/Edge)
self.addEventListener('periodicsync', (e) => {
  if (e.tag === 'rosario-reminder') {
    e.waitUntil(self.registration.showNotification(REM_TITULO, REM_OPTS).catch(() => {}));
  }
});
