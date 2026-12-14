// ============================================================
// Modos de rezar disponibles (carga lazy)
// ============================================================
export const MODOS = {
  gospa: {
    id: 'gospa',
    nombre: 'Rosario de la Gospa',
    sub: 'María Reina de la Paz · forma principal',
    icono: '📿',
    color: '#2d5a87',
    tipo: 'misterios',
    desc: 'La forma principal de esta app: Rosario de 5 decenas con los misterios del día, cierres de decena con Gloria, Madre de Gracia, ¡Oh, buen Jesús! y Reina de la Paz.',
    diferencias: 'Incluye la Oración de Fátima y las jaculatorias propias de Medjugorje en el cierre de cada decena.'
  },
  tradicional: {
    id: 'tradicional',
    nombre: 'Santo Rosario Tradicional',
    sub: 'La forma universal de la Iglesia',
    icono: '📿',
    color: '#7a5c2e',
    tipo: 'misterios',
    desc: 'El rosario clásico de la Iglesia: cinco decenas con los misterios del día, Salve y Letanías Lauretanas al terminar.',
    diferencias: 'Sin la Oración de Fátima ni las jaculatorias de Medjugorje en el cierre de cada decena: solo el Gloria. Al terminar, Salve y Letanías.'
  },
  extenso: {
    id: 'extenso',
    nombre: 'Rosario Extenso · 15 decenas',
    sub: 'El Rosario entero, de la cruz a la corona',
    icono: '🕯️',
    color: '#5a4a8a',
    tipo: 'misterios',
    desc: 'El Rosario completo de la tradición: Gozosos + Dolorosos + Gloriosos seguidos, las 150 Aves del Salterio de María, en una sola sesión.',
    diferencias: 'Se rezan los tres misterios tradicionales completos, decena tras decena (15 en total). Comienza en el crucifijo y al terminar, Salve, Letanías y Cordero de Dios.'
  },
  corto: {
    id: 'corto',
    nombre: 'Rosario Corto',
    sub: 'Cuando el tiempo alcanza para poco',
    icono: '⏱️',
    color: '#4a7a5c',
    tipo: 'misterios',
    desc: 'Una sola decena completa para los días apurados: Cruz, inicio, un misterio con 10 Avemarías y cierre con la Salve.',
    diferencias: 'Ideal para rezar en el bus, en una pausa o antes de dormir. Se reza la decena del misterio del día.'
  },
  nudos: {
    id: 'nudos',
    nombre: 'Nuestra Señora que Desata los Nudos',
    sub: 'María que desata los nudos de nuestra vida',
    icono: '🪢',
    color: '#5b7a9c',
    tipo: 'decenas',
    desc: 'Cinco decenas del rosario con la meditación de los nudos de la vida, terminando cada una con la oración a la Virgen Desatanudos.',
    diferencias: 'Cada decena: Padre Nuestro, 10 Avemarías, Gloria y la oración a la Virgen que desata los nudos. Basada en la novena de la Virgen Desatanudos.'
  },
  misericordia: {
    id: 'misericordia',
    nombre: 'Coronilla de la Divina Misericordia',
    sub: 'Jesús, en Ti confío',
    icono: '✝️',
    color: '#9c5b5b',
    tipo: 'decenas',
    desc: 'La coronilla que Jesús enseñó a Santa Faustina. Se reza con las cuentas del rosario, especialmente a las tres de la tarde.',
    diferencias: 'Cuenta grande: Padre Eterno. Cuentas pequeñas: «Por Su dolorosa Pasión…». Al final: Sangre y Agua.'
  },
  liberacion: {
    id: 'liberacion',
    nombre: 'Rosario de Liberación',
    sub: 'Si el Hijo los libera, serán realmente libres (Jn 8, 36)',
    icono: '🔑',
    color: '#6b5b9c',
    tipo: 'decenas',
    desc: 'Oración intercesora del P. Moisés Lárraga: se clama la Sangre de Cristo en cada cuenta pidiendo libertad de todo mal.',
    diferencias: 'Cuenta grande: «Si Jesús me libera…». Cuentas pequeñas: clamor de la Sangre de Cristo.'
  },
  sagrado_corazon: {
    id: 'sagrado_corazon',
    nombre: 'Coronilla al Sagrado Corazón de Jesús',
    sub: 'Corazón de Jesús, en Vos confío',
    icono: '❤️',
    color: '#a84545',
    tipo: 'decenas',
    desc: 'Cinco decenas honrando el amor del Corazón de Jesús, con el Alma de Cristo como apertura y la consagración como cierre.',
    diferencias: 'Inicio: Alma de Cristo. Cada decena: «Jesús, manso y humilde de Corazón…» + 10 × «Sagrado Corazón de Jesús: en Vos confío» + «Inmaculado Corazón de María…».'
  },
  nino_jesus: {
    id: 'nino_jesus',
    nombre: 'Coronilla del Santo Niño Jesús',
    sub: 'El Verbo se hizo carne y habitó entre nosotros',
    icono: '👶',
    color: '#c78a4a',
    tipo: 'especial',
    desc: 'Coronilla de los 12 misterios de la infancia de Jesús, del P. Juan del Rizzo: tres Padrenuestros y doce Avemarías.',
    diferencias: 'Tres veces «El Verbo se hizo carne…» con Padre Nuestro; luego los 12 misterios de la infancia, cada uno con su Avemaría.'
  },
  san_jose: {
    id: 'san_jose',
    nombre: 'Coronilla de San José',
    sub: 'Esposo de María, custodio de Jesús',
    icono: '🛠️',
    color: '#8a7a3a',
    tipo: 'decenas',
    desc: 'El rosario de San José: cada decena honra sus glorias con la invocación «José, hijo de David» y la alabanza a la Sagrada Familia.',
    diferencias: 'Cuentas pequeñas: oración a San José, hijo de David. Cierre de cada decena: «Alabado y bendito sea Jesús, María y José».'
  },
  siete_dolores: {
    id: 'siete_dolores',
    nombre: 'Rosario de los Siete Dolores',
    sub: 'Madre Dolorosa, ruega por nosotros',
    icono: '💔',
    color: '#7a3a4a',
    tipo: 'septenas',
    desc: 'Siete grupos de Padrenuestro y siete Avemarías meditando los dolores de María, pedido por la Virgen en Medjugorje para los viernes.',
    diferencias: 'Por cada dolor: Padre Nuestro + 7 Avemarías + Gloria. Al final: 3 Avemarías en honor de sus lágrimas, la Salve y la oración final.'
  },
  san_miguel: {
    id: 'san_miguel',
    nombre: 'Coronilla de San Miguel Arcángel',
    sub: '¿Quién como Dios?',
    icono: '⚔️',
    color: '#3a5a8a',
    tipo: 'coros',
    desc: 'Nueve grupos honrando a San Miguel y los nueve coros angélicos, un Padrenuestro y tres Avemarías por coro.',
    diferencias: 'Cada coro: invocación por la intercesión de San Miguel + Padre Nuestro + 3 Avemarías.'
  }
};
