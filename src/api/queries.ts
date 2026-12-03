/**
 * Hooks do TanStack Query para os endpoints de leitura. As chaves seguem
 * [recurso, 'lista' | 'detalhe', filtros | id] para invalidar por recurso.
 */
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from './endpoints';
import type { IntervencoesFiltros, ItemCreate, ItemUpdate, ProducaoFiltros, SituacaoPocosFiltros, SondasFiltros } from './types';

export const chaves = {
  health: ['health'] as const,
  producao: { lista: (f?: ProducaoFiltros) => ['producao', 'lista', f ?? {}] as const, detalhe: (id: number) => ['producao', 'detalhe', id] as const },
  intervencoes: { lista: (f?: IntervencoesFiltros) => ['intervencoes', 'lista', f ?? {}] as const, detalhe: (id: number) => ['intervencoes', 'detalhe', id] as const },
  situacaoPocos: { lista: (f?: SituacaoPocosFiltros) => ['situacao-pocos', 'lista', f ?? {}] as const, detalhe: (id: number) => ['situacao-pocos', 'detalhe', id] as const },
  sondas: { lista: (f?: SondasFiltros) => ['sondas', 'lista', f ?? {}] as const, detalhe: (id: number) => ['sondas', 'detalhe', id] as const },
  items: { lista: ['items', 'lista'] as const, detalhe: (id: number) => ['items', 'detalhe', id] as const },
};

export const useHealth = () => useQuery({ queryKey: chaves.health, queryFn: ({ signal }) => api.health({ signal }) });

// Listagens paginadas mantêm a página anterior na tela enquanto a próxima carrega.
export const useProducao = (f?: ProducaoFiltros) =>
  useQuery({ queryKey: chaves.producao.lista(f), queryFn: ({ signal }) => api.producao.listar(f, { signal }), placeholderData: keepPreviousData });
export const useProducaoDetalhe = (id: number | undefined) =>
  useQuery({ queryKey: chaves.producao.detalhe(id ?? -1), queryFn: ({ signal }) => api.producao.obter(id!, { signal }), enabled: id !== undefined });

export const useIntervencoes = (f?: IntervencoesFiltros) =>
  useQuery({ queryKey: chaves.intervencoes.lista(f), queryFn: ({ signal }) => api.intervencoes.listar(f, { signal }), placeholderData: keepPreviousData });
export const useIntervencao = (id: number | undefined) =>
  useQuery({ queryKey: chaves.intervencoes.detalhe(id ?? -1), queryFn: ({ signal }) => api.intervencoes.obter(id!, { signal }), enabled: id !== undefined });

export const useSituacaoPocos = (f?: SituacaoPocosFiltros) =>
  useQuery({ queryKey: chaves.situacaoPocos.lista(f), queryFn: ({ signal }) => api.situacaoPocos.listar(f, { signal }), placeholderData: keepPreviousData });
export const useSituacaoPoco = (id: number | undefined) =>
  useQuery({ queryKey: chaves.situacaoPocos.detalhe(id ?? -1), queryFn: ({ signal }) => api.situacaoPocos.obter(id!, { signal }), enabled: id !== undefined });

export const useSondas = (f?: SondasFiltros) =>
  useQuery({ queryKey: chaves.sondas.lista(f), queryFn: ({ signal }) => api.sondas.listar(f, { signal }), placeholderData: keepPreviousData });
export const useSonda = (id: number | undefined) =>
  useQuery({ queryKey: chaves.sondas.detalhe(id ?? -1), queryFn: ({ signal }) => api.sondas.obter(id!, { signal }), enabled: id !== undefined });

export const useItems = () => useQuery({ queryKey: chaves.items.lista, queryFn: ({ signal }) => api.items.listar({ signal }) });

export function useCriarItem() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (body: ItemCreate) => api.items.criar(body), onSuccess: () => qc.invalidateQueries({ queryKey: ['items'] }) });
}
export function useAtualizarItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: ItemUpdate }) => api.items.atualizar(id, body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['items'] }),
  });
}
export function useRemoverItem() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (id: number) => api.items.remover(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['items'] }) });
}
