import { describe, expect, it } from 'vitest';
import { areaEntre } from './anpRanking';

const pts = (s: string) => s.split(' ').map((p) => p.split(',').map(Number));

describe('areaEntre (Histórico de rendimento)', () => {
  it('só cobre os meses que têm curva', () => {
    const real = '0,18.5 6,18.5 12,18.5 17,18.5 23,8 29,3';
    const curva = '23,2 29,2'; // curva começa no 5º mês
    const xs = pts(areaEntre(real, curva)).map(([x]) => x);
    expect(Math.min(...xs)).toBe(23);
    expect(xs.sort()).toEqual([23, 23, 29, 29]);
  });

  it('com curva em todos os meses usa todos os pontos', () => {
    const real = '0,10 32,12 64,14';
    const curva = '0,5 32,5 64,5';
    expect(areaEntre(real, curva)).toBe('0,5 32,5 64,5 64,14 32,12 0,10');
  });

  it('sem curva não desenha área', () => {
    expect(areaEntre('0,10 32,12', '')).toBe('');
  });
});
