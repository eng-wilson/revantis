/**
 * De quantos em quantos meses o eixo X do gráfico "Histórico e projeção" ganha rótulo.
 *
 * O design usa 1, 2 ou 3 meses conforme o período. Num gráfico estreito isso põe um rótulo
 * ("abr 25", ~34 px) em cima do outro: o passo cresce (4, 6, 12) até cada rótulo ter
 * pelo menos 38 px. Sem a largura medida, vale a regra do design.
 */
const PASSOS = [1, 2, 3, 4, 6, 12];
const PX_POR_ROTULO = 38;

export function passoMeses(meses: number, larguraPx: number | null): number {
  const base = meses <= 12 ? 1 : meses <= 24 ? 2 : 3;
  if (larguraPx == null) return base;
  for (const p of PASSOS) if (p >= base && (meses / p) * PX_POR_ROTULO <= larguraPx) return p;
  return 12;
}

/**
 * Para que lado abre o balão de um mês ou de uma sonda no gráfico (x em unidades do
 * viewBox de 640). O design abre à esquerda depois de 420; num gráfico estreito o balão
 * (~200 px + 14 de folga) vai para o lado em que cabe, ou fica centralizado.
 */
export type Lado = 'direita' | 'esquerda' | 'centro';
export function ladoDica(x: number, larguraPx: number | null, dica = 214): Lado {
  const doDesign: Lado = x > 420 ? 'esquerda' : 'direita';
  if (larguraPx == null || larguraPx >= 640) return doDesign;
  const esq = (larguraPx * x) / 640, dir = larguraPx - esq;
  const cabe = { direita: dir >= dica, esquerda: esq >= dica, centro: true };
  if (cabe[doDesign]) return doDesign;
  if (cabe.esquerda) return 'esquerda';
  if (cabe.direita) return 'direita';
  return 'centro';
}
