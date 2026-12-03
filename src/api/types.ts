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
