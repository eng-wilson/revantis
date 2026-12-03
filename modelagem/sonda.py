"""
Sonda terrestre móvel de intervenção em poços (workover / well servicing rig) montada em caminhão.

Referência: sondas de intervenção autopropelidas usadas em campos terrestres de bombeio mecânico
(well servicing units de 400-600 hp): transportador de 5 eixos (2 direcionais + 3 de tração) com
~13,5 m, mastro telescópico treliçado de duas seções com a face do lado do poço aberta (~26 m
estendido, ~29 m até o topo das polias do coroamento), inclinado ~4° sobre o poço para o cabo
cair no eixo do poço, cilindros hidráulicos de elevação, guincho principal (drawworks) na
traseira do chassi, macacos estabilizadores, plataforma de trabalho portátil sobre a cabeça de
poço e estais de carga do topo do mastro até âncoras no solo. No transporte, a seção superior
fica recolhida dentro da inferior, o mastro deita sobre o descanso acima da cabine e o bloco
viaja no suporte do para-choque dianteiro.

Dois assets:
  sonda-transporte   mastro deitado sobre o caminhão, estabilizadores recolhidos
  sonda-mobilizada   mastro erguido sobre o poço; variantes externo, mastro, icamento, plataforma

Cena de mobilização / acompanhamento de intervenção: sem pessoas e sem manobra de tubos.

Rodar a partir da raiz do repositório:
  "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" -b --factory-startup -P modelagem/sonda.py
Variáveis opcionais (iteração): SONDA_RAPIDO=1 (só 512 px, sem detalhe), SONDA_SO=transporte|mobilizada.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from revantis3d import *  # noqa: E402,F403
from revantis3d import bpy  # noqa: E402
from mathutils import Matrix, Vector  # noqa: E402

PI = math.pi
EIXO_Y = (PI / 2, 0, 0)  # cilindro com eixo no Y (rodas, tambor, polias)

# ---------------------------------------------------------------- dimensões de referência (m)
COMP = 13.5               # comprimento do transportador (para-choque a traseira)
LARG = 2.55               # largura
X_TRAS = -1.4             # traseira do caminhão; o poço fica em x = 0
X_FRENTE = X_TRAS - COMP
R_PNEU = 0.56
Z_DECK = 1.35             # topo do deck do chassi
Z_CABINE = (1.15, 3.05)
PIVO = Vector((-2.0, 0.0, 2.95))  # pino do pé do mastro, na traseira
U_PIVO = PIVO.x - X_FRENTE
INF = (14.0, 1.7, 1.0)    # seção inferior: comprimento, largura (y), profundidade (x)
SUP = (13.0, 1.3, 0.7)    # seção superior (telescópica)
SOBREPOS = 1.5            # trecho da superior que fica dentro da inferior, estendida
Z_SUP_TRANSP = 1.05       # base da superior quando recolhida
Z_PISO = 2.3              # topo da plataforma de trabalho
R_POLIA = 0.42            # polias do coroamento
R_POLIA_B = 0.3           # polias do bloco
X_POLIA = 0.1             # polias à frente do eixo do mastro (lado do poço)
Y_POLIAS = (-0.3, 0.0, 0.3)
Y_POLIAS_B = (-0.15, 0.15)
U_TAMBOR, Z_TAMBOR, R_TAMBOR = 10.0, 2.0, 0.28
U_RAMPA, Z_RAMPA, A_RAMPA = 6.9, 2.2, 3.0  # cilindros de elevação: base no chassi e fixação no mastro
Z_PLATAFORMA_TORRE = 17.5  # plataforma do torrista (racking board), ao longo do mastro
Z_BLOCO = 11.5            # centro do bloco móvel (mobilizada)
R_CABO = 0.04             # cabo de aço (engrossado para ler a 512 px)
R_ESTAI = 0.03
ANCORAS = [(-13.5, -8.0), (-13.5, 8.0), (9.0, -8.0), (9.0, 8.0)]


def xu(u):
    """Posição x a partir da distância u medida do para-choque dianteiro."""
    return X_FRENTE + u


class Quadro:
    """Referencial local girado em torno de Y. No mastro: z local = eixo do mastro a partir do pino,
    x local = face aberta (lado do poço), y local = largura."""

    def __init__(self, origem, phi):
        self.o = Vector(origem)
        self.phi = phi
        self.R = Matrix.Rotation(phi, 3, 'Y')

    def p(self, x, y, z):
        return self.o + self.R @ Vector((x, y, z))

    @property
    def rot(self):
        return (0, self.phi, 0)


def caixa_q(q, tam, x, y, z, mat='clay', nome=None, chanfro=0.0, grupo=None):
    return caixa(tam, q.p(x, y, z), mat, nome, chanfro, q.rot, grupo)


def guarda_corpo(pontos, z, mat='clay', h=1.05, passo=1.3):
    """Guarda-corpo: corrimão, travessa intermediária e montantes ao longo de uma polilinha."""
    pecas = []
    up = Vector((0, 0, 1))
    for a, b in zip(pontos[:-1], pontos[1:]):
        a, b = Vector((a[0], a[1], z)), Vector((b[0], b[1], z))
        pecas.append(cano(a + up * h, b + up * h, 0.035, mat, lados=8))
        pecas.append(cano(a + up * h * 0.5, b + up * h * 0.5, 0.025, mat, lados=8))
        n = max(1, math.ceil((b - a).length / passo))
        for i in range(n + 1):
            p = a.lerp(b, i / n)
            pecas.append(cano(p, p + up * h, 0.03, mat, lados=8))
    return pecas


# ---------------------------------------------------------------- transportador

def roda(u, lado, dupla):
    pecas = []
    y = lado * (0.96 if dupla else 1.075)
    larg = 0.62 if dupla else 0.38
    if dupla:
        for dy in (-0.16, 0.16):
            pecas.append(cilindro(R_PNEU, 0.3, (xu(u), y + dy, R_PNEU), 'carbono', rot=EIXO_Y, lados=40, chanfro=0.06))
    else:
        pecas.append(cilindro(R_PNEU, larg, (xu(u), y, R_PNEU), 'carbono', rot=EIXO_Y, lados=40, chanfro=0.06))
    face = y + lado * larg / 2
    pecas.append(cilindro(0.32, 0.04, (xu(u), face, R_PNEU), 'aco', rot=EIXO_Y, lados=32))
    pecas.append(cilindro(0.13, 0.12, (xu(u), face + lado * 0.04, R_PNEU), 'aco', rot=EIXO_Y, lados=16))
    return pecas


def estabilizador(u, lado, abaixado):
    """Macaco hidráulico (outrigger): viga lateral, cilindro vertical e sapata apoiada no chão."""
    if abaixado:
        ye = lado * 2.0
        return [
            caixa((0.32, 0.95, 0.26), (xu(u), lado * 1.55, 1.08), 'clay', chanfro=0.02),
            cilindro(0.15, 0.75, (xu(u), ye, 0.88), 'clay', chanfro=0.02),
            cilindro(0.17, 0.06, (xu(u), ye, 1.28), 'carbono'),
            cilindro(0.09, 0.52, (xu(u), ye, 0.3), 'aco'),
            caixa((0.65, 0.65, 0.08), (xu(u), ye, 0.04), 'carbono', chanfro=0.015),
        ]
    ye = lado * 1.33
    return [
        caixa((0.32, 0.3, 0.26), (xu(u), lado * 1.2, 1.08), 'clay', chanfro=0.02),
        cilindro(0.15, 0.55, (xu(u), ye, 1.0), 'clay', chanfro=0.02),
        caixa((0.4, 0.4, 0.06), (xu(u), ye, 0.69), 'carbono', chanfro=0.01),
    ]


def transportador(mobilizado):
    pecas = []
    # chassi: longarinas, deck e para-choques
    pecas.append(caixa((COMP - 0.4, 0.22, 0.3), (xu(0.4 + (COMP - 0.4) / 2), -0.5, 1.1), 'carbono'))
    pecas.append(caixa((COMP - 0.4, 0.22, 0.3), (xu(0.4 + (COMP - 0.4) / 2), 0.5, 1.1), 'carbono'))
    pecas.append(caixa((COMP - 2.45, LARG - 0.05, 0.1), (xu(2.45 + (COMP - 2.45) / 2), 0, Z_DECK - 0.05), 'clay', chanfro=0.02))
    pecas.append(caixa((0.3, LARG, 0.38), (xu(0.15), 0, 0.76), 'carbono', chanfro=0.03))
    pecas.append(caixa((0.14, LARG - 0.1, 0.34), (xu(COMP - 0.07), 0, 1.08), 'carbono', chanfro=0.02))
    # eixos e rodas: 2 direcionais na frente, 3 de tração atrás
    for u, dupla in ((1.4, False), (2.85, False), (8.6, True), (9.95, True), (11.3, True)):
        pecas.append(cano((xu(u), -0.95, R_PNEU), (xu(u), 0.95, R_PNEU), 0.09, 'carbono', lados=12))
        for lado in (-1, 1):
            pecas += roda(u, lado, dupla)
    caminhao = juntar(pecas, 'caminhao')

    # cabine avançada
    z0, z1 = Z_CABINE
    cab = [caixa((2.2, LARG, z1 - z0), (xu(1.35), 0, (z0 + z1) / 2), 'clay', chanfro=0.14)]
    cab.append(caixa((0.05, 2.15, 0.78), (xu(0.25), 0, 2.55), 'carbono', chanfro=0.02))  # para-brisa
    cab.append(caixa((0.05, 1.5, 0.5), (xu(0.25), 0, 1.6), 'carbono', chanfro=0.02))     # grade
    for lado in (-1, 1):
        cab.append(caixa((1.0, 0.05, 0.62), (xu(1.0), lado * LARG / 2, 2.58), 'carbono', chanfro=0.02))
        cab.append(cilindro(0.1, 0.06, (xu(0.24), lado * 1.0, 1.6), 'aco', rot=(0, PI / 2, 0)))
        cab.append(caixa((0.06, 0.06, 0.45), (xu(0.35), lado * 1.42, 2.6), 'carbono'))   # espelho
        cab.append(cano((xu(0.4), lado * 1.27, 2.7), (xu(0.36), lado * 1.42, 2.7), 0.02, 'carbono', lados=8))
    juntar(cab, 'cabine')

    # descanso do mastro (headache rack) atrás da cabine
    rack = []
    for lado in (-1, 1):
        rack.append(caixa((0.18, 0.16, 3.2 - Z_DECK), (xu(2.7), lado * 1.05, (3.2 + Z_DECK) / 2), 'clay', chanfro=0.02))
        rack.append(caixa((0.3, 0.3, 0.05), (xu(2.7), lado * 0.85, 3.225), 'carbono'))
    rack.append(caixa((0.2, 2.26, 0.16), (xu(2.7), 0, 3.12), 'clay', chanfro=0.02))
    juntar(rack, 'descanso do mastro')

    # motor da sonda, escapamentos, tanques e caixa de ferramentas
    mot = [caixa((4.3, 1.9, 1.2), (xu(5.25), 0, Z_DECK + 0.6), 'clay', chanfro=0.06)]
    for lado in (-1, 1):
        for k in range(4):
            mot.append(caixa((1.5, 0.03, 0.05), (xu(5.4), lado * 0.95, Z_DECK + 0.55 + k * 0.12), 'carbono'))
        mot.append(cano((xu(3.45), lado * 1.12, 1.6), (xu(3.45), lado * 1.12, 3.55), 0.085, 'aco', lados=16))
        mot.append(cilindro(0.11, 0.06, (xu(3.45), lado * 1.12, 3.58), 'carbono', lados=16))
        mot.append(caixa((0.12, 0.2, 0.08), (xu(3.45), lado * 1.02, 2.3), 'carbono'))
    mot.append(cilindro(0.3, 1.4, (xu(5.2), -0.98, 0.86), 'aco', rot=(0, PI / 2, 0), chanfro=0.03))
    mot.append(caixa((1.4, 0.45, 0.6), (xu(5.2), 1.0, 0.88), 'clay', chanfro=0.03))
    mot.append(caixa((1.2, 0.45, 0.5), (xu(7.2), -1.0, 0.92), 'clay', chanfro=0.03))
    # transmissão até o guincho
    mot.append(cano((xu(7.4), 0, 1.85), (xu(8.7), 0, 1.85), 0.08, 'aco', lados=16))
    mot.append(caixa((0.5, 1.0, 0.65), (xu(8.95), 0, Z_DECK + 0.33), 'clay', chanfro=0.03))
    juntar(mot, 'motor')

    # cavalete do pé do mastro com os pinos
    cav = []
    for lado in (-1, 1):
        cav.append(caixa((0.55, 0.16, PIVO.z - Z_DECK), (PIVO.x, lado * 1.0, (PIVO.z + Z_DECK) / 2), 'clay', chanfro=0.02))
        cav.append(cano((PIVO.x - 0.9, lado * 1.0, Z_DECK), (PIVO.x - 0.15, lado * 1.0, PIVO.z - 0.35), 0.07, 'clay', lados=12))
        cav.append(cilindro(0.11, 0.44, (PIVO.x, lado * 0.95, PIVO.z), 'aco', rot=EIXO_Y, lados=24))
    cav.append(caixa((0.3, 2.16, 0.25), (PIVO.x, 0, Z_DECK + 0.3), 'clay'))
    juntar(cav, 'cavalete do mastro')

    # painel do operador, na traseira
    juntar([caixa((0.45, 0.5, 1.05), (xu(12.0), 1.0, Z_DECK + 0.525), 'clay', chanfro=0.03),
            caixa((0.03, 0.4, 0.4), (xu(12.0) + 0.235, 1.0, Z_DECK + 0.8), 'carbono')], 'painel do operador')

    # suporte do bloco móvel no para-choque dianteiro (block rest)
    juntar([caixa((0.75, 0.7, 0.1), (xu(-0.45), 0, 0.85), 'carbono', chanfro=0.015),
            caixa((0.12, 0.6, 0.3), (xu(-0.8), 0, 0.97), 'carbono')], 'suporte do bloco')

    # estabilizadores: dianteiros e traseiros
    est = []
    for u in (3.7, 12.75):
        for lado in (-1, 1):
            est += estabilizador(u, lado, mobilizado)
    juntar(est, 'estabilizadores', 'estabilizadores')
    return caminhao


def guincho():
    """Guincho principal (drawworks): tambor com o cabo enrolado, flanges, eixo e quadro."""
    x = xu(U_TAMBOR)
    pecas = [caixa((1.7, 1.9, 0.12), (x, 0, Z_DECK + 0.06), 'clay')]
    for lado in (-1, 1):
        pecas.append(caixa((1.2, 0.1, 0.85), (x, lado * 0.84, Z_DECK + 0.12 + 0.425), 'clay', chanfro=0.03))
        pecas.append(cilindro(0.46, 0.07, (x, lado * 0.7, Z_TAMBOR), 'carbono', rot=EIXO_Y, lados=40))
        pecas.append(cilindro(0.4, 0.12, (x, lado * 0.58, Z_TAMBOR), 'carbono', rot=EIXO_Y, lados=40))  # cubo do freio
    pecas.append(cilindro(R_TAMBOR, 1.06, (x, 0, Z_TAMBOR), 'aco', rot=EIXO_Y, lados=40))
    # voltas de cabo no tambor (ranhuras)
    for k in range(9):
        y = -0.48 + k * 0.12
        pecas.append(cilindro(R_TAMBOR + 0.025, 0.07, (x, y, Z_TAMBOR), 'aco', rot=EIXO_Y, lados=32))
    pecas.append(cilindro(0.08, 1.85, (x, 0, Z_TAMBOR), 'aco', rot=EIXO_Y, lados=16))
    return juntar(pecas, 'guincho', 'icamento')


# ---------------------------------------------------------------- mastro

def trelica_aberta(q, z0, z1, larg, prof, paineis, r_perna, r_laco, nome, grupo='mastro'):
    """Seção de mastro treliçada retangular: costas e laterais contraventadas, face do poço (+x local) aberta."""
    d, w = prof / 2, larg / 2
    pecas = []
    for cx, cy in ((-d, -w), (-d, w), (d, w), (d, -w)):
        pecas.append(cano(q.p(cx, cy, z0), q.p(cx, cy, z1), r_perna, 'clay', lados=12))
    h = (z1 - z0) / paineis
    for i in range(paineis + 1):
        z = z0 + i * h
        pecas.append(cano(q.p(-d, -w, z), q.p(-d, w, z), r_laco, 'clay', lados=8))
        pecas.append(cano(q.p(-d, -w, z), q.p(d, -w, z), r_laco, 'clay', lados=8))
        pecas.append(cano(q.p(-d, w, z), q.p(d, w, z), r_laco, 'clay', lados=8))
        if i in (0, paineis):
            pecas.append(cano(q.p(d, -w, z), q.p(d, w, z), r_laco * 1.5, 'clay', lados=8))
        if i < paineis:
            s = 1 if i % 2 == 0 else -1
            z2 = z + h
            pecas.append(cano(q.p(-d, -w * s, z), q.p(-d, w * s, z2), r_laco, 'clay', lados=8))
            pecas.append(cano(q.p(-d * s, -w, z), q.p(d * s, -w, z2), r_laco, 'clay', lados=8))
            pecas.append(cano(q.p(-d * s, w, z), q.p(d * s, w, z2), r_laco, 'clay', lados=8))
    return juntar(pecas, nome, grupo)


def mastro(q, z_sup, erguido):
    """Mastro telescópico de duas seções. Devolve a posição local (z) do centro das polias do coroamento."""
    comp_i, larg_i, prof_i = INF
    comp_s, larg_s, prof_s = SUP
    trelica_aberta(q, 0, comp_i, larg_i, prof_i, 12, 0.07, 0.034, 'mastro inferior')
    trelica_aberta(q, z_sup, z_sup + comp_s, larg_s, prof_s, 13, 0.06, 0.03, 'mastro superior')
    T = z_sup + comp_s
    pe = [caixa_q(q, (prof_i + 0.12, larg_i + 0.06, 0.3), 0, 0, 0.15, 'clay', chanfro=0.02)]
    # olhais dos cilindros de elevação e âncora da linha morta no pé do mastro
    for lado in (-1, 1):
        pe.append(caixa_q(q, (0.3, 0.3, 0.4), -prof_i / 2, lado * (larg_i / 2 + 0.12), A_RAMPA, 'clay', chanfro=0.02))
    # guia da seção superior no topo da inferior (colar em U: costas e laterais)
    pe.append(caixa_q(q, (0.12, larg_i + 0.1, 0.3), -prof_i / 2, 0, comp_i - 0.15, 'clay'))
    for lado in (-1, 1):
        pe.append(caixa_q(q, (prof_i + 0.1, 0.12, 0.3), 0, lado * larg_i / 2, comp_i - 0.15, 'clay'))
    # quadro do coroamento
    pe.append(caixa_q(q, (1.0, 1.6, 0.3), 0.05, 0, T + 0.15, 'clay', chanfro=0.03))
    if erguido:
        pe += plataforma_torrista(q)
    juntar(pe, 'mastro acessorios', 'mastro')

    zs = T + 0.3 + R_POLIA + 0.03
    polias = [cilindro(R_POLIA, 0.09, q.p(X_POLIA, y, zs), 'aco', rot=EIXO_Y, lados=40) for y in Y_POLIAS]
    for y in Y_POLIAS:
        polias.append(cilindro(R_POLIA * 0.55, 0.13, q.p(X_POLIA, y, zs), 'carbono', rot=EIXO_Y, lados=24))
    polias.append(cilindro(0.06, 1.15, q.p(X_POLIA, 0, zs), 'aco', rot=EIXO_Y, lados=16))
    for lado in (-1, 1):
        polias.append(caixa_q(q, (0.28, 0.14, zs - T - 0.3 + 0.12), X_POLIA, lado * 0.52, (T + 0.3 + zs + 0.12) / 2, 'carbono'))
    juntar(polias, 'coroamento', 'icamento')
    return zs


def plataforma_torrista(q):
    """Plataforma do torrista (racking board) em U, aberta para o mastro: o bloco passa no meio."""
    z = Z_PLATAFORMA_TORRE
    x0 = SUP[2] / 2
    x1 = 1.95
    pecas = []
    for lado in (-1, 1):
        pecas.append(caixa_q(q, (x1 - x0, 0.6, 0.08), (x0 + x1) / 2, lado * 0.85, z, 'clay'))
        pecas.append(cano(q.p(x0, lado * 0.62, z), q.p(x0, lado * 0.65, z), 0.04, 'clay', lados=8))
        # guarda-corpo das laterais
        for xx in (x0 + 0.1, (x0 + x1) / 2, x1 - 0.05):
            pecas.append(cano(q.p(xx, lado * 1.13, z), q.p(xx, lado * 1.13, z + 1.0), 0.028, 'clay', lados=8))
        pecas.append(cano(q.p(x0 + 0.1, lado * 1.13, z + 1.0), q.p(x1 - 0.05, lado * 1.13, z + 1.0), 0.032, 'clay', lados=8))
        # mão-francesa até o mastro
        pecas.append(cano(q.p(x1 - 0.1, lado * 0.85, z - 0.04), q.p(x0, lado * 0.65, z - 1.4), 0.035, 'clay', lados=8))
    pecas.append(caixa_q(q, (0.35, 2.3, 0.08), x1 - 0.175, 0, z, 'clay'))
    pecas.append(cano(q.p(x1 - 0.05, -1.13, z + 1.0), q.p(x1 - 0.05, 1.13, z + 1.0), 0.032, 'clay', lados=8))
    return pecas


def cilindros_elevacao(q):
    pecas = []
    for lado in (-1, 1):
        y = lado * 1.12
        b = Vector((xu(U_RAMPA), y, Z_RAMPA))
        a = q.p(-INF[2] / 2, y, A_RAMPA)
        d = a - b
        n = d.normalized()
        pecas.append(caixa((0.35, 0.22, Z_RAMPA - Z_DECK), (b.x, y, (Z_RAMPA + Z_DECK) / 2), 'clay'))
        pecas.append(cano(b, b + n * min(2.9, d.length - 0.3), 0.13, 'clay', lados=20))
        pecas.append(cano(b + n * 1.0, a, 0.075, 'aco', lados=16))
        pecas.append(cilindro(0.1, 0.3, b, 'carbono', rot=EIXO_Y, lados=16))
        pecas.append(cilindro(0.1, 0.36, a, 'carbono', rot=EIXO_Y, lados=16))
    return juntar(pecas, 'cilindros de elevacao')


# ---------------------------------------------------------------- içamento

def gancho(q, z_topo, espessura=0.11):
    """Gancho em J (perfil extrudado) com a haste no eixo local z."""
    R, r, H = 0.2, 0.09, 0.3
    off = (R + r) / 2
    arco = [math.radians(180 + k * 220 / 14) for k in range(15)]
    pts = [(-R + off, H)]
    pts += [(R * math.cos(a) + off, R * math.sin(a)) for a in arco]
    pts += [(r * math.cos(a) + off, r * math.sin(a)) for a in reversed(arco)]
    pts.append((-r + off, H))
    o = perfil(pts, espessura, q.p(0, 0, z_topo - H), 'aco', 'gancho')
    o.rotation_euler = q.rot
    return o


def bloco(q):
    """Bloco móvel (traveling block) com polias, olhal e gancho. Origem no eixo das polias - 0,2."""
    pecas = [caixa_q(q, (0.44, 0.64, 0.66), 0, 0, -0.13, 'carbono', chanfro=0.08)]
    for y in Y_POLIAS_B:
        pecas.append(cilindro(R_POLIA_B, 0.1, q.p(0, y, 0.2), 'aco', rot=EIXO_Y, lados=32))
    pecas.append(cilindro(0.06, 0.78, q.p(0, 0, 0.2), 'aco', rot=EIXO_Y, lados=16))
    pecas.append(cano(q.p(0, 0, -0.45), q.p(0, 0, -0.82), 0.065, 'aco', lados=16))
    pecas.append(cilindro(0.11, 0.1, q.p(0, 0, -0.5), 'carbono', lados=16))
    pecas.append(gancho(q, -0.8))
    return juntar(pecas, 'bloco movel', 'icamento')


def cabo(a, b):
    return cano(a, b, R_CABO, 'carbono', lados=10)


# ---------------------------------------------------------------- locação

def plataforma():
    """Plataforma de trabalho (rig floor) sobre a cabeça de poço: piso com abertura, pernas, guarda-corpo e escada."""
    x0, x1, y0 = -1.3, 1.7, 1.6
    xc = (x0 + x1) / 2
    piso = caixa((x1 - x0, 2 * y0, 0.16), (xc, 0, Z_PISO - 0.08), 'clay', chanfro=0.02)
    subtrair(piso, cilindro(0.4, 0.6, (0, 0, Z_PISO), None))
    pecas = [piso]
    # vigas do piso e rodapé
    for lado in (-1, 1):
        pecas.append(caixa((x1 - x0, 0.12, 0.22), (xc, lado * (y0 - 0.06), Z_PISO - 0.27), 'carbono'))
    pecas.append(caixa((0.12, 2 * y0, 0.22), (x1 - 0.06, 0, Z_PISO - 0.27), 'carbono'))
    pecas.append(caixa((0.12, 2 * y0, 0.22), (x0 + 0.06, 0, Z_PISO - 0.27), 'carbono'))
    pecas.append(caixa((x1 - x0, 0.03, 0.12), (xc, y0 - 0.015, Z_PISO + 0.06), 'carbono'))
    pecas.append(caixa((0.03, 2 * y0, 0.12), (x1 - 0.015, 0, Z_PISO + 0.06), 'carbono'))
    pecas.append(caixa((0.45 - x0, 0.03, 0.12), ((x0 + 0.45) / 2, -y0 + 0.015, Z_PISO + 0.06), 'carbono'))
    pecas.append(caixa((x1 - 1.35, 0.03, 0.12), ((x1 + 1.35) / 2, -y0 + 0.015, Z_PISO + 0.06), 'carbono'))
    # pernas e contraventamento
    px = (x0 + 0.12, x1 - 0.12)
    py = (-(y0 - 0.12), y0 - 0.12)
    for x in px:
        for y in py:
            pecas.append(caixa((0.16, 0.16, Z_PISO - 0.38), (x, y, (Z_PISO - 0.38) / 2), 'clay'))
            pecas.append(caixa((0.4, 0.4, 0.05), (x, y, 0.025), 'carbono'))
    for y in py:
        pecas.append(cano((px[0], y, 0.25), (px[1], y, Z_PISO - 0.45), 0.045, 'clay', lados=8))
        pecas.append(cano((px[1], y, 0.25), (px[0], y, Z_PISO - 0.45), 0.045, 'clay', lados=8))
    pecas.append(cano((px[1], py[0], 0.25), (px[1], py[1], Z_PISO - 0.45), 0.045, 'clay', lados=8))
    pecas.append(cano((px[1], py[1], 0.25), (px[1], py[0], Z_PISO - 0.45), 0.045, 'clay', lados=8))
    # guarda-corpo em três lados (o lado do caminhão fica livre)
    pecas += guarda_corpo([(0.45, -y0 + 0.05), (x0 + 0.05, -y0 + 0.05)], Z_PISO)
    pecas += guarda_corpo([(1.35, -y0 + 0.05), (x1 - 0.05, -y0 + 0.05), (x1 - 0.05, y0 - 0.05), (x0 + 0.05, y0 - 0.05)], Z_PISO)
    # escada descendo para o lado da câmera (-y)
    ye = -y0 - Z_PISO / math.tan(math.radians(42))
    degraus = 10
    for lado in (0.45, 1.35):
        pecas.append(cano((lado, -y0, Z_PISO - 0.05), (lado, ye, 0.0), 0.05, 'clay', lados=8))
        pecas.append(cano((lado, -y0, Z_PISO + 1.0), (lado, ye, 0.9), 0.03, 'clay', lados=8))
        pecas.append(cano((lado, ye, 0.0), (lado, ye, 0.9), 0.03, 'clay', lados=8))
    for k in range(1, degraus):
        t = k / degraus
        pecas.append(caixa((0.9, 0.22, 0.04), (0.9, -y0 + (ye + y0) * t, Z_PISO * (1 - t)), 'clay'))
    return juntar(pecas, 'plataforma de trabalho', 'plataforma')


def cabeca_poco():
    """Cabeça de poço simples: revestimento, cabeça de revestimento, cabeça de produção com saídas e carretel até o piso."""
    pecas = [
        cilindro(0.17, 0.32, (0, 0, -0.06), 'aco'),
        cilindro(0.27, 0.4, (0, 0, 0.3), 'aco', chanfro=0.02),
        flange(0.36, 0.07, (0, 0, 0.535), 'aco'),
        cilindro(0.23, 0.32, (0, 0, 0.73), 'aco'),
        flange(0.33, 0.07, (0, 0, 0.925), 'aco'),
        cilindro(0.17, Z_PISO - 0.2 - 0.96, (0, 0, (0.96 + Z_PISO - 0.2) / 2), 'aco'),
        flange(0.26, 0.06, (0, 0, 1.4), 'aco'),
    ]
    for lado in (-1, 1):
        pecas.append(cano((0, lado * 0.22, 0.73), (0, lado * 0.52, 0.73), 0.05, 'aco', lados=16))
        pecas.append(valvula_gaveta((0, lado * 0.64, 0.73), r=0.05, eixo='y', mat_volante='carbono'))
        pecas.append(cano((0, lado * 0.76, 0.73), (0, lado * 1.0, 0.73), 0.05, 'aco', lados=16))
    return juntar(pecas, 'cabeca de poco')


# ---------------------------------------------------------------- geometria das duas configurações

def _angulo(f, alvo, lo, hi):
    for _ in range(60):
        mid = (lo + hi) / 2
        if f(mid) < alvo:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def quadro_transporte():
    """Mastro deitado para a frente: as pernas de trás apoiam no descanso sobre a cabine."""
    alvo = 3.25 + 0.07

    def z_no_descanso(alfa):
        q = Quadro(PIVO, -(PI / 2 - alfa))
        a, b = q.p(-INF[2] / 2, 0, 0), q.p(-INF[2] / 2, 0, 1)
        s = (xu(2.7) - a.x) / (b.x - a.x)
        return (a + (b - a) * s).z

    alfa = _angulo(z_no_descanso, alvo, 0.0, 0.4)
    return Quadro(PIVO, -(PI / 2 - alfa))


def quadro_erguido(zs):
    """Mastro erguido e inclinado sobre o poço: o centro das polias do coroamento fica no eixo do poço (x = 0)."""
    theta = _angulo(lambda t: Quadro(PIVO, t).p(X_POLIA, 0, zs).x, 0.0, 0.0, 0.3)
    return Quadro(PIVO, theta)


# ---------------------------------------------------------------- montagem

def montar_transporte():
    limpar()
    transportador(False)
    guincho()
    q = quadro_transporte()
    zs = mastro(q, Z_SUP_TRANSP, False)
    cilindros_elevacao(q)
    # bloco no suporte do para-choque, gancho apoiado
    qb = Quadro((xu(-0.45), 0, 0.9 + 1.3 + 0.02), 0)
    bloco(qb)
    cabos = []
    crown = lambda y, s: q.p(X_POLIA + s * R_POLIA * 0.7, y, zs - R_POLIA * 0.7)
    blk = lambda y, s: qb.p(s * R_POLIA_B, y, 0.2)
    cabos.append(cabo(crown(Y_POLIAS[0], -1), blk(Y_POLIAS_B[0], -1)))
    cabos.append(cabo(crown(Y_POLIAS[0], 1), blk(Y_POLIAS_B[0], 1)))
    cabos.append(cabo(crown(Y_POLIAS[1], -1), blk(Y_POLIAS_B[1], -1)))
    cabos.append(cabo(crown(Y_POLIAS[1], 1), blk(Y_POLIAS_B[1], 1)))
    # linha rápida: do tambor sobe para dentro do mastro e corre até o coroamento
    tambor = Vector((xu(U_TAMBOR), Y_POLIAS[0], Z_TAMBOR + R_TAMBOR + 0.02))
    meio = q.p(-0.1, Y_POLIAS[0], 2.0)
    cabos.append(cabo(tambor, meio))
    cabos.append(cabo(meio, q.p(X_POLIA - R_POLIA, Y_POLIAS[0], zs)))
    # linha morta: do coroamento até a âncora no pé do mastro
    ancora = q.p(INF[2] / 2 + 0.12, 0.45, 0.4)
    cabos.append(caixa_q(q, (0.2, 0.25, 0.3), INF[2] / 2 + 0.12, 0.45, 0.4, 'carbono'))
    cabos.append(cabo(q.p(X_POLIA, Y_POLIAS[2], zs - R_POLIA), ancora))
    juntar(cabos, 'cabos', 'icamento')
    # virar 180° em torno de Z: cabine para o lado da câmera
    c = Vector((X_FRENTE + COMP / 2, 0, 0))
    giro = Matrix.Translation(c) @ Matrix.Rotation(PI, 4, 'Z') @ Matrix.Translation(-c)
    for o in bpy.data.objects:
        if o.type == 'MESH':
            o.matrix_world = giro @ o.matrix_world


def montar_mobilizada():
    limpar()
    # locação: placa com antepoço (cellar) em volta da cabeça de poço
    solo = base_solo((28.5, 19.0, 0.3), (-3.0, 0, -0.15))
    subtrair(solo, caixa((1.7, 1.7, 0.6), (0, 0, 0.08), None))
    transportador(True)
    guincho()
    T = INF[0] - SOBREPOS + SUP[0]
    zs = T + 0.3 + R_POLIA + 0.03
    q = quadro_erguido(zs)
    mastro(q, INF[0] - SOBREPOS, True)
    cilindros_elevacao(q)
    cabeca_poco()
    plataforma()
    # bloco móvel pendurado no eixo do poço
    qb = Quadro((0, 0, Z_BLOCO), 0)
    bloco(qb)
    crown = lambda y, s: q.p(X_POLIA + s * R_POLIA, y, zs)
    blk = lambda y, s: Vector((s * R_POLIA_B, y, Z_BLOCO + 0.2))
    cabos = []
    tambor = Vector((xu(U_TAMBOR) + 0.1, Y_POLIAS[0], Z_TAMBOR + R_TAMBOR + 0.02))
    cabos.append(cabo(tambor, crown(Y_POLIAS[0], -1)))                      # linha rápida
    cabos.append(cabo(crown(Y_POLIAS[0], 1), blk(Y_POLIAS_B[0], 1)))         # 4 linhas entre coroamento e bloco
    cabos.append(cabo(blk(Y_POLIAS_B[0], -1), crown(Y_POLIAS[1], -1)))
    cabos.append(cabo(crown(Y_POLIAS[1], 1), blk(Y_POLIAS_B[1], 1)))
    cabos.append(cabo(blk(Y_POLIAS_B[1], -1), crown(Y_POLIAS[2], -1)))
    ancora = q.p(INF[2] / 2 + 0.12, 0.45, 0.4)                              # linha morta até a âncora no pé do mastro
    cabos.append(caixa_q(q, (0.2, 0.25, 0.3), INF[2] / 2 + 0.12, 0.45, 0.4, 'carbono'))
    cabos.append(cabo(crown(Y_POLIAS[2], 1), ancora))
    juntar(cabos, 'cabos', 'icamento')
    # estais: do topo do mastro (e da plataforma do torrista) até as âncoras no solo
    est = []
    for ax, ay in ANCORAS:
        lado = 1 if ay > 0 else -1
        frente = 1 if ax > 0 else -1
        est.append(caixa((0.55, 0.55, 0.22), (ax, ay, 0.11), 'carbono', chanfro=0.03))
        est.append(cano((ax, ay, 0.2), (ax, ay, 0.45), 0.05, 'aco', lados=12))
        topo = q.p(frente * SUP[2] / 2, lado * SUP[1] / 2, T - 0.3)
        est.append(cano(topo, (ax, ay, 0.45), R_ESTAI, 'carbono', lados=8))
        if frente > 0:
            meio = q.p(SUP[2] / 2, lado * SUP[1] / 2, Z_PLATAFORMA_TORRE)
            est.append(cano(meio, (ax, ay, 0.45), R_ESTAI, 'carbono', lados=8))
    juntar(est, 'estais', 'estais')


def variantes():
    """Cada variante parte dos materiais originais e pinta só o componente de vermelho."""
    orig = {o.name: list(o.data.materials) for o in bpy.data.objects if o.type == 'MESH'}

    def restaurar():
        for o in bpy.data.objects:
            if o.name in orig:
                o.data.materials.clear()
                for m in orig[o.name]:
                    o.data.materials.append(m)

    def v(*grupos):
        def prep():
            restaurar()
            for g in grupos:
                destacar(grupo(g))
        return prep

    return {'externo': v(), 'mastro': v('mastro'), 'icamento': v('icamento'), 'plataforma': v('plataforma')}


RAPIDO = os.environ.get('SONDA_RAPIDO') == '1'
SO = os.environ.get('SONDA_SO', '')
OPC = dict(tamanhos=(512,), amostras=48, detalhe=[]) if RAPIDO else dict(amostras=48)

if SO in ('', 'transporte'):
    montar_transporte()
    renderizar('sonda-transporte', **OPC)
if SO in ('', 'mobilizada'):
    montar_mobilizada()
    renderizar('sonda-mobilizada', variantes(), **OPC)
