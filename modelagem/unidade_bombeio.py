"""
Unidade de bombeio mecânico convencional ("cavalo de pau"), tipo crank-balanced da API 11E, e o
conjunto motor elétrico + redutor + polias sobre o skid, como asset separado.

Geometria aproximada de uma unidade média (classe C-228-213-86, curso de ~2,1 m):
  A  mancal central -> linha da haste polida (raio da face da cabeça de cavalo)
  C  mancal central -> mancal equalizador
  I  mancal central -> eixo lento do redutor (na horizontal)
  H  altura do mancal central; G altura do eixo lento; R raio da manivela (pino da biela)
A pose resolve a cinemática de verdade: dado o ângulo da manivela, a viga gira no mancal central
até a biela fechar entre o pino da manivela e o equalizador, e o cabresto sai tangente à cabeça de
cavalo na vertical da haste. Contrapesos em fase com o pino (convencional, classe I).

Coordenadas: u ao longo da unidade (0 = linha do poço, cresce para o motor), mundo x = u - U0;
y lateral (a polia/correia fica do lado -y); z para cima, solo em z = 0.

Saída (public/modelos):
  unidade-bombeio-externo-{512,1024}.webp          tudo neutro (clay)
  unidade-bombeio-motor-redutor-{512,1024}.webp    motor elétrico e redutor em vermelho (clay)
  unidade-bombeio-motor-redutor-detalhe-*.webp     idem, estilo detalhe (ficha do poço)
  motor-redutor-{512,1024}.webp                    conjunto motor + redutor + polias no skid (clay)
  motor-redutor-detalhe-{512,1024}.webp            idem, estilo detalhe

Teste rápido (só 512, poucas amostras, em outra pasta, sem .blend):
  blender -b --factory-startup -P modelagem/unidade_bombeio.py -- teste saida=C:/tmp/ub [so=ub|mr] [az=-45] [theta=220]
"""
import math
import os
import sys

import bpy
from mathutils import Matrix, Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import revantis3d  # noqa: E402
from revantis3d import *  # noqa: E402,F403

ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OPC = dict(a.split('=', 1) for a in ARGS if '=' in a)
TESTE = 'teste' in ARGS
PI = math.pi
ROT_Y = (PI / 2, 0, 0)  # cilindro com eixo lateral (y)

# ---------------------------------------------------------------- geometria da unidade
A, C, I = 2.8, 2.4, 2.4
H, G, R = 4.6, 1.95, 0.9
P_PLANO = math.hypot(R, H - G)       # biela projetada no plano: viga na horizontal com a manivela na horizontal
U0 = 3.75                            # centro do diorama em u
PAD = 0.15                           # fundação de concreto
SKID = 0.55                          # topo do skid (base metálica)
W_MANIVELA = 0.75                    # plano das manivelas
W_BIELA_PE, W_BIELA_TOPO = 1.03, 0.72
LADO = {'polia': 1}                  # lado da polia/correias (+1: +y). Na unidade fica atrás, para o motor aparecer
ALFA_TOPO, ALFA_BASE = math.radians(36), math.radians(24)   # extensão da face da cabeça de cavalo
ALFA_ANCORA = ALFA_TOPO - 0.05
R_FIO = 0.024
TOPO_GAXETA = 1.18                   # topo da caixa de gaxetas (stuffing box)
THETA = math.radians(float(OPC.get('theta', 45)))   # pose da manivela (0 = para o motor, 90 = para cima)
AZIMUTE = float(OPC.get('az', -45))


def X(u):
    return u - U0


# ---------------------------------------------------------------- helpers deste equipamento

def linspace(a, b, n):
    return [a + (b - a) * i / (n - 1) for i in range(n)]


def circulo(c, r, n=48):
    return [(c[0] + r * math.cos(2 * PI * i / n), c[1] + r * math.sin(2 * PI * i / n)) for i in range(n)]


def casco(pts):
    """Fecho convexo 2D (cadeia monótona)."""
    pts = sorted(set((round(x, 6), round(y, 6)) for x, y in pts))

    def cruz(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    baixo, cima = [], []
    for p in pts:
        while len(baixo) >= 2 and cruz(baixo[-2], baixo[-1], p) <= 0:
            baixo.pop()
        baixo.append(p)
    for p in reversed(pts):
        while len(cima) >= 2 and cruz(cima[-2], cima[-1], p) <= 0:
            cima.pop()
        cima.append(p)
    return baixo[:-1] + cima[:-1]


def barra(a, b, larg, alt, mat='clay', nome=None, grupo=None, chanfro=0.012, cima=(0, 0, 1)):
    """Barra de seção retangular de a até b (pernas, travessas, bielas). alt fica no plano de 'cima'."""
    a, b = Vector(a), Vector(b)
    d = b - a
    # caixa() aplica posição e rotação na malha (origem no 0 do mundo): monta na origem e só depois posiciona
    o = caixa((larg, alt, d.length), (0, 0, 0), mat, nome, chanfro, grupo=grupo)
    o.location = (a + b) / 2
    o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())
    return o


def chapa(pts, esp, y=0.0, mat='clay', nome=None, grupo=None, chanfro=0.015):
    """Perfil 2D no plano xz (coordenadas do mundo) extrudado em y, com as arestas chanfradas."""
    o = perfil(pts, esp, (0, y, 0), mat, nome, 'xz', grupo)
    if chanfro:
        chanfrar(o, chanfro)
    return o


def perfil_i(bf, d, tf, tw):
    b, h, w = bf / 2, d / 2, tw / 2
    return [(-b, -h), (b, -h), (b, -h + tf), (w, -h + tf), (w, h - tf), (b, h - tf), (b, h),
            (-b, h), (-b, h - tf), (-w, h - tf), (-w, -h + tf), (-b, -h + tf)]


def viga_i(x0, x1, y, z0, z1, bf, mat='carbono', nome=None, grupo=None):
    """Viga de abas largas (I) ao longo de x."""
    d = z1 - z0
    o = perfil(perfil_i(bf, d, d * 0.11, bf * 0.18), x1 - x0, ((x0 + x1) / 2, y, (z0 + z1) / 2), mat, nome, 'yz', grupo)
    chanfrar(o, 0.006, 1)
    return o


def fio(pontos, r, mat='aco', nome=None, grupo=None):
    """Cabo de aço por uma polilinha (vira malha para entrar no enquadramento e nas variantes)."""
    cu = bpy.data.curves.new(nome or 'fio', 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = r
    cu.bevel_resolution = 3
    cu.use_fill_caps = True
    sp = cu.splines.new('POLY')
    sp.points.add(len(pontos) - 1)
    for p, c in zip(sp.points, pontos):
        p.co = (c[0], c[1], c[2], 1)
    o = bpy.data.objects.new(nome or 'fio', cu)
    bpy.context.collection.objects.link(o)
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.convert(target='MESH')
    return revantis3d._por(bpy.context.view_layer.objects.active, mat, nome, grupo)


def girar(objs, centro, ang):
    """Gira as peças em torno do eixo lateral (y) que passa por centro."""
    bpy.context.view_layer.update()
    c = Vector(centro)
    M = Matrix.Translation(c) @ Matrix.Rotation(ang, 4, 'Y') @ Matrix.Translation(-c)
    for o in objs:
        o.matrix_world = M @ o.matrix_world


def suavizar_tudo(ang=40):
    """Sombreamento suave só onde a superfície é curva (tampas de cilindro e quinas ficam vivas)."""
    bpy.context.view_layer.update()
    ms = [o for o in bpy.data.objects if o.type == 'MESH']
    bpy.ops.object.select_all(action='DESELECT')
    for o in ms:
        o.select_set(True)
    bpy.context.view_layer.objects.active = ms[0]
    try:
        bpy.ops.object.shade_smooth_by_angle(angle=math.radians(ang))
    except Exception as e:  # noqa: BLE001
        print('suavizar_tudo:', e)
    bpy.ops.object.select_all(action='DESELECT')


# ---------------------------------------------------------------- cinemática

def pose(theta):
    """Ângulo da viga (phi > 0: cabeça de cavalo para cima) e o pino da manivela, em (u, z)."""
    K = (A + I, G)
    pino = (K[0] + R * math.cos(theta), K[1] + R * math.sin(theta))

    def f(phi):
        e = (A + C * math.cos(phi), H - C * math.sin(phi))
        return math.hypot(e[0] - pino[0], e[1] - pino[1]) - P_PLANO
    lo, hi = -0.8, 0.7
    flo = f(lo)
    assert flo * f(hi) < 0
    for _ in range(60):
        mid = (lo + hi) / 2
        fm = f(mid)
        if (fm > 0) == (flo > 0):
            lo, flo = mid, fm
        else:
            hi = mid
    return (lo + hi) / 2, pino


FIS = [pose(2 * PI * i / 120)[0] for i in range(120)]
FI_MIN, FI_MAX = min(FIS), max(FIS)
assert ALFA_ANCORA + FI_MIN > 0.05 and ALFA_BASE > FI_MAX + 0.05, 'face da cabeça de cavalo curta para o curso'
# comprimento do cabresto: no fim do curso descendente o carrier bar fica 0,35 m acima da caixa de gaxetas
L_FIO = H - (TOPO_GAXETA + 0.35) + A * (ALFA_ANCORA + FI_MIN)
print('curso %.2f m, viga de %.1f a %.1f graus' % (A * (FI_MAX - FI_MIN), math.degrees(FI_MIN), math.degrees(FI_MAX)))


# ---------------------------------------------------------------- conjuntos

def skid(u0, u1, travessas, frente_larga=None):
    """Base metálica: duas vigas I longitudinais e travessas."""
    pecas = [viga_i(X(u0), X(u1), s * 0.42, PAD, SKID, 0.2) for s in (-1, 1)]
    for u in travessas:
        pecas.append(caixa((0.18, 0.66, 0.3), (X(u), 0, SKID - 0.17), 'carbono', chanfro=0.01))
    if frente_larga is not None:
        pecas.append(caixa((0.24, 1.9, SKID - PAD), (X(frente_larga), 0, (SKID + PAD) / 2), 'carbono', chanfro=0.015))
    return juntar(pecas, 'skid', 'base')


def redutor(Kx, Gz):
    """Redutor de engrenagens: carcaça bipartida na linha dos eixos, eixo lento em (Kx, Gz), entrada 1,15 m atrás."""
    zb = Gz - 0.78
    pts = circulo((Kx, Gz), 0.70, 72) + circulo((Kx + 1.15, Gz), 0.42, 48) + [(Kx - 0.55, zb), (Kx + 1.45, zb)]
    carc = chapa(casco(pts), 0.84, 0, 'aco', None, None, 0.03)
    pecas = [
        carc,
        caixa((2.35, 0.92, 0.07), (Kx + 0.435, 0, Gz), 'aco', chanfro=0.015),          # junta bipartida
        caixa((2.2, 0.98, 0.08), (Kx + 0.45, 0, zb + 0.04), 'aco', chanfro=0.015),     # pés de fixação
        caixa((0.3, 0.36, 0.07), (Kx, 0, Gz + 0.69), 'aco', chanfro=0.012),           # tampa de inspeção
        cilindro(0.035, 0.12, (Kx + 0.08, 0.1, Gz + 0.77), 'aco'),                    # respiro
    ]
    for s in (-1, 1):  # tampas dos mancais: eixo lento, intermediário e de entrada
        for dx, r in ((0, 0.28), (0.6, 0.18), (1.15, 0.15)):
            pecas.append(cilindro(r, 0.07, (Kx + dx, s * 0.445, Gz), 'aco', rot=ROT_Y, chanfro=0.01))
    return juntar(pecas, 'redutor', 'redutor')


def motor(xm, zm, lado=-1):
    """Motor de indução TEFC com eixo lateral: carcaça aletada, tampa do ventilador, caixa de ligação e pés."""
    r = 0.27
    pecas = [cilindro(r, 0.64, (xm, 0, zm), 'aco', rot=ROT_Y)]
    for s in (-1, 1):
        pecas.append(cilindro(r * 0.95, 0.06, (xm, s * 0.345, zm), 'aco', rot=ROT_Y, chanfro=0.01))
    for i in range(20):
        a = 2 * PI * i / 20
        if math.sin(a) < -0.55:
            continue
        pecas.append(caixa((0.05, 0.58, 0.016), (xm + (r + 0.015) * math.cos(a), 0, zm + (r + 0.015) * math.sin(a)), 'aco', rot=(0, -a, 0)))
    yv = -lado
    pecas.append(cilindro(0.25, 0.15, (xm, yv * 0.445, zm), 'aco', rot=ROT_Y))      # tampa do ventilador
    pecas.append(esfera(0.25, (xm, yv * 0.52, zm), 'aco', escala=(1, 0.22, 1)))
    pecas.append(caixa((0.22, 0.24, 0.17), (xm, 0.04, zm + r + 0.06), 'aco', chanfro=0.015))   # caixa de ligação
    for dx in (-0.17, 0.17):
        pecas.append(caixa((0.1, 0.56, 0.14), (xm + dx, 0, zm - r - 0.0), 'aco', chanfro=0.012))
    pecas.append(cilindro(0.038, 0.26, (xm, lado * 0.47, zm), 'aco', rot=ROT_Y))    # ponta de eixo
    return juntar(pecas, 'motor', 'motor')


def polia(x, z, r, y, larg=0.12):
    aro = tubo(r, r - 0.06, larg, (x, y, z), 'aco', rot=ROT_Y)
    alma = cilindro(r - 0.05, larg * 0.3, (x, y, z), 'aco', rot=ROT_Y)
    cubo = cilindro(max(0.06, r * 0.24), larg * 1.3, (x, y, z), 'aco', rot=ROT_Y, chanfro=0.008)
    pecas = [aro, alma, cubo]
    if r > 0.3:  # polia grande com rasgos na alma
        for k in range(5):
            a = 2 * PI * k / 5 + 0.3
            furo = cilindro(r * 0.17, larg, (x + r * 0.55 * math.cos(a), y, z + r * 0.55 * math.sin(a)), None, rot=ROT_Y, lados=24)
            subtrair(alma, furo)
    return juntar(pecas)


def correias(c1, r1, c2, r2, y, n=3, larg=0.026, passo=0.034):
    """Correias em V entre as duas polias (laço fechado tangente às duas)."""
    out = []
    for k in range(n):
        yk = y + (k - (n - 1) / 2) * passo
        ext = casco(circulo(c1, r1 + 0.012, 72) + circulo(c2, r2 + 0.012, 32))
        inn = casco(circulo(c1, r1 - 0.022, 72) + circulo(c2, r2 - 0.022, 32))
        o = perfil(ext, larg, (0, yk, 0), 'carbono')
        subtrair(o, perfil(inn, larg * 2, (0, yk, 0), None))
        out.append(o)
    return juntar(out, 'correias', 'transmissao')


def transmissao(Kx, Gz, xm, zm):
    """Eixo de entrada, polia do redutor, polia do motor e correias, num plano lateral (LADO)."""
    yp = LADO['polia'] * 0.51
    c1, r1 = (Kx + 1.15, Gz), 0.5
    c2, r2 = (xm, zm), 0.14
    pecas = [
        cilindro(0.06, 0.2, (c1[0], LADO['polia'] * 0.52, Gz), 'aco', rot=ROT_Y),   # eixo de entrada (alta)
        polia(c1[0], c1[1], r1, yp),
        polia(c2[0], c2[1], r2, yp),
    ]
    juntar(pecas, 'polias', 'transmissao')
    correias(c1, r1, c2, r2, yp)


def conjunto_acionamento(Kx, Gz, xm, zm):
    """Redutor sobre a sub-base, motor sobre a base do motor, polias e correias (tudo sobre o skid)."""
    zb = Gz - 0.78
    caixa((2.2, 0.8, zb - SKID), (Kx + 0.45, 0, (SKID + zb) / 2), 'carbono', 'sub-base', 0.02, grupo='base')
    caixa((0.7, 1.0, 0.1), (xm, 0, SKID + 0.05), 'carbono', 'base-motor', 0.012, grupo='base')
    for s in (-1, 1):  # trilhos do esticador
        caixa((0.62, 0.06, 0.05), (xm, s * 0.33, SKID + 0.125), 'carbono', chanfro=0.008, grupo='base')
    redutor(Kx, Gz)
    motor(xm, zm, LADO['polia'])
    transmissao(Kx, Gz, xm, zm)


def manivela(Kx, Kz, theta, s):
    """Manivela, contrapeso (em fase com o pino), pino da biela e mancal do pé da biela, de um lado (s = +-1)."""
    y = s * W_MANIVELA
    ux, uz = math.cos(theta), math.sin(theta)
    braco = casco(circulo((Kx, Kz), 0.27, 40) + circulo((Kx + 1.42 * ux, Kz + 1.42 * uz), 0.15, 24))
    pecas = [chapa(braco, 0.1, y, 'carbono', chanfro=0.012),
             cilindro(0.3, 0.2, (Kx, y, Kz), 'carbono', rot=ROT_Y, chanfro=0.015)]
    juntar(pecas, None, 'manivela')
    da = 0.36
    ext = [(Kx + 1.5 * math.cos(a), Kz + 1.5 * math.sin(a)) for a in linspace(theta - da, theta + da, 28)]
    inn = [(Kx + 0.98 * math.cos(a), Kz + 0.98 * math.sin(a)) for a in linspace(theta + da * 0.85, theta - da * 0.85, 18)]
    chapa(ext + inn, 0.27, y, 'carbono', 'contrapeso', 'contrapeso', 0.025)
    px, pz = Kx + R * ux, Kz + R * uz
    cilindro(0.06, 0.34, (px, s * 0.97, pz), 'aco', rot=ROT_Y, grupo='biela')
    cilindro(0.115, 0.15, (px, s * W_BIELA_PE, pz), 'aco', rot=ROT_Y, chanfro=0.01, grupo='biela')
    return px, pz


def cabeca_poco(x):
    """Cabeça de poço de bombeio mecânico simples: cabeça de revestimento, de produção, tê de bombeio e caixa de gaxetas."""
    pecas = [
        cilindro(0.17, 0.25, (x, 0, 0.125), 'aco'),
        flange(0.25, 0.05, (x, 0, 0.275), 'aco', parafusos=10),
        cilindro(0.13, 0.17, (x, 0, 0.385), 'aco'),
        flange(0.2, 0.045, (x, 0, 0.49), 'aco', parafusos=8),
        cilindro(0.085, 0.36, (x, 0, 0.69), 'aco'),                                  # tê de bombeio
        cano((x, 0, 0.67), (x, -0.31, 0.67), 0.07),                                  # saída lateral do tê
        flange(0.13, 0.04, (x, -0.32, 0.67), 'aco', rot=ROT_Y, parafusos=6),
        cano((x, -0.34, 0.67), (x, -0.62, 0.67), 0.055),                             # linha de produção
        esfera(0.055, (x, -0.62, 0.67), 'aco'),
        cano((x, -0.62, 0.67), (x, -0.62, -0.02), 0.055),                            # desce enterrada
        flange(0.12, 0.035, (x, 0, 0.885), 'aco', parafusos=6),
        cilindro(0.088, 0.24, (x, 0, 1.02), 'aco'),                                  # caixa de gaxetas
        cilindro(0.1, 0.05, (x, 0, TOPO_GAXETA - 0.025), 'aco', chanfro=0.008),      # sobreposta
    ]
    return juntar(pecas, 'cabeca-poco', 'poco')


# ---------------------------------------------------------------- unidade completa

def montar_unidade():
    phi, (pu, pz) = pose(THETA)
    xO = X(A)
    O = Vector((xO, 0, H))
    Kx = X(A + I)
    E = Vector((X(A + C * math.cos(phi)), 0, H - C * math.sin(phi)))
    px, pz = X(pu), pz

    base_solo((9.7, 3.0, 0.3), (X(3.9), 0, -0.15))
    caixa((6.9, 2.4, PAD), (X(4.82), 0, PAD / 2), 'concreto', 'fundacao', 0.03, grupo='base')
    skid(A - 1.1, A + I + 2.75, [A + 0.3, A + 1.55, A + I + 2.68], frente_larga=A - 0.95)

    # ---- poste mestre (samson post): duas pernas dianteiras e duas traseiras convergindo no topo
    zt = H - 0.24
    pernas = []
    for s in (-1, 1):
        pf = ((X(A - 0.95), s * 0.8, SKID), (X(A - 0.2), s * 0.34, zt))
        pt = ((X(A + 1.55), s * 0.42, SKID), (X(A + 0.2), s * 0.34, zt))
        pernas.append(barra(*pf, 0.17, 0.17, 'clay', cima=(1, 0, 0)))
        pernas.append(barra(*pt, 0.15, 0.15, 'clay', cima=(1, 0, 0)))

    def na_altura(p0, p1, z):
        t = (z - p0[2]) / (p1[2] - p0[2])
        return tuple(p0[i] + (p1[i] - p0[i]) * t for i in range(3))
    for z in (1.75, 3.05):
        fr = [na_altura((X(A - 0.95), s * 0.8, SKID), (X(A - 0.2), s * 0.34, zt), z) for s in (-1, 1)]
        tr = [na_altura((X(A + 1.55), s * 0.42, SKID), (X(A + 0.2), s * 0.34, zt), z) for s in (-1, 1)]
        pernas.append(barra(fr[0], fr[1], 0.09, 0.09, 'clay'))
        pernas.append(barra(tr[0], tr[1], 0.09, 0.09, 'clay'))
        for k in range(2):
            pernas.append(barra(fr[k], tr[k], 0.09, 0.09, 'clay'))
    # escada na face dianteira, presa às travessas
    for s in (-1, 1):
        pernas.append(barra((X(A - 0.95) - 0.06, s * 0.2, SKID), (X(A - 0.22) - 0.06, s * 0.2, zt - 0.1), 0.04, 0.05, 'clay', chanfro=0.006))
    a0, a1 = Vector((X(A - 0.95) - 0.06, 0, SKID)), Vector((X(A - 0.22) - 0.06, 0, zt - 0.1))
    n_deg = int((a1 - a0).length / 0.32)
    for k in range(1, n_deg):
        c = a0.lerp(a1, k / n_deg)
        pernas.append(cano((c.x, -0.2, c.z), (c.x, 0.2, c.z), 0.016, 'clay', lados=12))
    pernas.append(caixa((0.66, 0.9, 0.08), (xO, 0, H - 0.2), 'clay', chanfro=0.012))   # chapa do topo
    juntar(pernas[::-1], 'poste-mestre', 'poste')   # a chapa do topo (sem rotação) vira a origem

    # ---- mancal central (parte fixa: eixo e mancais de pedestal sobre o poste)
    mc = [cilindro(0.09, 0.82, (xO, 0, H), 'aco', rot=ROT_Y)]
    for s in (-1, 1):
        mc.append(caixa((0.32, 0.15, 0.3), (xO, s * 0.3, H - 0.015), 'aco', chanfro=0.02))
    juntar(mc, 'mancal-central', 'mancal')

    # ---- conjunto que gira com a viga (montado na horizontal e girado de phi no mancal central)
    movel = []
    movel.append(caixa((0.72, 0.24, 0.14), (xO, 0, H + 0.075), 'aco', 'sela', 0.015, grupo='mancal'))
    movel.append(viga_i(xO - 2.0, xO + C + 0.38, 0, H + 0.14, H + 0.74, 0.34, 'clay', 'viga-balancim', 'balancim'))
    for dx in (-1.2, -0.45, 0.45, 1.2, C - 0.4):  # enrijecedores da alma
        movel.append(caixa((0.03, 0.3, 0.5), (xO + dx, 0, H + 0.44), 'clay', grupo='balancim'))
    movel.append(caixa((0.42, 0.26, 0.16), (xO + C, 0, H + 0.07), 'aco', 'mancal-equalizador', 0.015, grupo='mancal'))
    movel.append(caixa((0.26, 1.32, 0.24), (xO + C, 0, H), 'clay', 'equalizador', 0.02, grupo='balancim'))

    # cabeça de cavalo: face em arco de raio A (centro no mancal central), costas presas na ponta da viga
    af = A - R_FIO
    sb = A - 0.95

    def contorno(raio):
        arco = [(raio * math.cos(a), raio * math.sin(a)) for a in linspace(ALFA_TOPO, -ALFA_BASE, 48)]
        return [(xO - s_, H + t) for s_, t in arco + [(sb + 0.13, -0.42), (sb, -0.05), (sb, 0.95)]]
    cab = [chapa(contorno(af), 0.5, 0, 'clay', chanfro=0.02)]
    for s in (-1, 1):  # abas laterais: a face fica com o canal onde o cabo assenta
        cab.append(chapa(contorno(af + 0.055), 0.05, s * 0.275, 'clay', chanfro=0.012))
    ancora = (xO - A * math.cos(ALFA_ANCORA), 0, H + A * math.sin(ALFA_ANCORA))
    cab.append(cilindro(0.06, 0.56, ancora, 'aco', rot=ROT_Y))   # grampo do cabresto no topo
    movel.append(juntar(cab, 'cabeca-de-cavalo', 'cabeca'))
    girar(movel, O, phi)

    # ---- cabresto (bridle): do grampo, assentado na face, tangente na vertical da haste, até o carrier bar
    z_cb = H - L_FIO + A * (ALFA_ANCORA + phi)
    xr = X(0)
    fios = []
    for s in (-1, 1):
        y = s * 0.11
        pts = [(xO - A * math.cos(p), y, H + A * math.sin(p)) for p in linspace(ALFA_ANCORA + phi, 0, 28)]
        pts.append((xr, y, z_cb + 0.2))
        fios.append(fio(pts, R_FIO, 'aco'))
        fios.append(cilindro(0.034, 0.17, (xr, y, z_cb + 0.13), 'aco', chanfro=0.006))   # soquete
    fios.append(caixa((0.11, 0.44, 0.09), (xr, 0, z_cb), 'aco', chanfro=0.012))         # carrier bar
    fios.append(caixa((0.13, 0.13, 0.11), (xr, 0, z_cb + 0.1), 'aco', chanfro=0.012))  # grampo da haste polida
    juntar(fios, 'cabresto', 'cabresto')
    cano((xr, 0, 1.0), (xr, 0, z_cb + 0.6), 0.028, 'aco', 'haste-polida', grupo='haste')
    cabeca_poco(xr)

    # ---- manivelas, contrapesos, bielas e equalizador
    cilindro(0.11, 1.82, (Kx, 0, G), 'aco', 'eixo-lento', rot=ROT_Y, grupo='manivela')   # ponta sai da manivela
    for s in (-1, 1):
        manivela(Kx, G, THETA, s)
        pe = Vector((px, s * W_BIELA_PE, pz))
        topo = Vector((E.x, s * W_BIELA_TOPO, E.z))
        barra(pe, topo, 0.11, 0.17, 'clay', 'biela', 'biela', 0.015, cima=(1, 0, 0))
        cilindro(0.095, 0.13, topo, 'aco', rot=ROT_Y, chanfro=0.01, grupo='biela')
        cilindro(0.04, 0.24, (E.x, s * 0.7, E.z), 'aco', rot=ROT_Y, grupo='biela')

    # ---- redutor, motor, polias e correias
    conjunto_acionamento(Kx, G, Kx + 2.3, 1.04)
    suavizar_tudo()
    print('phi %.1f graus, carrier bar a %.2f m' % (math.degrees(phi), z_cb))


def montar_motor_redutor():
    """Só o acionamento: skid curto com sub-base do redutor, base do motor, polias e correias."""
    global U0
    U0 = A + I + 1.0
    LADO['polia'] = -1   # sozinho, a transmissão fica virada para a câmera
    Kx = X(A + I)
    base_solo((4.6, 2.7, 0.3), (0, 0, -0.15))
    caixa((3.9, 1.5, PAD), (X(A + I + 1.0), 0, PAD / 2), 'concreto', 'fundacao', 0.03, grupo='base')
    skid(A + I - 0.85, A + I + 2.75, [A + I - 0.8, A + I + 2.68])
    conjunto_acionamento(Kx, G, Kx + 2.3, 1.04)
    # eixo lento com as pontas chavetadas onde entram as manivelas
    eixo = [cilindro(0.11, 1.5, (Kx, 0, G), 'aco', rot=ROT_Y)]
    for s in (-1, 1):
        eixo.append(caixa((0.04, 0.22, 0.04), (Kx, s * 0.62, G + 0.11), 'aco'))
    juntar(eixo, 'eixo-lento', 'redutor')
    suavizar_tudo()


# ---------------------------------------------------------------- render

# Orçamento de tamanho: o clay sai com qualidade WebP menor (o detalhe continua com a da base, 78).
_cfg_base = revantis3d._render_cfg


def _cfg(px, amostras):
    _cfg_base(px, amostras)
    bpy.context.scene.render.image_settings.quality = int(OPC.get('q', 58 if px <= 512 else 64))


revantis3d._render_cfg = _cfg

# Sem salvar o .blend (modo teste) a matriz da câmera recém-criada ainda não foi avaliada quando o
# enquadramento roda: atualiza a cena antes, senão o recorte sai deslocado.
_enq_base = revantis3d._enquadrar


def _enq(cam, margem=1.08):
    bpy.context.view_layer.update()
    _enq_base(cam, margem)


revantis3d._enquadrar = _enq

if TESTE:
    revantis3d.SAIDA = OPC.get('saida', revantis3d.SAIDA)
    CFG = dict(tamanhos=(int(OPC.get('px', 512)),), amostras=int(OPC.get('amostras', 24)), blend=False)
else:
    CFG = dict(tamanhos=tuple(int(p) for p in OPC.get('px', '512,1024').split(',')), amostras=int(OPC.get('amostras', 64)))

so = OPC.get('so', 'tudo')
if so == 'debug':  # lista as peças perto do poço, sem renderizar
    limpar()
    montar_unidade()
    bpy.context.view_layer.update()
    for o in bpy.data.objects:
        if o.type != 'MESH':
            continue
        cs = [o.matrix_world @ Vector(c) for c in o.bound_box]
        lo = [min(c[i] for c in cs) for i in range(3)]
        hi = [max(c[i] for c in cs) for i in range(3)]
        print('DBG %-22s %-12s x[%.2f %.2f] y[%.2f %.2f] z[%.2f %.2f]' % (o.name, o.get('grupo'), lo[0], hi[0], lo[1], hi[1], lo[2], hi[2]))
if so in ('tudo', 'ub'):
    limpar()
    montar_unidade()
    VARIANTES = {
        'externo': None,
        'motor-redutor': lambda: destacar(grupo('motor') + grupo('redutor')),
    }
    if 'var' in OPC:  # teste de uma variante só
        VARIANTES = {k: v for k, v in VARIANTES.items() if k == OPC['var']}
    renderizar('unidade-bombeio', variantes=VARIANTES, azimute=AZIMUTE, sombra=OPC.get('sombra', '1') == '1', **CFG)
if so in ('tudo', 'mr'):
    limpar()
    montar_motor_redutor()
    renderizar('motor-redutor', azimute=float(OPC.get('az_mr', 45)), detalhe=[''], **CFG)
