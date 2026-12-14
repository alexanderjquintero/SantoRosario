// ============================================================
// Misterios por conjunto (carga lazy)
// ============================================================
export const CONJUNTOS = {
  gozosos: {
    nombre: 'Misterios Gozosos',
    dias: 'Lunes y Sábado',
    diasNum: [1, 6],
    sub: 'La alegría de la Encarnación',
    imgKey: 'gozosos',
    fallbackBg: '#3b6e9c',
    misterios: [
      { nombre: '1. La Encarnación del Hijo de Dios', texto: 'El ángel Gabriel anuncia a María que concebirá por obra del Espíritu Santo al Hijo del Altísimo, y ella responde con humildad: «Hágase en mí según tu palabra».', intencion: 'Pedimos la gracia de la humildad y la disponibilidad a la voluntad de Dios.', cita: 'Lc 1, 26-38' },
      { nombre: '2. La Visitación de Nuestra Señora a su prima Santa Isabel', texto: 'María se pone en camino con prontitud hacia la montaña para servir a su prima Isabel, llevando en su seno al Salvador.', intencion: 'Pedimos el amor fraterno y la alegría del servicio generoso.', cita: 'Lc 1, 39-56' },
      { nombre: '3. El Nacimiento del Hijo de Dios en Belén', texto: 'En la pobreza y el silencio de un portal en Belén, nace Jesús, la Luz del mundo, rodeado del amor de María y José.', intencion: 'Pedimos el espíritu de pobreza evangélica y el amor a la vida naciente.', cita: 'Lc 2, 1-20' },
      { nombre: '4. La Presentación de Jesús en el Templo', texto: 'María y José presentan al Niño Jesús en el Templo de Jerusalén, donde el anciano Simeón lo reconoce como luz para alumbrar a las naciones.', intencion: 'Pedimos la obediencia y pureza de corazón para ofrecer nuestra vida a Dios.', cita: 'Lc 2, 22-38' },
      { nombre: '5. El Niño Jesús perdido y hallado en el Templo', texto: 'Después de tres días de búsqueda angustiosa, María y José encuentran a Jesús en el Templo, sentado entre los maestros, ocupándose de las cosas de su Padre.', intencion: 'Pedimos buscar siempre a Jesús en la oración y en los sacramentos.', cita: 'Lc 2, 41-52' }
    ]
  },
  luminosos: {
    nombre: 'Misterios Luminosos',
    dias: 'Jueves',
    diasNum: [4],
    sub: 'La luz de la vida pública de Jesús',
    imgKey: 'luminosos',
    fallbackBg: '#b8912f',
    misterios: [
      { nombre: '1. El Bautismo de Jesús en el Jordán', texto: 'Al salir Jesús del agua, se abren los cielos, desciende el Espíritu Santo como paloma y se escucha la voz del Padre: «Este es mi Hijo amado».', intencion: 'Pedimos fidelidad a nuestras promesas bautismales.', cita: 'Mt 3, 13-17' },
      { nombre: '2. La Autorrevelación de Jesús en las bodas de Caná', texto: 'Por intercesión de María, que dice a los sirvientes «Haced lo que Él os diga», Jesús transforma el agua en vino bueno y manifiesta su gloria.', intencion: 'Pedimos confiar siempre en la intercesión maternal de María.', cita: 'Jn 2, 1-11' },
      { nombre: '3. El Anuncio del Reino de Dios invitando a la conversión', texto: 'Jesús recorre Galilea proclamando la Buena Nueva: «El tiempo se ha cumplido y el Reino de Dios está cerca; Convertíos y creed en el Evangelio».', intencion: 'Pedimos un corazón sincero abierto a la conversión diaria.', cita: 'Mc 1, 14-15' },
      { nombre: '4. La Transfiguración del Señor en el monte Tabor', texto: 'Ante Pedro, Santiago y Juan, el rostro de Jesús resplandece como el sol y sus vestidos se vuelven blancos como la luz.', intencion: 'Pedimos contemplar el rostro de Cristo en la oración.', cita: 'Mt 17, 1-8' },
      { nombre: '5. La Institución de la Eucaristía', texto: 'En la Última Cena, Jesús toma el pan y el cáliz, los bendice y se entrega como alimento de vida eterna por amor a nosotros.', intencion: 'Pedimos un amor profundo a Jesús Eucaristía.', cita: 'Mt 26, 26-29' }
    ]
  },
  dolorosos: {
    nombre: 'Misterios Dolorosos',
    dias: 'Martes y Viernes',
    diasNum: [2, 5],
    sub: 'El amor entregado en la Pasión',
    imgKey: 'dolorosos',
    fallbackBg: '#6b3e4e',
    misterios: [
      { nombre: '1. La Oración de Jesús en el Huerto de Getsemaní', texto: 'En la noche de su agonía, Jesús ora intensamente al Padre diciendo: «No se haga mi voluntad, sino la tuya».', intencion: 'Pedimos fortaleza en las pruebas y abandono en las manos del Padre.', cita: 'Lc 22, 39-46' },
      { nombre: '2. La Flagelación del Señor atado a la columna', texto: 'Jesús soporta en silencio los crueles azotes para sanar con sus llagas nuestros pecados.', intencion: 'Pedimos pureza y dominio propio.', cita: 'Jn 19, 1' },
      { nombre: '3. La Coronación de espinas', texto: 'Los soldados trenzan una corona de espinas y la clavan en la cabeza de Jesús, burlándose de su realeza eterna.', intencion: 'Pedimos vencer el orgullo y la soberbia.', cita: 'Mt 27, 27-31' },
      { nombre: '4. Jesús con la Cruz a cuestas camino del Calvario', texto: 'Cargando el peso de nuestros pecados, Jesús avanza hacia el Calvario y encuentra la mirada consoladora de su Madre.', intencion: 'Pedimos paciencia para llevar nuestra cruz de cada día.', cita: 'Jn 19, 17' },
      { nombre: '5. La Crucifixión y Muerte de Nuestro Señor', texto: 'Clavado en la cruz, Jesús perdona a quienes lo crucifican, nos entrega a María como Madre y entrega su espíritu al Padre.', intencion: 'Pedimos saber perdonar y amar hasta el extremo.', cita: 'Lc 23, 33-46' }
    ]
  },
  gloriosos: {
    nombre: 'Misterios Gloriosos',
    dias: 'Miércoles y Domingo',
    diasNum: [3, 0],
    sub: 'La victoria de Cristo y de María',
    imgKey: 'gloriosos',
    fallbackBg: '#2e6f5e',
    misterios: [
      { nombre: '1. La Resurrección del Hijo de Dios', texto: 'Al amanecer del primer día de la semana, Cristo vence la muerte y resucita glorioso, llenando de esperanza a toda la creación.', intencion: 'Pedimos una fe viva en Cristo Resucitado.', cita: 'Mt 28, 1-10' },
      { nombre: '2. La Ascensión del Señor a los Cielos', texto: 'Después de bendecir a sus discípulos y enviarlos a anunciar el Evangelio, Jesús sube al cielo y se sienta a la derecha del Padre.', intencion: 'Pedimos mantener nuestra esperanza puesta en los bienes del cielo.', cita: 'Hch 1, 6-11' },
      { nombre: '3. La Venida del Espíritu Santo en Pentecostés', texto: 'Reunidos en oración junto a María, los apóstoles reciben el fuego del Espíritu Santo que los impulsa a evangelizar el mundo.', intencion: 'Pedimos los dones y frutos del Espíritu Santo.', cita: 'Hch 2, 1-13' },
      { nombre: '4. La Asunción de la Santísima Virgen María al Cielo', texto: 'Terminado el curso de su vida terrena, la Madre de Dios es llevada en cuerpo y alma a la gloria celestial.', intencion: 'Pedimos la gracia de una buena muerte bajo el amparo de María.', cita: 'Cf. Ap 11, 19a; 12, 1' },
      { nombre: '5. La Coronación de María como Reina de todo lo creado', texto: 'En el cielo, María es coronada como Reina de los ángeles y de los santos, intercediendo sin cesar por todos sus hijos.', intencion: 'Pedimos perseverancia final y amor filial a la Reina de la Paz.', cita: 'Cf. Ap 12, 1' }
    ]
  }
};

export function conjuntoDeHoy() {
  const d = new Date().toLocaleString('es-VE', { timeZone: 'America/Caracas', weekday: 'long' });
  const mapa = { 'lunes': 1, 'martes': 2, 'miércoles': 3, 'jueves': 4, 'viernes': 5, 'sábado': 6, 'domingo': 0 };
  const num = mapa[d.toLowerCase()] ?? 0;
  for (const [k, v] of Object.entries(CONJUNTOS)) {
    if (v.diasNum.includes(num)) return k;
  }
  return 'gozosos';
}
