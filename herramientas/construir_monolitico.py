#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
construir_monolitico.py — Une el paquete modular en un index.html monolítico
(archivo único, 100% offline, con voces e imágenes en base64).

Uso (desde cualquier ubicación):
    python3 herramientas/construir_monolitico.py
    python3 herramientas/construir_monolitico.py [carpeta_modular] [salida.html]

Por defecto toma la carpeta que contiene este script (herramientas/..) y
escribe index-monolitico.html junto al paquete.
"""
import base64, hashlib, os, re, sys

aqui = os.path.dirname(os.path.abspath(__file__))
pkg = sys.argv[1] if len(sys.argv) > 1 else os.path.join(aqui, '..')
pkg = os.path.abspath(pkg)
salida = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(pkg), 'index-monolitico.html')

html = open(os.path.join(pkg, 'index.html'), encoding='utf-8').read()
css = open(os.path.join(pkg, 'css', 'estilos.css'), encoding='utf-8').read()

# ---------------------------------------------------------------- activos: ruta -> data URI
reemplazos = []
for sub, tipo in [('assets/img', 'image'), ('assets/audio', 'audio')]:
    carpeta = os.path.join(pkg, sub)
    for f in sorted(os.listdir(carpeta)):
        ruta_rel = f'{sub}/{f}'
        datos = open(os.path.join(carpeta, f), 'rb').read()
        ext = f.rsplit('.', 1)[-1].lower()
        mime = {'jpg': 'jpeg', 'png': 'png', 'webp': 'webp', 'mp3': 'mpeg'}[ext]
        datauri = f'data:{tipo}/{mime};base64,' + base64.b64encode(datos).decode('ascii')
        reemplazos.append((ruta_rel, datauri))

reemplazos.sort(key=lambda t: -len(t[0]))
def volver(texto):
    for ruta, datauri in reemplazos:
        texto = texto.replace(ruta, datauri)
    return texto

ARCH_PATRON = re.compile(r'const ARCHIVOS_PAQUETE = \[[\s\S]*?\];\n')

def volver_seguro(cuerpo):
    """volver() que NO toca la lista ARCHIVOS_PAQUETE (debe seguir con rutas)."""
    m = ARCH_PATRON.search(cuerpo)
    if not m:
        return volver(cuerpo)
    guardado = m.group(0)
    cuerpo = cuerpo[:m.start()] + '__ARCHIVOS_PAQUETE_RESERVADO__' + cuerpo[m.end():]
    cuerpo = volver(cuerpo)
    return cuerpo.replace('__ARCHIVOS_PAQUETE_RESERVADO__', guardado)

# ---------------------------------------------------------------- re-insertar CSS
link = '<link rel="stylesheet" href="css/estilos.css">'
assert link in html, 'no se halló el <link> de estilos'
html = html.replace(link, '<style>' + css + '</style>')

# ---------------------------------------------------------------- re-insertar scripts
tags = re.findall(r'<script defer src="js/([^"]+)"></script>', html)
assert len(tags) == 14, f'esperaba 14 scripts, hay {len(tags)}'
for nombre in tags:
    cuerpo = volver_seguro(open(os.path.join(pkg, 'js', nombre), encoding='utf-8').read())
    html = html.replace(f'<script defer src="js/{nombre}"></script>',
                        '<script>' + cuerpo + '</script>')

open(salida, 'w', encoding='utf-8').write(html)
md5 = hashlib.md5(open(salida, 'rb').read()).hexdigest()
print(f'monolítico regenerado: {salida}')
print(f'  bytes: {os.path.getsize(salida):,}')
print(f'  md5:   {md5}')
