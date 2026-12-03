/**
 * Tipos da API, derivados de `schema.gen.ts` (gerado do OpenAPI do backend
 * com `pnpm api:types`). Não edite o arquivo gerado; ajuste aqui os apelidos.
 */
import type { components, operations } from './schema.gen';

type Schemas = components['schemas'];

export type Health = Schemas['HealthResponse'];
export type Item = Schemas['Item'];
export type ItemCreate = Schemas['ItemCreate'];
export type ItemUpdate = Schemas['ItemUpdate'];
export type Producao = Schemas['Producao'];
export type Intervencao = Schemas['Intervencao'];
export type SituacaoPoco = Schemas['SituacaoPoco'];
export type Sonda = Schemas['Sonda'];
export type ValidationError = Schemas['ValidationError'];

/** Resposta paginada comum às listagens (`total`, `limit`, `offset`, `items`). */
export interface Pagina<T> {
  total: number;
  limit: number;
  offset: number;
  items: T[];
}

type Query<Op extends keyof operations> = NonNullable<operations[Op]['parameters']['query']>;

export type ProducaoFiltros = Query<'listar_producao_api_v1_producao_get'>;
export type IntervencoesFiltros = Query<'listar_intervencoes_api_v1_intervencoes_get'>;
export type SituacaoPocosFiltros = Query<'listar_situacao_pocos_api_v1_situacao_pocos_get'>;
export type SondasFiltros = Query<'listar_sondas_api_v1_sondas_get'>;

// ---------- curva de Arps (endpoints novos, ainda fora do schema gerado) ----------

/** Curva de declínio de Arps calculada no backend para um poço. */
export interface CurvaArps {
  modelo: 'exponencial' | 'hiperbolico' | 'plano' | null;
  qi_bbl_dia: number | null;
  /** Declínio nominal ao ano. */
  di_anual: number | null;
  b: number | null;
  inicio_ajuste: string | null;
  fim_ajuste: string | null;
  pontos: number | null;
  r2: number | null;
  qualidade: 'boa' | 'ajuste_fraco' | 'sem_declinio' | 'historico_curto' | 'sem_producao' | string | null;
  motivo: string | null;
  ultimo_mes?: string | null;
  desvio_ultimo_mes_pct?: number | null;
}

/** Item de /operadoras/{op}/pocos; `curva` e `ultimos_12_meses` vêm com incluir=curva. */
export type PocoComCurva = SituacaoPoco & {
  curva?: CurvaArps | null;
  ultimos_12_meses?: { mes: string; oleo_bbl_dia: number | null; esperado_bbl_dia: number | null }[] | null;
};

export interface SeriePoco {
  poco: { nome_anp: string; nome_operador?: string | null; campo: string | null; bacia?: string | null; operador: string | null; situacao: string | null; metodo_elevacao: string | null };
  atualizado_em?: string | null;
  meses: { mes: string; oleo_bbl_dia: number | null; agua_bbl_dia: number | null; horas_mes: number | null; esperado_bbl_dia: number | null; usado_no_ajuste?: boolean }[];
  curva: CurvaArps | null;
  projecao: { mes: string; esperado_bbl_dia: number }[];
  eventos: { tipo: string; inicio: string | null; fim: string | null; dias: number | null; objetivo: string | null; sonda: string | null; intervencao_id?: number | null }[];
}
