// ============================================================================
// Service Worker — El Rosario de la Gospa (PWA optimizada para GitHub Pages)
// Estrategia tolerante: no falla la instalación si falta algún archivo opcional
// ============================================================================
const CACHE_NAME = 'rosario-gospa-v16';

const SHELL_URLs = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/config.js',
  './js/app.js',
  './js/rosario.js',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

const DATA_URLs = [
  './data/oraciones.js',
  './data/conjuntos.js',
  './data/mensajes.js',
  './data/tesoro.js',
  './data/modos.js'
];

// Archivos opcionales (se intentan cachear pero no fallan si no existen)
const OPTIONAL_URLs = [
  './icon-72.png',
  './icon-96.png',
  './icon-128.png',
  './icon-144.png',
  './icon-152.png',
  './icon-384.png',
  './icon-maskable-512.png',
  './og-image.jpg'
];

// Instalar: precache del shell (obligatorios) + opcionales (tolerantes)
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(SHELL_URLs).then(() => {
        // Intentar cachear opcionales, ignorar errores individuales
        const opcionales = OPTIONAL_URLs.map((url) => {
          return fetch(url).then((res) => {
            if (res.ok) return cache.put(url, res.clone());
          }).catch(() => { /* opcional no disponible, ignorar */ });
        });
        return Promise.all(opcionales);
      });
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
  const pathname = url.pathname;

  // 1. Navegación (HTML): red primero, caché como respaldo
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

  // 2. Archivos estáticos del shell: caché primero, red como respaldo
  const esShell = SHELL_URLs.some((u) => {
    const target = u.startsWith('./') ? u.slice(2) : u;
    return pathname === '/' + target || pathname.endsWith('/' + target);
  });
  if (esShell) {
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

  // 3. Datos (módulos JS de data/): red primero, caché como respaldo (offline)
  const esData = DATA_URLs.some((u) => {
    const target = u.startsWith('./') ? u.slice(2) : u;
    return pathname.endsWith(target);
  });
  if (esData) {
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

  // 4. Cualquier otro recurso (imágenes, audio, fuentes): caché primero
  e.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).catch(() => {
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
