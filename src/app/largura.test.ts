import { afterEach, describe, expect, it, vi } from 'vitest';
import { assinarLargura, faixaDe, PONTOS } from './largura';
import css from '../styles/responsivo.css?raw';

describe('faixaDe', () => {
  it.each([
    [2560, 'desktop'], [1440, 'desktop'], [1280, 'desktop'],
    [1279, 'compacto'], [1100, 'compacto'], [1024, 'compacto'],
    [1023, 'tablet'], [800, 'tablet'], [768, 'tablet'],
    [767, 'celular'], [390, 'celular'], [360, 'celular'],
  ])('%i px → %s', (w, faixa) => {
    expect(faixaDe(w)).toBe(faixa);
  });
});

describe('assinarLargura', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('avisa quando uma consulta de largura muda e para de avisar ao cancelar', () => {
    const ouvintes: Array<() => void> = [];
    vi.stubGlobal('window', {
      matchMedia: () => ({ addEventListener: (_: string, f: () => void) => ouvintes.push(f), removeEventListener: (_: string, f: () => void) => ouvintes.splice(ouvintes.indexOf(f), 1) }),
    });
    const cb = vi.fn();
    const cancelar = assinarLargura(cb);
    expect(ouvintes).toHaveLength(3);
    ouvintes[1]();
    expect(cb).toHaveBeenCalledTimes(1);
    cancelar();
    expect(ouvintes).toHaveLength(0);
  });
});

describe('responsivo.css', () => {
  it('usa os mesmos pontos de quebra de largura.ts', () => {
    for (const px of Object.values(PONTOS)) expect(css).toContain(`(max-width: ${px - 0.02}px)`);
  });
});
