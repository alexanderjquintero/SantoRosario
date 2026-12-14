// ============================================================
// Audio — Voz guía y música de fondo (Web Speech API, offline)
// ============================================================
import { state } from './config.js';

let synth = null;
let vozActiva = null;
let reproduciendo = false;
let utteranceActual = null;

// -----------------------------------------------------------
// Inicializar síntesis de voz
// -----------------------------------------------------------
function initVoz() {
  if ('speechSynthesis' in window) {
    synth = window.speechSynthesis;
    // Seleccionar voz en español si está disponible
    const voces = synth.getVoices();
    const vozES = voces.find((v) => v.lang.startsWith('es')) || voces[0];
    if (vozES) vozActiva = vozES;
    console.log('Voz inicializada:', vozActiva ? vozActiva.name : 'ninguna');
  } else {
    console.warn('Web Speech API no soportada en este navegador');
  }
}

// Esperar a que las voces se carguen (asíncrono en algunos navegadores)
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    const voces = window.speechSynthesis.getVoices();
    const vozES = voces.find((v) => v.lang.startsWith('es')) || voces[0];
    if (vozES) vozActiva = vozES;
  };
}

// -----------------------------------------------------------
// Reproducir un texto con la voz guía
// -----------------------------------------------------------
function hablar(texto, onEnd = null) {
  if (!synth || !texto) return;

  // Cancelar cualquier reproducción previa
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(texto);
  utterance.lang = vozActiva ? vozActiva.lang : 'es-VE';
  utterance.voice = vozActiva;
  utterance.rate = state.wpm / 50; // 30 wpm = 0.6, 60 = 1.2, 250 = 5 (tope razonable)
  utterance.pitch = 1;
  utterance.volume = state.audioOn ? 1 : 0;

  if (onEnd) utterance.onend = onEnd;
  utterance.onend = () => {
    reproduciendo = false;
    if (onEnd) onEnd();
  };

  synth.speak(utterance);
  utteranceActual = utterance;
  reproduciendo = true;
}

function pausarVoz() {
  if (synth) synth.pause();
  reproduciendo = false;
}

function reanudarVoz() {
  if (synth) synth.resume();
  reproduciendo = true;
}

function detenerVoz() {
  if (synth) synth.cancel();
  reproduciendo = false;
}

// -----------------------------------------------------------
// Música de fondo — Acordes internos con AudioContext (offline)
// -----------------------------------------------------------
let audioCtx = null;
let gainNode = null;
let osciladores = [];

function initAudioContexto() {
  if (!audioCtx && 'AudioContext' in window) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
    gainNode = audioCtx.createGain();
    gainNode.connect(audioCtx.destination);
    gainNode.gain.value = state.audioOn ? 0.15 : 0;
  }
}

function tocarAcorde(tipo = 'mayor', duracion = 4) {
  if (!audioCtx) initAudioContexto();
  if (!audioCtx) return;

  const notas = {
    mayor: [523.25, 659.25, 783.99], // Do-Mi-Sol
    menor: [523.25, 622.25, 783.99], // Do-Mib-Sol
    suspenso: [523.25, 698.46, 783.99] // Do-Fa-Sol
  }[tipo] || notas.mayor;

  const ahora = audioCtx.currentTime;
  osciladores.forEach((o) => {
    try { o.stop(ahora + 0.5); } catch (e) {}
  });
  osciladores = [];

  notas.forEach((freq) => {
    const osc = audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ahora);
    osc.connect(gainNode);
    osc.start(ahora);
    osc.stop(ahora + duracion);
    osciladores.push(osc);
  });
}

function detenerMusica() {
  if (!audioCtx) return;
  const ahora = audioCtx.currentTime;
  osciladores.forEach((o) => {
    try { o.stop(ahora + 0.2); } catch (e) {}
  });
  osciladores = [];
}

// -----------------------------------------------------------
// Ajustes de velocidad y volumen
// -----------------------------------------------------------
function setVelocidad(wpm) {
  state.wpm = Math.max(30, Math.min(250, wpm));
}

function setVolumen(activo) {
  state.audioOn = activo;
  if (gainNode) {
    gainNode.gain.value = activo ? 0.15 : 0;
  }
}

// -----------------------------------------------------------
// Exportar
// -----------------------------------------------------------
export {
  initVoz,
  hablar,
  pausarVoz,
  reanudarVoz,
  detenerVoz,
  initAudioContexto,
  tocarAcorde,
  detenerMusica,
  setVelocidad,
  setVolumen,
  reproduciendo
};
