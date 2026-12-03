import { describe, expect, it } from 'vitest';
import { afastarIguais } from './eventos';

describe('afastarIguais', () => {
  it('não mexe em eventos de meses diferentes', () => {
    expect(afastarIguais([10, 20, 31])).toEqual([0, 0, 0]);
  });
  it('afasta lado a lado, centrados no mês, os eventos do mesmo mês', () => {
    expect(afastarIguais([45, 45], 14)).toEqual([-7, 7]);
    expect(afastarIguais([45, 44, 45, 45], 14)).toEqual([-14, 0, 0, 14]);
  });
  it('trata meses fracionados pelo mês arredondado', () => {
    expect(afastarIguais([24.9, 25], 10)).toEqual([-5, 5]);
  });
});
