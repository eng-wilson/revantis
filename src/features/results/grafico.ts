/**
 * Geometria do gráfico de óleo de um caso (Resultados > Casos).
 *
 * O design desenha num viewBox de 760 de largura. Num espaço menor, escalar esse desenho
 * encolhe o texto junto (a 330 px ele cairia para ~5 px). Abaixo de 760 px o viewBox passa
 * a ter a largura real do espaço, e as posições são recalculadas: o texto fica no tamanho
 * escrito. Abaixo de 480 px os rótulos da direita ficam curtos.
 */
export interface Geometria {
  /** Largura do viewBox. */
  W: number;
  /** Início e fim da área do gráfico; à direita de X1 ficam os rótulos "real" e "sem a sonda". */
  X0: number;
  X1: number;
  /** Rótulos curtos ("sem sonda" em vez de "sem a sonda", "≈" sem texto). */
  curto: boolean;
}

export function geometriaGrafico(largura: number | null): Geometria {
  if (largura == null || largura >= 760) return { W: 760, X0: 40, X1: 600, curto: false };
  const W = Math.max(280, Math.round(largura));
  const curto = W < 480;
  return curto ? { W, X0: 34, X1: W - 90, curto } : { W, X0: 40, X1: W - 160, curto };
}
