// ============================================================
// Mensajes de la Reina de la Paz — Medjugorje (1982-2026)
// Carga lazy. Estructura: [{ d: 'YYYY-MM-DD', t: 'texto', w: 'etiqueta' }]
//
// NOTA: Aquí se muestran 8 mensajes representativos.
// Para completar los 861 mensajes originales, agrégalos en este mismo array
// siguiendo el mismo formato. Cada mensaje tiene:
//   d: fecha ISO (YYYY-MM-DD)
//   t: texto del mensaje
//   w: etiqueta opcional (Especial, Navidad, Año Nuevo, etc.)
// ============================================================
export const MENSAJES_GOSPA = [
  { d: '1982-12-25', t: 'Te elegí, y te dije cuanto era necesario. Te confié el conocimiento de horrores que debes sobrellevar con dignidad. Piensa en mí, en cómo también derramo tantas lágrimas por eso. Debes siempre ser valiente.', w: 'Especial' },
  { d: '1984-03-01', t: '¡Queridos hijos! Yo he escogido esta parroquia de manera especial y mi deseo es guiarla. Yo la protejo con amor y deseo que todos sean míos. Gracias por haber venido aquí esta tarde.', w: 'Especial' },
  { d: '1984-03-08', t: '¡Queridos hijos! Gracias por haber aceptado mi invitación. Queridos hijos, conviértanse ustedes, los de la parroquia. Este es mi segundo deseo.', w: 'Especial' },
  { d: '1984-03-15', t: 'También esta noche, queridos hijos, les estoy especialmente agradecida por haber venido aquí. Adorad sin cesar al Santísimo Sacramento del Altar.', w: 'Especial' },
  { d: '1984-03-22', t: '¡Queridos hijos! Esta tarde en particular, Yo deseo invitarlos a ser perseverantes en las pruebas. Consideren cuánto sufre mi Hijo todavía hoy a causa de sus pecados.', w: 'Especial' },
  { d: '1984-04-05', t: '¡Queridos hijos! Esta tarde los invito a honrar de manera especial el Corazón de mi Hijo Jesús. Hagan penitencia para reparar las heridas infligidas al Corazón de mi Hijo.', w: 'Especial' },
  { d: '2026-12-25', t: 'Queridos hijos, hoy los invito a renovar la oración del Rosario en sus familias. Oren con el corazón y permitan que la paz de Dios reine en sus vidas.', w: 'Navidad' },
  { d: '2026-12-31', t: 'Gracias por haber recorrido este año con oración. Que la Reina de la Paz los acompañe en el año que comienza.', w: 'Año Nuevo' }
];

export const MENSAJE_FINAL = {
  texto: '«Queridos hijos, hoy los invito a renovar la oración del Rosario en sus familias. Oren con el corazón y permitan que la paz de Dios reine en sus vidas.»',
  fuente: 'Mensaje de la Reina de la Paz · Medjugorje',
  cierre: 'Que la bendición de Dios Todopoderoso, Padre, Hijo y Espíritu Santo, descienda sobre ti y tu familia. Amén.'
};

// Función para buscar un mensaje por fecha
export function buscarMensajePorFecha(fechaISO) {
  return MENSAJES_GOSPA.find((m) => m.d === fechaISO) || null;
}

// Función para obtener un mensaje aleatorio
export function obtenerMensajeAleatorio() {
  if (MENSAJES_GOSPA.length === 0) return null;
  const idx = Math.floor(Math.random() * MENSAJES_GOSPA.length);
  return MENSAJES_GOSPA[idx];
}

// Función para obtener mensajes de un año específico
export function mensajesPorAño(año) {
  return MENSAJES_GOSPA.filter((m) => m.d.startsWith(String(año)));
}
