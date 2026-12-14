# Guía de desarrollo — Rosario de la Gospa (edición modular)

Este documento explica la estructura del código y cómo hacer cambios comunes
sin romper nada. La regla de oro: **cada cosa vive en un solo archivo**.

## Mapa del código

```
index.html            → solo estructura (head, pantallas, modales) y el
                        ORDEN de carga de los módulos (13 <script defer>).
css/estilos.css       → TODO el CSS, organizado por secciones comentadas:
                        inicio, camándula (SVG), tarjetas de misterio,
                        modales, ajustes, modo oscuro, PWA, tour.
js/01-arranque.js     → imgSrc(key): helper que devuelve la ruta de una
                        ilustración + ilustración de respaldo en SVG.
js/02-datos-rezos.js  → const ORACIONES (textos), CONJUNTOS (los 12 modos),
                        FRUTOS_MISTERIOS, FUENTES_FORMAS, TESORO,
                        ORACIONES_EXTRA, MIGUEL_COROS, SIETE_DOLORES, MODOS
                        (constructor de pasos de cada forma).
js/03-datos-mensajes.js → const MENSAJES_GOSPA (los 861 mensajes 1982-2026).
js/04-motor.js        → la aplicación: settings, guiada (motor de voz + resalte),
                        camándula SVG (buildRosarySVG, cuentasDeGrupo, hilo
                        flexible), navegación de pasos, modales, preplay,
                        recordatorio, PWA, ARCHIVOS_PAQUETE + downloadProjectZip
                        (botón "Descargar sistema completo .ZIP").
js/05-ilustraciones.js → const IMGS = { clave: 'assets/img/…' }.
js/06..13-voces-*.js  → window.AUDIOS_GUIA = { clave: { d:'assets/audio/…', … } }.
assets/img/           → 20 imágenes (nombres semánticos, ver abajo).
assets/audio/         → 55 voces MP3 (el nombre ES la clave del rezo).
```

## Nombres semánticos de los activos

- `assets/img/medalla.webp`, `crucifijo.webp` — fotografías del dije central.
- `assets/img/gospa.jpg` — ilustración de la pantalla de inicio.
- `assets/img/gozosos|luminosos|dolorosos|gloriosos.jpg` — los 4 misterios.
- `assets/img/f_*.jpg` — las 11 formas de rezar (f_gospa, f_tradicional, …).
- `assets/img/wood-textura.png` — textura de madera de las cuentas.
- `assets/img/og-image.jpg` — tarjeta social 1200×630.
- `assets/audio/cruz.mp3`, `salve.mp3`, `letanias.mp3`, `m_dolorosos_0.mp3`
  (misterio d, verso n), `n_gozosos_3.mp3` (navidad), etc. El nombre del
  archivo ES la clave con la que el motor busca la voz.

## Cambios comunes

### Cambiar el texto de una oración
Edita `js/02-datos-rezos.js` (const ORACIONES o la const que corresponda).
Si la oración tiene voz grabada, el audio no cambia: solo el texto visible.

### Agregar una voz guía
1. Guarda el MP3 en `assets/audio/mi_clave.mp3`.
2. Regístralo en el bloque de voces que prefieras (js/06..13):
   `window.AUDIOS_GUIA = Object.assign(window.AUDIOS_GUIA || {}, { "mi_clave": { d:'assets/audio/mi_clave.mp3', idioma:'es-VE', voz:'femenina' } });`
   (copia el formato exacto de una entrada vecina).
3. Referénciala desde el paso correspondiente del rezo en `js/04-motor.js`.
4. Sube `CACHE_NAME` en `sw.js` (ver abajo).

### Cambiar una ilustración
Reemplaza el archivo en `assets/img/` manteniendo el MISMO nombre. Si cambia
el nombre, actualiza `js/05-ilustraciones.js`.

### Cambiar estilos
`css/estilos.css` por secciones. Los estados de la camándula:
`.bead-p.active` (halo amarillo titilante), `.bead-p.done` (madera oscura),
`.bead-deco` (cuentas decorativas silenciosas).

### Cambiar la camándula (secuencia real)
`js/04-motor.js` → `cuentasDeGrupo()`: ahí vive el trío
Gloria → cuenta grande → Reina de la Paz y las decorativas silenciosas.
`buildRosarySVG()` dibuja cuentas de madera y el hilo flexible.

### Botón "Descargar sistema completo .ZIP"
`js/04-motor.js` → `ARCHIVOS_PAQUETE` (lista de archivos) +
`downloadProjectZip()`. Si agregas archivos al paquete, agrégalos a la lista.

## ACTUALIZAR EL CACHÉ (obligatorio tras cualquier cambio)

Los usuarios con la app instalada reciben los cambios porque el Service
Worker cambia de nombre de caché. Cada vez que modifiques cualquier archivo:

```js
const CACHE_NAME = 'rosario-gospa-modular-v17';  // → v18, v19 …
```

Sin ese cambio, el navegador puede seguir sirviendo la versión anterior
desde el caché.

## Regenerar la edición de archivo único

```bash
python3 herramientas/construir_monolitico.py              # → ../index-monolitico.html
python3 herramientas/construir_monolitico.py . ../otro.html
```

Une markup + css + js y convierte las rutas de assets en data URIs base64.
Útil para compartir por WhatsApp o usar con doble clic sin servidor.

## Regenerar la estructura modular (raro)

Si algún día el monolito fuera la fuente principal, `herramientas/extraer_modular.py`
vuelve a separarlo (mantiene el orden de carga y extrae activos nuevos).

## Publicar en GitHub Pages

1. Sube TODO el contenido de esta carpeta a la raíz del repositorio
   (index.html junto a css/, js/, assets/, sw.js, manifest.json…).
2. Settings → Pages → Branch: main → Save.
3. Comprueba `https://TU-USUARIO.github.io/TU-REPO/`.
4. Tras cada actualización, verifica en el navegador (F12 → Application →
   Service Workers) que el caché nuevo se activó.
