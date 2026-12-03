"""
Estúdio ao vivo: abre o Blender com janela e mostra, lado a lado, cada equipamento da
biblioteca enquanto os scripts são rodados. A cada 2 s olha modelagem/blend/*.blend; quando
um arquivo muda (cada rodada de um script salva o seu), recarrega aquele equipamento na
sua posição da grade, com rótulo, normalizado para o mesmo tamanho.

  "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" --factory-startup -P modelagem/ao_vivo.py

Só lê os .blend: não altera nada da biblioteca.
"""
import glob
import math
import os

import bpy
from mathutils import Vector

PASTA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'blend')
IGNORAR = {'materiais'}
CEL = 16.0      # distância entre células da grade (m)
TAM = 10.0      # maior dimensão de cada equipamento depois de normalizado
COLS = 4

vistos = {}     # nome -> mtime carregado
ordem = []      # nomes na ordem em que apareceram
pronto = {'vista': False, 'enquadrar': 0}


def _limpar_inicio():
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o, do_unlink=True)
    w = bpy.context.scene.world or bpy.data.worlds.new('mundo')
    bpy.context.scene.world = w


def _colecao(nome):
    c = bpy.data.collections.get('ao-vivo:' + nome)
    if c:
        for o in list(c.objects):
            bpy.data.objects.remove(o, do_unlink=True)
    else:
        c = bpy.data.collections.new('ao-vivo:' + nome)
        bpy.context.scene.collection.children.link(c)
    return c


def _rotulo(nome, pos, col):
    cu = bpy.data.curves.new('rot:' + nome, 'FONT')
    cu.body = nome
    cu.size = 0.9
    cu.align_x = 'CENTER'
    o = bpy.data.objects.new('rot:' + nome, cu)
    o.location = pos
    o.rotation_euler = (0, 0, math.radians(45))  # deitado no chão, de frente para a vista isométrica
    col.objects.link(o)


def _carregar(nome, arq):
    try:
        with bpy.data.libraries.load(arq, link=False) as (src, dst):
            dst.objects = list(src.objects)
    except Exception as e:  # arquivo sendo gravado pelo agente: tenta de novo no próximo ciclo
        print('ao vivo: aguardando', nome, e)
        return False
    col = _colecao(nome)
    objs = [o for o in dst.objects if o and o.type == 'MESH' and not o.is_shadow_catcher and o.name.split('.')[0] != 'sombra']
    for o in dst.objects:
        if o and o not in objs:
            bpy.data.objects.remove(o, do_unlink=True)
    if not objs:
        return True
    for o in objs:
        col.objects.link(o)
    bpy.context.view_layer.update()
    pts = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
    lo = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
    hi = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    centro = Vector(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, lo.z))
    esc = TAM / max(hi.x - lo.x, hi.y - lo.y, hi.z - lo.z, 1e-3)
    i = ordem.index(nome)
    alvo = Vector(((i % COLS) * CEL, -(i // COLS) * CEL, 0))
    piv = bpy.data.objects.new('piv:' + nome, None)
    col.objects.link(piv)
    piv.location = alvo
    piv.scale = (esc, esc, esc)
    for o in objs:
        if o.parent is None:
            o.parent = piv
            o.location = o.location - centro
    _rotulo(nome, alvo + Vector((-CEL * 0.35, -CEL * 0.35, 0.05)), col)
    return True


def _ajustar_vista(enquadrar=True):
    for janela in bpy.context.window_manager.windows:
        for area in janela.screen.areas:
            if area.type != 'VIEW_3D':
                continue
            sp = area.spaces.active
            sp.shading.type = 'MATERIAL'
            if not enquadrar:
                continue
            sp.overlay.show_floor = False
            sp.overlay.show_axis_x = False
            sp.overlay.show_axis_y = False
            sp.overlay.show_relationship_lines = False
            r3 = sp.region_3d
            r3.view_perspective = 'ORTHO'
            from mathutils import Euler
            r3.view_rotation = Euler((math.radians(54.7), 0, math.radians(45))).to_quaternion()
            reg = next((r for r in area.regions if r.type == 'WINDOW'), None)
            if reg:
                with bpy.context.temp_override(window=janela, area=area, region=reg):
                    bpy.ops.view3d.view_all(center=False)


def _ciclo():
    mudou = False
    existentes = {os.path.splitext(os.path.basename(a))[0] for a in glob.glob(os.path.join(PASTA, '*.blend'))}
    for nome in [n for n in vistos if n not in existentes]:  # arquivo apagado ou renomeado: sai da grade
        c = bpy.data.collections.get('ao-vivo:' + nome)
        if c:
            for o in list(c.objects):
                bpy.data.objects.remove(o, do_unlink=True)
            bpy.data.collections.remove(c)
        del vistos[nome]
        mudou = True
    for arq in sorted(glob.glob(os.path.join(PASTA, '*.blend'))):
        nome = os.path.splitext(os.path.basename(arq))[0]
        if nome in IGNORAR:
            continue
        try:
            mt = os.path.getmtime(arq)
        except OSError:
            continue
        if vistos.get(nome) == mt:
            continue
        if nome not in ordem:
            ordem.append(nome)
            pronto['enquadrar'] = 2
        if _carregar(nome, arq):
            vistos[nome] = mt
            mudou = True
            print('ao vivo: atualizado', nome)
    if mudou:
        bpy.data.orphans_purge(do_recursive=True)
    # Enquadra só quando entra equipamento novo (e no ciclo seguinte, com a cena já atualizada),
    # para não tirar a vista de quem está girando a câmera.
    if pronto['enquadrar']:
        pronto['enquadrar'] -= 1
        _ajustar_vista(True)
    elif not pronto['vista']:
        _ajustar_vista(True)
    pronto['vista'] = True
    return 2.0


_limpar_inicio()
bpy.app.timers.register(_ciclo, first_interval=1.0, persistent=True)
