/**
 * Geometria do mapa do ranking a partir das coordenadas reais dos poços (ANP).
 * Cada campo vira uma placa com o próprio contorno (o entorno dos poços) e os
 * poços na posição real. As placas ficam lado a lado, de oeste para leste, cada
 * uma na sua escala: assim um campo de 5 km não some ao lado de um de 30 km.
 * Coordenadas de saída no plano do mapa (antes da projeção isométrica).
 */

export type Pt = [number, number];
export interface Caixa { x0: number; y0: number; x1: number; y1: number }
export interface PocoGeo { p: string; c: string; x: number | null; y: number | null }
export interface Placa { campo: string; polys: Pt[][]; caixa: Caixa; rotulo: Pt }
export interface MapaCampos { placas: Placa[]; pos: Record<string, Pt>; campoDe: Record<string, string> }

/** Área útil do plano: a projeção isométrica da página espera o mapa dentro dela. */
export const AREA: Caixa = { x0: 40, y0: 60, x1: 960, y1: 520 };

const KX = Math.cos((5.15 * Math.PI) / 180); // longitude → distância, na latitude da Bacia Potiguar
const plano = (lon: number, lat: number): Pt => [lon * KX, -lat];

/** Monta as placas dos campos pedidos com os poços que têm coordenada. */
/** esticar: num campo comprido, alarga o lado curto até esse fator para os poços caberem lado a lado. raio: folga do contorno em volta de cada poço (padrão 15). peso: largura relativa da placa de cada campo (padrão: raiz da extensão em km); linhas: 1 ou 2 (padrão: 2 acima de 3 campos). */
export function montarMapa(campos: string[], pocos: PocoGeo[], opc: { area?: Caixa; peso?: (campo: string, km: number) => number; linhas?: number; inclinar?: number; destaque?: boolean; raio?: number; esticar?: number } = {}): MapaCampos {
  const area = opc.area || AREA;
  const porCampo = new Map<string, { p: string; q: Pt }[]>();
  for (const x of pocos) {
    if (x.x == null || x.y == null || !campos.includes(x.c)) continue;
    const l = porCampo.get(x.c) || [];
    l.push({ p: x.p, q: plano(x.x, x.y) });
    porCampo.set(x.c, l);
  }
  const lista = campos
    .filter((c) => porCampo.get(c)?.length)
    .map((c) => {
      const ps = porCampo.get(c)!;
      const xs = ps.map((o) => o.q[0]), ys = ps.map((o) => o.q[1]);
      const b = { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
      const km = Math.max(b.x1 - b.x0, b.y1 - b.y0) * 111;
      return { c, ps, b, peso: opc.peso ? opc.peso(c, km) : Math.sqrt(Math.max(km, 2)), cx: (b.x0 + b.x1) / 2 };
    })
    .sort((u, v) => u.cx - v.cx); // oeste → leste

  // Caixas das placas. destaque: o campo de maior peso ocupa a coluna da esquerda e os demais
  // formam uma grade de 2 colunas à direita (oeste → leste). Sem destaque: 1 ou 2 linhas.
  const GAP = 24;
  const slots: { f: (typeof lista)[number]; caixa: Caixa }[] = [];
  const W = area.x1 - area.x0, H = area.y1 - area.y0;
  if (opc.destaque && lista.length >= 3) {
    const princ = lista.reduce((m, f) => (f.peso > m.peso ? f : m), lista[0]);
    const resto = lista.filter((f) => f !== princ);
    const w1 = (W - GAP) * 0.62;
    slots.push({ f: princ, caixa: { x0: area.x0, y0: area.y0, x1: area.x0 + w1, y1: area.y1 } });
    const nCol = 2, nLin = Math.ceil(resto.length / nCol);
    const GY = 150; // folga entre as linhas da grade: os ícones em pé da linha de baixo não invadem a placa de cima
    const wc = (W - w1 - GAP - GAP * (nCol - 1)) / nCol, hc = (H - GY * (nLin - 1)) / nLin;
    resto.forEach((f, i) => {
      const x0 = area.x0 + w1 + GAP + (i % nCol) * (wc + GAP), y0 = area.y0 + Math.floor(i / nCol) * (hc + GY);
      slots.push({ f, caixa: { x0, y0, x1: x0 + wc, y1: y0 + hc } });
    });
  } else {
    const nLin = Math.min(lista.length, opc.linhas || (lista.length <= 3 ? 1 : 2));
    const porLinha = Math.ceil(lista.length / nLin);
    const hLin = (H - GAP * (nLin - 1)) / nLin;
    for (let l = 0; l < nLin; l++) {
      const linha = lista.slice(l * porLinha, (l + 1) * porLinha);
      const soma = linha.reduce((t, f) => t + f.peso, 0);
      const livre = W - GAP * (linha.length - 1);
      let x = area.x0;
      for (const f of linha) {
        const w = (livre * f.peso) / soma;
        slots.push({ f, caixa: { x0: x, y0: area.y0 + l * (hLin + GAP), x1: x + w, y1: area.y0 + l * (hLin + GAP) + hLin } });
        x += w + GAP;
      }
    }
  }
  const placas: Placa[] = [];
  const pos: Record<string, Pt> = {};
  const campoDe: Record<string, string> = {};
  const meio = (area.x0 + area.x1) / 2;
  for (const { f, caixa: c0 } of slots) {
    // inclinar: sobe a caixa conforme vai para a direita, para as placas saírem alinhadas na horizontal depois da projeção isométrica.
    const sobe = ((c0.x0 + c0.x1) / 2 - meio) * (opc.inclinar || 0);
    const caixa = { x0: c0.x0, y0: c0.y0 - sobe, x1: c0.x1, y1: c0.y1 - sobe };
    const w = caixa.x1 - caixa.x0, h = caixa.y1 - caixa.y0;
    const M = 14;
    const dx = Math.max(f.b.x1 - f.b.x0, 1e-4), dy = Math.max(f.b.y1 - f.b.y0, 1e-4);
    const kx0 = (w - 2 * M) / dx, ky0 = (h - 2 * M) / dy, k = Math.min(kx0, ky0);
    const es = opc.esticar || 1;
    const kx = Math.min(kx0, k * es), ky = Math.min(ky0, k * es);
    const ox = caixa.x0 + (w - (f.b.x1 - f.b.x0) * kx) / 2, oy = caixa.y0 + (h - (f.b.y1 - f.b.y0) * ky) / 2;
    const pts: Pt[] = f.ps.map((o) => [ox + (o.q[0] - f.b.x0) * kx, oy + (o.q[1] - f.b.y0) * ky]);
    f.ps.forEach((o, i) => { pos[o.p] = pts[i]; campoDe[o.p] = f.c; });
    const polys = contorno(pts, caixa, 5, opc.raio || 15);
    // Rótulo abaixo da placa: os ícones dos poços ficam em pé sobre ela e cobririam um rótulo em cima.
    const base = Math.max(...polys.flat().map((q) => q[1]));
    placas.push({ campo: f.c, polys, caixa, rotulo: [(caixa.x0 + caixa.x1) / 2, base + 70] });
  }
  return { placas, pos, campoDe };
}

/**
 * Contorno do campo: marca as células da grade a até R do poço mais próximo,
 * segue a borda dessas células e suaviza. Devolve só as bordas externas
 * (buracos internos ficam preenchidos).
 */
export function contorno(pts: Pt[], caixa: Caixa, cel = 5, R = 15): Pt[][] {
  const x0 = caixa.x0 - R, y0 = caixa.y0 - R;
  const nx = Math.ceil((caixa.x1 - caixa.x0 + 2 * R) / cel) + 2, ny = Math.ceil((caixa.y1 - caixa.y0 + 2 * R) / cel) + 2;
  const cheio = new Uint8Array(nx * ny);
  const rc = Math.ceil(R / cel);
  for (const [px, py] of pts) {
    const ci = Math.floor((px - x0) / cel), cj = Math.floor((py - y0) / cel);
    for (let j = cj - rc; j <= cj + rc; j++) for (let i = ci - rc; i <= ci + rc; i++) {
      if (i < 1 || j < 1 || i >= nx - 1 || j >= ny - 1) continue;
      const mx = x0 + (i + 0.5) * cel - px, my = y0 + (j + 0.5) * cel - py;
      if (mx * mx + my * my <= R * R) cheio[j * nx + i] = 1;
    }
  }
  const em = (i: number, j: number) => i >= 0 && j >= 0 && i < nx && j < ny && cheio[j * nx + i] === 1;
  // Arestas da borda em sentido horário (tela, y para baixo): a célula cheia fica à direita.
  const saidas = new Map<number, number[]>();
  const chave = (i: number, j: number) => j * (nx + 1) + i;
  const add = (a: number, b: number) => { const l = saidas.get(a); if (l) l.push(b); else saidas.set(a, [b]); };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    if (!em(i, j)) continue;
    if (!em(i, j - 1)) add(chave(i, j), chave(i + 1, j));
    if (!em(i + 1, j)) add(chave(i + 1, j), chave(i + 1, j + 1));
    if (!em(i, j + 1)) add(chave(i + 1, j + 1), chave(i, j + 1));
    if (!em(i - 1, j)) add(chave(i, j + 1), chave(i, j));
  }
  const ponto = (k: number): Pt => [x0 + (k % (nx + 1)) * cel, y0 + Math.floor(k / (nx + 1)) * cel];
  const lacos: Pt[][] = [];
  for (const ini of [...saidas.keys()]) {
    while (saidas.get(ini)?.length) {
      const laco: Pt[] = [];
      let k = ini;
      do {
        laco.push(ponto(k));
        const l = saidas.get(k);
        if (!l || !l.length) break;
        k = l.pop()!;
      } while (k !== ini);
      if (laco.length >= 4 && areaSinal(laco) > 0) lacos.push(suavizar(semColineares(laco)));
    }
  }
  return lacos;
}

/** Área com sinal (positiva no sentido horário da tela). */
const areaSinal = (p: Pt[]) => p.reduce((a, q, i) => { const r = p[(i + 1) % p.length]; return a + q[0] * r[1] - r[0] * q[1]; }, 0) / 2;

function semColineares(p: Pt[]): Pt[] {
  return p.filter((q, i) => {
    const a = p[(i - 1 + p.length) % p.length], b = p[(i + 1) % p.length];
    return (q[0] - a[0]) * (b[1] - q[1]) - (q[1] - a[1]) * (b[0] - q[0]) !== 0;
  });
}

/** Chaikin, duas passadas: tira a escada da grade. */
function suavizar(p: Pt[], n = 2): Pt[] {
  let r = p;
  for (let k = 0; k < n; k++) {
    const o: Pt[] = [];
    r.forEach((a, i) => {
      const b = r[(i + 1) % r.length];
      o.push([0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]], [0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]]);
    });
    r = o;
  }
  return r;
}

/**
 * Afasta os poços detalhados que caem quase no mesmo ponto, para os ícones não se cobrirem.
 * Desloca o mínimo necessário; o resto do campo fica na posição real.
 */
export function afastar(pos: Record<string, Pt>, nomes: string[], dmin = 30, passos = 40): Record<string, Pt> {
  const q: Record<string, Pt> = {};
  for (const n of nomes) if (pos[n]) q[n] = [pos[n][0], pos[n][1]];
  const ns = Object.keys(q);
  for (let t = 0; t < passos; t++) {
    let mexeu = false;
    for (let i = 0; i < ns.length; i++) for (let j = i + 1; j < ns.length; j++) {
      const a = q[ns[i]], b = q[ns[j]];
      let dx = b[0] - a[0], dy = b[1] - a[1];
      let d = Math.hypot(dx, dy);
      if (d >= dmin) continue;
      if (d < 1e-6) { dx = 1; dy = 0.3; d = Math.hypot(dx, dy); }
      const m = (dmin - d) / 2 / d;
      a[0] -= dx * m; a[1] -= dy * m; b[0] += dx * m; b[1] += dy * m;
      mexeu = true;
    }
    if (!mexeu) break;
  }
  return q;
}
