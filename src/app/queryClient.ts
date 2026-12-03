import { QueryClient } from '@tanstack/react-query';
import { ApiError } from '../api/client';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Os dados da ANP mudam no máximo uma vez por dia.
      staleTime: 5 * 60_000,
      refetchOnWindowFocus: false,
      // Erros 4xx não melhoram com nova tentativa.
      retry: (falhas, erro) => !(erro instanceof ApiError && erro.status < 500) && falhas < 2,
    },
  },
});
