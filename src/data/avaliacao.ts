/**
 * Veredito de uma restauração, o mesmo na ficha do poço e em Resultados.
 *
 * Compara o óleo médio 3 e 6 meses depois da sonda com a curva de Arps que o backend
 * ajusta só com os meses antes dela (/pocos/{nome}/serie?ref=). Resolveu quando chega a
 * 90% da curva em 3 meses e, se já houver 6 meses publicados, também na média dos 6.
 */
import { PREMISSAS, somaMeses } from './anp';

export interface MesAval { ym: string; oleo: number | null; esperado: number | null }
export type Veredito = 'resolveu' | 'nao_resolveu' | 'em_observacao' | 'sem_producao' | 'sem_janela' | 'sem_historico';
export interface Janela { meses: number; depois: number; referencia: number; pct: number; delta: number; barris: number }
export interface Avaliacao {
  veredito: Veredito;
  /** Média do óleo nos 3 meses antes do início da sonda. */
  antes: number;
  m3: Janela | null;
  m6: Janela | null;
  /** Meses depois do fim da sonda usados na avaliação (0 a 6). */
  mesesObs: number;
  /** AAAA-MM da próxima sonda, quando ela cortou a janela. */
  cortadoEm: string | null;
}

const media = (v: number[]) => (v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0);

export function avaliarRestauracao(a: {
  mesIni: string;
  mesFim: string;
  ultimoMes: string;
  proximaSonda: string | null;
  meses: MesAval[];
  /** Primeiro mês com dados; antes dele não há registro (e não quer dizer poço parado). */
  inicioDados?: string;
}): Avaliacao {
  const por = new Map(a.meses.map((m) => [m.ym, m]));
  // mês sem registro na ANP conta como 0 bbl/dia
  const oleo = (ym: string) => por.get(ym)?.oleo ?? 0;
  const antes = media([1, 2, 3].map((k) => oleo(somaMeses(a.mesIni, -k))));
  // sem os 3 meses antes da sonda na base, não dá para comparar
  if (a.inicioDados && somaMeses(a.mesIni, -3) < a.inicioDados) return { veredito: 'sem_historico', antes, m3: null, m6: null, mesesObs: 0, cortadoEm: null };
  const hist = Array.from({ length: 9 }, (_, k) => oleo(somaMeses(a.mesIni, -(k + 4)))).filter((v) => v > 0);
  const refHistorico = Math.max(media(hist), antes);

  const janela: string[] = [];
  let cortadoEm: string | null = null;
  for (let k = 1; k <= 6; k++) {
    const ym = somaMeses(a.mesFim, k);
    if (ym > a.ultimoMes) break;
    if (a.proximaSonda && ym >= a.proximaSonda) { cortadoEm = a.proximaSonda; break; }
    janela.push(ym);
  }

  const medir = (ms: string[]): Janela => {
    const depois = media(ms.map(oleo));
    const esp = ms.map((ym) => por.get(ym)?.esperado).filter((v): v is number => v != null);
    const referencia = esp.length ? media(esp) : refHistorico;
    const delta = depois - antes;
    return {
      meses: ms.length, depois, referencia,
      pct: referencia > 0 ? Math.round((depois / referencia) * 100) : 100,
      delta, barris: delta * PREMISSAS.diasMes * ms.length,
    };
  };

  const base = { antes, mesesObs: janela.length, cortadoEm };
  if (janela.length < 2) return { ...base, veredito: cortadoEm ? 'sem_janela' : 'em_observacao', m3: null, m6: null };
  const m3 = medir(janela.slice(0, 3));
  const m6 = janela.length >= 6 ? medir(janela) : null;
  if (Math.max(m3.referencia, m3.depois) < 1) return { ...base, veredito: 'sem_producao', m3, m6 };
  const meta = PREMISSAS.meta * 100;
  const ok = m3.pct >= meta && (!m6 || m6.pct >= meta);
  return { ...base, veredito: ok ? 'resolveu' : 'nao_resolveu', m3, m6 };
}
