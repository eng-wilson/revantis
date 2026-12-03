/**
 * Redundância dos dados da ANP, em três camadas:
 * 1. cópia embutida no app (anp-copia.json), gerada com `pnpm anp:copia`;
 * 2. o que o navegador já buscou antes, guardado no localStorage;
 * 3. o backend, consultado em segundo plano sempre que o dado guardado envelhece.
 * A tela mostra o que tiver de mais novo e diz de onde veio.
 */
import type { QueryClient, QueryKey } from '@tanstack/react-query';
import copia from './anp-copia.json';

interface Item { k: QueryKey; d: unknown; t: number }
interface Copia { v: number; geradoEm: string | null; itens: Item[] }

const VERSAO = 4; // 4: Resultados com a curva antes da sonda (serie?ref=) e contagens exatas no resumo
const CHAVE = 'rv-anp-cache';
const GUARDAR = new Set(['cronograma', 'intervencoes-base', 'producao-poco', 'resumo', 'ranking-curvas', 'serie-poco']);

/** Momento em que o app abriu: dado mais antigo que isso veio de uma cópia guardada. */
export const INICIO_SESSAO = Date.now();

const guardavel = (k: QueryKey) => k[0] === 'anp' && GUARDAR.has(String(k[1]));

/** Lista as consultas da ANP que deram certo, no formato da cópia. */
export function exportarCopia(qc: QueryClient): Copia {
  const itens = qc
    .getQueryCache()
    .findAll({ queryKey: ['anp'] })
    .filter((q) => guardavel(q.queryKey) && q.state.data !== undefined)
    .map((q) => ({ k: q.queryKey, d: q.state.data, t: q.state.dataUpdatedAt }));
  return { v: VERSAO, geradoEm: new Date().toISOString(), itens };
}

function semear(qc: QueryClient, c: Copia | null | undefined) {
  if (!c || c.v !== VERSAO || !Array.isArray(c.itens)) return;
  for (const it of c.itens) {
    const atual = qc.getQueryState(it.k);
    if (atual?.dataUpdatedAt && atual.dataUpdatedAt >= it.t) continue;
    qc.setQueryData(it.k, it.d, { updatedAt: it.t });
  }
}

export function iniciarCacheANP(qc: QueryClient) {
  semear(qc, copia as Copia);
  try {
    semear(qc, JSON.parse(localStorage.getItem(CHAVE) || 'null'));
  } catch {
    /* cache do navegador corrompido ou indisponível: segue com a cópia embutida */
  }
  let timer: ReturnType<typeof setTimeout> | undefined;
  qc.getQueryCache().subscribe((e) => {
    if (e.type !== 'updated' || e.action.type !== 'success' || !guardavel(e.query.queryKey)) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        localStorage.setItem(CHAVE, JSON.stringify(exportarCopia(qc)));
      } catch {
        /* sem espaço ou sem armazenamento: a cópia embutida continua valendo */
      }
    }, 800);
  });
}

/** Texto e cor do chip de origem dos dados. */
export function origemANP(q: { temDado: boolean; atualizadoEm: number; atualizando: boolean; falhou: boolean }) {
  if (!q.temDado) {
    if (q.falhou) return { txt: 'ANP fora do ar', cor: '#C9202D', dica: 'O backend não respondeu e não há cópia guardada.' };
    return { txt: 'consultando a ANP…', cor: '#C7C9CB', dica: 'Buscando no backend da Revantis.' };
  }
  if (q.atualizadoEm >= INICIO_SESSAO) {
    return { txt: 'ANP · dados reais', cor: '#217A43', dica: 'Dados abertos da ANP, consultados agora no backend da Revantis.' };
  }
  const d = new Date(q.atualizadoEm);
  const quando = String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + ' ' + String(d.getHours()).padStart(2, '0') + 'h' + String(d.getMinutes()).padStart(2, '0');
  return {
    txt: 'ANP · cópia de ' + quando + (q.atualizando ? ' · atualizando' : ''),
    cor: q.falhou ? '#A15C08' : '#686B6E',
    dica: q.falhou
      ? 'O backend não respondeu agora. Mostrando os dados reais da ANP guardados em ' + quando + '.'
      : 'Dados reais da ANP guardados em ' + quando + '. ' + (q.atualizando ? 'Buscando a versão mais nova no backend.' : ''),
  };
}
