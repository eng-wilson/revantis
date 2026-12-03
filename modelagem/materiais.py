"""Amostra dos 6 materiais PBR da Revantis lado a lado: confere cor, metalness e roughness do render."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from revantis3d import *  # noqa: E402,F403

limpar()
base_solo((7.4, 1.6, 0.2), (0, 0, -0.1))
for i, m in enumerate(['clay', 'aco', 'cromo', 'concreto', 'carbono', 'vermelho']):
    esfera(0.5, (-3 + i * 1.2, 0, 0.5), m, m)
renderizar('materiais', tamanhos=(512,), amostras=48, detalhe=[''])
