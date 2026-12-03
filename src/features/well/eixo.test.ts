import { describe, expect, it } from 'vitest';
import { ladoDica, passoMeses } from './eixo';

describe('passoMeses', () => {
  it('sem medida, mantém a regra do design: 1, 2 ou 3 meses conforme o período', () => {
    expect(passoMeses(12, null)).toBe(1);
    expect(passoMeses(24, null)).toBe(2);
    expect(passoMeses(48, null)).toBe(3);
  });
  it('com espaço de sobra, mantém a regra do design', () => {
    expect(passoMeses(48, 780)).toBe(3);
    expect(passoMeses(48, 640)).toBe(3);
  });
  it('estreito, espaça os rótulos até caberem (≥ 38 px cada)', () => {
    expect(passoMeses(48, 500)).toBe(4);
    expect(passoMeses(48, 320)).toBe(6);
    expect(passoMeses(48, 200)).toBe(12);
  });
  it('nunca passa de 12 meses', () => {
    expect(passoMeses(120, 100)).toBe(12);
  });
});

describe('ladoDica', () => {
  it('sem medida, mantém a regra do design (passou de 420 de 640, abre à esquerda)', () => {
    expect(ladoDica(300, null)).toBe('direita');
    expect(ladoDica(500, null)).toBe('esquerda');
  });
  it('gráfico largo: mesma regra do design', () => {
    expect(ladoDica(300, 800)).toBe('direita');
    expect(ladoDica(500, 800)).toBe('esquerda');
  });
  it('estreito: abre do lado em que o balão cabe', () => {
    // 340 px: x=100 → 53 px da borda esquerda, 287 à direita
    expect(ladoDica(100, 340)).toBe('direita');
    // x=560 → 297 px à esquerda
    expect(ladoDica(560, 340)).toBe('esquerda');
  });
  it('não cabe de nenhum lado: centraliza', () => {
    expect(ladoDica(320, 340)).toBe('centro');
  });
});
