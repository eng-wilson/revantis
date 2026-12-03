import { useEffect, useState, useSyncExternalStore } from 'react';

/**
 * Faixas de largura da janela. As mesmas larguras estão nas media queries de
 * src/styles/responsivo.css (um teste confere que as duas listas batem).
 *
 *   desktop  ≥ 1280  layout do design, sem mudança
 *   compacto 1024–1279  menu só com ícones; painéis laterais mais estreitos
 *   tablet   768–1023  menu em gaveta; colunas empilham; a página rola
 *   celular  < 768  uma coluna; listas abrem o detalhe em tela própria
 */
export type Faixa = 'desktop' | 'compacto' | 'tablet' | 'celular';

/** Primeira largura (px) que já NÃO pertence à faixa: compacto é < 1280, e assim por diante. */
export const PONTOS = { compacto: 1280, tablet: 1024, celular: 768 } as const;

export function faixaDe(largura: number): Faixa {
  if (largura >= PONTOS.compacto) return 'desktop';
  if (largura >= PONTOS.tablet) return 'compacto';
  if (largura >= PONTOS.celular) return 'tablet';
  return 'celular';
}

/** Faixa abaixo de 1024 px: menu em gaveta e layout empilhado. */
export const empilha = (f: Faixa) => f === 'tablet' || f === 'celular';

const consultas = () => Object.values(PONTOS).map((px) => window.matchMedia(`(max-width: ${px - 0.02}px)`));

/** Chama `avisar` quando a janela cruza um ponto de quebra. Devolve a função que cancela. */
export function assinarLargura(avisar: () => void): () => void {
  const mqs = consultas();
  for (const mq of mqs) mq.addEventListener('change', avisar);
  return () => { for (const mq of mqs) mq.removeEventListener('change', avisar); };
}

/** Faixa atual da janela; re-renderiza só quando ela muda. */
export function useLargura(): Faixa {
  return useSyncExternalStore(assinarLargura, () => faixaDe(window.innerWidth), () => 'desktop');
}

/**
 * Largura (px) de um elemento, acompanhando mudanças de tamanho. Devolve o ref para pôr no
 * elemento e a largura (null até a primeira medida). Para desenhos SVG que precisam de
 * 1 unidade = 1 px, em vez de escalar o texto junto.
 */
export function useLarguraDe<T extends Element>(): [(el: T | null) => void, number | null] {
  const [el, setEl] = useState<T | null>(null);
  const [largura, setLargura] = useState<number | null>(null);
  useEffect(() => {
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setLargura(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [el]);
  return [setEl, largura];
}
