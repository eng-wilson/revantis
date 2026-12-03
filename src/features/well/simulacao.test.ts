import { describe, expect, it } from 'vitest';
import { producaoSimulada } from './simulacao';

// 7-CAM-1432-RN: produz 118,7 bbl/dia, a curva espera 171,1 (ganho 52,4)
const base = { agora: 118.7, ganho: 52.4, inicioSonda: 45.5, fimSonda: 45.63, declinio: 0.018 };

describe('producaoSimulada', () => {
  it('antes da sonda segue a produção atual', () => {
    expect(producaoSimulada({ ...base, mult: 1, t: 45.2 })).toBeCloseTo(118.7, 5);
  });

  it('zero enquanto a sonda está no poço', () => {
    expect(producaoSimulada({ ...base, mult: 1, t: 45.55 })).toBe(0);
  });

  it('se der certo volta à produção atual mais o ganho', () => {
    expect(producaoSimulada({ ...base, mult: 1, t: 45.63 })).toBeCloseTo(171.1, 5);
  });

  it('faixa pessimista soma só parte do ganho à produção atual', () => {
    expect(producaoSimulada({ ...base, mult: 0.75, t: 45.63 })).toBeCloseTo(118.7 + 0.75 * 52.4, 5);
  });

  it('declina depois da sonda', () => {
    expect(producaoSimulada({ ...base, mult: 1, t: 45.63 + 12 })).toBeCloseTo(171.1 * Math.exp(-0.018 * 12), 5);
  });

  it('poço parado: só o ganho, como antes', () => {
    expect(producaoSimulada({ ...base, agora: 0, mult: 1, t: 45.63 })).toBeCloseTo(52.4, 5);
  });
});
