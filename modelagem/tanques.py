"""
Tanques verticais de armazenamento: um de óleo e um de água produzida, independentes.

Representação conceitual: costado cilíndrico, teto cônico baixo, escada helicoidal com
guarda-corpo, bocais com válvulas, sobre bacia de contenção (dique) de concreto. Os tanques
são ligados por tubulação (dreno de água do fundo do tanque de óleo para o tanque de água) e
cada um tem a sua linha de saída com válvula atravessando o dique.

Variantes: externo, oleo (destaque no tanque de óleo), agua (destaque no tanque de água),
nivel (corte mostrando o nível interno de forma esquemática; não representa volume real).

Rodar (da raiz do repositório):
  "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup -P modelagem/tanques.py
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from revantis3d import *  # noqa: E402,F403
from revantis3d import _por, _ativo  # noqa: E402

import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402

PI = math.pi
ROT = {'x': (0, PI / 2, 0), 'y': (PI / 2, 0, 0), 'z': (0, 0, 0)}

R = 1.5        # raio do costado
H = 4.0        # altura do costado
Z0 = 0.35      # topo da base anelar
TANQUES = {'oleo': -2.4, 'agua': 2.4}
NIVEL = {'oleo': 0.62, 'agua': 0.45}  # fração esquemática da altura


def linha(pontos, r, mat='aco', nome=None, grupo=None, rc=None):
    """Tubulação por uma polilinha, com curvas nos cantos (curva com bevel convertida em malha)."""
    rc = rc or r * 2.2
    p = [Vector(q) for q in pontos]
    cam = [p[0]]
    for i in range(1, len(p) - 1):
        a, v, b = p[i - 1], p[i], p[i + 1]
        d1, d2 = (a - v).normalized(), (b - v).normalized()
        t = min(rc / math.tan(d1.angle(d2) / 2), (a - v).length * 0.45, (b - v).length * 0.45)
        t1, t2 = v + d1 * t, v + d2 * t
        for k in range(9):
            s = k / 8
            cam.append((1 - s) ** 2 * t1 + 2 * (1 - s) * s * v + s ** 2 * t2)
    cam.append(p[-1])
    cu = bpy.data.curves.new(nome or 'linha', 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = r
    cu.bevel_resolution = 5
    cu.use_fill_caps = True
    sp = cu.splines.new('POLY')
    sp.points.add(len(cam) - 1)
    for i, q in enumerate(cam):
        sp.points[i].co = (q.x, q.y, q.z, 1)
    o = bpy.data.objects.new(nome or 'linha', cu)
    bpy.context.collection.objects.link(o)
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.convert(target='MESH')
    return _por(_ativo(), mat, nome, grupo)


def cone(r1, r2, h, pos, mat='clay', nome=None, grupo=None):
    bpy.ops.mesh.primitive_cone_add(vertices=72, radius1=r1, radius2=r2, depth=h, location=pos)
    return _por(_ativo(), mat, nome, grupo)


def polar(cx, a, r, z):
    return Vector((cx + r * math.cos(a), r * math.sin(a), z))


ORIGINAL = {}


def pintar(objs, mat):
    for o in objs:
        ORIGINAL.setdefault(o.name, o.data.materials[0] if o.data.materials else None)
        o.data.materials.clear()
        o.data.materials.append(material(mat))


def restaurar():
    for nome, m in ORIGINAL.items():
        o = bpy.data.objects.get(nome)
        if o and m:
            o.data.materials.clear()
            o.data.materials.append(m)
    ORIGINAL.clear()


limpar()

# Bacia de contenção (dique): piso e mureta de concreto
LX, LY, HM = 10.6, 5.6, 0.6
base_solo((LX + 0.6, LY + 0.6, 0.25), (0, 0, -0.125))
for (sx, sy, px, py) in ((LX, 0.18, 0, -LY / 2), (LX, 0.18, 0, LY / 2), (0.18, LY, -LX / 2, 0), (0.18, LY, LX / 2, 0)):
    caixa((sx, sy, HM), (px, py, HM / 2), 'concreto', 'dique', chanfro=0.02)

costados, liquidos = {}, {}
for nome, cx in TANQUES.items():
    g = 'tanque-' + nome
    cilindro(R + 0.15, Z0, (cx, 0, Z0 / 2), 'concreto', 'base-' + nome, chanfro=0.02)
    cost = tubo(R, R - 0.04, H, (cx, 0, Z0 + H / 2), 'clay', 'costado-' + nome, lados=72, grupo=g)
    fundo = cilindro(R, 0.03, (cx, 0, Z0 + 0.015), 'clay', lados=72)
    teto = cone(R + 0.06, 0.12, 0.32, (cx, 0, Z0 + H + 0.16), 'clay')
    sob = cone(R - 0.04, 0.10, 0.30, (cx, 0, Z0 + H + 0.12), None)
    subtrair(teto, sob)
    anel = toro(R + 0.01, 0.035, (cx, 0, Z0 + H), 'clay')
    costados[nome] = juntar([cost, fundo, teto, anel], 'tanque-' + nome, g)
    # Respiro no teto e boca de visita no costado
    cano((cx + 0.5, 0.3, Z0 + H + 0.05), (cx + 0.5, 0.3, Z0 + H + 0.45), 0.06, 'aco')
    cano((cx + 0.5, 0.3, Z0 + H + 0.45), (cx + 0.75, 0.3, Z0 + H + 0.45), 0.06, 'aco')
    flange(0.32, 0.06, polar(cx, -PI / 4, R + 0.05, Z0 + 0.75), 'clay', rot=(PI / 2, 0, -PI / 4))
    # Líquido esquemático (só na variante nível)
    hl = H * NIVEL[nome]
    mat = material('#252525') if nome == 'oleo' else material(ESTRATOS[4], 0.88)
    liq = cilindro(R - 0.045, hl, (cx, 0, Z0 + 0.03 + hl / 2), mat, 'liquido-' + nome, lados=72, grupo='liquido-' + nome)
    liq.hide_render = True
    liquidos[nome] = liq

    # Escada helicoidal com guarda-corpo, subindo pelo lado direito/fundo
    a0, a1, n = math.radians(-35), math.radians(80), 22
    pecas = []
    for i in range(n + 1):
        t = i / n
        a = a0 + (a1 - a0) * t
        z = Z0 + 0.25 + (H - 0.25) * t
        mid = polar(cx, a, R + 0.38, z)
        degrau = caixa((0.62, 0.22, 0.03), mid, 'carbono', rot=(0, 0, a))
        pecas.append(degrau)
        if i % 3 == 0:
            pecas.append(cano(polar(cx, a, R + 0.70, z), polar(cx, a, R + 0.70, z + 0.95), 0.018, 'carbono'))
        if i < n:
            a2 = a0 + (a1 - a0) * (i + 1) / n
            z2 = Z0 + 0.25 + (H - 0.25) * (i + 1) / n
            pecas.append(cano(polar(cx, a, R + 0.70, z - 0.05), polar(cx, a2, R + 0.70, z2 - 0.05), 0.03, 'carbono'))
            pecas.append(cano(polar(cx, a, R + 0.70, z + 0.95), polar(cx, a2, R + 0.70, z2 + 0.95), 0.02, 'carbono'))
    # Guarda-corpo do teto junto à chegada da escada
    zt = Z0 + H + 0.05
    for k in range(7):
        a = a1 + math.radians(12 * k)
        pecas.append(cano(polar(cx, a, R - 0.05, zt), polar(cx, a, R - 0.05, zt + 0.95), 0.018, 'carbono'))
        if k < 6:
            b = a1 + math.radians(12 * (k + 1))
            pecas.append(cano(polar(cx, a, R - 0.05, zt + 0.95), polar(cx, b, R - 0.05, zt + 0.95), 0.02, 'carbono'))
            pecas.append(cano(polar(cx, a, R - 0.05, zt + 0.5), polar(cx, b, R - 0.05, zt + 0.5), 0.015, 'carbono'))
    juntar(pecas, 'escada-' + nome)

# Saídas de fundo (frente), cada uma com válvula, atravessando o dique
for nome, cx in TANQUES.items():
    g = 'saida-' + nome
    z = Z0 + 0.35
    sx = 1 if nome == 'agua' else -1
    flange(0.13, 0.04, (cx, -R - 0.12, z), rot=ROT['y'], grupo=g)
    linha([(cx, -R + 0.02, z), (cx, -2.2, z), (cx + sx * 0.6, -2.2, z), (cx + sx * 0.6, -2.2, 0.35),
           (cx + sx * 0.6, -LY / 2 - 0.5, 0.35)], 0.07, nome='linha-' + nome, grupo=g)
    valvula_gaveta((cx, -1.85, z), r=0.07, eixo='y', nome='valvula-' + nome, grupo=g)
    flange(0.13, 0.04, (cx + sx * 0.6, -LY / 2 - 0.5, 0.35), rot=ROT['y'], grupo=g)

# Ligação entre os tanques: dreno de água do fundo do tanque de óleo para o tanque de água
yl = -0.75
xo = TANQUES['oleo'] + math.sqrt(R ** 2 - yl ** 2)
xa = TANQUES['agua'] - math.sqrt(R ** 2 - yl ** 2)
linha([(xo - 0.05, yl, Z0 + 0.3), (xa + 0.05, yl, Z0 + 0.3)], 0.06, nome='linha-dreno')
for x in (xo + 0.1, xa - 0.1):
    flange(0.11, 0.04, (x, yl, Z0 + 0.3), rot=ROT['x'])
valvula_gaveta((0, yl, Z0 + 0.3), r=0.06, eixo='x', nome='valvula-dreno')

# Entradas (vindas do separador): sobem pelo costado e entram no topo
for nome, cx in TANQUES.items():
    a = math.radians(-120)
    p0 = polar(cx, a, R + 0.25, 0.4)
    p1 = polar(cx, a, R + 0.25, Z0 + H - 0.35)
    p2 = polar(cx, a, R - 0.05, Z0 + H - 0.35)
    linha([polar(cx, a, R + 0.25, 0.4) + Vector((0, -1.0, 0)), p0, p1, p2], 0.06, nome='entrada-' + nome, grupo='saida-' + nome)
    flange(0.11, 0.04, polar(cx, a, R + 0.04, Z0 + H - 0.35), rot=(PI / 2, 0, a + PI / 2))


def v_oleo():
    restaurar()
    pintar(grupo('tanque-oleo'), 'vermelho')


def v_agua():
    restaurar()
    pintar(grupo('tanque-agua'), 'vermelho')


def v_nivel():
    restaurar()
    for o in liquidos.values():
        o.hide_render = False
    corte(list(costados.values()) + list(liquidos.values()), normal=(0, -1, 0), ponto=(0, 0, 0))


renderizar('tanques', variantes={'externo': None, 'oleo': v_oleo, 'agua': v_agua, 'nivel': v_nivel}, amostras=48)
