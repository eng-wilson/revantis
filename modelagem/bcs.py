"""
Bombeio centrífugo submerso (BCS / ESP): equipamentos de superfície de um poço terrestre.

Cabeça de poço (eixo do poço na origem, chão em z = 0), de baixo para cima: revestimento de superfície,
cabeça do revestimento com saída lateral do anular e válvula, cabeça da coluna de produção (carretel
flangeado com parafusos de trava do suspensor), adaptador da cabeça de produção com o penetrador do cabo
elétrico (o cabo de potência do BCS atravessa o suspensor da coluna e sai por um conector inclinado),
válvula mestra, tê de fluxo com a saída lateral da produção (válvula lateral) e capa da árvore com
manômetro. A linha de produção sai na horizontal em +X, desce junto à cabeça e segue baixa, com um suporte.

Cabo de potência blindado, baixo (suportes de cabo), da cabeça até a caixa de ventilação (junction box,
caixa num poste, com venezianas: separa o gás que migra pelo cabo antes do painel) e dela até o skid
elétrico em +Y: variador de frequência (VSD, armário com portas, IHM e venezianas) e, ao lado, o
transformador elevador (tanque com radiadores, buchas de AT expostas no tampo e caixa de terminais de BT
ligada ao VSD por eletroduto). Sentido da energia: VSD -> transformador elevador -> caixa de ventilação ->
cabeça do poço -> motor no fundo. Layout comprimido (as distâncias reais são maiores): esquemático.

Grupos: 'cabeca' (cabeça de poço e árvore), 'variador' (VSD + transformador), 'cabo' (cabo, caixa de
ventilação, suportes), 'linha' (linha de produção), 'skid'.
Variantes: externo, variador, cabeca.
Rodar: blender -b --factory-startup -P modelagem/bcs.py [-- rapido [1024]]   (rapido: 24 amostras, só 512 ou só 1024)
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from revantis3d import *  # noqa: E402,F403
import revantis3d as R  # noqa: E402

import bpy  # noqa: E402
import bmesh  # noqa: E402
from mathutils import Quaternion, Vector  # noqa: E402

ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
RAPIDO = 'rapido' in ARGS
RENDER = dict(tamanhos=(1024,) if '1024' in ARGS else (512,), amostras=24) if RAPIDO else {}

EIXO_X = (0, math.pi / 2, 0)
EIXO_Y = (math.pi / 2, 0, 0)
W = Vector((1, 1, 0)).normalized()        # direita da tela (câmera em azimute 45°)
FRENTE = Vector((1, -1, 0)).normalized()  # horizontal, em direção à câmera
Z = Vector((0, 0, 1))


# ---------------------------------------------------------------- helpers de malha (só deste script)

def arestas_vivas(o, graus=40):
    """Sombreamento suave com arestas vivas acima do ângulo (tampas de cilindro, caixas, flanges)."""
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


def malha(verts, faces, mat='clay', nome='malha', grupo=None):
    me = bpy.data.meshes.new(nome)
    me.from_pydata([tuple(v) for v in verts], [], [tuple(f) for f in faces])
    me.validate()
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(nome, me)
    bpy.context.collection.objects.link(o)
    R._por(o, mat, nome, grupo)
    return arestas_vivas(o)


def torno(perfil, pos=(0, 0, 0), mat='aco', nome='torno', lados=40, grupo=None):
    """Sólido de revolução em torno de Z: perfil (r, z) de baixo para cima; r = 0 vira polo no eixo."""
    px, py, pz = pos
    verts, faces, aneis = [], [], []
    for r, z in perfil:
        if r < 1e-6:
            aneis.append([len(verts)])
            verts.append((px, py, pz + z))
        else:
            anel = []
            for j in range(lados):
                t = 2 * math.pi * j / lados
                anel.append(len(verts))
                verts.append((px + r * math.cos(t), py + r * math.sin(t), pz + z))
            aneis.append(anel)
    for i in range(len(aneis) - 1):
        a, b = aneis[i], aneis[i + 1]
        if len(a) > 1 and len(b) > 1:
            for j in range(lados):
                faces.append((a[j], a[(j + 1) % lados], b[(j + 1) % lados], b[j]))
        elif len(a) > 1:
            for j in range(lados):
                faces.append((a[j], a[(j + 1) % lados], b[0]))
        elif len(b) > 1:
            for j in range(lados):
                faces.append((a[0], b[(j + 1) % lados], b[j]))
    return malha(verts, faces, mat, nome, grupo)


def tubo_caminho(pts, r, mat='carbono', nome='tubo', lados=14, grupo=None):
    """Varre um círculo de raio r ao longo de uma polilinha aberta (transporte paralelo do referencial)."""
    pts = [Vector(p) for p in pts]
    n = len(pts)
    tans = [(pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]).normalized() for i in range(n)]
    ref = Vector((0, 0, 1)) if abs(tans[0].z) < 0.9 else Vector((1, 0, 0))
    N = (ref - tans[0] * ref.dot(tans[0])).normalized()
    verts, faces = [], []
    for i in range(n):
        if i:
            N = tans[i - 1].rotation_difference(tans[i]) @ N
            N = (N - tans[i] * N.dot(tans[i])).normalized()
        B = tans[i].cross(N)
        for j in range(lados):
            s = 2 * math.pi * j / lados
            verts.append(pts[i] + r * (math.cos(s) * N + math.sin(s) * B))
    for i in range(n - 1):
        for j in range(lados):
            faces.append((i * lados + j, i * lados + (j + 1) % lados, (i + 1) * lados + (j + 1) % lados, (i + 1) * lados + j))
    faces += [tuple(range(lados)), tuple(range((n - 1) * lados, n * lados))]
    return malha(verts, faces, mat, nome, grupo)


def arredondar(pts, raio, seg=10):
    """Polilinha com os cantos trocados por arcos de raio dado (curvas de tubo e de cabo)."""
    pts = [Vector(p) for p in pts]
    out = [pts[0]]
    for i in range(1, len(pts) - 1):
        a, b, c = pts[i - 1], pts[i], pts[i + 1]
        u1, u2 = (a - b), (c - b)
        l1, l2 = u1.length, u2.length
        u1.normalize()
        u2.normalize()
        ang = u1.angle(u2)
        if ang > math.pi - 1e-3:
            out.append(b)
            continue
        meio = ang / 2
        t = min(raio / math.tan(meio), l1 * (0.45 if i > 1 else 0.9), l2 * (0.45 if i < len(pts) - 2 else 0.9))
        r = t * math.tan(meio)
        centro = b + (u1 + u2).normalized() * (r / math.sin(meio))
        v1, v2 = b + u1 * t - centro, b + u2 * t - centro
        q = v1.rotation_difference(v2)
        for k in range(seg + 1):
            out.append(centro + Quaternion().slerp(q, k / seg) @ v1)
    out.append(pts[-1])
    return out


def linha(pts, r, raio, mat='aco', nome='linha', lados=32, grupo=None, seg=12):
    return tubo_caminho(arredondar(pts, raio, seg), r, mat, nome, lados, grupo)


def cone(r1, r2, h, pos, mat='aco'):
    bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=r1, radius2=r2, depth=h, location=pos)
    return R._por(R._ativo(), mat)


def sextavado(a, b, r, mat='aco'):
    """Porca/sextavado entre os pontos a e b."""
    return cano(a, b, r, mat, lados=6)


def bujao(base, direcao, r, mat='aco'):
    """Bujão (bull plug) roscado numa saída: sextavado curto + corpo + ponta arredondada."""
    base, d = Vector(base), Vector(direcao).normalized()
    return juntar([sextavado(base, base + d * r * 0.9, r * 1.25, mat),
                   cano(base + d * r * 0.9, base + d * r * 2.2, r, mat),
                   esfera(r, base + d * r * 2.2, mat)])


def alinhar_z(d):
    """Rotação (Euler) que leva o eixo Z para a direção d (toros e discos)."""
    return Vector((0, 0, 1)).rotation_difference(Vector(d).normalized()).to_euler()


def manometro(conexao, n, r=0.06):
    """Manômetro de mostrador com conexão inferior: caixa, aro, visor claro e ponteiro. n: para onde olha o visor."""
    n = Vector(n).normalized()
    c = Vector(conexao) + Vector((0, 0, r))
    t = Vector((0, 0, 1)).cross(n).normalized()
    ponteiro = (t * 0.55 + Vector((0, 0, 0.83))).normalized()
    return juntar([
        cano(c - n * r * 0.35, c + n * r * 0.35, r, 'aco', lados=40),
        toro(r * 0.97, r * 0.08, c + n * r * 0.35, 'aco', rot=alinhar_z(n)),
        cano(c + n * r * 0.30, c + n * r * 0.40, r * 0.88, 'clay', lados=40),
        cano(c + n * r * 0.42, c + n * r * 0.42 + ponteiro * r * 0.7, r * 0.06, 'carbono', lados=8),
        cano(c + n * r * 0.41, c + n * r * 0.45, r * 0.12, 'carbono', lados=12),
    ])


def valvula_mestra(pos, r=0.065):
    """Válvula de gaveta montada na vertical (válvula mestra da árvore): passagem vertical, flanges em cima e
    embaixo, castelo, haste e volante na horizontal, virados para -Y."""
    pos, d = Vector(pos), Vector((0, -1, 0))
    return juntar([
        cilindro(r * 1.6, r * 3.2, pos, 'aco'),
        flange(r * 2.0, r * 0.5, pos + Vector((0, 0, r * 1.7)), 'aco'),
        flange(r * 2.0, r * 0.5, pos - Vector((0, 0, r * 1.7)), 'aco'),
        caixa((r * 1.8, r * 2.6, r * 1.8), pos + d * r * 2.2, 'aco', chanfro=r * 0.2),
        cano(pos + d * r * 3.4, pos + d * r * 5.8, r * 0.25, 'aco'),
        toro(r * 1.5, r * 0.22, pos + d * r * 5.6, 'carbono', rot=EIXO_Y),
    ])


def veneziana(centro, larg, alt, n, face, mat='aco', esp=0.012):
    """Venezianas (lâminas inclinadas) numa face vertical. face: '-y' ou '+x' (normal da face)."""
    c = Vector(centro)
    passo = alt / n
    pecas = []
    for k in range(n):
        z = c.z - alt / 2 + passo * (k + 0.5)
        if face == '-y':
            pecas.append(caixa((larg, esp, passo * 1.15), (c.x, c.y - esp, z), mat, rot=(-0.55, 0, 0)))
        else:
            pecas.append(caixa((esp, larg, passo * 1.15), (c.x + esp, c.y, z), mat, rot=(0, -0.55, 0)))
    return pecas


# ---------------------------------------------------------------- layout (metros)

ZC, RC = 0.22, 0.022          # altura do eixo do cabo nos trechos baixos e raio do cabo blindado
JX, JY = 1.0, 1.85            # caixa de ventilação
SK_X, SK_Y = (-0.5, 2.45), (3.0, 4.45)   # skid elétrico
Z_DECK = 0.172                # topo do piso do skid
VX, VY = 0.25, 3.75           # centro do VSD (1,20 x 0,70 x 2,00 m)
TX, TY = 1.65, 3.75           # centro do transformador elevador (tanque 0,80 x 0,70 x 1,05 m)
ZL, RL = 0.42, 0.05           # linha de produção: altura do eixo no trecho baixo e raio
Z_TE = 1.50                   # tê de fluxo


def suporte_cabo(p, direcao):
    """Suporte baixo de cabo: chapa de base, montante, apoio e abraçadeira em volta do cabo."""
    p = Vector(p)
    zt = p.z - RC - 0.002
    return juntar([
        caixa((0.14, 0.14, 0.012), (p.x, p.y, 0.006), 'aco', chanfro=0.002),
        cilindro(0.02, zt - 0.012, (p.x, p.y, 0.012 + (zt - 0.012) / 2), 'aco', lados=16),
        cilindro(0.045, 0.012, (p.x, p.y, zt - 0.006), 'aco', lados=24),
        toro(RC + 0.004, 0.005, p, 'aco', rot=alinhar_z(direcao)),
    ], 'suporte-cabo', 'cabo')


# ---------------------------------------------------------------- montagem

def montar():
    limpar()
    base_solo((3.7, 5.75, 0.25), (0.95, 1.975, -0.125))
    cilindro(0.30, 0.04, (0, 0, 0.02), 'concreto', 'colar', lados=64)

    # ---- cabeça do revestimento (casing head) com saída lateral do anular (-Y) e válvula
    cab = [
        cilindro(0.125, 0.16, (0, 0, 0.08), 'aco'),            # revestimento de superfície
        cilindro(0.165, 0.09, (0, 0, 0.125), 'aco'),           # luva de base
        cilindro(0.15, 0.30, (0, 0, 0.32), 'aco'),             # corpo
        cone(0.15, 0.19, 0.04, (0, 0, 0.44)),
        flange(0.24, 0.07, (0, 0, 0.495), parafusos=12),
    ]
    for s in (-1, 1):
        cab.append(cano((0, s * 0.12, 0.30), (0, s * 0.21, 0.30), 0.05))
    cab.append(bujao((0, 0.21, 0.30), (0, 1, 0), 0.032))
    cab += [cano((0, -0.21, 0.30), (0, -0.325, 0.30), 0.032),
            valvula_gaveta((0, -0.40, 0.30), r=0.04, eixo='y'),
            cano((0, -0.475, 0.30), (0, -0.52, 0.30), 0.032),
            bujao((0, -0.52, 0.30), (0, -1, 0), 0.03)]

    # ---- cabeça da coluna de produção (tubing head), carretel flangeado
    cab += [
        flange(0.24, 0.07, (0, 0, 0.565), parafusos=12),
        cone(0.19, 0.14, 0.04, (0, 0, 0.62)),
        cilindro(0.14, 0.16, (0, 0, 0.72), 'aco'),
        cone(0.14, 0.17, 0.03, (0, 0, 0.815)),
        flange(0.19, 0.06, (0, 0, 0.86), parafusos=8),
    ]
    for s in (-1, 1):
        cab.append(cano((s * 0.11, 0, 0.71), (s * 0.20, 0, 0.71), 0.042))
        cab.append(bujao((s * 0.20, 0, 0.71), (s, 0, 0), 0.028))
    for k in range(4):  # parafusos de trava do suspensor (lockdown screws)
        t = math.radians(22.5 + 90 * k)
        d = Vector((math.cos(t), math.sin(t), 0))
        c = Vector((0, 0, 0.86))
        cab.append(sextavado(c + d * 0.185, c + d * 0.225, 0.024))
        cab.append(cano(c + d * 0.225, c + d * 0.265, 0.012))

    # ---- adaptador da cabeça de produção com o penetrador do cabo (saída inclinada para baixo, lado W)
    ZP = 1.02
    cab += [
        flange(0.19, 0.06, (0, 0, 0.92), parafusos=8),
        cilindro(0.12, 0.14, (0, 0, ZP), 'aco'),
        flange(0.13, 0.033, (0, 0, 1.1065), parafusos=8),
    ]
    p0 = W * 0.10 + Z * ZP
    p1 = W * 0.17 + Z * ZP
    p2 = W * 0.205 + Z * ZP
    dp = (W - Z).normalized()                      # conector a 45°, para baixo e para fora
    p3 = p2 + dp * 0.13
    cab += [
        cano(p0, p1, 0.042),                       # bossa do penetrador no adaptador
        sextavado(p1, p2, 0.052),                  # porca de vedação (gland)
        cano(p2 - dp * 0.01, p3, 0.032),           # corpo do penetrador
        sextavado(p3 - dp * 0.02, p3 + dp * 0.035, 0.045),   # conector do cabo de superfície
        cone(0.036, 0.026, 0.05, (0, 0, 0)),       # bota (alívio de tensão) - posicionada abaixo
    ]
    bota = cab[-1]
    bota.rotation_mode = 'QUATERNION'
    bota.rotation_quaternion = Z.rotation_difference(dp)
    bota.location = p3 + dp * 0.06
    p_cabo = p3 + dp * 0.07

    # ---- árvore: válvula mestra, tê de fluxo, válvula lateral, capa com manômetro
    cab.append(valvula_mestra((0, 0, 1.25)))
    cab += [
        flange(0.13, 0.033, (0, 0, 1.3935)),
        cilindro(0.075, 0.20, (0, 0, 1.51), 'aco'),
        caixa((0.17, 0.17, 0.17), (0, 0, Z_TE), 'aco', chanfro=0.015),
        flange(0.13, 0.033, (0, 0, 1.6265)),
        cano((0, 0, Z_TE), (0.17, 0, Z_TE), 0.07),
        flange(0.13, 0.033, (0.1865, 0, Z_TE), rot=EIXO_X),
        valvula_gaveta((0.33, 0, Z_TE), r=0.065, eixo='x'),           # válvula lateral (wing)
        flange(0.13, 0.033, (0.4735, 0, Z_TE), rot=EIXO_X),           # flange da linha
        flange(0.13, 0.033, (0, 0, 1.6595)),                          # capa da árvore (tree cap)
        cilindro(0.075, 0.08, (0, 0, 1.716), 'aco'),
        sextavado((0, 0, 1.756), (0, 0, 1.79), 0.06),
        cano((0, 0, 1.79), (0, 0, 1.86), 0.012),
        sextavado((0, 0, 1.80), (0, 0, 1.83), 0.022),
        manometro((0, 0, 1.86), FRENTE, r=0.06),
    ]
    juntar(cab, 'cabeca-poco', 'cabeca')

    # ---- linha de produção: sai em +X, desce junto à cabeça e segue baixa até a borda da maquete
    XD, XF = 0.82, 2.45
    lin = [linha([(0.49, 0, Z_TE), (XD, 0, Z_TE), (XD, 0, ZL), (XF, 0, ZL)], RL, 0.16),
           flange(0.11, 0.035, (XF + 0.0175, 0, ZL), rot=EIXO_X),
           cano((XF + 0.035, 0, ZL), (2.62, 0, ZL), RL)]
    juntar(lin, 'linha-producao', 'linha')
    xs = 1.85  # suporte: sapata de concreto + pedestal com sela e abraçadeira
    caixa((0.26, 0.30, 0.12), (xs, 0, 0.06), 'concreto', 'sapata', chanfro=0.012)
    alt = ZL - RL - 0.147
    juntar([
        caixa((0.16, 0.20, 0.015), (xs, 0, 0.1275), 'aco'),
        caixa((0.05, 0.10, alt), (xs, 0, 0.135 + alt / 2), 'aco'),
        caixa((0.08, 0.14, 0.012), (xs, 0, ZL - RL - 0.006), 'aco'),
        toro(RL + 0.006, 0.006, (xs, 0, ZL), 'aco', rot=EIXO_X),
    ], 'suporte-linha', 'linha')

    # ---- caixa de ventilação (junction box) num poste, porta virada para o poço (-Y), venezianas nas laterais
    zb, h = 0.88, 0.52
    zc = zb + h / 2
    jb = [
        caixa((0.26, 0.26, 0.02), (JX, JY, 0.01), 'aco', chanfro=0.003),
        cilindro(0.04, zb - 0.035, (JX, JY, 0.02 + (zb - 0.035) / 2), 'aco', lados=24),
        caixa((0.30, 0.20, 0.015), (JX, JY, zb - 0.0075), 'aco'),
        caixa((0.46, 0.26, h), (JX, JY, zc), 'clay', chanfro=0.01),
        caixa((0.40, 0.014, h - 0.06), (JX, JY - 0.137, zc), 'clay', chanfro=0.004),    # porta
        caixa((0.022, 0.02, 0.09), (JX + 0.15, JY - 0.152, zc), 'aco', chanfro=0.004),  # trinco
        caixa((0.52, 0.32, 0.03), (JX, JY - 0.01, zb + h + 0.015), 'clay', chanfro=0.006),  # chapéu
    ]
    for zh in (zc - 0.17, zc + 0.17):
        jb.append(cilindro(0.01, 0.06, (JX - 0.205, JY - 0.14, zh), 'aco', lados=12))     # dobradiças
    for s in (-1, 1):
        jb += veneziana((JX + s * 0.23, JY, zc + 0.02), 0.17, 0.26, 4, '+x')
        if s < 0:
            for o in jb[-4:]:  # lado -X: espelha a inclinação e a posição das lâminas
                o.location.x = JX - 0.23 - 0.012
                o.rotation_euler = (0, 0.55, 0)
        jb.append(cilindro(0.026, 0.05, (JX + s * 0.13, JY, zb - 0.025), 'aco', lados=6))  # prensa-cabos
    juntar(jb, 'caixa-ventilacao', 'cabo')

    # ---- cabo: penetrador -> caixa de ventilação -> transformador elevador (buchas de AT)
    c1 = W * 0.40 + Z * (p_cabo.z - (0.40 - p_cabo.dot(W)))
    a1 = Vector((0.283, 0.283, ZC))
    b1 = Vector((JX - 0.13, JY, ZC))
    linha([p_cabo, c1, W * 0.40 + Z * ZC, b1, (JX - 0.13, JY, zb - 0.04)], RC, 0.14, 'carbono', 'cabo-poco',
          lados=16, grupo='cabo')
    suporte_cabo(a1.lerp(b1, 0.5), b1 - a1)

    XR, YR, ZT = 1.86, TY - 0.38 - RC - 0.006, 1.375    # descida pela face -Y do tanque até o tampo
    a2 = Vector((JX + 0.13, JY, ZC))
    b2 = Vector((XR, SK_Y[0] - 0.2, ZC))
    linha([(JX + 0.13, JY, zb - 0.04), a2, b2, (XR, YR, ZC), (XR, YR, ZT), (XR, TY - 0.29, ZT)], RC, 0.14,
          'carbono', 'cabo-transformador', lados=16, grupo='cabo')
    suporte_cabo(a2.lerp(b2, 0.5), b2 - a2)
    cab2 = [cano((XR, TY - 0.30, ZT), (XR, TY - 0.23, ZT), 0.032, 'carbono', lados=24)]  # terminação (trifurcação)
    for zg in (0.62, 1.05):
        cab2.append(caixa((0.08, 0.11, 0.022), (XR, YR + 0.025, zg), 'aco'))             # abraçadeiras no tanque
    xb = (XR - 0.14, XR, XR + 0.14)
    yb = TY - 0.13
    for k, x in enumerate(xb):  # cabos de ligação até os terminais das buchas de AT
        xs0 = XR + (k - 1) * 0.016
        cab2.append(linha([(xs0, TY - 0.23, ZT), (xs0, TY - 0.21, 1.60), (x, TY - 0.20, 1.74), (x, yb, 1.74),
                           (x, yb, 1.655)], 0.008, 0.04, 'carbono', lados=10, seg=6))
    juntar(cab2, 'terminacao-cabo', 'cabo')

    # ---- skid elétrico (vigas I, travessas e piso)
    L = SK_X[1] - SK_X[0]
    xm = (SK_X[0] + SK_X[1]) / 2
    sk = []
    for y in (SK_Y[0] + 0.06, SK_Y[1] - 0.06):
        sk += [caixa((L, 0.11, 0.012), (xm, y, 0.006), 'carbono'),
               caixa((L, 0.01, 0.136), (xm, y, 0.08), 'carbono'),
               caixa((L, 0.11, 0.012), (xm, y, 0.154), 'carbono')]
    for x in (SK_X[0] + 0.05, SK_X[1] - 0.05):
        sk.append(caixa((0.10, SK_Y[1] - SK_Y[0] - 0.24, 0.16), (x, (SK_Y[0] + SK_Y[1]) / 2, 0.08), 'carbono'))
    sk.append(caixa((L + 0.02, SK_Y[1] - SK_Y[0], 0.012), (xm, (SK_Y[0] + SK_Y[1]) / 2, 0.166), 'aco',
                    chanfro=0.003))
    for x in (SK_X[0] + 0.12, SK_X[1] - 0.12):  # olhais de içamento nas pontas
        for y in SK_Y:
            sk.append(caixa((0.06, 0.02, 0.07), (x, y + (0.01 if y == SK_Y[1] else -0.01), 0.20), 'carbono',
                            chanfro=0.004))
    juntar(sk, 'skid', 'skid')

    # ---- variador de frequência (VSD): armário externo com duas portas, IHM, venezianas e coifa
    z0 = Z_DECK
    zc = z0 + 0.10 + 1.0
    yf = VY - 0.35          # face frontal do armário
    v = [
        caixa((1.24, 0.74, 0.10), (VX, VY, z0 + 0.05), 'carbono', chanfro=0.004),     # base
        caixa((1.20, 0.70, 2.00), (VX, VY, zc), 'clay', chanfro=0.012),
        caixa((1.30, 0.82, 0.04), (VX, VY - 0.02, z0 + 2.12), 'clay', chanfro=0.006),  # teto com aba
        caixa((0.84, 0.46, 0.15), (VX, VY + 0.06, z0 + 2.215), 'clay', chanfro=0.008),  # coifa de exaustão
    ]
    v += veneziana((VX, VY + 0.06 - 0.23, z0 + 2.215), 0.74, 0.11, 3, '-y')
    for s in (-1, 1):
        xd = VX + s * 0.2975
        v.append(caixa((0.585, 0.014, 1.90), (xd, yf - 0.007, zc), 'clay', chanfro=0.004))          # porta
        v.append(caixa((0.022, 0.03, 0.24), (VX + s * 0.06, yf - 0.03, zc + 0.05), 'aco', chanfro=0.006))  # puxador
        v.append(caixa((0.42, 0.006, 0.44), (xd, yf - 0.017, z0 + 0.62), 'carbono'))               # moldura
        v += veneziana((xd, yf - 0.02, z0 + 0.62), 0.40, 0.40, 6, '-y', mat='clay')
        for zh in (z0 + 0.45, z0 + 1.10, z0 + 1.75):
            v.append(cilindro(0.012, 0.09, (VX + s * 0.588, yf - 0.012, zh), 'aco', lados=12))     # dobradiças
    v.append(caixa((0.30, 0.008, 0.24), (VX - 0.30, yf - 0.018, z0 + 1.62), 'aco', chanfro=0.004))  # IHM
    v.append(caixa((0.22, 0.008, 0.13), (VX - 0.30, yf - 0.024, z0 + 1.65), 'carbono'))
    v.append(caixa((0.05, 0.03, 0.05), (VX + 0.30, yf - 0.02, z0 + 1.66), 'carbono', chanfro=0.006))  # seccionadora
    v += veneziana((VX + 0.60, VY - 0.05, z0 + 1.80), 0.46, 0.36, 5, '+x')
    juntar(v, 'variador', 'variador')

    # ---- transformador elevador: base, tanque, tampa, radiadores (+X e +Y), buchas de AT, caixa de BT
    t = [
        caixa((0.08, 0.80, 0.08), (TX - 0.30, TY, z0 + 0.04), 'carbono'),
        caixa((0.08, 0.80, 0.08), (TX + 0.30, TY, z0 + 0.04), 'carbono'),
        caixa((0.80, 0.70, 1.05), (TX, TY, z0 + 0.08 + 0.525), 'clay', chanfro=0.02),
        caixa((0.86, 0.76, 0.04), (TX, TY, z0 + 0.08 + 1.07), 'clay', chanfro=0.008),
    ]
    zt = z0 + 0.08 + 1.09    # topo da tampa
    zm = z0 + 0.08 + 0.53
    for k in range(6):
        y = TY - 0.27 + k * 0.108
        t.append(caixa((0.22, 0.024, 0.80), (TX + 0.40 + 0.11, y, zm), 'clay', chanfro=0.006))
    for zh in (zm - 0.41, zm + 0.41):
        t.append(cano((TX + 0.43, TY - 0.30, zh), (TX + 0.43, TY + 0.30, zh), 0.028, 'clay', lados=20))
    for k in range(5):
        x = TX - 0.26 + k * 0.13
        t.append(caixa((0.024, 0.20, 0.80), (x, TY + 0.35 + 0.10, zm), 'clay', chanfro=0.006))
    for zh in (zm - 0.41, zm + 0.41):
        t.append(cano((TX - 0.30, TY + 0.38, zh), (TX + 0.30, TY + 0.38, zh), 0.028, 'clay', lados=20))
    for x in xb:  # buchas de AT (porcelana com saias) e terminais
        perfil_b = [(0, 0), (0.045, 0), (0.045, 0.02), (0.03, 0.02)]
        for k in range(4):
            z = 0.03 + k * 0.055
            perfil_b += [(0.028, z), (0.055, z + 0.012), (0.055, z + 0.022), (0.028, z + 0.034)]
        perfil_b += [(0.026, 0.25), (0.022, 0.25), (0.022, 0.27), (0, 0.27)]
        t.append(torno(perfil_b, (x, yb, zt), 'carbono', lados=32))
        t.append(cilindro(0.01, 0.06, (x, yb, zt + 0.29), 'aco', lados=12))
    t.append(caixa((0.36, 0.30, 0.22), (TX - 0.20, TY - 0.05, zt + 0.11), 'clay', chanfro=0.008))  # caixa de BT
    t.append(cilindro(0.04, 0.06, (TX - 0.05, TY + 0.22, zt + 0.03), 'aco', lados=24))  # alívio de pressão
    t.append(cilindro(0.055, 0.02, (TX - 0.22, TY - 0.36, z0 + 0.95), 'aco', rot=EIXO_Y))  # indicador de nível
    t.append(cilindro(0.045, 0.006, (TX - 0.22, TY - 0.372, z0 + 0.95), 'clay', rot=EIXO_Y))
    t += [cano((TX - 0.22, TY - 0.35, z0 + 0.20), (TX - 0.22, TY - 0.43, z0 + 0.20), 0.018, 'aco'),  # dreno
          toro(0.035, 0.006, (TX - 0.22, TY - 0.43, z0 + 0.20), 'carbono', rot=EIXO_Y)]
    # eletroduto da saída do VSD até a caixa de BT do transformador
    ye, ze = TY - 0.05, zt + 0.11
    t += [cano((VX + 0.60, ye, ze), (TX - 0.38, ye, ze), 0.03, 'aco', lados=20),
          sextavado((VX + 0.60, ye, ze), (VX + 0.64, ye, ze), 0.042),
          sextavado((TX - 0.42, ye, ze), (TX - 0.38, ye, ze), 0.042)]
    juntar(t, 'transformador', 'variador')

    for o in bpy.data.objects:
        if o.type == 'MESH':
            limpar_slots(o)
            arestas_vivas(o)


def limpar_slots(o):
    """Tira slots vazios (sobras de booleano/junção) e manda as faces deles para o primeiro material válido."""
    mats = list(o.data.materials)
    if all(m is not None for m in mats):
        return
    validos = [m for m in mats if m is not None] or [material('aco')]
    novo = [validos.index(m) if m is not None else 0 for m in mats]
    for p in o.data.polygons:
        p.material_index = novo[p.material_index] if p.material_index < len(novo) else 0
    o.data.materials.clear()
    for m in validos:
        o.data.materials.append(m)


# ---------------------------------------------------------------- variantes

montar()
# materials.clear() (usado por destacar) zera o índice de material das faces: guardar slots e índices por face.
ORIGINAIS = {}
for _o in bpy.data.objects:
    if _o.type == 'MESH':
        _idx = [0] * len(_o.data.polygons)
        _o.data.polygons.foreach_get('material_index', _idx)
        ORIGINAIS[_o.name] = (list(_o.data.materials), _idx)


def restaurar():
    for o in bpy.data.objects:
        if o.name in ORIGINAIS:
            mats, idx = ORIGINAIS[o.name]
            o.data.materials.clear()
            for m in mats:
                o.data.materials.append(m)
            o.data.polygons.foreach_set('material_index', idx)
            o.data.update()


def realce(nome):
    def prep():
        restaurar()
        if nome:
            destacar(grupo(nome))
    return prep


pts = [o.matrix_world @ Vector(c) for o in bpy.data.objects if o.type == 'MESH' for c in o.bound_box]
print('EXTENSAO x %.2f..%.2f  y %.2f..%.2f  z %.2f..%.2f' % (
    min(p.x for p in pts), max(p.x for p in pts), min(p.y for p in pts), max(p.y for p in pts),
    min(p.z for p in pts), max(p.z for p in pts)))

renderizar('bcs', variantes={
    'externo': realce(None),
    'variador': realce('variador'),
    'cabeca': realce('cabeca'),
}, **RENDER)
