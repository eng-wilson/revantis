"""
Base comum da biblioteca de maquinário da Revantis (Blender 5.x, rodando sem janela).

Estilo: Minimalist Industrial Isometric Clay Render with Cutaway Diorama.
Projeção ortográfica isométrica, materiais foscos, sombras suaves (AO) e vermelho
só em destaque. Os modelos saem como imagens .webp com fundo transparente, no
mesmo formato que o app já usa (public/blob), para ficar leve na web.

Uso, a partir da raiz do repositório:
  "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup -P modelagem/<equipamento>.py

Cada script de equipamento faz:
  import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
  from revantis3d import *
  limpar()
  ... monta as peças com as funções abaixo ...
  renderizar('unidade-bombeio', variantes={...})

Unidades: 1 unidade do Blender = 1 metro. Dimensões aproximadas de referência, sem
pretensão de escala exata de um equipamento real específico.
"""
import math
import os

import bpy
import bmesh
from mathutils import Vector

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAIDA = os.path.join(RAIZ, 'public', 'modelos')

# ---------------------------------------------------------------- materiais PBR

# Tabela da padronização (cor sRGB, metalness, roughness).
MATERIAIS = {
    'clay': ('#E8E9E8', 0.00, 0.75),      # Clay White: estruturas e maquetes
    'aco': ('#A9ADB0', 1.00, 0.38),       # Brushed Steel: motores e tubulações
    'cromo': ('#D4D7D9', 1.00, 0.12),     # Chrome: só landing page
    'concreto': ('#C7C9CB', 0.00, 0.90),  # Concrete: bases e terreno
    'carbono': ('#252525', 0.00, 0.60),   # Carbon pintado: partes estruturais
    'vermelho': ('#C9202D', 0.00, 0.40),  # Revantis Red pintado: destaques seletivos
}
# Tons minerais neutros para os estratos geológicos do corte (derivados do Concrete/Clay).
ESTRATOS = ['#DCDDDB', '#CFCFCB', '#D8D2C4', '#C4C6C7', '#B9BBBC']

# Dois estilos de render para o mesmo modelo:
# - 'clay' (padrão): mapa, maquete, miniaturas. Monocromático e fosco: nada metálico, sem textura.
#   Metais viram cinza fosco; o Carbon vira o Steel da marca. Só o vermelho de destaque mantém cor.
# - 'detalhe': ficha do poço, quando o usuário seleciona um componente para ver o status.
#   Materiais PBR da tabela com textura procedural (aço escovado, concreto, pintura).
CLAY = {
    'clay': ('#E8E9E8', 0.00, 0.80),
    'aco': ('#C3C6C9', 0.00, 0.70),
    'cromo': ('#C3C6C9', 0.00, 0.70),
    'concreto': ('#C7C9CB', 0.00, 0.90),
    'carbono': ('#686B6E', 0.00, 0.80),
    'vermelho': ('#C9202D', 0.00, 0.50),
}


def _lin(c):
    c = c / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def _rgba(hexa):
    h = hexa.lstrip('#')
    return (_lin(int(h[0:2], 16)), _lin(int(h[2:4], 16)), _lin(int(h[4:6], 16)), 1.0)


def material(nome, alfa=1.0):
    """Material da tabela ('clay', 'aco', ...) ou um tom neutro ('#RRGGBB', estratos e fluidos). alfa < 1: transparência seletiva.
    A aparência (clay fosco ou PBR com textura) é aplicada por estilo() na hora do render."""
    chave = nome + ('' if alfa >= 1 else '@%.2f' % alfa)
    if chave in bpy.data.materials:
        return bpy.data.materials[chave]
    m = bpy.data.materials.new(chave)
    m.use_nodes = True
    m['base'] = nome
    _configurar(m, nome, ESTILO['atual'])
    b = m.node_tree.nodes.get('Principled BSDF')
    if alfa < 1:
        b.inputs['Alpha'].default_value = alfa
        if hasattr(m, 'surface_render_method'):
            m.surface_render_method = 'BLENDED'
    return m


ESTILO = {'atual': 'clay'}
_TEX = 'rev-tex'  # prefixo dos nós de textura, para tirar ao voltar ao clay


def _configurar(m, nome, estilo):
    nt = m.node_tree
    b = nt.nodes.get('Principled BSDF')
    for n in [n for n in nt.nodes if n.name.startswith(_TEX)]:
        nt.nodes.remove(n)
    tabela = CLAY if estilo == 'clay' else MATERIAIS
    cor, metal, rug = tabela[nome] if nome in tabela else (nome, 0.0, 0.85 if estilo == 'clay' else 0.8)
    b.inputs['Base Color'].default_value = _rgba(cor)
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rug
    if 'Anisotropic' in b.inputs:
        b.inputs['Anisotropic'].default_value = 0.6 if (estilo == 'detalhe' and nome == 'aco') else 0.0
    if estilo == 'detalhe':
        _textura(nt, b, nome, cor, rug)


def _no(nt, tipo, nome, x, y):
    n = nt.nodes.new(tipo)
    n.name = _TEX + nome
    n.location = (x, y)
    return n


def _textura(nt, b, nome, cor, rug):
    """Textura procedural do estilo 'detalhe' (escala em metros, coordenadas do objeto)."""
    if nome not in ('aco', 'concreto', 'carbono', 'vermelho', 'clay'):
        return
    co = _no(nt, 'ShaderNodeTexCoord', 'co', -900, 0)
    mp = _no(nt, 'ShaderNodeMapping', 'mp', -700, 0)
    nt.links.new(co.outputs['Object'], mp.inputs['Vector'])
    ru = _no(nt, 'ShaderNodeTexNoise', 'ru', -500, 0)
    nt.links.new(mp.outputs['Vector'], ru.inputs['Vector'])
    bump = _no(nt, 'ShaderNodeBump', 'bump', -200, -300)
    nt.links.new(ru.outputs['Fac'], bump.inputs['Height'])
    nt.links.new(bump.outputs['Normal'], b.inputs['Normal'])
    rg = _no(nt, 'ShaderNodeMapRange', 'rg', -250, 100)
    nt.links.new(ru.outputs['Fac'], rg.inputs['Value'])
    nt.links.new(rg.outputs['Result'], b.inputs['Roughness'])
    if nome == 'aco':  # escovado: ruído esticado num eixo
        mp.inputs['Scale'].default_value = (2.0, 2.0, 300.0)
        ru.inputs['Scale'].default_value = 6.0
        ru.inputs['Detail'].default_value = 8.0
        rg.inputs['To Min'].default_value, rg.inputs['To Max'].default_value = rug - 0.12, rug + 0.12
        bump.inputs['Strength'].default_value = 0.05
    elif nome == 'concreto':  # poros e manchas
        mp.inputs['Scale'].default_value = (1, 1, 1)
        ru.inputs['Scale'].default_value = 60.0
        ru.inputs['Detail'].default_value = 12.0
        rg.inputs['To Min'].default_value, rg.inputs['To Max'].default_value = 0.82, 0.98
        bump.inputs['Strength'].default_value = 0.35
        mx = _no(nt, 'ShaderNodeMix', 'mx', -250, 300)
        mx.data_type = 'RGBA'
        mx.inputs['Factor'].default_value = 0.0
        nt.links.new(ru.outputs['Fac'], mx.inputs['Factor'])
        mx.inputs[6].default_value = tuple(c * 0.86 for c in _rgba(cor)[:3]) + (1,)
        mx.inputs[7].default_value = _rgba(cor)
        nt.links.new(mx.outputs[2], b.inputs['Base Color'])
    else:  # pintura (carbono, vermelho) e clay: casca de laranja fina
        mp.inputs['Scale'].default_value = (1, 1, 1)
        ru.inputs['Scale'].default_value = 120.0
        ru.inputs['Detail'].default_value = 4.0
        rg.inputs['To Min'].default_value, rg.inputs['To Max'].default_value = rug - 0.06, rug + 0.06
        bump.inputs['Strength'].default_value = 0.08


def estilo(nome):
    """Troca a aparência de todos os materiais da cena: 'clay' (mapa e maquete) ou 'detalhe' (ficha do poço)."""
    ESTILO['atual'] = nome
    for m in bpy.data.materials:
        if m.get('base') is not None and m.use_nodes:
            _configurar(m, m['base'], nome)


# ---------------------------------------------------------------- cena

def limpar():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for c in (bpy.data.meshes, bpy.data.materials, bpy.data.objects):
        for x in list(c):
            c.remove(x)


def _por(obj, mat, nome=None, grupo=None):
    if nome:
        obj.name = nome
    if mat is not None:
        obj.data.materials.clear()
        obj.data.materials.append(material(mat) if isinstance(mat, str) else mat)
    if grupo:
        obj['grupo'] = grupo
    for p in obj.data.polygons:
        p.use_smooth = True
    return obj


def _ativo():
    return bpy.context.view_layer.objects.active


def caixa(tam, pos=(0, 0, 0), mat='clay', nome=None, chanfro=0.0, rot=(0, 0, 0), grupo=None):
    """Caixa com tamanho (x, y, z) e centro em pos. chanfro em metros arredonda as arestas."""
    bpy.ops.mesh.primitive_cube_add(size=1, location=pos, rotation=rot)
    o = _ativo()
    o.scale = tam
    bpy.ops.object.transform_apply(scale=True)
    if chanfro > 0:
        chanfrar(o, chanfro)
    o = _por(o, mat, nome, grupo)
    for p in o.data.polygons:
        p.use_smooth = chanfro > 0
    return o


def cilindro(r, h, pos=(0, 0, 0), mat='aco', nome=None, rot=(0, 0, 0), lados=48, chanfro=0.0, grupo=None):
    """Cilindro de raio r e altura h, centro em pos, eixo Z (gire com rot em radianos)."""
    bpy.ops.mesh.primitive_cylinder_add(vertices=lados, radius=r, depth=h, location=pos, rotation=rot)
    o = _ativo()
    if chanfro > 0:
        chanfrar(o, chanfro)
    return _por(o, mat, nome, grupo)


def tubo(r_ext, r_int, h, pos=(0, 0, 0), mat='aco', nome=None, rot=(0, 0, 0), lados=48, grupo=None):
    """Cilindro oco (revestimento, coluna, camisa)."""
    o = cilindro(r_ext, h, pos, mat, nome, rot, lados, grupo=grupo)
    furo = cilindro(r_int, h * 1.02, pos, None, None, rot, lados)
    subtrair(o, furo)
    return o


def esfera(r, pos=(0, 0, 0), mat='aco', nome=None, escala=(1, 1, 1), grupo=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=r, location=pos)
    o = _ativo()
    o.scale = escala
    bpy.ops.object.transform_apply(scale=True)
    return _por(o, mat, nome, grupo)


def toro(r_maior, r_menor, pos=(0, 0, 0), mat='aco', nome=None, rot=(0, 0, 0), grupo=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=r_maior, minor_radius=r_menor, location=pos, rotation=rot, major_segments=48, minor_segments=16)
    return _por(_ativo(), mat, nome, grupo)


def cano(a, b, r, mat='aco', nome=None, lados=32, grupo=None):
    """Cilindro reto do ponto a ao ponto b (tubulação, haste, biela, perna de mastro)."""
    a, b = Vector(a), Vector(b)
    d = b - a
    o = cilindro(r, d.length, (a + b) / 2, mat, nome, lados=lados, grupo=grupo)
    o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())
    return o


def flange(r, esp, pos, mat='aco', nome=None, rot=(0, 0, 0), parafusos=8, grupo=None):
    """Flange com anel de parafusos (conexões flangeadas de cabeça de poço e válvulas)."""
    f = cilindro(r, esp, pos, mat, nome, rot, grupo=grupo)
    pecas = [f]
    for i in range(parafusos):
        t = 2 * math.pi * i / parafusos
        p = Vector((math.cos(t) * r * 0.8, math.sin(t) * r * 0.8, 0))
        p.rotate(_euler(rot))
        pecas.append(cilindro(r * 0.07, esp * 1.5, Vector(pos) + p, mat, rot=rot, lados=12))
    return juntar(pecas, nome)


def valvula_gaveta(pos, r=0.06, mat_corpo='aco', mat_volante='carbono', eixo='x', nome=None, grupo=None):
    """Válvula de gaveta simplificada: corpo, castelo, haste e volante, montada num trecho de linha no eixo dado."""
    rot = {'x': (0, math.pi / 2, 0), 'y': (math.pi / 2, 0, 0), 'z': (0, 0, 0)}[eixo]
    pos = Vector(pos)
    pecas = [
        cilindro(r * 1.6, r * 3.2, pos, mat_corpo, rot=rot),
        flange(r * 2.0, r * 0.5, pos + _ao_longo(eixo, r * 1.7), mat_corpo, rot=rot),
        flange(r * 2.0, r * 0.5, pos - _ao_longo(eixo, r * 1.7), mat_corpo, rot=rot),
        caixa((r * 1.8, r * 1.8, r * 2.6), pos + Vector((0, 0, r * 2.2)), mat_corpo, chanfro=r * 0.2),
        cilindro(r * 0.25, r * 2.6, pos + Vector((0, 0, r * 4.4)), 'aco'),
        toro(r * 1.5, r * 0.22, pos + Vector((0, 0, r * 5.6)), mat_volante),
    ]
    return juntar(pecas, nome, grupo)


def _ao_longo(eixo, d):
    return Vector({'x': (d, 0, 0), 'y': (0, d, 0), 'z': (0, 0, d)}[eixo])


def _euler(rot):
    from mathutils import Euler
    return Euler(rot)


def perfil(pontos, espessura, pos=(0, 0, 0), mat='carbono', nome=None, plano='xz', grupo=None):
    """Extruda um polígono 2D (lista de (u, v)) com a espessura dada. plano 'xz': u=x, v=z, extrusão em y."""
    me = bpy.data.meshes.new(nome or 'perfil')
    bm = bmesh.new()
    vs = []
    for u, v in pontos:
        p = {'xz': (u, -espessura / 2, v), 'yz': (-espessura / 2, u, v), 'xy': (u, v, -espessura / 2)}[plano]
        vs.append(bm.verts.new(p))
    f = bm.faces.new(vs)
    n = {'xz': (0, espessura, 0), 'yz': (espessura, 0, 0), 'xy': (0, 0, espessura)}[plano]
    ext = bmesh.ops.extrude_face_region(bm, geom=[f])
    bmesh.ops.translate(bm, vec=n, verts=[e for e in ext['geom'] if isinstance(e, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(nome or 'perfil', me)
    bpy.context.collection.objects.link(o)
    o.location = pos
    o = _por(o, mat, nome, grupo)
    for p in o.data.polygons:
        p.use_smooth = False
    return o


def trelica(base, topo, largura, mat='clay', r=0.04, paineis=8, nome=None, grupo=None):
    """Mastro treliçado de seção quadrada entre o centro da base e o do topo (sonda de intervenção)."""
    base, topo = Vector(base), Vector(topo)
    eixo = (topo - base)
    u = eixo.cross(Vector((0, 0, 1)))
    u = u.normalized() if u.length > 1e-6 else Vector((1, 0, 0))
    v = eixo.normalized().cross(u).normalized()
    cantos = [(-1, -1), (1, -1), (1, 1), (-1, 1)]
    pecas = []
    w = largura / 2
    for cu, cv in cantos:
        off = u * cu * w + v * cv * w
        pecas.append(cano(base + off, topo + off * 0.6, r, mat))
    for i in range(paineis + 1):
        t = i / paineis
        c = base.lerp(topo, t)
        esc = 1 - 0.4 * t
        pts = [c + (u * cu + v * cv) * w * esc for cu, cv in cantos]
        for k in range(4):
            pecas.append(cano(pts[k], pts[(k + 1) % 4], r * 0.6, mat))
        if i < paineis:
            c2 = base.lerp(topo, (i + 1) / paineis)
            esc2 = 1 - 0.4 * (i + 1) / paineis
            pts2 = [c2 + (u * cu + v * cv) * w * esc2 for cu, cv in cantos]
            for k in range(4):
                pecas.append(cano(pts[k], pts2[(k + 1) % 4], r * 0.5, mat))
    return juntar(pecas, nome, grupo)


# ---------------------------------------------------------------- operações

def chanfrar(o, largura, segmentos=3):
    m = o.modifiers.new('chanfro', 'BEVEL')
    m.width = largura
    m.segments = segmentos
    m.limit_method = 'ANGLE'
    aplicar(o, m)


def aplicar(o, m):
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.modifier_apply(modifier=m.name)


def subtrair(o, ferramenta, apagar=True):
    m = o.modifiers.new('corte', 'BOOLEAN')
    m.operation = 'DIFFERENCE'
    m.object = ferramenta
    m.solver = 'EXACT'
    aplicar(o, m)
    if apagar:
        bpy.data.objects.remove(ferramenta, do_unlink=True)
    return o


def juntar(objs, nome=None, grupo=None):
    objs = [o for o in objs if o is not None]
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1:
        bpy.ops.object.join()
    o = _ativo()
    if nome:
        o.name = nome
    if grupo:
        o['grupo'] = grupo
    return o


def corte(objs, normal=(0, -1, 0), ponto=(0, 0, 0), tam=200):
    """Corte longitudinal (cutaway): remove dos objetos o meio-espaço do lado da normal. Use a normal virada para a câmera
    (padrão: -Y, metade da frente) para mostrar o interior."""
    n = Vector(normal).normalized()
    c = Vector(ponto) + n * tam / 2
    for o in objs:
        bpy.ops.mesh.primitive_cube_add(size=tam, location=c)
        f = _ativo()
        f.rotation_mode = 'QUATERNION'
        f.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(n)
        subtrair(o, f)


def destacar(objs):
    """Pinta de Revantis Red (destaque seletivo de componente, intervenção ou anomalia)."""
    for o in objs:
        o.data.materials.clear()
        o.data.materials.append(material('vermelho'))


def transparente(objs, alfa=0.25):
    """Transparência seletiva: o componente fica translúcido para mostrar o que há dentro."""
    for o in objs:
        nome = o.data.materials[0].name.split('@')[0] if o.data.materials else 'clay'
        o.data.materials.clear()
        o.data.materials.append(material(nome, alfa))


def grupo(nome):
    """Objetos marcados com o grupo (para destacar ou esconder um componente nas variantes)."""
    return [o for o in bpy.data.objects if o.get('grupo') == nome]


def base_solo(tam=(4, 4, 0.3), pos=(0, 0, -0.15), mat='concreto', chanfro=0.04):
    """Placa de terreno da maquete (o 'diorama')."""
    return caixa(tam, pos, mat, 'solo', chanfro)


# ---------------------------------------------------------------- câmera, luz e render

def _camera_iso(alvo, raio, azimute=45.0):
    cam_d = bpy.data.cameras.new('cam')
    cam_d.type = 'ORTHO'
    cam = bpy.data.objects.new('cam', cam_d)
    bpy.context.collection.objects.link(cam)
    el = math.radians(35.264)  # isométrica verdadeira
    az = math.radians(azimute)
    d = raio * 6
    cam.location = Vector(alvo) + Vector((math.cos(el) * math.sin(az) * d, -math.cos(el) * math.cos(az) * d, math.sin(el) * d))
    cam.rotation_euler = (math.radians(90) - el, 0, az)
    cam_d.clip_end = d * 4
    bpy.context.scene.camera = cam
    return cam


def _enquadrar(cam, margem=1.08):
    """Escala ortográfica para caber todos os objetos visíveis, projetados no plano da câmera."""
    m = cam.matrix_world.inverted()
    xs, ys = [], []
    for o in bpy.data.objects:
        if o.type != 'MESH' or o.hide_render or o.is_shadow_catcher:
            continue
        for c in o.bound_box:
            p = m @ (o.matrix_world @ Vector(c))
            xs.append(p.x)
            ys.append(p.y)
    cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    w, h = max(xs) - min(xs), max(ys) - min(ys)
    r = bpy.context.scene.render
    asp = r.resolution_x / r.resolution_y
    cam.data.ortho_scale = max(w, h * asp) * margem
    cam.data.shift_x = cx / cam.data.ortho_scale
    cam.data.shift_y = cy / cam.data.ortho_scale


def _luz():
    w = bpy.data.worlds.new('mundo')
    bpy.context.scene.world = w
    w.use_nodes = True
    bg = w.node_tree.nodes.get('Background')
    bg.inputs['Color'].default_value = (0.92, 0.93, 0.94, 1)
    bg.inputs['Strength'].default_value = 0.5
    sol_d = bpy.data.lights.new('sol', 'SUN')
    sol_d.energy = 2.0
    sol_d.angle = math.radians(18)  # sombra macia
    sol = bpy.data.objects.new('sol', sol_d)
    bpy.context.collection.objects.link(sol)
    sol.rotation_euler = (math.radians(42), math.radians(8), math.radians(-30))
    # Rebatedor do outro lado, para os metais terem reflexo e as faces escuras não ficarem chapadas.
    reb_d = bpy.data.lights.new('reb', 'AREA')
    reb_d.energy = 150
    reb_d.size = 10
    reb = bpy.data.objects.new('reb', reb_d)
    bpy.context.collection.objects.link(reb)
    reb.location = (-8, -8, 6)
    reb.rotation_euler = (math.radians(60), 0, math.radians(-45))


def _sombra_chao():
    """Plano invisível que só recebe sombra (shadow catcher), para o PNG/WebP transparente ter sombra suave."""
    xs = [v for o in bpy.data.objects if o.type == 'MESH' for c in o.bound_box for v in [(o.matrix_world @ Vector(c))]]
    zmin = min(p.z for p in xs)
    bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, zmin - 0.001))
    p = _ativo()
    p.name = 'sombra'
    p.is_shadow_catcher = True


def _render_cfg(px, amostras):
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.cycles.samples = amostras
    s.cycles.use_denoising = True
    s.cycles.device = 'CPU'
    s.render.resolution_x = px
    s.render.resolution_y = px
    s.render.resolution_percentage = 100
    s.render.film_transparent = True
    s.view_settings.view_transform = 'Standard'  # branco fica branco (AgX acinzenta)
    s.view_settings.look = 'None'
    s.render.image_settings.file_format = 'WEBP'
    s.render.image_settings.color_mode = 'RGBA'
    s.render.image_settings.quality = 82


def renderizar(nome, variantes=None, tamanhos=(512, 1024), azimute=45.0, amostras=96, sombra=True, blend=True, detalhe=None):
    """
    Renderiza public/modelos/<nome>[-<variante>]-<px>.webp.
    variantes: {'externo': fn, 'corte': fn, ...}; cada fn recebe nada e prepara a cena (esconder, cortar, destacar).
    As variantes rodam em ordem sobre a mesma cena, então faça as destrutivas (corte) por último ou
    use salvar/restaurar via duplicatas. Sem variantes: um render só.
    Também salva modelagem/blend/<nome>.blend (fonte editável, em estilo clay).

    Cada variante sai no estilo 'clay' (mapa, maquete, miniaturas): <nome>-<variante>-<px>.webp.
    As variantes de componente (todas menos 'externo' e a sem nome, ou as listadas em detalhe=[...])
    saem também no estilo 'detalhe', com textura, para a ficha do poço: <nome>-<variante>-detalhe-<px>.webp.
    """
    os.makedirs(SAIDA, exist_ok=True)
    _luz()
    if sombra:
        _sombra_chao()
    alvo = Vector((0, 0, 0))
    cam = _camera_iso(alvo, 20, azimute)
    estilo('clay')
    if blend:
        pasta = os.path.join(RAIZ, 'modelagem', 'blend')
        os.makedirs(pasta, exist_ok=True)
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(pasta, nome + '.blend'), compress=True)
    for chave, prep in (variantes or {'': None}).items():
        if prep:
            prep()
        com_detalhe = (chave in detalhe) if detalhe is not None else (chave not in ('', 'externo'))
        for est in (('clay', 'detalhe') if com_detalhe else ('clay',)):
            estilo(est)
            for px in tamanhos:
                _render_cfg(px, amostras)
                if est == 'detalhe':
                    bpy.context.scene.render.image_settings.quality = 78
                _enquadrar(cam)
                arq = os.path.join(SAIDA, nome + ('-' + chave if chave else '') + ('-detalhe' if est == 'detalhe' else '') + '-' + str(px) + '.webp')
                bpy.context.scene.render.filepath = arq
                bpy.ops.render.render(write_still=True)
                print('render', arq, os.path.getsize(arq) // 1024, 'kB')
    estilo('clay')
