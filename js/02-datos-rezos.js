const ORACIONES = {
  cruz: {
    titulo: 'Señal de la Santa Cruz',
    texto: 'Por la señal de la Santa Cruz, de nuestros enemigos líbranos, Señor, Dios nuestro.\nEn el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.'
  },
  contricion: {
    titulo: 'Acto de Contrición',
    texto: 'Señor mío Jesucristo, Dios y Hombre verdadero, Creador, Padre y Redentor mío;\npor ser Tú quien eres, Bondad infinita, y porque te amo sobre todas las cosas,\nme pesa de todo corazón haberte ofendido;\ntambién me pesa porque puedes castigarme con las penas del infierno.\nAyudado de tu divina gracia, propongo firmemente nunca más pecar, confesarme y cumplir la penitencia que me fuere impuesta. Amén.'
  },
  credo: {
    titulo: 'Credo de los Apóstoles',
    texto: 'Creo en Dios, Padre Todopoderoso, Creador del cielo y de la tierra.\nCreo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo,\nnació de Santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado,\ndescendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre Todopoderoso.\nDesde allí ha de venir a juzgar a vivos y muertos.\nCreo en el Espíritu Santo, la Santa Iglesia Católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.'
  },
  ofrecimiento: {
    titulo: 'Ofrecimiento del Rosario',
    nota: 'Unimos nuestras intenciones a las de la Reina de la Paz',
    texto: 'Señor, te ofrecemos este Santo Rosario por la paz del mundo entero, por la conversión de los pecadores, por la Santa Iglesia, por nuestras familias y por todas las intenciones del Inmaculado Corazón de María, Reina de la Paz.'
  },
  padre_nuestro: {
    titulo: 'Padre Nuestro',
    texto: 'Padre nuestro, que estás en el cielo, santificado sea tu Nombre;\nvenga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo.\nDanos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden;\nno nos dejes caer en la tentación, y líbranos del mal. Amén.',
    cita: 'Mt 6, 9-13'
  },
  ave_maria: {
    titulo: 'Ave María',
    texto: 'Dios te salve, María, llena eres de gracia; el Señor es contigo.\nBendita Tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús.\nSanta María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.',
    cita: 'Lc 1, 28.42'
  },
  gloria: {
    titulo: 'Gloria',
    texto: 'Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre, por los siglos de los siglos. Amén.',
    cita: 'Cf. Mt 28, 19; Ef 1, 17'
  },
  fatima: {
    titulo: 'Oración de Fátima',
    texto: '¡Oh, Jesús mío!, perdona nuestros pecados, líbranos del fuego del infierno, lleva al cielo a todas las almas, especialmente a las más necesitadas de tu divina misericordia. Amén.',
    cita: 'Nuestra Señora de Fátima · 1917'
  },
  madre_gracia: {
    titulo: 'Jaculatoria Mariana',
    texto: 'María, Madre de gracia, Madre de misericordia, en la vida y en la muerte ampáranos, gran Señora.'
  },
  reina_paz: {
    titulo: 'Reina de la Paz',
    texto: 'Santa María, Reina de la Paz, ruega por nosotros y por el mundo entero.'
  },
  salve: {
    titulo: 'La Salve',
    texto: 'Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve.\nA Ti llamamos los desterrados hijos de Eva; a Ti suspiramos, gimiendo y llorando, en este valle de lágrimas.\nEa, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre.\n¡Oh clementísima, oh piadosa, oh dulce siempre Virgen María!\nRuega por nosotros, Santa Madre de Dios, para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo. Amén.'
  },
  letanias: {
    titulo: 'Letanías Lauretanas',
    lineas: [
      { text: 'Señor, ten piedad de nosotros.' },
      { text: 'Cristo, ten piedad de nosotros.' },
      { text: 'Señor, ten piedad de nosotros.' },
      { text: 'Cristo, óyenos.' },
      { text: 'Cristo, escúchanos.' },
      { text: 'Dios Padre celestial, ten misericordia de nosotros.', resp: true },
      { text: 'Dios Hijo, Redentor del mundo, ten misericordia de nosotros.', resp: true },
      { text: 'Dios Espíritu Santo, ten misericordia de nosotros.', resp: true },
      { text: 'Santa Trinidad, un solo Dios, ten misericordia de nosotros.', resp: true },
      { text: 'Santa María, ruega por nosotros.', resp: true },
      { text: 'Santa Madre de Dios, ruega por nosotros.', resp: true },
      { text: 'Santa Virgen de las Vírgenes, ruega por nosotros.', resp: true },
      { text: 'Madre de Cristo, ruega por nosotros.', resp: true },
      { text: 'Madre de la Iglesia, ruega por nosotros.', resp: true },
      { text: 'Madre de la misericordia, ruega por nosotros.', resp: true },
      { text: 'Madre de la divina gracia, ruega por nosotros.', resp: true },
      { text: 'Madre de la esperanza, ruega por nosotros.', resp: true },
      { text: 'Madre purísima, ruega por nosotros.', resp: true },
      { text: 'Madre castísima, ruega por nosotros.', resp: true },
      { text: 'Madre siempre virgen, ruega por nosotros.', resp: true },
      { text: 'Madre inmaculada, ruega por nosotros.', resp: true },
      { text: 'Madre amable, ruega por nosotros.', resp: true },
      { text: 'Madre admirable, ruega por nosotros.', resp: true },
      { text: 'Madre del buen consejo, ruega por nosotros.', resp: true },
      { text: 'Madre del Creador, ruega por nosotros.', resp: true },
      { text: 'Madre del Salvador, ruega por nosotros.', resp: true },
      { text: 'Madre de Dios, ruega por nosotros.', resp: true },
      { text: 'Virgen prudentísima, ruega por nosotros.', resp: true },
      { text: 'Virgen digna de veneración, ruega por nosotros.', resp: true },
      { text: 'Virgen digna de alabanza, ruega por nosotros.', resp: true },
      { text: 'Virgen poderosa, ruega por nosotros.', resp: true },
      { text: 'Virgen clemente, ruega por nosotros.', resp: true },
      { text: 'Virgen fiel, ruega por nosotros.', resp: true },
      { text: 'Espejo de justicia, ruega por nosotros.', resp: true },
      { text: 'Trono de la sabiduría, ruega por nosotros.', resp: true },
      { text: 'Causa de nuestra alegría, ruega por nosotros.', resp: true },
      { text: 'Vaso espiritual, ruega por nosotros.', resp: true },
      { text: 'Vaso honorable, ruega por nosotros.', resp: true },
      { text: 'Vaso insigne de devoción, ruega por nosotros.', resp: true },
      { text: 'Rosa mística, ruega por nosotros.', resp: true },
      { text: 'Torre de David, ruega por nosotros.', resp: true },
      { text: 'Torre de marfil, ruega por nosotros.', resp: true },
      { text: 'Casa de oro, ruega por nosotros.', resp: true },
      { text: 'Arca de la alianza, ruega por nosotros.', resp: true },
      { text: 'Puerta del cielo, ruega por nosotros.', resp: true },
      { text: 'Estrella de la mañana, ruega por nosotros.', resp: true },
      { text: 'Salud de los enfermos, ruega por nosotros.', resp: true },
      { text: 'Refugio de los pecadores, ruega por nosotros.', resp: true },
      { text: 'Consoladora de los afligidos, ruega por nosotros.', resp: true },
      { text: 'Auxilio de los cristianos, ruega por nosotros.', resp: true },
      { text: 'Reina de los Ángeles, ruega por nosotros.', resp: true },
      { text: 'Reina de los Patriarcas, ruega por nosotros.', resp: true },
      { text: 'Reina de los Profetas, ruega por nosotros.', resp: true },
      { text: 'Reina de los Apóstoles, ruega por nosotros.', resp: true },
      { text: 'Reina de los Mártires, ruega por nosotros.', resp: true },
      { text: 'Reina de los Confesores, ruega por nosotros.', resp: true },
      { text: 'Reina de las Vírgenes, ruega por nosotros.', resp: true },
      { text: 'Reina de todos los Santos, ruega por nosotros.', resp: true },
      { text: 'Reina concebida sin pecado original, ruega por nosotros.', resp: true },
      { text: 'Reina asunta al Cielo, ruega por nosotros.', resp: true },
      { text: 'Reina del Santísimo Rosario, ruega por nosotros.', resp: true },
      { text: 'Reina de las familias, ruega por nosotros.', resp: true },
      { text: 'Reina de la Paz, ruega por nosotros.', resp: true }
    ]
  },
  letanias_cortas: {
    titulo: 'Letanías Lauretanas (versión corta)',
    lineas: [
      { text: 'Señor, ten piedad de nosotros.' },
      { text: 'Cristo, ten piedad de nosotros.' },
      { text: 'Señor, ten piedad de nosotros.' },
      { text: 'Cristo, óyenos.' },
      { text: 'Cristo, escúchanos.' },
      { text: 'Dios Padre celestial, ten misericordia de nosotros.', resp: true },
      { text: 'Dios Hijo, Redentor del mundo, ten misericordia de nosotros.', resp: true },
      { text: 'Dios Espíritu Santo, ten misericordia de nosotros.', resp: true },
      { text: 'Santa Trinidad, un solo Dios, ten misericordia de nosotros.', resp: true },
      { text: 'Santa María, ruega por nosotros.', resp: true },
      { text: 'Santa Madre de Dios, ruega por nosotros.', resp: true },
      { text: 'Madre de la Iglesia, ruega por nosotros.', resp: true },
      { text: 'Madre de la misericordia, ruega por nosotros.', resp: true },
      { text: 'Madre del Salvador, ruega por nosotros.', resp: true },
      { text: 'Virgen fiel, ruega por nosotros.', resp: true },
      { text: 'Rosa mística, ruega por nosotros.', resp: true },
      { text: 'Refugio de los pecadores, ruega por nosotros.', resp: true },
      { text: 'Auxilio de los cristianos, ruega por nosotros.', resp: true },
      { text: 'Reina de los Ángeles, ruega por nosotros.', resp: true },
      { text: 'Reina del Santísimo Rosario, ruega por nosotros.', resp: true },
      { text: 'Reina de las familias, ruega por nosotros.', resp: true },
      { text: 'Reina de la Paz, ruega por nosotros.', resp: true }
    ]
  },
  cordero: {
    titulo: 'Cordero de Dios y Oración Final',
    texto: 'Cordero de Dios, que quitas el pecado del mundo, perdónanos, Señor.\nCordero de Dios, que quitas el pecado del mundo, escúchanos, Señor.\nCordero de Dios, que quitas el pecado del mundo, ten misericordia de nosotros.\nTe rogamos nos concedas, Señor Dios nuestro, gozar de continua salud de alma y cuerpo, y por la gloriosa intercesión de la bienaventurada siempre Virgen María, vernos libres de las tristezas de la vida presente y disfrutar de las alegrías eternas. Por Cristo nuestro Señor. Amén.'
  },
  oracion_paz: {
    titulo: 'Oración por la Paz (Medjugorje)',
    texto: 'Oh Dios, Padre nuestro, Tú enviaste a tu Hijo Jesús para que fuera nuestra paz.\nPor intercesión de María, Reina de la Paz, concédenos un corazón nuevo capaz de perdonar, de amar y de construir la paz en nuestras familias y en toda la humanidad. Amén.'
  },
  venezuela: {
    titulo: 'Consagración por Venezuela',
    texto: 'Virgen Santísima de Coromoto, Reina de la Paz, mira con amor maternal a nuestra tierra venezolana.\nBendice nuestros hogares, fortalece nuestra fe, sana nuestras heridas y guíanos siempre hacia tu Hijo Jesús. Amén.'
  }
};

const CONJUNTOS = {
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

/* Fruto de cada misterio (información verificable): meditaciones tradicionales
   recogidas en la Carta Apostólica «Rosarium Virginis Mariae» (San Juan Pablo II, 2002). */
const FRUTOS_MISTERIOS = {
  gozosos: ['La humildad', 'La caridad y el amor al prójimo', 'La pobreza de espíritu', 'La obediencia', 'La búsqueda de Jesús'],
  luminosos: ['La apertura a la acción del Espíritu Santo', 'La capacidad de asombro y el espíritu de amabilidad', 'El anhelo de sinceridad y la conversión', 'El deseo de ser conformes a Cristo', 'El amor eucarístico'],
  dolorosos: ['La contrición', 'La pureza', 'El coraje moral', 'La paciencia', 'La perseverancia'],
  gloriosos: ['La fe', 'La esperanza', 'El amor a la Iglesia y los dones del Espíritu Santo', 'La devoción a María', 'La perseverancia final']
};

/* Fuente verificable de cada forma de rezar (se muestra en el modal al elegirla) */
const FUENTES_FORMAS = {
  tradicional: 'Santo Rosario de 5 decenas fijado por Pío V en la Constitución «Consueverunt Romani Pontifices» (1569); los misterios gozosos, dolorosos y gloriosos se reparten según el día de la semana, y los luminosos fueron añadidos por San Juan Pablo II en «Rosarium Virginis Mariae» (2002).',
  extenso: 'Rosario completo de 15 decenas, la forma antigua del «Salterio de María» dominico: 150 Aves Marías, una por salmo del salterio. El rosario de 5 decenas es su abreviación aprobada por Pío V (1569).',
  corto: 'Forma breve de la tradición popular: una sola decena completa con el misterio del día, para rezar en las pausas cortas.',
  nudos: 'Devoción de «María, Virgen que Desata los Nudos», de la pintura «Maria Knotenlöserin» (c. 1700, Augsburgo), difundida mundialmente y recomendada por el Papa Francisco.',
  misericordia: 'La coronilla que Jesús enseñó a Santa Faustina Kowalska, anotada en su «Diario» (n. 476 y 687); se reza con cuentas de rosario, especialmente a las 3 de la tarde.',
  liberacion: '«Rosario de Liberación» del sacerdote mexicano P. Moisés Lárraga: oración intercesora con el clamor de la Sangre de Cristo.',
  sagrado_corazon: 'Devoción al Sagrado Corazón de Jesús difundida tras las apariciones a Santa Margarita María de Alacoque (siglo XVII), con la consagración al Inmaculado Corazón de María.',
  nino_jesus: 'Coronilla del Santo Niño Jesús de 12 misterios de la infancia, del P. Juan del Rizzo (Colombia).',
  san_jose: 'Rosario a San José de la tradición; el Año de San José fue convocado por el Papa Francisco con la Carta Apostólica «Patris corde» (8 de diciembre de 2020).',
  siete_dolores: 'Rosario de los Siete Dolores de la Orden de los Servitas, aprobado por Benedicto XIII (1727); la Reina de la Paz lo recomienda rezar los viernes en Medjugorje.',
  san_miguel: 'Coronilla de San Miguel según la tradición recogida de la sierva de Dios Antonia d\'Astonac, aprobada por Pío IX (1851).'
};

/* Tesoro de oraciones: contenidos adicionales consultables */
const TESORO = [
  { t: 'Oración a la Reina de la Paz', c: 'Reina de la Paz, Madre de misericordia, te presentamos nuestras vidas, nuestras familias y el mundo entero.\nIntercede por nosotros ante tu Hijo Jesús, para que la paz que el mundo no puede dar reinen en nuestros corazones.\nAyúdanos a ser constructores de paz con la oración, el ayuno y la conversión. Amén.', ref: 'Devoción de Medjugorje' },
  { t: 'Ven, Espíritu Santo', c: 'Ven, Espíritu Santo, llena los corazones de tus fieles\ny enciende en ellos el fuego de tu amor.\nEnvía, Señor, tu Espíritu y todo será creado,\ny renovarás la faz de la tierra.\nOremos: Oh Dios, que has instruido los corazones de tus fieles con la luz del Espíritu Santo, concédenos que, guiados por el mismo Espíritu, sintamos con rectitud y gocemos siempre de su consuelo. Por Cristo nuestro Señor. Amén.', ref: 'Secuencia de Pentecostés (breve)' },
  { t: 'Consagración al Inmaculado Corazón de María', c: 'María, Madre mía, yo me consagro a tu Inmaculado Corazón\ny te ofrezco mi cuerpo, mi alma y mi vida.\nDispón de mí y de todo lo que tengo para la mayor gloria de Dios,\nla salvación de las almas y el triunfo de tu Corazón Inmaculado.\nSé, Madre, mi refugio y mi camino hacia Jesús. Amén.', ref: 'Devoción mariana tradicional' },
  { t: 'Ángelus (rezo del mediodía)', c: 'El Ángel del Señor anunció a María.\nY concibió por obra del Espíritu Santo.\nDios te salve, María…\nHe aquí la esclava del Señor.\nHágase en mí según tu palabra.\nDios te salve, María…\nY el Verbo se hizo carne.\nY habitó entre nosotros.\nDios te salve, María…\nRuega por nosotros, Santa Madre de Dios,\npara que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo.\nOremos: Infunde, Señor, tu gracia en nuestras almas, para que, los que hemos conocido por el anuncio del Ángel la Encarnación de tu Hijo Jesucristo, lleguemos por su Pasión y su Cruz a la gloria de la Resurrección. Por el mismo Jesucristo nuestro Señor. Amén.', ref: 'Lc 1, 26.38; Jn 1, 14' },
  { t: 'Oración por los enfermos', c: 'Señor Jesús, que pasaste por el mundo haciendo el bien y sanando toda enfermedad,\nmira con amor a nuestros hermanos enfermos.\nQue tu poder sanador llegue a su cuerpo y a su alma,\ny que, unidos a tu Cruz, encuentren sentido y esperanza en el sufrimiento.\nMaría, Salud de los enfermos, ruega por ellos. Amén.', ref: 'Devoción de la Iglesia' },
  { t: 'Oración por la familia', c: 'Jesús, María y José, Sagrada Familia de Nazaret,\nprotejan nuestras familias de todo peligro del alma y del cuerpo.\nQue en nuestros hogares reine el amor, el perdón y la paz.\nQue la oración del Rosario nos una cada día más a ustedes\ny nos haga instrumentos de unidad y de fe. Amén.', ref: 'Devoción a la Sagrada Familia' },
  { t: 'Acto de esperanza en la Reina de la Paz', c: 'María, Reina de la Paz, en ti pongo mi esperanza.\nCuando el mundo se turbe y el corazón se angustie,\nmuéstrame a Jesús, fruto bendito de tu vientre.\nQue tu «sí» sea mi fuerza y tu manto mi amparo,\nhasta llegar al cielo, mi verdadera casa. Amén.', ref: 'Plegaria de la Comunidad MIR' }
];

const MENSAJE_FINAL = {
  texto: '«Queridos hijos, hoy los invito a renovar la oración del Rosario en sus familias. Oren con el corazón y permitan que la paz de Dios reine en sus vidas.»',
  fuente: 'Mensaje de la Reina de la Paz · Medjugorje',
  cierre: 'Que la bendición de Dios Todopoderoso, Padre, Hijo y Espíritu Santo, descienda sobre ti y tu familia. Amén.'
};

function conjuntoDeHoy() {
  const d = new Date().getDay();
  for (const [k, v] of Object.entries(CONJUNTOS)) {
    if (v.diasNum.includes(d)) return k;
  }
  return 'gozosos';
}

/* ============================================================
   FORMAS DE REZAR — MODOS SECUNDARIOS
   El rosario principal sigue siendo el de la Gospa (Reina de la Paz);
   estos son modos alternativos que usan el mismo rosario de cuentas.
   Estructura de cada modo:
     { id, nombre, desc, sub, color, intro: [oraciones al inicio],
       grupos: [{ titulo, texto, intencion, oracion (id en ORACIONES o inline),
                  beads: 'decena'|'septena'|'coro'|..., n (repeticiones) }],
       cierre: [oraciones finales] }
   Los textos de oraciones nuevas viven en ORACIONES_EXTRA (abajo).
   ============================================================ */
const ORACIONES_EXTRA = {
  /* --- Divina Misericordia --- */
  padre_eterno: {
    titulo: 'Padre Eterno',
    texto: 'Padre Eterno, te ofrezco el Cuerpo, la Sangre, el Alma y la Divinidad de Tu Amadísimo Hijo, nuestro Señor Jesucristo, como propiciación de nuestros pecados y los del mundo entero.'
  },
  dolorosa_pasion: {
    titulo: 'Por Su dolorosa Pasión',
    texto: 'Por Su dolorosa Pasión, ten misericordia de nosotros y del mundo entero.'
  },
  sangre_agua: {
    titulo: 'Oh Sangre y Agua',
    texto: 'Oh Sangre y Agua que brotaste del Corazón de Jesús como fuente de Misericordia para nosotros: en Ti confío.',
    cita: 'Diario de Santa Faustina · 187'
  },
  misericordia_ini: {
    titulo: 'Oración inicial',
    texto: 'Tú expiraste, Jesús, pero la fuente de la vida brotó para las almas y se abrió un océano de misericordia para el mundo entero.\n¡Oh Fuente de Vida, Misericordia Divina infinita, abarca al mundo entero y vacíate sobre nosotros!\nOh Sangre y Agua que brotaste del Corazón de Jesús como fuente de Misericordia para nosotros: en Ti confío.\nSanto Dios, Santo Fuerte, Santo Inmortal, ten piedad de nosotros y del mundo entero. Amén.'
  },
  misericordia_fin: {
    titulo: 'Oración final',
    texto: 'Oh Dios Eterno, en quien la misericordia es infinita y el tesoro de compasión es inagotable, mira con bondad a todos los que sufren y multiplica en ellos tus misericordias, para que en los momentos difíciles no se desesperen ni se desalienten, sino que se sometan con gran confianza a tu santa voluntad, que es el Amor y la Misericordia misma. Amén.',
    cita: 'Diario de Santa Faustina · 950'
  },
  /* --- Sagrado Corazón --- */
  alma_cristo: {
    titulo: 'Alma de Cristo',
    texto: 'Alma de Cristo, santifícame. Cuerpo de Cristo, sálvame. Sangre de Cristo, embriágame. Agua del costado de Cristo, lávame. Pasión de Cristo, confórtame.\n¡Oh, mi buen Jesús! Óyeme. Dentro de tus llagas, escóndeme. No permitas que me aparte de Ti. Del maligno enemigo, defiéndeme. A la hora de mi muerte, llámame. Y mándame ir a Ti, para que con tus Ángeles y Santos te alabe y te bendiga por los siglos de los siglos. Amén.'
  },
  manso_humilde: {
    titulo: 'Invocación al comenzar cada decena',
    texto: 'Jesús, manso y humilde de Corazón, haz mi corazón semejante al Tuyo.'
  },
  sagrado_confio: {
    titulo: 'En las cuentas pequeñas',
    texto: 'Sagrado Corazón de Jesús: en Vos confío.'
  },
  inmaculado_salvacion: {
    titulo: 'Al terminar cada decena',
    texto: 'Inmaculado Corazón de María: sé la salvación del alma mía.'
  },
  sagrado_fin: {
    titulo: 'Al terminar las cinco decenas',
    texto: 'Bendito, alabado y adorado sea el Sagrado Corazón de Jesús en el Santísimo Sacramento, en todos los sagrarios del mundo, en cada momento, hasta el fin de los tiempos. Amén.\nPadre Nuestro… Ave María… Gloria…'
  },
  /* --- Desata los Nudos --- */
  nudos_ini: {
    titulo: 'Oración inicial',
    texto: 'Santa María, desatadora de nudos, hoy me dirijo a Ti para poner en tus manos maternales todos los nudos de mi vida: los que yo mismo me he hecho y los que otros han hecho en mí.\nTú que con corazón materno desatas los nudos que entorpecen nuestra vida, ayúdame a confiar en tu Hijo Jesús y a dejar que Él sea el Señor de mi historia.'
  },
  nudos_decena: {
    titulo: 'Oración a Nuestra Señora la que desata los nudos',
    texto: 'Santa María, llena de la presencia de Dios, durante los días de tu vida aceptaste con toda humildad la voluntad del Padre, y el Maligno nunca fue capaz de enredarte con sus confusiones.\nYa junto a tu Hijo intercediste por nuestras dificultades y, con toda sencillez y paciencia, nos diste ejemplo de cómo desenredar la madeja de nuestras vidas.\nY al quedarte para siempre como Madre Nuestra, pones en orden y haces más claros los lazos que nos unen al Señor.\nSanta María, Madre de Dios y Madre Nuestra, Tú que con corazón materno desatas los nudos que entorpecen nuestra vida, te pedimos que nos recibas en tus manos y que nos libres de las ataduras y confusiones con que nos hostiga el que es nuestro enemigo.\nPor tu gracia, por tu intercesión, con tu ejemplo, líbranos de todo mal, Señora Nuestra, y desata los nudos que impiden nos unamos a Dios, para que, libres de toda confusión y error, lo hallemos en todas las cosas, tengamos en Él puestos nuestros corazones y podamos servirle siempre en nuestros hermanos. Amén.'
  },
  /* --- Rosario de Liberación --- */
  liberacion_ini: {
    titulo: 'Intención de liberación',
    texto: 'Señor Jesús, hoy me presento ante Ti con fe, para pedirte libertad para mí y para los míos.\n«Si el Hijo los libera, ustedes serán realmente libres.» (Jn 8, 36)\nCreo, Jesús mío, que Tú tienes poder para desatar toda atadura del mal: del cuerpo, de la mente, del corazón y del alma.\nTe lo pido por intercesión de tu Madre, la Virgen María, y de San Miguel Arcángel, tu ángel victorioso.'
  },
  liberacion_cuenta_grande: {
    titulo: 'En la cuenta grande de cada decena',
    texto: 'Si Jesús me libera, seré verdaderamente libre. (Jn 8, 36)'
  },
  liberacion_clamor: {
    titulo: 'En cada una de las diez cuentas',
    texto: 'Sangre de Cristo, líbrame de todo mal y de toda atadura del enemigo.'
  },
  liberacion_fin: {
    titulo: 'Oración final',
    texto: 'Padre Santo, Padre Bueno, Padre Misericordioso: por el amor que le tienes a tu Hijo Jesús, que por mí murió en la cruz, y por la intercesión de María Inmaculada y de San Miguel Arcángel, te pido que rompas toda cadena del mal en mi vida y en mi familia.\nQue la Sangre preciosa de Jesús me cubra, me proteja y me sane.\nSan Miguel Arcángel, defiéndenos en la batalla; sé nuestro amparo contra la maldad y asechanzas del demonio. Amén.'
  },
  /* --- San José --- */
  jose_hijo_david: {
    titulo: 'En las cuentas pequeñas',
    texto: 'Bendito San José, hijo de David, casto esposo de la Virgen María, Padre adoptivo de Jesús: ruega por nosotros.'
  },
  jose_jaculatoria: {
    titulo: 'Jaculatoria al cierre de cada decena',
    texto: 'Alabado y bendito sea Jesús, María y José.'
  },
  jose_ini: {
    titulo: 'Oración inicial a San José',
    texto: 'San José, hombre justo y fiel, esposo de la Virgen María y custodio del Hijo de Dios:\nhoy pongo en tus manos mi vida, mi familia y todo lo que soy y tengo.\nTú que cuidaste de Jesús y María con amor silencioso y trabajador,\nenséñame a confiar en Dios en cada circunstancia y protégeme de todo mal. Amén.'
  },
  jose_fin: {
    titulo: 'Oración final',
    texto: 'V. Ruega por nosotros, San José, esposo de María.\nR. Para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo.\nOremos: Oh Dios, que con inefable providencia te dignaste elegir al bienaventurado San José por esposo de tu Madre Santísima: concédenos que, aquel a quien veneramos como protector en la tierra, merezca ser nuestro abogado en el cielo. Por Cristo nuestro Señor. Amén.'
  },
  /* --- San Miguel Arcángel --- */
  miguel_ini: {
    titulo: 'Oración inicial',
    texto: 'Príncipe de la milicia celestial, Arcángel San Miguel, defiéndenos en la batalla.\nSé nuestro amparo contra la maldad y asechanzas del demonio.\nQue Dios manifieste sobre él su poder, humildemente lo suplicamos.\nY tú, Príncipe de la milicia celestial, arroja al infierno con el divino poder a Satanás y a los otros espíritus malignos que andan por el mundo para perdición de las almas. Amén.'
  },
  miguel_fin: {
    titulo: 'Oración final',
    texto: 'Glorioso Arcángel San Miguel, caudillo y jefe de los ejércitos celestiales, recibidor y acompañante de las almas que salen de este mundo para presentarlas ante el trono de Dios: te ruego me alcances del Señor la gracia de vencer todos los malos espíritus que me tientan, y la victoria en el combate de cada día.\nQue un día pueda presentar mi alma limpia ante Dios. Amén.'
  },
  /* --- Santo Niño Jesús --- */
  nino_ini: {
    titulo: 'Ofrecimiento',
    texto: 'Santo Niño Jesús, bendícenos.\nPor tres veces: «El Verbo se hizo carne y habitó entre nosotros.»'
  },
  nino_fin: {
    titulo: 'Oración final (P. Juan del Rizzo)',
    texto: 'Acuérdate, ¡oh dulcísimo Niño Jesús!, de aquello que dijiste a la Venerable Margarita del Santísimo Sacramento: «Si quieres obtener lo que pides, recurve a Mí; yo lo alcanzaré para ti, porque Mi Omnipotencia nadie la puede igualar».\nNiño Jesús, Rey de la paz y de la misericordia, confío en Ti: escucha mis peticiones y concédeme la gracia que tanto necesito. Amén.'
  },
  /* --- Siete Dolores --- */
  dolores_ini: {
    titulo: 'Ofrecimiento',
    texto: 'Virgen María, Madre Dolorosa: acompáñame en este camino junto a tu Hijo.\nQue meditando tus siete dolores aprenda a unir mis sufrimientos a los tuyos\ny a los de Jesús, para ofrecerse al Padre por la conversión de los pecadores. Amén.'
  },
  dolores_fin: {
    titulo: 'Oración final',
    texto: 'Dios todopoderoso, que quisiste que la Madre de tu Hijo estuviera junto a la cruz, participando en su dolor: concédenos a tus servidores alcanzar la alegría de la resurrección por la intercesión de la Virgen Dolorosa.\nY Tú, Madre, que junto a la cruz nos fuiste entregada como Madre, alcanza para nosotros la gracia de la perseverancia final. Amén.\nV. Ruega por nosotros, Santa Madre de Dios.\nR. Para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo.'
  }
};

/* Coronilla de San Miguel: 9 coros angélicos */
const MIGUEL_COROS = [
  { titulo: 'I. Serafines', texto: 'Por la intercesión de San Miguel y del coro celestial de los Serafines, que el Señor nos prepare las almas para recibir dignamente en nuestros corazones el fuego de la caridad perfecta. Amén.' },
  { titulo: 'II. Querubines', texto: 'Por la intercesión de San Miguel y del coro celestial de los Querubines, que el Señor nos conceda la gracia de abandonar los caminos del pecado y correr por los caminos de la perfección cristiana. Amén.' },
  { titulo: 'III. Tronos', texto: 'Por la intercesión de San Miguel y del coro celestial de los Tronos, que el Señor infunda en nuestros corazones el espíritu de una verdadera y sincera humildad. Amén.' },
  { titulo: 'IV. Dominaciones', texto: 'Por la intercesión de San Miguel y del coro celestial de las Dominaciones, que el Señor nos conceda la gracia de dominar nuestros sentidos y corregir nuestras pasiones desordenadas. Amén.' },
  { titulo: 'V. Potestades', texto: 'Por la intercesión de San Miguel y del coro celestial de las Potestades, que el Señor se digne proteger nuestras almas contra las asechanzas y tentaciones del demonio. Amén.' },
  { titulo: 'VI. Virtudes', texto: 'Por la intercesión de San Miguel y del coro celestial de las Virtudes, que el Señor no permita que caigamos en la tentación, sino que nos libre de todo mal. Amén.' },
  { titulo: 'VII. Principados', texto: 'Por la intercesión de San Miguel y del coro celestial de los Principados, que el Señor derrame en nuestras almas el espíritu de una verdadera y sincera obediencia. Amén.' },
  { titulo: 'VIII. Arcángeles', texto: 'Por la intercesión de San Miguel y del coro celestial de los Arcángeles, que el Señor nos conceda el don de la perseverancia en la fe y en las buenas obras. Amén.' },
  { titulo: 'IX. Ángeles', texto: 'Por la intercesión de San Miguel y del coro celestial de todos los Ángeles, que el Señor nos conceda que estos espíritus bienaventurados nos guarden siempre y nos conduzcan a la gloria eterna. Amén.' }
];

/* Siete Dolores de María */
const SIETE_DOLORES = [
  { nombre: '1. La profecía de Simeón', texto: 'María presentó a Jesús en el Templo; Simeón le anunció: «Una espada de dolor atravesará tu alma».', intencion: 'Pedimos la gracia de aceptar la voluntad de Dios en la incertidumbre.', cita: 'Lc 2, 34-35' },
  { nombre: '2. La huida a Egipto', texto: 'José, María y el Niño huyeron de noche a Egipto para escapar de la persecución de Herodes.', intencion: 'Pedimos la gracia de la confianza en medio del destierro y las dificultades.', cita: 'Mt 2, 13-15' },
  { nombre: '3. El Niño Jesús perdido en el Templo', texto: 'Tres días de angustiosa búsqueda hasta encontrar a Jesús en el Templo, entre los maestros de la Ley.', intencion: 'Pedimos la gracia de buscar a Jesús y encontrarlo en todas las circunstancias.', cita: 'Lc 2, 41-52' },
  { nombre: '4. El encuentro con Jesús camino del Calvario', texto: 'María se encuentra con su Hijo cargando la cruz; la mirada de la Madre consuela al Redentor.', intencion: 'Pedimos la gracia de acompañar a Cristo en el sufrimiento.', cita: 'Lc 23, 27-31' },
  { nombre: '5. La crucifixión y muerte de Jesús', texto: 'María permanece de pie junto a la cruz mientras su Hijo entrega la vida por nuestra salvación.', intencion: 'Pedimos la gracia de la fortaleza para permanecer fieles al pie de la cruz.', cita: 'Jn 19, 25-27' },
  { nombre: '6. El descendimiento de la cruz', texto: 'El cuerpo sin vida de Jesús es entregado a su Madre, que lo recibe en sus brazos.', intencion: 'Pedimos la gracia de ofrecer nuestros dolores unidos a los suyos.', cita: 'Lc 23, 50-54' },
  { nombre: '7. La sepultura de Jesús', texto: 'María acompaña el cuerpo de su Hijo hasta el sepulcro y espera confiada en la promesa de la resurrección.', intencion: 'Pedimos la gracia de la esperanza en la hora del sepulcro.', cita: 'Jn 19, 38-42' }
];

/* ============================================================
   MODOS: cada uno declara sus pasos con el mismo formato que
   buildSteps del rosario principal. "decena" reutiliza las
   cuentas del rosario (PN grande + 10 pequeñas + cierre).
   ============================================================ */
const MODOS = {
  tradicional: {
    nombre: 'Santo Rosario Tradicional',
    icono: '📿', color: '#7a5c2e', img: 'f_tradicional',
    desc: 'El rosario clásico de la Iglesia: Cinco decenas con los misterios del día, Salve y Letanías Lauretanas al terminar.',
    sub: 'La forma universal de la Iglesia',
    tipo: 'misterios',
    diferencias: 'Igual que el Rosario de la Gospa pero sin la Oración de Fátima ni las jaculatorias propias de Medjugorje en el cierre de cada decena: solo el Gloria. Al terminar, Salve y Letanías.',
    buildSteps() {
      const set = CONJUNTOS[selectedSet || conjuntoDeHoy()];
      const steps = [];
      const add = s => steps.push(s);
      /* empieza en el crucifijo y sube: el Padrenuestro va en la cuenta más próxima a la cruz */
      add({ kind: 'prayer', oracion: 'cruz', tag: 'Comenzamos', bead: 'cross', metaBead: 'La Cruz' });
      add({ kind: 'prayer', oracion: 'padre_nuestro', tag: 'Oraciones para comenzar · Cuenta 1', bead: 'p1', metaBead: 'Cuenta 1 · la más próxima al crucifijo' });
      add({ kind: 'prayer', oracion: 'ave_maria', tag: 'Oraciones para comenzar · Por la fe', bead: 'p2', metaBead: 'Cuenta 2 · en medio' });
      add({ kind: 'prayer', oracion: 'ave_maria', tag: 'Oraciones para comenzar · Por la esperanza', bead: 'p2', metaBead: 'Cuenta 2 · en medio' });
      add({ kind: 'prayer', oracion: 'ave_maria', tag: 'Oraciones para comenzar · Por la caridad', bead: 'p2', metaBead: 'Cuenta 2 · en medio' });
      add({ kind: 'prayer', oracion: 'gloria', tag: 'Oraciones para comenzar · Gloria en la medalla', bead: 'center', metaBead: 'La Medalla · Gloria' });
      set.misterios.forEach((m, d) => {
        /* hacia adelante: el primer anuncio es en la medalla (con su Padrenuestro, porque
           la cuenta grande del primer misterio se quitó); el Gloria de cada decena se
           reza en la cuenta grande que sigue, al finalizar las Avemarías */
        if (d === 0) {
          add({ kind: 'mystery', setKey: selectedSet || conjuntoDeHoy(), d, decena: d + 1, tag: 'Decena 1 de 5 · Anuncio', bead: 'center', metaBead: 'La Medalla · anuncio del misterio' });
          add({ kind: 'prayer', oracion: 'padre_nuestro', tag: 'Decena 1 de 5', bead: 'center', metaBead: 'La Medalla · Padrenuestro', decena: d + 1 });
        } else {
          add({ kind: 'mystery', setKey: selectedSet || conjuntoDeHoy(), d, decena: d + 1, tag: 'Decena ' + (d + 1) + ' de 5 · Anuncio', bead: 'd' + d + 'b', metaBead: 'Cuenta grande · anuncio del misterio' });
          add({ kind: 'prayer', oracion: 'padre_nuestro', tag: 'Decena ' + (d + 1) + ' de 5', bead: 'd' + d + 'b', metaBead: 'Cuenta grande · Decena ' + (d + 1), decena: d + 1 });
        }
        for (let n = 1; n <= 10; n++) add({ kind: 'prayer', oracion: 'ave_maria', tag: 'Decena ' + (d + 1) + ' de 5 · Ave María ' + n + ' de 10', bead: 'd' + d + 's' + (n - 1), metaBead: 'Cuenta ' + n + ' de 10', decena: d + 1, aveN: n, mistIdx: d });
        /* el Gloria pasa a la cuenta grande que sigue (o a la medalla tras la
           última decena): la cuenta pequeña quedó decorativa, sin rezo */
        const anclaGloria = d + 1 < set.misterios.length ? 'd' + (d + 1) + 'b' : 'center';
        add({ kind: 'prayer', oracion: 'gloria', tag: 'Cierre de la decena ' + (d + 1) + ' · Gloria', bead: anclaGloria, metaBead: anclaGloria === 'center' ? 'La Medalla · cierre de la decena ' + (d + 1) : 'Cuenta grande · cierre de la decena ' + (d + 1), decena: d + 1 });
      });
            add({ kind: 'prayer', oracion: 'salve', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
      add({ kind: 'prayer', oracion: rosarioCfg.letanias === 'cortas' ? 'letanias_cortas' : 'letanias', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
      add({ kind: 'prayer', oracion: 'cordero', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
      add({ kind: 'prayer', oracion: 'reina_paz', tag: 'Invocación final', bead: 'center', metaBead: 'La Medalla' });
      return steps;
    }
  },
  extenso: {
    nombre: 'Rosario Extenso · 15 decenas',
    icono: '🕯️', color: '#5a4a8a', img: null,
    desc: 'El Rosario completo de la tradición: Gozosos + Dolorosos + Gloriosos seguidos, las 150 Aves del Salterio de María, en una sola sesión.',
    sub: 'El Rosario entero, de la cruz a la corona',
    tipo: 'misterios',
    diferencias: 'Se rezan los tres misterios tradicionales completos, decena tras decena (15 en total). Comienza en el crucifijo y sube por las cinco cuentas del pendiente; al terminar, Salve, Letanías y Cordero de Dios.',
    buildSteps() {
      const steps = [];
      const add = s => steps.push(s);
      add({ kind: 'prayer', oracion: 'cruz', tag: 'Comenzamos', bead: 'cross', metaBead: 'La Cruz' });
      add({ kind: 'prayer', oracion: 'contricion', tag: 'Oraciones para comenzar · Cuenta 1', bead: 'p5', metaBead: 'Cuenta 1 · la más próxima al crucifijo' });
      add({ kind: 'prayer', oracion: 'credo', tag: 'Oraciones para comenzar · Cuenta 2', bead: 'p4', metaBead: 'Cuenta 2 · sobre el crucifijo' });
      add({ kind: 'prayer', oracion: 'ofrecimiento', tag: 'Oraciones para comenzar · Cuenta 3', bead: 'p1', metaBead: 'Cuenta 3 · en el pendiente' });
      add({ kind: 'prayer', oracion: 'oracion_paz', tag: 'Oraciones para comenzar · Cuenta 4', bead: 'p2', metaBead: 'Cuenta 4 · en el pendiente' });
      add({ kind: 'prayer', oracion: 'venezuela', tag: 'Consagración inicial · Cuenta 5', bead: 'p3', metaBead: 'Cuenta 5 · junto a la medalla' });
      let global = 0;
      ['gozosos', 'dolorosos', 'gloriosos'].forEach(sk => {
        const set = CONJUNTOS[sk];
        set.misterios.forEach((m, d) => {
          global++;
          const bi = (global - 1) % 5; /* la camándula física tiene 5 decenas: se da 3 vueltas */
          /* SECUENCIA REAL (centromedjugorje.org), siempre hacia adelante:
             anuncio → Padrenuestro → 10 Avemarías → Gloria → Madre de Gracia
             → ¡Oh, buen Jesús! → Santa María, Reina de la Paz (cierres en la
             cuenta grande que sigue, o en la medalla al cerrar cada vuelta;
             las cuentas pequeñas quedaron decorativas, sin rezo).
             La primera decena de cada vuelta se anuncia en la MEDALLA con su
             Padrenuestro (la cuenta grande del inicio del anillo se quitó). */
          if (global % 5 === 1) {
            add({ kind: 'mystery', setKey: sk, d, decena: global, tag: 'Decena ' + global + ' de 15 · Anuncio', bead: 'center', metaBead: 'La Medalla · anuncio del misterio' });
            add({ kind: 'prayer', oracion: 'padre_nuestro', tag: 'Decena ' + global + ' de 15', bead: 'center', metaBead: 'La Medalla · Padrenuestro', decena: global });
          } else {
            add({ kind: 'mystery', setKey: sk, d, decena: global, tag: 'Decena ' + global + ' de 15 · Anuncio', bead: 'd' + bi + 'b', metaBead: 'Cuenta grande · anuncio del misterio' });
            add({ kind: 'prayer', oracion: 'padre_nuestro', tag: 'Decena ' + global + ' de 15', bead: 'd' + bi + 'b', metaBead: 'Cuenta grande · Decena ' + global, decena: global });
          }
          for (let n = 1; n <= 10; n++) add({ kind: 'prayer', oracion: 'ave_maria', tag: 'Decena ' + global + ' de 15 · Ave María ' + n + ' de 10', bead: 'd' + bi + 's' + (n - 1), metaBead: 'Cuenta ' + n + ' de 10', decena: global, aveN: n, mistIdx: d });
          /* el Gloria y los rezos de cierre se rezan en la cuenta grande que
             sigue (o en la medalla al cerrar cada vuelta y al final): las
             cuentas pequeñas quedaron decorativas, por delante de la grande */
          const biSig = global % 5;
          const anclaCierreX = biSig === 0 ? 'center' : 'd' + biSig + 'b';
          const metaCierreX = anclaCierreX === 'center' ? 'La Medalla · cierre de la decena ' + global : 'Cuenta grande · cierre de la decena ' + global;
          add({ kind: 'prayer', oracion: 'gloria', tag: 'Cierre de la decena ' + global + ' · Gloria', bead: anclaCierreX, metaBead: metaCierreX, decena: global });
          if (!rosarioCfg.sinCierre) {
            add({ kind: 'prayer', oracion: 'madre_gracia', tag: 'Cierre de la decena ' + global + ' · rezo 2 de 3', bead: anclaCierreX, metaBead: metaCierreX, decena: global });
            add({ kind: 'prayer', oracion: 'fatima', tag: 'Cierre de la decena ' + global + ' · rezo 3 de 3', bead: anclaCierreX, metaBead: metaCierreX, decena: global });
            add({ kind: 'prayer', oracion: 'reina_paz', tag: 'Cierre de la decena ' + global + ' · María Reina de la Paz', bead: anclaCierreX, metaBead: metaCierreX, decena: global });
          }
        });
      });
              add({ kind: 'prayer', oracion: 'salve', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
      add({ kind: 'prayer', oracion: rosarioCfg.letanias === 'cortas' ? 'letanias_cortas' : 'letanias', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
      add({ kind: 'prayer', oracion: 'cordero', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
      add({ kind: 'prayer', oracion: 'reina_paz', tag: 'Invocación final', bead: 'center', metaBead: 'La Medalla' });
      return steps;
    }
  },
  corto: {
    nombre: 'Rosario Corto',
    icono: '⏱️', color: '#4a7a5c', img: 'f_corto',
    desc: 'Una sola decena completa para los días apurados: Cruz, inicio, un misterio con 10 Avemarías y cierre con la Salve.',
    sub: 'Cuando el tiempo alcanza para poco',
    tipo: 'misterios',
    diferencias: 'Ideal para rezar en el bus, en una pausa o antes de dormir. Se reza la decena del misterio del día.',
    buildSteps() {
      const setKey = selectedSet || conjuntoDeHoy();
      const set = CONJUNTOS[setKey];
      const mIdx = 0; // primer misterio del conjunto del día
      const steps = [];
      const add = s => steps.push(s);
      add({ kind: 'prayer', oracion: 'cruz', tag: 'Comenzamos', bead: 'cross', metaBead: 'La Cruz' });
      add({ kind: 'prayer', oracion: 'ofrecimiento', tag: 'Oraciones para comenzar · Cuenta 1', bead: 'p1', metaBead: 'Cuenta 1 · la más próxima al crucifijo' });
      add({ kind: 'mystery', setKey, d: mIdx, decena: 1, tag: 'Decena única · Anuncio', bead: 'd0b', metaBead: 'Cuenta grande · anuncio del misterio' });
      add({ kind: 'prayer', oracion: 'padre_nuestro', tag: 'Decena única', bead: 'd0b', metaBead: 'Cuenta grande · Decena 1', decena: 1 });
      for (let n = 1; n <= 10; n++) add({ kind: 'prayer', oracion: 'ave_maria', tag: `Decena única · Ave María ${n} de 10`, bead: `d0s${n - 1}`, metaBead: `Cuenta ${n} de 10`, decena: 1, aveN: n, mistIdx: mIdx });
      /* el cierre de la decena única pasa a la medalla (no hay cuenta grande
         después): la cuenta pequeña dorada quedó decorativa, sin rezo */
      add({ kind: 'prayer', oracion: 'gloria', tag: 'Cierre de la decena · Gloria', bead: 'center', metaBead: 'La Medalla · cierre de la decena · Gloria', decena: 1 });
      if (!rosarioCfg.sinCierre) {
        add({ kind: 'prayer', oracion: 'fatima', tag: 'Cierre de la decena', bead: 'center', metaBead: 'La Medalla · ¡Oh, buen Jesús!', decena: 1 });
        add({ kind: 'prayer', oracion: 'reina_paz', tag: 'Cierre de la decena · María Reina de la Paz', bead: 'center', metaBead: 'La Medalla · invocación de la Reina de la Paz', decena: 1 });
      }
      add({ kind: 'prayer', oracion: 'salve', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
      add({ kind: 'prayer', oracion: 'reina_paz', tag: 'Invocación final', bead: 'center', metaBead: 'La Medalla' });
      return steps;
    }
  },
  nudos: {
    nombre: 'Nuestra Señora que Desata los Nudos',
    icono: '🪢', color: '#5b7a9c', img: 'f_desatanudos',
    desc: 'Cinco decenas del rosario con la meditación de los nudos de la vida, terminando cada una con la oración a la Virgen Desatanudos.',
    sub: 'María que desata los nudos de nuestra vida',
    tipo: 'decenas',
    diferencias: 'Cada decena: Padre Nuestro, 10 Avemarías, Gloria y la oración a la Virgen que desata los nudos. Basada en la novena de la Virgen Desatanudos.',
    grupos: [
      { titulo: 'Primer nudo · Los nudos del desconcierto', texto: 'Como María ante el anuncio del ángel, hay nudos que nacen del desconcierto: no entender lo que Dios permite y cerrar el corazón. Ella «guardaba todas las cosas y las meditaba en su corazón».', intencion: 'Pedimos a María que desate nuestro desconcierto y nos enseñe a confiar.', cita: 'Lc 1, 29; 2, 19' },
      { titulo: 'Segundo nudo · Los nudos de la familia', texto: 'El pecado y la incomprensión enredan la convivencia: malos entendimientos, heridas sin perdonar, divisiones. En Caná, María mira a los esposos sin vino y dice a Jesús: «No tienen vino».', intencion: 'Pedimos por los nudos de nuestra familia y por la reconciliación.', cita: 'Jn 2, 1-11' },
      { titulo: 'Tercer nudo · Los nudos de los hijos', texto: 'María vio a su Hijo perdido por tres días y sufrió la angustia de la búsqueda. Muchos padres viven el nudo de los hijos alejados, enfermos o en peligro.', intencion: 'Pedimos por los hijos, especialmente por los que están lejos de Dios.', cita: 'Lc 2, 44-48' },
      { titulo: 'Cuarto nudo · Los nudos del sufrimiento', texto: 'Junto a la cruz, el corazón de la Madre fue atravesado por la espada del dolor. El sufrimiento sin sentido es el nudo más apretado; con María aprendemos a sostenerlo mirando a Jesús.', intencion: 'Pedimos por los que sufren en el cuerpo y en el alma.', cita: 'Jn 19, 25-27' },
      { titulo: 'Quinto nudo · Los nudos del pecado', texto: 'Todo nudo verdadero se ata en el corazón cuando el pecado lo enreda: rencores, miedos, adicciones, egoísmos. María, la Inmaculada, aplasta la cabeza del que enreda y desata lo que el pecado ató.', intencion: 'Pedimos la gracia de la conversión y la libertad interior.', cita: 'Gn 3, 15' }
    ]
  },
  misericordia: {
    nombre: 'Coronilla de la Divina Misericordia',
    icono: '✝️', color: '#9c5b5b', img: 'f_misericordia',
    desc: 'La coronilla que Jesús enseñó a Santa Faustina. Se reza con las cuentas del rosario, especialmente a las tres de la tarde.',
    sub: 'Jesús, en Ti confío',
    tipo: 'decenas',
    diferencias: 'Cuenta grande: Padre Eterno. Cuentas pequeñas: «Por Su dolorosa Pasión…». Al final: Sangre y Agua. Oraciones iniciales y finales del Diario de Santa Faustina.',
    grupos: [
      { titulo: 'Primera decena · Por nosotros y por el mundo entero', texto: 'Jesús le dijo a Santa Faustina: «Recibirás gracias inagotables si rezas esta coronilla: el alma que rece esta coronilla será amparada en Mi misericordia en la hora de la muerte».', intencion: 'Rezamos por la misericordia sobre nosotros y el mundo entero.', cita: 'Diario · 1541' },
      { titulo: 'Segunda decena · Por los pecadores', texto: '«Deseo que los sacerdotes recomienden esta coronilla a los pecadores como la última tabla de salvación. El pecador más empedernido, si la reza una sola vez, alcanzará la gracia de Mi misericordia infinita».', intencion: 'Pedimos por la conversión de los pecadores.', cita: 'Diario · 687' },
      { titulo: 'Tercera decena · Por los agonizantes', texto: '«A la hora de la muerte defiendo a todo aquel que rece esta coronilla; cuando la rece junto al agonizante, me pondré entre el Padre y el alma agonizante, no como Juez justo sino como Salvador misericordioso».', intencion: 'Pedimos por los enfermos y agonizantes.', cita: 'Diario · 811' },
      { titulo: 'Cuarta decena · Por la santa Iglesia', texto: '«Oh Misericordia Divina, manantial inagotable de piedad: bendice al mundo entero y a la Iglesia, para que las almas no teman acercarse a Ti».', intencion: 'Pedimos por el Papa, los sacerdotes y toda la Iglesia.', cita: 'Diario · 949' },
      { titulo: 'Quinta decena · En desagravio', texto: '«Oh Sangre y Agua que brotaste del Corazón de Jesús como fuente de Misericordia para nosotros: en Ti confío» — repetimos con María el grito de confianza de Santa Faustina, en desagravio por los pecados del mundo entero.', intencion: 'Ofrecemos esta decena en desagravio por las ofensas contra la Misericordia.', cita: 'Diario · 187' }
    ]
  },
  liberacion: {
    nombre: 'Rosario de Liberación',
    icono: '🔑', color: '#6b5b9c', img: 'f_liberacion',
    desc: 'Oración intercesora del P. Moisés Lárraga: se clama la Sangre de Cristo en cada cuenta pidiendo libertad de todo mal.',
    sub: 'Si el Hijo los libera, serán realmente libres (Jn 8, 36)',
    tipo: 'decenas',
    diferencias: 'Cuenta grande: «Si Jesús me libera…». Cuentas pequeñas: clamor de la Sangre de Cristo. Se recomienda rezarlo con fe por personas o situaciones de atadura.',
    grupos: [
      { titulo: 'Primera decena · Liberación de mis ataduras', texto: 'Comenzamos pidiendo por nosotros mismos: los miedos, vicios y heridas que nos atan y no nos dejan ser libres para amar.', intencion: 'Señor Jesús, líbrame de toda atadura.', cita: 'Jn 8, 36' },
      { titulo: 'Segunda decena · Liberación de mi familia', texto: 'Intercedemos por nuestra familia: «Si Jesús libera a mi familia, mi familia será verdaderamente libre».', intencion: 'Sangre de Cristo, libra a mi familia de todo mal.', cita: 'Hch 16, 31' },
      { titulo: 'Tercera decena · Liberación de los enfermos', texto: 'Junto a María, Salud de los enfermos, pedimos por los que sufren en el cuerpo o en la mente.', intencion: 'Por tu Sangre, Señor, sana y libera a los enfermos.', cita: 'Mt 8, 16-17' },
      { titulo: 'Cuarta decena · Liberación de los adictos y cautivos', texto: 'Muchos hermanos viven atados: adicciones, violencia, odios, deudas. El Señor vino «para proclamar la libertad a los cautivos».', intencion: 'Sangre de Cristo, rompe las cadenas de los cautivos.', cita: 'Lc 4, 18' },
      { titulo: 'Quinta decena · Liberación del mal en el mundo', texto: 'Pedimos por la Iglesia y por el mundo: que el Señor ate al hombre fuerte y libre a sus hijos.', intencion: 'Que la Sangre de Cristo cubra a la Iglesia y al mundo entero.', cita: 'Mt 12, 29' }
    ]
  },
  sagrado_corazon: {
    nombre: 'Coronilla al Sagrado Corazón de Jesús',
    icono: '❤️', color: '#a84545', img: 'f_sagradocorazon',
    desc: 'Cinco decenas honrando el amor del Corazón de Jesús, con el Alma de Cristo como apertura y la consagración como cierre.',
    sub: 'Corazón de Jesús, en Vos confío',
    tipo: 'decenas',
    diferencias: 'Inicio: Alma de Cristo. Cada decena: «Jesús, manso y humilde de Corazón…» + 10 × «Sagrado Corazón de Jesús: en Vos confío» + «Inmaculado Corazón de María…».',
    grupos: [
      { titulo: 'Primera decena · El Corazón que ama al Padre', texto: 'El Corazón de Jesús late en perfecta obediencia y amor al Padre: «Mi alimento es hacer la voluntad del que me envió».', intencion: 'Pedimos un corazón obedientísimo como el suyo.', cita: 'Jn 4, 34' },
      { titulo: 'Segunda decena · El Corazón traspasado', texto: 'Del Corazón traspasado en la cruz brotaron sangre y agua: la Iglesia y los sacramentos. Ahí contemplamos su amor entregado hasta el fin.', intencion: 'Reparamos con nuestro amor las frialdades e indiferencias.', cita: 'Jn 19, 34' },
      { titulo: 'Tercera decena · El Corazón Eucarístico', texto: 'En la Eucaristía, el Corazón de Jesús sigue latiendo por nosotros en todos los sagrarios del mundo, oculto y paciente.', intencion: 'Pedimos amor a Jesús Eucaristía.', cita: 'Lc 22, 19-20' },
      { titulo: 'Cuarta decena · El Corazón misericordioso', texto: '«Aprended de Mí, que soy manso y humilde de Corazón». Su misericordia se apiada del pecador y lo levanta siempre.', intencion: 'Pedimos la gracia de la mansedumbre y del perdón.', cita: 'Mt 11, 29' },
      { titulo: 'Quinta decena · El Corazón que reinará', texto: '«¡Ven, Señor Jesús!»: la devoción al Corazón de Jesús anticipa su reinado de amor en los corazones y en el mundo.', intencion: 'Pedimos que su Corazón reine en nuestra familia y en el mundo.', cita: 'Ap 22, 20' }
    ]
  },
  nino_jesus: {
    nombre: 'Coronilla del Santo Niño Jesús',
    icono: '👶', color: '#c78a4a', img: 'f_ninojesus',
    desc: 'Coronilla de los 12 misterios de la infancia de Jesús, del P. Juan del Rizzo: tres Padrenuestros y doce Avemarías.',
    sub: 'El Verbo se hizo carne y habitó entre nosotros',
    tipo: 'especial',
    diferencias: 'Tres veces «El Verbo se hizo carne…» con Padre Nuestro; luego los 12 misterios de la infancia, cada uno con su Avemaría. Se cierra con la oración al Niño Jesús del P. del Rizzo.',
    grupos: [
      { titulo: '1. La Encarnación', texto: 'Dulcísimo Niño Jesús, te adoro en el misterio de tu Encarnación: el Verbo eterno se hizo carne en el seno purísimo de María.', intencion: 'Contemplo al Niño Dios hecho hombre por amor a mí.', cita: 'Jn 1, 14' },
      { titulo: '2. La Visitación', texto: 'María lleva al Niño en su seno y visita a Isabel: el Niño aún no nacido ya santifica y llena del Espíritu Santo.', intencion: 'Contemplo al Niño que ya salva desde el seno materno.', cita: 'Lc 1, 39-45' },
      { titulo: '3. La Natividad', texto: '«Hoy les ha nacido un Salvador»: el Niño Dios nace en la pobreza de Belén y los ángeles anuncian la paz.', intencion: 'Contemplo al Niño recién nacido envuelto en pañales.', cita: 'Lc 2, 1-14' },
      { titulo: '4. La Adoración de los pastores', texto: 'Los humildes pastores encuentran al Niño acostado en un pesebre y vuelven alabando a Dios.', intencion: 'Contemplo a los primeros adoradores del Niño Dios.', cita: 'Lc 2, 15-20' },
      { titulo: '5. La Adoración de los Magos', texto: 'Los Magos ofrecen oro, incienso y mirra al Niño: rey, Dios y sacrificio.', intencion: 'Contemplo al Niño revelado a los pueblos.', cita: 'Mt 2, 1-12' },
      { titulo: '6. La Presentación en el Templo', texto: 'El Niño es presentado al Padre; Simeón lo bendice y profeta su destino de salvación.', intencion: 'Contemplo al Niño ofrecido por manos de María.', cita: 'Lc 2, 22-35' },
      { titulo: '7. La huida a Egipto', texto: 'El Niño es llevado de noche a Egipto: Dios pequeño y refugiado, confiando en el cuidado de José.', intencion: 'Contemplo al Niño migrante y protegido por su familia.', cita: 'Mt 2, 13-15' },
      { titulo: '8. La Sagrada Familia', texto: 'El Niño crece en Nazaret obedeciendo a María y José, en la vida oculta y trabajadora.', intencion: 'Contemplo al Niño en el taller de Nazaret.', cita: 'Lc 2, 51-52' },
      { titulo: '9. El Niño perdido y hallado', texto: 'A los doce años, el Niño permanece en el Templo «ocupado en las cosas de mi Padre».', intencion: 'Contemplo al Niño maestro entre los doctores.', cita: 'Lc 2, 41-50' },
      { titulo: '10. El Niño que crece en gracia', texto: 'Y Jesús crecía en sabiduría, en estatura y en gracia ante Dios y ante los hombres.', intencion: 'Contemplo al Niño que madura en la vida oculta.', cita: 'Lc 2, 52' },
      { titulo: '11. El Niño Rey de la paz', texto: '«La paz en la tierra a los hombres que Dios ama»: el Niño de Belén es el Príncipe de la paz.', intencion: 'Contemplo al Niño que trae la paz al mundo.', cita: 'Lc 2, 14; Is 9, 5' },
      { titulo: '12. El Niño que confía el Padre', texto: '«Deja que los niños vengan a Mí»: el Niño Dios abre su Corazón a los pequeños y nos enseña la confianza filial.', intencion: 'Contemplo al Niño que quiere ser encontrado por los sencillos.', cita: 'Mc 10, 14' }
    ]
  },
  san_jose: {
    nombre: 'Coronilla de San José',
    icono: '🛠️', color: '#8a7a3a', img: 'f_sanjose',
    desc: 'El rosario de San José: cada decena honra sus glorias con la invocación «José, hijo de David» y la alabanza a la Sagrada Familia.',
    sub: 'Esposo de María, custodio de Jesús',
    tipo: 'decenas',
    diferencias: 'Cuentas pequeñas: oración a San José, hijo de David. Cierre de cada decena: «Alabado y bendito sea Jesús, María y José». Devoción recomendada en el Año de San José (2020-2021).',
    grupos: [
      { titulo: 'Primera decena · José el justo', texto: '«José, su esposo, siendo un hombre justo…» decidió abandonar en secreto a María; el ángel le reveló el misterio: «lo engendrado en ella es del Espíritu Santo».', intencion: 'Pedimos la justicia y la docilidad de San José.', cita: 'Mt 1, 18-24' },
      { titulo: 'Segunda decena · José el obediente', texto: '«Levántate, toma al Niño y a su madre»: José obedeció de noche, sin discutir, cada palabra del ángel.', intencion: 'Pedimos la obediencia pronta de San José.', cita: 'Mt 2, 13-15' },
      { titulo: 'Tercera decena · José el trabajador', texto: 'El carpintero de Nazaret enseñó al Hijo de Dios el trabajo de sus manos; san José es patrono de los trabajadores.', intencion: 'Pedimos por nuestro trabajo, ofrecido con amor.', cita: 'Mc 6, 3' },
      { titulo: 'Cuarta decena · José el custodio', texto: 'A San José Dios confió lo más precioso: a su Hijo y a su Madre. Es custodio de la Iglesia y de las familias.', intencion: 'Pedimos su protección sobre la familia y la Iglesia.', cita: 'Cf. Papa León XIII, Quamquam Pluries' },
      { titulo: 'Quinta decena · José el patrono de la buena muerte', texto: 'Josés murió asistido por Jesús y María: por eso es patrono de una santa muerte y abogado de los moribundos.', intencion: 'Pedimos la gracia de una muerte santa bajo su patrocinio.', cita: 'Cf. Benedicto XV' }
    ]
  },
  siete_dolores: {
    nombre: 'Rosario de los Siete Dolores',
    icono: '💔', color: '#7a3a4a', img: 'f_sietedolores',
    desc: 'Siete grupos de Padrenuestro y siete Avemarías meditando los dolores de María, pedido por la Virgen en Medjugorje para los viernes.',
    sub: 'Madre Dolorosa, ruega por nosotros',
    tipo: 'septenas',
    diferencias: 'Por cada dolor: Padre Nuestro + 7 Avemarías + Gloria. Al final: 3 Avemarías en honor de sus lágrimas, la Salve y la oración final. La Gospa pidió rezarlo los viernes.',
    grupos: null /* usa SIETE_DOLORES */
  },
  san_miguel: {
    nombre: 'Coronilla de San Miguel Arcángel',
    icono: '⚔️', color: '#3a5a8a', img: 'f_sanmiguel',
    desc: 'Nueve grupos honrando a San Miguel y los nueve coros angélicos, un Padrenuestro y tres Avemarías por coro.',
    sub: '¿Quién como Dios?',
    tipo: 'coros',
    diferencias: 'Cada coro: invocación por la intercesión de San Miguel + Padre Nuestro + 3 Avemarías. La Virgen prometió a la sierva de Dios Antonia d’Astonac grandes gracias a quienes la rezaran.',
    grupos: null /* usa MIGUEL_COROS */
  }
};

/* Cuenta las Avemarías y Padrenuestros reales de un modo (para la pantalla final) */
function statsDeModo(steps) {
  let aves = 0, padres = 0;
  const getO = s => ORACIONES[s.oracion] || ORACIONES_EXTRA[s.oracion];
  steps.forEach(s => {
    if (s.kind !== 'prayer') return;
    const o = getO(s);
    if (!o) return;
    if (o === ORACIONES.ave_maria) aves++;
    else if (o === ORACIONES.padre_nuestro || s.oracion === 'padre_eterno') padres++;
  });
  return { aves, padres };
}

/* ============================================================
   FORMA DE LA CAMÁNDULA POR MODO
   El rosario principal (gospa) usa 5 decenas de 10 + 3 cuentas
   iniciales. Cada forma secundaria declara aquí su estructura
   real de cuentas, y el rosario SVG se redibuja con esa forma
   cuando se reza ese modo:
     grupos: n        → número de grupos alrededor de la medalla
     porGrupo: n      → cuentas pequeñas por grupo (0 = sin cuentas)
     cierre: n        → cuentas doradas al final de cada grupo
     grandes: 'pn'|'custom' → la cuenta grande es Padrenuestro u otra oración
     intro: {n, tipo} → cuentas iniciales entre cruz y medalla
   ============================================================ */
/* El GLORIA de cada cierre ya no ocupa cuenta dorada: se reza en la MEDALLA
   central, que es una cuenta más del rosario. Las cuentas doradas restantes
   guardan la oración propia de cada forma (Fátima, Sangre y Agua, etc.). */
const FORMA_CAMANDULA = {
  gospa:        { grupos: 5, porGrupo: 10, cierre: 0, grandes: 'pn',   intro: 3, etiquetaGrupo: 'Decena', roman: true, pequenas: true, sinPrimeraGrande: true },
  extenso:      { grupos: 5, porGrupo: 10, cierre: 0, grandes: 'pn',   intro: 3, etiquetaGrupo: 'Decena', roman: true, pequenas: true, sinPrimeraGrande: true, etiquetaTotal: 15 },
  tradicional:  { grupos: 5, porGrupo: 10, cierre: 0, grandes: 'pn',   intro: 3, etiquetaGrupo: 'Decena', roman: true, pequenas: 'gloria', sinPrimeraGrande: true },
  corto:        { grupos: 1, porGrupo: 10, cierre: 1, grandes: 'pn',   intro: 3, etiquetaGrupo: 'Decena', roman: false },
  nudos:        { grupos: 5, porGrupo: 10, cierre: 1, grandes: 'pn',   intro: 3, etiquetaGrupo: 'Nudo',   roman: true },
  misericordia: { grupos: 5, porGrupo: 10, cierre: 1, grandes: 'pe',   intro: 0, etiquetaGrupo: 'Decena', roman: true },
  liberacion:   { grupos: 5, porGrupo: 10, cierre: 0, grandes: 'lib',  intro: 0, etiquetaGrupo: 'Decena', roman: true },
  sagrado_corazon: { grupos: 5, porGrupo: 10, cierre: 1, grandes: 'mh', intro: 0, etiquetaGrupo: 'Decena', roman: true },
  nino_jesus:   { grupos: 4, porGrupo: 3,  cierre: 0, grandes: 'pn',   intro: 3, etiquetaGrupo: 'Grupo',  roman: true },
  san_jose:     { grupos: 5, porGrupo: 10, cierre: 1, grandes: 'pn',   intro: 3, etiquetaGrupo: 'Decena', roman: true },
  siete_dolores:{ grupos: 7, porGrupo: 7,  cierre: 0, grandes: 'pn',   intro: 0, etiquetaGrupo: 'Dolor',  roman: true },
  san_miguel:   { grupos: 9, porGrupo: 3,  cierre: 0, grandes: 'pn',   intro: 0, etiquetaGrupo: 'Coro',   roman: true }
};

/* Etiqueta del praybar según la forma que se reza: Decena/Dolor/Coro/Nudo/Grupo N de M */
function etiquetaDecenaDe(modoKey, decena) {
  const f = FORMA_CAMANDULA[modoKey] || FORMA_CAMANDULA.gospa;
  if (!decena) return '';
  const nombre = f.etiquetaGrupo || 'Decena';
  if (f.grupos === 1) return nombre + ' única';
  return `${nombre} ${decena} de ${f.etiquetaTotal || f.grupos}`;
}

/* Etiquetas del tooltip de cada cuenta según el modo */
function etiquetasDeModo(modoKey) {
  const f = FORMA_CAMANDULA[modoKey] || FORMA_CAMANDULA.gospa;
  let lbl = { pn: 'Padrenuestro', pe: 'Padre Eterno', lib: 'Si Jesús me libera…', mh: 'Jesús, manso y humilde de Corazón' }[f.grandes] || 'Cuenta grande';
  if (modoKey === 'gospa' || modoKey === 'extenso') lbl = 'anuncio + Padrenuestro + rezos de cierre de la decena anterior';
  const chica = { misericordia: 'Por Su dolorosa Pasión…', liberacion: 'Sangre de Cristo, líbrame', sagrado_corazon: 'Sagrado Corazón de Jesús: en Vos confío', san_jose: 'Bendito San José, hijo de David' }[modoKey];
  const cierreLbl = { corto: '¡Oh, buen Jesús! — Oración de Fátima', nudos: 'Oración a la Virgen que desata los nudos', misericordia: 'Oh Sangre y Agua', sagrado_corazon: 'Inmaculado Corazón de María', san_jose: 'Jaculatoria a San José' }[modoKey] || 'Cierre de la decena';
  return { grande: lbl, chica: chica || 'Ave María', cierre: cierreLbl, grupo: f.etiquetaGrupo, roman: f.roman };
}

/* ============================================================
   UTILIDADES Y ESTADO DE RED
   ============================================================ */
const $ = id => document.getElementById(id);
const SVGNS = 'http://www.w3.org/2000/svg';
function el(tag, attrs = {}) {
  const n = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}
function buzz(ms = 18) {
  if (!settings.vibrate) return;
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
}

function updateNetworkBadge() {
  const b = $('offline-badge');
  if (!b) return;
  if (navigator.onLine) {
    b.textContent = 'Listo · funciona sin internet';
    b.classList.remove('offline');
  } else {
    b.textContent = 'Sin conexión · modo offline';
    b.classList.add('offline');
  }
}
window.addEventListener('online', updateNetworkBadge);
window.addEventListener('offline', updateNetworkBadge);

/* Historial de rosarios completados */
const Historial = {
  KEY: 'gospa_historial',
  data: null,
  load() {
    try { this.data = JSON.parse(localStorage.getItem(this.KEY)) || { total: 0, racha: 0, ultima: null }; }
    catch (e) { this.data = { total: 0, racha: 0, ultima: null }; }
  },
  sameDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  },
  register() {
    // cuenta CADA rosario completo (no solo uno por día); la racha sí es diaria
    /* fecha de Venezuela (VET, UTC-4): la racha sigue el día local, no el UTC */
    const fmtDia = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Caracas', year: 'numeric', month: '2-digit', day: '2-digit' });
    const hoy = fmtDia.format(new Date());
    const ayer = fmtDia.format(new Date(Date.now() - 86400000));
    if (this.data.ultima !== hoy) {
      this.data.racha = (this.data.ultima === ayer) ? this.data.racha + 1 : 1;
      this.data.ultima = hoy;
    }
    this.data.total += 1;
    try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); } catch (e) {}
  },
  line() {
    if (!this.data || !this.data.total) return '';
    const r = this.data.racha || 0;
    const extra = r > 1 ? ` · racha de ${r} día${r > 1 ? 's' : ''}` : '';
    return `Rosarios completados: ${this.data.total}${extra}`;
  }
};

/* Base de datos: mensajes de la Reina de la Paz, Medjugorje (1982-2026).
   Fuente: medjugorje.ws/es — descargados y verificados. Estructura: [{d:fecha, t:texto}] */
