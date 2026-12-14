// ============================================================
// App principal — El Rosario de la Gospa (shell ligero)
// Integra: PWA, Service Worker, modo oscuro, red/offline,
// historial, y lógica del rezo (rosario-visual.js).
// ============================================================
import { CONFIG, state, DATA_PATHS } from './config.js';
import { initRosario } from './rosario.js';
import {
  iniciarRosario,
  pasarPasoSiguiente,
  pasarPasoAnterior,
  finalizarRosario
} from './rosario-visual.js';
import {
  initVoz,
  hablar,
  setVelocidad,
  setVolumen
} from './audio.js';
import { conectarBotonesModales } from './ui-modales.js';

const $ = (id) => document.getElementById(id);
const screenStart = $('screen-start');
const screenPray = $('screen-pray');
const screenEnd = $('screen-end');
const btnStart = $('btn-start');
const btnContinue = $('btn-continue');
const btnAgain = $('btn-again');
const btnPlay = $('btn-play');
const btnPrev = $('btn-prev');
const btnNext = $('btn-next');
const settingsFab = $('settings-fab');
const settingsPanel = $('settings-panel');
const pwaBanner = $('pwa-banner');
const pwaClose = $('pwa-close');
const offlineBadge = $('offline-badge');

// -----------------------------------------------------------
// PWA Install
// -----------------------------------------------------------
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (pwaBanner) pwaBanner.hidden = false;
});

if (pwaBanner) {
  pwaBanner.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        pwaBanner.hidden = true;
        deferredPrompt = null;
      }
    }
  });
}
if (pwaClose) {
  pwaClose.addEventListener('click', () => { pwaBanner.hidden = true; });
}

// -----------------------------------------------------------
// Service Worker
// -----------------------------------------------------------
async function registerSW() {
  if ('serviceWorker' in navigator) {
    try {
      await navigator.serviceWorker.register('./sw.js', { scope: './' });
      console.log('SW registrado');
    } catch (err) {
      console.error('Error SW:', err);
    }
  }
}

// -----------------------------------------------------------
// Red / Offline badge
// -----------------------------------------------------------
function updateNetworkBadge() {
  if (!offlineBadge) return;
  offlineBadge.textContent = navigator.onLine
    ? 'Listo · funciona sin internet'
    : 'Sin conexión · modo offline';
  offlineBadge.className = 'badge-status' + (navigator.onLine ? '' : ' offline');
}
window.addEventListener('online', updateNetworkBadge);
window.addEventListener('offline', updateNetworkBadge);

// -----------------------------------------------------------
// Navegación de pantallas
// -----------------------------------------------------------
function showScreen(id) {
  [screenStart, screenPray, screenEnd].forEach((s) => { if (s) s.hidden = true; });
  const target = $(id);
  if (target) target.hidden = false;
  document.body.classList.toggle('praying', id === 'screen-pray');
}

function goStart() {
  showScreen('screen-start');
  document.title = CONFIG.appName;
}

function goPray() {
  // Iniciar el rosario (modo gospa, conjunto gozosos por defecto)
  iniciarRosario('gospa', 'gozosos', 0);
}

function goEnd() {
  showScreen('screen-end');
  document.title = `${CONFIG.appName} — Completado`;
}

// -----------------------------------------------------------
// Controles de reproducción del rosario
// -----------------------------------------------------------
let isPlaying = false;
if (btnPlay) {
  btnPlay.addEventListener('click', () => {
    isPlaying = !isPlaying;
    btnPlay.textContent = isPlaying ? '⏸' : '▶';
    btnPlay.setAttribute('aria-label', isPlaying ? 'Pausar' : 'Reproducir');
  });
}

if (btnStart) btnStart.addEventListener('click', goPray);
if (btnAgain) btnAgain.addEventListener('click', goPray);
if (btnContinue) btnContinue.addEventListener('click', goPray);

// Navegación paso a paso dentro del rezo
if (btnPrev) btnPrev.addEventListener('click', pasarPasoAnterior);
if (btnNext) btnNext.addEventListener('click', pasarPasoSiguiente);

// -----------------------------------------------------------
// Ajustes panel
// -----------------------------------------------------------
if (settingsFab && settingsPanel) {
  settingsFab.addEventListener('click', () => {
    settingsPanel.hidden = !settingsPanel.hidden;
  });
}
const settingsClose = $('settings-close');
if (settingsClose) {
  settingsClose.addEventListener('click', () => { settingsPanel.hidden = true; });
}

// -----------------------------------------------------------
// Modo oscuro
// -----------------------------------------------------------
let dark = localStorage.getItem('rosario_dark') === 'true';
function applyDark() {
  document.body.classList.toggle('dark', dark);
  localStorage.setItem('rosario_dark', dark);
}
const miDark = $('mi-dark');
if (miDark) {
  miDark.addEventListener('click', () => { dark = !dark; applyDark(); });
}
applyDark();

// -----------------------------------------------------------
// Recordatorio 9:00 pm Venezuela
// -----------------------------------------------------------
function armReminder() {
  const reg = $('reminder-on');
  if (!reg || !('serviceWorker' in navigator)) return;
  const on = reg.checked;
  if (!on) {
    navigator.serviceWorker.ready.then((r) => r.active.postMessage({ type: 'arm-reminder', at: 0 }));
    return;
  }
  const now = new Date();
  const target = new Date(now);
  target.setHours(CONFIG.reminderHour, CONFIG.reminderMinute, 0, 0);
  if (target <= now) target.setDate(target.getDate() + 1);
  navigator.serviceWorker.ready.then((r) => {
    r.active.postMessage({ type: 'arm-reminder', at: target.getTime(), icon: './icon-192.png' });
  });
}
const reminderOn = $('reminder-on');
if (reminderOn) {
  reminderOn.addEventListener('change', armReminder);
}

// -----------------------------------------------------------
// Historial local
// -----------------------------------------------------------
function cargarHistorial() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    if (raw) state.historial = JSON.parse(raw);
  } catch (e) {}
}
function guardarHistorial() {
  try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(state.historial)); } catch (e) {}
}
cargarHistorial();

// -----------------------------------------------------------
// Carga lazy de módulos de datos
// -----------------------------------------------------------
const modulosCargados = new Set();
async function cargarModulo(nombre) {
  if (modulosCargados.has(nombre)) return;
  const path = DATA_PATHS[nombre];
  if (!path) return;
  try {
    await import(path);
    modulosCargados.add(nombre);
    console.log('Módulo cargado:', nombre);
  } catch (err) {
    console.error('Error módulo ' + nombre + ':', err);
  }
}

// -----------------------------------------------------------
// Inicialización
// -----------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  cargarModulo('oraciones');
  cargarModulo('conjuntos');
  cargarModulo('modos');
  registerSW();
  updateNetworkBadge();
  initRosario();
  initVoz();
  conectarBotonesModales();

  // Controles de velocidad (stepper del settings)
  const spdStepper = $('spd-stepper');
  const spdNum = $('spd-num');
  if (spdStepper && spdNum) {
    const btnMenos = spdStepper.querySelector('[data-dir="-1"]');
    const btnMas = spdStepper.querySelector('[data-dir="1"]');
    if (btnMenos) btnMenos.addEventListener('click', () => {
      setVelocidad(state.wpm - 10);
      spdNum.textContent = state.wpm;
    });
    if (btnMas) btnMas.addEventListener('click', () => {
      setVelocidad(state.wpm + 10);
      spdNum.textContent = state.wpm;
    });
  }

  // Control de voz (chips en settings)
  const voiceChips = $('voice-chips');
  if (voiceChips) {
    ['off', 'female'].forEach((v) => {
      const chip = document.createElement('button');
      chip.className = 'chip' + (v === 'female' ? ' chip-on' : '');
      chip.dataset.voice = v;
      chip.textContent = v === 'off' ? 'Sin voz' : 'Femenina';
      chip.addEventListener('click', () => {
        voiceChips.querySelectorAll('.chip').forEach((c) => c.classList.remove('chip-on'));
        chip.classList.add('chip-on');
        setVolumen(v !== 'off');
      });
      voiceChips.appendChild(chip);
    });
  }
});

export { showScreen, goPray, goEnd, state, CONFIG };
