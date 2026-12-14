// ============================================================
// UI Modales — Mensajes de la Virgen, Tesoro, Formas de rezar
// ============================================================
import { state } from './config.js';

const $ = (id) => document.getElementById(id);

// -----------------------------------------------------------
// Cerrar todos los modales
// -----------------------------------------------------------
function cerrarTodosModales() {
  document.querySelectorAll('.modal-overlay').forEach((m) => {
    m.hidden = true;
  });
}

// -----------------------------------------------------------
// Modal: Mensajes de la Virgen
// -----------------------------------------------------------
function abrirMensajes() {
  const overlay = $('msg-overlay');
  const body = $('msg-body');
  const listBody = $('msg-list-body');
  const count = $('msg-count');
  if (!overlay || !body) return;

  cerrarTodosModales();
  overlay.hidden = false;

  import('./data/mensajes-completos.js').then(({ MENSAJE_FINAL, obtenerMensajeAleatorio }) => {
    const msg = obtenerMensajeAleatorio();
    if (msg && body) {
      body.hidden = false;
      $('msg-modal-title').textContent = 'Mensaje de la Reina de la Paz';
      $('msg-date').textContent = new Date(msg.d).toLocaleDateString('es-VE', {
        timeZone: 'America/Caracas',
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      $('msg-date').hidden = false;
      $('msg-text').textContent = msg.t;
      $('msg-text').hidden = false;
      $('msg-src').textContent = msg.w ? `· ${msg.w}` : '';
      $('msg-src').hidden = false;
    }
    if (listBody) listBody.hidden = true;
    if (count) count.hidden = true;
  }).catch((err) => {
    console.error('Error cargando mensajes:', err);
    if (body) body.textContent = 'No se pudieron cargar los mensajes.';
  });
}

// -----------------------------------------------------------
// Modal: Tesoro de oraciones
// -----------------------------------------------------------
function abrirTesoro() {
  const overlay = $('tesoro-overlay');
  const body = $('tesoro-body');
  if (!overlay || !body) return;

  cerrarTodosModales();
  overlay.hidden = false;

  import('./data/tesoro.js').then(({ TESORO }) => {
    body.innerHTML = '';
    TESORO.forEach((oracion) => {
      const item = document.createElement('details');
      item.className = 'tm-item';
      item.innerHTML = `
        <summary>${oracion.t}</summary>
        <div class="tm-content">${oracion.c.replace(/\n/g, '<br>')}</div>
        <div style="font-size:0.72rem;color:var(--ink-soft);margin-top:0.3rem;">${oracion.ref}</div>
      `;
      body.appendChild(item);
    });
  }).catch((err) => {
    console.error('Error cargando tesoro:', err);
    body.innerHTML = '<p>No se pudo cargar el tesoro de oraciones.</p>';
  });
}

// -----------------------------------------------------------
// Modal: Formas de rezar
// -----------------------------------------------------------
function abrirFormas() {
  const overlay = $('formas-overlay');
  const body = $('formas-body');
  if (!overlay || !body) return;

  cerrarTodosModales();
  overlay.hidden = false;

  import('./data/modos.js').then(({ MODOS }) => {
    body.innerHTML = '';
    Object.values(MODOS).forEach((modo) => {
      const item = document.createElement('div');
      item.className = 'modo-card';
      item.innerHTML = `
        <div class="modo-ic">${modo.icono}</div>
        <div class="modo-info">
          <div class="modo-n">${modo.nombre}</div>
          <div class="modo-d">${modo.sub}</div>
        </div>
      `;
      item.addEventListener('click', () => {
        state.modo = modo.id;
        const formasNombre = $('formas-nombre');
        const formasSub = $('formas-sub');
        if (formasNombre) formasNombre.textContent = modo.nombre;
        if (formasSub) formasSub.textContent = modo.sub;
        cerrarTodosModales();
      });
      body.appendChild(item);
    });
  }).catch((err) => {
    console.error('Error cargando formas:', err);
    body.innerHTML = '<p>No se pudieron cargar las formas de rezar.</p>';
  });
}

// -----------------------------------------------------------
// Conectar botones del menú
// -----------------------------------------------------------
function conectarBotonesModales() {
  const miMensajes = $('mi-mensajes');
  const miTesoro = $('mi-tesoro');
  const btnMensajes2 = $('btn-mensajes-2');
  const btnTesoro2 = $('btn-tesoro-2');
  const btnFormas = $('btn-formas');

  const closes = document.querySelectorAll('.mp-close');
  closes.forEach((c) => {
    c.addEventListener('click', cerrarTodosModales);
  });

  if (miMensajes) miMensajes.addEventListener('click', abrirMensajes);
  if (miTesoro) miTesoro.addEventListener('click', abrirTesoro);
  if (btnMensajes2) btnMensajes2.addEventListener('click', abrirMensajes);
  if (btnTesoro2) btnTesoro2.addEventListener('click', abrirTesoro);
  if (btnFormas) btnFormas.addEventListener('click', abrirFormas);

  // Cerrar al hacer clic fuera del modal
  document.querySelectorAll('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) cerrarTodosModales();
    });
  });
}

export { conectarBotonesModales, abrirMensajes, abrirTesoro, abrirFormas, cerrarTodosModales };
