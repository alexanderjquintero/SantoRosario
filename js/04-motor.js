

/* ============================================================
   1. CONSTRUCCIÓN DEL ROSARIO EN SENTIDO ANTIHORARIO
   ============================================================ */
const RX = 320, RY = 300, RR = 240;
/* Medalla Milagrosa: dije central de plata con TRES AROS que une el inicio y
   el fin de los misterios. La medalla ES una cuenta del rosario: en ella se
   anuncia el PRIMER misterio con su Padrenuestro, se rezan los cierres de la
   última decena y la Salve al final de todos los misterios. */
const MEDAL = { x: 320, y: 612, rx: 50, ry: 64 };
/* Cuentas del pendiente, entre la medalla (y=612) y el crucifijo (y≈930).
   El rezo comienza en el CRUCIFIJO y SUBE cuenta por cuenta:
   Cuenta 1 = p5 (y=814, la más próxima a la cruz) → Cuenta 2 = p4 (y=786)
   → Cuenta 3 = p1 (y=754) → Cuenta 4 = p2 (y=722) → Cuenta 5 = p3 (y=690, junto a la medalla).
   En el Rosario de la Gospa: Cruz → Contrición → Credo → Ofrecimiento →
   Oración por la Paz → Consagración por Venezuela. Las cinco cuentas del
   pendiente hacen la entrada del rosario extenso (y también la del normal). */
const INTRO_BEADS = [
  { id: 'p1', y: 754, label: 'Cuenta 3 · la de abajo' },
  { id: 'p2', y: 722, label: 'Cuenta 2 · en medio' },
  { id: 'p3', y: 690, label: 'Cuenta 1 · la de arriba, junto a la medalla' }
];

function beadInfo(d, k) {
  const a = 87 - d * 72 - k * (66 / 14);
  const r = k === 0 ? 12 : (k <= 10 ? 6.5 : 4.5);
  const id = k === 0 ? `d${d}b` : (k <= 10 ? `d${d}s${k - 1}` : `d${d}g${k - 11}`);
  const label = k === 0 ? `Decena ${d + 1} · Padrenuestro`
    : (k <= 10 ? `Ave María ${k} de 10`
      : ['Gloria', '¡Oh, buen Jesús!', 'María, Madre de Gracia', 'Santa María, Reina de la Paz'][k - 11] + ` (decena ${d + 1})`);
  return { a, r, id, label };
}
const beadXY = (a, r = RR) => [RX + r * Math.cos(a * Math.PI / 180), RY + r * Math.sin(a * Math.PI / 180)];

/* ---- forma de la camándula según el modo que se reza ---- */
function formaActual() {
  const key = (typeof app !== 'undefined' && app.modo) || 'gospa';
  return FORMA_CAMANDULA[key] || FORMA_CAMANDULA.gospa;
}

/* Distribución de cuentas de un grupo en su arco (antihorario).
   Devuelve lista de {id, a(ng), r, tipo, deco} con tipo: grande|chica|glo|paz|cierre. */
function cuentasDeGrupo(d, forma, labels) {
  /* SECUENCIA REAL (centromedjugorje.org), siempre hacia adelante:
     [cuenta grande: anuncio + Padrenuestro] -> [10 Ave Maria] -> ...
     -> [cuenta pequena decorativa del Gloria JUSTO POR DELANTE de la
     cuenta grande que sigue]. La cuenta grande queda DENTRO de las dos
     cuentas pequenas decorativas: el Gloria por delante (antes de la
     grande) y la Reina de la Paz por detrás (justo después de la grande,
     ya dentro del arco del grupo siguiente). Las cuentas pequenas que
     antes llevaban el Gloria y los rezos de cierre quedaron como cuentas
     DECORATIVAS y en ellas no se reza nada — sus rezos pasaron a la cuenta
     grande, respetando el orden que ya tienen. En el ultimo grupo quedan
     al final del arco, por delante de la medalla. El primer misterio no
     tiene cuenta grande (se quito por pedido expreso): su Padrenuestro se
     reza en la medalla y el anillo empieza directamente con la primera
     Ave Maria. */
  const nChica = forma.porGrupo, nCierre = forma.cierre;
  const sinPrimera = !!forma.sinPrimeraGrande && d === 0;
  const pPaz = forma.pequenas === true || forma.pequenas === 'ambas';
  const pGlo = !!forma.pequenas;
  const nDeco = (pGlo ? 1 : 0) + (pPaz ? 1 : 0) + nCierre;
  const hayNextBig = d < forma.grupos - 1;
  const GAP = 5.2;
  /* la cuenta 'paz' del grupo anterior se recoge JUSTO DETRAS de esta
     cuenta grande: el trio queda Gloria - cuenta grande - Reina de la Paz
     (pedido: la grande dentro de las dos cuentas pequenas) */
  const hayPazRecogida = !sinPrimera && d > 0 && pPaz;
  const totalMain = (sinPrimera ? 0 : 1) + (hayPazRecogida ? 1 : 0) + nChica;
  const spanBase = forma.grupos === 1 ? 354 : Math.min(66, (360 / forma.grupos) - 6);
  /* reserva al final del arco: espacio para las decorativas que preceden
     a la cuenta grande siguiente (Gloria y cierres); en el ultimo grupo
     son TODAS las decorativas propias, ante la medalla */
  const decoCola = hayNextBig ? (pGlo ? 1 : 0) + nCierre : nDeco;
  const reserva = decoCola > 0 ? decoCola * GAP + (hayNextBig ? GAP : 2) : 0;
  const spanMain = Math.max(10, spanBase - reserva);
  const a0 = forma.grupos === 1 ? 87 : 87 - d * (360 / forma.grupos);
  const aNext = a0 - (360 / forma.grupos);
  const step = spanMain / (totalMain - 1 || 1);
  const out = [];
  const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
  const num = forma.roman && ROM[d] ? ROM[d] : (d + 1);
  const nomGrupo = (labels.grupo || 'Decena').toLowerCase();
  let k = 0;
  if (!sinPrimera) {
    out.push({ a: a0 - k * step, r: 12, id: 'd' + d + 'b', tipo: 'grande', label: labels.grupo + ' ' + num + ' · ' + labels.grande });
    k++;
    if (hayPazRecogida) {
      const numPrev = forma.roman && ROM[d - 1] ? ROM[d - 1] : d;
      out.push({ a: a0 - k * step, r: 4.8, id: 'd' + (d - 1) + 'paz', tipo: 'paz', deco: true, label: 'Santa María, Reina de la Paz (' + nomGrupo + ' ' + numPrev + ')' });
      k++;
    }
  }
  for (let n = 1; n <= nChica; n++) {
    out.push({ a: a0 - k * step, r: nChica >= 10 ? 6.5 : 7.5, id: 'd' + d + 's' + (n - 1), tipo: 'chica', label: labels.chica + ' ' + n + ' de ' + nChica });
    k++;
  }
  /* cuentas pequenas decorativas propias: el Gloria (y los cierres) por
     DELANTE de la cuenta grande siguiente — la 'paz' de este grupo ya
     espera DETRAS de esa grande, cerrando el trío pedido. En el ultimo
     grupo van al final del arco, ante la medalla. */
  let dj = 0;
  const pushDeco = (id, tipo, label, a) => {
    out.push({ a: a, r: tipo === 'cierre' ? 4.5 : 4.8, id: id, tipo: tipo, deco: true, label: label });
    dj++;
  };
  if (hayNextBig) {
    for (let ci = 0; ci < nCierre; ci++) {
      const parts = labels.cierre.split(' · ');
      const lbl = (parts.length > 1 ? parts[Math.min(ci, parts.length - 1)] : labels.cierre) + ' (' + nomGrupo + ' ' + num + ')';
      pushDeco('d' + d + 'g' + ci, 'cierre', lbl, aNext + GAP * (ci + 1));
    }
    if (pGlo) pushDeco('d' + d + 'glo', 'glo', 'Gloria (' + nomGrupo + ' ' + num + ')', aNext + GAP * (nCierre + 1));
  } else {
    if (pGlo) pushDeco('d' + d + 'glo', 'glo', 'Gloria (' + nomGrupo + ' ' + num + ')', a0 - spanMain - 2 - GAP * (dj + 1));
    if (pPaz) pushDeco('d' + d + 'paz', 'paz', 'Santa María, Reina de la Paz (' + nomGrupo + ' ' + num + ')', a0 - spanMain - 2 - GAP * (dj + 1));
    for (let ci = 0; ci < nCierre; ci++) {
      const parts = labels.cierre.split(' · ');
      const lbl = (parts.length > 1 ? parts[Math.min(ci, parts.length - 1)] : labels.cierre) + ' (' + nomGrupo + ' ' + num + ')';
      pushDeco('d' + d + 'g' + ci, 'cierre', lbl, a0 - spanMain - 2 - GAP * (dj + 1));
    }
  }
  return out;
}

/* ============================================================
   1b. POSICIÓN NATURAL DE LAS CUENTAS: el hilo tiene movilidad.
   En lugar de un aro geométrico perfecto, cada cuenta cuelga de un hilo
   flexible: se simula una cuerda ligera (gravedad + tensión entre cuentas
   consecutivas + holgura irregular determinista) anclada a los aros de la
   medalla. El resultado es una camándula con caída orgánica, como la real.
   ============================================================ */
function layoutNatural(forma, modoKey) {
  const labels = etiquetasDeModo(modoKey);
  const ideal = {}, seq = [];
  for (let d = 0; d < forma.grupos; d++) {
    for (const c of cuentasDeGrupo(d, forma, labels)) {
      ideal[c.id] = beadXY(c.a);
      seq.push(c.id);
    }
  }
  /* semilla determinista: la misma forma produce siempre la misma caída */
  let seed = 20251211;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };

  const N = seq.length;
  const P = seq.map(id => [ideal[id][0] + (rnd() - 0.5) * 6.5, ideal[id][1] + (rnd() - 0.5) * 6.5]);
  const pin = seq.map((id, i) => i === 0 || i === N - 1); /* los aros de la medalla sostienen el anillo */
  const rest = [];
  for (let i = 0; i < N - 1; i++) {
    const dx = P[i + 1][0] - P[i][0], dy = P[i + 1][1] - P[i][1];
    rest.push(Math.hypot(dx, dy) * (0.92 + rnd() * 0.12)); /* hilo con holgura irregular */
  }
  const G = 0.21, KIDEAL = 0.013;
  for (let it = 0; it < 220; it++) {
    for (let i = 0; i < N; i++) {
      if (pin[i]) continue;
      P[i][1] += G;
      P[i][0] += (ideal[seq[i]][0] - P[i][0]) * KIDEAL;
      P[i][1] += (ideal[seq[i]][1] - P[i][1]) * KIDEAL;
    }
    for (let k = 0; k < 4; k++) {
      for (let i = 0; i < N - 1; i++) {
        const dx = P[i + 1][0] - P[i][0], dy = P[i + 1][1] - P[i][1];
        const dist = Math.hypot(dx, dy) || 0.001;
        const f = (dist - rest[i]) / dist * 0.5;
        const ox = dx * f, oy = dy * f;
        if (!pin[i]) { P[i][0] += ox; P[i][1] += oy; }
        if (!pin[i + 1]) { P[i + 1][0] -= ox; P[i + 1][1] -= oy; }
      }
      for (let i = 0; i < N; i++) if (pin[i]) { P[i][0] = ideal[seq[i]][0]; P[i][1] = ideal[seq[i]][1]; }
    }
  }
  /* las cuentas del pendiente también respiran: onda suave a lo largo del hilo */
  const pend = {};
  const pIds = ['p3', 'p2', 'p1', 'p4', 'p5'];
  const pY = { p3: 690, p2: 722, p1: 754, p4: 786, p5: 814 };
  pIds.forEach((id, i) => {
    pend[id] = [320 + Math.sin(i * 1.9 + 0.6) * 1.9, pY[id]];
  });
  const ring = seq.map((id, i) => ({ id, x: P[i][0], y: P[i][1] }));
  return { ring, pend, seq };
}

/* trazo suave (Catmull-Rom → Bézier) que une las cuentas: el hilo vivo */
function threadPath(pts) {
  if (!pts || pts.length < 3) return '';
  let d = 'M ' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ' C ' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
  }
  return d;
}

/* textura de madera real (imagen incrustada) para las cuentas */
const WOOD_TEX = 'assets/img/wood-textura.png';

function buildRosarySVG(onClickBead) {
  const svg = $('rosary-svg');
  svg.innerHTML = '';
  const forma = formaActual();
  const modoKey = (typeof app !== 'undefined' && app.modo) || 'gospa';
  const labels = etiquetasDeModo(modoKey);

  /* ---- posición natural de las cuentas: el hilo tiene movilidad ---- */
  const NAT = layoutNatural(forma, modoKey);
  const POS = {};
  NAT.ring.forEach(b => { POS[b.id] = [b.x, b.y]; });
  Object.keys(NAT.pend).forEach(id => { POS[id] = NAT.pend[id]; });

  /* geometría de la medalla (medida sobre la fotografía del usuario):
     cuerpo ovalado con TRES aros — dos arriba (inicio y fin de los misterios)
     y uno abajo (hacia el crucifijo) */
  const MEDAL_H = 140, MEDAL_W = Math.round(MEDAL_H * 0.7344);
  const MEDAL_TOP = 546, MEDAL_CY = MEDAL_TOP + MEDAL_H / 2;
  const AROS = { iniX: 0.8827, iniY: 0.1031, finX: 0.1126, finY: 0.1001, pieX: 0.4641, pieY: 0.9050 };
  const mAroX = f => 320 - MEDAL_W / 2 + f * MEDAL_W;
  const mAroY = f => MEDAL_TOP + f * MEDAL_H;
  const aroIniX = mAroX(AROS.iniX), aroIniY = mAroY(AROS.iniY);
  const aroFinX = mAroX(AROS.finX), aroFinY = mAroY(AROS.finY);
  const aroPieX = mAroX(AROS.pieX), aroPieY = mAroY(AROS.pieY);

  /* grupo con movilidad: todo el rosario cuelga y se balancea suave */
  const world = el('g', { class: 'rosary-world' });

  /* ---- degradados y sombras para el efecto 3D de las cuentas ---- */
  const defs = el('defs');

  // madera clara (Ave María) — centro luminoso arriba-izquierda, borde oscuro
  const gWood = el('radialGradient', { id: 'gradWood', cx: '38%', cy: '32%', r: '75%' });
  gWood.appendChild(el('stop', { offset: '0%', 'stop-color': '#fffbef' }));
  gWood.appendChild(el('stop', { offset: '45%', 'stop-color': '#efe6cf' }));
  gWood.appendChild(el('stop', { offset: '82%', 'stop-color': '#d8c9a4' }));
  gWood.appendChild(el('stop', { offset: '100%', 'stop-color': '#b3a077' }));
  defs.appendChild(gWood);

  // cuenta grande (Padrenuestro) — madera más cálida y oscura
  const gBig = el('radialGradient', { id: 'gradBig', cx: '38%', cy: '32%', r: '75%' });
  gBig.appendChild(el('stop', { offset: '0%', 'stop-color': '#f2e5c9' }));
  gBig.appendChild(el('stop', { offset: '50%', 'stop-color': '#ddc99e' }));
  gBig.appendChild(el('stop', { offset: '100%', 'stop-color': '#a98d5b' }));
  defs.appendChild(gBig);

  // dorada (cierre de decena)
  const gGold = el('radialGradient', { id: 'gradGoldP', cx: '38%', cy: '32%', r: '75%' });
  gGold.appendChild(el('stop', { offset: '0%', 'stop-color': '#fdf3d0' }));
  gGold.appendChild(el('stop', { offset: '55%', 'stop-color': '#e3bd6a' }));
  gGold.appendChild(el('stop', { offset: '100%', 'stop-color': '#a4761c' }));
  defs.appendChild(gGold);

  // azulada perla (cuenta pequena de Maria Reina de la Paz)
  const gPaz = el('radialGradient', { id: 'gradPaz', cx: '38%', cy: '32%', r: '75%' });
  gPaz.appendChild(el('stop', { offset: '0%', 'stop-color': '#f2f8ff' }));
  gPaz.appendChild(el('stop', { offset: '55%', 'stop-color': '#b6cfec' }));
  gPaz.appendChild(el('stop', { offset: '100%', 'stop-color': '#5e82ab' }));
  defs.appendChild(gPaz);

  // estados rezados
  const gDone = el('radialGradient', { id: 'gradDone', cx: '38%', cy: '32%', r: '75%' });
  gDone.appendChild(el('stop', { offset: '0%', 'stop-color': '#7da8d4' }));
  gDone.appendChild(el('stop', { offset: '55%', 'stop-color': '#3f6f9f' }));
  gDone.appendChild(el('stop', { offset: '100%', 'stop-color': '#1f4163' }));
  defs.appendChild(gDone);
  const gDoneD = el('radialGradient', { id: 'gradDoneD', cx: '38%', cy: '32%', r: '75%' });
  gDoneD.appendChild(el('stop', { offset: '0%', 'stop-color': '#d8e8f8' }));
  gDoneD.appendChild(el('stop', { offset: '55%', 'stop-color': '#9dc0e4' }));
  gDoneD.appendChild(el('stop', { offset: '100%', 'stop-color': '#6f97c4' }));
  defs.appendChild(gDoneD);
  const gDoneGold = el('radialGradient', { id: 'gradGold', cx: '38%', cy: '32%', r: '75%' });
  gDoneGold.appendChild(el('stop', { offset: '0%', 'stop-color': '#ffe9a8' }));
  gDoneGold.appendChild(el('stop', { offset: '55%', 'stop-color': '#cfa136' }));
  gDoneGold.appendChild(el('stop', { offset: '100%', 'stop-color': '#8a6919' }));
  defs.appendChild(gDoneGold);

  // cuenta activa (naranja ámbar)
  const gActive = el('radialGradient', { id: 'gradActive', cx: '38%', cy: '32%', r: '75%' });
  gActive.appendChild(el('stop', { offset: '0%', 'stop-color': '#ffd9a8' }));
  gActive.appendChild(el('stop', { offset: '55%', 'stop-color': '#ffd94d' }));
  gActive.appendChild(el('stop', { offset: '100%', 'stop-color': '#b45309' }));
  defs.appendChild(gActive);

  // madera del crucifijo
  const gCrossWood = el('linearGradient', { id: 'gradCross', x1: '0%', y1: '0%', x2: '100%', y2: '100%' });
  gCrossWood.appendChild(el('stop', { offset: '0%', 'stop-color': '#9a7b4f' }));
  gCrossWood.appendChild(el('stop', { offset: '45%', 'stop-color': '#7d6238' }));
  gCrossWood.appendChild(el('stop', { offset: '100%', 'stop-color': '#5b4423' }));
  defs.appendChild(gCrossWood);

  // sombra suave bajo las cuentas
  const fShadow = el('filter', { id: 'beadShadow', x: '-40%', y: '-40%', width: '180%', height: '180%' });
  const feS = el('feDropShadow', { dx: '1.5', dy: '2.5', stdDeviation: '1.6', 'flood-color': '#4a3f28', 'flood-opacity': '0.45' });
  fShadow.appendChild(feS);
  defs.appendChild(fShadow);

  // brillo especular: pequeña elipse blanca encima de cada cuenta
  const gShine = el('radialGradient', { id: 'gradShine', cx: '50%', cy: '50%', r: '50%' });
  gShine.appendChild(el('stop', { offset: '0%', 'stop-color': '#ffffff', 'stop-opacity': '0.85' }));
  gShine.appendChild(el('stop', { offset: '100%', 'stop-color': '#ffffff', 'stop-opacity': '0' }));
  defs.appendChild(gShine);

  /* textura de madera (imagen) con tinte propio para cada tipo de cuenta */
  const mkWood = (id, tinte, opTinte) => {
    const p = el('pattern', { id: id, patternUnits: 'userSpaceOnUse', width: 24, height: 24 });
    const im = el('image', { href: WOOD_TEX, x: 0, y: 0, width: 24, height: 24, preserveAspectRatio: 'none' });
    im.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', WOOD_TEX);
    p.appendChild(im);
    p.appendChild(el('rect', { width: 24, height: 24, fill: tinte, opacity: opTinte }));
    defs.appendChild(p);
  };
  mkWood('woodLight', '#f8ecd4', 0.38);  /* Ave Maria: madera clara */
  mkWood('woodBig', '#9a6a33', 0.45);    /* Padrenuestro: nogal medio */
  mkWood('woodGold', '#c9931f', 0.40);   /* cierre de decena: roble dorado */
  mkWood('woodPaz', '#e3edf8', 0.42);    /* Reina de la Paz: abilo muy claro */
  mkWood('woodDone', '#5b4423', 0.70);   /* cuenta ya rezada: nogal oscuro, como la madera del crucifijo */

  /* esfera: sombreado 3D comun sobre la textura */
  const gSphere = el('radialGradient', { id: 'gradSphere', cx: '36%', cy: '30%', r: '78%' });
  gSphere.appendChild(el('stop', { offset: '0%', 'stop-color': '#ffffff', 'stop-opacity': '0.30' }));
  gSphere.appendChild(el('stop', { offset: '42%', 'stop-color': '#ffffff', 'stop-opacity': '0.04' }));
  gSphere.appendChild(el('stop', { offset: '74%', 'stop-color': '#5a3d18', 'stop-opacity': '0.18' }));
  gSphere.appendChild(el('stop', { offset: '100%', 'stop-color': '#3c270e', 'stop-opacity': '0.5' }));
  defs.appendChild(gSphere);

  /* halo amarillo titilante de la cuenta activa */
  const gHalo = el('radialGradient', { id: 'gradHalo', cx: '50%', cy: '50%', r: '50%' });
  gHalo.appendChild(el('stop', { offset: '0%', 'stop-color': '#ffd640', 'stop-opacity': '0.9' }));
  gHalo.appendChild(el('stop', { offset: '55%', 'stop-color': '#ffd640', 'stop-opacity': '0.5' }));
  gHalo.appendChild(el('stop', { offset: '100%', 'stop-color': '#ffd640', 'stop-opacity': '0' }));
  defs.appendChild(gHalo);

  svg.appendChild(defs);
  svg.appendChild(world);

  /* ---- el hilo: trazo suave que atraviesa cada cuenta, con movilidad ---- */
  /* nace en el aro derecho de la medalla (inicio de los misterios), recorre
     todas las cuentas y vuelve al aro izquierdo (fin de los misterios);
     el aro inferior baja con el hilo hasta la anilla del crucifijo */
  const anclaIni = POS[NAT.seq[0]], anclaFin = POS[NAT.seq[NAT.seq.length - 1]];
  const hiloPts = [[aroIniX, aroIniY]].concat(NAT.ring.map(b => [b.x, b.y])).concat([[aroFinX, aroFinY]]);
  world.appendChild(el('path', { d: threadPath(hiloPts), class: 'chain chain-thread' }));
  const pendPts = [[aroPieX, aroPieY], NAT.pend.p3, NAT.pend.p2, NAT.pend.p1, NAT.pend.p4, NAT.pend.p5, [320, 800]];
  world.appendChild(el('path', { d: threadPath(pendPts), class: 'chain chain-thread' }));

  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
  for (let d = 0; d < forma.grupos; d++) {
    const cuentas = cuentasDeGrupo(d, forma, labels);
    /* número romano (o arábigo) al centro del arco, siguiendo la caída natural */
    const dp = cuentas.map(c => POS[c.id]);
    const ccx = dp.reduce((s, p) => s + p[0], 0) / dp.length;
    const ccy = dp.reduce((s, p) => s + p[1], 0) / dp.length;
    const vv = [RX - ccx, RY - ccy], vl = Math.hypot(vv[0], vv[1]) || 1;
    const mid = [ccx + vv[0] / vl * 46, ccy + vv[1] / vl * 46];
    const num = el('text', { x: mid[0], y: mid[1] + 9, class: 'decade-num' });
    num.textContent = forma.roman ? (ROMAN[d] || (d + 1)) : (d + 1);
    world.appendChild(num);

    for (const info of cuentas) {
      const [x, y] = POS[info.id];
      const halo = el('circle', { cx: x, cy: y, r: info.r + 7, class: 'halo', 'data-halo': info.id });
      const g = el('g', { 'data-bead': info.id, 'data-g': info.id });
      const fill = info.tipo === 'grande' ? 'url(#woodBig)' : (info.tipo === 'chica' ? 'url(#woodLight)' : (info.tipo === 'paz' ? 'url(#woodPaz)' : 'url(#woodGold)'));
      const stroke = info.tipo === 'grande' ? '#8a734a' : (info.tipo === 'chica' ? '#8f7e5d' : (info.tipo === 'paz' ? '#51708f' : '#8a6919'));
      const sw = info.tipo === 'grande' ? 1.6 : (info.tipo === 'chica' ? 1.1 : 1.0);
      const c = el('circle', { cx: 0, cy: 0, r: info.r, fill, stroke, 'stroke-width': sw, filter: 'url(#beadShadow)' });
      // brillo especular arriba-izquierda
      const shine = el('ellipse', { cx: -info.r * 0.32, cy: -info.r * 0.38, rx: info.r * 0.34, ry: info.r * 0.22, fill: 'url(#gradShine)' });
      g.appendChild(c);
      /* esfera de sombreado sobre la textura de madera */
      const shade = el('circle', { cx: 0, cy: 0, r: info.r, fill: 'url(#gradSphere)', 'pointer-events': 'none', class: 'bead-shade' });
      g.appendChild(shade);
      g.appendChild(shine);
      g.setAttribute('transform', `translate(${x} ${y})`);
      g.setAttribute('class', (info.tipo === 'grande' ? 'bead-big' : (info.tipo === 'chica' ? 'bead-p' : (info.tipo === 'paz' ? 'bead-paz' : 'bead-gold-p'))) + (info.deco ? ' bead-deco' : ''));
      if (info.deco) {
        /* cuenta decorativa: sin rótulo flotante y sin respuesta al toque o al cursor */
        world.appendChild(halo);
        world.appendChild(g);
      } else {
        const t = el('title'); t.textContent = info.label;
        g.appendChild(t);
        world.appendChild(halo);
        world.appendChild(g);
        g.addEventListener('click', () => onClickBead(info.id));
      }
    }
  }

  /* las cuentas decorativas se dibujan POR DELANTE (encima) de las cuentas grandes */
  svg.querySelectorAll('.bead-deco').forEach(function (n) { world.appendChild(n); });

  /* las cadenas que unen los aros de la medalla con el anillo se dibujan en la seccion de la medalla */

  /* ---- Medalla Milagrosa: dije central que une los misterios.
     La medalla ES una cuenta del rosario: en ella se reza el Gloria de cada
     decena, se anuncia el primer misterio y se canta la Salve al final de
     todos los misterios. Se muestra con una IMAGEN realista (fotografía);
     si la imagen no estuviera disponible, se dibuja en SVG. ---- */
  const DEFS = svg.querySelector('defs');

  /* plata pulida del anverso */
  const gSilv = el('linearGradient', { id: 'gradSilver', x1: '0%', y1: '0%', x2: '100%', y2: '100%' });
  gSilv.appendChild(el('stop', { offset: '0%', 'stop-color': '#f9fbfd' }));
  gSilv.appendChild(el('stop', { offset: '38%', 'stop-color': '#dde3ea' }));
  gSilv.appendChild(el('stop', { offset: '68%', 'stop-color': '#b7c0cb' }));
  gSilv.appendChild(el('stop', { offset: '100%', 'stop-color': '#edf0f4' }));
  DEFS.appendChild(gSilv);
  const gSilvIn = el('radialGradient', { id: 'gradSilverIn', cx: '50%', cy: '36%', r: '85%' });
  gSilvIn.appendChild(el('stop', { offset: '0%', 'stop-color': '#ffffff' }));
  gSilvIn.appendChild(el('stop', { offset: '55%', 'stop-color': '#e8ecf1' }));
  gSilvIn.appendChild(el('stop', { offset: '100%', 'stop-color': '#c6cdd8' }));
  DEFS.appendChild(gSilvIn);

  /* arcos para la inscripción grabada (oración de la Medalla Milagrosa) */
  DEFS.appendChild(el('path', { id: 'medalArcTop', fill: 'none',
    d: 'M ' + (MEDAL.x - 33.5) + ' ' + (MEDAL.y + 8.2) + ' A 34 47 0 1 1 ' + (MEDAL.x + 33.5) + ' ' + (MEDAL.y + 8.2) }));
  DEFS.appendChild(el('path', { id: 'medalArcBot', fill: 'none',
    d: 'M ' + (MEDAL.x - 30.3) + ' ' + (MEDAL.y - 26) + ' A 35 52 0 1 0 ' + (MEDAL.x + 30.3) + ' ' + (MEDAL.y - 26) }));


  const MEDAL_IMG = (typeof IMGS !== 'undefined' && IMGS && IMGS.medalla) || '';
  /* La medalla une CADA aro con el hilo: el aro derecho amarra el INICIO de las
     cuentas (la primera Ave María) y el aro izquierdo el FIN (la última cuenta
     del anillo); el aro inferior baja con el hilo hacia el crucifijo. El trazo
     del hilo (dibujado al inicio) conecta los tres aros con sus cuentas. */
  const medalGroup = el('g', { 'data-bead': 'center', class: 'medal-milagrosa' });

  /* halo de cuenta activa (elipse que rodea la medalla) */
  medalGroup.appendChild(el('ellipse', { cx: 320, cy: MEDAL_CY, rx: MEDAL_W / 2 + 13, ry: MEDAL_H / 2 + 13, class: 'halo', 'data-halo': 'center' }));

  /* los tres aros de conexión son parte de la fotografía real de la medalla */

  if (MEDAL_IMG) {
    /* fotografía realista de la Medalla Milagrosa (dije central) */
    medalGroup.appendChild(el('image', {
      href: MEDAL_IMG, class: 'medal-ring medal-img',
      x: 320 - MEDAL_W / 2, y: MEDAL_TOP, width: MEDAL_W, height: MEDAL_H,
      preserveAspectRatio: 'xMidYMid meet'
    }));
  } else {
    /* respaldo: dibujo SVG de la medalla */
  /* cuerpo ovalado de plata con doble borde grabado */
  medalGroup.appendChild(el('ellipse', { cx: MEDAL.x, cy: MEDAL.y, rx: MEDAL.rx, ry: MEDAL.ry, class: 'medal-ring', filter: 'url(#beadShadow)' }));
  medalGroup.appendChild(el('ellipse', { cx: MEDAL.x, cy: MEDAL.y, rx: MEDAL.rx - 4.5, ry: MEDAL.ry - 4.5, fill: 'none', stroke: '#9aa4b0', 'stroke-width': 1 }));
  medalGroup.appendChild(el('ellipse', { cx: MEDAL.x, cy: MEDAL.y, rx: MEDAL.rx - 9, ry: MEDAL.ry - 10, fill: 'url(#gradSilverIn)', stroke: '#aeb7c2', 'stroke-width': 0.9 }));

  /* inscripción alrededor: la oración de la Medalla Milagrosa */
  const insc = function (href, txt) {
    const t = el('text', { class: 'medal-insc' });
    const tp = el('textPath', { href: href, startOffset: '50%', 'text-anchor': 'middle' });
    tp.textContent = txt;
    t.appendChild(tp);
    medalGroup.appendChild(t);
  };
  insc('#medalArcTop', '¡OH MARÍA, SIN PECADO CONCEBIDA,');
  insc('#medalArcBot', 'RUEGA POR NOSOTROS QUE RECURRIMOS A TI');

  /* imagen grabada de la Virgen: halo, velo, vestido, brazos abiertos con
     rayos que brotan de sus manos, el mundo a sus pies y la serpiente vencida */
  const FIG = '#4d5866', FILL = '#f2f5f9', M = MEDAL;
  const fig = el('g', { class: 'medal-fig' });
  fig.appendChild(el('circle', { cx: M.x, cy: M.y - 28, r: 7, fill: '#ffffff', opacity: '0.75' }));
  fig.appendChild(el('path', { d: 'M ' + (M.x - 8) + ' ' + (M.y - 21.5) + ' Q ' + (M.x - 7.5) + ' ' + (M.y - 34.5) + ' ' + M.x + ' ' + (M.y - 34.5) + ' Q ' + (M.x + 7.5) + ' ' + (M.y - 34.5) + ' ' + (M.x + 8) + ' ' + (M.y - 21.5), fill: FILL, stroke: FIG, 'stroke-width': 1 }));
  fig.appendChild(el('circle', { cx: M.x, cy: M.y - 26.5, r: 3.2, fill: FILL, stroke: FIG, 'stroke-width': 0.9 }));
  fig.appendChild(el('path', { d: 'M ' + (M.x - 3.6) + ' ' + (M.y - 22.5) + ' L ' + (M.x + 3.6) + ' ' + (M.y - 22.5) + ' L ' + (M.x + 11.5) + ' ' + (M.y + 24.5) + ' Q ' + M.x + ' ' + (M.y + 28.5) + ' ' + (M.x - 11.5) + ' ' + (M.y + 24.5) + ' Z', fill: FILL, stroke: FIG, 'stroke-width': 1 }));
  fig.appendChild(el('path', { d: 'M ' + (M.x - 3.6) + ' ' + (M.y - 19.5) + ' Q ' + (M.x - 11.5) + ' ' + (M.y - 12) + ' ' + (M.x - 14) + ' ' + (M.y + 0.5), fill: 'none', stroke: FIG, 'stroke-width': 1.5, 'stroke-linecap': 'round' }));
  fig.appendChild(el('path', { d: 'M ' + (M.x + 3.6) + ' ' + (M.y - 19.5) + ' Q ' + (M.x + 11.5) + ' ' + (M.y - 12) + ' ' + (M.x + 14) + ' ' + (M.y + 0.5), fill: 'none', stroke: FIG, 'stroke-width': 1.5, 'stroke-linecap': 'round' }));
  fig.appendChild(el('circle', { cx: M.x - 14, cy: M.y + 1.5, r: 1.3, fill: FIG }));
  fig.appendChild(el('circle', { cx: M.x + 14, cy: M.y + 1.5, r: 1.3, fill: FIG }));
  /* rayos que brotan de sus manos, hacia abajo */
  const rayos = function (sx) {
    [[-52, 9], [-26, 11], [0, 12], [26, 11], [52, 9]].forEach(function (r) {
      const rad = (r[0] - 90) * Math.PI / 180;
      fig.appendChild(el('line', {
        x1: M.x + sx * 14, y1: M.y + 1.5,
        x2: M.x + sx * 14 + Math.cos(rad) * r[1], y2: M.y + 1.5 + Math.sin(rad) * r[1],
        stroke: FIG, 'stroke-width': 0.9, 'stroke-dasharray': '2 1.7', opacity: '0.85', 'stroke-linecap': 'round'
      }));
    });
  };
  rayos(-1); rayos(1);
  /* el mundo a sus pies y la serpiente */
  fig.appendChild(el('ellipse', { cx: M.x, cy: M.y + 31, rx: 10.5, ry: 3.6, fill: '#dfe4ea', stroke: FIG, 'stroke-width': 0.9 }));
  fig.appendChild(el('path', { d: 'M ' + (M.x - 9) + ' ' + (M.y + 34.5) + ' Q ' + (M.x - 3) + ' ' + (M.y + 37.5) + ' ' + (M.x + 4) + ' ' + (M.y + 34.8) + ' Q ' + (M.x + 9.5) + ' ' + (M.y + 33) + ' ' + (M.x + 13) + ' ' + (M.y + 35.4), fill: 'none', stroke: FIG, 'stroke-width': 1.1 }));
  fig.appendChild(el('circle', { cx: M.x + 13.6, cy: M.y + 35.5, r: 1.15, fill: FIG }));
  medalGroup.appendChild(fig);

  }

  const mtitle = el('title');
  mtitle.textContent = 'La Medalla Milagrosa · dije central con tres aros: une el INICIO y el FIN de los misterios; aquí se anuncia el primer misterio con su Padrenuestro y se reza la Salve al final de todos los misterios';
  medalGroup.appendChild(mtitle);
  medalGroup.addEventListener('click', function () { onClickBead('center'); });
  world.appendChild(medalGroup);

  /* ---- cuentas del pendiente (p1–p3): el rezo sube desde la Cuenta 1
         (p5, junto al crucifijo) hasta la Cuenta 5 (p3, junto a la medalla) ---- */
  const introLabels = {
    /* Etiquetas en orden p1 (abajo) → p3 (arriba). El rezo SUBE: la Cuenta 1
       es la más próxima al crucifijo (p5) y la Cuenta 5 la de junto a la medalla. */
    gospa: ['Cuenta 3 · Ofrecimiento del Rosario', 'Cuenta 4 · Oración por la Paz', 'Cuenta 5 · Consagración por Venezuela — junto a la medalla'],
    extenso: ['Cuenta 3 · Ofrecimiento del Rosario', 'Cuenta 4 · Oración por la Paz', 'Cuenta 5 · Consagración por Venezuela — junto a la medalla'],
    tradicional: ['Cuenta 1 · Padrenuestro — la más próxima al crucifijo', 'Cuenta 2 · Ave María ×3 — fe, esperanza y caridad', 'Cuenta 3 · (libre) — junto a la medalla'],
    corto: ['Cuenta 1 · Ofrecimiento — la más próxima al crucifijo', 'Cuenta 2 · (libre) — en medio', 'Cuenta 3 · (libre) — junto a la medalla'],
    nudos: ['Cuenta 1 · Oración inicial — la más próxima al crucifijo', 'Cuenta 2 · (libre) — en medio', 'Cuenta 3 · (libre) — junto a la medalla'],
    san_jose: ['Cuenta 1 · Oración inicial a San José — la más próxima al crucifijo', 'Cuenta 2 · (libre) — en medio', 'Cuenta 3 · (libre) — junto a la medalla'],
    nino_jesus: ['Cuenta 1 · El Verbo se hizo carne (×1) — la más próxima al crucifijo', 'Cuenta 2 · El Verbo se hizo carne (×2) — en medio', 'Cuenta 3 · El Verbo se hizo carne (×3) — junto a la medalla']
  };
  const intro = introLabels[modoKey] || null;
  const nIntro = forma.intro;
  if (nIntro > 0 && introLabels) {
    for (let i = 0; i < nIntro; i++) {
      const b = { id: `p${i + 1}`, label: introLabels[i] || `Cuenta ${i + 1}` };
      const [bpx, bpy] = POS[b.id];
      world.appendChild(el('circle', { cx: bpx, cy: bpy, r: 15, class: 'halo', 'data-halo': b.id }));
      const g = el('g', { 'data-bead': b.id });
      g.setAttribute('class', 'bead-p');
      g.setAttribute('transform', `translate(${bpx} ${bpy})`);
      const c = el('circle', { cx: 0, cy: 0, r: 8.5, fill: 'url(#woodLight)', stroke: '#8f7e5d', 'stroke-width': 1.2, filter: 'url(#beadShadow)' });
      const shadeP = el('circle', { cx: 0, cy: 0, r: 8.5, fill: 'url(#gradSphere)', 'pointer-events': 'none', class: 'bead-shade' });
      const shine = el('ellipse', { cx: -2.7, cy: -3.2, rx: 2.9, ry: 1.9, fill: 'url(#gradShine)' });
      const t = el('title'); t.textContent = b.label;
      g.appendChild(c); g.appendChild(shadeP); g.appendChild(shine); g.appendChild(t);
      world.appendChild(g);
      g.addEventListener('click', () => onClickBead(b.id));
    }
  }

  /* Dos cuentas más, sobre el crucifijo (Gospa y Rosario Extenso): son las
     Cuentas 1 y 2 — las PRIMERAS que se rezan, porque el rezo empieza en el
     crucifijo y sube cuenta por cuenta hacia la medalla. */
  if (modoKey === 'gospa' || modoKey === 'extenso') {
    const cuentasCruz = [
      { id: 'p4', y: 786, label: 'Cuenta 2 · Credo — sobre el crucifijo' },
      { id: 'p5', y: 814, label: 'Cuenta 1 · Acto de Contrición — la más próxima al crucifijo' }
    ];
    for (const bx of cuentasCruz) {
      const [bcx, bcy] = POS[bx.id];
      world.appendChild(el('circle', { cx: bcx, cy: bcy, r: 15, class: 'halo', 'data-halo': bx.id }));
      const gb = el('g', { 'data-bead': bx.id });
      gb.setAttribute('class', 'bead-p');
      gb.setAttribute('transform', 'translate(' + bcx + ' ' + bcy + ')');
      const cb = el('circle', { cx: 0, cy: 0, r: 8.5, fill: 'url(#woodLight)', stroke: '#8f7e5d', 'stroke-width': 1.2, filter: 'url(#beadShadow)' });
      const shadeP2 = el('circle', { cx: 0, cy: 0, r: 8.5, fill: 'url(#gradSphere)', 'pointer-events': 'none', class: 'bead-shade' });
      const sb = el('ellipse', { cx: -2.7, cy: -3.2, rx: 2.9, ry: 1.9, fill: 'url(#gradShine)' });
      const tb = el('title'); tb.textContent = bx.label;
      gb.appendChild(cb); gb.appendChild(shadeP2); gb.appendChild(sb); gb.appendChild(tb);
      world.appendChild(gb);
      gb.addEventListener('click', () => onClickBead(bx.id));
    }
  }

  /* ---- CRUCIFIJO: fotografía realista que cuelga y se balancea
     (con respaldo del dibujo SVG por si la imagen no estuviera disponible) ---- */
  world.appendChild(el('circle', { cx: 320, cy: 912, r: 82, class: 'halo', 'data-halo': 'cross' }));
  const crossOuter = el('g', {}); crossOuter.setAttribute('transform', 'translate(0 38)');
  const crossG = el('g', { class: 'cross-group cross-sway', 'data-bead': 'cross', 'data-cross': '1' });

  // anilla que une la cadena con el crucifijo
  crossG.appendChild(el('circle', { cx: 320, cy: 800, r: 7, fill: 'none', stroke: '#8a6919', 'stroke-width': 2.6 }));

  const CROSS_IMG = (typeof IMGS !== 'undefined' && IMGS && IMGS.crucifijo) || '';
  if (CROSS_IMG) {
    /* fotografía realista del crucifijo (madera y corpus de plata) */
    const CH = 196, CW = Math.round(CH * 0.481);
    crossG.appendChild(el('image', {
      href: CROSS_IMG, class: 'cross-img',
      x: 320 - CW / 2, y: 810, width: CW, height: CH,
      preserveAspectRatio: 'xMidYMid meet'
    }));
  } else {
    /* respaldo: dibujo SVG del crucifijo */
  // cuerpo de la cruz: dos brazos con degradado de madera + borde
  const armV = el('rect', { x: 312, y: 806, width: 16, height: 150, rx: 5, fill: 'url(#gradCross)', stroke: '#4a3a1e', 'stroke-width': 1.6, class: 'cross-arm cross-arm-v' });
  const armH = el('rect', { x: 284, y: 838, width: 72, height: 15, rx: 5, fill: 'url(#gradCross)', stroke: '#4a3a1e', 'stroke-width': 1.6, class: 'cross-arm cross-arm-h' });
  crossG.appendChild(armV);
  crossG.appendChild(armH);
  // INRI
  const inri = el('rect', { x: 306, y: 822, width: 28, height: 12, rx: 3, fill: '#f5efdd', stroke: '#8a6919', 'stroke-width': 1.2 });
  const inriT = el('text', { x: 320, y: 831.5, 'text-anchor': 'middle', style: 'font-size:7.5px; font-weight:700; fill:#6b5210; font-family:serif;' });
  inriT.textContent = 'INRI';
  crossG.appendChild(inri);
  crossG.appendChild(inriT);
  // cuerpo de Cristo estilizado (cabeza, torso, brazos, pies)
  const bodyG = el('g', { stroke: '#d9c9a8', 'stroke-width': 3.4, 'stroke-linecap': 'round', fill: 'none' });
  bodyG.appendChild(el('circle', { cx: 320, cy: 833, r: 4.6, fill: '#d9c9a8', stroke: 'none' }));       // cabeza
  bodyG.appendChild(el('path', { d: 'M320 838 L320 918' }));                                          // torso
  bodyG.appendChild(el('path', { d: 'M302 850 Q320 858 338 850' }));                                   // brazos
  bodyG.appendChild(el('path', { d: 'M320 918 L312 936 M320 918 L328 936' }));                         // piernas
  crossG.appendChild(bodyG);
  // corona de espinas: pequeño arco sobre la cabeza
  crossG.appendChild(el('path', { d: 'M312 831 Q320 824 328 831', stroke: '#8a6919', 'stroke-width': 1.4, fill: 'none' }));
  // corazón sagrado en la base
  crossG.appendChild(el('circle', { cx: 320, cy: 858, r: 4.5, class: 'cross-heart' }));

  }

  const ctitle = el('title'); ctitle.textContent = 'Por la señal de la Santa Cruz';
  crossG.appendChild(ctitle);
  crossOuter.appendChild(crossG);
  world.appendChild(crossOuter);
  crossG.addEventListener('click', () => onClickBead('cross'));
}

function updateBeads(steps, idx, prevIdx = -1) {
  const svg = $('rosary-svg');
  svg.querySelectorAll('[data-bead]').forEach(n => n.classList.remove('done', 'done-gold', 'active'));
  svg.querySelectorAll('[data-halo]').forEach(n => n.classList.remove('on'));
  svg.querySelectorAll('.cross-arm').forEach(n => n.classList.remove('done-arm', 'active-arm'));
  const cross = svg.querySelector('.cross-group');
  if (cross) cross.classList.remove('done-cross', 'active-cross');
  const medal = svg.querySelector('.medal-ring');
  medal.classList.remove('done', 'active');

  const cur = steps[idx];
  for (let i = 0; i < idx; i++) {
    const b = steps[i].bead;
    const node = svg.querySelector(`[data-bead="${b}"]`);
    if (!node) continue;
    if (b === 'center') { medal.classList.add('done'); continue; }
    if (b === 'cross') {
      cross.classList.add('done-cross');
      svg.querySelectorAll('.cross-arm').forEach(n => n.classList.add('done-arm'));
      continue;
    }
    node.classList.add(/d\d+g(lo|\d+)$/.test(b) ? 'done-gold' : (/d\d+paz$/.test(b) ? 'done-paz' : 'done'));
  }
  /* Secuencia real (centromedjugorje.org): el Gloria y los rezos de cierre
     (Madre de Gracia, ¡Oh, buen Jesús!, Reina de la Paz) se rezan en la
     cuenta grande que sigue a las Avemarías, antes de su anuncio y su
     Padrenuestro. Las cuentas pequeñas quedaron decorativas: por delante
     de la cuenta grande, sin rezo y sin respuesta al toque. */
  const b = cur.bead;
  if (b === 'center') medal.classList.add('active');
  else if (b === 'cross') {
    cross.classList.add('active-cross');
    svg.querySelectorAll('.cross-arm').forEach(n => n.classList.add('active-arm'));
  }
  else {
    const node = svg.querySelector(`[data-bead="${b}"]`);
    if (node) node.classList.add('active');
  }
  const halo = svg.querySelector(`[data-halo="${b}"]`);
  if (halo) halo.classList.add('on');

  /* animación al pasar cada cuenta: la cuenta recién rezada rebota + destello */
  if (prevIdx >= 0 && prevIdx < idx) {
    for (let i = prevIdx; i < idx; i++) {
      const pb = steps[i].bead;
      if (pb === 'cross' || pb === 'center') continue;
      const node = svg.querySelector(`[data-bead="${pb}"]`);
      if (!node || node.tagName.toLowerCase() !== 'g') continue;
      // rebote de la cuenta
      node.classList.remove('bead-anim');
      void node.getBoundingClientRect(); // reiniciar la animación
      node.classList.add('bead-anim');
      setTimeout(() => node.classList.remove('bead-anim'), 650);
      // destello (anillo que se expande)
      const tr = node.getAttribute('transform') || '';
      const m = tr.match(/translate\(([-\d.]+)[ ,]([-\d.]+)\)/);
      if (m) {
        const burst = el('circle', {
          cx: m[1], cy: m[2], r: 4,
          fill: 'none', stroke: '#ffd94d', 'stroke-width': 3,
          class: 'bead-burst'
        });
        svg.appendChild(burst);
        setTimeout(() => burst.remove(), 700);
      }
    }
  }
}

/* ============================================================
   2. SECUENCIA DE PASOS DEL ROSARIO
   ============================================================ */
function buildSteps(setKey) {
  const set = CONJUNTOS[setKey];
  const steps = [];
  const add = s => steps.push(s);

  /* El rosario empieza en el CRUCIFIJO y sube por las cinco cuentas del pendiente:
     Cuenta 1 (la más próxima a la cruz) → Cuenta 5 (junto a la medalla). */
  add({ kind: 'prayer', oracion: 'cruz', tag: 'Comenzamos', bead: 'cross', metaBead: 'La Cruz' });
  add({ kind: 'prayer', oracion: 'contricion', tag: 'Oraciones para comenzar · Cuenta 1', bead: 'p5', metaBead: 'Cuenta 1 · la más próxima al crucifijo' });
  add({ kind: 'prayer', oracion: 'credo', tag: 'Oraciones para comenzar · Cuenta 2', bead: 'p4', metaBead: 'Cuenta 2 · sobre el crucifijo' });
  add({ kind: 'prayer', oracion: 'ofrecimiento', tag: 'Oraciones para comenzar · Cuenta 3', bead: 'p1', metaBead: 'Cuenta 3 · en el pendiente' });
  add({ kind: 'prayer', oracion: 'oracion_paz', tag: 'Oraciones para comenzar · Cuenta 4', bead: 'p2', metaBead: 'Cuenta 4 · en el pendiente' });
  add({ kind: 'prayer', oracion: 'venezuela', tag: 'Consagración inicial · Cuenta 5', bead: 'p3', metaBead: 'Cuenta 5 · junto a la medalla' });

  set.misterios.forEach((m, d) => {
    const decena = d + 1;
    /* SECUENCIA REAL del Rosario (centromedjugorje.org), siempre hacia adelante:
       anuncio del misterio → Padrenuestro (cuenta grande) → 10 Avemarías →
       Gloria → María, Madre de Gracia → ¡Oh, buen Jesús! → Santa María,
       Reina de la Paz (rezos de cierre de la decena, todos en la CUENTA
       GRANDE que sigue, justo antes de su anuncio y su Padrenuestro; las
       cuentas pequeñas quedaron decorativas, por delante de la grande y sin
       rezo). Nunca se vuelve a una cuenta ya rezada. La primera decena no
       tiene cuenta grande (se quitó por pedido expreso): la medalla anuncia
       el misterio y lleva su Padrenuestro; tras la última decena los cierres
       terminan en la medalla, donde espera el final del rosario. */
    if (d === 0) {
      /* la cuenta grande del primer misterio se retiró: la medalla anuncia y reza el Padrenuestro */
      add({ kind: 'mystery', setKey, d, decena, tag: 'Decena 1 de 5 · Anuncio', bead: 'center', metaBead: 'La Medalla · anuncio del misterio' });
      add({ kind: 'prayer', oracion: 'padre_nuestro', tag: 'Decena 1 de 5', bead: 'center', metaBead: 'La Medalla · Padrenuestro', decena });
    } else {
      add({ kind: 'mystery', setKey, d, decena, tag: 'Decena ' + decena + ' de 5 · Anuncio', bead: 'd' + d + 'b', metaBead: 'Cuenta grande · anuncio del misterio' });
      add({ kind: 'prayer', oracion: 'padre_nuestro', tag: 'Decena ' + decena + ' de 5', bead: 'd' + d + 'b', metaBead: 'Cuenta grande · Decena ' + decena, decena });
    }
    for (let n = 1; n <= 10; n++) {
      add({ kind: 'prayer', oracion: 'ave_maria', tag: 'Decena ' + decena + ' de 5 · Ave María ' + n + ' de 10', bead: 'd' + d + 's' + (n - 1), metaBead: 'Cuenta ' + n + ' de 10', decena, aveN: n, mistIdx: d });
    }
    /* al finalizar las Avemarías: el Gloria y los rezos de cierre de la decena
       — Jaculatorio de María (Madre de Gracia), Oración de Fátima y Santa
       María, Reina de la Paz — se rezan en la CUENTA GRANDE que sigue, justo
       antes de su anuncio y su Padre Nuestro (las cuentas pequeñas quedaron
       decorativas, por delante de la grande y sin rezo). Los rezos de cierre
       se omiten si se eligió quitarlos en el arranque. */
    const anclaCierre = d + 1 < set.misterios.length ? 'd' + (d + 1) + 'b' : 'center';
    const metaCierre = anclaCierre === 'center' ? 'La Medalla · cierre de la decena ' + decena : 'Cuenta grande · cierre de la decena ' + decena;
    add({ kind: 'prayer', oracion: 'gloria', tag: 'Cierre de la decena ' + decena + ' · Gloria', bead: anclaCierre, metaBead: metaCierre, decena });
    if (!rosarioCfg.sinCierre) {
      add({ kind: 'prayer', oracion: 'madre_gracia', tag: 'Cierre de la decena ' + decena + ' · rezo 2 de 3', bead: anclaCierre, metaBead: metaCierre, decena });
      add({ kind: 'prayer', oracion: 'fatima', tag: 'Cierre de la decena ' + decena + ' · rezo 3 de 3', bead: anclaCierre, metaBead: metaCierre, decena });
      add({ kind: 'prayer', oracion: 'reina_paz', tag: 'Cierre de la decena ' + decena + ' · María Reina de la Paz', bead: anclaCierre, metaBead: metaCierre, decena });
    }
  });
    add({ kind: 'prayer', oracion: 'salve', tag: 'Tercera parte · Para terminar', bead: 'center', metaBead: 'La Medalla Milagrosa' });
  add({ kind: 'prayer', oracion: rosarioCfg.letanias === 'cortas' ? 'letanias_cortas' : 'letanias', tag: 'Tercera parte · Para terminar', bead: 'center', metaBead: 'La Medalla Milagrosa' });
  add({ kind: 'prayer', oracion: 'cordero', tag: 'Tercera parte · Para terminar', bead: 'center', metaBead: 'La Medalla Milagrosa' });
  add({ kind: 'prayer', oracion: 'reina_paz', tag: 'Invocación final', bead: 'center', metaBead: 'La Medalla Milagrosa' });

  return steps;
}

/* ============================================================
   2b. CONSTRUCCIÓN DE PASOS PARA LAS FORMAS SECUNDARIAS
   Reutiliza las mismas cuentas del rosario (5 decenas PN+10+cierre,
   o la estructura que cada coronilla requiera).
   ============================================================ */
function buildStepsModo(modoKey) {
  const modo = MODOS[modoKey];
  if (!modo) return [];
  if (typeof modo.buildSteps === 'function') return modo.buildSteps();

  const steps = [];
  const add = s => steps.push(s);
  add({ kind: 'prayer', oracion: 'cruz', tag: 'Comenzamos', bead: 'cross', metaBead: 'La Cruz' });

  const grupos = modo.grupos || (modoKey === 'siete_dolores' ? SIETE_DOLORES : (modoKey === 'san_miguel' ? MIGUEL_COROS : []));

  if (modo.tipo === 'decenas') {
    /* --- 5 decenas: PN grande + 10 cuentas + Gloria + oración propia --- */
    grupos.forEach((g, d) => {
      add({ kind: 'modo-grupo', modo: modoKey, gIdx: d, tag: `Decena ${d + 1} de ${grupos.length} · Anuncio`, bead: d === 0 ? 'center' : `d${d}b`, metaBead: d === 0 ? 'La Medalla · anuncio' : 'Cuenta grande · anuncio', decena: d + 1 });
      const pn = { misericordia: 'padre_eterno', liberacion: 'liberacion_cuenta_grande', sagrado_corazon: 'manso_humilde', nudos: 'padre_nuestro', san_jose: 'padre_nuestro' }[modoKey] || 'padre_nuestro';
      add({ kind: 'prayer', oracion: pn, tag: `Decena ${d + 1} de ${grupos.length}`, bead: `d${d}b`, metaBead: `Cuenta grande · Decena ${d + 1}`, decena: d + 1 });
      const aves = { misericordia: 'dolorosa_pasion', liberacion: 'liberacion_clamor', sagrado_corazon: 'sagrado_confio', nudos: 'ave_maria', san_jose: 'jose_hijo_david' }[modoKey] || 'ave_maria';
      for (let n = 1; n <= 10; n++) add({ kind: 'prayer', oracion: aves, tag: `Decena ${d + 1} de ${grupos.length} · Cuenta ${n} de 10`, bead: `d${d}s${n - 1}`, metaBead: `Cuenta ${n} de 10`, decena: d + 1, aveN: n, gIdx: d });
      add({ kind: 'prayer', oracion: 'gloria', tag: `Cierre de la decena ${d + 1} · Gloria`, bead: 'center', metaBead: 'La Medalla · Gloria', decena: d + 1 });
      const cierre = { misericordia: 'sangre_agua', sagrado_corazon: 'inmaculado_salvacion', nudos: 'nudos_decena', san_jose: 'jose_jaculatoria', liberacion: null }[modoKey];
      /* la oración de cierre pasa a la cuenta grande que sigue (o a la medalla
         en la última decena): la cuenta pequeña dorada quedó decorativa */
      if (cierre) {
        const anclaC = d + 1 < grupos.length ? `d${d + 1}b` : 'center';
        add({ kind: 'prayer', oracion: cierre, tag: `Cierre de la decena ${d + 1}`, bead: anclaC, metaBead: anclaC === 'center' ? 'La Medalla · cierre de la decena ' + (d + 1) : 'Cuenta grande · cierre de la decena ' + (d + 1), decena: d + 1 });
      }
    });
  } else if (modo.tipo === 'septenas') {
    /* --- Siete Dolores: 7 grupos de PN + 7 Avemarías + Gloria (cada grupo con su arco propio) --- */
    grupos.forEach((g, d) => {
      add({ kind: 'modo-grupo', modo: modoKey, gIdx: d, tag: `Dolor ${d + 1} de 7 · Anuncio`, bead: d === 0 ? 'center' : `d${d}b`, metaBead: d === 0 ? 'La Medalla · anuncio' : 'Cuenta grande · anuncio', decena: d + 1 });
      add({ kind: 'prayer', oracion: 'padre_nuestro', tag: `Dolor ${d + 1} de 7`, bead: `d${d}b`, metaBead: `Cuenta grande · Dolor ${d + 1}`, decena: d + 1 });
      for (let n = 1; n <= 7; n++) add({ kind: 'prayer', oracion: 'ave_maria', tag: `Dolor ${d + 1} de 7 · Ave María ${n} de 7`, bead: `d${d}s${n - 1}`, metaBead: `Cuenta ${n} de 7`, decena: d + 1, aveN: n, gIdx: d });
      add({ kind: 'prayer', oracion: 'gloria', tag: `Cierre del dolor ${d + 1} · Gloria`, bead: 'center', metaBead: 'La Medalla · Gloria', decena: d + 1 });
    });
    /* 3 Avemarías en honor de sus lágrimas (en la medalla) */
    for (let n = 1; n <= 3; n++) add({ kind: 'prayer', oracion: 'ave_maria', tag: `En honor de sus lágrimas · Ave María ${n} de 3`, bead: 'center', metaBead: 'La Medalla', gIdx: -1 });
  } else if (modo.tipo === 'coros') {
    /* --- San Miguel: 9 coros, PN + 3 Avemarías cada uno (cada coro con su arco propio) --- */
    grupos.forEach((g, d) => {
      add({ kind: 'modo-grupo', modo: modoKey, gIdx: d, tag: `Coro ${d + 1} de 9 · Invocación`, bead: `d${d}b`, metaBead: `Cuenta grande · Coro ${d + 1}`, decena: d + 1 });
      add({ kind: 'prayer', oracion: 'padre_nuestro', tag: `Coro ${d + 1} de 9`, bead: `d${d}b`, metaBead: `Cuenta grande · Coro ${d + 1}`, decena: d + 1 });
      for (let n = 1; n <= 3; n++) add({ kind: 'prayer', oracion: 'ave_maria', tag: `Coro ${d + 1} de 9 · Ave María ${n} de 3`, bead: `d${d}s${n - 1}`, metaBead: `Cuenta ${n} de 3`, decena: d + 1, aveN: n, gIdx: d });
    });
  } else if (modo.tipo === 'especial' && modoKey === 'nino_jesus') {
    /* --- Niño Jesús: 3× Verbum con PN en las cuentas iniciales, 12 misterios en 4 grupos de 3 --- */
    const ofrendas = ['Por la Santísima Trinidad', 'Por la Encarnación del Verbo', 'Por la Sagrada Familia'];
    for (let n = 1; n <= 3; n++) {
      add({ kind: 'prayer', oracion: 'nino_ini', tag: `Ofrecimiento ${n} de 3 · ${ofrendas[n - 1]}`, bead: `p${n}`, metaBead: n === 1 ? 'Cuenta 1 · la más próxima al crucifijo' : (n === 2 ? 'Cuenta 2 · en medio' : 'Cuenta 3 · la de arriba, junto a la medalla') });
      add({ kind: 'prayer', oracion: 'padre_nuestro', tag: `Ofrecimiento ${n} de 3`, bead: `p${n}`, metaBead: n === 1 ? 'Cuenta 1 · la más próxima al crucifijo' : (n === 2 ? 'Cuenta 2 · en medio' : 'Cuenta 3 · la de arriba, junto a la medalla') });
    }
    grupos.forEach((g, d) => {
      const grp = Math.floor(d / 3), pos = d % 3;
      add({ kind: 'modo-grupo', modo: modoKey, gIdx: d, tag: `Misterio ${d + 1} de 12 · Infancia de Jesús`, bead: `d${grp}b`, metaBead: `Cuenta grande · Grupo ${grp + 1}`, decena: grp + 1 });
      add({ kind: 'prayer', oracion: 'ave_maria', tag: `Misterio ${d + 1} de 12`, bead: `d${grp}s${pos}`, metaBead: `Cuenta ${pos + 1} del grupo ${grp + 1}`, decena: grp + 1, aveN: d + 1, gIdx: d });
    });
  }

  /* --- oraciones de cierre del modo --- */
  if (modoKey === 'misericordia') {
    add({ kind: 'prayer', oracion: 'sangre_agua', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
    add({ kind: 'prayer', oracion: 'misericordia_fin', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
  } else if (modoKey === 'sagrado_corazon') {
    add({ kind: 'prayer', oracion: 'sagrado_fin', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
  } else if (modoKey === 'liberacion') {
    add({ kind: 'prayer', oracion: 'liberacion_fin', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
  } else if (modoKey === 'san_jose') {
    add({ kind: 'prayer', oracion: 'jose_fin', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
  } else if (modoKey === 'nino_jesus') {
    add({ kind: 'prayer', oracion: 'gloria', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
    add({ kind: 'prayer', oracion: 'nino_fin', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
  } else if (modoKey === 'san_miguel') {
    add({ kind: 'prayer', oracion: 'gloria', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
    add({ kind: 'prayer', oracion: 'miguel_fin', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
  } else if (modoKey === 'siete_dolores') {
    add({ kind: 'prayer', oracion: 'salve', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
    add({ kind: 'prayer', oracion: 'dolores_fin', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
  } else if (modoKey === 'nudos') {
    add({ kind: 'prayer', oracion: 'salve', tag: 'Para terminar', bead: 'center', metaBead: 'La Medalla' });
    add({ kind: 'prayer', oracion: 'nudos_ini', tag: 'Oración de entrega', bead: 'center', metaBead: 'La Medalla' });
  }
  add({ kind: 'prayer', oracion: 'reina_paz', tag: 'Invocación final', bead: 'center', metaBead: 'La Medalla' });
  return steps;
}

/* Pasos para un modo dado: principal (gospa) o secundario */
function buildStepsAny(modoKey, setKey) {
  if (!modoKey || modoKey === 'gospa') return buildSteps(setKey);
  return buildStepsModo(modoKey);
}

/* Voces guía grabadas (TTS, offline): MP3 embebido + mapa de
   tiempos por palabra para sincronizar el resaltado. */
/* AUDIOS_GUIA (voces grabadas) se define en bloques <script> de datos al
   final del documento, repartido en trozos: si un visor trunca el archivo
   despues del codigo, la app sigue funcionando con la voz del navegador. */
/* ============================================================
   3. MOTOR DE ORACIÓN GUIADA (texto resaltado + voz grabada offline)
   ============================================================ */
const settings = (() => {
  const base = { wpm: 60, mode: 'word', voice: 'female', voiceURI: null, autoAdvance: true, dark: false, fs: 1, vibrate: true, wakelock: true, reminder: false };
  try {
    const s = Object.assign(base, JSON.parse(localStorage.getItem('gospa_settings') || '{}'));
    /* La voz masculina se retiró de las opciones: migrar a femenina */
    if (s.voice === 'male') s.voice = 'female';
    return s;
  }
  catch (e) { return base; }
})();
function saveSettings() {
  try { localStorage.setItem('gospa_settings', JSON.stringify(settings)); } catch (e) {}
}

const guiada = {
  tokens: [], lines: [], idx: 0, state: 'idle', timer: null,
  wpm: settings.wpm, onFinish: null, flat: '', drive: 'timer',
  /* audio embebido sincronizado */
  audioKey: null, audio: null, wordMap: null, syncRAF: null,

  load(container, prayer) {
    this.stop();
    container.innerHTML = '';
    this.tokens = []; this.lines = []; this.idx = 0; this.state = 'idle';

    let lines;
    if (prayer.lineas) {
      lines = prayer.lineas.map(l => {
        if (l.resp) {
          // la respuesta empieza en "ruega", "ten misericordia" o "ten piedad"
          let i = l.text.indexOf('ruega');
          if (i < 0) i = l.text.indexOf('ten misericordia');
          if (i < 0) i = l.text.indexOf('ten piedad');
          if (i < 0) return [{ text: l.text }];
          return [{ text: l.text.slice(0, i) }, { text: l.text.slice(i), resp: true }];
        }
        return [{ text: l.text }];
      });
    } else {
      lines = prayer.texto.split('\n').map(t => [{ text: t }]);
    }

    this.flat = '';
    lines.forEach(parts => {
      const lineEl = document.createElement('span');
      lineEl.className = 'line';
      const lineStart = this.tokens.length;
      parts.forEach(part => {
        part.text.split(/\s+/).filter(Boolean).forEach(word => {
          const s = document.createElement('span');
          s.className = 'w' + (part.resp ? ' resp' : '');
          s.textContent = word;
          const idx = this.tokens.length;
          const charStart = this.flat.length;
          const charEnd = charStart + word.length;
          this.flat += word + ' ';
          this.tokens.push({ el: s, word, charStart, charEnd });
          s.addEventListener('click', () => guiada.jumpTo(idx));
          lineEl.appendChild(s);
          lineEl.appendChild(document.createTextNode(' '));
        });
      });
      this.flat = this.flat.replace(/ $/, '\n');
      if (this.tokens.length > lineStart) {
        const lastTok = this.tokens[this.tokens.length - 1];
        lastTok.lineEnd = true;
        this.lines.push({
          el: lineEl, start: lineStart, end: this.tokens.length - 1,
          charStart: this.tokens[lineStart].charStart, charEnd: lastTok.charEnd
        });
      }
      container.appendChild(lineEl);
    });

    this.paint();
  },

  dur(word, isLineEnd) {
    let d = 60000 / this.wpm;
    const clean = word.replace(/[.,;:!?«»…¡¿"'()—–-]/g, '');
    if (clean.length >= 9) d *= 1.45;
    else if (clean.length >= 6) d *= 1.18;
    if (/[.,;:]$/.test(word)) d += Math.min((60000 / this.wpm) * 0.55, 650);
    if (/[.!?…»]$/.test(word)) d += Math.min((60000 / this.wpm) * 0.95, 1100);
    if (isLineEnd) d += 320;
    return Math.min(d, 2700);
  },

  paint() {
    const showDone = this.state !== 'idle';
    let pin = -1;
    if (settings.mode === 'focus') {
      pin = this.state === 'idle' ? 0 : (this.state === 'done' ? this.tokens.length - 1 : -1);
    }
    this.tokens.forEach((t, i) => {
      t.el.classList.toggle('done', showDone && i < this.idx);
      t.el.classList.toggle('active',
        (i === this.idx && (this.state === 'playing' || this.state === 'paused')) ||
        (pin >= 0 && i === pin));
    });
    if (settings.mode === 'line' || settings.mode === 'stage') this.paintLines();
    if (settings.mode === 'focus') this.paintFocus();
  },

  lineOf(idx) {
    for (let i = 0; i < this.lines.length; i++) {
      const L = this.lines[i];
      if (idx >= L.start && idx <= L.end) return i;
    }
    return this.lines.length - 1;
  },

  tokenAtChar(abs) {
    for (let i = 0; i < this.tokens.length; i++) {
      const t = this.tokens[i];
      if (abs >= t.charStart && abs < t.charEnd) return i;
    }
    let last = null;
    for (let i = 0; i < this.tokens.length; i++) {
      if (this.tokens[i].charStart <= abs) last = i; else break;
    }
    return last;
  },

  paintLines() {
    if (!this.lines.length) return;
    const done = this.state === 'done';
    const cur = this.lineOf(Math.min(this.idx, this.tokens.length - 1));
    const curL = this.lines[cur];
    const warming = curL && (this.idx - curL.start) / Math.max(1, curL.end - curL.start + 1) >= 0.55;
    this.lines.forEach((L, i) => {
      const elL = L.el;
      elL.classList.remove('lk-cur', 'lk-next1', 'lk-warming');
      elL.classList.toggle('has-cur', i === cur);
      if (done || i === cur) elL.classList.add('lk-cur');
      else if (i === cur + 1) elL.classList.add('lk-next1', ...(warming ? ['lk-warming'] : []));
    });
  },

  clearLineClasses() {
    this.lines.forEach(L => L.el.classList.remove('lk-cur', 'lk-next1', 'lk-warming', 'has-cur'));
  },

  paintFocus() {
    if (!this.lines.length || !this.tokens.length) return;
    const cur = this.lineOf(Math.min(this.idx, this.tokens.length - 1));
    this.lines.forEach((L, i) => L.el.classList.toggle('has-cur', i === cur));
  },

  scrollTo(i) {
    if (settings.mode === 'focus') return;
    const box = $('prayer-scroll');
    if (!box || !this.tokens.length) return;
    const targetEl = (settings.mode === 'line' || settings.mode === 'stage')
      ? (this.lines[this.lineOf(Math.min(i, this.tokens.length - 1))]?.el)
      : (this.tokens[i]?.el);
    if (!targetEl) return;

    const boxRect = box.getBoundingClientRect();
    const elRect = targetEl.getBoundingClientRect();
    const relTop = (elRect.top - boxRect.top) + box.scrollTop;
    const desiredScroll = Math.max(0, relTop - (box.clientHeight * 0.35) + (elRect.height / 2));

    if (Math.abs(box.scrollTop - desiredScroll) > 6) {
      box.scrollTo({ top: desiredScroll, behavior: 'smooth' });
    }
  },

  /* ---------- velocidad → playbackRate de la voz grabada ----------
     El audio se grabó a ritmo base 60 wpm. Ajustar la velocidad cambia
     playbackRate: la voz y el resaltado avanzan juntos. Hasta 250 wpm. */
  rate() {
    const r = settings.wpm / 60;
    return Math.min(4.2, Math.max(0.5, r));
  },
  applyRate() {
    if (this.audio) {
      try {
        this.audio.playbackRate = this.rate();
        if ('preservesPitch' in this.audio) this.audio.preservesPitch = false;
      } catch (e) {}
    }
  },

  /* ---------- control principal ---------- */
  play() {
    if (this.state === 'done') this.reset();
    if (!this.tokens.length) return;
    WakeLock.request();
    if (this.state === 'paused') {
      this.state = 'playing';
      updatePlayIcon();
      this.resumeDrive();
      return;
    }
    this.state = 'playing';
    updatePlayIcon();
    if (this.idx >= this.tokens.length) this.idx = 0;
    // prioridad: 1) voz grabada offline (si existe el audio del paso)
    //            2) voz del navegador   3) solo temporizador
    this.drive = 'timer';
    if (this.audioKey && AudioGuia.has(this.audioKey) && settings.voice !== 'off') {
      this.drive = 'audio';
      this.playEmbedded(this.idx);
      return;
    }
    if (voiceReader.enabled && voiceReader.ok) {
      this.drive = 'voice';
      voiceReader.speakFrom(this.idx);
      return;
    }
    this.tick();
  },

  resumeDrive() {
    if (this.drive === 'audio') {
      if (this.audio) { this.applyRate(); this.audio.play().catch(() => {}); this.watchSync(); }
      else this.playEmbedded(this.idx);
    }
    else if (this.drive === 'voice') voiceReader.speakFrom(this.idx);
    else this.tick();
  },

  /* ---------- audio embebido sincronizado ---------- */
  playEmbedded(fromIdx) {
    this.stopAudio();
    const a = AudioGuia.player(this.audioKey);
    if (!a) { this.drive = 'timer'; this.tick(); return; }
    this.audio = a;
    this.applyRate();
    // si el usuario saltó a una palabra, arrancar desde su instante
    const t = this.timeOfToken(fromIdx);
    if (t > 0.05) { try { a.currentTime = t; } catch (e) {} }
    a.onended = () => {
      if (this.drive === 'audio' && this.state === 'playing') this.finish();
    };
    a.play().then(() => this.watchSync()).catch(() => {
      // autoplay bloqueado: caer a temporizador
      this.drive = 'timer'; this.tick();
    });
  },

  timeOfToken(i) {
    if (!this.wordMap || !this.wordMap.length) return 0;
    const m = this.wordMap[Math.max(0, Math.min(i, this.wordMap.length - 1))];
    return m ? m.s : 0;
  },

  watchSync() {
    cancelAnimationFrame(this.syncRAF);
    const step = () => {
      if (this.drive !== 'audio' || this.state !== 'playing' || !this.audio) return;
      const t = this.audio.currentTime + 0.08; // pequeño adelanto visual
      // palabra actual = última cuyo inicio <= t
      let i = 0;
      while (i < this.wordMap.length - 1 && this.wordMap[i + 1].s <= t) i++;
      if (i !== this.idx) {
        this.idx = i;
        this.paint();
        this.scrollTo(this.idx);
      }
      if (!this.audio.ended && this.state === 'playing') this.syncRAF = requestAnimationFrame(step);
    };
    this.syncRAF = requestAnimationFrame(step);
  },

  tick() {
    clearTimeout(this.timer);
    if (this.state !== 'playing' || this.drive !== 'timer') return;
    const i = this.idx;
    if (i >= this.tokens.length) { this.finish(); return; }
    this.paint();
    this.scrollTo(i);
    const d = this.dur(this.tokens[i].word, this.tokens[i].lineEnd);
    this.timer = setTimeout(() => {
      this.idx = i + 1;
      if (this.idx >= this.tokens.length) this.finish();
      else this.tick();
    }, d);
  },

  onVoiceBoundary(tokenIdx) {
    if (this.drive !== 'voice' || this.state !== 'playing') return;
    clearTimeout(this.timer);
    this.idx = Math.max(0, Math.min(tokenIdx, this.tokens.length - 1));
    this.paint();
    this.scrollTo(this.idx);
  },

  pause() {
    if (this.state !== 'playing') return;
    clearTimeout(this.timer);
    cancelAnimationFrame(this.syncRAF);
    if (this.drive === 'audio') { try { this.audio?.pause(); } catch (e) {} }
    if (this.drive === 'voice') voiceReader.cancel();
    this.state = 'paused';
    this.paint();
    updatePlayIcon();
    WakeLock.release(); // al pausar se libera: la pantalla puede apagarse según el sistema
  },

  stop() {
    clearTimeout(this.timer);
    cancelAnimationFrame(this.syncRAF);
    this.stopAudio();
    voiceReader.cancel();
    this.drive = 'timer';
    this.state = 'idle';
    updatePlayIcon();
    WakeLock.release();
  },

  stopAudio() {
    if (this.audio) {
      try { this.audio.pause(); this.audio.currentTime = 0; } catch (e) {}
      this.audio.onended = null;
      this.audio = null;
    }
  },

  finish() {
    clearTimeout(this.timer);
    cancelAnimationFrame(this.syncRAF);
    if (this.state === 'done') return;
    this.idx = this.tokens.length;
    this.state = 'done';
    this.tokens.forEach(t => { t.el.classList.add('done'); t.el.classList.remove('active'); });
    if (settings.mode === 'line' || settings.mode === 'stage') this.paintLines();
    if (settings.mode === 'focus') this.paintFocus();
    updatePlayIcon();
    WakeLock.release();
    if (this.onFinish) this.onFinish();
  },

  jumpTo(i) {
    clearTimeout(this.timer);
    const wasPlaying = this.state === 'playing';
    this.idx = Math.max(0, Math.min(i, this.tokens.length));
    if (this.idx === this.tokens.length) { this.finish(); return; }
    this.state = wasPlaying ? 'playing' : 'paused';
    this.paint();
    this.scrollTo(this.idx);
    updatePlayIcon();
    if (wasPlaying) {
      if (this.drive === 'audio') this.playEmbedded(this.idx);
      else if (this.drive === 'voice') voiceReader.speakFrom(this.idx);
      else this.tick();
    }
  },

  reset() {
    clearTimeout(this.timer);
    cancelAnimationFrame(this.syncRAF);
    this.stopAudio();
    this.drive = 'timer';
    this.idx = 0; this.state = 'idle';
    this.tokens.forEach(t => t.el.classList.remove('done', 'active'));
    this.clearLineClasses();
    updatePlayIcon();
  },

  toggle() {
    if (this.state === 'playing') this.pause();
    else this.play();
  }
};

/* ============================================================
   AUDIO GUÍA GRABADO (offline, embebido en la app)
   AUDIOS_GUIA: { <clave>: { d: dataURI } } — cargado por build.py
   Los DataURI se convierten a <audio> bajo demanda y se cachean.
   ============================================================ */
const AudioGuia = {
  players: {},
  has(key) { return typeof AUDIOS_GUIA !== 'undefined' && !!AUDIOS_GUIA[key]; },
  player(key) {
    if (!this.has(key)) return null;
    if (!this.players[key]) {
      const a = new Audio(AUDIOS_GUIA[key].d);
      a.preload = 'auto';
      this.players[key] = a;
    }
    return this.players[key];
  },
  /* mapa de tiempos por palabra para sincronizar el resaltado */
  mapFor(key) {
    if (!this.has(key)) return null;
    return AUDIOS_GUIA[key].m || null;
  }
};

/* ============================================================
   WAKE LOCK: mantener la pantalla encendida durante la oración.
   Se solicita al reproducir y se libera al pausar/terminar/salir;
   si el navegador no lo soporta, no pasa nada (se respeta el sistema).
   ============================================================ */
const WakeLock = {
  sentinel: null,
  async request() {
    if (!settings.wakelock || this.sentinel) return;
    if (!('wakeLock' in navigator)) return;
    try {
      this.sentinel = await navigator.wakeLock.request('screen');
      this.sentinel.addEventListener('release', () => { this.sentinel = null; });
    } catch (e) { /* denegado: respetar configuración del sistema */ }
  },
  release() {
    try { this.sentinel?.release(); } catch (e) {}
    this.sentinel = null;
  },
  /* re-adquirir si la página vuelve a primer plano durante la oración */
  rebind() {
    if (document.visibilityState === 'visible' && guiada.state === 'playing') this.request();
    else if (document.visibilityState === 'hidden' && guiada.state === 'playing') guiada.pause();
  }
};
document.addEventListener('visibilitychange', () => WakeLock.rebind());

/* ============================================================
   RECORDATORIO DIARIO — 9:00 pm hora de Venezuela (VET, UTC-4)
   Para no terminar el día sin agradecer y rezar el Rosario.
   Notificación local del dispositivo (Service Worker si está
   disponible); se reprograma en cada apertura de la app.
   ============================================================ */
const Recordatorio = {
  timer: null,
  hoyCaracas(d = new Date()) {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Caracas', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
  },
  /* próxima 21:00 de Venezuela en epoch ms (VET = UTC-4 fijo, sin horario de verano) */
  proximaNueve() {
    const [y, m, d] = this.hoyCaracas().split('-').map(Number);
    let t = Date.UTC(y, m - 1, d, 21 + 4, 0, 0); /* 21:00 VET = 01:00 UTC del día siguiente */
    if (t <= Date.now()) t += 86400000;
    return t;
  },
  programar() {
    clearTimeout(this.timer);
    if (!settings.reminder || !('Notification' in window) || Notification.permission !== 'granted') return;
    const t = this.proximaNueve();
    this.timer = setTimeout(() => this.disparar(), Math.max(0, t - Date.now()));
    this.armarSW(t);
    /* si se abre la app dentro de la hora posterior al aviso de hoy y aún no se avisó, avisar ahora */
    const avisadoHoy = localStorage.getItem('rosario_ultimo_aviso') === this.hoyCaracas();
    const nueveHoy = t - 86400000;
    if (!avisadoHoy && Date.now() >= nueveHoy && Date.now() - nueveHoy < 3600000) {
      setTimeout(() => this.disparar(), 3000);
    }
  },
  async armarSW(at) {
    try {
      if (!('serviceWorker' in navigator)) return;
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && reg.active) reg.active.postMessage({ type: 'arm-reminder', at, icon: await makeIconDataURI(192) });
    } catch (e) {}
  },
  async disparar() {
    clearTimeout(this.timer);
    const hoy = this.hoyCaracas();
    if (localStorage.getItem('rosario_ultimo_aviso') === hoy) { this.programar(); return; }
    localStorage.setItem('rosario_ultimo_aviso', hoy);
    buzz(400);
    const titulo = '9:00 pm — Tiempo de agradecer y rezar el Rosario';
    const cuerpo = 'No termines el día sin agradecer. Reza el Rosario de la Gospa — Comunidad MIR Venezuela.';
    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) {
          await reg.showNotification(titulo, { body: cuerpo, tag: 'rosario-diario', icon: await makeIconDataURI(192), vibrate: [350, 150, 350, 150, 650], data: { url: './index.html' } });
          this.programar();
          return;
        }
      }
      if ('Notification' in window) new Notification(titulo, { body: cuerpo, tag: 'rosario-diario' });
    } catch (e) {}
    this.programar();
  },
  iniciar() { this.programar(); },
  detener() { clearTimeout(this.timer); this.timer = null; this.armarSW(0); }
};
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && settings.reminder) Recordatorio.programar();
});

function updatePlayIcon() {
  const playing = guiada.state === 'playing';
  $('ic-play').style.display = playing ? 'none' : 'block';
  $('ic-pause').style.display = playing ? 'block' : 'none';
  $('btn-play').title = playing ? 'Pausar (Espacio)' : 'Reproducir (Espacio)';
}

/* ============================================================
   LECTOR DE VOZ DEL NAVEGADOR (Web Speech API)
   ============================================================ */
const FEMALE_HINTS = ['mónica', 'monica', 'paulina', 'sabina', 'helena', 'elvira', 'laura', 'esperanza', 'marisol', 'dalia', 'paola', 'google español', 'female', 'mujer'];
const MALE_HINTS = ['jorge', 'diego', 'carlos', 'enrique', 'juan', 'álvaro', 'alvaro', 'lorenzo', 'pablo', 'andrés', 'andres', 'male', 'hombre'];

const voiceReader = {
  enabled: false, ok: false, voices: [], session: 0,
  init() {
    if (!('speechSynthesis' in window)) { this.ok = false; return; }
    const load = () => {
      const all = speechSynthesis.getVoices() || [];
      const es = all.filter(v => (v.lang || '').toLowerCase().startsWith('es'));
      this.voices = es.length ? es : all;
      this.ok = this.voices.length > 0;
    };
    load();
    if (speechSynthesis.onvoiceschanged !== undefined) speechSynthesis.onvoiceschanged = load;
  },
  pick(gender) {
    if (!this.voices.length) return null;
    const hints = gender === 'female' ? FEMALE_HINTS : MALE_HINTS;
    const score = v => {
      const n = (v.name || '').toLowerCase();
      let s = 0;
      if (hints.some(h => n.includes(h))) s += 8;
      if (n.includes('natural') || n.includes('google')) s += 4;
      if ((v.lang || '').toLowerCase().startsWith('es')) s += 1;
      return s;
    };
    return [...this.voices].sort((a, b) => score(b) - score(a))[0];
  },
  cancel() {
    this.session++;
    if ('speechSynthesis' in window) { try { speechSynthesis.cancel(); } catch (e) {} }
  },
  speakFrom(idx) {
    if (!this.ok || !('speechSynthesis' in window)) return;
    this.cancel();
    const K = guiada;
    if (!K.tokens.length || !K.lines.length) return;
    const sid = ++this.session;
    idx = Math.max(0, Math.min(idx, K.tokens.length - 1));
    let li = K.lines.findIndex(L => idx >= L.start && idx <= L.end);
    if (li < 0) li = K.lines.length - 1;
    // Cola de fragmentos cortos (~180 caracteres): los navegadores cortan
    // utterances largas a los pocos segundos; con trozos pequeños la cola
    // nunca se detiene y la lectura es continua hasta el final.
    const queue = [];
    let cur = { text: '', base: K.tokens[idx].charStart };
    const pushLine = (text, base) => {
      // partir líneas largas en frases para no superar ~180 chars
      let rest = text, b = base;
      while (rest.length) {
        let take = rest.length;
        if (take > 180) {
          const cut = Math.max(rest.lastIndexOf('. ', 180), rest.lastIndexOf(', ', 180), rest.lastIndexOf(' ', 180));
          take = cut > 60 ? cut + 1 : 180;
        }
        const piece = rest.slice(0, take).trim();
        if (piece) queue.push({ text: piece, base: b });
        b += take;
        rest = rest.slice(take);
      }
    };
    pushLine(K.flat.slice(K.tokens[idx].charStart, K.lines[li].charEnd), K.tokens[idx].charStart);
    for (let j = li + 1; j < K.lines.length; j++) {
      pushLine(K.flat.slice(K.lines[j].charStart, K.lines[j].charEnd), K.lines[j].charStart);
    }
    const voice = this.voices.find(v => v.voiceURI === settings.voiceURI) || null;
    // voz del navegador: escala con la velocidad elegida (hasta 250 wpm)
    const rate = Math.min(4.0, Math.max(0.5, settings.wpm / 60));
    const speakOne = k => {
      if (sid !== this.session) return;
      if (K.state !== 'playing') return;
      const item = queue[k];
      const u = new SpeechSynthesisUtterance(item.text);
      if (voice) u.voice = voice;
      u.lang = voice ? voice.lang : 'es-ES';
      u.rate = rate;
      const isLast = k === queue.length - 1;
      u.onboundary = ev => {
        if (sid !== this.session) return;
        const ti = K.tokenAtChar(item.base + (ev.charIndex || 0));
        if (ti !== null) K.onVoiceBoundary(ti);
      };
      u.onend = () => {
        if (sid !== this.session) return;
        if (isLast) { K.idx = K.tokens.length; if (K.state === 'playing') K.finish(); }
        else speakOne(k + 1);
      };
      u.onerror = () => {
        if (sid !== this.session) return;
        // Ante un error del sintetizador, seguir con el siguiente fragmento
        if (!isLast) setTimeout(() => speakOne(k + 1), 40);
        else if (K.state === 'playing') K.finish();
      };
      try { speechSynthesis.speak(u); } catch (e) {}
    };
    speakOne(0);
  }
};

function applyVoice() {
  const g = settings.voice || 'off';
  document.querySelectorAll('#voice-chips .chip').forEach(c => c.classList.toggle('chip-on', c.dataset.voice === g));
  voiceReader.enabled = false; // la voz grabada offline tiene prioridad
  const state = $('voice-state');
  if (g === 'off') {
    voiceReader.cancel();
    if (state) state.textContent = 'Sin voz';
    if (guiada.state === 'playing') { guiada.stopAudio(); guiada.drive = 'timer'; guiada.tick(); }
    return;
  }
  // preferir la voz grabada embebida; el navegador queda como respaldo
  const hasEmbedded = typeof AUDIOS_GUIA !== 'undefined' && Object.keys(AUDIOS_GUIA).length > 0;
  if (state) state.textContent = hasEmbedded ? 'Guía incluida (offline)' : 'Voz del navegador';
  voiceReader.init();
  /* la voz grabada offline tiene prioridad; si un paso no tiene grabación
     (p. ej. las meditaciones de las otras formas de rezar) lee la voz del navegador */
  voiceReader.enabled = true;
  if (guiada.state === 'playing') guiada.play();
}

/* ============================================================
   MÚSICA DE FONDO — 3 FUENTES:
   1) Acordes arpegiados generados con WebAudio (offline, siempre disponible)
   2) YouTube (se pega la URL; necesita internet)
   3) Archivo de audio propio (.mp3/.m4a…) guardado en IndexedDB → offline
   ============================================================ */
const AmbientMusic = {
  mode: 'chords',      // 'chords' | 'yt' | 'file'
  playing: false,
  volume: 65,
  // --- acordes WebAudio ---
  ctx: null, masterGain: null, timer: null, step: 0,
  chords: [
    [130.81, 196.00, 261.63, 329.63],  // C mayor (C3 G3 C4 E4)
    [110.00, 164.81, 220.00, 261.63],  // Am  (A2 E3 A3 C4)
    [ 87.31, 130.81, 174.61, 220.00],  // F   (F2 C3 F3 A3)
    [ 98.00, 146.83, 196.00, 246.94]   // G   (G2 D3 G3 B3)
  ],
  // --- YouTube ---
  ytId: null, ytPlayer: null, ytReady: false, ytLoadedId: null, ytState: -1,
  // --- archivo propio ---
  fileURL: null, fileName: null, fileId: null, audioEl: null,

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = (this.volume / 100) * 0.5;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return true;
  },

  /* ---------- control principal ---------- */
  toggle() { this.playing ? this.pause() : this.play(); },
  play() {
    this.playing = true;
    if (this.mode === 'chords') this.playChords();
    else if (this.mode === 'yt') this.playYT();
    else if (this.mode === 'file') this.playFile();
    else this.playChords();
    this.syncUI();
  },
  pause() {
    this.playing = false;
    this.stopChords();
    this.stopYT();
    this.stopFile();
    this.syncUI();
  },
  useChords() {
    this.pause();
    this.mode = 'chords';
    this.save();
    // ocultar el mini-reproductor de YouTube si estaba visible
    const holder = $('yt-player-box');
    if (holder) { holder.hidden = true; holder.innerHTML = ''; }
    this.syncUI();
  },

  /* ---------- 1) acordes arpegiados ---------- */
  playChords() {
    if (!this.ensureCtx()) return;
    this.arpeggio();
    clearInterval(this.timer);
    this.timer = setInterval(() => this.arpeggio(), 5200);
  },
  stopChords() {
    clearInterval(this.timer);
    this.timer = null;
  },
  arpeggio() {
    if (!this.playing || this.mode !== 'chords' || !this.ctx) return;
    const now = this.ctx.currentTime + 0.05;
    const freqs = this.chords[this.step % this.chords.length];
    const base = Math.max(0.35, this.volume / 100);
    this.step++;
    freqs.forEach((f, i) => {
      // cada nota entra 0.45 s después de la anterior: arpegio suave
      const t0 = now + i * 0.45;
      const dur = 4.6;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, t0);
      osc.frequency.exponentialRampToValueAtTime(f, t0 + dur);
      const peak = (i === 0 ? 0.42 : 0.34) * base;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(peak, t0 + 0.9);   // ataque lento
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); // liberación larga
      osc.connect(g); g.connect(this.masterGain);
      osc.start(t0); osc.stop(t0 + dur + 0.1);
    });
    // voz melodica suave una octava arriba, con retardo
    const mel = freqs[1] * 2;
    const t0m = now + 1.8;
    const oscM = this.ctx.createOscillator();
    const gM = this.ctx.createGain();
    oscM.type = 'sine';
    oscM.frequency.setValueAtTime(mel, t0m);
    gM.gain.setValueAtTime(0.0001, t0m);
    gM.gain.exponentialRampToValueAtTime(0.16 * base, t0m + 0.7);
    gM.gain.exponentialRampToValueAtTime(0.0001, t0m + 2.4);
    oscM.connect(gM); gM.connect(this.masterGain);
    oscM.start(t0m); oscM.stop(t0m + 2.6);
  },

  /* ---------- 2) YouTube (mini-reproductor visible en Ajustes) ---------- */
  parseYT(url) {
    const m = (url || '').match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
    return m ? m[1] : null;
  },
  setYT(url, name) {
    const id = this.parseYT(url);
    if (!id) return false;
    this.pause();
    this.mode = 'yt';
    this.ytId = id;
    // queda registrado en la biblioteca para reutilizarlo en próximos rosarios
    try { MusicLib.addYT(id, (name || '').trim()); MusicLib.render(); } catch (e) {}
    this.save();
    this.syncUI();
    return true;
  },
  ensureYTPlayer() {
    return new Promise((resolve, reject) => {
      // ya inicializado: reutilizar
      if (this.ytPlayer && this.ytReady) {
        // iframe plano (file://): cargar el video nuevo en el mismo iframe
        if (this.ytPlayer.__plainIframe) {
          if (this.ytLoadedId !== this.ytId) {
            this.ytPlayer.loadVideoById(this.ytId);
          }
          return resolve(this.ytPlayer);
        }
        return resolve(this.ytPlayer);
      }
      // file:// (archivo local con doble clic): la API JS de YouTube no puede
      // comunicarse con la página (postMessage con origen null falla), así que
      // usamos un iframe directo: el video reproduce con sus propios controles.
      if (location.protocol === 'file:') {
        const holder = $('yt-player-box');
        const sec = holder.closest('details');
        if (sec && !sec.open) sec.open = true;
        holder.hidden = false;
        holder.innerHTML = '';
        const ifr = document.createElement('iframe');
        const src = (autoplay) => `https://www.youtube.com/embed/${this.ytId}?autoplay=${autoplay ? 1 : 0}&loop=1&playlist=${this.ytId}&playsinline=1`;
        ifr.src = src(true);
        ifr.allow = 'autoplay; encrypted-media; picture-in-picture';
        ifr.allowFullscreen = true;
        holder.appendChild(ifr);
        const self = this;
        this.ytPlayer = {
          __plainIframe: true, iframe: ifr,
          setVolume() {},
          playVideo() { ifr.src = src(true); },
          pauseVideo() { ifr.src = src(false); },
          loadVideoById(id) { self.ytId = id; ifr.src = src(true); },
          getPlayerState() { return 1; },
          getCurrentTime() { return 0; }
        };
        this.ytLoadedId = this.ytId;
        this.ytReady = true;
        $('music-hint').textContent = 'YouTube: usa los controles del video para pausar o ajustar el volumen. (En modo archivo local, la app no puede controlar el video; en la versión web sí.)';
        resolve(this.ytPlayer);
        return;
      }
      return this.ensureYTPlayerAPI(resolve, reject);
    });
  },
  ensureYTPlayerAPI(resolve, reject) {
    const timeout = setTimeout(() => reject(new Error('YouTube no respondió (¿sin internet?)')), 20000);
    if (!window.YT || !YT.Player) {
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = () => { clearTimeout(timeout); reject(new Error('Sin conexión a YouTube')); };
      document.head.appendChild(s);
    }
    const tryInit = () => {
      if (!window.YT || !YT.Player) { setTimeout(tryInit, 300); return; }
      // mini-reproductor VISIBLE dentro del panel de ajustes (sección Música)
      const holder = $('yt-player-box');
      // abrir la sección Música para que el reproductor sea visible
      const sec = holder.closest('details');
      if (sec && !sec.open) sec.open = true;
      holder.hidden = false;
      holder.innerHTML = '';
      const inner = document.createElement('div');
      holder.appendChild(inner);
      this.ytPlayer = new YT.Player(inner, {
        width: '100%',
        height: '100%',
        videoId: this.ytId,
        playerVars: { autoplay: 1, controls: 1, modestbranding: 1, rel: 0, playsinline: 1 },
        events: {
          onReady: ev => {
            clearTimeout(timeout);
            this.ytReady = true;
            try { ev.target.setVolume(this.volume); } catch (e) {}
            resolve(this.ytPlayer);
            // si el autoplay queda bloqueado por el navegador, avisar
            setTimeout(() => {
              try {
                if (this.playing && this.mode === 'yt' && ev.target.getPlayerState() === -1) {
                  $('music-hint').textContent = 'Pulsa ▶ en el video si no comienza solo (el navegador bloquea el autoplay automático).';
                }
              } catch (e) {}
            }, 4000);
          },
          onError: () => {
            clearTimeout(timeout);
            $('music-hint').textContent = 'YouTube no pudo reproducir ese video (privado, eliminado o restringido). Prueba otro.';
          },
          onStateChange: ev => {
            this.ytState = ev.data;
            // 0 = ended → repetir en bucle mientras la música esté activa
            if (ev.data === 0 && this.playing && this.mode === 'yt') {
              try { ev.target.seekTo(0); ev.target.playVideo(); } catch (e) {}
            }
            // 1 = playing → reflejar en el botón del panel
            this.syncUI();
          }
        }
      });
    };
    tryInit();
  },
  async playYT() {
    try {
      const p = await this.ensureYTPlayer();
      if (this.ytId !== this.ytLoadedId) {
        if (p.loadVideoById) {
          p.loadVideoById(this.ytId);
          this.ytLoadedId = this.ytId;
        }
      }
      p.setVolume(this.volume);
      if (p.playVideo) p.playVideo();
    } catch (e) {
      this.playing = false;
      this.syncUI();
      $('music-hint').textContent = 'No se pudo cargar YouTube (¿sin internet?). Usa los acordes internos o un audio propio.';
    }
  },
  stopYT() {
    try { if (this.ytPlayer?.pauseVideo) this.ytPlayer.pauseVideo(); } catch (e) {}
  },

  /* ---------- 3) archivo propio (offline en IndexedDB) ---------- */
  async saveFile(file) {
    // se guarda en la biblioteca (IndexedDB + registro en localStorage) y se reproduce
    const it = await MusicLib.addFile(file);
    await this.loadFileItem(it);
    this.mode = 'file';
    this.save();
    this.play();
    MusicLib.render();
    return true;
  },
  /* carga un ítem de la biblioteca (archivo propio) y lo deja listo */
  async loadFileItem(it) {
    const rec = await IDBStorage.get('music', it.idb);
    if (!rec) throw new Error('audio no encontrado');
    if (this.fileURL) URL.revokeObjectURL(this.fileURL);
    this.fileURL = URL.createObjectURL(new Blob([rec.data], { type: rec.type }));
    this.fileName = it.name || rec.name;
    this.fileId = it.idb;
    if (this.audioEl) { try { this.audioEl.pause(); } catch (e) {} this.audioEl = null; }
  },
  /* reproduce un ítem de la biblioteca (YouTube o archivo) */
  async playItem(it) {
    try {
      if (it.kind === 'yt') {
        this.pause();
        this.mode = 'yt';
        this.ytId = it.id;
        this.save();
        this.syncUI();
        this.play();
      } else {
        this.pause();
        await this.loadFileItem(it);
        this.mode = 'file';
        this.save();
        this.syncUI();
        this.play();
      }
    } catch (e) {
      $('music-hint').textContent = 'No se pudo cargar esa música (puede haber sido borrada del dispositivo).';
      MusicLib.render();
    }
  },
  async loadSavedFile() {
    const rec = await IDBStorage.get('music', 'bg');
    if (rec) {
      if (this.fileURL) URL.revokeObjectURL(this.fileURL);
      this.fileURL = URL.createObjectURL(new Blob([rec.data], { type: rec.type }));
      this.fileName = rec.name;
    }
    return !!rec;
  },
  playFile() {
    if (!this.fileURL) { this.useChords(); return; }
    if (!this.audioEl) {
      this.audioEl = new Audio(this.fileURL);
      this.audioEl.loop = true;
    }
    this.audioEl.volume = this.volume / 100;
    this.audioEl.play().catch(() => {});
  },
  stopFile() {
    try { if (this.audioEl) this.audioEl.pause(); } catch (e) {}
  },

  /* ---------- persistencia y UI ---------- */
  save() {
    try {
      localStorage.setItem('gospa_music', JSON.stringify({
        mode: this.mode === 'yt' ? 'yt' : (this.mode === 'file' ? 'file' : 'chords'),
        ytId: this.mode === 'yt' ? this.ytId : null,
        fileId: this.mode === 'file' ? this.fileId : null
      }));
    } catch (e) {}
  },
  async restore() {
    let cfg = null;
    try { cfg = JSON.parse(localStorage.getItem('gospa_music') || 'null'); } catch (e) {}
    if (cfg?.mode === 'yt' && cfg.ytId) {
      this.mode = 'yt'; this.ytId = cfg.ytId;
    } else if (cfg?.mode === 'file' && cfg.fileId) {
      // ítem de la biblioteca (nuevo formato)
      const it = (typeof MusicLib !== 'undefined' ? MusicLib.items : []).find(i => i.kind === 'file' && i.idb === cfg.fileId);
      if (it) {
        try { await this.loadFileItem(it); this.mode = 'file'; }
        catch (e) { this.mode = 'chords'; }
      } else this.mode = 'chords';
    } else if (cfg?.mode === 'file') {
      // compatibilidad con la versión anterior (un único archivo "bg")
      const hasFile = await this.loadSavedFile();
      this.mode = hasFile ? 'file' : 'chords';
    } else this.mode = 'chords';
    // restaurar solo prepara el modo; no reproduce (autoplay bloqueado sin gesto)
    this.syncUI();
  },
  setVolume(v) {
    this.volume = Math.max(0, Math.min(100, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime((this.volume / 100) * 0.5, this.ctx.currentTime, 0.05);
    }
    if (this.audioEl) this.audioEl.volume = this.volume / 100;
    try { this.ytPlayer?.setVolume?.(this.volume); } catch (e) {}
    this.save();
    this.syncUI();
  },
  trackName() {
    if (this.mode === 'yt') {
      let name = 'YouTube · ' + (this.ytId || '');
      try { const it = MusicLib.items.find(i => i.kind === 'yt' && i.id === this.ytId); if (it) name = it.name; } catch (e) {}
      return '▶ ' + name;
    }
    if (this.mode === 'file' && this.fileName) return `📁 ${this.fileName} (guardado offline)`;
    return '🎹 Acordes de oración (generados, offline)';
  },
  syncUI() {
    $('settings-fab').classList.toggle('music-on', this.playing);
    $('ic-music-play').style.display = this.playing ? 'none' : 'block';
    $('ic-music-pause').style.display = this.playing ? 'block' : 'none';
    $('music-playpause').title = this.playing ? 'Pausar música' : 'Reproducir música';
    if (typeof VOL_SLIDER !== 'undefined' && VOL_SLIDER) VOL_SLIDER.set(this.volume, true);
    const mvb = $('mp-vol-bar');
    if (mvb) mvb.style.width = this.volume + '%';
    const tn = $('mp-track-name');
    if (tn) tn.textContent = this.trackName();
    const ms = $('music-state');
    if (ms) ms.textContent = this.mode === 'yt' ? 'YouTube' : (this.mode === 'file' ? 'Audio propio' : 'Acordes internos');
  }
};

/* Almacenamiento IndexedDB para archivos de audio (offline) */
const IDBStorage = {
  db: null,
  open() {
    return new Promise((resolve, reject) => {
      if (this.db) return resolve(this.db);
      const req = indexedDB.open('gospa_rosario', 1);
      req.onupgradeneeded = () => {
        req.result.createObjectStore('music');
      };
      req.onsuccess = () => { this.db = req.result; resolve(this.db); };
      req.onerror = () => reject(req.error);
    });
  },
  put(store, obj) {
    return this.open().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).put(obj, obj.id);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    }));
  },
  get(store, id) {
    return this.open().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readonly');
      const r = tx.objectStore(store).get(id);
      r.onsuccess = () => resolve(r.result || null);
      r.onerror = () => reject(r.error);
    }));
  },
  del(store, id) {
    return this.open().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    }));
  }
};

/* ============================================================
   BIBLIOTECA DE MÚSICAS GUARDADAS (YouTube + archivos propios)
   Cada canción queda registrada con su nombre para reutilizarla
   en los próximos rosarios. YouTube se guarda en localStorage
   (id + nombre); los archivos de audio se guardan en IndexedDB
   (el archivo completo) y en el registro se guarda su referencia.
   ============================================================ */
const MusicLib = {
  KEY: 'gospa_music_lib',
  items: [],
  load() {
    try { this.items = JSON.parse(localStorage.getItem(this.KEY)) || []; }
    catch (e) { this.items = []; }
    if (!Array.isArray(this.items)) this.items = [];
  },
  save() {
    try { localStorage.setItem(this.KEY, JSON.stringify(this.items)); } catch (e) {}
  },
  hasYT(id) { return this.items.some(i => i.kind === 'yt' && i.id === id); },
  addYT(id, name) {
    name = (name || '').trim();
    if (this.hasYT(id)) {
      const it = this.items.find(i => i.kind === 'yt' && i.id === id);
      if (name && it.name !== name) { it.name = name; this.save(); }
      return it;
    }
    const it = { kind: 'yt', id, name: name || ('YouTube · ' + id), ts: Date.now() };
    this.items.unshift(it);
    this.save();
    return it;
  },
  async addFile(file) {
    const idb = 'f' + Date.now().toString(36);
    const buf = await file.arrayBuffer();
    await IDBStorage.put('music', { id: idb, name: file.name, type: file.type || 'audio/mpeg', data: buf });
    const it = { kind: 'file', idb, name: (file.name || 'Audio propio').replace(/\.[^.]+$/, ''), ts: Date.now() };
    this.items.unshift(it);
    this.save();
    return it;
  },
  async remove(idx) {
    const it = this.items[idx];
    if (!it) return;
    if (it.kind === 'file') { try { await IDBStorage.del('music', it.idb); } catch (e) {} }
    // si la pista quitada era la que sonaba, volver a los acordes internos
    const suena = (it.kind === 'yt' && AmbientMusic.mode === 'yt' && AmbientMusic.ytId === it.id) ||
                  (it.kind === 'file' && AmbientMusic.mode === 'file' && AmbientMusic.fileId === it.idb);
    this.items.splice(idx, 1);
    this.save();
    this.render();
    if (suena) {
      AmbientMusic.useChords();
      $('music-hint').textContent = 'Se quitó la música que estaba sonando: volvieron los acordes internos.';
    }
  },
  playItem(it) { AmbientMusic.playItem(it); },
  render() {
    const box = $('music-lib');
    if (!box) return;
    box.innerHTML = '';
    if (!this.items.length) {
      const p = document.createElement('p');
      p.className = 'music-lib-empty';
      p.textContent = 'Aún no guardas músicas. Agrega una URL de YouTube o un archivo de audio y quedará aquí, con el nombre que le pongas, para tus próximos rosarios.';
      box.appendChild(p);
      return;
    }
    this.items.forEach((it, i) => {
      const row = document.createElement('div');
      row.className = 'ml-row';
      const cur = (it.kind === 'yt' && AmbientMusic.mode === 'yt' && AmbientMusic.ytId === it.id) ||
                  (it.kind === 'file' && AmbientMusic.mode === 'file' && AmbientMusic.fileId === it.idb);
      if (cur) row.classList.add('cur');
      const ic = document.createElement('span');
      ic.className = 'ml-ic';
      ic.textContent = it.kind === 'yt' ? '▶' : '📁';
      const name = document.createElement('span');
      name.className = 'ml-name';
      name.textContent = it.name;
      name.title = it.name + (it.kind === 'yt' ? ' · https://youtu.be/' + it.id : '');
      const tag = document.createElement('i');
      tag.className = 'ml-tag';
      tag.textContent = it.kind === 'yt' ? 'YouTube' : 'offline';
      name.appendChild(tag);
      const del = document.createElement('button');
      del.className = 'ml-del';
      del.type = 'button';
      del.textContent = '✕';
      del.title = 'Quitar de la lista';
      del.setAttribute('aria-label', 'Quitar ' + it.name);
      del.addEventListener('click', e => { e.stopPropagation(); this.remove(i); });
      row.appendChild(ic);
      row.appendChild(name);
      row.appendChild(del);
      row.addEventListener('click', () => this.playItem(it));
      box.appendChild(row);
    });
  }
};

/* ============================================================
   GESTOR DE MENSAJES DE LA MADRE
   Permite AGREGAR mensajes nuevos (fecha + texto) que se guardan
   en el dispositivo (localStorage) y se fusionan con la base
   existente de 861 mensajes (1982-2026). Los mensajes propios
   se pueden ver, buscar y borrar; la base original nunca se toca.
   ============================================================ */
const MisMensajes = {
  KEY: 'gospa_mis_mensajes',
  propios: [],
  load() {
    try { this.propios = JSON.parse(localStorage.getItem(this.KEY)) || []; }
    catch (e) { this.propios = []; }
    if (!Array.isArray(this.propios)) this.propios = [];
  },
  save() {
    try { localStorage.setItem(this.KEY, JSON.stringify(this.propios)); }
    catch (e) { /* almacenamiento lleno o bloqueado: seguir sin persistir */ }
  },
  /* lista combinada: base + propios, ordenada por fecha descendente */
  todos() {
    return [...MENSAJES_GOSPA, ...this.propios]
      .sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : 0));
  },
  esPropio(iso) { return this.propios.some(m => m.d === iso); },
  validar(d, t) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return 'La fecha debe tener formato AAAA-MM-DD.';
    const [y, m, dd] = d.split('-').map(Number);
    const dt = new Date(y, m - 1, dd);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== dd) return 'Esa fecha no existe en el calendario.';
    if (y < 1981) return 'La fecha no puede ser anterior a 1981 (primeros mensajes de Medjugorje).';
    const hoy = new Date(); hoy.setHours(23, 59, 59);
    if (dt.getTime() > hoy.getTime()) return 'La fecha no puede ser futura.';
    if (!t || t.trim().length < 10) return 'Escribe el mensaje (al menos 10 caracteres).';
    if (t.trim().length > 6000) return 'El mensaje es demasiado largo (máximo 6000 caracteres).';
    if (this.propios.some(m => m.d === d && m.t === t.trim())) return 'Ese mensaje ya está guardado con esa fecha.';
    return null;
  },
  agregar(d, t) {
    const err = this.validar(d, t);
    if (err) return err;
    this.propios.push({ d, t: t.trim(), propio: true });
    this.propios.sort((a, b) => (a.d < b.d ? 1 : -1));
    this.save();
    return null;
  },
  borrar(iso) {
    this.propios = this.propios.filter(m => m.d !== iso);
    this.save();
  }
};

/* ============================================================
   4. NAVEGACIÓN, PANTALLAS Y DESCARGA ZIP (SIN LIBRERÍAS EXTERNAS)
   ============================================================ */
const app = { setKey: null, modo: 'gospa', steps: [], idx: 0, startedAt: null, beadMap: {}, clockTimer: null, startClock: null };
let selectedSet = null;
let selectedModo = 'gospa'; // la forma principal es el Rosario de la Gospa

/* ============================================================
   CONFIGURACIÓN ANTES DEL REZO — antes de presionar play el sistema
   pregunta: (1) versión de las letanías (corta o larga) y (2) si se
   quitan, después de cada Gloria, el Jaculatorio de María (Madre de
   Gracia), la Oración de Fátima y la oración de la Reina de la Paz,
   que van antes del Padre Nuestro del misterio siguiente.
   ============================================================ */
const rosarioCfg = (() => {
  const base = { letanias: 'largas', sinCierre: false };
  try { return Object.assign(base, JSON.parse(localStorage.getItem('gospa_preconfig') || '{}')); }
  catch (e) { return base; }
})();
function saveRosarioCfg() {
  try { localStorage.setItem('gospa_preconfig', JSON.stringify(rosarioCfg)); } catch (e) {}
}

function saveState() {
  try { localStorage.setItem('gospa_rosario', JSON.stringify({ setKey: app.setKey, modo: app.modo, idx: app.idx, startedAt: app.startedAt, cfg: { letanias: rosarioCfg.letanias, sinCierre: !!rosarioCfg.sinCierre } })); } catch (e) {}
}
function loadSaved() {
  try { return JSON.parse(localStorage.getItem('gospa_rosario') || 'null'); } catch (e) { return null; }
}
function clearSaved() { try { localStorage.removeItem('gospa_rosario'); } catch (e) {} }

function showScreen(name) {
  $('screen-start').hidden = name !== 'start';
  $('screen-pray').hidden = name !== 'pray';
  $('screen-end').hidden = name !== 'end';
  $('controls-bar').hidden = name !== 'pray';
  $('btn-exit').hidden = name !== 'pray';
  // clase praying: muestra el praybar fijo y pliega el topbar durante el rezo
  document.body.classList.toggle('praying', name === 'pray');
  // sin controles de transporte (inicio/fin): ajustes se ancla abajo a la derecha
  $('bottom-dock').classList.toggle('no-transport', name !== 'pray');
  if (name !== 'pray') { guiada.stop(); WakeLock.release(); }
  clearInterval(app.clockTimer);
  if (name === 'pray') {
    const fmt = () => {
      if (!app.startClock) return;
      const s = Math.max(0, Math.round((Date.now() - app.startClock) / 1000));
      const mm = String(Math.floor(s / 60)).padStart(2, '0');
      const ss = String(s % 60).padStart(2, '0');
      $('meta-clock').textContent = `${mm}:${ss}`;
    };
    fmt();
    app.clockTimer = setInterval(fmt, 1000);
    updatePraybarTotal();
  } else {
    $('meta-clock').textContent = '—';
  }
}

/* Contador total de rosarios completados, siempre visible en el praybar */
function updatePraybarTotal() {
  const t = $('pb-total');
  if (t) t.textContent = `🌹 ${Historial.data ? Historial.data.total : 0}`;
}

/* El topbar reaparece al llegar al tope con scroll hacia arriba */
function setupScrollPeek() {
  let lastY = window.scrollY;
  let ticking = false;
  const evaluate = () => {
    const y = window.scrollY;
    const tb = $('topbar');
    if (document.body.classList.contains('praying')) {
      const atTop = y <= 4;
      const goingUp = y < lastY;
      tb.classList.toggle('peek', atTop && goingUp);
    } else {
      tb.classList.remove('peek');
    }
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(evaluate);
  }, { passive: true });
  // sin scroll físico (página que cabe entera): un giro de rueda hacia arriba
  // o un deslizamiento táctil ascendente en el tope también revela el topbar
  const reveal = () => {
    if (document.body.classList.contains('praying') && window.scrollY <= 4) {
      $('topbar').classList.add('peek');
      clearTimeout(reveal._t);
      reveal._t = setTimeout(() => $('topbar').classList.remove('peek'), 2600);
    }
  };
  window.addEventListener('wheel', ev => { if (ev.deltaY < -2) reveal(); }, { passive: true });
  let touchY = null;
  window.addEventListener('touchstart', ev => { touchY = ev.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchmove', ev => {
    if (touchY !== null && ev.touches[0].clientY - touchY > 18) reveal();
    touchY = null;
  }, { passive: true });
}

/* ============================================================
   SESIONES EXCLUYENTES + CONTROL DESLIZANTE PROPIO
   ============================================================ */
let SPD_SLIDER = null;
let VOL_SLIDER = null;

/* Al abrir una sesión (panel o modal) se cierran las demás */
function closeAllSessions(except) {
  const ids = ['settings-panel', 'menu-pop', 'tesoro-overlay', 'msg-overlay', 'formas-overlay', 'misterio-overlay', 'preplay-overlay', 'tour-overlay', 'pwa-info', 'cam-screen'];
  ids.forEach(id => {
    if (id === except) return;
    const el = $(id);
    if (el && !el.hidden) el.hidden = true;
  });
  if (except !== 'menu-pop') { const bm = $('btn-menu'); if (bm) bm.setAttribute('aria-expanded', 'false'); }
  if (except !== 'msg-overlay') { const add = $('msg-add'); if (add) add.hidden = true; }
}

/* ============================================================
   DIÁLOGO ANTES DE PRESIONAR PLAY — versión de las letanías
   (corta / larga) y si se quitan los rezos de cierre de cada
   decena (Jaculatorio de María, Fátima y Reina de la Paz).
   ============================================================ */
let ppPending = null;
function ppResumen() {
  const el = $('preplay-resumen');
  if (!el) return;
  const letTxt = $('pp-let-c').checked ? 'cortas' : 'largas';
  const cieTxt = $('pp-c-si').checked ? 'solo Gloria' : 'cierre completo';
  el.textContent = 'Letanías: ' + letTxt + ' · Cierre de decena: ' + cieTxt;
}
function openPrePlay(pend) {
  ppPending = pend || null;
  $('pp-let-l').checked = rosarioCfg.letanias !== 'cortas';
  $('pp-let-c').checked = rosarioCfg.letanias === 'cortas';
  $('pp-c-si').checked = !!rosarioCfg.sinCierre;
  $('pp-c-no').checked = !rosarioCfg.sinCierre;
  ['pp-let-l-wrap', 'pp-let-c-wrap', 'pp-c-no-wrap', 'pp-c-si-wrap'].forEach(id => {
    const w = $(id); if (w) w.classList.toggle('sel', w.querySelector('input').checked);
  });
  ppResumen();
  closeAllSessions('preplay-overlay');
  $('preplay-overlay').hidden = false;
}
function closePrePlay() { $('preplay-overlay').hidden = true; ppPending = null; }

/* Control escalonado propio (− / valor / +): NO es una barra deslizante.
   Un toque cambia un paso; mantener pulsado acelera (hasta 8 pasos/seg).
   También responde a las flechas del teclado. */
function makeStepper(el, opts) {
  if (!el) return null;
  const min = opts.min != null ? opts.min : 0;
  const max = opts.max != null ? opts.max : 100;
  const step = opts.step || 1;
  let val = opts.value != null ? opts.value : min;
  const btns = [...el.querySelectorAll('.st-btn')];
  const mid = el.querySelector('.st-mid b');
  const render = () => {
    if (mid) mid.textContent = opts.fmt ? opts.fmt(val) : String(Math.round(val));
    el.setAttribute('aria-valuenow', String(Math.round(val)));
    btns.forEach(b => {
      const d = +b.dataset.dir;
      b.disabled = (d < 0 && val <= min) || (d > 0 && val >= max);
    });
  };
  const bump = d => {
    const nv = Math.max(min, Math.min(max, val + d * step));
    if (nv === val) return;
    val = nv;
    render();
    if (opts.onInput) opts.onInput(val);
  };
  btns.forEach(b => {
    const d = +b.dataset.dir || 1;
    let t1 = null, t2 = null, speed = 320;
    const stop = () => { clearTimeout(t1); clearInterval(t2); t1 = t2 = null; speed = 320; };
    b.addEventListener('pointerdown', e => {
      e.preventDefault();
      bump(d);
      stop();
      t1 = setTimeout(() => {
        t2 = setInterval(() => {
          speed = Math.max(80, speed - 14);
          bump(d);
        }, speed);
      }, 420);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, stop));
    /* Teclado (Enter/Espacio) y lectores de pantalla generan 'click' sin pointerdown:
       e.detail === 0 distingue el click de teclado del click de ratón (evita doble pulso) */
    b.addEventListener('click', e => { if (e.detail === 0) bump(d); });
  });
  el.addEventListener('keydown', e => {
    let d = 0;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') d = 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') d = -1;
    else if (e.key === 'PageUp') d = 4;
    else if (e.key === 'PageDown') d = -4;
    else return;
    e.preventDefault();
    e.stopPropagation();
    bump(d);
  });
  const api = {
    get value() { return val; },
    set(v, silent) {
      val = Math.max(min, Math.min(max, Math.round(v)));
      render();
      if (!silent && opts.onInput) opts.onInput(val);
    }
  };
  api.set(val, true);
  return api;
}

function setWpm(n) {
  settings.wpm = Math.max(15, Math.min(250, Math.round(n)));
  guiada.wpm = settings.wpm;
  $('spd-num').textContent = settings.wpm;
  const spdState = $('spd-state');
  if (spdState) spdState.textContent = `${settings.wpm} pal/min`;
  if (typeof SPD_SLIDER !== 'undefined' && SPD_SLIDER) SPD_SLIDER.set(settings.wpm, true);
  document.querySelectorAll('#presets .chip').forEach(c => c.classList.toggle('chip-on', +c.dataset.wpm === settings.wpm));
  saveSettings();
  // la velocidad cambia en vivo: audio grabado (playbackRate) y voz del navegador
  guiada.applyRate();
  if (guiada.state === 'playing' && guiada.drive === 'voice') voiceReader.speakFrom(guiada.idx);
}

function applyFontSize() {
  document.documentElement.style.setProperty('--fs', settings.fs);
  document.querySelectorAll('#fsize-chips .chip').forEach(c => c.classList.toggle('chip-on', parseFloat(c.dataset.fs) === settings.fs));
}

function applyDark(on) {
  settings.dark = !!on;
  document.body.classList.toggle('dark', settings.dark);
  $('ic-moon').style.display = settings.dark ? 'none' : 'block';
  $('ic-sun').style.display = settings.dark ? 'block' : 'none';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', settings.dark ? '#141923' : '#2d5a87');
  saveSettings();
}

function applyMode() {
  const m = ['word', 'line', 'stage', 'focus'].includes(settings.mode) ? settings.mode : 'word';
  settings.mode = m;
  document.querySelectorAll('#mode-chips .chip').forEach(c => c.classList.toggle('chip-on', c.dataset.mode === m));
  const NAMES = { word: 'Texto completo', line: 'Línea a línea', stage: 'Concierto', focus: 'Palabra a palabra' };
  const ms = $('mode-state');
  if (ms) ms.textContent = NAMES[m];
  const lineLike = m === 'line' || m === 'stage';
  $('guiada-texto').classList.toggle('line-mode', lineLike);
  $('guiada-texto').classList.toggle('stage-mode', m === 'stage');
  $('prayer-card').classList.toggle('stage-mode', m === 'stage');
  $('guiada-texto').classList.toggle('focus-mode', m === 'focus');
  if (!lineLike) guiada.clearLineClasses();
  guiada.paint();
}

function renderDecadeJumps() { /* eliminado: los atajos de decenas se quitaron por pedido */ }

function startRosary(setKey, fromIdx = 0, modo = 'gospa') {
  const prevModo = app.modo;
  app.setKey = setKey;
  app.modo = (modo === 'gospa' || MODOS[modo]) ? modo : 'gospa';
  app.steps = buildStepsAny(app.modo, setKey);
  app.beadMap = {};
  app.steps.forEach((s, i) => { if (!(s.bead in app.beadMap)) app.beadMap[s.bead] = i; });
  if (app.modo !== prevModo) rebuildRosarySVG(); // camándula con la forma de este modo
  app.startedAt = (fromIdx > 0 && loadSaved()?.startedAt) || Date.now();
  app.startClock = app.startedAt;
  $('pb-bar').style.width = '0%';
  showScreen('pray');
  window.scrollTo({ top: 0 });
  goToStep(fromIdx, false);
}

function goToStep(i, autoplay = false) {
  const prevIdx = app.idx;
  app.idx = Math.max(0, Math.min(i, app.steps.length - 1));
  const step = app.steps[app.idx];
  guiada.stop();
  buzz();
  $('end-flag').hidden = true;
  $('btn-next').classList.remove('glow');
  $('step-tag').textContent = step.tag;
  $('meta-step').textContent = `Paso ${app.idx + 1} de ${app.steps.length}`;

  const mImg = $('mystery-img');
  const note = $('mystery-note');
  const cita = $('mn-cita');
  const mnRow = $('mn-row');
  mnRow.classList.remove('compact'); /* la info reducida solo aplica a las Avemarías de un misterio */
  if (step.kind === 'modo-grupo') {
    /* anuncio/meditación de un grupo de una forma secundaria */
    const modo = MODOS[step.modo];
    const grupos = step.modo === 'siete_dolores' ? SIETE_DOLORES : (step.modo === 'san_miguel' ? MIGUEL_COROS : (modo.grupos || []));
    const g = grupos[step.gIdx] || grupos[0] || {};
    $('step-title').textContent = g.nombre || g.titulo;
    note.hidden = false;
    $('mn-title').textContent = `${modo.nombre}`;
    $('mn-text').hidden = false;
    $('mn-text').textContent = g.texto || '';
    cita.hidden = !g.cita;
    cita.textContent = g.cita ? `Lectura: ${g.cita}` : '';
    mImg.hidden = true;
    guiada.audioKey = null;
    guiada.wordMap = null;
    guiada.load($('guiada-texto'), { texto: `${g.texto || ''}\n${g.intencion ? 'Intención: ' + g.intencion : ''}` });
    $('meta-decada').textContent = etiquetaDecenaDe(app.modo, step.decena);
    $('btn-next').title = 'Continuar (→)';
    setTimeout(() => { if (app.steps[app.idx] === step) $('btn-next').classList.add('glow'); }, 1000);
  } else if (step.kind === 'mystery') {
    const set = CONJUNTOS[step.setKey];
    const m = set.misterios[step.d];
    $('step-title').textContent = m.nombre;
    note.hidden = false;
    $('mn-title').textContent = `${set.nombre} · Misterio ${step.d + 1}`;
    $('mn-text').hidden = true;
    cita.hidden = !m.cita;
    cita.textContent = m.cita ? `Lectura: ${m.cita}` : '';
    const _msrc = imgSrc(set.imgKey);
    mImg.hidden = !_msrc;
    if (_msrc) mImg.src = _msrc;
    guiada.audioKey = `m_${step.setKey}_${step.d}`;
    guiada.wordMap = AudioGuia.mapFor(guiada.audioKey);
    guiada.load($('guiada-texto'), { texto: `${m.texto}\nIntención: ${m.intencion}` });
    $('meta-decada').textContent = etiquetaDecenaDe(app.modo, step.decena || step.d + 1) || `Decena ${step.d + 1} de 5`;
    $('btn-next').title = 'Rezar el Padrenuestro (→)';
    setTimeout(() => { if (app.steps[app.idx] === step) $('btn-next').classList.add('glow'); }, 1000);
  } else {
    const o = ORACIONES[step.oracion] || ORACIONES_EXTRA[step.oracion];
    $('step-title').textContent = o.titulo;
    if (step.mistIdx !== undefined) {
      const set = CONJUNTOS[step.mistSet || app.setKey];
      const m = set.misterios[step.mistIdx];
      note.hidden = false;
      /* info reducida durante las Avemarías: solo imagen (40%) + título (60%), en una línea */
      mnRow.classList.add('compact');
      $('mn-title').textContent = m.nombre;
      $('mn-text').hidden = true;
      cita.hidden = true;
      const _msrc = imgSrc(set.imgKey);
      mImg.hidden = !_msrc;
      if (_msrc) mImg.src = _msrc;
    } else if (o.nota) {
      note.hidden = false;
      $('mn-title').textContent = o.nota;
      $('mn-text').hidden = true;
      cita.hidden = !o.cita;
      cita.textContent = o.cita ? `Lectura: ${o.cita}` : '';
      mImg.hidden = true;
    } else {
      note.hidden = true;
      cita.hidden = !o.cita;
      if (!o.cita) cita.hidden = true;
      cita.textContent = o.cita ? `Lectura: ${o.cita}` : '';
      mImg.hidden = true;
    }
    const isLast = app.idx === app.steps.length - 1;
    $('btn-next').title = isLast ? 'Terminar el Rosario (→)' : 'Avanzar (→)';
    $('meta-decada').textContent = etiquetaDecenaDe(app.modo, step.decena) || (step.bead === 'center' ? 'Cierre del Rosario' : 'Oraciones iniciales');
    guiada.audioKey = step.oracion;
    guiada.wordMap = AudioGuia.mapFor(guiada.audioKey);
    guiada.load($('guiada-texto'), o);
  }

  if (autoplay) {
    setTimeout(() => {
      if (guiada.state === 'idle' && app.steps[app.idx] === step) guiada.play();
    }, 450);
  }

  $('meta-bead').textContent = step.metaBead;
  updateBeads(app.steps, app.idx, prevIdx);
  $('pb-bar').style.width = `${(app.idx / (app.steps.length - 1)) * 100}%`;
  $('btn-prev').disabled = app.idx === 0;
  $('prayer-scroll').scrollTop = 0;
  saveState();
}

function nextStep() {
  guiada.stop();
  if (app.idx >= app.steps.length - 1) { showEnd(); return; }
  goToStep(app.idx + 1, $('auto-advance').checked);
}

function prevStep() {
  guiada.stop();
  if (app.idx === 0) return;
  goToStep(app.idx - 1, false);
}

function showEnd() {
  clearSaved();
  guiada.stop();
  Historial.register();
  updatePraybarTotal();
  const secs = Math.max(60, Math.round((Date.now() - app.startedAt) / 1000));
  const mm = Math.floor(secs / 60);
  const { aves, padres } = statsDeModo(app.steps);
  const modo = app.modo === 'gospa' ? null : MODOS[app.modo];
  $('end-stats').innerHTML = `
    <div class="stat"><b>${mm}</b><span>minutos de oración</span></div>
    <div class="stat"><b>${app.steps.length}</b><span>pasos recorridos</span></div>
    <div class="stat"><b>${aves}</b><span>${app.modo === 'gospa' ? 'Ave Marías rezadas' : 'Avemarías de esta coronilla'}</span></div>
    ${padres ? `<div class="stat"><b>${padres}</b><span>Padrenuestros rezados</span></div>` : ''}`;
  $('end-hist').textContent = Historial.line();
  if (modo) {
    $('end-quote-text').textContent = modo.sub ? `Has rezado ${modo.nombre}: ${modo.sub}.` : `Has rezado ${modo.nombre}.`;
    $('end-quote-src').textContent = modo.nombre + ' · ' + (modo.sub || '');
  } else {
    $('end-quote-text').textContent = MENSAJE_FINAL.texto;
    $('end-quote-src').textContent = MENSAJE_FINAL.fuente;
  }
  $('end-cierre').textContent = MENSAJE_FINAL.cierre;
  showScreen('end');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Mensaje aleatorio de la Virgen al terminar el rosario
  setTimeout(() => showMessageModal(), 900);
}

function renderStart() {
  const hoy = new Date().getDay();
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  selectedSet = selectedSet || conjuntoDeHoy();
  const hoySet = CONJUNTOS[selectedSet];
  $('today-line').textContent = `Hoy es ${DIAS[hoy]} · toca rezar los ${hoySet.nombre.toLowerCase()}`;
  const cards = $('cards');
  cards.innerHTML = '';
  for (const [key, set] of Object.entries(CONJUNTOS)) {
    const btn = document.createElement('button');
    btn.className = 'card' + (key === selectedSet ? ' sel' : '');
    const isToday = set.diasNum.includes(hoy);
    const imgTag = imgSrc(set.imgKey)
      ? `<img class="card-img" src="${imgSrc(set.imgKey)}" alt="${set.nombre}">`
      : `<img class="card-img" src="${buildFallbackDataURI(set.nombre, set.fallbackBg)}" alt="${set.nombre}">`;
    btn.innerHTML = `
      ${isToday ? '<span class="card-today">Hoy</span>' : ''}
      <span class="card-check"><svg viewBox="0 0 24 24" class="ic"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" fill="currentColor"/></svg></span>
      ${imgTag}
      <span class="card-body">
        <span class="card-name">${set.nombre}</span>
        <span class="card-days">${set.dias}</span>
        <span class="card-sub">${set.sub}</span>
      </span>`;
    btn.addEventListener('click', () => {
      selectedSet = key;
      cards.querySelectorAll('.card').forEach(c => c.classList.remove('sel'));
      btn.classList.add('sel');
      $('today-line').textContent = `Hoy es ${DIAS[hoy]} · elegiste rezar los ${set.nombre.toLowerCase()}`;
      openMisterioModal(key); // ficha con la información verificable del misterio
    });
    cards.appendChild(btn);
  }

  // Botón "Continuar": SOLO si quedó un rosario sin terminar (y no es el paso inicial)
  const saved = loadSaved();
  const btnCont = $('btn-continue');
  const info = $('continue-info');
  const savedModo = saved && (saved.modo === 'gospa' || MODOS[saved.modo]) ? saved.modo : 'gospa';
  const savedOk = saved && saved.idx > 0 && saved.idx < buildStepsAny(savedModo, saved.setKey).length - 1 && CONJUNTOS[saved.setKey];
  if (savedOk) {
    btnCont.hidden = false;
    const set = CONJUNTOS[saved.setKey];
    const total = buildStepsAny(savedModo, saved.setKey).length;
    const nombreModo = savedModo === 'gospa' ? set.nombre : MODOS[savedModo].nombre;
    if (savedModo === 'gospa') {
      const dec = saved.idx >= 6 ? Math.floor((saved.idx - 6) / 16) + 1 : 0;
      info.textContent = `${nombreModo} · paso ${saved.idx + 1} de ${total}` + (dec ? ` · decena ${Math.min(dec, 5)}` : ' · oraciones iniciales');
    } else {
      info.textContent = `${nombreModo} · paso ${saved.idx + 1} de ${total}`;
    }
  } else {
    btnCont.hidden = true;
  }

  const hist = Historial.line();
  const hl = $('history-line');
  if (hist) { hl.textContent = hist; hl.hidden = false; }
  else hl.hidden = true;

  renderModos();
}

/* ---- Selector de formas de rezar: modal; la Gospa es la principal ---- */
function formaPrincipalInfo() {
  return { nombre: 'Rosario de la Gospa', sub: 'María Reina de la Paz · forma principal', ic: '👑' };
}
function refrescaFormaElegida() {
  const key = selectedModo;
  const img = $('formas-img'), n = $('formas-nombre'), s = $('formas-sub'), el2 = $('formas-elegida');
  if (key === 'gospa') {
    const p = formaPrincipalInfo();
    if (img) img.src = imgSrc('f_gospa');
    if (n) n.textContent = p.nombre;
    if (s) s.textContent = p.sub;
    if (el2) el2.textContent = 'Elegida: Rosario de la Gospa';
  } else {
    const m = MODOS[key];
    if (img) img.src = m.img ? imgSrc(m.img) : buildFallbackDataURI(m.nombre, m.color || '#4a3b2a');
    if (n) n.textContent = m.nombre;
    if (s) s.textContent = m.sub || m.desc;
    if (el2) el2.textContent = 'Elegida: ' + m.nombre;
  }
}
/* textos contextuales (pista + línea del día) según la forma elegida */
function refrescaFormaTextos() {
  const hint = $('modo-hint');
  if (!hint) return;
  const hoy = new Date().getDay();
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  if (selectedModo === 'gospa') {
    const set = CONJUNTOS[selectedSet || conjuntoDeHoy()];
    if ($('today-line')) $('today-line').textContent = `Hoy es ${DIAS[hoy]} · toca rezar los ${set.nombre.toLowerCase()}`;
    hint.textContent = 'Forma elegida: Rosario de la Gospa (María Reina de la Paz), la principal de esta app.';
  } else {
    const m = MODOS[selectedModo];
    hint.textContent = `Forma elegida: ${m.nombre}. ${m.diferencias}`;
    if (selectedModo === 'extenso') {
      if ($('today-line')) $('today-line').textContent = `Hoy es ${DIAS[hoy]} · el Rosario completo de 15 decenas (Salterio de María)`;
    } else if (m.tipo === 'misterios') {
      const set = CONJUNTOS[selectedSet || conjuntoDeHoy()];
      if ($('today-line')) $('today-line').textContent = `Hoy es ${DIAS[hoy]} · ${m.nombre} con los ${set.nombre.toLowerCase()}`;
    } else {
      if ($('today-line')) $('today-line').textContent = `Hoy es ${DIAS[hoy]} · elegiste ${m.nombre}`;
    }
  }
}
/* ---- Ficha verificable del misterio seleccionado (modal) ---- */
function openMisterioModal(key) {
  const set = CONJUNTOS[key];
  if (!set) return;
  closeAllSessions('misterio-overlay');
  const body = $('misterio-body');
  $('misterio-title').textContent = set.nombre;
  const img = imgSrc(set.imgKey) || buildFallbackDataURI(set.nombre, set.fallbackBg);
  const frutos = FRUTOS_MISTERIOS[key] || [];
  const LIBROS = { Lc: 'Evangelio de San Lucas', Mt: 'Evangelio de San Mateo', Mc: 'Evangelio de San Marcos', Jn: 'Evangelio de San Juan', Hch: 'Hechos de los Apóstoles', Ap: 'Apocalipsis', Gn: 'Génesis', Is: 'Isaías' };
  let html = `
    <div class="mist-head">
      <img src="${img}" alt="${set.nombre}">
      <div>
        <div class="mist-head-days">${set.dias} · 5 decenas · 50 Avemarías</div>
        <div class="mist-head-sub">${set.sub}</div>
        <p class="mist-head-note">Cada decena medita uno de estos cinco misterios. Toca cada misterio para leer su meditación, su pasaje bíblico y su fruto. La meditación se anuncia en la medalla central al comenzar el rosario y en la cuenta grande de cada decena. El Gloria y los rezos de cierre de cada decena (Jaculatoria Mariana, Oración de Fátima y Reina de la Paz) se rezan en la cuenta grande que sigue; las cuentas pequeñas quedan por delante de ella como cuentas decorativas, sin rezo.</p>
      </div>
    </div>`;
  set.misterios.forEach((m, d) => {
    const cita = m.cita || '';
    const libro = (cita.replace(/^Cf\.?\s*/, '').match(/^([A-ZÁÉÍÓÚ]+)/) || [])[1];
    const libroFull = LIBROS[libro] ? LIBROS[libro] + ' · ' : '';
    html += `
      <details class="mi-item"${d === 0 ? ' open' : ''}>
        <summary><span>${m.nombre}</span><span class="mi-cita">${cita}</span></summary>
        <div class="mi-content">
          ${m.texto}
          <div class="mi-fruto"><b>Fruto del misterio</b>${frutos[d] || ''}</div>
          <div class="mi-fuente">Fuente bíblica: ${libroFull}${cita}${frutos[d] ? ' · Fruto del misterio: «Rosarium Virginis Mariae», San Juan Pablo II (2002)' : ''}</div>
        </div>
      </details>`;
  });
  body.innerHTML = html;
  $('misterio-overlay').hidden = false;
}

/* ---- Panel con la información verificable de la forma elegida ---- */
function actualizarInfoForma() {
  const panel = $('modo-info-panel');
  if (!panel) return;
  let nombre, sub, desc, dif, fuente;
  if (selectedModo === 'gospa') {
    nombre = 'Rosario de la Gospa';
    sub = 'María Reina de la Paz · forma principal';
    desc = 'El rosario completo de la Comunidad MIR: cinco misterios del día con la Oración de Fátima y los cierres integrados en la cuenta del Padre Nuestro, la Salve, las Letanías Lauretanas y las oraciones por la paz y por Venezuela.';
    dif = 'Comienza en el crucifijo y sube por las cinco cuentas del pendiente (Contrición, Credo, Ofrecimiento, Oración por la Paz y Consagración por Venezuela); las cuatro oraciones de cierre de cada decena se rezan en la misma cuenta del Padre Nuestro, que va cambiando de color.';
    fuente = 'Estructura del Rosario según Pío V, «Consueverunt Romani Pontifices» (1569) · Oración de Fátima (1917) · devoción de Medjugorje y Comunidad MIR Venezuela.';
  } else {
    const m = MODOS[selectedModo];
    if (!m) { panel.hidden = true; return; }
    nombre = m.nombre; sub = m.sub || ''; desc = m.desc || ''; dif = m.diferencias || '';
    fuente = FUENTES_FORMAS[selectedModo] || 'Devoción de la Iglesia Católica.';
  }
  panel.innerHTML = `
    <div class="mip-sub">${sub}</div>
    <b class="mip-n">${nombre}</b>
    <p style="margin:0.3rem 0 0.15rem;">${desc}</p>
    <p style="margin:0.1rem 0;">${dif}</p>
    <div class="mip-fuente">📘 Fuente verificable: ${fuente}</div>`;
  panel.hidden = false;
}

function renderModos() {
  const grid = $('formas-body');
  if (!grid) return;
  grid.innerHTML = '';
  /* tarjeta principal: Rosario de la Gospa */
  const main = document.createElement('button');
  main.className = 'modo-card' + (selectedModo === 'gospa' ? ' sel' : '');
  main.innerHTML = `
    <img class="modo-img" src="${imgSrc('f_gospa')}" alt="Ilustración del Rosario de la Gospa">
    <span class="modo-info">
      <span class="modo-n">Rosario de la Gospa</span>
      <span class="modo-s">María Reina de la Paz · forma principal</span>
      <span class="modo-d">El rosario completo de la Comunidad MIR: cinco misterios con la Oración de Fátima, la Salve, las Letanías Lauretanas y las oraciones por la paz y por Venezuela.</span>
      <span class="modo-badge">PRINCIPAL</span>
    </span>`;
  main.addEventListener('click', () => selectModo('gospa'));
  grid.appendChild(main);
  /* formas secundarias */
  Object.entries(MODOS).forEach(([key, m]) => {
    const btn = document.createElement('button');
    btn.className = 'modo-card' + (selectedModo === key ? ' sel' : '');
    btn.innerHTML = `
      ${m.img ? `<img class="modo-img" src="${imgSrc(m.img)}" alt="Ilustración de ${m.nombre}">` : `<span class="modo-ic">${m.icono}</span>`}
      <span class="modo-info">
        <span class="modo-n">${m.nombre}</span>
        <span class="modo-d">${m.desc}</span>
      </span>`;
    btn.addEventListener('click', () => selectModo(key));
    grid.appendChild(btn);
  });
  refrescaFormaElegida();
  actualizarInfoForma();
}

function selectModo(key) {
  selectedModo = key;
  renderModos();
  refrescaFormaTextos();
  try { localStorage.setItem('gospa_modo', key); } catch (e) {}
}

/* ============================================================
   BASE DE DATOS: MENSAJES DE LA REINA DE LA PAZ (MEDJUGORJE)
   ============================================================ */
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function fechaBonita(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} de ${MESES[m - 1]} de ${y}`;
}
function randomMensaje() {
  const all = MisMensajes.todos();
  if (!all.length) return null;
  return all[Math.floor(Math.random() * all.length)];
}

/* Modal en modo "mensaje aleatorio" (tras el rosario) o "explorador" (botón del menú) */
function showMessageModal(opts = {}) {
  closeAllSessions('msg-overlay');
  const mode = opts.explorer ? 'explorer' : 'random';
  const overlay = $('msg-overlay');
  const filters = $('msg-filters');
  const count = $('msg-count');
  if (mode === 'explorer') {
    $('msg-modal-title').textContent = `Mensajes de la Reina de la Paz · ${MisMensajes.todos().length}`;
    filters.hidden = false;
    count.hidden = false;
    $('msg-another').textContent = '🎲 Mensaje aleatorio';
    $('msg-list-body').hidden = false;
    $('msg-body').hidden = true;
    $('msg-add').hidden = true; // se muestra con el botón "+ Agregar mensaje"
    renderMessageList();
  } else {
    $('msg-modal-title').textContent = 'Un mensaje para ti';
    filters.hidden = true;
    count.hidden = true;
    $('msg-another').textContent = '🎲 Otro mensaje';
    $('msg-list-body').hidden = true;
    $('msg-add').hidden = true;
    $('msg-body').hidden = false;
    const m = randomMensaje();
    if (m) {
      $('msg-date').textContent = `${fechaBonita(m.d)} · Medjugorje`;
      $('msg-text').textContent = m.t;
      $('msg-src').textContent = '«Queridos hijos…» — Mensaje de la Virgen María, Reina de la Paz';
    }
  }
  overlay.hidden = false;
}

function renderMessageList() {
  const q = ($('msg-search').value || '').toLowerCase().trim();
  const year = $('msg-year').value || 'todos';
  let list = MisMensajes.todos();
  if (year !== 'todos') list = list.filter(m => m.d.startsWith(year));
  if (q) list = list.filter(m => m.t.toLowerCase().includes(q));
  const body = $('msg-list-body');
  body.innerHTML = '';
  const nBase = MENSAJES_GOSPA.length, nPropios = MisMensajes.propios.length;
  $('msg-count').textContent = `${list.length} mensaje${list.length !== 1 ? 's' : ''} · ${nBase} de Medjugorje (1982–2026)` + (nPropios ? ` + ${nPropios} agregado${nPropios !== 1 ? 's' : ''} por ti` : '') + ' · Fuente: medjugorje.ws';
  if (!list.length) {
    const p = document.createElement('p');
    p.style.cssText = 'color:var(--ink-soft); text-align:center; padding:1.5rem 0;';
    p.textContent = 'No hay mensajes con esa búsqueda.';
    body.appendChild(p);
    return;
  }
  const MAX = 60;
  list.slice(0, MAX).forEach(m => {
    const d = document.createElement('details');
    d.className = 'tm-item';
    const s = document.createElement('summary');
    s.textContent = fechaBonita(m.d);
    if (m.propio) {
      const tag = document.createElement('span');
      tag.className = 'msg-own-tag';
      tag.textContent = 'AGREGADO POR TI';
      s.appendChild(tag);
    }
    const c = document.createElement('div');
    c.className = 'tm-content';
    c.textContent = m.t;
    d.appendChild(s); d.appendChild(c);
    if (m.propio) {
      const del = document.createElement('button');
      del.className = 'msg-del-btn';
      del.textContent = '🗑 Borrar este mensaje';
      del.addEventListener('click', ev => {
        ev.preventDefault(); ev.stopPropagation();
        if (confirm('¿Borrar este mensaje agregado por ti? (la base de Medjugorje no se toca)')) {
          MisMensajes.borrar(m.d);
          renderMessageList();
          $('msg-modal-title').textContent = `Mensajes de la Reina de la Paz · ${MisMensajes.todos().length}`;
        }
      });
      c.appendChild(del);
    }
    body.appendChild(d);
  });
  if (list.length > MAX) {
    const p = document.createElement('p');
    p.className = 'msg-src';
    p.style.textAlign = 'center';
    p.textContent = `Mostrando los ${MAX} más recientes de ${list.length}. Afina la búsqueda o el año para ver más.`;
    body.appendChild(p);
  }
}

/* ============================================================
   TESORO DE ORACIONES
   ============================================================ */
function renderTesoro() {
  const body = $('tesoro-body');
  body.innerHTML = '';
  TESORO.forEach(item => {
    const d = document.createElement('details');
    d.className = 'tm-item';
    const s = document.createElement('summary');
    s.textContent = item.t;
    const c = document.createElement('div');
    c.className = 'tm-content';
    c.textContent = item.c;
    if (item.ref) {
      const r = document.createElement('div');
      r.className = 'tm-cita';
      r.textContent = '— ' + item.ref;
      c.appendChild(r);
    }
    d.appendChild(s); d.appendChild(c);
    body.appendChild(d);
  });
}

/* ============================================================
   GENERADOR ZIP PROPIO (STORE, CRC32) — SIN CDN, SIN INTERNET
   ============================================================ */
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(bytes) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function buildZipBlob(files) {
  // files: [{name, data: Uint8Array}]  -> ZIP (store, sin compresión, 100% offline)
  const enc = new TextEncoder();
  const chunks = [];
  const central = [];
  let offset = 0;
  const dosTime = () => {
    const d = new Date();
    const time = ((d.getHours() & 0x1F) << 11) | ((d.getMinutes() & 0x3F) << 5) | ((d.getSeconds() / 2) & 0x1F);
    const date = (((d.getFullYear() - 1980) & 0x7F) << 9) | (((d.getMonth() + 1) & 0xF) << 5) | (d.getDate() & 0x1F);
    return { time, date };
  };
  const { time, date } = dosTime();
  for (const f of files) {
    const nameB = enc.encode(f.name);
    const crc = crc32(f.data);
    const local = new Uint8Array(30 + nameB.length);
    const dv = new DataView(local.buffer);
    dv.setUint32(0, 0x04034b50, true);
    dv.setUint16(4, 20, true);          // version
    dv.setUint16(6, 0x0800, true);      // UTF-8 flag
    dv.setUint16(8, 0, true);           // store
    dv.setUint16(10, time, true);
    dv.setUint16(12, date, true);
    dv.setUint32(14, crc, true);
    dv.setUint32(18, f.data.length, true);
    dv.setUint32(22, f.data.length, true);
    dv.setUint16(26, nameB.length, true);
    dv.setUint16(28, 0, true);
    local.set(nameB, 30);
    chunks.push(local, f.data);

    const cen = new Uint8Array(46 + nameB.length);
    const cv = new DataView(cen.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, time, true);
    cv.setUint16(14, date, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, f.data.length, true);
    cv.setUint32(24, f.data.length, true);
    cv.setUint16(28, nameB.length, true);
    cv.setUint32(42, offset, true);
    cen.set(nameB, 46);
    central.push(cen);
    offset += local.length + f.data.length;
  }
  const centralSize = central.reduce((a, c) => a + c.length, 0);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  return new Blob([...chunks, ...central, end], { type: 'application/zip' });
}

/* Icono PWA cuadrado desde la imagen de la Gospa: recorte centrado con
   sesgo hacia arriba (paloma y rostro) para no deformar la imagen. */
function makeIconDataURI(size) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement('canvas');
      cv.width = cv.height = size;
      const cx = cv.getContext('2d');
      const s = Math.min(img.width, img.height);
      const sy = Math.max(0, (img.height - s) / 2 - 60);
      cx.drawImage(img, 0, sy, s, s, 0, 0, size, size);
      resolve(cv.toDataURL('image/png'));
    };
    img.onerror = () => resolve('');
    img.src = imgSrc('gospa');
  });
}

/* Tarjeta Open Graph (1200×630) incrustada: viaja dentro del ZIP para que
   la vista previa de WhatsApp/Facebook funcione también en hosting propio. */
const OG_IMAGE_B64 = 'assets/img/og-image.jpg';

/* Versión MODULAR del empaquetador: descarga los archivos reales del sistema
   y los reúne en un .ZIP. Requiere servir por http(s) (GitHub Pages, localhost).
   La lista ARCHIVOS_PAQUETE la genera scripts/extraer_modular.py. */
const ARCHIVOS_PAQUETE = [
  "index.html",
  "manifest.json",
  "sw.js",
  "css/estilos.css",
  "LEEME.txt",
  "DESARROLLO.md",
  "herramientas/construir_monolitico.py",
  "herramientas/extraer_modular.py",
  "icon-192.png",
  "icon-512.png",
  "apple-touch-icon.png",
  "og-image.jpg",
  "js/01-arranque.js",
  "js/02-datos-rezos.js",
  "js/03-datos-mensajes.js",
  "js/04-motor.js",
  "js/05-ilustraciones.js",
  "js/06-voces-1.js",
  "js/07-voces-2.js",
  "js/08-voces-3.js",
  "js/09-voces-4.js",
  "js/10-voces-5.js",
  "js/11-voces-6.js",
  "js/12-voces-7.js",
  "js/13-voces-8.js",
  "js/14-camandula.js",
  "assets/img/wood-textura.png",
  "assets/img/og-image.jpg",
  "assets/img/medalla.webp",
  "assets/img/crucifijo.webp",
  "assets/img/f_gospa.jpg",
  "assets/img/f_tradicional.jpg",
  "assets/img/f_corto.jpg",
  "assets/img/f_desatanudos.jpg",
  "assets/img/f_misericordia.jpg",
  "assets/img/f_liberacion.jpg",
  "assets/img/f_sagradocorazon.jpg",
  "assets/img/f_ninojesus.jpg",
  "assets/img/f_sanjose.jpg",
  "assets/img/f_sietedolores.jpg",
  "assets/img/f_sanmiguel.jpg",
  "assets/img/gospa.jpg",
  "assets/img/gozosos.jpg",
  "assets/img/luminosos.jpg",
  "assets/img/dolorosos.jpg",
  "assets/img/gloriosos.jpg",
  "assets/audio/cruz.mp3",
  "assets/audio/credo.mp3",
  "assets/audio/padre_nuestro.mp3",
  "assets/audio/ave_maria.mp3",
  "assets/audio/gloria.mp3",
  "assets/audio/salve.mp3",
  "assets/audio/contricion.mp3",
  "assets/audio/cordero.mp3",
  "assets/audio/ofrecimiento.mp3",
  "assets/audio/oracion_paz.mp3",
  "assets/audio/fatima.mp3",
  "assets/audio/reina_paz.mp3",
  "assets/audio/madre_gracia.mp3",
  "assets/audio/venezuela.mp3",
  "assets/audio/letanias.mp3",
  "assets/audio/m_dolorosos_0.mp3",
  "assets/audio/m_dolorosos_1.mp3",
  "assets/audio/m_dolorosos_2.mp3",
  "assets/audio/m_dolorosos_3.mp3",
  "assets/audio/m_dolorosos_4.mp3",
  "assets/audio/m_gloriosos_0.mp3",
  "assets/audio/m_gloriosos_1.mp3",
  "assets/audio/m_gloriosos_2.mp3",
  "assets/audio/m_gloriosos_3.mp3",
  "assets/audio/m_gloriosos_4.mp3",
  "assets/audio/m_gozosos_0.mp3",
  "assets/audio/m_gozosos_1.mp3",
  "assets/audio/m_gozosos_2.mp3",
  "assets/audio/m_gozosos_3.mp3",
  "assets/audio/m_gozosos_4.mp3",
  "assets/audio/m_luminosos_0.mp3",
  "assets/audio/m_luminosos_1.mp3",
  "assets/audio/m_luminosos_2.mp3",
  "assets/audio/m_luminosos_3.mp3",
  "assets/audio/m_luminosos_4.mp3",
  "assets/audio/n_dolorosos_0.mp3",
  "assets/audio/n_dolorosos_1.mp3",
  "assets/audio/n_dolorosos_2.mp3",
  "assets/audio/n_dolorosos_3.mp3",
  "assets/audio/n_dolorosos_4.mp3",
  "assets/audio/n_gloriosos_0.mp3",
  "assets/audio/n_gloriosos_1.mp3",
  "assets/audio/n_gloriosos_2.mp3",
  "assets/audio/n_gloriosos_3.mp3",
  "assets/audio/n_gloriosos_4.mp3",
  "assets/audio/n_gozosos_0.mp3",
  "assets/audio/n_gozosos_1.mp3",
  "assets/audio/n_gozosos_2.mp3",
  "assets/audio/n_gozosos_3.mp3",
  "assets/audio/n_gozosos_4.mp3",
  "assets/audio/n_luminosos_0.mp3",
  "assets/audio/n_luminosos_1.mp3",
  "assets/audio/n_luminosos_2.mp3",
  "assets/audio/n_luminosos_3.mp3",
  "assets/audio/n_luminosos_4.mp3"
];

async function downloadProjectZip() {
  const btns = [$("btn-download-zip-panel")].filter(Boolean);
  btns.forEach(b => { b.disabled = true; b.style.opacity = 0.6; });
  try {
    const files = [];
    for (const ruta of ARCHIVOS_PAQUETE) {
      try {
        const r = await fetch(ruta, { cache: "no-store" });
        if (!r.ok) continue;
        files.push({ name: ruta, data: new Uint8Array(await r.arrayBuffer()) });
      } catch (err) { /* archivo ausente: se omite */ }
    }
    if (files.length >= 10) {
      const blob = buildZipBlob(files);
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "rosario-de-la-gospa-completo.zip";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    }
  } finally {
    btns.forEach(b => { b.disabled = false; b.style.opacity = ""; });
  }
}

/* ============================================================
   AVISO PWA: el rosario se puede instalar como app en la
   pantalla de inicio (funciona sin internet, como archivo PWA).
   ============================================================ */
let PWA_EVT = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  PWA_EVT = e;
  try { pwaRefresh(); } catch (err) {}
});
window.addEventListener('appinstalled', () => {
  PWA_EVT = null;
  try { localStorage.setItem('gospa_pwa_aviso', 'off'); } catch (err) {}
  const bb = document.getElementById('pwa-banner');
  if (bb) bb.hidden = true;
});
function pwaStandalone() {
  return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
}
function pwaRefresh() {
  const b = document.getElementById('pwa-banner');
  if (!b) return;
  /* El aviso solo aparece cuando el navegador permite instalar con un toque:
     el banner entero es el botón de instalar, sin instrucciones. */
  if (pwaStandalone() || !PWA_EVT) { b.hidden = true; return; }
  let off = false;
  try { off = localStorage.getItem('gospa_pwa_aviso') === 'off'; } catch (err) {}
  b.hidden = off;
  const hint = document.getElementById('pwa-hint');
  if (hint) hint.textContent = 'Un toque y queda en tu pantalla de inicio: funciona sin internet, con la voz guía y las imágenes incluidas.';
}

/* Modal «Instalar como app»: el botón del menú SIEMPRE responde.
   Si el navegador ofrece el instalador nativo (beforeinstallprompt) se lanza;
   si no —iframe de previsualización, archivo local, iOS Safari, Firefox—
   se explica cómo instalar según el dispositivo del usuario. */
function pwaPromptNow() {
  if (!PWA_EVT) return false;
  const evt = PWA_EVT;
  PWA_EVT = null;
  const alFinal = () => { try { pwaRefresh(); } catch (err) {} };
  try {
    const lanzado = evt.prompt();
    Promise.resolve(lanzado).then(() => Promise.resolve(evt.userChoice)).then(choice => {
      if (choice && choice.outcome === 'accepted') {
        try { localStorage.setItem('gospa_pwa_aviso', 'off'); } catch (err) {}
      }
      alFinal();
    }).catch(() => { openPwaInfo(); alFinal(); }); /* si el instalador falla, se explica cómo instalar */
    return true;
  } catch (err) {
    openPwaInfo(); /* el navegador no pudo abrir el diálogo: modal informativo */
    return false;
  }
}
function openPwaInfo() {
  const ov = document.getElementById('pwa-info');
  if (!ov) return;
  const body = document.getElementById('pwa-info-body');
  const ok = document.getElementById('pwa-info-ok');
  if (!body || !ok) return;
  let enIframe = false;
  try { enIframe = window.self !== window.top; } catch (err) { enIframe = true; }
  const esIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const li = t => '<li style="margin:0.3rem 0;">' + t + '</li>';
  const p = t => '<p style="margin:0.25rem 0 0.55rem;">' + t + '</p>';
  const ol = n => '<ol style="margin:0.15rem 0 0.6rem; padding-left:1.25rem;">' + n + '</ol>';
  ok.hidden = true;
  if (pwaStandalone()) {
    body.innerHTML = p('<b>Ya estás usando la app instalada.</b> El Rosario funciona sin internet: la voz guía, las imágenes y los mensajes ya viven dentro de la app.');
  } else if (PWA_EVT) {
    body.innerHTML = p('Un toque y el Rosario queda instalado en tu dispositivo: funciona sin internet, con la voz guía y las imágenes incluidas.');
    ok.hidden = false;
  } else if (location.protocol === 'file:') {
    body.innerHTML = p('El Rosario está abierto como <b>archivo local</b> y los navegadores solo instalan páginas servidas por internet (https).') +
      p('Para instalarlo: abre la <b>dirección pública del Rosario</b> (por ejemplo, su página de GitHub Pages) en el navegador y vuelve a tocar <b>«Instalar como app (PWA)»</b>.');
  } else if (enIframe) {
    body.innerHTML = p('Esta vista está <b>dentro de otra página</b> (previsualización integrada) y el navegador no permite instalar desde aquí.') +
      p('Para instalarlo: abre el Rosario en <b>su propia pestaña</b> —su dirección propia, fuera de este marco— y vuelve a tocar <b>«Instalar como app (PWA)»</b>.');
  } else if (esIOS) {
    body.innerHTML = p('En iPhone/iPad la instalación se hace desde el menú Compartir de Safari:') +
      ol(li('Toca el botón <b>Compartir</b> (el cuadrado con la flecha ↑).') + li('Elige <b>«Añadir a pantalla de inicio»</b>.') + li('Confirma con <b>«Añadir»</b>.')) +
      p('Queda como una app más en tu pantalla y también funciona sin internet.');
  } else if (/android/i.test(navigator.userAgent)) {
    body.innerHTML = p('En Android la instalación está en el menú del navegador (Chrome):') +
      ol(li('Toca el menú <b>⋮</b> (arriba a la derecha).') + li('Elige <b>«Instalar app»</b> o <b>«Añadir a pantalla de inicio»</b>.') + li('Confirma con <b>«Instalar»</b>.'));
  } else {
    body.innerHTML = p('Para instalarlo en el ordenador:') +
      ol(li('Mira el <b>extremo derecho de la barra de direcciones</b>.') + li('Toca el icono de instalar (un monitor con flecha ↓) o abre el menú <b>⋮</b> → «Instalar página como app».') + li('Confirma la instalación.'));
  }
  ov.hidden = false;
}

/* Redibuja la camándula con la forma del modo actual (gospa = 5 decenas clásicas) */
/* Indica que se reza en la cuenta tocada (cualquier cuenta, medalla o cruz) */
let beadInfoTimer = null, beadInfoTimer2 = null;
function mostrarInfoCuenta(beadId) {
  const box = document.getElementById('bead-info');
  if (!box || !app.steps || !app.steps.length) return;
  /* las cuentas decorativas no dicen nada al tocarlas (pedido expreso) */
  const nodoTocado = document.querySelector('#rosary-svg [data-bead="' + beadId + '"]');
  if (nodoTocado && nodoTocado.classList && nodoTocado.classList.contains('bead-deco')) return;
  const rel = [];
  (app.steps || []).forEach(function (st, i) { if (st.bead === beadId) rel.push({ s: st, i: i }); });
  const titulos = [];
  rel.forEach(function (o) {
    let t = '';
    if (o.s.kind === 'mystery') t = 'Anuncio del Misterio';
    else if (o.s.oracion && typeof ORACIONES !== 'undefined' && ORACIONES[o.s.oracion]) t = ORACIONES[o.s.oracion].titulo;
    else if (o.s.oracion) t = o.s.oracion;
    if (t && titulos.indexOf(t) < 0) titulos.push(t);
  });
  if (!rel.length) { box.innerHTML = '<strong>Cuenta decorativa</strong> <small>En ella no se reza ninguna oración: solo da simetría a la camándula</small>'; }
  else {
    const meta = rel[0].s.metaBead || '';
    const actual = rel.some(function (o) { return o.i === app.idx; });
    const futura = rel.every(function (o) { return o.i > app.idx; });
    const pref = actual ? 'Cuenta actual — se reza:' : (futura ? 'Aquí se rezará:' : 'En esta cuenta se reza:');
    box.innerHTML = '<strong>' + pref + '</strong> ' + titulos.join(' · ') + (meta ? '<small>' + meta + '</small>' : '');
  }
  box.hidden = false;
  /* coloca el aviso junto a la cuenta tocada: encima de ella y, si no cabe, debajo */
  (function () {
    const node = document.querySelector('#rosary-svg [data-bead="' + beadId + '"]');
    const panel = box.offsetParent;
    if (!node || !panel) return;
    const pr = panel.getBoundingClientRect();
    const br = node.getBoundingClientRect();
    if (!pr.width || !br.width) return;
    const W = Math.min(Math.max(box.offsetWidth, 120), pr.width - 12);
    const H = box.offsetHeight;
    let left = br.left + br.width / 2 - pr.left - W / 2;
    left = Math.max(6, Math.min(left, pr.width - W - 6));
    let top = br.top - pr.top - H - 12;
    if (top < 4) top = br.bottom - pr.top + 12;
    top = Math.max(4, Math.min(top, pr.height - H - 4));
    box.style.left = Math.round(left) + 'px';
    box.style.top = Math.round(top) + 'px';
  })();
  requestAnimationFrame(function () { box.classList.add('show'); });
  clearTimeout(beadInfoTimer); clearTimeout(beadInfoTimer2);
  beadInfoTimer = setTimeout(function () { box.classList.remove('show'); beadInfoTimer2 = setTimeout(function () { box.hidden = true; }, 300); }, 3400);
}

function rebuildRosarySVG() {
  buildRosarySVG(beadId => {
    mostrarInfoCuenta(beadId);
    /* La medalla se reza muchas veces (anuncio del primer misterio, Padrenuestro,
       cierres de la última decena y Salve final):
       tocarla lleva a la oración de la medalla MÁS RECIENTE y, si ya estás
       en una, a la siguiente. Las demás cuentas llevan a su primer rezo. */
    if (beadId === 'center') {
      if (app.steps[app.idx] && app.steps[app.idx].bead === 'center') {
        for (let i = app.idx + 1; i < app.steps.length; i++) {
          if (app.steps[i].bead === 'center') { goToStep(i, false); return; }
        }
        return;
      }
      for (let i = Math.min(app.idx, app.steps.length - 1); i >= 0; i--) {
        if (app.steps[i].bead === 'center') { goToStep(i, false); return; }
      }
      return;
    }
    const i = app.beadMap[beadId];
    if (i !== undefined && i <= app.idx) goToStep(i, false);
  });
}

/* Decenas del emblema de la pantalla de inicio (5 grupos: cuenta grande dorada + 3 pequeñas) */
function decorarLogoInicio() {
  const g = document.querySelector('#slogo-decenas');
  if (!g || g.childElementCount) return;
  const NS = 'http://www.w3.org/2000/svg';
  for (let d = 0; d < 5; d++) {
    const a0 = 87 - d * 72;
    const mk = (ang, r, rad, fill, stroke, sw) => {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', (60 + r * Math.cos(ang * Math.PI / 180)).toFixed(2));
      c.setAttribute('cy', (52 + r * Math.sin(ang * Math.PI / 180)).toFixed(2));
      c.setAttribute('r', rad);
      c.setAttribute('fill', fill);
      c.setAttribute('stroke', stroke);
      c.setAttribute('stroke-width', sw);
      g.appendChild(c);
    };
    mk(a0, 36, 3.4, 'url(#slogoGold)', '#8a6919', 0.8);
    for (let k = 1; k <= 3; k++) mk(a0 - k * 11, 36, 2.1, 'url(#slogoWoodB)', '#8f7e5d', 0.6);
  }
}

function init() {
  $('img-gospa-hero').src = imgSrc('gospa') || buildFallbackDataURI('La Gospa', '#4a3b2a');
  $('img-gospa-end').src = imgSrc('gospa') || buildFallbackDataURI('La Gospa', '#4a3b2a');
  rebuildRosarySVG();
  decorarLogoInicio();

  /* Móvil: la camándula se puede plegar durante el rezo para leer con comodidad */
  const rosToggle = $('rosary-toggle');
  const rosPanel = document.querySelector('.rosary-panel');
  let rosOn = true;
  try { rosOn = localStorage.getItem('gospa_camandula') !== 'off'; } catch (e) {}
  const rosApply = on => {
    rosPanel.classList.toggle('collapsed', !on);
    rosToggle.setAttribute('aria-expanded', String(on));
    $('rosary-toggle-label').textContent = on ? 'Ocultar camándula' : 'Ver la camándula';
  };
  rosToggle.hidden = false;
  rosApply(rosOn);
  rosToggle.addEventListener('click', () => {
    rosOn = !rosOn;
    try { localStorage.setItem('gospa_camandula', rosOn ? 'on' : 'off'); } catch (e) {}
    rosApply(rosOn);
    buzz();
  });

  const autoAdvEl = $('auto-advance');
  autoAdvEl.checked = !!settings.autoAdvance;
  autoAdvEl.addEventListener('change', () => { settings.autoAdvance = autoAdvEl.checked; saveSettings(); });

  const vibEl = $('vibrate-on');
  vibEl.checked = settings.vibrate !== false;
  vibEl.addEventListener('change', () => { settings.vibrate = vibEl.checked; saveSettings(); buzz(); });

  const wakeEl = $('wakelock-on');
  wakeEl.checked = settings.wakelock !== false;
  wakeEl.addEventListener('change', () => {
    settings.wakelock = wakeEl.checked;
    saveSettings();
    if (settings.wakelock && guiada.state === 'playing') WakeLock.request();
    if (!settings.wakelock) WakeLock.release();
  });

  const remEl = $('reminder-on');
  remEl.checked = !!settings.reminder;
  remEl.addEventListener('change', async () => {
    if (remEl.checked) {
      let ok = false;
      if ('Notification' in window) {
        let perm = Notification.permission;
        if (perm === 'default') { try { perm = await Notification.requestPermission(); } catch (e) { perm = 'denied'; } }
        ok = (perm === 'granted');
      }
      if (!ok) {
        remEl.checked = false;
        settings.reminder = false; saveSettings();
        $('reminder-note').hidden = false;
        return;
      }
      $('reminder-note').hidden = true;
      settings.reminder = true; saveSettings();
      Recordatorio.iniciar();
      try { if ('periodicSync' in navigator) await navigator.periodicSync.register('rosario-reminder', { minInterval: 12 * 3600 * 1000 }); } catch (e) {}
      buzz(60);
    } else {
      settings.reminder = false; saveSettings();
      Recordatorio.detener();
    }
  });
  $('reminder-note').hidden = ('Notification' in window && Notification.permission === 'granted');
  if (settings.reminder && 'Notification' in window && Notification.permission === 'granted') Recordatorio.iniciar();

  guiada.onFinish = () => {
    $('end-flag').hidden = false;
    $('btn-next').classList.add('glow');
    if ($('auto-advance').checked) {
      setTimeout(() => { if (guiada.state === 'done') nextStep(); }, 1000);
    }
  };

  /* ===== Antes de presionar play: preguntas de letanías y cierre de decena ===== */
  ppPending = null;
  $('preplay-close').addEventListener('click', closePrePlay);
  $('preplay-overlay').addEventListener('click', e => { if (e.target === $('preplay-overlay')) closePrePlay(); });
  ['pp-let-l', 'pp-let-c', 'pp-c-no', 'pp-c-si'].forEach(id => {
    $(id).addEventListener('change', () => {
      $('pp-let-l-wrap').classList.toggle('sel', $('pp-let-l').checked);
      $('pp-let-c-wrap').classList.toggle('sel', $('pp-let-c').checked);
      $('pp-c-no-wrap').classList.toggle('sel', $('pp-c-no').checked);
      $('pp-c-si-wrap').classList.toggle('sel', $('pp-c-si').checked);
      ppResumen();
    });
  });
  $('preplay-ok').addEventListener('click', () => {
    rosarioCfg.letanias = $('pp-let-c').checked ? 'cortas' : 'largas';
    rosarioCfg.sinCierre = $('pp-c-si').checked;
    saveRosarioCfg();
    const pend = ppPending;
    closePrePlay();
    if (typeof pend === 'function') pend();
  });
  $('btn-start').addEventListener('click', () => openPrePlay(() => startRosary(selectedSet, 0, selectedModo)));
  $('btn-continue').addEventListener('click', () => {
    const saved = loadSaved();
    /* continuar respeta la configuración con la que se guardó este rosario */
    if (saved && saved.cfg) {
      if (saved.cfg.letanias) rosarioCfg.letanias = saved.cfg.letanias;
      if (saved.cfg.sinCierre !== undefined) rosarioCfg.sinCierre = !!saved.cfg.sinCierre;
      saveRosarioCfg();
    }
    if (saved && CONJUNTOS[saved.setKey]) startRosary(saved.setKey, saved.idx || 0, saved.modo || 'gospa');
  });
  $('btn-again').addEventListener('click', () => { clearSaved(); renderStart(); showScreen('start'); });
  const exitToStart = () => {
    guiada.stop();
    renderStart();   // refresca el botón "Continuar" (solo si quedó sin terminar)
    showScreen('start');
  };
  $('btn-exit').addEventListener('click', exitToStart);
  $('btn-exit-2').addEventListener('click', exitToStart);

  /* ---- Menú de 3 puntos del topbar ---- */
  const menuPop = $('menu-pop');
  const btnMenu = $('btn-menu');
  const closeMenu = () => { menuPop.hidden = true; btnMenu.setAttribute('aria-expanded', 'false'); };
  btnMenu.addEventListener('click', e => {
    e.stopPropagation();
    closeAllSessions('menu-pop');
    menuPop.hidden = !menuPop.hidden;
    btnMenu.setAttribute('aria-expanded', String(!menuPop.hidden));
  });
  menuPop.addEventListener('click', e => e.stopPropagation());
  document.addEventListener('click', e => {
    if (!menuPop.hidden && !$('menu-wrap').contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  $('mi-mensajes').addEventListener('click', () => { closeMenu(); showMessageModal({ explorer: true }); });
  $('mi-tesoro').addEventListener('click', () => { closeMenu(); closeAllSessions('tesoro-overlay'); $('tesoro-overlay').hidden = false; });
  $('mi-dark').addEventListener('click', () => applyDark(!settings.dark));
  $('mi-wa').addEventListener('click', () => { closeMenu(); shareWhatsApp(); });
  $('mi-tour').addEventListener('click', () => { closeMenu(); showTour(); });
  $('mi-instalar').addEventListener('click', () => {
    closeMenu();
    /* El botón siempre responde: instalador directo si el navegador
       lo permite; si no, modal con las instrucciones del dispositivo. */
    if (PWA_EVT && !pwaStandalone()) { pwaPromptNow(); return; }
    openPwaInfo();
  });
  $('pwa-info-close').addEventListener('click', () => { $('pwa-info').hidden = true; });
  $('pwa-info-cerrar').addEventListener('click', () => { $('pwa-info').hidden = true; });
  $('pwa-info-ok').addEventListener('click', () => { $('pwa-info').hidden = true; pwaPromptNow(); });

  /* ---- Compartir el sistema por WhatsApp ---- */
  function siteUrl() {
    /* URL canónica permanente del sistema (og:url); respaldo: la URL actual */
    const og = document.querySelector('meta[property="og:url"]');
    if (og && og.content.indexOf('http') === 0) return og.content;
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      return location.origin + location.pathname;
    }
    return '';
  }
  function shareWhatsApp() {
    const url = siteUrl();
    const texto = 'Reza el Santo Rosario con la guía interactiva "El Rosario de la Gospa" — Comunidad MIR Venezuela' + (url ? '. Entra aquí: ' + url : '.');
    window.open('https://wa.me/?text=' + encodeURIComponent(texto), '_blank', 'noopener');
  }

  $('btn-play').addEventListener('click', () => guiada.toggle());
  $('btn-next').addEventListener('click', nextStep);
  $('btn-prev').addEventListener('click', prevStep);

  /* Ajustes: acordeón — al abrir el panel TODAS las secciones están cerradas
     y solo puede estar abierta una a la vez, para que el menú no crezca tanto */
  const setSections = [...document.querySelectorAll('#settings-panel details.set-section')];
  setSections.forEach(d => {
    d.open = false;
    d.addEventListener('toggle', () => {
      if (!d.open) return;
      setSections.forEach(o => { if (o !== d) o.open = false; });
    });
  });
  $('settings-fab').addEventListener('click', () => {
    closeAllSessions('settings-panel');
    setSections.forEach(o => { o.open = false; });
    $('settings-panel').hidden = !$('settings-panel').hidden;
  });
  $('settings-close').addEventListener('click', () => { $('settings-panel').hidden = true; });

  document.querySelectorAll('#presets .chip').forEach(chip => chip.addEventListener('click', () => setWpm(+chip.dataset.wpm)));
  /* Control escalonado propio (− / +) para la velocidad */
  SPD_SLIDER = makeStepper($('spd-stepper'), {
    min: 30, max: 250, step: 10, value: settings.wpm,
    fmt: v => String(Math.round(v)),
    onInput: v => setWpm(v)
  });
  setWpm(settings.wpm);

  document.querySelectorAll('#fsize-chips .chip').forEach(chip => {
    chip.addEventListener('click', () => { settings.fs = parseFloat(chip.dataset.fs); saveSettings(); applyFontSize(); });
  });
  applyFontSize();
  applyDark(settings.dark);

  document.querySelectorAll('#mode-chips .chip').forEach(chip => {
    chip.addEventListener('click', () => { settings.mode = chip.dataset.mode; saveSettings(); applyMode(); });
  });
  applyMode();

  document.querySelectorAll('#voice-chips .chip').forEach(chip => {
    chip.addEventListener('click', () => {
      settings.voice = chip.dataset.voice;
      saveSettings();
      applyVoice();
    });
  });

  voiceReader.init();
  applyVoice();

  $('music-playpause').addEventListener('click', () => AmbientMusic.toggle());
  /* Control escalonado propio (− / +) para el volumen de la música */
  VOL_SLIDER = makeStepper($('vol-stepper'), {
    min: 0, max: 100, step: 5, value: AmbientMusic.volume,
    fmt: v => Math.round(v) + '%',
    onInput: v => AmbientMusic.setVolume(v)
  });
  MusicLib.load();
  AmbientMusic.syncUI();
  AmbientMusic.restore().then(() => MusicLib.render());
  MusicLib.render();

  // Música: YouTube y audio propio, con biblioteca guardada
  $('btn-yt-load').addEventListener('click', async () => {
    const url = $('yt-url').value.trim();
    if (!url) { $('music-hint').textContent = 'Pega primero una URL de YouTube (ej. https://youtu.be/…).'; return; }
    const nombre = $('yt-name').value.trim();
    if (AmbientMusic.setYT(url, nombre)) {
      // abrir la sección Música y el panel para que se vea el mini-reproductor
      const sec = $('yt-player-box').closest('details');
      if (sec) sec.open = true;
      closeAllSessions('settings-panel');
      $('settings-panel').hidden = false;
      $('music-hint').textContent = 'Cargando YouTube… (requiere internet). Quedó guardada en la lista para tus próximos rosarios.';
      AmbientMusic.play();
      // intentar traer el título real del video para la biblioteca (si hay internet)
      if (!nombre) {
        try {
          const ctrl = new AbortController();
          const t = setTimeout(() => ctrl.abort(), 6000);
          const r = await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + AmbientMusic.ytId), { signal: ctrl.signal });
          clearTimeout(t);
          if (r.ok) {
            const j = await r.json();
            if (j && j.title) {
              const it = MusicLib.addYT(AmbientMusic.ytId, j.title);
              MusicLib.render();
              AmbientMusic.syncUI();
              if (it) $('music-hint').textContent = `Guardada como "${j.title}". Toca la pista en la lista para volver a escucharla cuando quieras.`;
            }
          }
        } catch (e) { /* sin internet: queda con el nombre por defecto */ }
      }
      $('yt-url').value = '';
      $('yt-name').value = '';
    } else {
      $('music-hint').textContent = 'Esa URL no parece de YouTube. Ejemplos válidos: youtube.com/watch?v=… · youtu.be/… · shorts/…';
    }
  });
  $('btn-audio-file').addEventListener('click', () => $('audio-file-input').click());
  $('audio-file-input').addEventListener('change', async ev => {
    const f = ev.target.files[0];
    if (!f) return;
    $('music-hint').textContent = `Guardando "${f.name}" en el dispositivo…`;
    try {
      await AmbientMusic.saveFile(f);
      $('music-hint').textContent = `"${f.name}" guardado offline en este dispositivo y en la lista de músicas.`;
    } catch (e) {
      $('music-hint').textContent = 'No se pudo guardar el audio en este navegador.';
    }
    ev.target.value = '';
  });
  $('btn-music-reset').addEventListener('click', () => {
    AmbientMusic.useChords();
    MusicLib.render();
    $('music-hint').textContent = 'Acordes internos reactivados (100% offline). Tus músicas siguen guardadas en la lista.';
  });

  // Tesoro de oraciones (abierto desde el menú de 3 puntos)
  renderTesoro();
  $('tesoro-close').addEventListener('click', () => { $('tesoro-overlay').hidden = true; });
  $('tesoro-overlay').addEventListener('click', e => { if (e.target === $('tesoro-overlay')) $('tesoro-overlay').hidden = true; });

  // Formas de rezar: modal
  $('btn-formas').addEventListener('click', () => { closeAllSessions('formas-overlay'); $('formas-overlay').hidden = false; });
  const closeFormas = () => { $('formas-overlay').hidden = true; };
  $('formas-close').addEventListener('click', closeFormas);
  $('formas-overlay').addEventListener('click', e => { if (e.target === $('formas-overlay')) closeFormas(); });
  $('formas-rezar').addEventListener('click', () => { closeFormas(); openPrePlay(() => startRosary(selectedSet, 0, selectedModo)); });

  // Ficha del misterio: información verificable del conjunto elegido
  const mistOv = $('misterio-overlay');
  $('misterio-close').addEventListener('click', () => { mistOv.hidden = true; });
  mistOv.addEventListener('click', e => { if (e.target === mistOv) mistOv.hidden = true; });
  $('misterio-rezar').addEventListener('click', () => { mistOv.hidden = true; openPrePlay(() => startRosary(selectedSet, 0, selectedModo)); });

  // Mensajes de la Virgen: explorador (menú) y modal aleatorio
  MisMensajes.load();
  const years = [...new Set(MisMensajes.todos().map(m => m.d.slice(0, 4)))].sort().reverse();
  const selYear = $('msg-year');
  selYear.innerHTML = '<option value="todos">Todos los años</option>';
  years.forEach(y => {
    const o = document.createElement('option');
    o.value = y; o.textContent = y;
    selYear.appendChild(o);
  });
  $('msg-search').addEventListener('input', renderMessageList);
  selYear.addEventListener('change', renderMessageList);
  $('btn-mensajes-2').addEventListener('click', () => showMessageModal({ explorer: true }));
  $('btn-tesoro-2').addEventListener('click', () => { closeAllSessions('tesoro-overlay'); $('tesoro-overlay').hidden = false; });
  const closeMsg = () => { $('msg-overlay').hidden = true; $('msg-add').hidden = true; };
  $('msg-close').addEventListener('click', closeMsg);
  $('msg-close2').addEventListener('click', closeMsg);
  $('msg-another').addEventListener('click', () => {
    // si está en modo explorador, cambia a mensaje aleatorio
    if (!$('msg-filters').hidden) { showMessageModal(); return; }
    const m = randomMensaje();
    if (m) {
      $('msg-date').textContent = `${fechaBonita(m.d)} · Medjugorje`;
      $('msg-text').textContent = m.t;
    }
  });
  $('msg-overlay').addEventListener('click', e => { if (e.target === $('msg-overlay')) closeMsg(); });

  /* ---- Agregar mensajes propios de la Madre (fecha + texto) ---- */
  const notaAdd = $('msg-add').querySelector('.msg-add-note');
  if (notaAdd) notaAdd.textContent = notaAdd.textContent.replace('{total}', MENSAJES_GOSPA.length);
  $('btn-add-msg').addEventListener('click', () => {
    const box = $('msg-add');
    box.hidden = !box.hidden;
    if (!box.hidden) {
      $('msg-add-err').textContent = '';
      $('msg-add-err').classList.remove('msg-ok');
      if (!$('msg-new-date').value) $('msg-new-date').value = new Date().toISOString().slice(0, 10);
      $('msg-new-text').focus();
    }
  });
  $('btn-msg-save').addEventListener('click', () => {
    const d = $('msg-new-date').value;
    const t = $('msg-new-text').value;
    const err = MisMensajes.agregar(d, t);
    const out = $('msg-add-err');
    if (err) {
      out.textContent = err;
      out.classList.remove('msg-ok');
    } else {
      out.textContent = `✓ Mensaje del ${fechaBonita(d)} guardado (${MisMensajes.propios.length} agregado${MisMensajes.propios.length !== 1 ? 's' : ''} por ti).`;
      out.classList.add('msg-ok');
      $('msg-new-text').value = '';
      renderMessageList();
      $('msg-modal-title').textContent = `Mensajes de la Reina de la Paz · ${MisMensajes.todos().length}`;
      /* refrescar el filtro de años por si el año del mensaje es nuevo */
      const years2 = [...new Set(MisMensajes.todos().map(m => m.d.slice(0, 4)))].sort().reverse();
      const sel = $('msg-year');
      const cur = sel.value;
      sel.innerHTML = '<option value="todos">Todos los años</option>';
      years2.forEach(y => { const o = document.createElement('option'); o.value = y; o.textContent = y; sel.appendChild(o); });
      sel.value = cur && years2.includes(cur) ? cur : 'todos';
    }
  });

  /* ---- forma de rezar elegida (persistente) ---- */
  try { const mp = localStorage.getItem('gospa_modo'); if (mp === 'gospa' || MODOS[mp]) selectedModo = mp; } catch (e) {}

  $('btn-download-zip-panel').addEventListener('click', downloadProjectZip);

  /* ---- Aviso PWA: el banner entero es el botón de instalar ---- */
  pwaRefresh();
  const bannerBtn = $('pwa-banner');
  if (bannerBtn) bannerBtn.addEventListener('click', async () => {
    if (!PWA_EVT) return;
    try {
      PWA_EVT.prompt();
      const choice = await PWA_EVT.userChoice;
      if (choice && choice.outcome === 'accepted') { try { localStorage.setItem('gospa_pwa_aviso', 'off'); } catch (err) {} }
    } catch (err) {}
    PWA_EVT = null;
    pwaRefresh();
  });
  const pwaClose = $('pwa-close');
  if (pwaClose) {
    const closePwa = e => {
      e.stopPropagation();
      try { localStorage.setItem('gospa_pwa_aviso', 'off'); } catch (err) {}
      $('pwa-banner').hidden = true;
      buzz();
    };
    pwaClose.addEventListener('click', closePwa);
    pwaClose.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); closePwa(e); } });
  }

  // topbar se pliega durante el rezo; reaparece al llegar al tope con scroll arriba
  setupScrollPeek();

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAllSessions('');
    if ($('screen-pray').hidden) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.code === 'Space') { e.preventDefault(); guiada.toggle(); }
    else if (e.key === 'ArrowRight') nextStep();
    else if (e.key === 'ArrowLeft') prevStep();
  });

  // Registrar Service Worker (si se sirve por http(s), p. ej. GitHub Pages)
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    const swUrl = new URL('sw.js', document.baseURI).href;
    fetch(swUrl, { method: 'HEAD' })
      .then(r => { if (r.ok) navigator.serviceWorker.register(swUrl).catch(() => {}); })
      .catch(() => {});
  }

  Historial.load();
  updateNetworkBadge();
  renderStart();
  refrescaFormaTextos(); // la pista refleja la forma guardada (no siempre la Gospa)
  showScreen('start');
}

window.addEventListener('DOMContentLoaded', () => {
  try { init(); } catch (e) { console.error('init:', e); }
});

/* ============================================================
   TOUR GUIADO — recorre todo lo que la app puede hacer:
   misterios, formas de rezar, voz guía, ajustes, mensajes,
   tesoro y menú. Se muestra solo la primera vez y se puede
   repetir desde Menú ⋮ → "Tour de la app".
   ============================================================ */
const TOUR_KEY = 'gospa_tour_v1';
const TOUR_STEPS = [
  { el: 'img-gospa-hero', t: 'Bienvenido a El Rosario de la Gospa',
    d: 'Esta es tu <b>guía interactiva de oración</b> de la Comunidad MIR Venezuela: te acompaña cuenta por cuenta, marca tu avance en la camándula y reza contigo con una voz sincronizada palabra por palabra. Este recorrido rápido te muestra todo lo que puedes hacer.' },
  { el: 'cards', t: '¿Qué misterio rezamos hoy?',
    d: 'Elige entre <b>Gozosos, Luminosos, Dolorosos y Gloriosos</b>. El misterio del día ya viene elegido según el calendario de la Iglesia; toca cualquier tarjeta para elegirlo y se abre una <b>ficha con su información verificable</b>: meditación, pasaje bíblico y fruto de cada misterio, con el botón «Rezar ahora».' },
  { el: 'btn-formas', t: '12 formas de rezar',
    d: 'Aquí escoges cómo rezar, con la información y la fuente de cada forma: el <b>Rosario de la Gospa</b> (la forma principal, María Reina de la Paz), Santo Rosario Tradicional, el <b>Rosario Extenso de 15 decenas</b> (el Rosario completo), Rosario Corto, Desata los Nudos, Divina Misericordia, Liberación, Sagrado Corazón, Santo Niño Jesús, San José, Siete Dolores y Coronilla de San Miguel Arcángel. Toca «Cambiar» para verlas todas.' },
  { el: 'btn-start', t: 'Comenzar o continuar',
    d: '«Comenzar el Rosario» te lleva <b>oración por oración, en orden</b>, con el recorrido marcado en la camándula y una rosa 🌹 al completar. Si tu rosario queda a medias, «Continuar donde lo dejé» te devuelve exactamente a ese punto, aunque cierres la app.' },
  { el: null, t: 'La voz que reza contigo',
    d: 'Durante el rezo, ▶ reproduce la <b>voz guía grabada</b> — funciona sin internet — mientras ilumina la palabra actual; con ‹ › avanzas o vuelves, y también sirven la barra espaciadora y las flechas del teclado. Puedes activarla o dejarla sin voz, siempre al ritmo que tú elijas.' },
  { el: 'settings-fab', t: 'Ajustes: tu oración a tu medida',
    d: 'Toca el botón de ajustes 🎛 (abajo a la derecha) y ajusta todo: <b>voz guía</b> (femenina o sin voz), <b>velocidad</b> de 30 a 250 palabras por minuto con los botones − y + (sin barras deslizantes), <b>modo de lectura</b> y <b>música de fondo</b> (acordes internos offline, tus propios MP3 o YouTube). En «Comportamiento» activas el avance automático, la vibración al cambiar de oración, la pantalla encendida, el <b>recordatorio diario de 9:00 pm</b> (hora de Venezuela) y la descarga del sistema completo en ZIP.' },
  { el: 'btn-mensajes-2', t: 'Mensajes de la Virgen',
    d: 'Los <b>861 mensajes de la Reina de la Paz</b> en Medjugorje (1982–2026) con buscador y filtro por año. Cada día te espera uno al azar, y puedes <b>agregar mensajes nuevos</b> con su fecha: quedan guardados en tu dispositivo.' },
  { el: 'btn-tesoro-2', t: 'Tesoro de oraciones',
    d: 'Un cofre con oraciones para cada momento: a la <b>Reina de la Paz</b>, al Espíritu Santo y otras devociones breves. Ábrelo cuando quieras rezar algo corto fuera del rosario o acompañar tus decenas.' },
  { el: 'btn-menu', t: 'El menú ⋮ lo reúne todo',
    d: 'En los tres puntos de la esquina tienes el <b>Modo oscuro</b> para rezar de noche, <b>Compartir por WhatsApp</b> para enviar el enlace del sistema con su tarjeta, los Mensajes y el Tesoro, y este <b>Tour de la app</b> para repasarlo cuando quieras.' },
  { el: null, t: 'Todo listo: ¡a rezar!',
    d: 'Ya conoces todo: voces, ilustraciones, música, misterios, mensajes de la Gospa y tu avance siempre guardado… <b>todo sin internet</b>. Instala la app como PWA desde el menú de tu navegador para tenerla siempre a mano. Solo falta lo más importante: tomar tu rosario y dejarte acompañar hasta el «Amén» final. Que la Gospa te guarde la paz. <b>— Comunidad MIR Venezuela</b>' }
];
let tourStep = 0;

function tourSet(i) {
  tourStep = Math.max(0, Math.min(i, TOUR_STEPS.length - 1));
  const st = TOUR_STEPS[tourStep];
  $('tour-badge').textContent = 'Paso ' + (tourStep + 1) + ' de ' + TOUR_STEPS.length;
  $('tour-title').textContent = st.t;
  $('tour-text').innerHTML = st.d;
  const dots = $('tour-dots');
  dots.innerHTML = '';
  TOUR_STEPS.forEach(function (_, k) {
    const d = document.createElement('button');
    d.className = 'tour-dot' + (k === tourStep ? ' tour-dot-on' : '');
    d.title = 'Paso ' + (k + 1);
    d.setAttribute('aria-label', 'Ir al paso ' + (k + 1));
    d.addEventListener('click', function () { tourSet(k); });
    dots.appendChild(d);
  });
  $('tour-prev').disabled = tourStep === 0;
  $('tour-next').textContent = tourStep === TOUR_STEPS.length - 1 ? 'Amén · Comenzar' : 'Siguiente ›';
  const target = st.el ? document.getElementById(st.el) : null;
  if (target && target.getBoundingClientRect().width > 0) {
    target.scrollIntoView({ block: 'center', behavior: 'auto' });
  }
  requestAnimationFrame(function () { requestAnimationFrame(tourPlace); });
}

function tourPlace() {
  const st = TOUR_STEPS[tourStep];
  const spot = $('tour-spot'), card = $('tour-card');
  const target = st.el ? document.getElementById(st.el) : null;
  if (target && target.getBoundingClientRect().width > 0) {
    const r = target.getBoundingClientRect(), pad = 8;
    spot.hidden = false;
    spot.style.left = (r.left - pad) + 'px';
    spot.style.top = (r.top - pad) + 'px';
    spot.style.width = (r.width + pad * 2) + 'px';
    spot.style.height = (r.height + pad * 2) + 'px';
    card.classList.remove('tour-center');
    card.style.left = ''; card.style.top = '';
    const cw = card.offsetWidth, ch = card.offsetHeight;
    /* usa el espacio real que hay encima y debajo del objetivo */
    const gapA = r.top - 10, gapB = window.innerHeight - r.bottom - 10;
    let top;
    if (gapB >= ch + 6) top = r.bottom + 14;
    else if (gapA >= ch + 6) top = r.top - ch - 14;
    else top = (gapB >= gapA) ? window.innerHeight - ch - 12 : 12;
    let left = r.left + r.width / 2 - cw / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - cw - 12));
    card.style.left = left + 'px';
    card.style.top = top + 'px';
  } else {
    spot.hidden = true;
    card.classList.add('tour-center');
    card.style.left = ''; card.style.top = '';
  }
}

function showTour() {
  closeAllSessions('tour-overlay');
  try { localStorage.setItem(TOUR_KEY, '1'); } catch (e) {}
  tourSet(0);
  $('tour-overlay').hidden = false;
}
function tourNext() {
  if (tourStep >= TOUR_STEPS.length - 1) tourClose(); else tourSet(tourStep + 1);
}
function tourPrev() { tourSet(tourStep - 1); }
function tourClose() { $('tour-overlay').hidden = true; }

window.addEventListener('DOMContentLoaded', function () {
  $('tour-next').addEventListener('click', tourNext);
  $('tour-prev').addEventListener('click', tourPrev);
  $('tour-skip').addEventListener('click', tourClose);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$('tour-overlay').hidden) tourClose();
    if (!$('tour-overlay').hidden) {
      if (e.code === 'Space' || e.key === 'ArrowRight') { e.preventDefault(); tourNext(); }
      if (e.key === 'ArrowLeft') tourPrev();
    }
  });
  window.addEventListener('resize', function () { if (!$('tour-overlay').hidden) tourPlace(); });
  window.addEventListener('scroll', function () { if (!$('tour-overlay').hidden) tourPlace(); }, { passive: true });
  /* Primera visita: el tour se muestra solo; se repite desde Menú ⋮ → Tour de la app */
  let seen = false;
  try { seen = !!localStorage.getItem(TOUR_KEY); } catch (e) {}
  if (!seen) setTimeout(showTour, 900);
});
