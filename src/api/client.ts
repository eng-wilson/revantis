import type { ValidationError } from './types';

// Sem VITE_API_URL (ex.: projeto no Vercel sem a variável), usa o backend publicado.
const BASE_URL = (import.meta.env.VITE_API_URL || 'https://revantis-backend-production.up.railway.app').replace(/\/+$/, '');
const TIMEOUT_MS = 20_000;

/** Erro de uma resposta HTTP fora da faixa 2xx. */
export class ApiError extends Error {
  readonly status: number;
  /** Corpo `detail` do FastAPI: texto ou lista de erros de validação (422). */
  readonly detail: string | ValidationError[] | undefined;

  constructor(status: number, detail: ApiError['detail'], path: string) {
    const msg = Array.isArray(detail)
      ? detail.map((d) => `${d.loc.join('.')}: ${d.msg}`).join('; ')
      : (detail ?? 'erro sem detalhe');
    super(`HTTP ${status} em ${path}: ${msg}`);
    this.name = 'ApiError';
    this.status = status;
    this.detail = detail;
  }
}

export type QueryParams = Record<string, string | number | boolean | null | undefined>;

/** Monta a query string ignorando filtros vazios (null, undefined ou ''). */
export function toQueryString(params?: QueryParams): string {
  if (!params) return '';
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === null || v === undefined || v === '') continue;
    qs.set(k, String(v));
  }
  const s = qs.toString();
  return s ? `?${s}` : '';
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  query?: QueryParams;
  body?: unknown;
  signal?: AbortSignal;
}

/** Chamada à API com JSON, timeout e erros tipados. */
export async function request<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  if (!BASE_URL) throw new Error('VITE_API_URL não está definida (veja .env.example).');

  const timeout = AbortSignal.timeout(TIMEOUT_MS);
  const signal = opts.signal ? AbortSignal.any([opts.signal, timeout]) : timeout;
  const res = await fetch(BASE_URL + path + toQueryString(opts.query), {
    method: opts.method ?? 'GET',
    headers: opts.body === undefined ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
    signal,
  });

  if (!res.ok) {
    let detail: ApiError['detail'];
    try {
      detail = ((await res.json()) as { detail?: ApiError['detail'] }).detail;
    } catch {
      detail = res.statusText || undefined;
    }
    throw new ApiError(res.status, detail, path);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}
