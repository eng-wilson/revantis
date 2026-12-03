/**
 * Deslocamento horizontal (px) de cada marca de evento na faixa "EVENTOS" do gráfico.
 * Eventos do mesmo mês ficariam no mesmo ponto, um botão escondendo o outro: eles são
 * afastados lado a lado, centrados no mês, `passo` px um do outro.
 */
export function afastarIguais(meses: number[], passo = 14): number[] {
  const grupos = new Map<number, number[]>();
  meses.forEach((m, k) => {
    const g = grupos.get(Math.round(m)) ?? [];
    g.push(k);
    grupos.set(Math.round(m), g);
  });
  const out = meses.map(() => 0);
  for (const g of grupos.values()) g.forEach((k, j) => { out[k] = (j - (g.length - 1) / 2) * passo; });
  return out;
}
