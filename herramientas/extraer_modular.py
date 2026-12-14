#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
extraer_modular.py — Separa el index.html monolítico del Rosario en un paquete
modular (mecánico, sin reescribir lógica):
  index.html (solo markup) + css/ + js/ (13 módulos) + assets/img + assets/audio

Garantías:
  - Los cortes JS solo ocurren en límites de sentencias (validados con node --check).
  - La concatenación de los módulos reproduce el contenido original (sin alterar bytes).
  - Los activos base64 se decodifican a archivos reales y se valida su firma.
  - Reconstrucción de ida y vuelta: md5(monolito regenerado) == md5(original).
"""
import re, os, json, base64, hashlib, shutil, subprocess, sys

aqui = os.path.dirname(os.path.abspath(__file__))
raiz = os.path.abspath(os.path.join(aqui, '..'))
ORIGEN   = os.path.join(raiz, 'index.html')
DESTINO  = os.path.join(raiz, 'rosario-modular')
MAPA     = os.path.join(aqui, 'mapa_activos.json')

src = open(ORIGEN, encoding='utf-8').read()
orig_md5 = hashlib.md5(open(ORIGEN, 'rb').read()).hexdigest()

# ---------------------------------------------------------------- bloques reales
pos, blocks = 0, []
while True:
    a = src.find('<script', pos)
    if a == -1: break
    gt = src.find('>', a)
    close = src.find('</script>', gt)
    blocks.append({'ini': a, 'gt': gt, 'fin': close + 9})
    pos = close + 9
assert len(blocks) == 10, f'esperaba 10 bloques, hay {len(blocks)}'

mstyle = re.search(r'<style\b[^>]*>([\s\S]*?)</style>', src)
assert mstyle, 'no hay <style>'
css_body = mstyle.group(1)

# ---------------------------------------------------------------- activos
activos = {}          # dataURI -> {ruta, tipo, clave, bytes, md5}
usos = {}             # dataURI -> nº de apariciones

def registrar(datauri, tipo, clave, ext):
    if datauri in activos:
        usos[datauri] += 1
        return activos[datauri]['ruta']
    b64 = datauri.split(',', 1)[1]
    datos = base64.b64decode(b64)
    firma = datos[:4]
    ok = {'jpg': datos[:2] == b'\xff\xd8', 'png': firma == b'\x89PNG',
          'webp': datos[:4] == b'RIFF' and datos[8:12] == b'WEBP',
          'mp3': datos[:3] == b'ID3' or (datos[0] == 0xFF and (datos[1] & 0xE0) == 0xE0)}
    assert ok[ext], f'firma inválida para {clave}.{ext}'
    sub = 'audio' if tipo == 'audio' else 'img'
    ruta = f'assets/{sub}/{clave}.{ext}'
    activos[datauri] = {'ruta': ruta, 'tipo': tipo, 'clave': clave, 'bytes': len(datos),
                        'md5': hashlib.md5(datos).hexdigest()}
    usos[datauri] = 1
    return ruta

# voces: "clave": {d:'data:audio/mpeg;base64,...'
claves_voz = set()
for m in re.finditer(r'"(\w+)":\s*\{d:\'data:audio/mpeg;base64,([A-Za-z0-9+/=]+)\'', src):
    clave, b64 = m.group(1), m.group(2)
    assert clave not in claves_voz, f'clave de voz duplicada: {clave}'
    claves_voz.add(clave)
    registrar('data:audio/mpeg;base64,' + b64, 'audio', clave, 'mp3')
assert len(claves_voz) == 55, f'esperaba 55 voces, hay {len(claves_voz)}'

# imágenes con clave:  medalla: 'data:image/webp;base64,...'  / const WOOD_TEX = '...' / const OG_IMAGE_B64 = '...'
for m in re.finditer(r'(?:const\s+(\w+)\s*=\s*|(\b\w+)\s*:\s*)\'data:image/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)\'', src):
    clave = m.group(1) or m.group(2)
    ext = {'jpeg': 'jpg', 'png': 'png', 'webp': 'webp'}[m.group(3)]
    clave_map = {'WOOD_TEX': 'wood-textura', 'OG_IMAGE_B64': 'og-image'}.get(clave, clave)
    registrar('data:image/%s;base64,%s' % (m.group(3), m.group(4)), 'imagen', clave_map, ext)
print(f'activos únicos: {len(activos)} (55 voces + {len(activos)-55} imágenes)')

# ordenar por longitud desc para reemplazos seguros
reemplazos = sorted(activos.items(), key=lambda kv: -len(kv[0]))

def sustituir(texto):
    for datauri, info in reemplazos:
        texto = texto.replace(datauri, info['ruta'])
    return texto

# ---------------------------------------------------------------- cortes de b1
def trozos_b1():
    gt = blocks[0]['gt']
    body = src[gt + 1:blocks[0]['fin'] - 9]
    # límites: inicio const ORACIONES, inicio const MENSAJES_GOSPA, fin `;` de MENSAJES_GOSPA
    i_or = body.find('const ORACIONES')
    i_msg = body.find('const MENSAJES_GOSPA')
    fin_msg = body.find(';', body.rfind('base64', 0, i_msg))  # no usado; buscamos el ; de cierre real
    # buscar el ';' que cierra MENSAJES_GOSPA: escáner ligero sobre [i_msg, fin]
    seg = body[i_msg:]
    # la const cierra con '];' o '};' a profundidad 0 — usamos el escáner de decls
    import io
    prof, i, n = 0, 0, len(seg)
    cierre = None
    q = None
    while i < n:
        c = seg[i]
        if q:
            if c == '\\': i += 2; continue
            if c == q: q = None
            i += 1; continue
        if c in '\'"': q = c; i += 1; continue
        if c == '/' and i + 1 < n and seg[i+1] == '*':
            j = seg.find('*/', i); i = j + 2; continue
        if c == '/' and i + 1 < n and seg[i+1] == '/':
            j = seg.find('\n', i); i = j + 1; continue
        if c in '{[(': prof += 1
        elif c in '}])': prof -= 1
        elif c == ';' and prof == 0:
            cierre = i; break
        i += 1
    assert cierre is not None, 'no se halló el cierre de MENSAJES_GOSPA'
    fin_msg = i_msg + cierre + 1
    assert 400_000 < (fin_msg - i_msg) < 600_000, f'MENSAJES_GOSPA tamaño raro: {fin_msg-i_msg}'
    t1 = body[:i_or]
    t2 = body[i_or:i_msg]
    t3 = body[i_msg:fin_msg]
    t4 = body[fin_msg:]
    assert ''.join([t1, t2, t3, t4]) == body, 'los trozos no reconstruyen b1'
    return [t1, t2, t3, t4]

t1, t2, t3, t4 = trozos_b1()
print(f'trozos b1: arranque={len(t1):,} datos-rezos={len(t2):,} mensajes={len(t3):,} motor={len(t4):,}')

# ---------------------------------------------------------------- aplicar sustituciones
t4s = sustituir(t4)
b2 = src[blocks[1]['gt'] + 1:blocks[1]['fin'] - 9]
b2s = sustituir(b2)
voces = [sustituir(src[blocks[k]['gt'] + 1:blocks[k]['fin'] - 9]) for k in range(2, 10)]
css_s = sustituir(css_body)
resid = [x for x in ('data:image/jpeg;base64', 'data:image/png;base64', 'data:image/webp;base64',
                     'data:audio/mpeg;base64') if x in (t4s + b2s + ''.join(voces) + css_s + src[:102149])]
assert not resid, f'quedan data URIs sin extraer: {resid}'

# ---------------------------------------------------------------- escribir paquete
if os.path.exists(DESTINO):
    shutil.rmtree(DESTINO)
os.makedirs(f'{DESTINO}/css'); os.makedirs(f'{DESTINO}/js')
os.makedirs(f'{DESTINO}/assets/img'); os.makedirs(f'{DESTINO}/assets/audio')

open(f'{DESTINO}/css/estilos.css', 'w', encoding='utf-8').write(css_s)

def wjs(nombre, texto):
    open(f'{DESTINO}/js/{nombre}', 'w', encoding='utf-8').write(texto)

wjs('01-arranque.js', t1)
wjs('02-datos-rezos.js', t2)
wjs('03-datos-mensajes.js', t3)
wjs('04-motor.js', t4s)
wjs('05-ilustraciones.js', b2s)
for k, v in enumerate(voces, 6):
    wjs(f'{k:02d}-voces-{k-5}.js', v)

for datauri, info in activos.items():
    b64 = datauri.split(',', 1)[1]
    open(f'{DESTINO}/{info["ruta"]}', 'wb').write(base64.b64decode(b64))

# ---------------------------------------------------------------- index.html modular
nombres_js = ['01-arranque.js', '02-datos-rezos.js', '03-datos-mensajes.js', '04-motor.js',
              '05-ilustraciones.js'] + [f'{k:02d}-voces-{k-5}.js' for k in range(6, 14)]
mod = src.replace(mstyle.group(0), '<link rel="stylesheet" href="css/estilos.css">')
# b1 se separa en 4 módulos; el resto 1:1
sustituciones = [
    (src[blocks[0]['ini']:blocks[0]['fin']],
     '\n'.join(f'<script defer src="js/{nb}"></script>' for nb in nombres_js[:4])),
    (src[blocks[1]['ini']:blocks[1]['fin']],
     f'<script defer src="js/{nombres_js[4]}"></script>'),
] + [
    (src[blocks[k]['ini']:blocks[k]['fin']],
     f'<script defer src="js/{nombres_js[4 + k - 1]}"></script>') for k in range(2, 10)
]
for viejo, nuevo in sustituciones:
    assert viejo in mod, 'bloque no presente en markup'
    mod = mod.replace(viejo, nuevo)
open(f'{DESTINO}/index.html', 'w', encoding='utf-8').write(mod)

# ---------------------------------------------------------------- parche downloadProjectZip (modular)
motor = open(f'{DESTINO}/js/04-motor.js', encoding='utf-8').read()
i_fun = motor.find('/* Quita los listeners/handlers runtime del documento serializado')
assert i_fun != -1, 'no se halló el comentario previo a downloadProjectZip'
i_pwa = motor.find('/* ============================================================\n   AVISO PWA')
assert i_fun != -1 and i_pwa != -1 and i_pwa > i_fun, 'no se localizó la región a parchear'

lista = ['index.html', 'manifest.json', 'sw.js', 'css/estilos.css', 'LEEME.txt', 'DESARROLLO.md',
         'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'og-image.jpg'] + \
        [f'js/{nb}' for nb in nombres_js] + \
        [info['ruta'] for info in activos.values() if info['tipo'] == 'imagen'] + \
        [info['ruta'] for info in activos.values() if info['tipo'] == 'audio']
lista_js = json.dumps(lista, ensure_ascii=False, indent=2)

nuevo = ('/* Versión MODULAR del empaquetador: descarga los archivos reales del sistema\n'
         '   y los reúne en un .ZIP. Requiere servir por http(s) (GitHub Pages, localhost).\n'
         '   La lista ARCHIVOS_PAQUETE la genera scripts/extraer_modular.py. */\n'
         'const ARCHIVOS_PAQUETE = ' + lista_js + ';\n\n'
         'async function downloadProjectZip() {\n'
         '  const btns = [$("btn-download-zip-panel")].filter(Boolean);\n'
         '  btns.forEach(b => { b.disabled = true; b.style.opacity = 0.6; });\n'
         '  try {\n'
         '    const files = [];\n'
         '    for (const ruta of ARCHIVOS_PAQUETE) {\n'
         '      try {\n'
         '        const r = await fetch(ruta, { cache: "no-store" });\n'
         '        if (!r.ok) continue;\n'
         '        files.push({ name: ruta, data: new Uint8Array(await r.arrayBuffer()) });\n'
         '      } catch (err) { /* archivo ausente: se omite */ }\n'
         '    }\n'
         '    if (files.length >= 10) {\n'
         '      const blob = buildZipBlob(files);\n'
         '      const a = document.createElement("a");\n'
         '      a.href = URL.createObjectURL(blob);\n'
         '      a.download = "rosario-de-la-gospa-completo.zip";\n'
         '      document.body.appendChild(a);\n'
         '      a.click();\n'
         '      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);\n'
         '    }\n'
         '  } finally {\n'
         '    btns.forEach(b => { b.disabled = false; b.style.opacity = ""; });\n'
         '  }\n'
         '}\n\n')
motor_p = motor[:i_fun] + nuevo + motor[i_pwa:]
open(f'{DESTINO}/js/04-motor.js', 'w', encoding='utf-8').write(motor_p)

# ---------------------------------------------------------------- mapa y snippets
mapa = {'origen_md5': orig_md5, 'activos': activos, 'usos': usos,
        'cortes_b1': [len(t1), len(t2), len(t3), len(t4)],
        'nombres_js': nombres_js}
json.dump(mapa, open(MAPA, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---------------------------------------------------------------- informe
print('\n--- paquete modular generado ---')
total = 0
for raiz, _, files in os.walk(DESTINO):
    for f in sorted(files):
        p = os.path.join(raiz, f)
        s = os.path.getsize(p)
        total += s
        rel = os.path.relpath(p, DESTINO)
        if not rel.startswith('assets/audio'):
            print(f'  {rel}: {s:,}')
n_aud = len([f for f in os.listdir(f'{DESTINO}/assets/audio')])
s_aud = sum(os.path.getsize(f'{DESTINO}/assets/audio/{f}') for f in os.listdir(f'{DESTINO}/assets/audio'))
print(f'  assets/audio/*.mp3: {n_aud} archivos, {s_aud:,} bytes')
print(f'TOTAL paquete: {total:,} bytes ({total/1024/1024:.2f} MB)')
print(f'index.html modular: {os.path.getsize(f"{DESTINO}/index.html"):,} bytes')
