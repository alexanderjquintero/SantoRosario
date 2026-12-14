
/* ============================================================
   IMÁGENES INCRUSTADAS (BASE64) — 100% OFFLINE, SIN CARPETA images/
   ============================================================ */
/* IMGS (ilustraciones) se define en un bloque <script> de datos al final
   del documento: el codigo esencial carga primero y la app funciona
   incluso si un visor trunca el archivo (respaldo: ilustracion SVG). */

function imgSrc(key) { try { return IMGS[key] || ''; } catch (e) { return ''; } }
/* Ilustracion de respaldo (SVG): se usa si una imagen no esta disponible */
function buildFallbackDataURI(nombre, bg) {
  const fondo = bg || '#6b4f2a';
  const ini = (nombre || 'Rosario').split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase();
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 480 480">' +
    '<rect width="480" height="480" fill="' + fondo + '"/>' +
    '<circle cx="240" cy="190" r="86" fill="rgba(255,255,255,0.14)"/>' +
    '<path d="M150 190h180M240 100v180" stroke="rgba(255,255,255,0.35)" stroke-width="10" stroke-linecap="round"/>' +
    '<circle cx="240" cy="100" r="17" fill="rgba(255,255,255,0.5)"/>' +
    '<circle cx="150" cy="190" r="17" fill="rgba(255,255,255,0.5)"/>' +
    '<circle cx="330" cy="190" r="17" fill="rgba(255,255,255,0.5)"/>' +
    '<circle cx="240" cy="280" r="17" fill="rgba(255,255,255,0.5)"/>' +
    '<text x="240" y="392" font-family="Georgia,serif" font-size="30" fill="#f5ead0" text-anchor="middle">' + (nombre || '') + '</text>' +
    '</svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

/* ============================================================
   DATOS COMPLETOS DEL ROSARIO DE LA GOSPA (MIR VENEZUELA)
   ============================================================ */
