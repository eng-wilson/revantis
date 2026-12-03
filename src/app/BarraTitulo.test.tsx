import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { BarraTitulo } from './BarraTitulo';
import ranking from '../features/ranking/RankingPage.tsx?raw';
import ficha from '../features/well/WellPage.tsx?raw';
import acompanhamento from '../features/tracking/TrackingPage.tsx?raw';
import resultados from '../features/results/ResultsPage.tsx?raw';
import estrutura from './Estrutura.tsx?raw';

describe('BarraTitulo', () => {
  it('barra tem altura fixa e não encolhe', () => {
    const html = renderToStaticMarkup(<BarraTitulo />);
    expect(html).toContain('height:36px');
    expect(html).toContain('box-sizing:border-box');
    expect(html).toContain('flex:0 0 auto');
    expect(html).toContain('overflow:hidden');
    expect(html).not.toContain('min-height');
    expect(html).not.toContain('flex-wrap');
  });

  it('barra mostra o slogan', () => {
    expect(renderToStaticMarkup(<BarraTitulo />)).toContain('Inteligência para campos maduros');
  });

  it('nenhuma página do Fluxo escreve a barra à mão', () => {
    for (const [f, src] of Object.entries({ ranking, ficha, acompanhamento, resultados })) {
      expect(src, f).not.toContain('Inteligência para campos maduros');
      expect(src, f).toContain('<Estrutura ativo=');
    }
    // a barra chega às páginas pela Estrutura
    expect(estrutura).toContain('<BarraTitulo ');
  });
});
