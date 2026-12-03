/**
 * Cena 3D do simulador do poço, para qualquer método de elevação.
 *
 * Parte das renderizações do cavalo de pau (bloco de solo recortado, poço revestido
 * e reservatório). Nos outros métodos troca só o que está na superfície: tira o
 * cavalo de pau, repinta o topo do bloco e assenta o equipamento do método (BCS, PCP
 * ou árvore de natal) com a cabeça do poço sobre o revestimento. Em todos, um duto
 * leva a produção da cabeça do poço a um tanque de superfície. Na fase "durante",
 * a sonda de intervenção da renderização original passa por cima do duto.
 * A composição roda uma vez por método e fase, no navegador, e fica em cache.
 */
import { useEffect, useState } from 'react';

export type MetodoCena = 'bm' | 'bcs' | 'pcp' | 'surg';
export type FaseCena = 'hoje' | 'durante' | 'depois';

const W = 1600, H = 1000;
const BASE: Record<FaseCena, string> = {
  hoje: '/blob/50c5f38870b7904d277234e3d7f3c62e.webp',
  durante: '/blob/f537dbb1f0f249a5e7dab2b4aa1760e8.webp',
  depois: '/blob/784636f19854989fd2b7d87355b519e8.webp',
};
/** Ícone isométrico de cada método e o ponto (px do ícone) onde a cabeça do poço apoia.
 *  placa: false = render da biblioteca 3D só com o equipamento (modelagem/bcp.py cena), sem placa para tirar;
 *  escala = px da cena por px do ícone (padrão ESCALA, para os ícones 512 com placa). */
const ICONE: Record<Exclude<MetodoCena, 'bm'>, { src: string; apoio: [number, number]; escala?: number; placa?: boolean }> = {
  bcs: { src: '/blob/54f1b407820227fb76b2c5c0ef0f4a02.webp', apoio: [154, 308] },
  pcp: { src: '/modelos/bcp-cena-1024.webp', apoio: [453.2, 876.6], escala: 0.28, placa: false },
  surg: { src: '/blob/73278f13e90bb1038a04d5209e5e723b.webp', apoio: [241, 365] },
};
// Geometria da renderização base (px de 1600×1000).
const TOPO = { L: [383, 523], B: [884, 266], R: [1220, 445], F: [719, 702] } as const;
const COR_TOPO = 'rgb(224,224,224)';
/** Revestimento do poço e recorte do canto: ficam como na renderização. */
const POCO = { x0: 438, y0: 548, x1: 504 };
/** Topo do flange do revestimento, onde a cabeça do novo equipamento assenta. */
const FLANGE: [number, number] = [473, 560];
const ESCALA = 1.25;

const carregar = (src: string) =>
  new Promise<HTMLImageElement>((ok, falha) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = falha;
    i.src = src;
  });

const tela = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d', { willReadFrequently: true })!] as const;
};

/** Tira a placa de apoio do ícone e deixa só o equipamento. */
function soEquipamento(img: HTMLImageElement) {
  const S = 512;
  const [c, x] = tela(S, S);
  x.drawImage(img, 0, 0, S, S);
  const id = x.getImageData(0, 0, S, S);
  const d = id.data;
  const A = (i: number, y: number) => d[(y * S + i) * 4 + 3];
  const G = (i: number, y: number) => d[(y * S + i) * 4];
  // cantos da placa: ponto mais baixo (frente), mais à esquerda e mais à direita
  let F: [number, number] | null = null;
  for (let y = S - 1; y >= 0 && !F; y--) for (let i = 0; i < S; i++) if (A(i, y) > 200) { F = [i, y]; break; }
  if (!F) return c;
  let L: [number, number] = [S, 0], R: [number, number] = [0, 0];
  for (let y = 150; y < S; y++) for (let i = 0; i < S; i++) if (A(i, y) > 200) { if (i < L[0]) L = [i, y]; if (i > R[0]) R = [i, y]; }
  const B: [number, number] = [L[0] + R[0] - F[0], L[1] + R[1] - F[1]];
  const fora = new Uint8Array(S * S);
  // topo da placa: preenchimento por cor a partir de um ponto logo acima do canto da frente
  const pilha: [number, number][] = [[F[0], F[1] - 26]];
  while (pilha.length) {
    const [i, y] = pilha.pop()!;
    const k = y * S + i;
    if (fora[k] || A(i, y) < 200) continue;
    const g = G(i, y);
    if (g < 212 || g > 236) continue;
    fora[k] = 1;
    for (const [di, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const ni = i + di, ny = y + dy;
      if (ni >= 0 && ny >= 0 && ni < S && ny < S && !fora[ny * S + ni] && Math.abs(G(ni, ny) - g) <= 3) pilha.push([ni, ny]);
    }
  }
  // laterais e arestas da placa
  const naFaixa = (P: number[], Q: number[], i: number, y: number, abaixo: boolean, tol: number) => {
    const t = (i - P[0]) / (Q[0] - P[0]);
    if (t < -0.02 || t > 1.02) return false;
    const dy = y - (P[1] + t * (Q[1] - P[1]));
    return abaixo ? dy >= -4 && dy <= tol : Math.abs(dy) <= tol;
  };
  for (let y = 0; y < S; y++)
    for (let i = 0; i < S; i++) {
      const k = y * S + i;
      if (fora[k] || !A(i, y) || G(i, y) <= 150) continue;
      if (naFaixa(L, F, i, y, true, 24) || naFaixa(F, R, i, y, true, 24) || naFaixa(L, B, i, y, false, 4) || naFaixa(B, R, i, y, false, 4)) fora[k] = 1;
    }
  for (let k = 0; k < S * S; k++) if (fora[k]) d[k * 4 + 3] = 0;
  // sobras finas (arestas da placa) soltas do equipamento
  const rot = new Int32Array(S * S);
  let n = 0;
  for (let s = 0; s < S * S; s++) {
    if (rot[s] || d[s * 4 + 3] < 20) continue;
    n++;
    const fila = [s], px: number[] = [];
    rot[s] = n;
    let x0 = S, x1 = 0, y0 = S, y1 = 0;
    while (fila.length) {
      const k = fila.pop()!;
      px.push(k);
      const i = k % S, y = (k / S) | 0;
      x0 = Math.min(x0, i); x1 = Math.max(x1, i); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      for (const nk of [k + 1, k - 1, k + S, k - S]) {
        if (nk < 0 || nk >= S * S || Math.abs((nk % S) - i) > 1) continue;
        if (!rot[nk] && d[nk * 4 + 3] >= 20) { rot[nk] = n; fila.push(nk); }
      }
    }
    const cheio = px.length / ((x1 - x0 + 1) * (y1 - y0 + 1));
    if (!(px.length > 1500 || (px.length > 150 && cheio > 0.25))) for (const k of px) d[k * 4 + 3] = 0;
  }
  x.putImageData(id, 0, 0);
  return c;
}

// ---------- tanque de superfície e duto até a cabeça do poço ----------
// Ponto no topo do bloco: s ao longo da aresta da frente-esquerda (L→F), t ao longo da de trás (L→B), h em px para cima.
const E1 = [TOPO.F[0] - TOPO.L[0], TOPO.F[1] - TOPO.L[1]] as const;
const E2 = [TOPO.B[0] - TOPO.L[0], TOPO.B[1] - TOPO.L[1]] as const;
const P = (s: number, t: number, h = 0): [number, number] => [TOPO.L[0] + s * E1[0] + t * E2[0], TOPO.L[1] + s * E1[1] + t * E2[1] - h];
const N1 = Math.hypot(E1[0], E1[1]), N2 = Math.hypot(E2[0], E2[1]);
const U: [number, number] = [E1[0] / N1, E1[1] / N1];
/** Tanque deitado com o eixo ao longo de t, à frente do cavalo de pau e atrás do caminhão da sonda. */
const TQ = { s: 0.8, t0: 0.4, t1: 0.74, r: 42, hc: 60 };
/** Duto: sai da cabeça do poço a 26 px do chão, corre ao longo de s e depois de t até a tampa do tanque. */
const DUTO = { s0: 0.25, t: 0.03, h: 26 };
const VERMELHO = '#C9202D', VERMELHO_ESCURO = '#8E1620';
const ENTRADA_H = TQ.hc - TQ.r * 0.5;

const linha = (x: CanvasRenderingContext2D, p: [number, number], q: [number, number], w: number, cor: string) => {
  x.beginPath();
  x.moveTo(p[0], p[1]);
  x.lineTo(q[0], q[1]);
  x.strokeStyle = cor;
  x.lineWidth = w;
  x.lineCap = 'round';
  x.stroke();
};

/** Tubo com contorno, corpo e brilho por cima. */
function tubo(x: CanvasRenderingContext2D, rota: [number, number][]) {
  for (const [w, cor, dx, dy] of [[11, '#8D9094', 0, 0], [8, '#C9CCCF', 0, 0], [2.2, '#EEF0F1', -1.5, -2]] as const) {
    x.beginPath();
    rota.forEach(([px, py], k) => (k ? x.lineTo(px + dx, py + dy) : x.moveTo(px + dx, py + dy)));
    x.strokeStyle = cor;
    x.lineWidth = w;
    x.lineJoin = 'round';
    x.lineCap = 'round';
    x.stroke();
  }
}

function desenharDuto(x: CanvasRenderingContext2D) {
  const { s0, t, h } = DUTO;
  for (const [s, tt] of [[0.42, t], [0.62, t], [TQ.s, 0.16], [TQ.s, 0.3]]) {
    linha(x, P(s, tt), P(s, tt, h - 4), 3, '#9EA1A4');
    linha(x, P(s - 0.012, tt), P(s + 0.012, tt), 3, '#9EA1A4');
  }
  tubo(x, [P(s0, t, h), P(TQ.s, t, h), P(TQ.s, TQ.t0 - 0.05, h), P(TQ.s, TQ.t0 - 0.05, ENTRADA_H)]);
  // válvula com volante vermelho
  const c = P(0.52, t, h);
  x.fillStyle = '#7E8185';
  x.fillRect(c[0] - 6, c[1] - 7, 12, 14);
  linha(x, [c[0], c[1] - 7], [c[0], c[1] - 18], 2, '#6E7175');
  x.beginPath();
  x.ellipse(c[0], c[1] - 19, 9, 4.5, 0.49, 0, Math.PI * 2);
  x.strokeStyle = VERMELHO;
  x.lineWidth = 2.6;
  x.stroke();
}

function desenharTanque(x: CanvasRenderingContext2D) {
  const { s: TS, t0: T0, t1: T1, r: R, hc: HC } = TQ;
  // sombra no chão
  x.save();
  x.filter = 'blur(12px)';
  x.fillStyle = 'rgba(0,0,0,0.20)';
  x.beginPath();
  [P(TS - 0.12, T0), P(TS + 0.16, T0), P(TS + 0.16, T1 + 0.02), P(TS - 0.12, T1 + 0.02)].forEach(([px, py], k) => (k ? x.lineTo(px + 10, py + 4) : x.moveTo(px + 10, py + 4)));
  x.closePath();
  x.fill();
  x.restore();
  // selas (berços)
  const hs = HC - R * 0.55, w = 0.022, a = (-0.9 * R) / N1, b = (0.9 * R) / N1;
  const poli = (pts: [number, number][], cor: string) => {
    x.fillStyle = cor;
    x.beginPath();
    pts.forEach(([px, py], k) => (k ? x.lineTo(px, py) : x.moveTo(px, py)));
    x.closePath();
    x.fill();
  };
  for (const t of [T1 - 0.07, T0 + 0.07]) {
    poli([P(TS + a, t - w), P(TS + b, t - w), P(TS + b, t - w, hs), P(TS + a, t - w, hs)], '#B9BCBF');
    poli([P(TS + b, t - w), P(TS + b, t + w), P(TS + b, t + w, hs), P(TS + b, t - w, hs)], '#A4A7AA');
  }
  // corpo: seções do fundo para a frente, com luz de cima
  const secao = (t: number) => {
    const c = P(TS, t, HC);
    x.beginPath();
    for (let k = 0; k <= 48; k++) {
      const th = (k / 48) * Math.PI * 2;
      const px = c[0] + R * Math.cos(th) * U[0], py = c[1] + R * Math.cos(th) * U[1] - R * Math.sin(th);
      if (k) x.lineTo(px, py);
      else x.moveTo(px, py);
    }
    x.closePath();
    return c;
  };
  const nrm = [-E2[1] / N2, E2[0] / N2];
  const passos = Math.ceil((T1 - T0) * N2);
  for (let k = 0; k <= passos; k++) {
    const c = secao(T1 - ((T1 - T0) * k) / passos);
    const g = x.createLinearGradient(c[0] - nrm[0] * R, c[1] - nrm[1] * R, c[0] + nrm[0] * R, c[1] + nrm[1] * R);
    g.addColorStop(0, '#F4F5F6');
    g.addColorStop(0.45, '#DCDEE0');
    g.addColorStop(1, '#A9ACB0');
    x.fillStyle = g;
    x.fill();
  }
  secao(T0);
  x.fillStyle = '#E6E7E9';
  x.fill();
  x.strokeStyle = '#B5B8BB';
  x.lineWidth = 1.2;
  x.stroke();
  // guarda-corpo vermelho no topo
  for (const lado of [-0.45, 0.45]) {
    const off = (lado * R) / N1, hTopo = HC + R * Math.sqrt(1 - lado * lado);
    const pt = (t: number, h: number) => P(TS + off, t, hTopo + h);
    const ts = [T0 + 0.04, T0 + 0.13, T0 + 0.22, T0 + 0.31];
    for (const t of ts) linha(x, pt(t, 0), pt(t, 20), 2.4, VERMELHO);
    linha(x, pt(ts[0], 20), pt(ts[ts.length - 1], 20), 2.6, VERMELHO);
    linha(x, pt(ts[0], 10), pt(ts[ts.length - 1], 10), 1.6, VERMELHO);
  }
  // escada na lateral da frente
  const t = T0 + 0.05, ls = TS + (R * 1.02) / N1;
  const p0 = P(ls, t - 0.018), p1 = P(ls, t - 0.018, HC + R * 0.78), q0 = P(ls, t + 0.018), q1 = P(ls, t + 0.018, HC + R * 0.78);
  for (let k = 1; k < 10; k++) {
    const f = k / 10;
    linha(x, [p0[0] + (p1[0] - p0[0]) * f, p0[1] + (p1[1] - p0[1]) * f], [q0[0] + (q1[0] - q0[0]) * f, q0[1] + (q1[1] - q0[1]) * f], 1.6, VERMELHO_ESCURO);
  }
  linha(x, p0, p1, 2.4, VERMELHO);
  linha(x, q0, q1, 2.4, VERMELHO);
  // trecho final do duto entrando na tampa, com flange
  tubo(x, [P(TS, T0 - 0.05, ENTRADA_H), P(TS, T0, ENTRADA_H)]);
  const f = P(TS, T0 - 0.004, ENTRADA_H);
  x.beginPath();
  x.ellipse(f[0], f[1], 4, 9, 0.49, 0, Math.PI * 2);
  x.fillStyle = '#9A9DA1';
  x.fill();
}

const caminhoTopo = (x: CanvasRenderingContext2D, d = 0) => {
  const { L, B, R, F } = TOPO;
  x.beginPath();
  x.moveTo(L[0] + d, L[1]);
  x.lineTo(B[0], B[1] + d);
  x.lineTo(R[0] - d, R[1]);
  x.lineTo(F[0], F[1] - d);
  x.closePath();
};

type Cena = { cena: string; mascara: string | null };

const url = async (c: HTMLCanvasElement, tipo: string) => {
  const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, tipo, 0.9));
  return blob ? URL.createObjectURL(blob) : c.toDataURL(tipo);
};

async function compor(metodo: MetodoCena, fase: FaseCena): Promise<Cena> {
  const [base, hoje, icone] = await Promise.all([carregar(BASE[fase]), carregar(BASE.hoje), metodo === 'bm' ? null : carregar(ICONE[metodo].src)]);
  const [c, x] = tela(W, H);
  x.drawImage(base, 0, 0);
  const eq = metodo !== 'bm' && icone ? trocarEquipamento(x, metodo, icone) : null;
  desenharDuto(x);
  if (fase === 'durante') sondaPorCima(x, base, hoje);
  desenharTanque(x);
  // máscara do equipamento de superfície, para destacar em vermelho quando a leitura é dele
  return { cena: await url(c, 'image/webp'), mascara: eq ? await url(eq, 'image/png') : null };
}

/** Tira o cavalo de pau, repinta o topo do bloco e assenta o equipamento do método sobre o revestimento. */
function trocarEquipamento(x: CanvasRenderingContext2D, metodo: Exclude<MetodoCena, 'bm'>, icone: HTMLImageElement): HTMLCanvasElement {
  const { L, B, R } = TOPO;
  // tira tudo o que está sobre o bloco, menos o revestimento e o recorte do canto
  x.save();
  x.beginPath();
  x.rect(0, 0, W, H);
  x.rect(POCO.x0, POCO.y0, POCO.x1 - POCO.x0, H - POCO.y0);
  x.clip('evenodd');
  x.globalCompositeOperation = 'destination-out';
  x.beginPath();
  // corta 3 px abaixo das arestas de trás (onde o cavalo de pau cruzava a aresta) e redesenha o topo até a aresta
  x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W, R[1] + 3); x.lineTo(R[0], R[1] + 3); x.lineTo(B[0], B[1] + 3); x.lineTo(L[0], L[1] + 3); x.lineTo(0, L[1] + 3);
  x.closePath();
  x.fill();
  x.globalCompositeOperation = 'source-over';
  x.fillStyle = COR_TOPO;
  x.beginPath();
  x.moveTo(L[0], L[1]); x.lineTo(B[0], B[1]); x.lineTo(R[0], R[1]); x.lineTo(TOPO.F[0], TOPO.F[1] - 1.5);
  x.closePath();
  x.fill();
  x.restore();

  // equipamento do método, com sombra suave no topo do bloco
  const ic = ICONE[metodo];
  const eq = ic.placa === false ? icone : soEquipamento(icone);
  const lado = ic.placa === false ? icone.naturalWidth : 512;
  const s = ic.escala || ESCALA, [ax, ay] = ic.apoio;
  const ox = FLANGE[0] - ax * s, oy = FLANGE[1] - ay * s;
  const [sc, sx] = tela(W, H);
  sx.filter = 'blur(10px)';
  sx.globalAlpha = 0.22;
  sx.drawImage(eq, ox + 14, oy + 6, lado * s, lado * s);
  sx.globalCompositeOperation = 'source-in';
  sx.fillStyle = '#000';
  sx.fillRect(0, 0, W, H);
  x.save();
  caminhoTopo(x);
  x.clip();
  x.drawImage(sc, 0, 0);
  x.restore();
  x.drawImage(eq, ox, oy, lado * s, lado * s);
  const [mc, mx] = tela(W, H);
  mx.drawImage(eq, ox, oy, lado * s, lado * s);
  return mc;
}

/** Durante: a sonda (o que muda da cena de hoje) volta por cima. */
function sondaPorCima(x: CanvasRenderingContext2D, base: HTMLImageElement, hoje: HTMLImageElement) {
  {
    const [, hx] = tela(W, H);
    hx.drawImage(hoje, 0, 0);
    const [, dx] = tela(W, H);
    dx.drawImage(base, 0, 0);
    const a = hx.getImageData(0, 0, W, H).data, b = dx.getImageData(0, 0, W, H).data;
    const fim = x.getImageData(0, 0, W, H);
    const o = fim.data;
    for (let k = 0; k < W * H; k++) {
      const p = k * 4;
      if (b[p + 3] < 200) continue;
      const i = k % W, y = (k / W) | 0;
      if (i >= POCO.x0 && i < POCO.x1 && y >= POCO.y0) continue;
      const dif = Math.abs(a[p] - b[p]) + Math.abs(a[p + 1] - b[p + 1]) + Math.abs(a[p + 2] - b[p + 2]) + Math.abs(a[p + 3] - b[p + 3]);
      if (dif > 24) { o[p] = b[p]; o[p + 1] = b[p + 1]; o[p + 2] = b[p + 2]; o[p + 3] = 255; }
    }
    x.putImageData(fim, 0, 0);
  }
}

const cache = new Map<string, Promise<Cena>>();
function cenaDoMetodo(metodo: MetodoCena, fase: FaseCena) {
  const k = metodo + '|' + fase;
  if (!cache.has(k)) cache.set(k, compor(metodo, fase));
  return cache.get(k)!;
}

/** Monta as 3 fases do método em segundo plano, para a troca Hoje/Durante/Depois ser imediata. */
function prepararCenas(metodo: MetodoCena) {
  for (const f of ['hoje', 'durante', 'depois'] as const) cenaDoMetodo(metodo, f).catch(() => {});
}

export default function CenaMetodo({ metodo, fase, alt, destacar }: { metodo: MetodoCena; fase: FaseCena; alt: string; destacar?: boolean }) {
  const [src, setSrc] = useState<string | null>(null);
  const [mascara, setMascara] = useState<string | null>(null);
  useEffect(() => {
    let vivo = true;
    cenaDoMetodo(metodo, fase).then((u) => { if (vivo) { setSrc(u.cena); setMascara(u.mascara); } }, () => {});
    prepararCenas(metodo);
    return () => { vivo = false; };
  }, [metodo, fase]);
  // até a composição ficar pronta, mantém a última cena; no bombeio mecânico, a renderização original
  const img = src || (metodo === 'bm' ? BASE[fase] : null);
  const m = 'url(' + mascara + ')';
  return img ? (
    <div style={{ position: 'relative' }}>
      <img src={img} alt={alt} draggable="false" style={{ width: '100%', height: 'auto', pointerEvents: 'none', display: 'block' }} />
      {mascara ? (
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: '#C9202D', mixBlendMode: 'multiply', opacity: destacar ? 0.85 : 0, transition: 'opacity .2s', WebkitMaskImage: m, maskImage: m, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' }} />
      ) : null}
    </div>
  ) : (
    <div aria-hidden="true" style={{ width: '100%', aspectRatio: '1.6' }} />
  );
}
