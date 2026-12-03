"""
Cabeça de poço de bombeio mecânico por hastes (rod pumping wellhead), de baixo para cima:
revestimento de superfície, cabeça do revestimento (casing head) com saída lateral e válvula,
cabeça da coluna de produção (tubing head) com parafusos de trava, adaptador, tê de bombeio
(pumping tee) com saída lateral da produção (válvula de gaveta + válvula de retenção) seguindo
para a linha de coleta, manômetro no tê, caixa de vedação (stuffing box), haste polida e grampo
da haste polida. Sem rod BOP (fora da configuração de referência) e sem árvore de natal.

Variantes: externo, stuffing-box (caixa de vedação + haste polida), linha-producao (tê + saída).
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


# ---------------------------------------------------------------- helpers deste equipamento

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


def curva(p, d1, d2, R, r, mat='aco', nome=None, grp=None, seg=14, lados=32):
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


def cone(r1, r2, h, pos, mat='aco', nome=None, grp=None):
    bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=r1, radius2=r2, depth=h, location=pos)
    o = bpy.context.view_layer.objects.active
    o.data.materials.append(material(mat))
    if nome:
        o.name = nome
    if grp:
        o['grupo'] = grp
    return o


def sextavado(a, b, r, mat='aco'):
    """Porca/sextavado entre os pontos a e b."""
    return cano(a, b, r, mat, lados=6)


def bujao(base, direcao, r, mat='aco'):
    """Bujão (bull plug) roscado numa saída: sextavado curto + corpo + ponta arredondada."""
    base, d = Vector(base), Vector(direcao).normalized()
    pecas = [sextavado(base, base + d * r * 0.9, r * 1.25, mat),
             cano(base + d * r * 0.9, base + d * r * 2.2, r, mat),
             esfera(r, base + d * r * 2.2, mat, escala=(1, 1, 1))]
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


def manometro(conexao, n, r=0.06, nome=None, grp=None):
    """Manômetro de mostrador com conexão inferior: caixa, visor claro e ponteiro. n: para onde olha o visor."""
    n = Vector(n).normalized()
    c = Vector(conexao) + Vector((0, 0, r))
    t = Vector((0, 0, 1)).cross(n).normalized()
    ponteiro = (t * 0.55 + Vector((0, 0, 0.83))).normalized()
    pecas = [
        cano(c - n * r * 0.35, c + n * r * 0.35, r, 'aco', lados=40),
        toro(r * 0.97, r * 0.08, c + n * r * 0.35, 'aco'),
        cano(c + n * r * 0.30, c + n * r * 0.40, r * 0.88, 'clay', lados=40),
        cano(c + n * r * 0.42, c + n * r * 0.42 + ponteiro * r * 0.7, r * 0.06, 'carbono', lados=8),
        cano(c + n * r * 0.41, c + n * r * 0.45, r * 0.12, 'carbono', lados=12),
    ]
    # o toro nasce no plano XY: alinhar com o visor
    anel = pecas[1]
    anel.rotation_mode = 'QUATERNION'
    anel.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(n)
    bpy.context.view_layer.objects.active = anel
    anel.select_set(True)
    bpy.ops.object.transform_apply(rotation=True)
    return juntar(pecas, nome, grp)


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

# Laje de concreto da base do poço, com colar de concreto em volta do revestimento.
base_solo((1.45, 2.65, 0.22), (0.05, 0.5, -0.11))
cilindro(0.27, 0.04, (0, 0, 0.02), 'concreto', 'colar', lados=64)

# --- cabeça do revestimento (casing head)
G = 'cabeca-revestimento'
pecas = [
    cilindro(0.125, 0.16, (0, 0, 0.08), 'aco'),                    # revestimento de superfície
    cilindro(0.165, 0.09, (0, 0, 0.125), 'aco'),                   # luva de base (slip-on soldada)
    cilindro(0.15, 0.30, (0, 0, 0.32), 'aco'),                     # corpo
    cone(0.15, 0.19, 0.04, (0, 0, 0.44), 'aco'),                   # pescoço do flange
    flange(0.24, 0.07, (0, 0, 0.495), parafusos=12),               # flange superior
]
for s in (-1, 1):
    pecas.append(cano((0, s * 0.12, 0.30), (0, s * 0.21, 0.30), 0.05))   # bocais das saídas laterais
pecas.append(bujao((0, 0.21, 0.30), (0, 1, 0), 0.032))                  # saída oposta tamponada
juntar(pecas, 'cabeca-revestimento', G)

# saída lateral do anular com válvula de gaveta
G = 'valvula-revestimento'
juntar([
    cano((0, -0.21, 0.30), (0, -0.325, 0.30), 0.032),
    valvula_gaveta((0, -0.40, 0.30), r=0.04, eixo='y'),
    cano((0, -0.475, 0.30), (0, -0.52, 0.30), 0.032),
    bujao((0, -0.52, 0.30), (0, -1, 0), 0.03),
], 'valvula-revestimento', G)

# --- cabeça da coluna de produção (tubing head)
G = 'cabeca-producao'
pecas = [
    flange(0.24, 0.07, (0, 0, 0.565), parafusos=12),
    cone(0.19, 0.14, 0.04, (0, 0, 0.62), 'aco'),
    cilindro(0.14, 0.16, (0, 0, 0.72), 'aco'),
    cone(0.14, 0.17, 0.03, (0, 0, 0.815), 'aco'),
    flange(0.19, 0.06, (0, 0, 0.86), parafusos=8),
]
for s in (-1, 1):
    pecas.append(cano((s * 0.11, 0, 0.71), (s * 0.20, 0, 0.71), 0.042))
    pecas.append(bujao((s * 0.20, 0, 0.71), (s, 0, 0), 0.028))
# parafusos de trava do suspensor (lockdown screws) com porcas de gaxeta
for k in range(4):
    t = math.radians(22.5 + 90 * k)
    d = Vector((math.cos(t), math.sin(t), 0))
    c = Vector((0, 0, 0.86))
    pecas.append(sextavado(c + d * 0.185, c + d * 0.225, 0.024))
    pecas.append(cano(c + d * 0.225, c + d * 0.265, 0.012))
juntar(pecas, 'cabeca-producao', G)

# --- adaptador da cabeça de produção (flange inferior, pescoço e rosca para o tê)
G = 'adaptador'
juntar([
    flange(0.19, 0.06, (0, 0, 0.92), parafusos=8),
    cone(0.12, 0.065, 0.08, (0, 0, 0.99), 'aco'),
    cilindro(0.058, 0.04, (0, 0, 1.05), 'aco'),
], 'adaptador', G)

# --- tê de bombeio (pumping tee): passagem vertical da haste, saída lateral da produção (+Y)
# e tomada de instrumento (+X)
ZT = 1.175
G = 'te-bombeio'
juntar([
    sextavado((0, 0, 1.07), (0, 0, 1.11), 0.085),
    cilindro(0.072, 0.15, (0, 0, ZT), 'aco'),
    sextavado((0, 0, 1.24), (0, 0, 1.28), 0.085),
    esfera(0.08, (0, 0, ZT), 'aco'),
    cano((0, 0, ZT), (0, 0.17, ZT), 0.066),                        # saída lateral da produção
    flange(0.115, 0.035, (0, 0.1875, ZT), rot=EIXO_Y, parafusos=8),
    cano((0, 0, ZT), (0.13, 0, ZT), 0.04),                         # tomada de instrumento
], 'te-bombeio', G)

# manômetro no tê: niple, válvula de bloqueio (agulha) e manômetro com visor virado para a frente
G = 'manometro'
juntar([
    cano((0.13, 0, ZT), (0.25, 0, ZT), 0.014),
    sextavado((0.19, 0, ZT), (0.23, 0, ZT), 0.024),
    cano((0.21, 0, ZT), (0.21, 0, ZT + 0.06), 0.006),
    cano((0.21, 0, ZT + 0.06), (0.21, -0.03, ZT + 0.06), 0.006),   # manopla da válvula de agulha
    cano((0.25, 0, ZT - 0.014), (0.25, 0, ZT + 0.07), 0.014),
    manometro((0.25, 0, ZT + 0.07), (0.707, -0.707, 0), r=0.062),
], 'manometro', G)

# --- saída lateral da produção até a linha de coleta (segue para o fundo, +Y)
G = 'linha-producao'
GV = 'valvulas-producao'
r_l = 0.042
pecas = [cano((0, 0.205, ZT), (0, 0.2825, ZT), r_l)]
valvula_gaveta((0, 0.38, ZT), r=0.05, eixo='y', nome='valvula-gaveta-producao', grupo=GV)
pecas.append(cano((0, 0.4775, ZT), (0, 0.5875, ZT), r_l))
valvula_retencao((0, 0.70, ZT), r=0.05, eixo='y', nome='valvula-retencao', grp=GV)
pecas.append(cano((0, 0.8125, ZT), (0, 1.0, ZT), r_l))
o, p = curva((0, 1.0, ZT), (0, 1, 0), (0, 0, -1), 0.13, r_l)
pecas.append(o)
ZL = 0.34
pecas.append(cano(p, (0, p.y, ZL + 0.13), r_l))
o, p = curva((0, p.y, ZL + 0.13), (0, 0, -1), (0, 1, 0), 0.13, r_l)
pecas.append(o)
YF = 1.70
pecas.append(cano(p, (0, YF, ZL), r_l))
pecas.append(flange(0.095, 0.035, (0, YF + 0.0175, ZL), rot=EIXO_Y, parafusos=8))
pecas.append(cano((0, YF + 0.035, ZL), (0, 1.82, ZL), r_l))      # segue para a linha de coleta
juntar(pecas, 'linha-producao', G)

# suporte da linha: sapata de concreto + pedestal de aço com sela e abraçadeira
GS = 'suporte'
for ys in (1.42,):
    caixa((0.30, 0.26, 0.12), (0, ys, 0.06), 'concreto', 'sapata', chanfro=0.012)
    alt = ZL - r_l - 0.147
    juntar([
        caixa((0.20, 0.16, 0.015), (0, ys, 0.1275), 'aco'),
        caixa((0.10, 0.05, alt), (0, ys, 0.135 + alt / 2), 'aco'),
        caixa((0.14, 0.08, 0.012), (0, ys, ZL - r_l - 0.006), 'aco'),
        toro(r_l + 0.006, 0.006, (0, ys, ZL), 'aco', rot=EIXO_Y),
    ], 'suporte-linha', GS)

# --- caixa de vedação (stuffing box), roscada no topo do tê
G = 'stuffing-box'
pecas = [
    cilindro(0.05, 0.03, (0, 0, 1.295), 'aco'),
    sextavado((0, 0, 1.31), (0, 0, 1.37), 0.084),
    esfera(0.074, (0, 0, 1.40), 'aco', escala=(1, 1, 0.6)),        # base autoalinhante (rótula)
    cilindro(0.06, 0.22, (0, 0, 1.51), 'aco'),                      # corpo das gaxetas
    cilindro(0.066, 0.016, (0, 0, 1.46), 'aco'),
    cilindro(0.066, 0.016, (0, 0, 1.57), 'aco'),
    cilindro(0.078, 0.07, (0, 0, 1.655), 'aco'),                    # sobreposta (gland cap)
    cilindro(0.046, 0.04, (0, 0, 1.71), 'aco'),                     # copo do lubrificador/raspador
]
d = Vector((1, 1, 0)).normalized()
c = Vector((0, 0, 1.655))
pecas.append(cano(c - d * 0.14, c + d * 0.14, 0.011))             # alavanca de aperto da sobreposta
pecas.append(esfera(0.018, c - d * 0.14, 'aco'))
pecas.append(esfera(0.018, c + d * 0.14, 'aco'))
juntar(pecas, 'stuffing-box', G)

# --- haste polida (alinhada ao eixo do poço) e grampo da haste polida
G = 'haste-polida'
juntar([
    cano((0, 0, 1.60), (0, 0, 2.52), 0.02, lados=32),
    cone(0.02, 0.014, 0.02, (0, 0, 2.53), 'aco'),
], 'haste-polida', G)

G = 'grampo'
ZG = 2.08
pecas = [caixa((0.17, 0.10, 0.13), (0.035, 0, ZG), 'aco', chanfro=0.012)]
for z in (ZG - 0.04, ZG, ZG + 0.04):
    pecas.append(cano((0.075, -0.068, z), (0.075, 0.068, z), 0.009))
    pecas.append(sextavado((0.075, -0.05, z), (0.075, -0.068, z), 0.02, 'carbono'))
    pecas.append(sextavado((0.075, 0.05, z), (0.075, 0.068, z), 0.02, 'carbono'))
juntar(pecas, 'grampo', G)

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


def stuffing_box():
    restaurar()
    destacar(grupo('stuffing-box') + grupo('haste-polida'))


def linha_producao():
    restaurar()
    destacar(grupo('te-bombeio') + grupo('linha-producao'))


RAPIDO = os.environ.get('RAPIDO')  # RAPIDO=1: só 512 px e menos amostras, para iterar
renderizar('cabeca-poco', variantes={
    'externo': externo,
    'stuffing-box': stuffing_box,
    'linha-producao': linha_producao,
}, tamanhos=(512,) if RAPIDO else (512, 1024), amostras=32 if RAPIDO else 48)
