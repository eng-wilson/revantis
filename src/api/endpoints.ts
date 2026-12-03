/** Uma função por endpoint do backend (`/docs` do servidor). */
import { request } from './client';
import type {
  Health, Intervencao, IntervencoesFiltros, Item, ItemCreate, ItemUpdate, Pagina, Producao,
  ProducaoFiltros, SituacaoPoco, SituacaoPocosFiltros, Sonda, SondasFiltros,
} from './types';

type Opts = { signal?: AbortSignal };
const V1 = '/api/v1';

export const api = {
  health: (o?: Opts) => request<Health>(`${V1}/health`, o),

  producao: {
    listar: (filtros?: ProducaoFiltros, o?: Opts) => request<Pagina<Producao>>(`${V1}/producao`, { query: filtros, ...o }),
    obter: (id: number, o?: Opts) => request<Producao>(`${V1}/producao/${id}`, o),
  },
  intervencoes: {
    listar: (filtros?: IntervencoesFiltros, o?: Opts) => request<Pagina<Intervencao>>(`${V1}/intervencoes`, { query: filtros, ...o }),
    obter: (id: number, o?: Opts) => request<Intervencao>(`${V1}/intervencoes/${id}`, o),
  },
  situacaoPocos: {
    listar: (filtros?: SituacaoPocosFiltros, o?: Opts) => request<Pagina<SituacaoPoco>>(`${V1}/situacao-pocos`, { query: filtros, ...o }),
    obter: (id: number, o?: Opts) => request<SituacaoPoco>(`${V1}/situacao-pocos/${id}`, o),
  },
  sondas: {
    listar: (filtros?: SondasFiltros, o?: Opts) => request<Pagina<Sonda>>(`${V1}/sondas`, { query: filtros, ...o }),
    obter: (id: number, o?: Opts) => request<Sonda>(`${V1}/sondas/${id}`, o),
  },
  items: {
    listar: (o?: Opts) => request<Item[]>(`${V1}/items`, o),
    obter: (id: number, o?: Opts) => request<Item>(`${V1}/items/${id}`, o),
    criar: (body: ItemCreate) => request<Item>(`${V1}/items`, { method: 'POST', body }),
    atualizar: (id: number, body: ItemUpdate) => request<Item>(`${V1}/items/${id}`, { method: 'PATCH', body }),
    remover: (id: number) => request<void>(`${V1}/items/${id}`, { method: 'DELETE' }),
  },
};
