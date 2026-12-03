"""
Poço terrestre em corte, equipado com bombeio mecânico por hastes (diorama de solo com estratos).

ESQUEMÁTICO E FORA DE ESCALA. A profundidade está comprimida em três trechos separados por quebras
(bloco recortado) e os diâmetros estão exagerados para leitura. Nenhuma profundidade, nível de fluido,
espessura de camada ou dimensão corresponde a um poço real.

Arquitetura (de fora para dentro): formação | cimento | revestimento de produção | espaço anular |
coluna de produção | coluna de hastes com luvas. Bomba de fundo tubular (API TH): a camisa faz parte da
coluna de produção; o pistão desce preso às hastes, com a válvula móvel (esfera e sede) no pé; a válvula
fixa (esfera e sede) fica na base da camisa. Canhoneados atravessam revestimento e cimento só na formação
produtora (tom arenoso), com setas discretas do fluxo da formação para dentro do poço. Na superfície, só
a cabeça de poço simplificada (cabeça de revestimento, cabeça de produção, tê de bombeio, caixa de
engaxetamento e haste polida), sem unidade de bombeio.

Convenção do corte: hastes, haste polida, esferas e válvulas laterais não são seccionadas (como eixos e
esferas no desenho técnico); o resto é cortado no plano y = 0.

Saídas (public/modelos):
  poco-corte-{externo,transparencia,corte,bomba,hastes}-{512,1024}.webp
  bomba-fundo-{corte,valvulas}-{512,1024}.webp

Iteração rápida (opcional): POCO_TAM=512 POCO_AMOSTRAS=32 POCO_VARIANTES=corte,bomba POCO_CENAS=poco
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import revantis3d as R  # noqa: E402
from revantis3d import *  # noqa: E402,F403

import bmesh  # noqa: E402
import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402

TAM = tuple(int(x) for x in os.environ.get('POCO_TAM', '512,1024').split(','))
AMOSTRAS = int(os.environ.get('POCO_AMOSTRAS', '96'))
SO = os.environ.get('POCO_VARIANTES')
CENAS = os.environ.get('POCO_CENAS', 'poco,bomba').split(',')
AZ = float(os.environ.get('POCO_AZ', '45'))

E = ESTRATOS  # ['#DCDDDB', '#CFCFCB', '#D8D2C4' (arenoso), '#C4C6C7', '#B9BBBC']

# ---------------------------------------------------------------- dimensões esquemáticas (m, fora de escala)

W = 2.4                     # bloco de solo (x e y)
GAP = 0.30                  # quebra entre trechos
R_FURO = 0.50               # parede do poço aberto
R_CIM = 0.488               # bainha de cimento (fresta mínima com a formação, para a junta aparecer)
R_REV = (0.36, 0.31)        # revestimento de produção (ext, int)
R_COL = (0.19, 0.15)        # coluna de produção (ext, int)
R_LUVA_COL = 0.225
R_HASTE = 0.04
R_LUVA_H = 0.068
R_POLIDA = 0.05

TRECHO_A = (0.0, -1.35)                                  # superfície
TRECHO_B = (TRECHO_A[1] - GAP, TRECHO_A[1] - GAP - 1.0)  # meio
TRECHO_C = (TRECHO_B[1] - GAP, TRECHO_B[1] - GAP - 2.4)  # fundo, com a formação produtora

# Camadas (topo, base, tom). A produtora é a única com tom arenoso, entre camadas claras.
CAMADAS = {
    'A': [(0.0, -0.35, E[1]), (-0.35, -0.90, E[0]), (-0.90, -1.35, E[3])],
    'B': [(-1.65, -2.15, E[4]), (-2.15, -2.65, E[0])],
    'C': [(-2.95, -3.30, E[3]), (-3.30, -3.60, E[0]), (-3.60, -4.85, E[2]), (-4.85, -5.35, E[1])],
}
Z_PRODUTORA = (-3.60, -4.85)
Z_SAPATA = -5.15            # fim do revestimento; abaixo, tampão de cimento
Z_BOMBA = -4.75             # entrada da bomba (base da válvula fixa)
Z_CANHONEADOS = [-3.75 - 0.18 * i for i in range(6)]

G = {}                       # componentes por papel


def reg(o, *papeis):
    for p in papeis:
        G.setdefault(p, []).append(o)
    return o


# ---------------------------------------------------------------- helpers deste script

def cone(r1, r2, a, b, mat, lados=24):
    a, b = Vector(a), Vector(b)
    d = b - a
    bpy.ops.mesh.primitive_cone_add(vertices=lados, radius1=r1, radius2=r2, depth=d.length, location=(a + b) / 2)
    o = R._ativo()
    o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())
    return R._por(o, mat)


def anel(r_ext, r_int, z0, h, mat, nome=None):
    """Tubo coaxial ao poço, da cota z0 até z0 + h."""
    return tubo(r_ext, r_int, h, (0, 0, z0 + h / 2), mat, nome)


def barra(z0, z1, r, mat, nome=None, x=0.0, y=0.0, lados=32):
    return cilindro(r, z1 - z0, (x, y, (z0 + z1) / 2), mat, nome, lados=lados)


def seta(a, b, r, mat='clay'):
    """Seta de fluxo: haste e ponta cônica, de a para b."""
    a, b = Vector(a), Vector(b)
    u = (b - a).normalized()
    cab = r * 4.0
    return juntar([cano(a, b - u * cab, r, mat, lados=16), cone(r * 2.6, 0, b - u * cab, b, mat)])


def flange_furo(r, r_furo, z0, esp, mat='aco', parafusos=8, nome=None):
    """Flange com furo central e anel de estojos (desencontrados do plano do corte)."""
    pecas = [anel(r, r_furo, z0, esp, mat)]
    for i in range(parafusos):
        t = 2 * math.pi * (i + 0.5) / parafusos
        pecas.append(cilindro(r * 0.065, esp * 1.7, (math.cos(t) * r * 0.82, math.sin(t) * r * 0.82, z0 + esp / 2), mat, lados=12))
    return juntar(pecas, nome)


def suavizar(objs, ang=35):
    """Sombreamento suave só onde a superfície é curva (aresta viva nas tampas e quinas)."""
    lim = math.radians(ang)
    for o in objs:
        if o.type != 'MESH':
            continue
        bm = bmesh.new()
        bm.from_mesh(o.data)
        for e in bm.edges:
            e.smooth = len(e.link_faces) == 2 and e.calc_face_angle(0) < lim
        for f in bm.faces:
            f.smooth = True
        bm.to_mesh(o.data)
        bm.free()


ORIG = {}


def guardar_materiais():
    for o in bpy.data.objects:
        if o.type == 'MESH':
            ORIG[o.name] = list(o.data.materials)


def restaurar_materiais():
    for o in bpy.data.objects:
        if o.name in ORIG:
            o.data.materials.clear()
            for m in ORIG[o.name]:
                o.data.materials.append(m)


ESTADO = set()


def cortar_uma_vez(chave, objs):
    if chave in ESTADO:
        return
    ESTADO.add(chave)
    corte([o for o in objs if o.name in bpy.data.objects])


# ---------------------------------------------------------------- bomba de fundo tubular (API TH)

def valvula_esfera(z, r_sede, r_furo, h_sede, r_esf, r_gaiola, r_barra, h_gaiola, r_topo, r_topo_furo, h_topo, barras=6):
    """Sede (anel), esfera assentada na borda do furo da sede e gaiola aberta (barras + anel batente)."""
    sede = anel(r_sede, r_furo, z, h_sede, 'aco', 'sede')
    zc = z + h_sede + math.sqrt(r_esf ** 2 - r_furo ** 2)
    esf = esfera(r_esf, (0, 0, zc), 'carbono', 'esfera')
    pecas = []
    for i in range(barras):
        t = math.radians(30 + 360 / barras * i)  # nenhuma barra no plano do corte
        pecas.append(barra(z + h_sede, z + h_sede + h_gaiola, r_barra, 'aco', x=r_gaiola * math.cos(t), y=r_gaiola * math.sin(t), lados=16))
    pecas.append(anel(r_topo, r_topo_furo, z + h_sede + h_gaiola, h_topo, 'aco'))
    gaiola = juntar(pecas, 'gaiola')
    return sede, esf, gaiola, z + h_sede + h_gaiola + h_topo


def montar_bomba(z0, Lb=1.30, Lp=0.40, folga=0.12):
    """Bomba tubular com a entrada em z0. Retorna o z do topo da luva superior e o z da ponta de cima do pistão."""
    rb, rbi, rl = 0.22, 0.165, 0.235
    # niple de assentamento (luva inferior): a sede da válvula fixa apoia nele; o furo é a entrada da bomba
    reg(anel(rl, 0.085, z0, 0.10, 'clay', 'luva_inferior'), 'bomba', 'camisa', 'cortar_poco')
    reg(anel(rb, rbi, z0 + 0.10, Lb, 'clay', 'camisa'), 'bomba', 'camisa', 'cortar_poco')
    zt = z0 + 0.10 + Lb
    reg(anel(rl, R_COL[1], zt, 0.10, 'clay', 'luva_superior'), 'bomba', 'camisa', 'cortar_poco')

    # válvula fixa (standing valve), na base da camisa
    sede, esf, gaiola, ztopo = valvula_esfera(z0 + 0.10, 0.15, 0.065, 0.035, 0.085, 0.135, 0.016, 0.20, 0.155, 0.05, 0.03)
    reg(sede, 'bomba', 'valvulas', 'cortar_poco')
    reg(gaiola, 'bomba', 'valvulas', 'cortar_poco')
    reg(esf, 'bomba', 'valvulas', 'esferas')

    # pistão (plunger) a meio curso, com a válvula móvel (traveling valve) no pé
    zp = ztopo + folga
    reg(anel(0.15, 0.055, zp, 0.04, 'aco', 'bujao_sede'), 'bomba', 'valvulas', 'cortar_poco')
    sede, esf, gaiola, ztopo = valvula_esfera(zp + 0.04, 0.11, 0.05, 0.03, 0.072, 0.13, 0.014, 0.18, 0.15, 0.055, 0.03)
    reg(sede, 'bomba', 'valvulas', 'cortar_poco')
    reg(gaiola, 'bomba', 'valvulas', 'cortar_poco')
    reg(esf, 'bomba', 'valvulas', 'esferas')
    reg(anel(0.155, 0.09, ztopo, Lp, 'aco', 'pistao'), 'bomba', 'pistao', 'cortar_poco')
    zc = ztopo + Lp
    pecas = [barra(zc + 0.08, zc + 0.15, 0.06, 'aco')]
    for i in range(4):
        t = math.radians(45 + 90 * i)
        pecas.append(cano((0.12 * math.cos(t), 0.12 * math.sin(t), zc), (0.045 * math.cos(t), 0.045 * math.sin(t), zc + 0.085), 0.014, 'aco', lados=12))
    reg(juntar(pecas, 'conector_pistao'), 'bomba', 'pistao', 'cortar_poco')
    return zt + 0.10, zc + 0.15


# ---------------------------------------------------------------- poço em corte

def estrato(z_topo, z_base, cor):
    h = z_topo - z_base
    o = caixa((W, W, h), (0, 0, (z_topo + z_base) / 2), cor, 'estrato', chanfro=0.012)
    subtrair(o, cilindro(R_FURO, h + 0.2, (0, 0, (z_topo + z_base) / 2), None))
    if (z_topo, z_base) == Z_PRODUTORA:
        reg(o, 'produtora')
    return reg(o, 'solo', 'cortar_solo')


def coluna_hastes(z_base, z_topo, luvas):
    reg(barra(z_base, z_topo, R_HASTE, 'carbono', 'haste'), 'hastes')
    for z in luvas:
        reg(barra(z - 0.08, z + 0.08, R_LUVA_H, 'carbono', 'luva_haste'), 'hastes')


def trecho(chave, topo, base, hastes=True, luvas_haste=(), luvas_coluna=(), base_coluna=None, base_rev=None):
    for zt, zb, cor in CAMADAS[chave]:
        estrato(zt, zb, cor)
    zr = base if base_rev is None else base_rev
    cim = reg(anel(R_CIM, R_REV[0], zr, topo - zr, 'concreto', 'cimento'), 'cimento', 'cortar_solo')
    rev = reg(anel(R_REV[0], R_REV[1], zr, (topo if chave != 'A' else 0.08) - zr, 'aco', 'revestimento'), 'revestimento', 'cortar_poco', 'translucido')
    zc = base if base_coluna is None else base_coluna
    reg(anel(R_COL[0], R_COL[1], zc, (topo if chave != 'A' else 0.60) - zc, 'clay', 'coluna'), 'coluna', 'cortar_poco', 'translucido')
    for z in luvas_coluna:
        reg(anel(R_LUVA_COL, R_COL[0], z - 0.07, 0.14, 'clay', 'luva_coluna'), 'coluna', 'cortar_poco', 'translucido')
    return cim, rev


def cabeca_poco():
    """Cabeça de poço simplificada de bombeio mecânico (sem unidade de bombeio)."""
    c = []
    c.append(anel(0.44, R_REV[1], 0.08, 0.22, 'aco', 'cabeca_revestimento'))
    c.append(flange_furo(0.54, R_REV[1], 0.30, 0.07))
    c.append(flange_furo(0.54, R_COL[0], 0.37, 0.07))
    c.append(anel(0.33, R_COL[0], 0.44, 0.16, 'aco', 'cabeca_producao'))
    c.append(anel(0.24, R_COL[1], 0.60, 0.40, 'aco', 'te_bombeio'))
    c.append(anel(0.16, R_POLIDA, 1.00, 0.28, 'aco', 'caixa_engaxetamento'))
    c.append(anel(0.185, R_POLIDA, 1.28, 0.07, 'aco', 'preme_gaxeta'))
    # furos das saídas laterais: anular (-x) na cabeça de revestimento, produção (+x) no tê
    subtrair(c[0], cano((-0.2, 0, 0.19), (-0.6, 0, 0.19), 0.055, None))
    subtrair(c[4], cano((0.0, 0, 0.80), (0.4, 0, 0.80), 0.07, None))
    for o in c:
        reg(o, 'cabeca', 'cortar_poco')
    # linha de produção com válvula de gaveta e flange de saída
    reg(cano((0.235, 0, 0.80), (1.10, 0, 0.80), 0.085, 'aco'), 'cabeca')
    reg(valvula_gaveta((0.62, 0, 0.80), r=0.06, eixo='x'), 'cabeca')
    reg(flange((0.11), 0.04, (1.10, 0, 0.80), 'aco', rot=(0, math.pi / 2, 0), parafusos=6), 'cabeca')
    # saída do anular com válvula
    reg(cano((-0.435, 0, 0.19), (-0.95, 0, 0.19), 0.07, 'aco'), 'cabeca')
    reg(valvula_gaveta((-0.70, 0, 0.19), r=0.05, eixo='x'), 'cabeca')
    reg(flange(0.095, 0.035, (-0.95, 0, 0.19), 'aco', rot=(0, math.pi / 2, 0), parafusos=6), 'cabeca')
    # haste polida, ligada à coluna de hastes por uma luva logo abaixo da superfície
    reg(barra(-0.55, 1.85, R_POLIDA, 'carbono', 'haste_polida'), 'hastes')


def canhoneados():
    """Túneis dos canhoneados (fase 180°, no plano do corte) e setas do fluxo para dentro do poço."""
    tuneis = []
    for i, z in enumerate(Z_CANHONEADOS):
        for s in (1, -1):
            tuneis.append(cone(0.034, 0.012, (s * 0.315, 0, z), (s * 0.80, 0, z), 'carbono'))
    t = juntar(tuneis, 'canhoneados')
    reg(t, 'canhoneados', 'cortar_solo')
    for z in Z_CANHONEADOS[::2]:
        for s in (1, -1):
            reg(seta((s * 1.10, 0, z), (s * 0.85, 0, z), 0.02), 'setas')
    return t


def montar_poco():
    limpar()
    zA, zB, zC = TRECHO_A, TRECHO_B, TRECHO_C
    trecho('A', *zA, luvas_coluna=(-0.95,))
    coluna_hastes(zA[1], -0.55, luvas=(-0.55, -1.15))
    trecho('B', *zB, luvas_coluna=(-2.30,))
    coluna_hastes(zB[1], zB[0], luvas=(-2.05,))
    # trecho C: a coluna termina na bomba; o revestimento termina na sapata, com tampão de cimento abaixo
    ztopo_bomba, zpistao = montar_bomba(Z_BOMBA)
    cim, rev = trecho('C', *zC, base_coluna=ztopo_bomba, base_rev=Z_SAPATA)
    reg(barra(zC[1], Z_SAPATA, R_CIM, 'concreto', 'tampao_cimento'), 'cimento', 'cortar_solo')
    coluna_hastes(zpistao, zC[0], luvas=(-3.08,))
    cabeca_poco()
    t = canhoneados()
    # os túneis furam revestimento, cimento e formação produtora (sem faces sobrepostas no corte)
    for o in [cim, rev] + G['produtora']:
        subtrair(o, t, apagar=False)
    suavizar(bpy.data.objects)
    guardar_materiais()


def v_transparencia():
    restaurar_materiais()
    cortar_uma_vez('solo', G['cortar_solo'])
    transparente(G['translucido'], alfa=0.2)


def v_corte():
    restaurar_materiais()
    cortar_uma_vez('solo', G['cortar_solo'])
    cortar_uma_vez('poco', G['cortar_poco'])


def v_bomba():
    v_corte()
    destacar(G['bomba'])


def v_hastes():
    v_corte()
    destacar(G['hastes'])


def filtrar(vs):
    if not SO:
        return vs
    return {k: v for k, v in vs.items() if k in SO.split(',')}


if 'poco' in CENAS:
    montar_poco()
    renderizar('poco-corte', filtrar({
        'externo': lambda: None,
        'transparencia': v_transparencia,   # não destrutiva para os tubos: vem antes do corte
        'corte': v_corte,
        'bomba': v_bomba,
        'hastes': v_hastes,
    }), tamanhos=TAM, azimute=AZ, amostras=AMOSTRAS)


# ---------------------------------------------------------------- bomba de fundo ampliada

def montar_bomba_fundo():
    G.clear()
    ORIG.clear()
    ESTADO.clear()
    limpar()
    ztopo, zpistao = montar_bomba(0.0, Lb=1.45, Lp=0.50, folga=0.16)
    # trecho curto da coluna de produção acima e a haste que desce até o pistão
    reg(anel(R_COL[0], R_COL[1], ztopo, 0.30, 'clay', 'coluna'), 'cortar_poco')
    reg(barra(zpistao, ztopo + 0.30, R_HASTE, 'carbono', 'haste'), 'hastes')
    reg(barra(ztopo + 0.12, ztopo + 0.28, R_LUVA_H, 'carbono', 'luva_haste'), 'hastes')
    suavizar(bpy.data.objects)
    guardar_materiais()


def b_corte():
    restaurar_materiais()
    cortar_uma_vez('poco', G['cortar_poco'])


def b_valvulas():
    b_corte()
    destacar(G['valvulas'])


if 'bomba' in CENAS:
    montar_bomba_fundo()
    renderizar('bomba-fundo', filtrar({'corte': b_corte, 'valvulas': b_valvulas}), tamanhos=TAM, azimute=AZ, amostras=AMOSTRAS)
