"""
Renders de superfície para a cena do simulador da ficha do poço (src/features/well/CenaMetodo.tsx).
A cena mantém o terreno da renderização base (bloco de solo, poço e reservatório) e troca todo o
maquinário por estes renders: só o que fica acima do chão, sem a placa do diorama nem a sombra,
fundo transparente e câmera na elevação da renderização base (~31°, azimute 45°).

Lê o .blend salvo por cada script da biblioteca (modelagem/blend/<nome>.blend, estilo clay), gira o
equipamento em torno da boca do poço para casar com o layout da cena e imprime o ponto de apoio
(boca do poço, em px do render) e a escala (m por px).

  blender -b modelagem/blend/<blend>.blend --factory-startup -P modelagem/cena.py -- <peca>
"""
import math
import os
import sys

import bpy
from mathutils import Matrix, Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import revantis3d as R  # noqa: E402

# peça: (render de saída, boca do poço no modelo (x, y), giro em graus, objetos a esconder)
PECAS = {
    'ub': ('unidade-bombeio-cena', (-3.75, 0.0), 90, []),
    'sonda': ('sonda-cena', (0.0, 0.0), 180, ['estais', 'cabeca de poco']),
    'tanques': ('tanques-cena', (0.0, 0.0), -90, []),
    'bcs': ('bcs-cena', (0.0, 0.0), 0, []),
    'arvore': ('arvore-natal-cena', (0.0, 0.0), 0, []),
}
ELEVACAO, AZIMUTE, PX = 31.0, 45.0, 1024

peca = sys.argv[sys.argv.index('--') + 1]
saida, boca, giro, esconder = PECAS[peca]
cena = bpy.context.scene

for o in list(bpy.data.objects):
    if o.type == 'MESH' and (o.is_shadow_catcher or o.name.split('.')[0] in ('solo', 'sombra')):
        bpy.data.objects.remove(o, do_unlink=True)
for o in bpy.data.objects:
    if o.type == 'MESH' and o.name in esconder:
        o.hide_render = o.hide_viewport = True

# gira tudo em torno da boca do poço e leva a boca para a origem
M = Matrix.Rotation(math.radians(giro), 4, 'Z') @ Matrix.Translation((-boca[0], -boca[1], 0))
for o in bpy.data.objects:
    if o.type == 'MESH' and o.parent is None:
        o.matrix_world = M @ o.matrix_world
bpy.context.view_layer.update()

# só o que fica acima do chão
for o in list(bpy.data.objects):
    if o.type == 'MESH' and not o.hide_render and min((o.matrix_world @ Vector(c)).z for c in o.bound_box) < -0.05:
        R.corte([o], normal=(0, 0, -1), ponto=(0, 0, 0))

cam = cena.camera or R._camera_iso(Vector((0, 0, 0)), 20, AZIMUTE)
el, az = math.radians(ELEVACAO), math.radians(AZIMUTE)
d = 200.0
cam.location = Vector((math.cos(el) * math.sin(az) * d, -math.cos(el) * math.cos(az) * d, math.sin(el) * d))
cam.rotation_euler = (math.radians(90) - el, 0, az)
cam.data.clip_end = d * 4
cena.camera = cam
bpy.context.view_layer.update()

R._render_cfg(PX, 48)
R._enquadrar(cam)
arq = os.path.join(R.SAIDA, saida + '-' + str(PX) + '.webp')
cena.render.filepath = arq
bpy.ops.render.render(write_still=True)

from bpy_extras.object_utils import world_to_camera_view  # noqa: E402
co = world_to_camera_view(cena, cam, Vector((0, 0, 0)))
print('CENA', saida, os.path.getsize(arq) // 1024, 'kB', 'APOIO', round(co.x * PX, 1), round((1 - co.y) * PX, 1), 'M_POR_PX', round(cam.data.ortho_scale / PX, 5))
