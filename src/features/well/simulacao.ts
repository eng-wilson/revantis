/**
 * Produção simulada da intervenção no gráfico "Histórico e projeção", em bbl/dia.
 *
 * Antes da sonda o poço segue na produção atual; com a sonda no poço, zero; depois, a
 * produção atual mais o ganho (× mult: 1 se der certo, 0,75 a 1,15 na faixa, a chance de
 * sucesso no esperado), com declínio exponencial. `t` está em meses no eixo do gráfico.
 */
export function producaoSimulada(o: {
  t: number;
  agora: number;
  ganho: number;
  mult: number;
  inicioSonda: number;
  fimSonda: number;
  declinio: number;
}): number {
  if (o.t < o.inicioSonda) return o.agora;
  if (o.t < o.fimSonda) return 0;
  return (o.agora + o.ganho * o.mult) * Math.exp(-o.declinio * (o.t - o.fimSonda));
}
