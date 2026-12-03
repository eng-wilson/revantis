/**
 * Poços da fila de demonstração, na ordem do Ranking.
 * A Ficha do poço usa esta lista para o cabeçalho e o método de elevação.
 * Só o POÇO-B-036 tem histórico, leituras e intervenções próprios; os outros
 * mostram os dados de exemplo dele, marcados como Simulação.
 */
export type Metodo = 'bm' | 'pcp' | 'bcs' | 'surg';

export interface Poco {
  slug: string;
  nome: string;
  campo: string;
  posicao: number;
  ganho: string;
  faixa: [string, string];
  metodo: Metodo;
  anp: 'Fechado' | 'Produzindo';
}

export const POCO_DETALHADO = 'POCO-B-036';

export const METODOS: Record<Metodo, { nome: string; icone: string }> = {
  bm: { nome: 'Bombeio mecânico', icone: '/blob/2256229da96d3c01bf5a220043fe3ca6.webp' },
  pcp: { nome: 'Cavidades progressivas (PCP)', icone: '/blob/56f7d6ae51c49b017f872b0ef107bad9.webp' },
  bcs: { nome: 'Bomba centrífuga submersa (BCS)', icone: '/blob/54f1b407820227fb76b2c5c0ef0f4a02.webp' },
  surg: { nome: 'Surgente (árvore de natal)', icone: '/blob/73278f13e90bb1038a04d5209e5e723b.webp' },
};

export const slugPoco = (nome: string) => nome.normalize('NFD').replace(/[̀-ͯ]/g, '');

const p = (nome: string, campo: string, posicao: number, ganho: string, faixa: [string, string], metodo: Metodo, anp: Poco['anp']): Poco =>
  ({ slug: slugPoco(nome), nome, campo, posicao, ganho, faixa, metodo, anp });

export const POCOS: Poco[] = [
  p('POÇO-A-077', 'Campo Norte', 1, '9,9', ['8,4', '11,0'], 'bm', 'Fechado'),
  p('POÇO-A-080', 'Campo Norte', 2, '8,4', ['7,1', '9,4'], 'bm', 'Fechado'),
  p('POÇO-A-073', 'Campo Norte', 3, '7,3', ['6,2', '8,1'], 'pcp', 'Fechado'),
  p('POÇO-A-019', 'Campo Norte', 4, '7,1', ['6,0', '7,9'], 'bm', 'Fechado'),
  p('POÇO-C-069', 'Campo Leste', 5, '9,4', ['5,3', '10,5'], 'pcp', 'Produzindo'),
  p('POÇO-B-036', 'Campo Sul', 6, '6,2', ['5,2', '6,9'], 'bm', 'Fechado'),
  p('POÇO-B-043', 'Campo Sul', 7, '6,3', ['5,3', '7,0'], 'bcs', 'Produzindo'),
  p('POÇO-B-075', 'Campo Sul', 8, '9,5', ['5,3', '10,5'], 'surg', 'Produzindo'),
];

export const pocoPorSlug = (slug?: string) => POCOS.find((x) => x.slug === slug);
