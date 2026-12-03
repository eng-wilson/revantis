/**
 * Dados reais da ANP vindos do backend: operadora escolhida, resumo da
 * operadora, cronograma de sondas e avaliação de intervenções.
 */
import { useQueries, useQuery, type QueryClient } from '@tanstack/react-query';
import { useSyncExternalStore } from 'react';
import { ApiError, api } from '../api';
import type { Intervencao, Producao } from '../api';
import { avaliarRestauracao } from './avaliacao';

// ---------- operadora escolhida (guardada no navegador) ----------

const CHAVE = 'rv-operadora';
export const OPERADORA_PADRAO = '3R POTIGUAR';
const ouvintes = new Set<() => void>();

function lerOperadora(): string {
  try {
    return localStorage.getItem(CHAVE) || OPERADORA_PADRAO;
  } catch {
    return OPERADORA_PADRAO;
  }
}

export function definirOperadora(nome: string) {
  try {
    localStorage.setItem(CHAVE, nome);
  } catch {
    /* navegador sem armazenamento: fica só nesta sessão */
  }
  ouvintes.forEach((f) => f());
}

export function useOperadora(): string {
  return useSyncExternalStore(
    (f) => {
      ouvintes.add(f);
      return () => ouvintes.delete(f);
    },
    lerOperadora,
    () => OPERADORA_PADRAO,
  );
}

// ---------- datas ----------

/** 'AAAA-MM' de uma data ISO. */
export const mes = (d?: string | null) => (d ? d.slice(0, 7) : '');
export function somaMeses(ym: string, n: number): string {
  const [a, m] = ym.split('-').map(Number);
  const t = a * 12 + (m - 1) + n;
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, '0')}`;
}
const NOMES_MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export const mesCurto = (ym: string) => (ym ? `${NOMES_MES[Number(ym.slice(5, 7)) - 1]}/${ym.slice(2, 4)}` : '');
export const dataCurta = (d?: string | null) => (d ? `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}` : '');
export const nf = (n: number, casas = 1) => n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });

// ---------- busca e resumo de operadoras ----------

// Nomes exatos de operador_atual: os filtros do backend são por busca parcial, e o de poços por operadora é exato.
export const OPERADORAS_SUGERIDAS = ['3R POTIGUAR', 'ORIGEM', 'PETROBRAS', '3R BAHIA', 'CARMO'];

/** Compara nomes da ANP sem diferenciar maiúsculas nem acentos ("3R Potiguar" = "3R POTIGUAR"). */
const normal = (s?: string | null) => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().trim();
export const mesmoNome = (a?: string | null, b?: string | null) => normal(a) === normal(b);

/** Operadoras cujo nome contém o texto (a partir de uma amostra de poços). */
export function useBuscaOperadoras(texto: string) {
  const t = texto.trim();
  return useQuery({
    queryKey: ['anp', 'busca-operadoras', t.toUpperCase()],
    enabled: t.length >= 2,
    queryFn: async ({ signal }) => {
      const p = await api.situacaoPocos.listar({ operadora: t, limit: 500 }, { signal });
      const vistos = new Map<string, number>();
      for (const x of p.items) if (x.operador_atual) vistos.set(x.operador_atual, (vistos.get(x.operador_atual) || 0) + 1);
      return [...vistos.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([nome]) => nome);
    },
  });
}

export interface ResumoOperadora {
  nome: string;
  bacia: string;
  estado: string;
  /** Poços produtores no ano atual (um por poço). */
  pocos: number;
  /** Poços da operadora com óleo ou água no último mês publicado. */
  produzindo: number;
  campos: number;
  camposMais: boolean;
  ultimoMes: string;
}

/** Contagens da operadora na base pública: poços, intervenções, produção do último mês. */
export function useResumoOperadora(nome: string, completo = true) {
  return useQuery(resumoQuery(nome, completo));
}

const resumoQuery = (nome: string, completo = true) => ({
    queryKey: ['anp', 'resumo', nome, completo],
    staleTime: 30 * 60_000,
    gcTime: 30 * 60_000,
    queryFn: async ({ signal }: { signal: AbortSignal }): Promise<ResumoOperadora> => {
      const [sit, ult] = await Promise.all([
        api.operadoras.pocos(nome, { limit: 500 }, { signal }),
        completo ? api.producao.listar({ operadora: nome, limit: 1 }, { signal }) : Promise.resolve({ total: 0, items: [] as Producao[] }),
      ]);
      const ultimoMes = mes(ult.items[0]?.periodo);
      let produzindo = 0, campos = 0, mesMais = false;
      if (completo && ultimoMes) {
        // Último mês publicado: todas as páginas (o backend limita 500 por página) e só as linhas da operadora exata.
        const p = await api.producao.listar({ operadora: nome, periodo_inicio: ultimoMes + '-01', limit: 500 }, { signal });
        const resto = Math.min(19, Math.max(0, Math.ceil(p.total / 500) - 1));
        const pags = await Promise.all(Array.from({ length: resto }, (_, i) => api.producao.listar({ operadora: nome, periodo_inicio: ultimoMes + '-01', limit: 500, offset: (i + 1) * 500 }, { signal })));
        const linhas = [p, ...pags].flatMap((x) => x.items).filter((x) => mes(x.periodo) === ultimoMes);
        const daOp = linhas.filter((x) => mesmoNome(x.operador, nome));
        produzindo = new Set(daOp.filter((x) => (x.oleo_bbl_dia || 0) + (x.agua_bbl_dia || 0) > 0).map((x) => x.nome_poco_anp)).size;
        campos = new Set(daOp.map((x) => x.campo)).size;
        mesMais = p.total > [p, ...pags].reduce((a, x) => a + x.items.length, 0);
      }
      // Bacia e estado mais comuns entre os poços da operadora (a lista vem em ordem alfabética).
      const moda = (v: (string | null | undefined)[]) => {
        const n = new Map<string, number>();
        for (const x of v) if (x) n.set(x, (n.get(x) || 0) + 1);
        return [...n.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || '';
      };
      const bacia = moda(sit.items.map((x) => x.bacia)), estado = moda(sit.items.map((x) => x.estado));
      return {
        nome, bacia: bacia ? titulo(bacia) : '', estado: estado ? titulo(estado) : '',
        pocos: sit.total, produzindo, campos, camposMais: mesMais, ultimoMes,
      };
    },
});

/**
 * Intervenções registradas na ANP em poços cuja operadora atual é esta.
 * O filtro do backend é por busca parcial e também casa o operador da época: percorre
 * todas as páginas e conta só as da operadora exata.
 */
export function useIntervencoesOperadora(nome: string) {
  return useQuery(intervencoesOperadoraQuery(nome));
}

const MAX_PAGINAS = 100;
const intervencoesOperadoraQuery = (nome: string) => ({
  queryKey: ['anp', 'resumo', nome, 'intervencoes'],
  staleTime: 30 * 60_000,
  gcTime: 30 * 60_000,
  queryFn: async ({ signal }: { signal: AbortSignal }): Promise<{ total: number; parcial: boolean }> => {
    const conta = (its: Intervencao[]) => its.filter((x) => mesmoNome(x.operador_atual, nome)).length;
    const p = await api.intervencoes.listar({ operadora: nome, limit: 500 }, { signal });
    const nPag = Math.min(MAX_PAGINAS, Math.ceil(p.total / 500));
    let total = conta(p.items);
    // 6 páginas por vez para não sobrecarregar o backend
    for (let i = 1; i < nPag; i += 6) {
      const lote = await Promise.all(Array.from({ length: Math.min(6, nPag - i) }, (_, j) => api.intervencoes.listar({ operadora: nome, limit: 500, offset: (i + j) * 500 }, { signal })));
      for (const x of lote) total += conta(x.items);
    }
    return { total, parcial: p.total > nPag * 500 };
  },
});

export const titulo = (s: string) => s.toLowerCase().replace(/(^|\s|-)(\p{L})/gu, (m) => m.toUpperCase()).replace(/\b(Do|Da|De|Dos|Das|E)\b/g, (m) => m.toLowerCase());

// ---------- cronograma de sondas ----------

export interface BarraSonda { poco: string; objetivo: string; ini: number; fim: number; dataIni: string; dataFim: string; dias: number }
export interface LinhaSonda { sonda: string; barras: BarraSonda[] }
export interface Cronograma { dias: string[]; linhas: LinhaSonda[]; ate: string; total: number }

const DIA = 86_400_000;
const isoDia = (t: number) => new Date(t).toISOString().slice(0, 10);

/** Últimas 2 semanas de intervenções registradas na ANP, por sonda. */
export function useCronogramaSondas(operadora: string, nDias = 14, nLinhas = 5) {
  return useQuery(cronogramaQuery(operadora, nDias, nLinhas));
}

const cronogramaQuery = (operadora: string, nDias = 14, nLinhas = 5) => ({
    queryKey: ['anp', 'cronograma', operadora, nDias, nLinhas],
    staleTime: 30 * 60_000,
    gcTime: 30 * 60_000,
    queryFn: async ({ signal }: { signal: AbortSignal }): Promise<Cronograma> => {
      const p = await api.intervencoes.listar({ operadora, limit: 200 }, { signal });
      const its = p.items.filter((x) => mesmoNome(x.operador_atual, operadora) && x.data_inicio && x.sonda && x.sonda !== 'POÇO SEM SONDA');
      if (!its.length) return { dias: [], linhas: [], ate: '', total: 0 };
      // A lista vem pelos inícios mais recentes; a janela termina logo após o último início, onde há dados.
      const fimJanela = Math.max(...its.map((x) => Date.parse(x.data_inicio!))) + 2 * DIA;
      const iniJanela = fimJanela - (nDias - 1) * DIA;
      const dias = Array.from({ length: nDias }, (_, i) => isoDia(iniJanela + i * DIA));
      const porSonda = new Map<string, BarraSonda[]>();
      for (const x of its) {
        const a = Date.parse(x.data_inicio!), b = Date.parse((x.data_termino || x.data_inicio)!);
        if (b < iniJanela || a > fimJanela) continue;
        const ini = Math.max(0, Math.round((a - iniJanela) / DIA)), fim = Math.min(nDias - 1, Math.round((b - iniJanela) / DIA));
        const l = porSonda.get(x.sonda!) || [];
        l.push({ poco: x.nome_poco_anp || '', objetivo: x.objetivo || '', ini, fim, dataIni: x.data_inicio!, dataFim: x.data_termino || x.data_inicio!, dias: x.dias_em_intervencao || fim - ini + 1 });
        porSonda.set(x.sonda!, l);
      }
      const linhas = [...porSonda.entries()]
        .map(([sonda, barras]) => ({ sonda, barras: barras.sort((u, v) => u.ini - v.ini) }))
        .sort((u, v) => v.barras.length - u.barras.length)
        .slice(0, nLinhas)
        .map((l) => ({ ...l, barras: semSobrepor(l.barras) }));
      return { dias, linhas, ate: isoDia(fimJanela), total: p.total };
    },
});

/** Uma sonda faz um serviço por vez; se a ANP registrar sobreposição, encurta a barra anterior. */
function semSobrepor(b: BarraSonda[]): BarraSonda[] {
  const out: BarraSonda[] = [];
  for (const x of b) {
    const prev = out[out.length - 1];
    if (prev && x.ini <= prev.fim) {
      if (x.ini > prev.ini) prev.fim = x.ini - 1;
      else continue;
    }
    out.push({ ...x });
  }
  return out;
}

// ---------- avaliação de intervenções (Resultados) ----------

/** Premissas do cálculo, mostradas no selo. */
export const PREMISSAS = { custoDiaSonda: 11_000, precoBbl: 70, diasMes: 30.4, meta: 0.9 };

export interface PontoMes { ym: string; oleo: number; agua: number }
export interface CasoANP {
  id: string;
  poco: string;
  campo: string;
  objetivo: string;
  sonda: string;
  dataIni: string;
  dataFim: string;
  dias: number;
  mesIni: string;
  mesFim: string;
  serie: PontoMes[];
  antes: number;
  depois: number;
  referencia: number;
  pctCurva: number;
  /** % da curva na média dos 6 meses depois; null antes de 6 meses publicados. */
  pct6: number | null;
  ganho: number;
  corteAntes: number | null;
  corteDepois: number | null;
  custo: number;
  receita: number;
  custoPct: number;
  mesesObs: number;
  res: boolean;
  pagou: boolean | null;
  rep: boolean;
  ateAgora: boolean;
}

/** Só os campos usados no cálculo: deixa o cache pequeno para guardar no navegador e na cópia embutida. */
export type IntervLeve = Pick<Intervencao, 'id' | 'nome_poco_anp' | 'campo' | 'objetivo' | 'sonda' | 'data_inicio' | 'data_termino' | 'dias_em_intervencao'>;
/** Um mês do poço; `esperado` é a curva de Arps do backend ajustada só com os meses antes da intervenção. */
export type ProdLeve = Pick<Producao, 'nome_poco_anp' | 'periodo' | 'oleo_bbl_dia' | 'agua_bbl_dia'> & { horas?: number | null; esperado?: number | null };


/** `inicios`: início de todas as intervenções do poço (qualquer objetivo); a seguinte corta a janela, como na ficha. */
export function avaliar(it: IntervLeve, prod: ProdLeve[], todas: IntervLeve[], ultimoMes: string, inicios: string[] = []): CasoANP | null {
  const nome = it.nome_poco_anp!;
  const mapa = new Map<string, PontoMes>();
  for (const x of prod) {
    if (x.nome_poco_anp !== nome || !x.periodo) continue;
    const ym = mes(x.periodo);
    const p = mapa.get(ym) || { ym, oleo: 0, agua: 0 };
    p.oleo += x.oleo_bbl_dia || 0;
    p.agua += x.agua_bbl_dia || 0;
    mapa.set(ym, p);
  }
  if (!mapa.size) return null;
  const mIni = mes(it.data_inicio), mFim = mes(it.data_termino || it.data_inicio);
  const ponto = (ym: string) => mapa.get(ym) || { ym, oleo: 0, agua: 0 };
  const antesM = [1, 2, 3].map((k) => ponto(somaMeses(mIni, -k)));
  const depoisM = [1, 2, 3].map((k) => somaMeses(mFim, k)).filter((ym) => ym <= ultimoMes).map(ponto);
  // Mesma avaliação da ficha do poço: 3 e 6 meses contra a curva do backend ajustada antes da sonda.
  const esp = new Map(prod.filter((x) => x.esperado != null).map((x) => [mes(x.periodo), x.esperado!]));
  const av = avaliarRestauracao({
    mesIni: mIni, mesFim: mFim, ultimoMes, proximaSonda: mes(inicios.filter((d) => d > it.data_inicio!).sort()[0]) || null,
    inicioDados: [...mapa.keys()].sort()[0],
    meses: [...mapa.values()].map((p) => ({ ym: p.ym, oleo: p.oleo, esperado: esp.get(p.ym) ?? null })),
  });
  // Sem janela ou poço praticamente parado antes e depois: não diz nada sobre o serviço.
  if ((av.veredito !== 'resolveu' && av.veredito !== 'nao_resolveu') || !av.m3) return null;
  const { antes, m3, m6 } = av;
  const corte = (ps: PontoMes[]) => {
    const o = ps.reduce((a, p) => a + p.oleo, 0), w = ps.reduce((a, p) => a + p.agua, 0);
    return o + w > 0 ? Math.round((w / (o + w)) * 100) : null;
  };
  const dias = it.dias_em_intervencao || 1;
  const custo = dias * PREMISSAS.custoDiaSonda;
  let receita = 0, mesesObs = 0;
  for (let ym = somaMeses(mFim, 1); ym <= ultimoMes; ym = somaMeses(ym, 1)) {
    mesesObs++;
    receita += Math.max(0, ponto(ym).oleo - antes) * PREMISSAS.diasMes * PREMISSAS.precoBbl;
  }
  const custoPct = Math.round((receita / custo) * 100);
  const fimT = Date.parse((it.data_termino || it.data_inicio)!);
  const rep = todas.some((o) => o !== it && o.nome_poco_anp === nome && o.objetivo === 'Restauração' && o.data_inicio && Date.parse(o.data_inicio) > fimT && Date.parse(o.data_inicio) - fimT <= 365 * DIA);
  const serie: PontoMes[] = [];
  for (let ym = somaMeses(mIni, -12); ym <= ultimoMes; ym = somaMeses(ym, 1)) serie.push(ponto(ym));
  return {
    id: String(it.id), poco: nome, campo: it.campo ? titulo(it.campo) : '', objetivo: it.objetivo || '', sonda: it.sonda || '',
    dataIni: it.data_inicio!, dataFim: it.data_termino || it.data_inicio!, dias, mesIni: mIni, mesFim: mFim, serie,
    antes, depois: m3.depois, referencia: m3.referencia, pctCurva: m3.pct, pct6: m6 ? m6.pct : null, ganho: m3.delta,
    corteAntes: corte(antesM), corteDepois: corte(depoisM),
    custo, receita, custoPct, mesesObs,
    res: av.veredito === 'resolveu',
    pagou: custoPct >= 100 ? true : mesesObs >= 12 ? false : null,
    rep, ateAgora: mesesObs < 12,
  };
}

/** Restaurações recentes da operadora, cada uma com a produção do poço antes e depois. */
// Os dados da ANP mudam no máximo uma vez por dia: guardamos por 30 min para a demo não esperar de novo.
export const GUARDA = { staleTime: 30 * 60_000, gcTime: 30 * 60_000 };
const N_CASOS = 18;

const baseCasosQuery = (operadora: string) => ({
  queryKey: ['anp', 'intervencoes-base', operadora],
  queryFn: async ({ signal }: { signal: AbortSignal }) => {
    const [int, ult] = await Promise.all([
      api.intervencoes.listar({ operadora, limit: 500 }, { signal }),
      api.producao.listar({ operadora, limit: 1 }, { signal }),
    ]);
    const todas: IntervLeve[] = int.items
      .filter((x) => x.objetivo === 'Restauração' && mesmoNome(x.operador_atual, operadora))
      .map(({ id, nome_poco_anp, campo, objetivo, sonda, data_inicio, data_termino, dias_em_intervencao }) => ({ id, nome_poco_anp, campo, objetivo, sonda, data_inicio, data_termino, dias_em_intervencao }));
    return { todas, ultimoMes: mes(ult.items[0]?.periodo) };
  },
  ...GUARDA,
});

export const producaoPocoQuery = (poco: string, ref: string) => ({
  queryKey: ['anp', 'producao-poco', poco, ref],
  // `inicios` falta nas cópias guardadas antes dele; a consulta em segundo plano completa
  queryFn: async ({ signal }: { signal: AbortSignal }): Promise<{ items: ProdLeve[]; inicios?: string[] }> => {
    // a série começa 13 meses antes da intervenção: cobre o gráfico e o histórico da referência
    let sr;
    try {
      sr = await api.pocos.serie(poco, { ref, de: somaMeses(ref, -13), horizonte: 0 }, { signal });
    } catch (e) {
      if (e instanceof ApiError && e.status === 404) return { items: [], inicios: [] };
      throw e;
    }
    return {
      inicios: sr.eventos.filter((e) => e.tipo === 'intervencao' && e.inicio).map((e) => e.inicio!),
      items: sr.meses.map((x) => ({ nome_poco_anp: poco, periodo: x.mes + '-01', oleo_bbl_dia: x.oleo_bbl_dia ?? 0, agua_bbl_dia: x.agua_bbl_dia ?? 0, horas: x.horas_mes, esperado: x.esperado_bbl_dia })),
    };
  },
  ...GUARDA,
});

/** Restaurações com pelo menos 3 meses de produção depois; amostra espalhada no tempo (recentes e antigas). */
function selecionarCandidatos(todas: IntervLeve[], ultimoMes: string, n: number): IntervLeve[] {
  const limite = ultimoMes ? somaMeses(ultimoMes, -3) : '';
  const vistos = new Set<string>();
  const elegiveis = todas.filter((x) => {
    if (x.objetivo !== 'Restauração' || !x.nome_poco_anp || !x.data_inicio || mes(x.data_termino || x.data_inicio) > limite || vistos.has(x.nome_poco_anp)) return false;
    vistos.add(x.nome_poco_anp);
    return true;
  });
  if (elegiveis.length <= n) return elegiveis;
  const passo = elegiveis.length / n;
  return Array.from({ length: n }, (_, i) => elegiveis[Math.floor(i * passo)]);
}

/** Começa a buscar os casos e o cronograma da operadora antes de a pessoa chegar às telas. */
export async function preCarregarANP(qc: QueryClient, operadora: string) {
  qc.prefetchQuery(cronogramaQuery(operadora));
  qc.prefetchQuery(resumoQuery(operadora, true));
  qc.prefetchQuery(intervencoesOperadoraQuery(operadora));
  try {
    const base = await qc.fetchQuery(baseCasosQuery(operadora));
    for (const c of selecionarCandidatos(base.todas, base.ultimoMes, N_CASOS)) qc.prefetchQuery(producaoPocoQuery(c.nome_poco_anp!, mes(c.data_inicio)));
  } catch {
    // a tela de Resultados tenta de novo e mostra o erro
  }
}

/** Busca tudo o que as telas usam para uma operadora e espera terminar (usado para gerar a cópia embutida). */
export async function carregarTudoANP(qc: QueryClient, operadora: string) {
  const base = await qc.fetchQuery(baseCasosQuery(operadora));
  await Promise.all([
    qc.fetchQuery(cronogramaQuery(operadora)),
    qc.fetchQuery(resumoQuery(operadora, true)),
    qc.fetchQuery(intervencoesOperadoraQuery(operadora)),
    ...OPERADORAS_SUGERIDAS.slice(0, 3).map((o) => qc.fetchQuery(resumoQuery(o, false))),
    ...selecionarCandidatos(base.todas, base.ultimoMes, N_CASOS).map((c) => qc.fetchQuery(producaoPocoQuery(c.nome_poco_anp!, mes(c.data_inicio)))),
  ]);
}

/** Restaurações recentes da operadora, cada uma com a produção do poço antes e depois. */
export function useCasosANP(operadora: string, nCandidatos = N_CASOS) {
  const base = useQuery(baseCasosQuery(operadora));
  const ultimoMes = base.data?.ultimoMes || '';
  const candidatos = base.data ? selecionarCandidatos(base.data.todas, ultimoMes, nCandidatos) : [];
  const prods = useQueries({ queries: candidatos.map((c) => producaoPocoQuery(c.nome_poco_anp!, mes(c.data_inicio))) });
  const prontos = prods.filter((q) => q.data).length;
  const casos: CasoANP[] = [];
  candidatos.forEach((c, i) => {
    const q = prods[i];
    if (!q?.data) return;
    const caso = avaliar(c, q.data.items, base.data!.todas, ultimoMes, q.data.inicios);
    if (caso) casos.push(caso);
  });
  return {
    carregando: base.isLoading || (candidatos.length > 0 && prontos < candidatos.length && prods.some((q) => q.isLoading)),
    erro: base.error || prods.find((q) => q.error)?.error || null,
    progresso: candidatos.length ? prontos / candidatos.length : 0,
    casos,
    ultimoMes,
    candidatos: candidatos.length,
    // dado mais antigo entre as consultas: diz se a tela mostra cópia guardada ou dado buscado agora
    atualizadoEm: Math.min(base.dataUpdatedAt || Infinity, ...prods.map((q) => q.dataUpdatedAt || Infinity)),
    atualizando: base.isFetching || prods.some((q) => q.isFetching),
    falhou: base.isError || prods.some((q) => q.isError),
  };
}
