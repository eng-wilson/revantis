"""
Separador trifásico horizontal (óleo, água produzida e gás).

Representação conceitual de uma facilidade de produção terrestre: não corresponde à infraestrutura
de um poço individual. Corpo cilíndrico horizontal com tampos elípticos 2:1, duas selas sobre
pedestais e base de concreto, bocal de entrada multifásica num tampo, saída de gás no topo, saídas
de água e de óleo no fundo (cada uma com válvula), visor de nível e manômetro.

No corte longitudinal (esquemático, fora de escala): defletor de entrada, seção de separação
gravitacional (água embaixo, óleo acima, gás no topo), vertedouro que transborda o óleo para a
câmara de óleo e extrator de névoa sob a saída de gás. Os níveis são ilustrativos.

Variantes: externo, corte, agua (corte + destaque na fase e na saída de água),
oleo (corte + destaque na fase e na saída de óleo).

Rodar (da raiz do repositório):
  "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup -P modelagem/separador.py
  ... -- rapido      (só 512 px, menos amostras, para iterar)
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from revantis3d import *  # noqa: E402,F403
from revantis3d import _por, _ativo  # noqa: E402

import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402

ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
RAPIDO = 'rapido' in ARGS

PI = math.pi
ROT = {'x': (0, PI / 2, 0), 'y': (PI / 2, 0, 0), 'z': (0, 0, 0)}

# ---------------------------------------------------------------- dimensões (m, aproximadas)
R = 0.90          # raio externo do casco
ESP = 0.035       # espessura de parede (exagerada para ler no corte)
LT = 6.0          # comprimento entre linhas de tangência
XT = LT / 2
C = 1.75          # cota do eixo do vaso
RI = R - ESP      # raio interno
FUNDO_I = C - RI  # fundo interno
X_VERT = 1.55     # vertedouro (placa de nível)
X_AGUA = 0.75     # saída de água (antes do vertedouro)
X_OLEO = 2.65     # saída de óleo (câmara de óleo)
X_GAS = 2.45      # saída de gás (topo, sobre o extrator de névoa)
SELAS = (-2.1, 2.1)

# níveis esquemáticos (cota absoluta)
N_AGUA = C - 0.24         # interface água/óleo na seção de separação
N_VERT = C + 0.14         # crista do vertedouro
N_OLEO = N_VERT + 0.03    # óleo na seção de separação (transbordando a crista)
N_CAMARA = C - 0.32       # óleo na câmara de óleo


# ---------------------------------------------------------------- helpers deste equipamento

def revolver(perfil, lados=72, mat='clay', nome=None, grupo=None):
    """Sólido de revolução em torno do eixo X a partir de [(x, r), ...] de polo a polo (r=0 nos polos)."""
    verts, faces, aneis = [], [], []
    for x, r in perfil:
        if r < 1e-6:
            aneis.append([len(verts)])
            verts.append((x, 0, C))
        else:
            anel = []
            for k in range(lados):
                t = 2 * PI * k / lados
                anel.append(len(verts))
                verts.append((x, r * math.cos(t), C + r * math.sin(t)))
            aneis.append(anel)
    for a, b in zip(aneis, aneis[1:]):
        if len(a) == 1:
            faces += [(a[0], b[(k + 1) % lados], b[k]) for k in range(lados)]
        elif len(b) == 1:
            faces += [(a[k], a[(k + 1) % lados], b[0]) for k in range(lados)]
        else:
            faces += [(a[k], a[(k + 1) % lados], b[(k + 1) % lados], b[k]) for k in range(lados)]
    me = bpy.data.meshes.new(nome or 'revolucao')
    me.from_pydata(verts, [], faces)
    me.update()
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(nome or 'revolucao', me)
    bpy.context.collection.objects.link(o)
    return _por(o, mat, nome, grupo)


def perfil_vaso(r, prof, n=18):
    """Contorno (x, r) de um vaso horizontal com tampos elípticos de profundidade prof, de polo a polo."""
    pts = []
    for i in range(n + 1):
        f = PI / 2 * i / n
        pts.append((-XT - prof * math.cos(f), r * math.sin(f)))
    for i in range(n, -1, -1):
        f = PI / 2 * i / n
        pts.append((XT + prof * math.cos(f), r * math.sin(f)))
    return pts


def linha(pontos, r, mat='aco', nome=None, grupo=None, rc=None):
    """Tubulação por uma polilinha, com curvas de raio rc nos cantos (curva com bevel convertida em malha)."""
    rc = rc or r * 2.2
    p = [Vector(q) for q in pontos]
    cam = [p[0]]
    for i in range(1, len(p) - 1):
        a, v, b = p[i - 1], p[i], p[i + 1]
        d1, d2 = (a - v).normalized(), (b - v).normalized()
        ang = d1.angle(d2)
        t = min(rc / math.tan(ang / 2), (a - v).length * 0.45, (b - v).length * 0.45)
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


def bocal(a, b, r, eixo, grupo=None, mat='clay'):
    """Bocal do vaso: pescoço de a (dentro do casco) até b, com flange em b."""
    a, b = Vector(a), Vector(b)
    pesc = tubo(r, r * 0.8, (b - a).length, (a + b) / 2, mat, rot=ROT[eixo], grupo=grupo)
    fl = flange(r * 1.75, 0.04, b, 'aco', rot=ROT[eixo], grupo=grupo)
    fl['grupo'] = grupo
    return [pesc, fl]


def furo(pos, r, eixo, h=0.5):
    return cilindro(r * 0.8, h, pos, None, rot=ROT[eixo])


def fatia(o, zmin=None, zmax=None, xmin=None, xmax=None):
    """Recorta um sólido por planos horizontais (z) e verticais (x)."""
    g = 50
    if zmax is not None:
        subtrair(o, caixa((g, g, g), (0, 0, zmax + g / 2), None))
    if zmin is not None:
        subtrair(o, caixa((g, g, g), (0, 0, zmin - g / 2), None))
    if xmax is not None:
        subtrair(o, caixa((g, g, g), (xmax + g / 2, 0, 0), None))
    if xmin is not None:
        subtrair(o, caixa((g, g, g), (xmin - g / 2, 0, 0), None))
    return o


ORIGINAL = {}


def pintar(objs, mat):
    for o in objs:
        ORIGINAL.setdefault(o.name, o.data.materials[0] if o.data.materials else None)
        o.data.materials.clear()
        o.data.materials.append(material(mat) if isinstance(mat, str) else mat)


def restaurar():
    for nome, m in ORIGINAL.items():
        o = bpy.data.objects.get(nome)
        if o and m:
            o.data.materials.clear()
            o.data.materials.append(m)
    ORIGINAL.clear()


# ---------------------------------------------------------------- montagem

limpar()

# Base de concreto e pedestais das selas
base_solo((9.6, 3.8, 0.25), (-0.2, 0, -0.125))
for sx in SELAS:
    caixa((0.7, 2.0, 0.35), (sx, 0, 0.175), 'concreto', 'pedestal', chanfro=0.02)

# Casco: sólido externo menos o interno (parede com espessura, para o corte)
casco = revolver(perfil_vaso(R, R / 2), mat='clay', nome='casco', grupo='casco')
interno = revolver(perfil_vaso(RI, R / 2 - ESP), mat=None, nome='interno')
subtrair(casco, interno)

# Selas: placa de desgaste (120°), alma com topo em arco, chapa de base e nervuras
for sx in SELAS:
    sela = tubo(R + 0.03, R - 0.002, 0.34, (sx, 0, C), 'carbono', rot=ROT['x'])
    subtrair(sela, caixa((2, 3, 3), (sx, 0, C - R * math.cos(math.radians(62)) + 1.5), None))
    arco = []
    for i in range(25):
        a = math.radians(-62 + 124 * i / 24)
        arco.append((R * math.sin(a), C - R * math.cos(a) + 0.01))
    alma = perfil([(-0.85, 0.39), (0.85, 0.39), (0.85, arco[-1][1])] + arco[::-1] + [(-0.85, arco[0][1])],
                  0.05, (sx, 0, 0), 'carbono', plano='yz')
    chapa = caixa((0.40, 1.85, 0.04), (sx, 0, 0.37), 'carbono')
    nerv = []
    for y in (-0.55, 0.0, 0.55):
        topo = C - math.sqrt(R ** 2 - y ** 2)
        nerv.append(caixa((0.32, 0.03, topo - 0.39), (sx, y, (topo + 0.39) / 2), 'carbono'))
    juntar([sela, alma, chapa] + nerv, 'sela')

# Bocais (pescoços furam o casco para o corte mostrar a passagem)
Z_ENT = C + 0.36
x_tampo = -XT - (R / 2) * math.sqrt(1 - ((Z_ENT - C) / R) ** 2)
bocais = {
    'entrada': ((x_tampo + 0.25, 0, Z_ENT), (-3.80, 0, Z_ENT), 0.10, 'x'),
    'gas': ((X_GAS, 0, C + R - 0.2), (X_GAS, 0, C + R + 0.26), 0.08, 'z'),
    'agua': ((X_AGUA, 0, C - R + 0.2), (X_AGUA, 0, C - R - 0.22), 0.065, 'z'),
    'oleo': ((X_OLEO, 0, C - R + 0.2), (X_OLEO, 0, C - R - 0.22), 0.065, 'z'),
}
for nome, (a, b, r, eixo) in bocais.items():
    subtrair(casco, furo(a, r, eixo, 0.6))
    for o in bocal(a, b, r, eixo, grupo='saida-' + nome):
        o.name = 'bocal-' + nome

# Linha de entrada multifásica (vem de fora da base) com válvula
linha([(-3.80, 0, Z_ENT), (-4.55, 0, Z_ENT), (-4.55, 0, 0.45), (-4.95, 0, 0.45)], 0.10, nome='linha-entrada')
valvula_gaveta((-4.12, 0, Z_ENT), r=0.10, eixo='x', nome='valvula-entrada')
flange(0.175, 0.04, (-4.95, 0, 0.45), rot=ROT['x'])

# Saída de gás: sobe, segue para a ponta e desce até a borda da base
ZG = C + R + 0.26
linha([(X_GAS, 0, ZG), (X_GAS, 0, ZG + 0.22), (4.05, 0, ZG + 0.22), (4.05, 0, 0.45), (4.55, 0, 0.45)], 0.08,
      nome='linha-gas', grupo='saida-gas')
valvula_gaveta((3.30, 0, ZG + 0.22), r=0.08, eixo='x', nome='valvula-gas', grupo='saida-gas')
flange(0.14, 0.04, (4.55, 0, 0.45), rot=ROT['x'], grupo='saida-gas')

# Saídas de água e de óleo: descem e seguem para a frente da base, cada uma com válvula
for nome, x in (('agua', X_AGUA), ('oleo', X_OLEO)):
    z0 = C - R - 0.22
    linha([(x, 0, z0), (x, 0, 0.42), (x, -1.85, 0.42)], 0.065, nome='linha-' + nome, grupo='saida-' + nome)
    valvula_gaveta((x, -1.28, 0.42), r=0.065, eixo='y', nome='valvula-' + nome, grupo='saida-' + nome)
    flange(0.115, 0.04, (x, -1.85, 0.42), rot=ROT['y'], grupo='saida-' + nome)

# Visor de nível (lateral da frente, na seção de separação) e manômetro no topo
XV = 0.05
yv = -1.12
pecas = []
for z in (C - 0.55, C + 0.32):
    ys = -math.sqrt(R ** 2 - (z - C) ** 2) + 0.05
    pecas.append(cano((XV, ys, z), (XV, yv, z), 0.03, 'aco'))
    pecas.append(flange(0.05, 0.02, (XV, ys - 0.06, z), rot=ROT['y']))
pecas.append(caixa((0.09, 0.07, 1.10), (XV, yv, C - 0.115), 'aco', chanfro=0.01))
pecas.append(caixa((0.035, 0.02, 0.92), (XV, yv - 0.04, C - 0.115), 'carbono'))
visor = juntar(pecas, 'visor-nivel', 'visor')

XM = 0.85
dirm = Vector((0.62, -0.78, 0)).normalized()
zm = C + R + 0.28
pecas = [cano((XM, 0, C + R - 0.05), (XM, 0, zm), 0.018, 'aco'),
         cilindro(0.032, 0.05, (XM, 0, C + R + 0.03), 'aco'),
         cano(Vector((XM, 0, zm)) - dirm * 0.02, Vector((XM, 0, zm)) + dirm * 0.03, 0.1, 'carbono'),
         cano(Vector((XM, 0, zm)) + dirm * 0.02, Vector((XM, 0, zm)) + dirm * 0.036, 0.085, 'clay')]
juntar(pecas, 'manometro')

# ---------------------------------------------------------------- internos (só aparecem no corte)
internos = []
# Defletor de entrada: placa curva diante do bocal de entrada
defl = tubo(0.42, 0.395, 0.7, (-XT + 0.05, 0, Z_ENT - 0.05), 'aco', rot=ROT['y'])
fatia(defl, xmin=-XT + 0.05)
fatia(defl, zmin=N_AGUA + 0.12)
internos.append(defl)
defl.name = 'defletor'
# Vertedouro (placa de nível): disco no plano YZ até a crista
vert = cilindro(RI - 0.002, 0.03, (X_VERT, 0, C), 'aco', 'vertedouro', rot=ROT['x'], lados=72)
fatia(vert, zmax=N_VERT)
internos.append(vert)
# Extrator de névoa (malha/aletas) sob a saída de gás
zt = C + RI - 0.38
ext = [caixa((0.70, 1.0, 0.04), (X_GAS, 0, zt), 'aco'), caixa((0.70, 1.0, 0.04), (X_GAS, 0, zt + 0.20), 'aco')]
for i in range(8):
    ext.append(caixa((0.02, 1.0, 0.18), (X_GAS - 0.31 + i * 0.088, 0, zt + 0.10), 'aco'))
extrator = juntar(ext, 'extrator-nevoa')
internos.append(extrator)

# Fases (esquemáticas): água no fundo, óleo acima, gás vazio no topo
RF = RI - 0.004
agua = revolver(perfil_vaso(RF, R / 2 - ESP - 0.004), mat=material(ESTRATOS[4], 0.88), nome='fase-agua', grupo='fase-agua')
fatia(agua, zmax=N_AGUA, xmax=X_VERT - 0.016)
oleo1 = revolver(perfil_vaso(RF, R / 2 - ESP - 0.004), mat=material('#252525'), nome='fase-oleo', grupo='fase-oleo')
fatia(oleo1, zmin=N_AGUA, zmax=N_OLEO, xmax=X_VERT - 0.016)
oleo2 = revolver(perfil_vaso(RF, R / 2 - ESP - 0.004), mat=material('#252525'), nome='fase-oleo-camara', grupo='fase-oleo')
fatia(oleo2, zmax=N_CAMARA, xmin=X_VERT + 0.016)
# Lâmina de óleo transbordando a crista do vertedouro
lam = caixa((0.03, 2 * math.sqrt(RF ** 2 - (N_VERT - C) ** 2) - 0.02, N_VERT - N_CAMARA), (X_VERT + 0.03, 0, (N_VERT + N_CAMARA) / 2), material('#252525'), 'fase-oleo-lamina', grupo='fase-oleo')
fases = [agua, oleo1, oleo2, lam]
for o in fases + internos:
    o.hide_render = True


# ---------------------------------------------------------------- variantes

def v_corte():
    restaurar()
    for o in fases + internos:
        o.hide_render = False
    visor.hide_render = True
    corte([casco] + internos + fases, normal=(0, -1, 0), ponto=(0, 0, 0))


def v_agua():
    restaurar()
    pintar(grupo('fase-agua') + grupo('saida-agua') + [o for o in bpy.data.objects if o.name.startswith('bocal-agua')], 'vermelho')


def v_oleo():
    restaurar()
    pintar(grupo('fase-oleo') + grupo('saida-oleo') + [o for o in bpy.data.objects if o.name.startswith('bocal-oleo')], 'vermelho')


variantes = {'externo': None, 'corte': v_corte, 'agua': v_agua, 'oleo': v_oleo}
if RAPIDO:
    sel = [a for a in ARGS if a in variantes]
    if sel:
        ordem = list(variantes)
        ultimo = max(ordem.index(s) for s in sel)
        variantes = {k: variantes[k] for k in ordem[:ultimo + 1]}
renderizar('separador', variantes=variantes, tamanhos=((1024,) if 'grande' in ARGS else (512,)) if RAPIDO else (512, 1024), amostras=48)
