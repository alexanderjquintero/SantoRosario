// ============================================================
// Rosario Visual — Camándula SVG, pasos y navegación del rezo
// ============================================================
import { state, CONFIG } from './config.js';
import { hablar, detenerVoz } from './audio.js';

const $ = (id) => document.getElementById(id);
const rosarySVG = $('rosary-svg');
const prayerText = $('guiada-texto');
const stepTag = $('step-tag');
const stepTitle = $('step-title');
const metaStep = $('meta-step');
const metaDecada = $('meta-decada');
const metaBead = $('meta-bead');
const metaClock = $('meta-clock');
const pbBar = $('pb-bar');

let vozHabilitada = true;

// Estado del rosario en curso
let rosarioActivo = false;
let pasoActualIndex = 0;
let pasosRosario = [];
let intervaloReloj = null;

// -----------------------------------------------------------
// 1. Construir la camándula SVG (5 decenas + cuentas iniciales)
// -----------------------------------------------------------
function construirCamandula(modoKey = 'gospa') {
  if (!rosarySVG) return;

  // Limpiar SVG
  rosarySVG.innerHTML = '';

  const NS = 'http://www.w3.org/2000/svg';
  const cx = 320, cy = 300, r = 240;

  // Definiciones de gradientes y filtros
  const defs = document.createElementNS(NS, 'defs');
  const gradMadera = document.createElementNS(NS, 'linearGradient');
  gradMadera.setAttribute('id', 'gradMadera');
  gradMadera.innerHTML = '<stop offset="0%" stop-color="#d4b88a"/><stop offset="100%" stop-color="#8b5e3c"/>';
  const gradOro = document.createElementNS(NS, 'linearGradient');
  gradOro.setAttribute('id', 'gradOro');
  gradOro.innerHTML = '<stop offset="0%" stop-color="#f7e8a5"/><stop offset="100%" stop-color="#b8912f"/>';
  const gradPlata = document.createElementNS(NS, 'linearGradient');
  gradPlata.setAttribute('id', 'gradPlata');
  gradPlata.innerHTML = '<stop offset="0%" stop-color="#eef2f5"/><stop offset="100%" stop-color="#b7c4d1"/>';
  defs.appendChild(gradMadera);
  defs.appendChild(gradOro);
  defs.appendChild(gradPlata);
  rosarySVG.appendChild(defs);

  // Medalla central
  const medalla = document.createElementNS(NS, 'circle');
  medalla.setAttribute('cx', cx);
  medalla.setAttribute('cy', cy + 60);
  medalla.setAttribute('r', 45);
  medalla.setAttribute('fill', 'url(#gradPlata)');
  medalla.setAttribute('stroke', '#2d5a87');
  medalla.setAttribute('stroke-width', '3');
  medalla.setAttribute('id', 'medalla');
  medalla.setAttribute('class', 'cuenta cuenta-medalla');
  rosarySVG.appendChild(medalla);

  // Cruz inferior
  const cruz = document.createElementNS(NS, 'g');
  cruz.setAttribute('id', 'cruz');
  cruz.setAttribute('class', 'cuenta cuenta-cruz');
  const paloVertical = document.createElementNS(NS, 'rect');
  paloVertical.setAttribute('x', cx - 6);
  paloVertical.setAttribute('y', cy + 140);
  paloVertical.setAttribute('width', 12);
  paloVertical.setAttribute('height', 50);
  paloVertical.setAttribute('fill', 'url(#gradMadera)');
  const paloHorizontal = document.createElementNS(NS, 'rect');
  paloHorizontal.setAttribute('x', cx - 20);
  paloHorizontal.setAttribute('y', cy + 150);
  paloHorizontal.setAttribute('width', 40);
  paloHorizontal.setAttribute('height', 10);
  paloHorizontal.setAttribute('fill', 'url(#gradMadera)');
  cruz.appendChild(paloVertical);
  cruz.appendChild(paloHorizontal);
  rosarySVG.appendChild(cruz);

  // Cuentas del pendiente (entre cruz y medalla)
  const pendienteY = [cy + 115, cy + 95, cy + 75, cy + 55];
  const idsPendiente = ['p5', 'p4', 'p3', 'p2']; // de cruz hacia medalla
  idsPendiente.forEach((id, i) => {
    const cuenta = document.createElementNS(NS, 'circle');
    cuenta.setAttribute('cx', cx);
    cuenta.setAttribute('cy', pendienteY[i]);
    cuenta.setAttribute('r', 10);
    cuenta.setAttribute('fill', 'url(#gradMadera)');
    cuenta.setAttribute('stroke', '#5d4037');
    cuenta.setAttribute('stroke-width', '2');
    cuenta.setAttribute('id', id);
    cuenta.setAttribute('class', 'cuenta cuenta-pendiente');
    rosarySVG.appendChild(cuenta);
  });

  // Decenas (5 grupos de 10 cuentas + cuenta grande cada una)
  const cuentasPorDecena = 10;
  const anguloInicio = -90; // empezar arriba
  const separacionDecena = 72; // 360/5

  for (let d = 0; d < 5; d++) {
    const angDecena = anguloInicio + d * separacionDecena;
    const rad = (angDecena * Math.PI) / 180;
    const xCentro = cx + r * Math.cos(rad);
    const yCentro = cy + r * Math.sin(rad);

    // Cuenta grande (Padrenuestro)
    const grande = document.createElementNS(NS, 'circle');
    grande.setAttribute('cx', xCentro);
    grande.setAttribute('cy', yCentro);
    grande.setAttribute('r', 13);
    grande.setAttribute('fill', 'url(#gradOro)');
    grande.setAttribute('stroke', '#8a6919');
    grande.setAttribute('stroke-width', '2');
    grande.setAttribute('id', `d${d}b`);
    grande.setAttribute('class', 'cuenta cuenta-grande');
    rosarySVG.appendChild(grande);

    // 10 cuentas pequeñas
    const arcoDecena = 45; // grados de arco para las 10 cuentas
    for (let n = 0; n < cuentasPorDecena; n++) {
      const ang = angDecena - (arcoDecena / 2) + (n * (arcoDecena / (cuentasPorDecena - 1 || 1)));
      const radN = (ang * Math.PI) / 180;
      const x = cx + (r + 18) * Math.cos(radN);
      const y = cy + (r + 18) * Math.sin(radN);

      const chica = document.createElementNS(NS, 'circle');
      chica.setAttribute('cx', x);
      chica.setAttribute('cy', y);
      chica.setAttribute('r', 6);
      chica.setAttribute('fill', 'url(#gradMadera)');
      chica.setAttribute('stroke', '#5d4037');
      chica.setAttribute('stroke-width', '1.5');
      chica.setAttribute('id', `d${d}s${n}`);
      chica.setAttribute('class', 'cuenta cuenta-chica');
      rosarySVG.appendChild(chica);
    }

    // Cuenta de cierre (Gloria) después de las 10 avemarías
    const angCierre = angDecena + (arcoDecena / 2) + 8;
    const radC = (angCierre * Math.PI) / 180;
    const xC = cx + (r + 28) * Math.cos(radC);
    const yC = cy + (r + 28) * Math.sin(radC);

    const cierre = document.createElementNS(NS, 'circle');
    cierre.setAttribute('cx', xC);
    cierre.setAttribute('cy', yC);
    cierre.setAttribute('r', 5.5);
    cierre.setAttribute('fill', 'url(#gradOro)');
    cierre.setAttribute('stroke', '#8a6919');
    cierre.setAttribute('stroke-width', '2');
    cierre.setAttribute('id', `d${d}g`);
    cierre.setAttribute('class', 'cuenta cuenta-cierre');
    rosarySVG.appendChild(cierre);
  }

  // Hilo de la camándula (conecta todo)
  dibujarHilo();
}

function dibujarHilo() {
  // Simplificado: hilo que conecta la cruz con las cuentas del pendiente y la medalla
  const NS = 'http://www.w3.org/2000/svg';
  const hilo = document.createElementNS(NS, 'path');
  // De la cruz hacia arriba por las cuentas del pendiente hasta la medalla
  let d = `M 320 ${300 + 140} L 320 ${300 + 115} L 320 ${300 + 95} L 320 ${300 + 75} L 320 ${300 + 55} L 320 ${300 + 60}`;
  hilo.setAttribute('d', d);
  hilo.setAttribute('stroke', '#8b5e3c');
  hilo.setAttribute('stroke-width', '2');
  hilo.setAttribute('fill', 'none');
  hilo.setAttribute('class', 'hilo');
  // Insertar antes de las cuentas para que quede detrás
  rosarySVG.insertBefore(hilo, rosarySVG.firstChild.nextSibling);
}

// -----------------------------------------------------------
// 2. Resaltar cuenta activa en el SVG
// -----------------------------------------------------------
function resaltarCuenta(idCuenta) {
  // Quitar resaltado previo
  document.querySelectorAll('.cuenta.activa').forEach((c) => {
    c.classList.remove('activa');
    c.setAttribute('r', c.getAttribute('data-r-original') || c.getAttribute('r'));
  });

  if (!idCuenta) return;

  const cuenta = document.getElementById(idCuenta);
  if (cuenta) {
    cuenta.classList.add('activa');
    if (!cuenta.getAttribute('data-r-original')) {
      cuenta.setAttribute('data-r-original', cuenta.getAttribute('r'));
    }
    cuenta.setAttribute('r', parseFloat(cuenta.getAttribute('data-r-original')) + 3);
  }
}

// -----------------------------------------------------------
// 3. Construir pasos del rosario según el modo
// -----------------------------------------------------------
function construirPasosRosario(modoKey = 'gospa', conjuntoKey = null, misterioIdx = 0) {
  const pasos = [];

  // Inicio en la cruz
  pasos.push({
    tipo: 'oracion',
    titulo: 'Señal de la Santa Cruz',
    texto: 'Por la señal de la Santa Cruz, de nuestros enemigos líbranos, Señor, Dios nuestro.\nEn el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.',
    cuenta: 'cruz'
  });

  // Cuentas del pendiente (oraciones iniciales)
  pasos.push({
    tipo: 'oracion',
    titulo: 'Acto de Contrición',
    texto: 'Señor mío Jesucristo, Dios y Hombre verdadero... Amén.',
    cuenta: 'p5'
  });
  pasos.push({
    tipo: 'oracion',
    titulo: 'Credo de los Apóstoles',
    texto: 'Creo en Dios, Padre Todopoderoso... Amén.',
    cuenta: 'p4'
  });
  pasos.push({
    tipo: 'oracion',
    titulo: 'Ofrecimiento',
    texto: 'Señor, te ofrecemos este Santo Rosario...',
    cuenta: 'p3'
  });
  pasos.push({
    tipo: 'oracion',
    titulo: 'Oración por la Paz',
    texto: 'Oh Dios, Padre nuestro... concédenos un corazón nuevo...',
    cuenta: 'p2'
  });
  pasos.push({
    tipo: 'oracion',
    titulo: 'Consagración por Venezuela',
    texto: 'Virgen Santísima de Coromoto, Reina de la Paz...',
    cuenta: 'medalla'
  });

  // Decenas
  const decenas = modoKey === 'extenso' ? 15 : 5;
  const conjunto = (conjuntoKey && typeof window !== 'undefined') ? null : null; // se resuelve al renderizar

  for (let d = 0; d < decenas; d++) {
    // Anuncio del misterio (cuenta grande)
    pasos.push({
      tipo: 'misterio',
      titulo: `Decena ${d + 1} de ${decenas} · Anuncio`,
      texto: `Misterio ${d + 1}`,
      cuenta: `d${d}b`
    });

    // Padrenuestro
    pasos.push({
      tipo: 'oracion',
      titulo: 'Padre Nuestro',
      texto: 'Padre nuestro, que estás en el cielo... Amén.',
      cuenta: `d${d}b`
    });

    // 10 Avemarías
    for (let n = 0; n < 10; n++) {
      pasos.push({
        tipo: 'oracion',
        titulo: `Ave María ${n + 1} de 10`,
        texto: 'Dios te salve, María, llena eres de gracia... Amén.',
        cuenta: `d${d}s${n}`
      });
    }

    // Cierre: Gloria
    pasos.push({
      tipo: 'oracion',
      titulo: 'Gloria',
      texto: 'Gloria al Padre, y al Hijo, y al Espíritu Santo... Amén.',
      cuenta: `d${d}g`
    });

    // ¡Oh, buen Jesús! (Fátima)
    pasos.push({
      tipo: 'oracion',
      titulo: '¡Oh, buen Jesús!',
      texto: '¡Oh, Jesús mío!, perdona nuestros pecados... Amén.',
      cuenta: `d${d}g`
    });

    // Santa María, Reina de la Paz
    pasos.push({
      tipo: 'oracion',
      titulo: 'Santa María, Reina de la Paz',
      texto: 'Santa María, Reina de la Paz, ruega por nosotros y por el mundo entero.',
      cuenta: `d${d}g`
    });
  }

  // Final: Salve
  pasos.push({
    tipo: 'oracion',
    titulo: 'La Salve',
    texto: 'Dios te salve, Reina y Madre de misericordia... Amén.',
    cuenta: 'medalla'
  });

  return pasos;
}

// -----------------------------------------------------------
// 4. Iniciar el rezo
// -----------------------------------------------------------
function iniciarRosario(modoKey = 'gospa', conjuntoKey = null, misterioIdx = 0) {
  pasosRosario = construirPasosRosario(modoKey, conjuntoKey, misterioIdx);
  pasoActualIndex = 0;
  rosarioActivo = true;

  // Mostrar pantalla de rezo
  const screenStart = $('screen-start');
  const screenPray = $('screen-pray');
  if (screenStart) screenStart.hidden = true;
  if (screenPray) screenPray.hidden = false;
  document.body.classList.add('praying');

  // Construir camándula si no existe
  if (!document.getElementById('medalla')) {
    construirCamandula(modoKey);
  }

  mostrarPasoRosario(0);
  iniciarReloj();
}

function mostrarPasoRosario(index) {
  if (index < 0 || index >= pasosRosario.length) {
    finalizarRosario();
    return;
  }

  const paso = pasosRosario[index];

  // Actualizar texto de oración
  if (stepTag) stepTag.textContent = paso.titulo || 'Oración';
  if (stepTitle) stepTitle.textContent = paso.titulo || '—';
  if (prayerText) prayerText.textContent = paso.texto;

  // Actualizar contadores superiores
  if (metaStep) metaStep.textContent = `Paso ${index + 1} de ${pasosRosario.length}`;
  if (paso.cuenta) {
    resaltarCuenta(paso.cuenta);
  }

  // Progreso de la barra
  const progreso = ((index + 1) / pasosRosario.length) * 100;
  if (pbBar) pbBar.style.width = `${progreso}%`;

  // Actualizar meta de decena si corresponde
  if (metaDecada && paso.cuenta && paso.cuenta.includes('d')) {
    const d = paso.cuenta.match(/d(\d)/);
    if (d) {
      metaDecada.textContent = `Decena ${parseInt(d[1]) + 1} de ${pasosRosario.length >= 90 ? 15 : 5}`;
    }
  }

  // Voz guía automática
  if (vozHabilitada && paso.texto) {
    hablar(paso.texto);
  }
}

function iniciarReloj() {
  if (intervaloReloj) clearInterval(intervaloReloj);
  intervaloReloj = setInterval(() => {
    const ahora = new Date();
    const opciones = { timeZone: CONFIG.tz, hour: '2-digit', minute: '2-digit' };
    const hora = ahora.toLocaleString('es-VE', opciones);
    if (metaClock) metaClock.textContent = hora;
  }, 1000);
}

function pasarPasoSiguiente() {
  if (!rosarioActivo) return;
  pasoActualIndex++;
  mostrarPasoRosario(pasoActualIndex);
}

function pasarPasoAnterior() {
  if (!rosarioActivo || pasoActualIndex <= 0) return;
  pasoActualIndex--;
  mostrarPasoRosario(pasoActualIndex);
}

function finalizarRosario() {
  rosarioActivo = false;
  if (intervaloReloj) clearInterval(intervaloReloj);

  const screenPray = $('screen-pray');
  const screenEnd = $('screen-end');
  if (screenPray) screenPray.hidden = true;
  if (screenEnd) screenEnd.hidden = false;
  document.body.classList.remove('praying');

  // Guardar historial
  state.historial.total += 1;
  const ahora = new Date();
  state.historial.ultima = ahora.toISOString();
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(state.historial));
  } catch (e) {}
}

// -----------------------------------------------------------
// Control de voz guía
// -----------------------------------------------------------
export function setVozHabilitada(habilitada) {
  vozHabilitada = habilitada;
  if (!habilitada) {
    detenerVoz();
  }
}

// -----------------------------------------------------------
// 5. Exportar funciones
// -----------------------------------------------------------
export {
  iniciarRosario,
  mostrarPasoRosario,
  pasarPasoSiguiente,
  pasarPasoAnterior,
  finalizarRosario,
  resaltarCuenta,
  construirCamandula,
  setVozHabilitada
};
