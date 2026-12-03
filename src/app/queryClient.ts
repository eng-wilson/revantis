import { QueryClient } from '@tanstack/react-query';
import { ApiError } from '../api/client';
import { iniciarCacheANP } from '../data/anpCache';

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

// Cópia embutida e cache do navegador para os dados da ANP: a demo não depende do backend responder.
iniciarCacheANP(queryClient);
