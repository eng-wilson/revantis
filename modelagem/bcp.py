"""
Bombeio por cavidades progressivas (BCP / PCP), configuração convencional acionada pela superfície.

Superfície: cabeça de poço (cabeça do revestimento com saída lateral do anular, cabeça de produção e tê de
fluxo com a saída lateral da produção), sistema de vedação da haste (stuffing box) na janela do cabeçote,
cabeçote de acionamento vertical com motor elétrico vertical ao lado, transmissão por polias e correias sob o
protetor de correia, grampo da haste polida e haste polida. BCP não tem cavalo de pau, viga nem contrapeso.

Subsolo (esquemático e fora de escala, profundidade comprimida com uma quebra entre os dois blocos):
revestimento cimentado, coluna de produção, coluna de hastes rotativas e, na base, a bomba: estator fixo
(camisa com elastômero de cavidade helicoidal dupla, passo do estator = 2 x passo do rotor) e rotor metálico de
hélice simples (seção circular excêntrica girando ao longo do eixo). Abaixo da bomba: sub do pino de parada
(tag bar) e âncora de torque; canhoneados no reservatório. Seta curva em carbono indica a rotação das hastes.

Tudo que gira é aço (haste polida, hastes, rotor); o que é fixo é clay/carbono.

Assets: bcp (externo, acionamento, corte, transparencia, rotor) e bcp-bomba (corte, rotor).
Rodar: blender -b --factory-startup -P modelagem/bcp.py [-- rapido] [bcp|bomba]
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from revantis3d import *  # noqa: E402,F403
import revantis3d as R  # noqa: E402

import bpy  # noqa: E402
import bmesh  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
RAPIDO = 'rapido' in ARGS
QUAIS = [a for a in ARGS if a in ('bcp', 'bomba', 'cena')] or ['bcp', 'bomba']
RENDER = dict(tamanhos=(512,), amostras=24) if RAPIDO else {}

W = Vector((1, 1, 0)).normalized()        # direita da tela (câmera em azimute 45°)
FRENTE = Vector((1, -1, 0)).normalized()  # horizontal, em direção à câmera
ALFA = 0.22                               # transparência seletiva da coluna e do estator


# ---------------------------------------------------------------- helpers de malha (só deste script)

def arestas_vivas(o, graus=40):
    """Sombreamento suave com arestas vivas acima do ângulo (tampas de cilindro, faces de corte, flanges)."""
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


def torno(perfil, pos=(0, 0, 0), mat='aco', nome='torno', lados=48, grupo=None, fase=0.0):
    """Sólido de revolução em torno de Z: perfil fechado de pontos (r, z); r = 0 vira polo no eixo."""
    px, py, pz = pos
    verts, faces, aneis = [], [], []
    for r, z in perfil:
        if r < 1e-6:
            aneis.append([len(verts)])
            verts.append((px, py, pz + z))
        else:
            anel = []
            for j in range(lados):
                t = 2 * math.pi * j / lados + fase
                anel.append(len(verts))
                verts.append((px + r * math.cos(t), py + r * math.sin(t), pz + z))
            aneis.append(anel)
    n = len(aneis)
    for i in range(n):
        a, b = aneis[i], aneis[(i + 1) % n]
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


def prisma(pontos, z0, z1, mat='clay', nome='prisma', grupo=None):
    """Prisma vertical de um contorno convexo (x, y) entre z0 e z1."""
    n = len(pontos)
    verts = [(x, y, z0) for x, y in pontos] + [(x, y, z1) for x, y in pontos]
    faces = [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    faces += [tuple(range(n)), tuple(range(n, 2 * n))]
    return malha(verts, faces, mat, nome, grupo)


def contorno(c1, r1, c2, r2, seg=40):
    """Contorno de duas polias (correia aberta / protetor de correia): arcos externos + tangentes."""
    c1, c2 = Vector(c1[:2]), Vector(c2[:2])
    d = (c2 - c1).length
    u = (c2 - c1) / d
    fu = math.atan2(u.y, u.x)
    b = math.asin((r1 - r2) / d)
    pts = []
    for c, r, a0, a1 in ((c1, r1, fu + math.pi / 2 + b, fu + 3 * math.pi / 2 - b),
                         (c2, r2, fu - math.pi / 2 - b, fu + math.pi / 2 + b)):
        for i in range(seg + 1):
            t = a0 + (a1 - a0) * i / seg
            pts.append((c.x + r * math.cos(t), c.y + r * math.sin(t)))
    return pts


def tubo_caminho(pts, r, mat='carbono', nome='tubo', fechado=False, lados=14, grupo=None):
    """Varre um círculo de raio r ao longo de uma polilinha (transporte paralelo do referencial)."""
    pts = [Vector(p) for p in pts]
    n = len(pts)
    tans = []
    for i in range(n):
        t = (pts[(i + 1) % n] - pts[i - 1]) if fechado else (pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)])
        tans.append(t.normalized())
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
    for i in range(n if fechado else n - 1):
        k = (i + 1) % n
        for j in range(lados):
            faces.append((i * lados + j, i * lados + (j + 1) % lados, k * lados + (j + 1) % lados, k * lados + j))
    if not fechado:
        faces += [tuple(range(lados)), tuple(range((n - 1) * lados, n * lados))]
    return malha(verts, faces, mat, nome, grupo)


def seta_rotacao(raio, r_tubo, graus=(35, 315), mat='carbono', nome='seta-rotacao', seg=64):
    """Seta curva em volta do eixo Z da origem, no sentido horário visto de cima (rotação da coluna de hastes)."""
    a0, a1 = map(math.radians, graus)
    angs = [a1 - (a1 - a0) * i / seg for i in range(seg + 1)]  # ângulo decrescente = horário visto de +Z
    pts = [Vector((raio * math.cos(a), raio * math.sin(a), 0)) for a in angs]
    arco = tubo_caminho(pts, r_tubo, mat, nome, lados=12)
    tang = (pts[-1] - pts[-2]).normalized()
    comp = r_tubo * 5.5
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=r_tubo * 2.7, radius2=0, depth=comp,
                                    location=pts[-1] + tang * comp / 2)
    cab = R._ativo()
    cab.rotation_mode = 'QUATERNION'
    cab.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(tang)
    R._por(cab, mat)
    o = juntar([arco, cab], nome)
    return arestas_vivas(o)


def assentar(o):
    """Aplica a transformação do objeto na malha (para cortes, duplicatas e enquadramento consistentes)."""
    o.data.transform(o.matrix_world)
    o.matrix_world = Matrix.Identity(4)
    return o


def duplicar(o, sufixo='.corte'):
    d = o.copy()
    d.data = o.data.copy()
    d.name = o.name + sufixo
    bpy.context.collection.objects.link(d)
    return d


def corte_quadrante(o, tam=40.0):
    """Corte do diorama: remove o quadrante x > 0, y < 0 (o canto virado para a câmera), por toda a altura."""
    bpy.ops.mesh.primitive_cube_add(size=tam, location=(tam / 2, -tam / 2, 0))
    subtrair(o, R._ativo())
    return arestas_vivas(o)


# ---------------------------------------------------------------- geometria da bomba (Moineau 1:2)

def _alfa(z, zref, passo, gama):
    """Ângulo da fenda do estator na cota z: gira 360° a cada passo do estator (= 2 passos do rotor)."""
    return gama + math.pi * (z - zref) / passo


def _raio_fenda(phi, a, r):
    """Distância do centro até a borda da fenda (dois semicírculos de raio r com centros em ±a), na direção phi."""
    c, s = abs(math.cos(phi)), abs(math.sin(phi))
    if s < 1e-9:
        return a + r
    p1 = r / s
    if p1 * c <= a:
        return p1
    return a * c + math.sqrt(max(r * r - a * a * s * s, 0.0))


def rotor_helicoidal(z0, z1, r, e, passo, gama=0.0, zref=0.0, lados=40, por_passo=44, mat='aco', nome='rotor', grupo='rotor'):
    """Rotor de hélice simples: em cada cota, círculo de raio r cujo centro gira com excentricidade e em torno do
    eixo do rotor (deslocado e do eixo do estator na direção gama). Passo do rotor = passo."""
    n = max(2, int(abs(z1 - z0) / passo * por_passo) + 2)
    ax, ay = e * math.cos(gama), e * math.sin(gama)
    verts, faces = [], []
    for i in range(n):
        z = z0 + (z1 - z0) * i / (n - 1)
        a = 2 * _alfa(z, zref, passo, gama) - gama
        cx, cy = ax + e * math.cos(a), ay + e * math.sin(a)
        for j in range(lados):
            t = 2 * math.pi * j / lados
            verts.append((cx + r * math.cos(t), cy + r * math.sin(t), z))
    for i in range(n - 1):
        for j in range(lados):
            a, b = i * lados + j, i * lados + (j + 1) % lados
            faces.append((a, b, b + lados, a + lados))
    faces += [tuple(range(lados)), tuple(range((n - 1) * lados, n * lados))]
    return malha(verts, faces, mat, nome, grupo)


def elastomero_estator(z0, z1, r_ext, r, e, passo, gama=0.0, zref=0.0, lados=96, por_passo=44, mat='carbono',
                       nome='elastomero', grupo='estator'):
    """Elastômero do estator: tubo de raio externo r_ext com cavidade de hélice dupla (fenda de largura 2r e
    centros dos semicírculos a ±2e) girando 360° a cada 2 passos do rotor."""
    n = max(2, int(abs(z1 - z0) / passo * por_passo) + 2)
    verts = []
    for i in range(n):
        z = z0 + (z1 - z0) * i / (n - 1)
        for j in range(lados):
            t = 2 * math.pi * j / lados
            verts.append((r_ext * math.cos(t), r_ext * math.sin(t), z))
    for i in range(n):
        z = z0 + (z1 - z0) * i / (n - 1)
        al = _alfa(z, zref, passo, gama)
        for j in range(lados):
            t = 2 * math.pi * j / lados
            p = _raio_fenda(t - al, 2 * e, r)
            verts.append((p * math.cos(t), p * math.sin(t), z))
    ext = lambda i, j: i * lados + j % lados  # noqa: E731
    inn = lambda i, j: n * lados + i * lados + j % lados  # noqa: E731
    faces = []
    for i in range(n - 1):
        for j in range(lados):
            faces.append((ext(i, j), ext(i, j + 1), ext(i + 1, j + 1), ext(i + 1, j)))
            faces.append((inn(i, j), inn(i + 1, j), inn(i + 1, j + 1), inn(i, j + 1)))
    for i in (0, n - 1):
        for j in range(lados):
            faces.append((ext(i, j), inn(i, j), inn(i, j + 1), ext(i, j + 1)))
    return malha(verts, faces, mat, nome, grupo)


# ---------------------------------------------------------------- estados das variantes

PARES = []  # (objeto inteiro, duplicata cortada, tipo: 'solo' | 'coluna' | 'protetor')


def limpar_slots(o):
    """Tira slots vazios (sobras de booleano/junção) e manda as faces deles para o primeiro material válido."""
    mats = list(o.data.materials)
    if all(m is not None for m in mats):
        return
    validos = [m for m in mats if m is not None]
    novo = [validos.index(m) if m is not None else 0 for m in mats]
    for p in o.data.polygons:
        p.material_index = novo[p.material_index] if p.material_index < len(novo) else 0
    o.data.materials.clear()
    for m in validos:
        o.data.materials.append(m)


def guardar_materiais():
    for o in bpy.data.objects:
        if o.type == 'MESH':
            limpar_slots(o)
            o['mats'] = [m.name for m in o.data.materials]


def estado(cortado=False, transp=False, vermelho=()):
    for o in bpy.data.objects:
        if o.type == 'MESH' and 'mats' in o:
            o.data.materials.clear()
            for n in o['mats']:
                o.data.materials.append(bpy.data.materials[n])
    for a, b, tipo in PARES:
        usa_corte = cortado and not (transp and tipo == 'coluna')
        a.hide_render = a.hide_viewport = usa_corte
        b.hide_render = b.hide_viewport = not usa_corte
        if transp and tipo == 'coluna':
            transparente([a], ALFA)
    if vermelho:
        destacar(list(vermelho))


# ---------------------------------------------------------------- BCP completo

PLANTA = 2.4
R_POCO = 0.27              # parede do poço (por fora do cimento)
R_REV, R_REV_I = 0.23, 0.21  # revestimento
R_COL, R_COL_I = 0.105, 0.088  # coluna de produção
R_HASTE = 0.024
CAMADAS = [  # (topo, base, material) - estratos esquemáticos; quebra entre -1,20 e -1,45
    (0.00, -0.06, 'concreto'),
    (-0.06, -0.45, ESTRATOS[0]),
    (-0.45, -0.85, ESTRATOS[1]),
    (-0.85, -1.20, ESTRATOS[3]),
    (-1.45, -2.00, ESTRATOS[3]),
    (-2.00, -2.70, ESTRATOS[1]),
    (-2.70, -3.45, ESTRATOS[0]),
    (-3.45, -4.00, ESTRATOS[2]),  # reservatório
    (-4.00, -4.20, ESTRATOS[4]),
]
Z_FUNDO = -4.20
# bomba
Z_EST_TOPO, L_EST = -1.97, 1.40
R_EST, R_ELA = 0.16, 0.146
R_ROT, EXC, PASSO = 0.052, 0.026, 0.28
GAMA = -math.pi / 4  # rotor deslocado para o lado da câmera


def montar_bcp():
    limpar()
    PARES.clear()
    cortaveis = []   # (objeto, tipo)
    M = -W * 0.58    # eixo do motor
    MX, MY = M.x, M.y

    # ---- solo em dois blocos (quebra de profundidade) com furo do poço
    for zt, zb, mat in CAMADAS:
        c = caixa((PLANTA, PLANTA, zt - zb), (0, 0, (zt + zb) / 2), mat, 'estrato', chanfro=0.006, grupo='solo')
        subtrair(c, cilindro(R_POCO, (zt - zb) + 0.2, (0, 0, (zt + zb) / 2), None, lados=64))
        cortaveis.append((c, 'solo'))
    for zt, zb in ((0.0, -1.20), (-1.45, Z_FUNDO)):
        cortaveis.append((tubo(R_POCO - 0.001, R_REV + 0.0005, zt - zb, (0, 0, (zt + zb) / 2), 'concreto', 'cimento',
                               lados=64, grupo='solo'), 'solo'))
    cortaveis.append((tubo(R_REV, R_REV_I, -Z_FUNDO, (0, 0, Z_FUNDO / 2), 'aco', 'revestimento', lados=64,
                           grupo='revestimento'), 'solo'))
    # canhoneados no reservatório (túneis escuros atravessando o revestimento)
    furos = []
    for k, z in enumerate((-3.62, -3.76, -3.90)):
        for ang in (0, 90, 180, 270):
            t = math.radians(ang + (0 if k % 2 == 0 else 0))
            d = Vector((math.cos(t), math.sin(t), 0))
            furos.append(cano(d * 0.205 + Vector((0, 0, z)), d * 0.62 + Vector((0, 0, z)), 0.022, 'carbono', lados=16))
    cortaveis.append((juntar(furos, 'canhoneados', 'solo'), 'solo'))

    # ---- coluna de produção (fixa): tubos, luvas, redução, estator, sub do pino de parada, âncora de torque
    col = []
    col.append(tubo(R_COL, R_COL_I, 0.36 + 1.85, (0, 0, (0.36 - 1.85) / 2), 'clay', 'coluna-producao', grupo='coluna'))
    for z in (-0.62, -1.33):
        col.append(tubo(R_COL + 0.017, R_COL_I, 0.1, (0, 0, z), 'clay', 'luva-coluna', grupo='coluna'))
    col.append(torno([(R_COL_I, -1.85), (R_COL, -1.85), (R_COL, -1.875), (R_EST, -1.93), (R_EST, -1.97),
                      (R_ELA, -1.97), (R_ELA, -1.95), (R_COL_I, -1.90)], mat='clay', nome='reducao', grupo='coluna'))
    z_est_base = Z_EST_TOPO - L_EST
    col.append(tubo(R_EST, R_ELA + 0.0005, L_EST, (0, 0, Z_EST_TOPO - L_EST / 2), 'clay', 'estator-camisa',
                    lados=64, grupo='estator'))
    col.append(elastomero_estator(Z_EST_TOPO - 0.01, z_est_base + 0.01, R_ELA, R_ROT, EXC, PASSO, GAMA,
                                  zref=Z_EST_TOPO))
    col.append(torno([(R_COL_I, z_est_base), (R_EST, z_est_base), (R_EST, z_est_base - 0.03),
                      (R_COL, z_est_base - 0.08), (R_COL, z_est_base - 0.26), (R_COL_I, z_est_base - 0.26)],
                     mat='clay', nome='sub-pino-parada', grupo='coluna'))
    zp = z_est_base - 0.16
    col.append(cano(-W * (R_COL_I + 0.004) + Vector((0, 0, zp)), W * (R_COL_I + 0.004) + Vector((0, 0, zp)),
                    0.017, 'clay', 'pino-parada', grupo='coluna'))
    za = z_est_base - 0.26
    anc = [torno([(R_COL_I, za), (0.13, za - 0.02), (0.13, za - 0.24), (R_COL_I, za - 0.26)], mat='clay')]
    for ang in (90, 210, 330):
        t = math.radians(ang)
        anc.append(caixa((0.075, 0.055, 0.15), (math.cos(t) * 0.17, math.sin(t) * 0.17, za - 0.13), 'clay',
                         chanfro=0.006, rot=(0, 0, t)))
    col.append(juntar(anc, 'ancora-torque', 'coluna'))
    col.append(tubo(R_COL, R_COL_I, 0.1, (0, 0, za - 0.31), 'clay', 'cauda', grupo='coluna'))
    for o in col:
        cortaveis.append((o, 'coluna'))

    # ---- coluna de hastes rotativa (aço, inteira) e rotor
    hastes = [cano((0, 0, 0.62), (0, 0, -1.76), R_HASTE, 'aco', lados=24)]
    for z in (0.60, -0.10, -0.75, -1.33, -1.78):
        hastes.append(cilindro(0.04, 0.09, (0, 0, z), 'aco', lados=24))
    juntar(hastes, 'coluna-hastes', 'hastes')
    z_rot_topo = Z_EST_TOPO + 0.05
    rotor_helicoidal(z_rot_topo, z_est_base + 0.13, R_ROT * 0.985, EXC, PASSO, GAMA, zref=Z_EST_TOPO)
    eixo_rot = Vector((EXC * math.cos(GAMA), EXC * math.sin(GAMA), 0))
    juntar([cano(eixo_rot + Vector((0, 0, z_rot_topo - 0.01)), Vector((0, 0, -1.76)), 0.03, 'aco', lados=24)],
           'cabeca-rotor', 'rotor')

    # ---- cabeça de poço
    cab = [
        cilindro(0.27, 0.16, (0, 0, 0.08), 'aco', lados=64),
        flange(0.32, 0.05, (0, 0, 0.185), 'aco', parafusos=12),
        flange(0.32, 0.05, (0, 0, 0.235), 'aco', parafusos=12),
        cilindro(0.2, 0.12, (0, 0, 0.32), 'aco', lados=64),
        flange(0.25, 0.045, (0, 0, 0.402), 'aco', parafusos=10),
        flange(0.25, 0.045, (0, 0, 0.447), 'aco', parafusos=10),
        cilindro(0.12, 0.26, (0, 0, 0.6), 'aco', lados=48),
        flange(0.22, 0.045, (0, 0, 0.752), 'aco', parafusos=8),
        # saída lateral da produção (+Y): carretel, flange, válvula e linha até a borda do bloco
        cano((0, 0, 0.6), (0, 0.33, 0.6), 0.075, 'aco'),
        flange(0.13, 0.04, (0, 0.33, 0.6), 'aco', rot=(math.pi / 2, 0, 0), parafusos=8),
        valvula_gaveta((0, 0.47, 0.6), r=0.06, eixo='y'),
        cano((0, 0.57, 0.6), (0, PLANTA / 2, 0.6), 0.075, 'aco'),
        # saída lateral do anular na cabeça do revestimento (-X), com válvula
        cano((0, 0, 0.085), (-0.37, 0, 0.085), 0.045, 'aco'),
        valvula_gaveta((-0.47, 0, 0.085), r=0.042, eixo='x'),
        flange(0.085, 0.03, (-0.56, 0, 0.085), 'aco', rot=(0, math.pi / 2, 0), parafusos=6),
    ]
    juntar(cab, 'cabeca-poco', 'cabeca')
    juntar([cano((0, 0.98, 0), (0, 0.98, 0.52), 0.028, 'carbono', lados=16),
            caixa((0.2, 0.07, 0.03), (0, 0.98, 0.51), 'carbono', chanfro=0.005)], 'suporte-linha', 'cabeca')

    # ---- vedação da haste (stuffing box) na janela do cabeçote
    juntar([torno([(0, 0.81), (0.15, 0.81), (0.15, 0.845), (0.095, 0.845), (0.095, 0.93), (0, 0.93)], mat='aco'),
            torno([(0, 0.93), (0.118, 0.93), (0.118, 0.985), (0, 0.985)], mat='aco', lados=6)],
           'stuffing-box', 'vedacao')
    cano((0, 0, 0.62), (0, 0, 2.06), 0.026, 'aco', 'haste-polida', lados=24, grupo='hastes')

    # ---- cabeçote de acionamento: base, janelas, carcaça do mancal, placa do motor, protetor de correia
    ac = [cilindro(0.21, 0.04, (0, 0, 0.79), 'carbono', lados=64)]
    for s in (-1, 1):
        ac.append(caixa((0.035, 0.17, 0.30), W * s * 0.18 + Vector((0, 0, 0.96)), 'carbono', chanfro=0.006,
                        rot=(0, 0, math.pi / 4)))
    ac.append(torno([(0, 1.11), (0.215, 1.11), (0.215, 1.15), (0.16, 1.15), (0.16, 1.39), (0.215, 1.40),
                     (0.215, 1.48), (0, 1.48)], mat='carbono', lados=64))
    juntar(ac, 'cabecote', 'acionamento')
    prisma(contorno((0, 0), 0.265, M, 0.16), 1.48, 1.515, 'carbono', 'placa-motor', 'acionamento')
    prot = prisma(contorno((0, 0), 0.25, M, 0.14), 1.515, 1.665, 'clay', 'protetor-correia', 'acionamento')
    subtrair(prot, prisma(contorno((0, 0), 0.236, M, 0.126), 1.49, 1.651, None))
    arestas_vivas(prot)
    # polias e correias (visíveis no corte do protetor)
    def polia(c, r, nome):
        g = [(r, 1.530), (r, 1.545)]
        for zc in (1.555, 1.575, 1.595):
            g += [(r - 0.014, zc), (r, zc + 0.01)]
        g += [(r, 1.62), (0.03, 1.62), (0.03, 1.53)]
        return torno(g, (c[0], c[1], 0), 'aco', nome, lados=48, grupo='transmissao')
    polia((0, 0), 0.20, 'polia-movida')
    polia((MX, MY), 0.085, 'polia-motora')
    correias = []
    for zc in (1.555, 1.575, 1.595):
        pts = [(x, y, zc) for x, y in contorno((0, 0), 0.196, M, 0.081, seg=36)]
        correias.append(tubo_caminho(pts, 0.0085, 'carbono', fechado=True, lados=10))
    juntar(correias, 'correias', 'transmissao')
    # topo do eixo oco, grampo da haste polida
    cilindro(0.07, 0.05, (0, 0, 1.69), 'carbono', 'eixo-oco', lados=48, grupo='acionamento')
    caixa((0.17, 0.085, 0.07), (0, 0, 1.75), 'aco', 'grampo-haste', chanfro=0.01, rot=(0, 0, math.pi / 4))
    # motor elétrico vertical, eixo para cima, pendurado na placa do motor
    mot = [cilindro(0.155, 0.04, (MX, MY, 1.46), 'aco', lados=48),
           torno([(0, 0.88), (0.10, 0.885), (0.125, 0.91), (0.125, 0.985), (0.13, 0.985), (0.13, 1.44), (0, 1.44)],
                 (MX, MY, 0), 'aco', lados=48)]
    for k in range(20):
        t = 2 * math.pi * k / 20
        mot.append(caixa((0.03, 0.011, 0.40), (MX + math.cos(t) * 0.138, MY + math.sin(t) * 0.138, 1.21), 'aco',
                         rot=(0, 0, t)))
    cx = M + FRENTE * 0.175
    mot.append(caixa((0.08, 0.12, 0.13), (cx.x, cx.y, 1.30), 'aco', chanfro=0.008, rot=(0, 0, -math.pi / 4)))
    juntar(mot, 'motor', 'acionamento')

    # ---- seta de rotação em volta da haste polida
    s = seta_rotacao(0.13, 0.015)
    s.location = (0, 0, 1.93)
    assentar(s)

    # ---- assentar, sombrear, guardar materiais e preparar as duplicatas cortadas
    for o in list(bpy.data.objects):
        if o.type == 'MESH':
            assentar(o)
            arestas_vivas(o)
    guardar_materiais()
    for o, tipo in cortaveis:
        PARES.append((o, corte_quadrante(duplicar(o)), tipo))
    d = duplicar(prot)
    corte([d], normal=tuple(FRENTE), ponto=(0, 0, 0))
    PARES.append((prot, arestas_vivas(d), 'protetor'))


def render_bcp():
    montar_bcp()
    renderizar('bcp', variantes={
        'externo': lambda: estado(),
        'acionamento': lambda: estado(vermelho=grupo('acionamento')),
        'corte': lambda: estado(cortado=True),
        'transparencia': lambda: estado(cortado=True, transp=True),
        'rotor': lambda: estado(cortado=True, vermelho=grupo('rotor')),
    }, **RENDER)


# ---------------------------------------------------------------- bomba ampliada (rotor e estator)

def montar_bomba():
    limpar()
    PARES.clear()
    L, RH, REL = 2.4, 0.30, 0.276
    r, e, passo, gama = 0.10, 0.05, 0.60, -math.pi / 4
    zt, zb = L / 2, -L / 2
    camisa = juntar([tubo(RH, REL + 0.0005, L, (0, 0, 0), 'clay', lados=96),
                     tubo(RH * 1.07, REL + 0.0005, 0.14, (0, 0, zt - 0.07), 'clay', lados=96),
                     tubo(RH * 1.07, REL + 0.0005, 0.14, (0, 0, zb + 0.07), 'clay', lados=96)],
                    'estator-camisa', 'estator')
    ela = elastomero_estator(zt - 0.002, zb + 0.002, REL, r, e, passo, gama, zref=zt, lados=128, por_passo=56)
    z_rt = zt + 0.10
    rotor_helicoidal(z_rt, zb + 0.10, r * 0.985, e, passo, gama, zref=zt, lados=56, por_passo=56)
    ax = Vector((e * math.cos(gama), e * math.sin(gama), 0))
    juntar([torno([(0, z_rt - 0.02), (0.07, z_rt - 0.02), (0.07, z_rt + 0.12), (0.095, z_rt + 0.12),
                   (0.095, z_rt + 0.22), (0.065, z_rt + 0.22), (0.065, z_rt + 0.36), (0.05, z_rt + 0.38), (0, z_rt + 0.38)],
                  (ax.x, ax.y, 0), 'aco', lados=48)], 'cabeca-rotor', 'rotor')
    sx = seta_rotacao(0.2, 0.022)
    sx.location = (ax.x, ax.y, z_rt + 0.29)
    assentar(sx)
    # deita a bomba: eixo Z -> -X (cabeça do rotor no alto à esquerda da imagem)
    giro = Matrix.Rotation(-math.pi / 2, 4, 'Y')
    for o in list(bpy.data.objects):
        if o.type == 'MESH':
            assentar(o)
            o.data.transform(giro)
            arestas_vivas(o)
    # meia seção: remove a metade de cima e da frente (plano pelo eixo, virado para a câmera)
    corte([camisa, ela], normal=(0, -1, 1), ponto=(0, 0, 0))
    arestas_vivas(camisa)
    arestas_vivas(ela)
    guardar_materiais()


def render_bomba():
    montar_bomba()
    renderizar('bcp-bomba', variantes={
        'corte': lambda: estado(),
        'rotor': lambda: estado(vermelho=grupo('rotor')),
    }, **RENDER)


# ---------------------------------------------------------------- equipamento para a cena do simulador

def render_cena():
    """Só o que fica acima do chão (cabeça do poço, cabeçote, motor), sem solo nem seta: é o que a cena do
    simulador da ficha (src/features/well/CenaMetodo.tsx) assenta sobre o revestimento da renderização base.
    A câmera segue a elevação daquela renderização (~31°). Imprime o ponto de apoio (boca do poço) em px."""
    from bpy_extras.object_utils import world_to_camera_view
    montar_bcp()

    def prep():
        estado()
        cena = bpy.context.scene
        for o in list(bpy.data.objects):
            if o.type != 'MESH' or o.hide_render:
                continue
            if o.get('grupo') == 'solo' or o.name.startswith('seta-rotacao'):
                o.hide_render = o.hide_viewport = True
                continue
            if min((o.matrix_world @ Vector(c)).z for c in o.bound_box) < -0.001:
                corte([o], normal=(0, 0, -1), ponto=(0, 0, 0))
        cam = cena.camera
        el, az = math.radians(31.0), math.radians(45.0)
        d = (cam.location - Vector((0, 0, 0))).length
        cam.location = Vector((math.cos(el) * math.sin(az) * d, -math.cos(el) * math.cos(az) * d, math.sin(el) * d))
        cam.rotation_euler = (math.radians(90) - el, 0, az)
        bpy.context.view_layer.update()

    renderizar('bcp-cena', variantes={'': prep}, tamanhos=(1024,), sombra=False, amostras=48, detalhe=[])
    cena = bpy.context.scene
    co = world_to_camera_view(cena, cena.camera, Vector((0, 0, 0)))
    print('APOIO', round(co.x * 1024, 1), round((1 - co.y) * 1024, 1), 'M_POR_PX', round(cena.camera.data.ortho_scale / 1024, 5))


if 'cena' in QUAIS:
    render_cena()
if 'bcp' in QUAIS:
    render_bcp()
if 'bomba' in QUAIS:
    render_bomba()
