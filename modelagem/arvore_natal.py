"""
Árvore de natal convencional de poço surgente terrestre (onshore), sobre a cabeça de poço.

De baixo para cima, no eixo do poço (origem, solo em z = 0): revestimento de superfície, cabeça do
revestimento (casing head) com saída lateral do anular (válvula de gaveta + flange cego) e saída oposta
tamponada, cabeça de produção (tubing head spool) com parafusos de trava do suspensor e saídas laterais
tamponadas, adaptador, válvula mestra inferior, válvula mestra superior, cruzeta de fluxo (studded cross)
com flange cego do lado oposto, válvula de pistoneio (swab) e capa da árvore (tree cap) com válvula de
agulha e manômetro. Válvulas de gaveta flangeadas com volante; na coluna vertical a haste é horizontal.

Asa de produção (+X): válvula lateral (wing), choke ajustável de corpo em ângulo (entrada lateral, saída
para baixo, castelo com porca de martelo e volante em cima) e linha de surgência descendo e seguindo baixa
para +X sobre dois suportes, até a borda da maquete (segue para a estação). Árvore de natal não tem haste
polida nem caixa de vedação: isso é de cabeça de bombeio mecânico.

Grupos: arvore (válvulas, cruzeta, capa), choke, manometro, linha, cabeca-revestimento,
valvula-anular, cabeca-producao, adaptador, suporte.
Variantes: externo, choke (choke em destaque), manometro (manômetro em destaque).

Rodar (da raiz do repositório):
  "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup -P modelagem/arvore_natal.py
  ... -- rapido [grande] [externo|choke|manometro]   (menos amostras, só 512 px ou só 1024 px com
      'grande', só as variantes pedidas)
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from revantis3d import *  # noqa: E402,F403

import bpy  # noqa: E402
import bmesh  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
RAPIDO = 'rapido' in ARGS
TODAS = ('externo', 'choke', 'manometro')
QUAIS = [a for a in ARGS if a in TODAS] or list(TODAS)

EIXO_X = (0, math.pi / 2, 0)
EIXO_Y = (math.pi / 2, 0, 0)
FRENTE = Vector((1, -1, 0)).normalized()  # horizontal, em direção à câmera (azimute 45°)


# ---------------------------------------------------------------- helpers deste equipamento

def assentar(o):
    """Aplica a transformação do objeto na malha. Usa matrix_basis (lida de location/rotation/scale na hora):
    matrix_world só é recalculada no próximo update do depsgraph. Os objetos aqui não têm pai."""
    o.data.transform(o.matrix_basis)
    o.matrix_basis = Matrix.Identity(4)
    return o


def orientar(o, pos, furo, haste):
    """Leva uma peça montada na origem (passagem em +Z local, haste em +X local) para pos, com a passagem
    no eixo 'furo' e a haste apontando para 'haste'."""
    z = Vector(furo).normalized()
    x = Vector(haste).normalized()
    y = z.cross(x)
    m = Matrix((x, y, z)).transposed().to_4x4()
    m.translation = Vector(pos)
    assentar(o)
    o.data.transform(m)
    return o


def arestas_vivas(o, graus=40):
    """Sombreamento suave com arestas vivas acima do ângulo (tampas, faces de flange, sextavados)."""
    bm = bmesh.new()
    bm.from_mesh(o.data)
    lim = math.radians(graus)
    for f in bm.faces:
        f.smooth = True
    for e in bm.edges:
        e.smooth = len(e.link_faces) == 2 and e.calc_face_angle(math.pi) < lim
    bm.to_mesh(o.data)
    bm.free()
    return o


def _objeto(me, nome, mat, grp):
    o = bpy.data.objects.new(nome or 'peca', me)
    bpy.context.collection.objects.link(o)
    if mat:
        o.data.materials.append(material(mat))
    if grp:
        o['grupo'] = grp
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


def cone(r1, r2, h, pos, mat='aco'):
    bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=r1, radius2=r2, depth=h, location=pos)
    o = bpy.context.view_layer.objects.active
    o.data.materials.append(material(mat))
    return o


def sextavado(a, b, r, mat='aco'):
    """Porca/sextavado entre os pontos a e b."""
    return cano(a, b, r, mat, lados=6)


def bujao(base, direcao, r, mat='aco'):
    """Bujão (bull plug) roscado numa saída: sextavado curto + corpo + ponta arredondada."""
    base, d = Vector(base), Vector(direcao).normalized()
    return juntar([sextavado(base, base + d * r * 0.9, r * 1.25, mat),
                   cano(base + d * r * 0.9, base + d * r * 2.2, r, mat),
                   esfera(r, base + d * r * 2.2, mat)])


def volante(R, r, pos, normal, mat='carbono', raios=3):
    """Volante de válvula: aro, cubo e raios, no plano perpendicular a 'normal'."""
    pecas = [toro(R, r, (0, 0, 0), mat), cilindro(R * 0.2, r * 3.4, (0, 0, 0), mat, lados=24)]
    for k in range(raios):
        t = 2 * math.pi * k / raios + math.pi / 2
        pecas.append(cano((0, 0, 0), (math.cos(t) * R, math.sin(t) * R, 0), r * 0.6, mat, lados=10))
    o = juntar(pecas)
    o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(Vector(normal).normalized())
    o.location = pos
    return assentar(o)


def valvula(pos, furo, haste, s=1.0, nome=None, grp=None):
    """Válvula de gaveta flangeada (API 6A) no estilo da valvula_gaveta da base, mas em qualquer orientação:
    passagem no eixo 'furo', castelo e haste para 'haste', volante na ponta. Face a face 0,37 m * s."""
    L, RF, EF = 0.37 * s, 0.125 * s, 0.045 * s
    pecas = [
        cilindro(0.075 * s, L - EF, (0, 0, 0), 'aco'),                                    # passagem
        flange(RF, EF, (0, 0, L / 2 - EF / 2), 'aco', parafusos=8),
        flange(RF, EF, (0, 0, -L / 2 + EF / 2), 'aco', parafusos=8),
        cilindro(0.10 * s, 0.23 * s, (0.005 * s, 0, 0), 'aco', rot=EIXO_X),              # corpo (câmara da gaveta)
        flange(0.105 * s, 0.03 * s, (0.135 * s, 0, 0), 'aco', rot=EIXO_X, parafusos=8),  # flange do castelo
        cilindro(0.075 * s, 0.07 * s, (0.185 * s, 0, 0), 'aco', rot=EIXO_X),             # castelo
        cilindro(0.032 * s, 0.10 * s, (0.27 * s, 0, 0), 'aco', rot=EIXO_X),              # caixa de gaxetas / mancal
        cilindro(0.013 * s, 0.10 * s, (0.36 * s, 0, 0), 'aco', rot=EIXO_X, lados=16),     # haste
        volante(0.15 * s, 0.015 * s, (0.40 * s, 0, 0), (1, 0, 0)),
    ]
    o = juntar(pecas, nome, grp)
    return orientar(o, pos, furo, haste)


def choke(x, z, nome=None, grp=None):
    """Choke ajustável de corpo em ângulo (tipo H2): entrada lateral vinda de -X, saída para baixo pelo
    alojamento do bean, castelo com porca de martelo (orelhas), haste com indicador e volante em cima."""
    pecas = [
        cilindro(0.095, 0.25, (x, 0, z), 'aco'),                                   # corpo / alojamento do bean
        cano((x - 0.16, 0, z), (x, 0, z), 0.07),                                   # boca de entrada
        flange(0.125, 0.045, (x - 0.1825, 0, z), 'aco', rot=EIXO_X, parafusos=8),  # flange de entrada
        cilindro(0.07, 0.07, (x, 0, z - 0.16), 'aco'),                             # pescoço da saída
        flange(0.125, 0.045, (x, 0, z - 0.2175), 'aco', parafusos=8),              # flange de saída
        cilindro(0.10, 0.07, (x, 0, z + 0.16), 'aco'),                             # porca de martelo do castelo
        cilindro(0.04, 0.10, (x, 0, z + 0.245), 'aco'),                            # castelo / indicador de abertura
        cilindro(0.014, 0.06, (x, 0, z + 0.32), 'aco', lados=16),                  # haste
        volante(0.10, 0.013, (x, 0, z + 0.345), (0, 0, 1)),
    ]
    for k in range(3):                                                             # orelhas da porca de martelo
        t = math.radians(30 + 120 * k)
        d = Vector((math.cos(t), math.sin(t), 0))
        c = Vector((x, 0, z + 0.16))
        pecas.append(cano(c + d * 0.09, c + d * 0.15, 0.022, 'aco', lados=6))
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
    anel = pecas[1]  # o toro nasce no plano XY: alinhar com o visor
    anel.rotation_mode = 'QUATERNION'
    anel.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(n)
    assentar(anel)
    return juntar(pecas, nome, grp)


def suporte(x, z_tubo, r_tubo):
    """Suporte baixo da linha: sapata de concreto, coluna de aço, sela e abraçadeira (U-bolt)."""
    caixa((0.30, 0.30, 0.12), (x, 0, 0.06), 'concreto', 'sapata', chanfro=0.012, grupo='suporte')
    topo = z_tubo - r_tubo
    alt = topo - 0.012 - 0.132
    juntar([
        caixa((0.18, 0.18, 0.012), (x, 0, 0.126), 'carbono'),                       # placa de base
        caixa((0.07, 0.07, alt), (x, 0, 0.132 + alt / 2), 'carbono'),               # coluna
        caixa((0.12, 0.16, 0.012), (x, 0, topo - 0.006), 'carbono'),                # sela
        toro(r_tubo + 0.007, 0.008, (x, 0, z_tubo), 'carbono', rot=EIXO_X),         # abraçadeira
    ], 'suporte-linha', 'suporte')


# ---------------------------------------------------------------- cotas (m, aproximadas)

R_FL = 0.125                  # flange das válvulas da árvore (2 9/16" 5000 psi, aprox.)
E_FL = 0.045
L_V = 0.37                    # face a face das válvulas
Z_TH = 0.92                   # topo do flange da cabeça de produção
Z_AD = Z_TH + 0.185           # topo do adaptador (face do flange que recebe a mestra inferior)
Z_MI = Z_AD + L_V / 2         # centro da válvula mestra inferior
Z_MS = Z_MI + L_V             # centro da válvula mestra superior
Z_CR = Z_MS + L_V / 2 + 0.125  # centro da cruzeta (bloco de 0,25 m) = eixo da asa de produção
Z_PI = Z_CR + 0.125 + L_V / 2  # centro da válvula de pistoneio (swab)
Z_CAPA = Z_PI + L_V / 2        # face de cima da swab, onde assenta a capa
X_ASA = 0.125 + L_V / 2        # centro da válvula lateral (wing)
X_CH = 0.125 + L_V + 0.205     # eixo vertical do choke
R_L = 0.045                    # linha de surgência de 3" (raio externo)
Z_L = 0.42                     # eixo da linha baixa
R_C = 0.20                     # raio da curva de 90°
X_FIM = 2.9                    # ponta da linha na borda da maquete
SUPORTES = (1.55, 2.5)

# ---------------------------------------------------------------- montagem

limpar()

# Laje de concreto (diorama) e colar de concreto em volta do revestimento.
solo = base_solo((X_FIM + 0.30 + 0.75, 1.70, 0.20), ((X_FIM + 0.30 - 0.75) / 2, -0.10, -0.10))
solo['grupo'] = 'solo'
cilindro(0.34, 0.05, (0, 0, 0.025), 'concreto', 'colar', lados=64, grupo='base')

# --- cabeça do revestimento (casing head), soldada no revestimento de superfície
pecas = [
    cilindro(0.17, 0.20, (0, 0, 0.10), 'aco'),                       # revestimento de superfície (13 3/8")
    cilindro(0.215, 0.09, (0, 0, 0.095), 'aco'),                     # luva de base (slip-on soldada)
    cilindro(0.20, 0.26, (0, 0, 0.27), 'aco'),                       # corpo
    cone(0.20, 0.24, 0.04, (0, 0, 0.42), 'aco'),                     # pescoço do flange
    flange(0.29, 0.075, (0, 0, 0.4775), parafusos=12),               # flange superior (z 0,44 a 0,515)
]
for s in (-1, 1):
    pecas.append(cano((0, s * 0.15, 0.26), (0, s * 0.30, 0.26), 0.05))   # saídas laterais
pecas.append(bujao((0, 0.30, 0.26), (0, 1, 0), 0.035))                     # saída oposta tamponada
juntar(pecas, 'cabeca-revestimento', 'cabeca-revestimento')

# saída do anular (-Y): flange da saída, válvula de gaveta (haste para cima) e flange cego
S_AN = 0.8
juntar([
    flange(0.10, 0.036, (0, -0.318, 0.26), rot=EIXO_Y, parafusos=8),
    valvula((0, -0.336 - L_V * S_AN / 2, 0.26), (0, 1, 0), (0, 0, 1), s=S_AN),
    flange(0.10, 0.036, (0, -0.336 - L_V * S_AN - 0.018, 0.26), rot=EIXO_Y, parafusos=8),
], 'valvula-anular', 'valvula-anular')

# --- cabeça de produção (tubing head spool)
pecas = [
    flange(0.29, 0.075, (0, 0, 0.5525), parafusos=12),               # flange inferior (z 0,515 a 0,59)
    cone(0.22, 0.18, 0.04, (0, 0, 0.61), 'aco'),
    cilindro(0.18, 0.20, (0, 0, 0.73), 'aco'),                       # corpo (z 0,63 a 0,83)
    cone(0.18, 0.20, 0.03, (0, 0, 0.845), 'aco'),
    flange(0.22, 0.06, (0, 0, Z_TH - 0.03), parafusos=10),          # flange superior (z 0,86 a 0,92)
]
for s in (-1, 1):
    pecas.append(cano((s * 0.15, 0, 0.73), (s * 0.28, 0, 0.73), 0.045))
    pecas.append(bujao((s * 0.28, 0, 0.73), (s, 0, 0), 0.032))
for k in range(4):  # parafusos de trava do suspensor (lockdown screws) com porcas de gaxeta
    t = math.radians(45 + 90 * k)
    d = Vector((math.cos(t), math.sin(t), 0))
    c = Vector((0, 0, Z_TH - 0.03))
    pecas.append(sextavado(c + d * 0.215, c + d * 0.255, 0.024))
    pecas.append(cano(c + d * 0.255, c + d * 0.30, 0.012))
juntar(pecas, 'cabeca-producao', 'cabeca-producao')

# --- adaptador da cabeça de produção (flange largo embaixo, flange da árvore em cima)
juntar([
    flange(0.22, 0.06, (0, 0, Z_TH + 0.03), parafusos=10),
    cone(0.15, 0.08, 0.08, (0, 0, Z_TH + 0.10), 'aco'),
    flange(R_FL, E_FL, (0, 0, Z_AD - E_FL / 2), parafusos=8),
], 'adaptador', 'adaptador')

# --- árvore de natal: mestras, cruzeta, pistoneio (swab) e asa de produção (wing)
G = 'arvore'
valvula((0, 0, Z_MI), (0, 0, 1), (0, -1, 0), nome='valvula-mestra-inferior', grp=G)
valvula((0, 0, Z_MS), (0, 0, 1), (0, -1, 0), nome='valvula-mestra-superior', grp=G)
juntar([
    caixa((0.25, 0.22, 0.25), (0, 0, Z_CR), 'aco', chanfro=0.015),                 # bloco da cruzeta
    flange(R_FL, E_FL, (-0.125 - E_FL / 2, 0, Z_CR), rot=EIXO_X, parafusos=8),     # flange cego (lado oposto)
], 'cruzeta', G)
valvula((0, 0, Z_PI), (0, 0, 1), (0, -1, 0), nome='valvula-pistoneio', grp=G)
valvula((X_ASA, 0, Z_CR), (1, 0, 0), (0, 0, 1), nome='valvula-lateral', grp=G)

# capa da árvore (tree cap): flange, corpo e porca de martelo com orelhas
pecas = [
    flange(R_FL, E_FL, (0, 0, Z_CAPA + E_FL / 2), parafusos=8),
    cilindro(0.08, 0.10, (0, 0, Z_CAPA + 0.095), 'aco'),
    cilindro(0.095, 0.06, (0, 0, Z_CAPA + 0.175), 'aco'),
    cilindro(0.05, 0.03, (0, 0, Z_CAPA + 0.22), 'aco'),
]
for k in range(3):
    t = math.radians(30 + 120 * k)
    d = Vector((math.cos(t), math.sin(t), 0))
    c = Vector((0, 0, Z_CAPA + 0.175))
    pecas.append(cano(c + d * 0.08, c + d * 0.13, 0.02, 'aco', lados=6))
juntar(pecas, 'capa-arvore', G)

# manômetro na capa: niple, válvula de agulha e manômetro com visor virado para a câmera
zm = Z_CAPA + 0.235
lado = Vector((1, 1, 0)).normalized()
juntar([
    cano((0, 0, zm - 0.005), (0, 0, zm + 0.075), 0.012),
    sextavado((0, 0, zm + 0.02), (0, 0, zm + 0.06), 0.024),                         # válvula de agulha
    cano(Vector((0, 0, zm + 0.04)), Vector((0, 0, zm + 0.04)) + lado * 0.05, 0.007),
    cano(Vector((0, 0, zm + 0.04)) + lado * 0.05 - FRENTE * 0.03,
         Vector((0, 0, zm + 0.04)) + lado * 0.05 + FRENTE * 0.03, 0.006),            # manopla em T
    manometro((0, 0, zm + 0.075), FRENTE, r=0.075),
], 'manometro', 'manometro')

# --- choke ajustável na saída da válvula lateral
Z_CH_SAIDA = Z_CR - 0.24  # face do flange de saída do choke
choke(X_CH, Z_CR, 'choke', 'choke')

# --- linha de surgência: flange, descida, curva e trecho baixo para +X
pecas = [
    flange(R_FL, E_FL, (X_CH, 0, Z_CH_SAIDA - E_FL / 2), parafusos=8),
    cano((X_CH, 0, Z_CH_SAIDA - E_FL), (X_CH, 0, Z_L + R_C), R_L),
]
o, p = curva((X_CH, 0, Z_L + R_C), (0, 0, -1), (1, 0, 0), R_C, R_L)
pecas.append(o)
pecas.append(cano(p, (X_FIM - 0.035, 0, Z_L), R_L))
pecas.append(flange(0.095, 0.035, (X_FIM - 0.0175, 0, Z_L), rot=EIXO_X, parafusos=8))  # segue para a estação
juntar(pecas, 'linha-surgencia', 'linha')
for xs in SUPORTES:
    suporte(xs, Z_L, R_L)

for o in list(bpy.data.objects):
    if o.type == 'MESH':
        assentar(o)
        arestas_vivas(o)

# extensão do arranjo (para o relatório e para conferir que nada fica abaixo do solo)
bpy.context.view_layer.update()
_vs = [(o, o.matrix_world @ Vector(c)) for o in bpy.data.objects if o.type == 'MESH' for c in o.bound_box]
print('EXTENSAO x %.2f..%.2f  y %.2f..%.2f  z %.2f..%.2f' % (
    min(v.x for _, v in _vs), max(v.x for _, v in _vs), min(v.y for _, v in _vs), max(v.y for _, v in _vs),
    min(v.z for _, v in _vs), max(v.z for _, v in _vs)))
for o in bpy.data.objects:
    if o.type == 'MESH' and o.name != 'solo':
        zmin = min((o.matrix_world @ Vector(c)).z for c in o.bound_box)
        if zmin < -0.001:
            print('ABAIXO DO SOLO', o.name, round(zmin, 3))
print('TOPO DA ARVORE %.3f  CRUZETA %.3f' % (max(v.z for o, v in _vs if o.get('grupo') == 'manometro'), Z_CR))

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


def var_choke():
    restaurar()
    destacar(grupo('choke'))


def var_manometro():
    restaurar()
    destacar(grupo('manometro'))


VARIANTES = {'externo': externo, 'choke': var_choke, 'manometro': var_manometro}
renderizar('arvore-natal', variantes={k: VARIANTES[k] for k in TODAS if k in QUAIS},
           tamanhos=((1024,) if 'grande' in ARGS else (512,)) if RAPIDO else (512, 1024),
           amostras=24 if RAPIDO else 64)
