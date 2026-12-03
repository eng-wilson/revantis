import { Component, type ReactNode } from 'react';

/**
 * Base das telas portadas do protótipo.
 *
 * No canvas, cada tela é um template + uma classe `DCLogic` (um componente de
 * classe React: `this.props`, `this.state`, `setState`, ciclo de vida) cujo
 * `renderVals()` entrega os valores ao template. Aqui o template vira o método
 * `template(v)` em JSX, e `render()` liga os dois.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export class DCLogic<P = any, S = any> extends Component<P, S> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  renderVals(): any {
    return {};
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
  template(_v: any): ReactNode {
    return null;
  }

  render(): ReactNode {
    return this.template(this.renderVals());
  }
}

const camel = (k: string) =>
  k.startsWith('--')
    ? k
    : k
        .replace(/^-webkit-/, 'Webkit-')
        .replace(/^-moz-/, 'Moz-')
        .replace(/-([a-zA-Z])/g, (_, c: string) => c.toUpperCase());

/**
 * Converte um trecho de CSS inline ("color:#1D1D1F;font-weight:600") num objeto
 * de estilo React. O protótipo monta parte dos estilos como texto na lógica.
 */
export function css_(text: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (typeof text !== 'string') return out;
  let depth = 0;
  let cur = '';
  const decls: string[] = [];
  for (const ch of text) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) {
      decls.push(cur);
      cur = '';
    } else cur += ch;
  }
  decls.push(cur);
  for (const d of decls) {
    const i = d.indexOf(':');
    if (i < 0) continue;
    const k = d.slice(0, i).trim();
    const val = d.slice(i + 1).trim();
    if (k) out[camel(k)] = val;
  }
  return out;
}

/** Valor de um "hole" dentro de texto interpolado: vazio quando ausente, como no canvas. */
export function s_(x: unknown): string {
  return x === undefined || x === null ? '' : String(x);
}
