import { describe, expect, it } from 'vitest';
import { geometriaGrafico } from './grafico';

describe('geometriaGrafico', () => {
  it('a partir de 760 px (ou sem medida) mantém o desenho do design', () => {
    expect(geometriaGrafico(null)).toEqual({ W: 760, X0: 40, X1: 600, curto: false });
    expect(geometriaGrafico(784)).toEqual({ W: 760, X0: 40, X1: 600, curto: false });
  });
  it('mais estreito, o viewBox tem a largura real: 1 unidade = 1 px e o texto não encolhe', () => {
    expect(geometriaGrafico(624)).toEqual({ W: 624, X0: 40, X1: 464, curto: false });
  });
  it('abaixo de 480 px usa rótulos curtos e reserva menos espaço à direita', () => {
    expect(geometriaGrafico(330)).toEqual({ W: 330, X0: 34, X1: 240, curto: true });
  });
  it('nunca fica abaixo de 280 px de desenho', () => {
    expect(geometriaGrafico(120).W).toBe(280);
  });
});
