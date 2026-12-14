/* ============================================================
   14-camandula.js — CAMÁNDULA INTERACTIVA (MODO LIBRE)
   ------------------------------------------------------------
   Pantalla de edición física de la camándula: cuentas de madera
   oscura con física de Verlet inextensible (se arrastran y cuelgan
   con peso natural), hilo beige, medalla de plata y crucifijo
   sobre un mantel de lino. Basada en la demo «Camándula
   Tradicional — Madera Oscura y Plata».

   TODO vive aislado dentro de esta IIFE: no comparte ningún
   global con el motor del rezo (js/04-motor.js). La vista se abre
   desde el menú de 3 puntos («Camándula interactiva») y se cierra
   con el botón ✕ o la tecla Escape. Ninguna función del rezo se
   ve afectada.

   API pública: window.CamandulaLibre = { open, close, isOpen }
   ============================================================ */
(function () {
  'use strict';

  const $id = (id) => document.getElementById(id);

  // --- Elementos y dimensiones (se llenan al abrir por primera vez) ---
  let screenEl = null;
  let canvas = null;
  let ctx = null;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let inited = false;
  let running = false;
  let hudVisible = true;

  // Lienzo secundario en memoria para la textura de mesa de lino crema cálido
  const bgCanvas = document.createElement('canvas');
  const bgCtx = bgCanvas.getContext('2d');

  // Caché de texturas de madera oscura natural por tipo y ángulo de veta
  const beadSpriteCache = new Map();

  // Parámetros calibrados de simulación física
  const PHYSICS = {
    damping: 0.60,              // Alta fricción cinética sobre la superficie de lino
    staticThreshold: 0.025,     // Umbral de reposo absoluto para detener micro-deslizamientos
    maxStepSpeed: 4.2,          // Límite de velocidad por fotograma para movimientos pausados
    dragFollowRate: 0.25,       // Seguimiento suave y pesado al arrastrar con puntero
    constraintIterations: 42,   // Iteraciones altas: hilo inextensible con rigidez = 1.0
    collisionIterations: 3,     // Resolución de contacto entre cuentas no adyacentes
    lightAngle: -Math.PI * 0.72 // Dirección de la luz cenital (arriba a la izquierda)
  };

  // Paleta fotorrealista: madera oscura natural, hilo suave beige tostado y plata envejecida
  const PALETTE = {
    woodHighlight: '#7c5338',
    woodWarm: '#543522',
    woodBase: '#3b2316',
    woodDeep: '#24140c',
    woodDarkEdge: '#140a05',
    woodSpecular: 'rgba(255, 240, 218, 0.48)',

    cordShadow: '#6e5a44',
    cordBase: '#9c856b',
    cordHighlight: '#bfa88e',

    silverSpec: '#ffffff',
    silverLight: '#eef2f5',
    silverBase: '#b8c0c8',
    silverAged: '#6c747c',
    silverDark: '#30353a'
  };

  // Colecciones principales de partículas y restricciones
  let particles = [];
  let constraints = [];
  let medalNode = null;
  let crossTopNode = null;
  let crossTipNode = null;

  // Estado de animación suave para el botón «Reacomodar» (interpolación cúbica ~0.8s)
  const reorgAnim = { active: false, startTime: 0, duration: 820 };

  let frameTime = 0;

  // Estado del puntero (ratón o pantalla táctil)
  const pointer = {
    x: 0,
    y: 0,
    isDown: false,
    draggedParticle: null,
    hoverParticle: null
  };

  /**
   * Representa cada elemento físico articulado de la camándula:
   * cuenta de madera ('ave' o 'pater'), medalla ('medal') o extremos del crucifijo.
   */
  class Particle {
    constructor(x, y, radius, type, mass = 1.0) {
      this.x = x;
      this.y = y;
      this.oldX = x;
      this.oldY = y;

      // Posición ideal perfectamente espaciada para el reacomodo
      this.homeX = x;
      this.homeY = y;

      // Posición de partida al iniciar una animación de reacomodo
      this.startReorgX = x;
      this.startReorgY = y;

      this.radius = radius;
      this.type = type;
      this.mass = mass;
      this.invMass = 1.0 / mass;

      // Elevación visual sobre el lino al ser arrastrada (0 = apoyada, 1 = elevada)
      this.lift = 0;
      this.neighborLift = 0;

      // Orientación de veta natural y fase de micro-respiración en reposo
      this.grainAngle = (Math.random() - 0.5) * Math.PI;
      this.thermalPhase = Math.random() * Math.PI * 2;
    }
  }

  /**
   * Restricción de distancia inextensible entre dos partículas adyacentes.
   */
  class Constraint {
    constructor(p1, p2, length, isCord = true, isRigidCross = false) {
      this.p1 = p1;
      this.p2 = p2;
      this.length = length;
      this.isCord = isCord;
      this.isRigidCross = isRigidCross;
    }
  }

  /**
   * Genera la textura de la superficie de lino crema cálido (#ede7dc)
   * con trama fina de hilos entrecruzados e iluminación cenital suave.
   */
  function generateLinenSurface() {
    bgCanvas.width = width * dpr;
    bgCanvas.height = height * dpr;
    bgCtx.save();
    bgCtx.scale(dpr, dpr);

    const baseGrad = bgCtx.createLinearGradient(0, 0, width, height);
    baseGrad.addColorStop(0, '#f2ede4');
    baseGrad.addColorStop(0.5, '#ede7dc');
    baseGrad.addColorStop(1, '#e3dacb');
    bgCtx.fillStyle = baseGrad;
    bgCtx.fillRect(0, 0, width, height);

    bgCtx.lineWidth = 1;
    const step = 4;

    for (let y = 0; y < height; y += step) {
      const alpha = (y % (step * 2) === 0) ? 0.028 : 0.015;
      bgCtx.strokeStyle = `rgba(120, 104, 82, ${alpha})`;
      bgCtx.beginPath();
      bgCtx.moveTo(0, y);
      bgCtx.lineTo(width, y);
      bgCtx.stroke();
    }

    for (let x = 0; x < width; x += step) {
      const alpha = (x % (step * 2) === 0) ? 0.024 : 0.012;
      bgCtx.strokeStyle = `rgba(255, 253, 248, ${alpha * 1.4})`;
      bgCtx.beginPath();
      bgCtx.moveTo(x, 0);
      bgCtx.lineTo(x, height);
      bgCtx.stroke();
    }

    // Micro-fibras naturales dispersas en la tela
    for (let i = 0; i < 2200; i++) {
      const fx = Math.random() * width;
      const fy = Math.random() * height;
      const horizontal = Math.random() > 0.5;
      const len = 3 + Math.random() * 12;
      bgCtx.fillStyle = (i % 3 === 0)
        ? 'rgba(135, 118, 94, 0.055)'
        : 'rgba(255, 254, 250, 0.14)';
      if (horizontal) {
        bgCtx.fillRect(fx, fy, len, 1);
      } else {
        bgCtx.fillRect(fx, fy, 1, len);
      }
    }

    // Iluminación cenital difusa y viñeta suave perimetral
    const maxDim = Math.max(width, height);
    const vignette = bgCtx.createRadialGradient(
      width * 0.45, height * 0.42, maxDim * 0.08,
      width * 0.5, height * 0.5, maxDim * 0.85
    );
    vignette.addColorStop(0, 'rgba(255, 253, 248, 0.25)');
    vignette.addColorStop(0.65, 'rgba(225, 214, 196, 0.04)');
    vignette.addColorStop(1, 'rgba(148, 132, 110, 0.30)');
    bgCtx.fillStyle = vignette;
    bgCtx.fillRect(0, 0, width, height);

    bgCtx.restore();
  }

  /**
   * Genera y cachea en un canvas offscreen la textura detallada de madera
   * oscura natural (nogal profundo / palisandro) para cada cuenta.
   */
  function getCachedWoodBeadSprite(radius, type, grainAngle) {
    const roundedR = Math.round(radius * 10) / 10;
    const quantizedAngle = Math.round(grainAngle * 6) / 6;
    const key = `${type}_${roundedR}_${quantizedAngle}`;

    if (beadSpriteCache.has(key)) {
      return beadSpriteCache.get(key);
    }

    const pad = 4;
    const size = Math.ceil((roundedR + pad) * 2 * dpr);
    const offCanvas = document.createElement('canvas');
    offCanvas.width = size;
    offCanvas.height = size;
    const octx = offCanvas.getContext('2d');

    octx.scale(dpr, dpr);
    const cx = roundedR + pad;
    const cy = roundedR + pad;
    const r = roundedR;

    // 1. Esfera base de madera oscura natural con gradiente tridimensional cálido
    const woodGrad = octx.createRadialGradient(
      cx - r * 0.35, cy - r * 0.35, r * 0.06,
      cx, cy, r
    );
    woodGrad.addColorStop(0, PALETTE.woodHighlight);
    woodGrad.addColorStop(0.32, PALETTE.woodWarm);
    woodGrad.addColorStop(0.68, PALETTE.woodBase);
    woodGrad.addColorStop(0.92, PALETTE.woodDeep);
    woodGrad.addColorStop(1, PALETTE.woodDarkEdge);

    octx.beginPath();
    octx.arc(cx, cy, r, 0, Math.PI * 2);
    octx.fillStyle = woodGrad;
    octx.fill();

    // 2. Recorte interior para vetas de madera, porosidad y reflejos
    octx.save();
    octx.clip();

    octx.strokeStyle = 'rgba(16, 8, 3, 0.42)';
    octx.lineWidth = 1.05;
    octx.beginPath();
    octx.ellipse(cx, cy, r * 0.90, r * 0.42, quantizedAngle, 0, Math.PI * 2);
    octx.stroke();

    octx.strokeStyle = 'rgba(124, 83, 56, 0.22)';
    octx.lineWidth = 0.85;
    octx.beginPath();
    octx.ellipse(cx + r * 0.08, cy - r * 0.12, r * 0.68, r * 0.26, quantizedAngle, 0, Math.PI * 2);
    octx.stroke();

    octx.strokeStyle = 'rgba(20, 10, 5, 0.30)';
    octx.lineWidth = 0.75;
    octx.beginPath();
    octx.ellipse(cx - r * 0.12, cy + r * 0.14, r * 0.55, r * 0.20, quantizedAngle, 0, Math.PI * 2);
    octx.stroke();

    // Porosidad sutil de madera natural
    octx.fillStyle = 'rgba(12, 6, 2, 0.28)';
    for (let p = 0; p < 10; p++) {
      const pa = quantizedAngle + (p * 0.62);
      const pr = r * (0.25 + (p % 4) * 0.16);
      octx.fillRect(cx + Math.cos(pa) * pr, cy + Math.sin(pa) * pr, 1.1, 0.7);
    }

    // Oclusión ambiental en los dos polos por donde pasa el cordón
    const poleOffset = r * 0.86;
    const px1 = cx + Math.cos(quantizedAngle) * poleOffset;
    const py1 = cy + Math.sin(quantizedAngle) * poleOffset;
    const px2 = cx - Math.cos(quantizedAngle) * poleOffset;
    const py2 = cy - Math.sin(quantizedAngle) * poleOffset;

    octx.fillStyle = 'rgba(10, 5, 2, 0.55)';
    octx.beginPath();
    octx.arc(px1, py1, r * 0.18, 0, Math.PI * 2);
    octx.arc(px2, py2, r * 0.18, 0, Math.PI * 2);
    octx.fill();

    // Si es Padrenuestro, añadir casquillos/remates de plata en ambos polos
    if (type === 'pater') {
      octx.strokeStyle = PALETTE.silverBase;
      octx.lineWidth = 1.45;
      octx.beginPath();
      octx.arc(px1, py1, r * 0.28, 0, Math.PI * 2);
      octx.stroke();

      octx.beginPath();
      octx.arc(px2, py2, r * 0.28, 0, Math.PI * 2);
      octx.stroke();
    }

    // Luz rebotada cálida desde el lino crema en el borde inferior derecho
    const bounceGrad = octx.createRadialGradient(
      cx + r * 0.45, cy + r * 0.45, r * 0.05,
      cx + r * 0.35, cy + r * 0.35, r * 0.72
    );
    bounceGrad.addColorStop(0, 'rgba(237, 231, 220, 0.28)');
    bounceGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    octx.fillStyle = bounceGrad;
    octx.fillRect(cx - r, cy - r, r * 2, r * 2);

    // Brillo especular satinado de madera pulida
    octx.beginPath();
    octx.ellipse(
      cx - r * 0.34,
      cy - r * 0.34,
      r * 0.24,
      r * 0.14,
      -Math.PI / 4,
      0,
      Math.PI * 2
    );
    octx.fillStyle = PALETTE.woodSpecular;
    octx.fill();

    octx.restore();

    beadSpriteCache.set(key, offCanvas);
    return offCanvas;
  }

  /**
   * Construye la camándula con geometría calculada por LONGITUD DE ARCO EXACTA:
   * el radio del círculo sale del perímetro real (sin estiramiento ni holgura),
   * converge a la medalla y desciende en línea recta hasta el crucifijo.
   */
  function buildRosary(preserveCurrentPositions = false) {
    const oldPositions = preserveCurrentPositions
      ? particles.map(p => ({ x: p.x, y: p.y, oldX: p.oldX, oldY: p.oldY, grainAngle: p.grainAngle }))
      : null;

    particles = [];
    constraints = [];

    const minDim = Math.min(width, height);
    const scale = Math.max(0.52, Math.min(1.06, minDim / 820));

    const aveRadius = 6.8 * scale;
    const paterRadius = 9.2 * scale;
    const medalRadius = 14.5 * scale;
    const cordGap = 4.0 * scale;

    // Secuencia canónica del bucle de 5 misterios: 50 Avemarías + 4 Padrenuestros
    const loopTypes = [];
    for (let decade = 0; decade < 5; decade++) {
      for (let b = 0; b < 10; b++) {
        loopTypes.push('ave');
      }
      if (decade < 4) {
        loopTypes.push('pater');
      }
    }

    // Anillo cerrado: [Medalla, ...54 cuentas del bucle]
    const ringSpecs = [{ type: 'medal', radius: medalRadius, mass: 3.0 }];
    for (let i = 0; i < loopTypes.length; i++) {
      const t = loopTypes[i];
      ringSpecs.push({
        type: t,
        radius: t === 'pater' ? paterRadius : aveRadius,
        mass: t === 'pater' ? 1.55 : 1.0
      });
    }

    // Longitud de arco exacta entre cada par consecutivo del bucle
    const ringSegmentLengths = [];
    let totalLoopPerimeter = 0;
    for (let i = 0; i < ringSpecs.length; i++) {
      const curr = ringSpecs[i];
      const next = ringSpecs[(i + 1) % ringSpecs.length];
      const extraGap = (curr.type === 'medal' || next.type === 'medal' || curr.type === 'pater' || next.type === 'pater')
        ? cordGap * 1.15
        : cordGap;
      const segLen = curr.radius + next.radius + extraGap;
      ringSegmentLengths.push(segLen);
      totalLoopPerimeter += segLen;
    }

    const circleRadius = totalLoopPerimeter / (2 * Math.PI);

    // Altura total para centrar verticalmente con armonía
    const tailSpecs = [
      { type: 'pater', radius: paterRadius, mass: 1.55 },
      { type: 'ave', radius: aveRadius, mass: 1.0 },
      { type: 'ave', radius: aveRadius, mass: 1.0 },
      { type: 'ave', radius: aveRadius, mass: 1.0 },
      { type: 'pater', radius: paterRadius, mass: 1.55 }
    ];
    const crossLength = 62 * scale;
    const totalHeight = (circleRadius * 2) + medalRadius + (tailSpecs.length * (aveRadius * 2 + cordGap)) + crossLength + 20 * scale;

    const centerX = width * 0.5;
    const circleCenterY = Math.max(circleRadius + 34 * scale, (height - totalHeight) * 0.5 + circleRadius);

    // 1. Medalla en la parte inferior exacta del círculo (ángulo = +π/2)
    //    y las 54 cuentas distribuidas por longitud de arco acumulada exacta
    const ringParticles = [];
    let accumulatedArc = 0;

    for (let i = 0; i < ringSpecs.length; i++) {
      const spec = ringSpecs[i];
      const angle = (Math.PI * 0.5) + (accumulatedArc / totalLoopPerimeter) * (Math.PI * 2);

      // Variación orgánica artesanal casi imperceptible (±0.7px) excepto en la medalla
      const microOrganicX = (i === 0) ? 0 : Math.sin(i * 1.7) * (0.65 * scale);
      const microOrganicY = (i === 0) ? 0 : Math.cos(i * 2.1) * (0.65 * scale);

      const px = centerX + Math.cos(angle) * circleRadius + microOrganicX;
      const py = circleCenterY + Math.sin(angle) * circleRadius + microOrganicY;

      const p = new Particle(px, py, spec.radius, spec.type, spec.mass);
      p.grainAngle = angle + Math.PI * 0.5;

      particles.push(p);
      ringParticles.push(p);

      accumulatedArc += ringSegmentLengths[i];
    }

    medalNode = ringParticles[0];

    // Restricciones inextensibles entre cuentas consecutivas del anillo
    for (let i = 0; i < ringParticles.length; i++) {
      const p1 = ringParticles[i];
      const p2 = ringParticles[(i + 1) % ringParticles.length];
      const exactDist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      constraints.push(new Constraint(p1, p2, exactDist, true, false));
    }

    // 2. Cola vertical recta hacia abajo desde la medalla:
    //    1 Padrenuestro + 3 Avemarías + 1 Padrenuestro
    let prevNode = medalNode;
    let currY = medalNode.y;

    for (let i = 0; i < tailSpecs.length; i++) {
      const spec = tailSpecs[i];
      const gap = (prevNode.type === 'medal' || prevNode.type === 'pater' || spec.type === 'pater')
        ? cordGap * 1.15
        : cordGap;
      const stepDist = prevNode.radius + spec.radius + gap;
      currY += stepDist;

      const microX = Math.sin((i + 1) * 1.9) * (0.5 * scale);
      const p = new Particle(centerX + microX, currY, spec.radius, spec.type, spec.mass);
      p.grainAngle = Math.PI * 0.5;

      particles.push(p);
      const exactDist = Math.hypot(p.x - prevNode.x, p.y - prevNode.y);
      constraints.push(new Constraint(prevNode, p, exactDist, true, false));
      prevNode = p;
    }

    // 3. Crucifijo rígido articulado en el punto más bajo
    const crossTopDist = prevNode.radius + 6 * scale + cordGap * 1.15;
    const topY = currY + crossTopDist;

    crossTopNode = new Particle(centerX, topY, 6 * scale, 'crossTop', 2.2);
    crossTipNode = new Particle(centerX, topY + crossLength, 9 * scale, 'crossTip', 2.8);

    particles.push(crossTopNode);
    particles.push(crossTipNode);

    const exactTopDist = Math.hypot(crossTopNode.x - prevNode.x, crossTopNode.y - prevNode.y);
    constraints.push(new Constraint(prevNode, crossTopNode, exactTopDist, true, false));
    constraints.push(new Constraint(crossTopNode, crossTipNode, crossLength, false, true));

    // Si se redimensiona o se reabre, conservar las posiciones actuales
    if (oldPositions && oldPositions.length === particles.length) {
      for (let i = 0; i < particles.length; i++) {
        particles[i].x = oldPositions[i].x;
        particles[i].y = oldPositions[i].y;
        particles[i].oldX = oldPositions[i].oldX;
        particles[i].oldY = oldPositions[i].oldY;
        particles[i].grainAngle = oldPositions[i].grainAngle;
      }
    }
  }

  /** Suavizado cúbico (easeInOutCubic) para el reacomodo armonioso. */
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  /**
   * Paso de simulación física de Verlet inextensible con fricción
   * estática/cinética realista sobre la mesa de lino.
   */
  function updatePhysics() {
    frameTime += 0.016;
    const margin = 22;
    const dragged = pointer.draggedParticle;

    // Animación suave de «Reacomodar»
    if (reorgAnim.active) {
      const elapsed = performance.now() - reorgAnim.startTime;
      const rawT = Math.min(1, elapsed / reorgAnim.duration);
      const easedT = easeInOutCubic(rawT);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x = p.startReorgX + (p.homeX - p.startReorgX) * easedT;
        p.y = p.startReorgY + (p.homeY - p.startReorgY) * easedT;
        p.oldX = p.x;
        p.oldY = p.y;
        p.lift *= 0.85;
        p.neighborLift *= 0.85;
      }

      if (rawT >= 1) {
        reorgAnim.active = false;
        for (let i = 0; i < particles.length; i++) {
          particles[i].x = particles[i].homeX;
          particles[i].y = particles[i].homeY;
          particles[i].oldX = particles[i].homeX;
          particles[i].oldY = particles[i].homeY;
          particles[i].lift = 0;
          particles[i].neighborLift = 0;
        }
      }
      return;
    }

    // Integración de Verlet con fricción sobre el lino
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      const isDirectlyDragged = (dragged === p);
      let targetNeighborLift = 0;
      if (dragged && !isDirectlyDragged) {
        const distToDragged = Math.hypot(p.x - dragged.x, p.y - dragged.y);
        if (distToDragged < 72) {
          targetNeighborLift = Math.max(0, 1 - distToDragged / 72) * 0.45;
        }
      }

      p.lift += ((isDirectlyDragged ? 1.0 : 0.0) - p.lift) * 0.16;
      p.neighborLift += (targetNeighborLift - p.neighborLift) * 0.16;

      if (isDirectlyDragged) {
        const prevX = p.x;
        const prevY = p.y;
        p.x += (pointer.x - p.x) * PHYSICS.dragFollowRate;
        p.y += (pointer.y - p.y) * PHYSICS.dragFollowRate;
        p.oldX = prevX;
        p.oldY = prevY;
        continue;
      }

      let vx = (p.x - p.oldX) * PHYSICS.damping;
      let vy = (p.y - p.oldY) * PHYSICS.damping;

      const speed = Math.hypot(vx, vy);
      if (speed < PHYSICS.staticThreshold) {
        vx = 0;
        vy = 0;
      } else if (speed > PHYSICS.maxStepSpeed) {
        const ratio = PHYSICS.maxStepSpeed / speed;
        vx *= ratio;
        vy *= ratio;
      }

      // Micro-movilidad mínima en reposo (respiración térmica imperceptible)
      const microX = Math.cos(frameTime * 0.65 + p.thermalPhase) * 0.008;
      const microY = Math.sin(frameTime * 0.52 + p.thermalPhase) * 0.008;

      p.oldX = p.x;
      p.oldY = p.y;
      p.x += vx + microX;
      p.y += vy + microY;

      // Mantener dentro de los márgenes visibles de la mesa
      if (p.x < margin) { p.x = margin; p.oldX = p.x; }
      if (p.x > width - margin) { p.x = width - margin; p.oldX = p.x; }
      if (p.y < margin) { p.y = margin; p.oldY = p.y; }
      if (p.y > height - margin) { p.y = height - margin; p.oldY = p.y; }
    }

    // Solver de restricciones inextensible (42 iteraciones, rigidez = 1.0)
    for (let iter = 0; iter < PHYSICS.constraintIterations; iter++) {
      for (let i = 0; i < constraints.length; i++) {
        const c = constraints[i];
        const dx = c.p2.x - c.p1.x;
        const dy = c.p2.y - c.p1.y;
        const dist = Math.hypot(dx, dy);
        if (dist === 0) continue;

        const diff = (c.length - dist) / dist;

        const w1 = (dragged === c.p1) ? 0 : c.p1.invMass;
        const w2 = (dragged === c.p2) ? 0 : c.p2.invMass;
        const totalW = w1 + w2;
        if (totalW === 0) continue;

        const offsetX = dx * diff;
        const offsetY = dy * diff;

        c.p1.x -= offsetX * (w1 / totalW);
        c.p1.y -= offsetY * (w1 / totalW);
        c.p2.x += offsetX * (w2 / totalW);
        c.p2.y += offsetY * (w2 / totalW);
      }

      // Colisiones suaves entre cuentas no adyacentes
      if (iter < PHYSICS.collisionIterations) {
        resolveBeadCollisions();
      }
    }
  }

  /** Evita que las cuentas se monten o atraviesen entre sí. */
  function resolveBeadCollisions() {
    const count = particles.length;
    for (let i = 0; i < count; i++) {
      const p1 = particles[i];
      if (p1.lift > 0.45) continue;

      for (let j = i + 1; j < count; j++) {
        const p2 = particles[j];
        if (p2.lift > 0.45) continue;

        if ((p1.type === 'crossTop' && p2.type === 'crossTip') ||
            (p1.type === 'crossTip' && p2.type === 'crossTop')) {
          continue;
        }

        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const minDist = p1.radius + p2.radius + 1.4;
        const distSq = dx * dx + dy * dy;

        if (distSq < minDist * minDist && distSq > 0.0001) {
          const dist = Math.sqrt(distSq);
          const overlap = (minDist - dist) * 0.45;
          const nx = dx / dist;
          const ny = dy / dist;

          const m1 = (pointer.draggedParticle === p1) ? 0 : 1;
          const m2 = (pointer.draggedParticle === p2) ? 0 : 1;
          const total = m1 + m2;
          if (total === 0) continue;

          p1.x -= nx * overlap * (m1 / total) * 2;
          p1.y -= ny * overlap * (m1 / total) * 2;
          p2.x += nx * overlap * (m2 / total) * 2;
          p2.y += ny * overlap * (m2 / total) * 2;
        }
      }
    }
  }

  /* ============================================================
     RENDERIZADO FOTORREALISTA (MADERA OSCURA, HILO BEIGE Y PLATA)
     ============================================================ */

  /** Desplazamiento y difuminado de la sombra proyectada sobre el lino. */
  function getShadowParams(effectiveLift = 0) {
    const offsetDist = 2.6 + effectiveLift * 14.5;
    return {
      dx: Math.cos(PHYSICS.lightAngle + Math.PI) * offsetDist,
      dy: Math.sin(PHYSICS.lightAngle + Math.PI) * offsetDist,
      blur: 2.8 + effectiveLift * 12.5,
      alpha: Math.max(0.15, 0.34 - effectiveLift * 0.15)
    };
  }

  /** Hilo/cordón continuo beige tostado con textura de trenzado y sombra. */
  function drawSoftWovenCord() {
    for (let i = 0; i < constraints.length; i++) {
      const c = constraints[i];
      if (!c.isCord) continue;

      const dx = c.p2.x - c.p1.x;
      const dy = c.p2.y - c.p1.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.5) continue;

      const ux = dx / dist;
      const uy = dy / dist;

      const startX = c.p1.x + ux * (c.p1.radius * 0.72);
      const startY = c.p1.y + uy * (c.p1.radius * 0.72);
      const endX = c.p2.x - ux * (c.p2.radius * 0.72);
      const endY = c.p2.y - uy * (c.p2.radius * 0.72);

      const lift1 = Math.max(c.p1.lift, c.p1.neighborLift);
      const lift2 = Math.max(c.p2.lift, c.p2.neighborLift);
      const shadow = getShadowParams((lift1 + lift2) * 0.5);

      ctx.save();

      // 1. Sombra suave del cordón sobre el lino
      ctx.beginPath();
      ctx.moveTo(startX + shadow.dx, startY + shadow.dy);
      ctx.lineTo(endX + shadow.dx, endY + shadow.dy);
      ctx.strokeStyle = `rgba(60, 48, 34, ${shadow.alpha * 0.85})`;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.stroke();

      // 2. Borde inferior sombreado del cordón
      ctx.beginPath();
      ctx.moveTo(startX + 0.35, startY + 0.45);
      ctx.lineTo(endX + 0.35, endY + 0.45);
      ctx.strokeStyle = PALETTE.cordShadow;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.stroke();

      // 3. Cuerpo principal del cordón beige tostado suave
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = PALETTE.cordBase;
      ctx.lineWidth = 2.1;
      ctx.lineCap = 'round';
      ctx.stroke();

      // 4. Textura de trenzado y brillo cenital suave
      ctx.beginPath();
      ctx.moveTo(startX - 0.3, startY - 0.3);
      ctx.lineTo(endX - 0.3, endY - 0.3);
      ctx.strokeStyle = PALETTE.cordHighlight;
      ctx.lineWidth = 1.05;
      ctx.setLineDash([2.2, 1.8]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.restore();
    }
  }

  /** Cada cuenta de madera oscura con su sprite cacheado y su sombra. */
  function drawWoodBead(p) {
    const effectiveLift = Math.max(p.lift, p.neighborLift);
    const scaleBoost = 1.0 + effectiveLift * 0.11;
    const r = p.radius * scaleBoost;
    const shadow = getShadowParams(effectiveLift);

    ctx.save();

    // 1. Sombra proyectada sobre el lino
    ctx.beginPath();
    ctx.arc(p.x + shadow.dx, p.y + shadow.dy, r * 1.01, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(45, 34, 22, ${shadow.alpha})`;
    ctx.shadowColor = `rgba(45, 34, 22, ${shadow.alpha * 0.9})`;
    ctx.shadowBlur = shadow.blur;
    ctx.fill();
    ctx.shadowBlur = 0;

    // 2. Oclusión ambiental de contacto cuando descansa sobre el lino
    if (effectiveLift < 0.25) {
      ctx.beginPath();
      ctx.arc(p.x + 0.5, p.y + 0.7, r * 1.01, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(28, 20, 12, ${0.32 * (1 - effectiveLift * 4)})`;
      ctx.fill();
    }

    // 3. Textura cacheada de madera oscura natural
    const sprite = getCachedWoodBeadSprite(p.radius, p.type, p.grainAngle);
    const pad = 4;
    const drawSize = (p.radius + pad) * 2 * scaleBoost;
    ctx.drawImage(
      sprite,
      p.x - drawSize * 0.5,
      p.y - drawSize * 0.5,
      drawSize,
      drawSize
    );

    // 4. Halo discreto de interacción
    if (pointer.hoverParticle === p || pointer.draggedParticle === p) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, r + 2.2, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(59, 35, 22, 0.45)';
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }

    ctx.restore();
  }

  /** Medalla central en plata envejecida con borde biselado y grabado mariano. */
  function drawSilverMedal(m) {
    const effectiveLift = Math.max(m.lift, m.neighborLift);
    const scaleBoost = 1.0 + effectiveLift * 0.11;
    const r = m.radius * scaleBoost;
    const shadow = getShadowParams(effectiveLift);

    let angle = 0;
    if (crossTopNode) {
      angle = Math.atan2(crossTopNode.y - m.y, crossTopNode.x - m.x) - Math.PI / 2;
    }

    ctx.save();

    // 1. Sombra proyectada sobre el lino
    ctx.save();
    ctx.translate(m.x + shadow.dx, m.y + shadow.dy);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.88, r * 1.12, 0, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(45, 34, 22, ${shadow.alpha * 1.08})`;
    ctx.shadowColor = `rgba(45, 34, 22, ${shadow.alpha})`;
    ctx.shadowBlur = shadow.blur;
    ctx.fill();
    ctx.restore();

    // 2. Cuerpo en plata envejecida
    ctx.translate(m.x, m.y);
    ctx.rotate(angle);

    // Tres argollas de unión con el cordón
    const lugs = [
      { x: -r * 0.65, y: -r * 0.65 },
      { x: r * 0.65, y: -r * 0.65 },
      { x: 0, y: r * 1.05 }
    ];
    lugs.forEach(lug => {
      ctx.beginPath();
      ctx.arc(lug.x, lug.y, r * 0.21, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.silverBase;
      ctx.fill();
      ctx.strokeStyle = PALETTE.silverDark;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });

    // Escudo ovalado exterior biselado
    const silverGrad = ctx.createLinearGradient(-r, -r, r, r);
    silverGrad.addColorStop(0, PALETTE.silverSpec);
    silverGrad.addColorStop(0.4, PALETTE.silverBase);
    silverGrad.addColorStop(0.85, PALETTE.silverAged);
    silverGrad.addColorStop(1, PALETTE.silverDark);

    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.86, r * 1.08, 0, 0, Math.PI * 2);
    ctx.fillStyle = silverGrad;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = PALETTE.silverDark;
    ctx.stroke();

    // Bajorrelieve con pátina oscura
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.67, r * 0.87, 0, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.silverDark;
    ctx.fill();

    // Medallón interior en alto relieve brillante
    const innerGrad = ctx.createRadialGradient(-r * 0.2, -r * 0.25, 1, 0, 0, r * 0.65);
    innerGrad.addColorStop(0, PALETTE.silverSpec);
    innerGrad.addColorStop(0.55, PALETTE.silverBase);
    innerGrad.addColorStop(1, PALETTE.silverAged);

    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.58, r * 0.78, 0, 0, Math.PI * 2);
    ctx.fillStyle = innerGrad;
    ctx.fill();

    // Grabado mariano sutil
    ctx.strokeStyle = PALETTE.silverDark;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.36);
    ctx.lineTo(0, r * 0.36);
    ctx.moveTo(-r * 0.24, -r * 0.08);
    ctx.lineTo(r * 0.24, -r * 0.08);
    ctx.stroke();

    if (pointer.hoverParticle === m || pointer.draggedParticle === m) {
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.04, r * 1.24, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(59, 35, 22, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    ctx.restore();
  }

  /**
   * Crucifijo articulado: cuerpo de madera oscura, cantoneras de plata
   * y figura esculpida de Cristo en plata envejecida.
   */
  function drawWoodAndSilverCrucifix(topNode, tipNode) {
    const effectiveLift = Math.max(topNode.lift, tipNode.lift, topNode.neighborLift, tipNode.neighborLift);
    const scaleBoost = 1.0 + effectiveLift * 0.11;
    const shadow = getShadowParams(effectiveLift);

    const dx = tipNode.x - topNode.x;
    const dy = tipNode.y - topNode.y;
    const length = Math.hypot(dx, dy) * scaleBoost;
    const angle = Math.atan2(dy, dx) - Math.PI / 2;

    const beamWidth = length * 0.145;
    const crossBarY = length * 0.29;
    const crossBarSpan = length * 0.64;

    function traceCrossSilhouette(context) {
      const hw = beamWidth * 0.5;
      const hSpan = crossBarSpan * 0.5;
      const barTop = crossBarY - hw;
      const barBot = crossBarY + hw;

      context.beginPath();
      context.moveTo(-hw, 0);
      context.lineTo(hw, 0);
      context.lineTo(hw, barTop);
      context.lineTo(hSpan, barTop);
      context.lineTo(hSpan, barBot);
      context.lineTo(hw, barBot);
      context.lineTo(hw, length);
      context.lineTo(-hw, length);
      context.lineTo(-hw, barBot);
      context.lineTo(-hSpan, barBot);
      context.lineTo(-hSpan, barTop);
      context.lineTo(-hw, barTop);
      context.closePath();
    }

    ctx.save();

    // 1. Sombra proyectada sobre el lino
    ctx.save();
    ctx.translate(topNode.x + shadow.dx, topNode.y + shadow.dy);
    ctx.rotate(angle);
    traceCrossSilhouette(ctx);
    ctx.fillStyle = `rgba(45, 34, 22, ${shadow.alpha * 1.12})`;
    ctx.shadowColor = `rgba(45, 34, 22, ${shadow.alpha})`;
    ctx.shadowBlur = shadow.blur;
    ctx.fill();
    ctx.restore();

    // 2. Transformación al eje del crucifijo
    ctx.translate(topNode.x, topNode.y);
    ctx.rotate(angle);

    // Argolla superior de plata
    ctx.beginPath();
    ctx.arc(0, -beamWidth * 0.34, beamWidth * 0.42, 0, Math.PI * 2);
    ctx.strokeStyle = PALETTE.silverBase;
    ctx.lineWidth = 2.0;
    ctx.stroke();

    // Cantoneras y borde biselado en plata envejecida
    const silverRimGrad = ctx.createLinearGradient(-crossBarSpan * 0.5, 0, crossBarSpan * 0.5, length);
    silverRimGrad.addColorStop(0, PALETTE.silverLight);
    silverRimGrad.addColorStop(0.5, PALETTE.silverBase);
    silverRimGrad.addColorStop(1, PALETTE.silverDark);

    traceCrossSilhouette(ctx);
    ctx.fillStyle = silverRimGrad;
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = PALETTE.silverDark;
    ctx.stroke();

    // Cuerpo central en madera oscura natural con vetas
    ctx.save();
    ctx.scale(0.76, 0.94);
    ctx.translate(0, length * 0.03);
    traceCrossSilhouette(ctx);
    const woodCrossGrad = ctx.createLinearGradient(-crossBarSpan * 0.4, 0, crossBarSpan * 0.4, length);
    woodCrossGrad.addColorStop(0, PALETTE.woodHighlight);
    woodCrossGrad.addColorStop(0.45, PALETTE.woodBase);
    woodCrossGrad.addColorStop(1, PALETTE.woodDarkEdge);
    ctx.fillStyle = woodCrossGrad;
    ctx.fill();

    ctx.clip();
    ctx.strokeStyle = 'rgba(12, 6, 2, 0.40)';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(-beamWidth * 0.15, 0);
    ctx.lineTo(-beamWidth * 0.1, length);
    ctx.moveTo(beamWidth * 0.18, 0);
    ctx.lineTo(beamWidth * 0.12, length);
    ctx.stroke();
    ctx.restore();

    // Cartela INRI en plata
    ctx.fillStyle = PALETTE.silverLight;
    ctx.strokeStyle = PALETTE.silverDark;
    ctx.lineWidth = 0.7;
    ctx.fillRect(-beamWidth * 0.36, length * 0.08, beamWidth * 0.72, length * 0.065);
    ctx.strokeRect(-beamWidth * 0.36, length * 0.08, beamWidth * 0.72, length * 0.065);

    // Figura esculpida de Cristo en plata envejecida en relieve
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
    ctx.shadowBlur = 2.4;
    ctx.shadowOffsetX = 1.0;
    ctx.shadowOffsetY = 1.2;

    ctx.strokeStyle = PALETTE.silverLight;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Brazos
    ctx.lineWidth = beamWidth * 0.25;
    ctx.beginPath();
    ctx.moveTo(-crossBarSpan * 0.36, crossBarY - beamWidth * 0.04);
    ctx.lineTo(0, crossBarY + beamWidth * 0.08);
    ctx.lineTo(crossBarSpan * 0.36, crossBarY - beamWidth * 0.04);
    ctx.stroke();

    // Torso y piernas
    ctx.lineWidth = beamWidth * 0.33;
    ctx.beginPath();
    ctx.moveTo(0, crossBarY - beamWidth * 0.08);
    ctx.lineTo(0, length * 0.72);
    ctx.stroke();

    // Paño de pureza (perizonium)
    ctx.fillStyle = PALETTE.silverBase;
    ctx.beginPath();
    ctx.ellipse(0, crossBarY + length * 0.15, beamWidth * 0.26, beamWidth * 0.18, 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Cabeza inclinada con brillo especular
    ctx.beginPath();
    ctx.arc(beamWidth * 0.09, crossBarY - beamWidth * 0.24, beamWidth * 0.23, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.silverSpec;
    ctx.fill();
    ctx.restore();

    if (pointer.hoverParticle === topNode || pointer.hoverParticle === tipNode ||
        pointer.draggedParticle === topNode || pointer.draggedParticle === tipNode) {
      traceCrossSilhouette(ctx);
      ctx.strokeStyle = 'rgba(59, 35, 22, 0.45)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    ctx.restore();
  }

  /**
   * Bucle principal: se detiene SOLO cuando la pantalla está oculta,
   * de modo que no consume batería fuera de la vista de camándula.
   */
  function frame() {
    if (!screenEl || screenEl.hidden) { running = false; return; }
    updatePhysics();

    // 1. Superficie de lino crema cálido texturizado
    ctx.drawImage(bgCanvas, 0, 0, width, height);

    // 2. Hilo trenzado beige entre todas las cuentas
    drawSoftWovenCord();

    // 3. Cuentas de madera ordenadas por elevación táctil
    const sortedBeads = particles
      .filter(p => p.type === 'ave' || p.type === 'pater')
      .sort((a, b) => Math.max(a.lift, a.neighborLift) - Math.max(b.lift, b.neighborLift));

    for (let i = 0; i < sortedBeads.length; i++) {
      drawWoodBead(sortedBeads[i]);
    }

    // 4. Medalla central y crucifijo
    if (medalNode) {
      drawSilverMedal(medalNode);
    }
    if (crossTopNode && crossTipNode) {
      drawWoodAndSilverCrucifix(crossTopNode, crossTipNode);
    }

    requestAnimationFrame(frame);
  }

  /* ============================================================
     INTERACCIÓN (RATÓN + TÁCTIL) Y CICLO DE VIDA DE LA VISTA
     ============================================================ */

  function getPointerPos(e) {
    if (e.touches && e.touches.length > 0) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    return { x: e.clientX, y: e.clientY };
  }

  function findNearestNode(x, y) {
    let nearest = null;
    let minDist = 32;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < minDist + p.radius * 0.6) {
        minDist = d;
        nearest = p;
      }
    }

    // Permitir agarrar el crucifijo también desde su parte central
    if (crossTopNode && crossTipNode) {
      const midX = (crossTopNode.x + crossTipNode.x) * 0.5;
      const midY = (crossTopNode.y + crossTipNode.y) * 0.5;
      if (Math.hypot(midX - x, midY - y) < 28) {
        return crossTipNode;
      }
    }

    return nearest;
  }

  function handlePointerDown(e) {
    if (!screenEl || screenEl.hidden) return;
    const pos = getPointerPos(e);
    pointer.x = pos.x;
    pointer.y = pos.y;
    pointer.isDown = true;
    pointer.draggedParticle = findNearestNode(pointer.x, pointer.y);
    if (pointer.draggedParticle) {
      reorgAnim.active = false;
    }
  }

  function handlePointerMove(e) {
    if (!screenEl || screenEl.hidden) return;
    const pos = getPointerPos(e);
    pointer.x = pos.x;
    pointer.y = pos.y;

    if (!pointer.isDown) {
      pointer.hoverParticle = findNearestNode(pointer.x, pointer.y);
      canvas.style.cursor = pointer.hoverParticle ? 'grab' : 'default';
    } else if (pointer.draggedParticle) {
      canvas.style.cursor = 'grabbing';
    }
  }

  function handlePointerUp() {
    pointer.isDown = false;
    pointer.draggedParticle = null;
    if (screenEl && !screenEl.hidden && canvas) {
      canvas.style.cursor = pointer.hoverParticle ? 'grab' : 'default';
    }
  }

  /** Dimensiona el lienzo y (re)construye la camándula conservando posiciones. */
  function sizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    beadSpriteCache.clear();
    generateLinenSurface();
    buildRosary(particles.length > 0);
  }

  /** Conecta eventos y botones (una sola vez, la primera vez que se abre). */
  function initDom() {
    screenEl = $id('cam-screen');
    canvas = $id('cam-canvas');
    ctx = canvas.getContext('2d');

    canvas.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);

    canvas.addEventListener('touchstart', handlePointerDown, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (!screenEl || screenEl.hidden) return;
      if (pointer.draggedParticle) e.preventDefault();
      handlePointerMove(e);
    }, { passive: false });
    window.addEventListener('touchend', handlePointerUp);

    window.addEventListener('resize', () => {
      if (screenEl && !screenEl.hidden) sizeCanvas();
    });

    // Botón «Reacomodar»: interpolación cúbica suave (~0.8s) hacia la
    // disposición circular perfecta y bien espaciada
    $id('cam-reacomodar').addEventListener('click', () => {
      pointer.draggedParticle = null;
      for (let i = 0; i < particles.length; i++) {
        particles[i].startReorgX = particles[i].x;
        particles[i].startReorgY = particles[i].y;
      }
      reorgAnim.startTime = performance.now();
      reorgAnim.active = true;
    });

    // Botón discreto para mostrar u ocultar la leyenda de ayuda
    $id('cam-hud-toggle').addEventListener('click', () => {
      hudVisible = !hudVisible;
      $id('cam-hud').style.opacity = hudVisible ? '1' : '0';
    });

    // Botón ✕ de cierre
    $id('cam-close').addEventListener('click', camClose);

    // Escape también cierra (y el cierre global del motor lo respeta)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && screenEl && !screenEl.hidden) camClose();
    });

    inited = true;
  }

  function camOpen() {
    if (!inited) initDom();
    screenEl.hidden = false;
    sizeCanvas();
    if (!running) {
      running = true;
      requestAnimationFrame(frame);
    }
  }

  function camClose() {
    if (!screenEl) return;
    screenEl.hidden = true;
    pointer.isDown = false;
    pointer.draggedParticle = null;
    pointer.hoverParticle = null;
    reorgAnim.active = false;
  }

  window.CamandulaLibre = {
    open: camOpen,
    close: camClose,
    isOpen: () => !!(screenEl && !screenEl.hidden)
  };

  // Botón del menú de 3 puntos: el wiring vive aquí para tocar el motor
  // lo mínimo posible (una sola línea en closeAllSessions de 04-motor.js)
  document.addEventListener('DOMContentLoaded', () => {
    const mi = $id('mi-camandula');
    if (mi) mi.addEventListener('click', () => {
      try { if (typeof closeAllSessions === 'function') closeAllSessions(''); } catch (err) {}
      camOpen();
    });
  });
})();
