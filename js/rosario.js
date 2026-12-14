// ============================================================
// Lógica del Rosario — Misterios, pasos y navegación
// Importa datos de los módulos de data/
// ============================================================
import { state, CONFIG } from './config.js';

const $ = (id) => document.getElementById(id);
const cardsContainer = $('cards');
const todayLine = $('today-line');
const btnFormas = $('btn-formas');
const formasNombre = $('formas-nombre');
const formasSub = $('formas-sub');

// -----------------------------------------------------------
// 1. Misterio del día (zona horaria Venezuela)
// -----------------------------------------------------------
function mostrarMisterioDelDia() {
  if (!todayLine) return;
  const ahora = new Date();
  const opciones = {
    timeZone: CONFIG.tz,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };
  const fechaVenezolana = ahora.toLocaleString('es-VE', opciones);
  todayLine.textContent = fechaVenezolana;

  const setKey = state.set || 'gospa'; // por defecto el conjunto actual
  // Se puede ampliar para elegir conjunto automático por día de semana
}

// -----------------------------------------------------------
// 2. Renderizar tarjetas de misterios del conjunto actual
// -----------------------------------------------------------
function renderizarMisterios(conjuntoKey = null) {
  if (!cardsContainer) return;
  cardsContainer.innerHTML = '';

  // Importar CONJUNTOS dinámicamente
  import('./data/conjuntos.js').then(({ CONJUNTOS }) => {
    const conjunto = CONJUNTOS[conjuntoKey || state.set || 'gozosos'];
    if (!conjunto) {
      cardsContainer.innerHTML = '<p>Conjunto no encontrado.</p>';
      return;
    }

    conjunto.misterios.forEach((misterio, idx) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="card-name">${misterio.nombre}</div>
        <div class="card-days">${conjunto.dias}</div>
        <div style="font-size:0.9rem;color:var(--ink-soft);margin-top:0.4rem;">${misterio.texto}</div>
      `;
      card.addEventListener('click', () => {
        state.pasoActual = 0;
        state.pasos = construirPasosMisterio(conjunto, idx);
        irARozario();
      });
      cardsContainer.appendChild(card);
    });
  }).catch(err => {
    console.error('Error cargando conjuntos:', err);
    cardsContainer.innerHTML = '<p>Error cargando misterios.</p>';
  });
}

// -----------------------------------------------------------
// 3. Construir pasos de un misterio (secuencia de oración)
// -----------------------------------------------------------
function construirPasosMisterio(conjunto, misterioIdx) {
  const pasos = [];
  const m = conjunto.misterios[misterioIdx];

  pasos.push({ tipo: 'oracion', texto: 'Señal de la Santa Cruz', titulo: 'Comenzamos' });
  pasos.push({ tipo: 'oracion', texto: 'Credo de los Apóstoles', titulo: 'Credo' });
  pasos.push({ tipo: 'oracion', texto: 'Padre Nuestro', titulo: 'Padrenuestro' });
  pasos.push({ tipo: 'oracion', texto: 'Ave María', titulo: 'Avemaría', repetir: 3 });
  pasos.push({ tipo: 'oracion', texto: 'Gloria', titulo: 'Gloria' });
  pasos.push({ tipo: 'misterio', texto: m.texto, titulo: m.nombre, cita: m.cita });
  pasos.push({ tipo: 'oracion', texto: 'Padre Nuestro', titulo: 'Padrenuestro' });
  pasos.push({ tipo: 'oracion', texto: 'Ave María', titulo: 'Avemaría', repetir: 10 });
  pasos.push({ tipo: 'oracion', texto: 'Gloria', titulo: 'Gloria' });
  pasos.push({ tipo: 'oracion', texto: 'Oración de Fátima', titulo: 'Fátima' });
  pasos.push({ tipo: 'oracion', texto: 'Santa María, Reina de la Paz', titulo: 'Reina de la Paz' });

  return pasos;
}

// -----------------------------------------------------------
// 4. Navegación de pantallas
// -----------------------------------------------------------
function irARozario() {
  const screenStart = $('screen-start');
  const screenPray = $('screen-pray');
  if (screenStart) screenStart.hidden = true;
  if (screenPray) screenPray.hidden = false;
  document.body.classList.add('praying');
  mostrarPasoActual();
}

// Corregir comilla rota arriba
function mostrarPasoActual() {
  const paso = state.pasos[state.pasoActual];
  if (!paso) {
    irAFinal();
    return;
  }

  const stepTag = $('step-tag');
  const stepTitle = $('step-title');
  const texto = $('guiada-texto');

  if (stepTag) stepTag.textContent = paso.titulo || 'Oración';
  if (stepTitle) stepTitle.textContent = paso.titulo || '—';
  if (texto) {
    if (paso.repetir) {
      texto.textContent = `${paso.texto}\n\n(Repetir ${paso.repetir} veces)`;
    } else {
      texto.textContent = paso.texto;
    }
  }

  const metaStep = $('meta-step');
  if (metaStep) {
    metaStep.textContent = `Paso ${state.pasoActual + 1} de ${state.pasos.length}`;
  }
}

function irAFinal() {
  const screenPray = $('screen-pray');
  const screenEnd = $('screen-end');
  if (screenPray) screenPray.hidden = true;
  if (screenEnd) screenEnd.hidden = false;
  document.body.classList.remove('praying');

  const stats = $('end-stats');
  if (stats) {
    stats.innerHTML = `
      <div class="stat"><b>${state.pasos.length}</b><span>pasos rezados</span></div>
      <div class="stat"><b>✅</b><span>Rosario completado</span></div>
    `;
  }

  // Registrar en historial
  state.historial.total += 1;
  const ahora = new Date();
  state.historial.ultima = ahora.toISOString();
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(state.historial));
  } catch (e) {}
}

function irAPasoAnterior() {
  if (state.pasoActual > 0) {
    state.pasoActual -= 1;
    mostrarPasoActual();
  }
}

function irAPasoSiguiente() {
  if (state.pasoActual < state.pasos.length - 1) {
    state.pasoActual += 1;
    mostrarPasoActual();
  }
}

// -----------------------------------------------------------
// 5. Formas de rezar (lista básica)
// -----------------------------------------------------------
function renderizarFormas() {
  if (!btnFormas) return;
  import('./data/modos.js').then(({ MODOS }) => {
    const modalBody = $('formas-body');
    if (!modalBody) return;
    modalBody.innerHTML = '';

    Object.values(MODOS).forEach(modo => {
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
        if (formasNombre) formasNombre.textContent = modo.nombre;
        if (formasSub) formasSub.textContent = modo.sub;
        const overlay = $('formas-overlay');
        if (overlay) overlay.hidden = true;
        renderizarMisterios(modo.id);
      });
      modalBody.appendChild(item);
    });
  }).catch(err => console.error('Error cargando modos:', err));
}

// -----------------------------------------------------------
// 6. Inicialización
// -----------------------------------------------------------
function initRosario() {
  mostrarMisterioDelDia();
  renderizarMisterios();
  renderizarFormas();

  // Botones de navegación del rezo
  const btnPrev = $('btn-prev');
  const btnNext = $('btn-next');
  if (btnPrev) btnPrev.addEventListener('click', irAPasoAnterior);
  if (btnNext) btnNext.addEventListener('click', irAPasoSiguiente);
}

export { initRosario, mostrarMisterioDelDia, renderizarMisterios, irARozario, irAPasoAnterior, irAPasoSiguiente };
