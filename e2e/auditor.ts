/**
 * Auditor de layout: roda dentro da página (page.evaluate) e lista o que está quebrado.
 *
 * - rolagem-horizontal: a página rola para o lado.
 * - fora-da-tela: texto ou controle passa da borda da janela e nenhum contêiner rola até ele.
 * - texto-cortado: texto cortado por um contêiner que não rola, sem reticências.
 * - sobreposicao: dois textos/controles se cobrem.
 * - texto-ilegivel: texto renderizado abaixo de 10 px.
 *
 * Camadas desenhadas para ficar por cima (mapa, cena, tooltips, gaveta, chat) levam
 * data-camada="sobreposta" e ficam fora das checagens de sobreposição e corte.
 */
import type { Page } from '@playwright/test';

export type TipoProblema = 'rolagem-horizontal' | 'fora-da-tela' | 'texto-cortado' | 'sobreposicao' | 'texto-ilegivel';
export interface Problema { tipo: TipoProblema; alvo: string; detalhe: string }

/** Executada no navegador: precisa ser autocontida. */
function auditarNaPagina(dentroDe: string | null): Problema[] {
  const out: Problema[] = [];
  const escopo = dentroDe ? document.querySelector(dentroDe) : null;
  const noEscopo = (el: Element) => !dentroDe || (!!escopo && escopo.contains(el));
  const W = window.innerWidth;
  const TOL = 1;
  const MIN_FONTE = 10;

  const rotulo = (el: Element): string => {
    const partes: string[] = [];
    let e: Element | null = el;
    for (let i = 0; e && i < 3; i++, e = e.parentElement) {
      const id = e.id ? '#' + e.id : '';
      const aria = e.getAttribute('aria-label');
      partes.unshift(e.tagName.toLowerCase() + id + (aria ? `[${aria.slice(0, 24)}]` : ''));
    }
    const txt = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);
    return partes.join('>') + (txt ? ` "${txt}"` : '');
  };

  const naCamada = (el: Element) => !!el.closest('[data-camada="sobreposta"]');
  // camada fixa (gaveta, chat, balão): o que está dentro só é comparado entre si
  const raizFixa = (el: Element): Element | null => {
    for (let e: Element | null = el; e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).position === 'fixed') return e;
    return null;
  };
  // ancestral que vira bloco de contenção de position: fixed (e portanto o corta)
  const contemFixos = (cs: CSSStyleDeclaration) =>
    cs.transform !== 'none' || cs.filter !== 'none' || cs.perspective !== 'none' || (cs.backdropFilter || 'none') !== 'none' ||
    /(layout|paint|strict|content)/.test(cs.contain) || (cs.containerType || 'normal') !== 'normal';
  const rola = (cs: CSSStyleDeclaration, eixo: 'x' | 'y') => /(auto|scroll)/.test(eixo === 'x' ? cs.overflowX : cs.overflowY);
  const corta = (cs: CSSStyleDeclaration, eixo: 'x' | 'y') => /(hidden|clip)/.test(eixo === 'x' ? cs.overflowX : cs.overflowY);

  const visivel = (el: Element): boolean => {
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') return false;
    for (let e: Element | null = el; e; e = e.parentElement) {
      const c = getComputedStyle(e);
      if (c.display === 'none' || parseFloat(c.opacity) === 0) return false;
    }
    const r = el.getBoundingClientRect();
    return r.width * r.height >= 4;
  };

  // texto próprio (não a caixa), via Range: retângulo envolvente e um retângulo por linha
  const faixaTexto = (el: Element): Range | null => {
    const nos = [...el.childNodes].filter((n) => n.nodeType === 3 && (n.textContent || '').trim());
    if (!nos.length) return null;
    const rg = document.createRange();
    rg.setStartBefore(nos[0]);
    rg.setEndAfter(nos[nos.length - 1]);
    const r = rg.getBoundingClientRect();
    return r.width * r.height > 0 ? rg : null;
  };

  // 1. rolagem horizontal da página
  const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
  if (!dentroDe && sw > W + TOL) out.push({ tipo: 'rolagem-horizontal', alvo: 'documento', detalhe: `scrollWidth ${sw} > ${W}` });

  // folhas: elementos com texto próprio e controles
  const CONTROLES = new Set(['BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA']);
  const todos = [...document.body.querySelectorAll('*')];
  const folhas: { el: Element; r: DOMRect; linhas: DOMRect[]; texto: boolean }[] = [];
  for (const el of todos) {
    if (el.closest('svg') && el.tagName.toLowerCase() !== 'text') continue;
    const rg = faixaTexto(el);
    const texto = !!rg;
    const ctrl = CONTROLES.has(el.tagName);
    if (!texto && !ctrl) continue;
    if (!visivel(el)) continue;
    // texto que quebra em várias linhas tem um envolvente que cobre as vizinhas: compara linha a linha
    const r = rg ? rg.getBoundingClientRect() : el.getBoundingClientRect();
    const linhas = rg ? [...rg.getClientRects()].filter((q) => q.width * q.height > 0) : [r];
    folhas.push({ el, r, linhas, texto });
  }

  for (const f of folhas) {
    const { el, r } = f;
    // sobe pelos ancestrais procurando quem corta (sem rolar) e se há reticências
    let vis = { l: r.left, t: r.top, rt: r.right, b: r.bottom };
    let cortadoPor: Element | null = null;
    let rolaX = false;
    // reticências só são desenhadas em bloco: num contêiner flex/grid o texto é cortado seco
    const desenhaReticencias = (cs: CSSStyleDeclaration) => cs.textOverflow === 'ellipsis' && !/(flex|grid)/.test(cs.display);
    let reticencias = false;
    // o próprio elemento conta como contêiner quando o texto é dele
    const inicio: Element | null = f.texto ? el : el.parentElement;
    let dentroDeRolagem = false;
    // um elemento fixo escapa do corte dos ancestrais até um que seja o bloco de contenção dele
    let escapou = false;
    for (let a: Element | null = inicio; a && a !== document.documentElement; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if (escapou && !contemFixos(cs)) continue;
      escapou = false;
      if (cs.position === 'fixed') escapou = true;
      if (desenhaReticencias(cs)) reticencias = true;
      if (rola(cs, 'x')) rolaX = true;
      const ra = a.getBoundingClientRect();
      // o que passa da borda de quem rola é alcançável (não é corte), mas não está visível agora
      if (!dentroDeRolagem) {
        const cx = corta(cs, 'x') && !rola(cs, 'x');
        const cy = corta(cs, 'y') && !rola(cs, 'y');
        if (cx && (r.left < ra.left - TOL || r.right > ra.right + TOL)) cortadoPor ??= a;
        if (cy && (r.top < ra.top - TOL || r.bottom > ra.bottom + TOL)) cortadoPor ??= a;
      }
      if (rola(cs, 'x') || rola(cs, 'y')) dentroDeRolagem = true;
      if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') {
        vis = { l: Math.max(vis.l, ra.left), t: Math.max(vis.t, ra.top), rt: Math.min(vis.rt, ra.right), b: Math.min(vis.b, ra.bottom) };
      }
    }
    if (naCamada(el) || !noEscopo(el)) continue;
    // texto-ilegivel
    if (f.texto) {
      let px = parseFloat(getComputedStyle(el).fontSize);
      if (el instanceof SVGElement && el.ownerSVGElement) {
        const m = (el as SVGGraphicsElement).getScreenCTM();
        if (m) px *= Math.abs(m.d);
      }
      if (px < MIN_FONTE - 0.05) out.push({ tipo: 'texto-ilegivel', alvo: rotulo(el), detalhe: `${px.toFixed(1)} px` });
    }
    // fora-da-tela (pelo que aparece: reticências e cortes mantêm o texto dentro da janela)
    if (!rolaX && (vis.rt > W + TOL || vis.l < -TOL)) {
      out.push({ tipo: 'fora-da-tela', alvo: rotulo(el), detalhe: `x ${Math.round(r.left)}–${Math.round(r.right)} de ${W}` });
      continue;
    }
    // texto-cortado
    if (cortadoPor && !reticencias) {
      out.push({ tipo: 'texto-cortado', alvo: rotulo(el), detalhe: `cortado por ${rotulo(cortadoPor).split(' "')[0]}` });
      continue;
    }
    if (f.texto && !reticencias) {
      const cs = getComputedStyle(el);
      const sx = el.scrollWidth > el.clientWidth + TOL && el.clientWidth > 0 && corta(cs, 'x');
      const sy = el.scrollHeight > el.clientHeight + TOL && el.clientHeight > 0 && corta(cs, 'y');
      if (sx || sy) out.push({ tipo: 'texto-cortado', alvo: rotulo(el), detalhe: `conteúdo ${el.scrollWidth}×${el.scrollHeight} em ${el.clientWidth}×${el.clientHeight}` });
    }
    (f as { vis?: typeof vis }).vis = vis;
  }

  // sobreposicao (só entre folhas visíveis fora das camadas sobrepostas)
  const cand = folhas
    .filter((f) => !naCamada(f.el))
    .map((f) => ({ ...f, v: (f as { vis?: { l: number; t: number; rt: number; b: number } }).vis }))
    .filter((f) => f.v && f.v.rt - f.v.l > 1 && f.v.b - f.v.t > 1);
  cand.sort((a, b) => a.v!.l - b.v!.l);
  for (let i = 0; i < cand.length; i++) {
    const a = cand[i];
    for (let j = i + 1; j < cand.length && cand[j].v!.l < a.v!.rt; j++) {
      const b = cand[j];
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      if (!noEscopo(a.el) && !noEscopo(b.el)) continue;
      if (raizFixa(a.el) !== raizFixa(b.el)) continue;
      // maior interseção entre linhas de a e de b, dentro do que cada um mostra
      let w = 0, h = 0;
      for (const la of a.linhas) for (const lb of b.linhas) {
        const l = Math.max(la.left, lb.left, a.v!.l, b.v!.l), rt = Math.min(la.right, lb.right, a.v!.rt, b.v!.rt);
        const t = Math.max(la.top, lb.top, a.v!.t, b.v!.t), bt = Math.min(la.bottom, lb.bottom, a.v!.b, b.v!.b);
        if ((rt - l) * (bt - t) > w * h && rt > l && bt > t) { w = rt - l; h = bt - t; }
      }
      if (w > 0 && h > 0 && w * h > 4) {
        out.push({ tipo: 'sobreposicao', alvo: rotulo(a.el), detalhe: `cobre ${rotulo(b.el)} (${Math.round(w)}×${Math.round(h)} px)` });
      }
    }
  }
  return out;
}

/** Audita a página inteira ou, com `dentroDe` (seletor CSS), só o que está nessa região. */
export async function auditar(page: Page, dentroDe: string | null = null): Promise<Problema[]> {
  return page.evaluate(auditarNaPagina, dentroDe);
}

/** Espera o layout assentar depois de um resize ou clique. */
export async function assentar(page: Page, ms = 120): Promise<void> {
  // com o relógio da página pausado (page.clock), requestAnimationFrame não dispara: a
  // espera por quadros desiste depois de 250 ms de tempo real
  const quadros = page.evaluate(() => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))));
  await Promise.race([quadros.catch(() => {}), page.waitForTimeout(250)]);
  await page.waitForTimeout(ms);
}
