// ============================================================
// Configuración y constantes del sistema (extensible)
// ============================================================
export const CONFIG = {
  appName: 'El Rosario de la Gospa',
  version: '2026.12.14',
  tz: 'America/Caracas',
  reminderHour: 21,
  reminderMinute: 0,
  storageKey: 'rosario_historial',
  apiBase: './data'
};

// Caminos a los módulos de datos (cargados bajo demanda)
export const DATA_PATHS = {
  oraciones: './data/oraciones.js',
  conjuntos: './data/conjuntos.js',
  mensajes: './data/mensajes-completos.js',
  tesoro: './data/tesoro.js',
  modos: './data/modos.js'
};

// Estado global ligero
export const state = {
  modo: 'gospa',
  set: null,
  pasoActual: 0,
  pasos: [],
  voice: 'female',
  wpm: 60,
  dark: false,
  audioOn: false,
  historial: { total: 0, racha: 0, ultima: null }
};
