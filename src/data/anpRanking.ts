/**
 * Fila de poços com dados reais da ANP: os poços da operadora que mais
 * produzem abaixo da própria curva de declínio de Arps. A curva vem do
 * backend (/operadoras/{op}/pocos?incluir=curva e /pocos/{nome}/serie).
 * É cálculo (selo Cálculo), não um modelo de IA.
 */
import { useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { ApiError, api } from '../api';
import type { CurvaArps, Intervencao, PocoComCurva, SeriePoco, SituacaoPoco } from '../api';
import { GUARDA, mes, mesCurto, mesmoNome, nf, somaMeses, titulo } from './anp';

export const N_FILA = 12;
/** Por campo, a fila guarda os 10 primeiros: a aba do campo mostra estes em detalhe no mapa. */
export const N_POR_CAMPO = 10;
const JANELA = 6; // "há 6 meses" nos motivos e nos vizinhos
/** Curvas que servem para priorizar. O backend pede para não usar o desvio de histórico curto. */
const CURVA_VALIDA = new Set(['boa', 'ajuste_fraco', 'sem_declinio']);
const ESPERADO_MIN = 3; // bbl/dia
const DESVIO_MAX = 0.8; // entra se produz menos de 80% do esperado

const r2 = (v: number) => Math.round(v * 100) / 100;

/** Meses entre dois 'AAAA-MM' (b − a). */
export const mesesEntre = (a: string, b: string) => {
  const [y1, m1] = a.split('-').map(Number), [y2, m2] = b.split('-').map(Number);
  return y2 * 12 + m2 - (y1 * 12 + m1);
};

/**
 * Valor da curva de Arps do backend num mês. Reproduz o esperado_bbl_dia da API:
 * exponencial q = qi·e^(−Di·t), hiperbólica q = qi/(1 + b·Di·t)^(1/b), plana q = qi; t em anos desde o início do ajuste.
 * Antes do início do ajuste não há curva (null).
 */
export function esperadoEm(c: CurvaArps | null | undefined, ym: string): number | null {
  if (!c || c.qi_bbl_dia == null || !c.inicio_ajuste) return null;
  const dm = mesesEntre(c.inicio_ajuste, ym);
  if (dm < 0) return null;
  if (c.modelo === 'plano') return c.qi_bbl_dia;
  const t = dm / 12, di = c.di_anual || 0, b = c.b || 0;
  return b > 0 ? c.qi_bbl_dia / Math.pow(1 + b * di * t, 1 / b) : c.qi_bbl_dia * Math.exp(-di * t);
}

/** Dispersão em torno da curva, pela qualidade do ajuste: vira a faixa do ganho. */
export const espalhamentoDe = (q?: string | null) => (q === 'boa' ? 0.15 : q === 'sem_declinio' ? 0.25 : 0.35);
export const confiancaDe = (q?: string | null): 'Alta' | 'Média' | 'Baixa' => (q === 'boa' ? 'Alta' : q === 'sem_declinio' ? 'Média' : 'Baixa');

// ---------- base: todos os poços produtores com a curva do backend ----------

/** p = poço, c = campo, a = óleo 6 meses antes, n = óleo no último mês (bbl/dia), x/y = longitude/latitude da base (ANP). */
export interface PocoMes { p: string; c: string; a: number; n: number; x: number | null; y: number | null }

/** Poço da fila, com o que a linha precisa (12 meses, curva e situação). */
export interface PocoFila extends PocoMes {
  e: number; // esperado pela curva no último mês
  u: number[]; // óleo nos 12 meses
  ue: (number | null)[]; // curva nos 12 meses
  curva: CurvaArps;
  sit: string; met: string; ui: string; dui: string;
  /** Posição na fila de toda a operadora (1 = maior ganho). */
  g: number;
  /** Está entre os N_FILA primeiros da operadora. */
  top: boolean;
}

export interface BaseRanking { ultimoMes: string; mesAntes: string; pocos: PocoMes[]; fila: PocoFila[]; comQueda: number }

export const baseRankingQuery = (operadora: string) => ({
  queryKey: ['anp', 'ranking-curvas', operadora],
  ...GUARDA,
  queryFn: async ({ signal }: { signal: AbortSignal }): Promise<BaseRanking> => {
    const f = { incluir: 'curva' as const, limit: 500 };
    const p0 = await api.operadoras.pocos(operadora, f, { signal });
    const resto = Math.max(0, Math.ceil(p0.total / 500) - 1);
    const pags = await Promise.all(Array.from({ length: resto }, (_, i) => api.operadoras.pocos(operadora, { ...f, offset: (i + 1) * 500 }, { signal })));
    const itens: PocoComCurva[] = [p0, ...pags].flatMap((p) => p.items);
    const ultimoMes = itens.map((x) => x.curva?.ultimo_mes || '').sort().pop() || '';
    const mesAntes = somaMeses(ultimoMes, -JANELA);
    const meses12 = Array.from({ length: 12 }, (_, i) => somaMeses(ultimoMes, i - 11));
    const pocos: PocoMes[] = [];
    const cands: PocoFila[] = [];
    for (const x of itens) {
      if (!x.nome_poco_anp) continue;
      const porMes = new Map((x.ultimos_12_meses || []).map((y) => [y.mes, y]));
      const oleo = (ym: string) => porMes.get(ym)?.oleo_bbl_dia ?? 0;
      const coord = (v?: number | null) => (v == null ? null : Math.round(v * 1e5) / 1e5);
      const m: PocoMes = { p: x.nome_poco_anp, c: titulo(x.campo || ''), a: r2(oleo(mesAntes)), n: r2(oleo(ultimoMes)), x: coord(x.longitude_da_base), y: coord(x.latitude_da_base) };
      if (m.a >= 0.5 || m.n >= 0.5) pocos.push(m);
      const c = x.curva;
      if (!c || !CURVA_VALIDA.has(c.qualidade || '')) continue;
      const e = porMes.get(ultimoMes)?.esperado_bbl_dia ?? esperadoEm(c, ultimoMes) ?? 0;
      if (e < ESPERADO_MIN || m.n >= DESVIO_MAX * e) continue;
      cands.push({
        ...m, e: r2(e), curva: c,
        u: meses12.map((ym) => r2(oleo(ym))),
        ue: meses12.map((ym) => { const v = porMes.get(ym)?.esperado_bbl_dia ?? esperadoEm(c, ym); return v == null ? null : r2(v); }),
        sit: x.situacao_do_poco || '', met: x.metodo_de_elevacao || '', ui: x.ultima_intervencao || '', dui: x.data_ultima_intervencao || '',
        g: 0, top: false,
      });
    }
    cands.sort((u, v) => v.e - v.n - (u.e - u.n));
    // Fila: os N_FILA primeiros da operadora e, de cada campo, os N_POR_CAMPO primeiros.
    const noCampo = new Map<string, number>();
    const fila = cands.filter((c, i) => {
      const k = noCampo.get(c.c) || 0;
      noCampo.set(c.c, k + 1);
      c.g = i + 1;
      c.top = i < N_FILA;
      return c.top || k < N_POR_CAMPO;
    });
    return { ultimoMes, mesAntes, pocos, fila, comQueda: cands.length };
  },
});

/** Quantos poços produzem abaixo de 80% da curva (com curva válida). */
export const totalComQueda = (b: BaseRanking) => b.comQueda;

// ---------- por poço ----------

export const seriePocoQuery = (poco: string) => ({
  queryKey: ['anp', 'serie-poco', poco],
  ...GUARDA,
  queryFn: async ({ signal }: { signal: AbortSignal }): Promise<SeriePoco | null> => {
    try {
      const s = await api.pocos.serie(poco, { horizonte: 12 }, { signal });
      // só o que a ficha usa
      return {
        poco: s.poco, curva: s.curva, projecao: s.projecao,
        meses: s.meses.map(({ mes, oleo_bbl_dia, agua_bbl_dia, horas_mes, esperado_bbl_dia }) => ({ mes, oleo_bbl_dia, agua_bbl_dia, horas_mes, esperado_bbl_dia })),
        eventos: s.eventos.filter((e) => e.tipo === 'intervencao'),
      };
    } catch (e) {
      if (e instanceof ApiError && e.status === 404) return null;
      throw e;
    }
  },
});

export type SitLeve = Pick<SituacaoPoco, 'nome_poco_anp' | 'campo' | 'situacao_do_poco' | 'metodo_de_elevacao' | 'ultima_intervencao' | 'data_ultima_intervencao' | 'data_inicio_producao_mes_ano' | 'latitude_da_base' | 'longitude_da_base' | 'estado' | 'bacia'>;

export const situacaoPocoQuery = (poco: string) => ({
  queryKey: ['anp', 'situacao-poco', poco],
  ...GUARDA,
  queryFn: async ({ signal }: { signal: AbortSignal }): Promise<SitLeve | null> => {
    const p = await api.situacaoPocos.listar({ poco, limit: 5 }, { signal });
    const x = p.items.find((i) => mesmoNome(i.nome_poco_anp, poco));
    if (!x) return null;
    const { nome_poco_anp, campo, situacao_do_poco, metodo_de_elevacao, ultima_intervencao, data_ultima_intervencao, data_inicio_producao_mes_ano, latitude_da_base, longitude_da_base, estado, bacia } = x;
    return { nome_poco_anp, campo, situacao_do_poco, metodo_de_elevacao, ultima_intervencao, data_ultima_intervencao, data_inicio_producao_mes_ano, latitude_da_base, longitude_da_base, estado, bacia };
  },
});

export type IntLeve = Pick<Intervencao, 'id' | 'nome_poco_anp' | 'objetivo' | 'sonda' | 'data_inicio' | 'data_termino' | 'dias_em_intervencao'>;

export const intervencoesPocoQuery = (poco: string) => ({
  queryKey: ['anp', 'intervencoes-poco', poco],
  ...GUARDA,
  queryFn: async ({ signal }: { signal: AbortSignal }): Promise<IntLeve[]> => {
    const p = await api.intervencoes.listar({ poco, limit: 50 }, { signal });
    return p.items
      .filter((x) => mesmoNome(x.nome_poco_anp, poco))
      .map(({ id, nome_poco_anp, objetivo, sonda, data_inicio, data_termino, dias_em_intervencao }) => ({ id, nome_poco_anp, objetivo, sonda, data_inicio, data_termino, dias_em_intervencao }));
  },
});

// ---------- elevação ----------

export type Lift = 'bm' | 'pcp' | 'bcs' | 'surg';
export function liftDe(metodo?: string | null): Lift {
  const m = (metodo || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
  if (m.includes('CAVIDADE')) return 'pcp';
  if (m.includes('CENTR') || m.includes('BCS')) return 'bcs';
  if (!m || m.includes('MECANICO')) return 'bm';
  // surgente, gas lift e sem método: na superfície só há a árvore de natal
  return 'surg';
}

/** Situação cadastral do poço na ANP (situacao_do_poco); sem ela, decide pela produção do último mês. */
export const situacaoDe = (situacao: string | null | undefined, parado: boolean): 'Fechado' | 'Produzindo' =>
  situacao ? (/PRODUZ/i.test(situacao) ? 'Produzindo' : 'Fechado') : parado ? 'Fechado' : 'Produzindo';

// ---------- linha da fila ----------

export interface LinhaFila {
  name: string;
  field: string;
  gain: string;
  low: string;
  high: string;
  ganho: number;
  reason: string;
  conf: 'Alta' | 'Média' | 'Baixa';
  change: string;
  spark: string;
  arps: string;
  reasons: string[];
  anp: 'Fechado' | 'Produzindo';
  /** Sem produção de óleo no último mês publicado. */
  parado: boolean;
  /** Método de elevação como a ANP escreve. */
  metodoTxt: string;
  dev: number;
  lift: Lift;
  primary: string;
  internal: string;
  antes: number;
  agora: number;
  /** Posição na fila de toda a operadora. */
  pos: number;
  /** Entre os N_FILA primeiros da operadora. */
  top: boolean;
  lon: number | null;
  lat: number | null;
}

const pontosSpark = (v: (number | null)[], max: number) =>
  v.map((o, i) => (o == null ? null : ((i * 64) / (v.length - 1)).toFixed(0) + ',' + (18.5 - (Math.max(0, o) / max) * 16.5).toFixed(1))).filter(Boolean).join(' ');

/** Área entre a produção real e a curva no "Histórico de rendimento", só nos meses que têm curva. */
export function areaEntre(real: string, curva: string): string {
  if (!curva) return '';
  const xs = new Set(curva.split(' ').map((p) => p.split(',')[0]));
  const reais = real.split(' ').filter((p) => xs.has(p.split(',')[0]));
  return curva.split(' ').concat(reais.reverse()).join(' ');
}

export function montarLinha(c: PocoFila, ultimoMes: string): LinhaFila {
  const ganho = Math.max(0, c.e - c.n);
  const dev = c.e > 0 ? Math.max(-100, Math.round((c.n / c.e - 1) * 100)) : 0;
  const max = Math.max(...c.u, ...c.ue.map((v) => v ?? 0), 0.5) * 1.05;
  const parado = c.n < 0.05;
  let iUlt = -1;
  for (let i = c.u.length - 1; i >= 0; i--) if (c.u[i] > 0.05) { iUlt = i; break; }
  const desde = parado ? somaMeses(ultimoMes, iUlt - (c.u.length - 1) + 1) : '';
  const antesParada = iUlt >= 0 ? c.u[iUlt] : 0;
  const esp = espalhamentoDe(c.curva.qualidade);
  const ui = c.ui ? c.ui + ' em ' + mesCurto(mes(c.dui)) : '';
  return {
    name: c.p,
    field: c.c,
    ganho,
    gain: nf(ganho),
    low: nf(ganho * (1 - esp)),
    high: nf(ganho * (1 + esp)),
    reason: parado ? 'Parado desde ' + mesCurto(desde) : 'Óleo ' + Math.abs(dev) + '% abaixo da curva',
    conf: confiancaDe(c.curva.qualidade),
    change: 'Novo',
    spark: pontosSpark(c.u, max),
    arps: pontosSpark(c.ue, max),
    reasons: [
      parado ? 'Produção zerada desde ' + mesCurto(desde) + ' (ANP)' : 'Produz ' + nf(c.n) + ' bbl/dia contra ' + nf(c.e) + ' esperados pela curva de Arps (' + Math.abs(dev) + '% abaixo)',
      parado ? 'Antes da parada produzia ' + nf(antesParada) + ' bbl/dia; a curva espera ' + nf(c.e) : 'Há 6 meses produzia ' + nf(c.a) + ' bbl/dia',
      ui ? 'Última intervenção: ' + ui : 'Sem intervenção registrada na ANP',
    ],
    anp: situacaoDe(c.sit, parado),
    parado,
    metodoTxt: c.met ? titulo(c.met) : '',
    dev,
    lift: liftDe(c.met),
    primary: parado ? 'Parada de produção sem causa registrada' : 'Queda de produção acima do declínio natural',
    internal: ui ? 'Última intervenção: ' + ui : 'Sem intervenção registrada na ANP',
    antes: c.a,
    agora: c.n,
    pos: c.g,
    top: c.top,
    lon: c.x,
    lat: c.y,
  };
}

/** Poços do mesmo campo com produção parecida 6 meses antes, e quanto cada um variou. */
export function vizinhosDe(b: BaseRanking, nome: string, n = 6) {
  const eu = b.pocos.find((x) => x.p === nome);
  if (!eu) return [];
  return b.pocos
    .filter((x) => x.c === eu.c && x.p !== nome && x.a >= 1)
    .sort((u, v) => Math.abs(u.a - eu.a) - Math.abs(v.a - eu.a))
    .slice(0, n)
    .map((x) => {
      const dev = Math.max(-100, Math.round((x.n / x.a - 1) * 100));
      return { name: x.p, dev, curve: dev <= -15 ? 'abaixo' : dev >= 6 ? 'acima' : 'dentro' };
    });
}

// ---------- hook ----------

export function useRankingANP(operadora: string) {
  const base = useQuery(baseRankingQuery(operadora));
  const b = base.data;
  // Deixa a ficha de cada poço da fila pronta antes do clique em "Investigar".
  const qc = useQueryClient();
  useEffect(() => { if (b) for (const c of b.fila) if (c.top) qc.prefetchQuery(seriePocoQuery(c.p)); }, [b, qc]);
  const linhas: LinhaFila[] = b ? b.fila.map((c) => montarLinha(c, b.ultimoMes)) : [];
  linhas.sort((u, v) => v.ganho - u.ganho);
  return {
    base: b,
    linhas,
    pronto: !!b,
    progresso: b ? 1 : 0,
    erro: base.error || null,
    atualizadoEm: base.dataUpdatedAt || Infinity,
    atualizando: base.isFetching,
    falhou: base.isError,
  };
}

export type RankingANP = ReturnType<typeof useRankingANP>;

/** Para a cópia embutida e o pré-carregamento: base da fila e a série de cada poço da fila. */
export async function carregarRankingANP(qc: QueryClient, operadora: string, esperar = true) {
  const b = await qc.fetchQuery(baseRankingQuery(operadora));
  const ps = b.fila.filter((c) => c.top).map((c) => qc.fetchQuery(seriePocoQuery(c.p)));
  if (esperar) await Promise.all(ps);
  else ps.forEach((p) => p.catch(() => {}));
}
