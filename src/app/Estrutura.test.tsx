import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { BarraTitulo } from './BarraTitulo';
import { MenuFluxo } from './Estrutura';
import ranking from '../features/ranking/RankingPage.tsx?raw';
import ficha from '../features/well/WellPage.tsx?raw';
import acompanhamento from '../features/tracking/TrackingPage.tsx?raw';
import resultados from '../features/results/ResultsPage.tsx?raw';

const menu = (el: React.ReactElement) => renderToStaticMarkup(<MemoryRouter>{el}</MemoryRouter>);

describe('MenuFluxo', () => {
  it('marca só o link da tela ativa com aria-current', () => {
    const html = menu(<MenuFluxo ativo="acompanhamento" />);
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
    expect(html).toMatch(/aria-current="page" href="\/acompanhamento"/);
  });

  it('cada link tem title, para o menu só com ícones', () => {
    const html = menu(<MenuFluxo ativo="ranking" />);
    for (const t of ['Ranking de poços', 'Ficha do poço', 'Acompanhamento', 'Resultados']) expect(html).toContain(`title="${t}"`);
  });

  it('mostra a contagem do Acompanhamento recebida da página', () => {
    expect(menu(<MenuFluxo ativo="acompanhamento" nAcompanhamento={7} />)).toMatch(/Acompanhamento<\/span><span[^>]*>7</);
  });

  it('aberto como gaveta, ganha a classe que o mostra', () => {
    expect(menu(<MenuFluxo ativo="ranking" aberto />)).toContain('class="rv-menu rv-menu-aberto"');
    expect(menu(<MenuFluxo ativo="ranking" />)).not.toContain('rv-menu-aberto');
  });
});

describe('BarraTitulo com menu', () => {
  it('tem o botão ☰ que controla o menu, escondido fora da gaveta', () => {
    const html = renderToStaticMarkup(<BarraTitulo onMenu={() => {}} menuAberto={false} />);
    expect(html).toContain('aria-label="Abrir menu"');
    expect(html).toContain('aria-controls="rv-menu"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toMatch(/class="rv-so-gaveta[^"]*"[^>]*style="display:none/);
  });
});

describe('páginas do Fluxo', () => {
  it('usam a Estrutura em vez de uma cópia do menu', () => {
    for (const [f, src] of Object.entries({ ranking, ficha, acompanhamento, resultados })) {
      expect(src, f).not.toContain('aria-label="Navegação"');
      expect(src, f).toMatch(/<Estrutura ativo="/);
    }
  });
});
