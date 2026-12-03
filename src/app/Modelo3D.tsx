/**
 * Renders da biblioteca de maquinário 3D (modelagem/, saída em public/modelos).
 * Estilo clay (mapa, maquete, miniaturas) ou detalhe com textura (ficha do poço, componente selecionado).
 * A lista de renders existentes vem de modelos-lista.json, gerada por `node modelagem/galeria.mjs`:
 * cada uso passa candidatos em ordem de preferência e aparece o primeiro que existe.
 */
import lista from '../data/modelos-lista.json';

const L = lista as unknown as Record<'512' | '1024', string[]>;
const EXISTE = new Set<string>(L['512']);
const GRANDE = new Set<string>(L['1024']);

/** Primeiro render disponível entre os candidatos (nome base sem o tamanho, ex.: 'poco-corte-bomba'). */
export function escolherModelo(candidatos: string[]): string | null {
  return candidatos.find((c) => EXISTE.has(c)) || null;
}

/** Serviço da carteira de intervenções → render clay (componente do serviço em vermelho). */
export function modeloDoServico(tipo: string, metodo: string): string[] {
  const pcp = /pcp|bcp|cavidade/i.test(metodo);
  const surg = /surgente/i.test(metodo);
  switch (tipo) {
    case 'bomba': return pcp ? ['bcp-rotor', 'bcp-corte'] : ['poco-corte-bomba', 'bomba-fundo-corte', 'poco-corte-corte'];
    case 'coluna': return pcp ? ['bcp-corte', 'bcp-externo'] : ['poco-corte-hastes', 'poco-corte-corte'];
    case 'areia': return ['poco-corte-corte', 'poco-corte-transparencia'];
    case 'sonda': return ['sonda-mobilizada-icamento', 'sonda-mobilizada-externo', 'sonda-transporte'];
    case 'mecanica': return pcp ? ['bcp-acionamento', 'bcp-externo'] : ['unidade-bombeio-motor-redutor', 'motor-redutor-externo', 'unidade-bombeio-externo'];
    // Poço surgente não tem cabeça de bombeio: mostra só a linha com a válvula.
    case 'cabeca': return surg ? ['tubulacoes-valvulas-valvula', 'tubulacoes-valvulas-externo'] : ['cabeca-poco-stuffing-box', 'cabeca-poco-externo'];
    default: return [];
  }
}

/** Texto de um evento do histórico (ANP ou operadora) → tipo de serviço, para a miniatura. */
export function tipoDoEvento(texto: string): string | null {
  const t = texto.toLowerCase();
  if (/bomba|pist[aã]o/.test(t)) return 'bomba';
  if (/areia|tela/.test(t)) return 'areia';
  if (/pescaria|peixe/.test(t)) return 'sonda';
  if (/parafina|limpeza|haste|coluna|veda[cç][aã]o|cimenta/.test(t)) return 'coluna';
  if (/cabe[cç]a|v[aá]lvula|stuffing/.test(t)) return 'cabeca';
  if (/redu[cç][aã]o|motor|ub|unidade de bombeio/.test(t)) return 'mecanica';
  if (/restaura|interven|sonda|workover|completa/.test(t)) return 'sonda';
  return null;
}

/** Leitura selecionada na cena da ficha → render com textura do componente correspondente. */
export const MODELO_DA_LEITURA: Record<string, { nome: string; candidatos: string[] }> = {
  func: { nome: 'Unidade de bombeio', candidatos: ['unidade-bombeio-motor-redutor-detalhe', 'cabeca-poco-stuffing-box-detalhe'] },
  cpm: { nome: 'Unidade de bombeio', candidatos: ['unidade-bombeio-motor-redutor-detalhe', 'cabeca-poco-stuffing-box-detalhe'] },
  motor: { nome: 'Motor elétrico e redutor', candidatos: ['unidade-bombeio-motor-redutor-detalhe', 'motor-redutor-detalhe'] },
  oil: { nome: 'Tanques e separador', candidatos: ['tanques-oleo-detalhe', 'separador-oleo-detalhe', 'tanques-oleo'] },
  fluid: { nome: 'Poço em corte', candidatos: ['poco-corte-corte-detalhe', 'poco-corte-transparencia-detalhe', 'poco-corte-corte'] },
  fill: { nome: 'Bomba de fundo', candidatos: ['bomba-fundo-valvulas-detalhe', 'poco-corte-bomba-detalhe', 'bomba-fundo-corte-detalhe', 'poco-corte-corte-detalhe'] },
  rig: { nome: 'Sonda de intervenção', candidatos: ['sonda-mobilizada-icamento-detalhe', 'sonda-mobilizada-mastro-detalhe', 'sonda-transporte'] },
};

/** Sem render disponível: com reservar, ocupa o mesmo espaço (caixa vazia) para não desalinhar listas. */
export function Modelo3D({ candidatos, alt, style, reservar }: { candidatos: string[]; alt: string; style?: React.CSSProperties; reservar?: boolean }) {
  const nome = escolherModelo(candidatos);
  if (!nome) return reservar ? <span aria-hidden="true" style={{ display: 'block', ...style }}></span> : null;
  return (
    <img
      src={'/modelos/' + nome + '-512.webp'}
      srcSet={GRANDE.has(nome) ? '/modelos/' + nome + '-512.webp 512w, /modelos/' + nome + '-1024.webp 1024w' : undefined}
      sizes={style?.width ? String(style.width) : '256px'}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      style={{ display: 'block', objectFit: 'contain', ...style }}
    />
  );
}
