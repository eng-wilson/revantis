"""
Kit modular de tubulação de superfície: trecho de linha de coleta sobre suportes baixos (pipe rack
em H sobre sapata corrida de concreto), com tê (entrada de outro poço, tamponada com flange cego),
curva de 90°, válvula de retenção, válvula de gaveta e flanges. As pontas ficam abertas no limite
da maquete para ligar a cabeça de poço (entrada, ao fundo) ao separador/tanque (saída, à frente).

Variantes: externo, valvula (válvula de gaveta em destaque).
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from revantis3d import *  # noqa: E402,F403
import bpy  # noqa: E402
import bmesh  # noqa: E402
from mathutils import Vector  # noqa: E402

EIXO_X = (0, math.pi / 2, 0)
EIXO_Y = (math.pi / 2, 0, 0)


# ---------------------------------------------------------------- helpers deste kit

def _objeto(me, nome, mat, grp):
    o = bpy.data.objects.new(nome or 'peca', me)
    bpy.context.collection.objects.link(o)
    if mat:
        o.data.materials.append(material(mat))
    if grp:
        o['grupo'] = grp
    for p in o.data.polygons:
        p.use_smooth = True
    return o


def curva(p, d1, d2, R, r, mat='aco', nome=None, grp=None, seg=16, lados=32):
    """Curva de 90° de tubulação: começa em p andando em d1 e sai andando em d2 (raio de curvatura R).
    Devolve (objeto, ponto final)."""
    p, d1, d2 = Vector(p), Vector(d1).normalized(), Vector(d2).normalized()
    c = p + d2 * R
    u, v = -d2, d1
    b = u.cross(v)
    me = bpy.data.meshes.new(nome or 'curva')
    bm = bmesh.new()
    aneis = []
    for i in range(seg + 1):
        t = math.pi / 2 * i / seg
        n1 = u * math.cos(t) + v * math.sin(t)
        q = c + n1 * R
        aneis.append([bm.verts.new(q + (n1 * math.cos(f) + b * math.sin(f)) * r)
                      for f in (2 * math.pi * k / lados for k in range(lados))])
    for i in range(seg):
        for k in range(lados):
            k2 = (k + 1) % lados
            bm.faces.new((aneis[i][k], aneis[i][k2], aneis[i + 1][k2], aneis[i + 1][k]))
    bm.faces.new(aneis[0])
    bm.faces.new(list(reversed(aneis[-1])))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    return _objeto(me, nome, mat, grp), p + (d1 + d2) * R


def par_flanges(pos, eixo, r_tubo, cego=False):
    """Junta flangeada (dois flanges com estojos). cego=True: o segundo é um flange cego."""
    pos = Vector(pos)
    rot = EIXO_X if eixo == 'x' else EIXO_Y
    d = Vector((1, 0, 0)) if eixo == 'x' else Vector((0, 1, 0))
    rf, e = r_tubo * 2.1, r_tubo * 0.45
    pecas = [
        cano(pos - d * e * 2.6, pos - d * e, r_tubo * 1.25),                  # pescoço do flange
        flange(rf, e, pos - d * e / 2, 'aco', rot=rot),
        cilindro(rf, e, pos + d * e / 2, 'aco', rot=rot),
    ]
    if not cego:
        pecas.append(cano(pos + d * e, pos + d * e * 2.6, r_tubo * 1.25))
    return juntar(pecas)


def valvula_retencao(pos, r=0.05, eixo='x', nome=None, grp=None):
    """Válvula de retenção tipo portinhola (swing check): corpo horizontal abaulado, tampa aparafusada
    em cima (sem volante) e tampão do pino da portinhola na lateral."""
    pos = Vector(pos)
    rot = EIXO_X if eixo == 'x' else EIXO_Y
    ao_longo = Vector((1, 0, 0)) if eixo == 'x' else Vector((0, 1, 0))
    lateral = Vector((0, -1, 0)) if eixo == 'x' else Vector((1, 0, 0))
    pecas = [
        cilindro(r * 1.45, r * 4.0, pos, 'aco', rot=rot),
        esfera(r * 1.75, pos + Vector((0, 0, r * 0.25)), 'aco', escala=(1.25, 1.0, 1.0) if eixo == 'x' else (1.0, 1.25, 1.0)),
        cilindro(r * 1.25, r * 0.9, pos + Vector((0, 0, r * 1.75)), 'aco'),
        flange(r * 1.45, r * 0.32, pos + Vector((0, 0, r * 2.3)), 'aco', parafusos=6),
        cilindro(r * 0.5, r * 0.25, pos + Vector((0, 0, r * 2.55)), 'aco', lados=6),
        cano(pos + lateral * r * 1.3, pos + lateral * r * 2.0, r * 0.45, 'aco', lados=6),
        flange(r * 2.0, r * 0.5, pos + ao_longo * r * 2.0, 'aco', rot=rot),
        flange(r * 2.0, r * 0.5, pos - ao_longo * r * 2.0, 'aco', rot=rot),
    ]
    return juntar(pecas, nome, grp)


def suporte(pos, eixo, z_tubo, r_tubo, largura=0.62):
    """Pipe rack baixo em H: sapata corrida de concreto, duas colunas e travessa de aço, sela e abraçadeira."""
    x, y = pos
    trav = Vector((0, 1, 0)) if eixo == 'x' else Vector((1, 0, 0))   # travessa cruza a linha
    c = Vector((x, y, 0))
    w = largura / 2
    topo = z_tubo - r_tubo
    h_trav = 0.07
    tam_sapata = (0.26, largura + 0.22, 0.12) if eixo == 'x' else (largura + 0.22, 0.26, 0.12)
    caixa(tam_sapata, (x, y, 0.06), 'concreto', 'sapata', chanfro=0.012)
    pecas = []
    for s in (-1, 1):
        p = c + trav * s * (w - 0.04)
        pecas.append(caixa((0.14, 0.14, 0.012), p + Vector((0, 0, 0.126)), 'carbono'))      # placa de base
        alt = topo - h_trav - 0.132
        pecas.append(caixa((0.07, 0.07, alt), p + Vector((0, 0, 0.132 + alt / 2)), 'carbono'))
    tam_trav = (0.08, largura, h_trav) if eixo == 'x' else (largura, 0.08, h_trav)
    pecas.append(caixa(tam_trav, c + Vector((0, 0, topo - h_trav / 2)), 'carbono'))
    rot = EIXO_X if eixo == 'x' else EIXO_Y
    pecas.append(toro(r_tubo + 0.007, 0.008, (x, y, z_tubo), 'carbono', rot=rot))       # abraçadeira (U-bolt)
    return juntar(pecas, 'suporte')


def suavizar(angulo=35):
    """Sombreamento suave só nas faces curvas: arestas vivas (tampas, sextavados, caixas) ficam nítidas."""
    ms = [o for o in bpy.data.objects if o.type == 'MESH']
    bpy.ops.object.select_all(action='DESELECT')
    for o in ms:
        o.select_set(True)
    bpy.context.view_layer.objects.active = ms[0]
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(angulo))
    bpy.ops.object.select_all(action='DESELECT')


# ---------------------------------------------------------------- montagem

limpar()

R = 0.055      # linha de 4" (raio externo)
Z = 0.52       # altura do eixo da linha
RC = 0.24      # raio da curva de 90° (~2D)
Y0, Y1 = 2.75, 0.0    # perna 1 (ao longo de Y): vem da cabeça de poço, ao fundo
X1 = 3.35             # perna 2 (ao longo de X): segue para o separador/tanque

# base em L, acompanhando as duas pernas da linha (sem laje vazia no meio)
base_solo((3.95, 1.1, 0.2), (1.475, 0.0, -0.1))
caixa((1.1, 2.4, 0.2), (0.0, 1.75, -0.1), "concreto", "solo-2", chanfro=0.04)

linha = []
# perna 1: entrada (da cabeça de poço) -> junta flangeada -> tê -> curva
linha.append(cano((0, Y0, Z), (0, 2.42, Z), R))
linha.append(par_flanges((0, 2.37, Z), 'y', R))
linha.append(cano((0, 2.32, Z), (0, 1.52, Z), R))
# tê: corpo reforçado + ramal para +X (entrada de outro poço) com flange cego
YT = 1.42
te = juntar([
    cano((0, YT + 0.11, Z), (0, YT - 0.11, Z), R * 1.22),
    esfera(R * 1.32, (0, YT, Z), 'aco'),
    cano((0, YT, Z), (0.15, YT, Z), R * 1.22),
], 'te', 'te')
linha.append(cano((0.15, YT, Z), (0.28, YT, Z), R))
par_flanges((0.33, YT, Z), 'x', R, cego=True).name = 'flange-cego'
linha.append(cano((0, YT - 0.11, Z), (0, Y1 + RC, Z), R))
o, p = curva((0, Y1 + RC, Z), (0, -1, 0), (1, 0, 0), RC, R)
linha.append(o)

# perna 2: curva -> válvula de retenção -> válvula de gaveta -> junta flangeada -> saída (separador/tanque)
XR, XG = 0.95, 2.05
r_v = 0.058
linha.append(cano(p, (XR - r_v * 2.25, 0, Z), R))
valvula_retencao((XR, 0, Z), r=r_v, eixo='x', nome='valvula-retencao', grp='retencao')
linha.append(cano((XR + r_v * 2.25, 0, Z), (XG - r_v * 1.95, 0, Z), R))
valvula_gaveta((XG, 0, Z), r=r_v, eixo='x', nome='valvula-gaveta', grupo='gaveta')
linha.append(cano((XG + r_v * 1.95, 0, Z), (2.85, 0, Z), R))
linha.append(par_flanges((2.9, 0, Z), 'x', R))
linha.append(cano((2.95, 0, Z), (X1, 0, Z), R))
juntar(linha, 'linha-coleta', 'linha')

# suportes (fora das válvulas e do tê)
suporte((0, 1.95), 'y', Z, R)
suporte((0, 0.75), 'y', Z, R)
suporte((1.5, 0), 'x', Z, R)
suporte((2.6, 0), 'x', Z, R)

suavizar()

# ---------------------------------------------------------------- variantes

ORIGINAIS = {o.name: list(o.data.materials) for o in bpy.data.objects if o.type == 'MESH'}


def restaurar():
    for o in bpy.data.objects:
        if o.name in ORIGINAIS:
            o.data.materials.clear()
            for m in ORIGINAIS[o.name]:
                o.data.materials.append(m)


def externo():
    restaurar()


def valvula():
    restaurar()
    destacar(grupo('gaveta'))


RAPIDO = os.environ.get('RAPIDO')  # RAPIDO=1: só 512 px e menos amostras, para iterar
renderizar('tubulacoes-valvulas', variantes={
    'externo': externo,
    'valvula': valvula,
}, tamanhos=(512,) if RAPIDO else (512, 1024), amostras=32 if RAPIDO else 48)
