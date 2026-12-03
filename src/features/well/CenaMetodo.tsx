/**
 * Cena 3D do simulador do poço, para qualquer método de elevação.
 *
 * Mantém o terreno das renderizações originais (bloco de solo recortado, poço revestido
 * e reservatório) e troca todo o maquinário pelos renders da biblioteca 3D
 * (modelagem/cena.py e o render 'cena' de cada script): tira tudo o que está sobre o
 * bloco, repinta o topo e assenta a bateria de tanques, o equipamento do método (unidade
 * de bombeio, BCP, BCS ou árvore de natal) com a cabeça do poço sobre o revestimento e,
 * na fase "durante", a sonda de intervenção sobre o poço. Um duto leva a produção da
 * cabeça do poço ao tanque de óleo. Cada peça gera uma máscara para o destaque em vermelho.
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
const ICONE: Record<MetodoCena, { src: string; apoio: [number, number]; escala?: number; placa?: boolean }> = {
  bm: { src: '/modelos/unidade-bombeio-cena-1024.webp', apoio: [122.6, 941.7], escala: 0.49, placa: false },
  bcs: { src: '/modelos/bcs-cena-1024.webp', apoio: [144.8, 762.8], escala: 0.36, placa: false },
  pcp: { src: '/modelos/bcp-cena-1024.webp', apoio: [453.2, 876.6], escala: 0.28, placa: false },
  surg: { src: '/modelos/arvore-natal-cena-1024.webp', apoio: [303.6, 716.2], escala: 0.4, placa: false },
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
/** Duto: sai da cabeça do poço a 26 px do chão, corre ao longo de s, depois de t, até a entrada do tanque de óleo. */
const DUTO = { s0: 0.25, s1: 0.48, s2: 0.52, t0: 0.03, t1: 0.857, h: 26 };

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
  const { s0, s1, s2, t0, t1, h } = DUTO;
  for (const [s, t] of [[0.36, t0], [s1, 0.25], [s1, 0.5], [s1, 0.72]]) {
    linha(x, P(s, t), P(s, t, h - 4), 3, '#9EA1A4');
    linha(x, P(s - 0.012, t), P(s + 0.012, t), 3, '#9EA1A4');
  }
  tubo(x, [P(s0, t0, h), P(s1, t0, h), P(s1, t1, h), P(s2, t1, h * 0.55)]);
  // válvula de bloqueio com volante
  const c = P(0.42, t0, h);
  x.fillStyle = '#7E8185';
  x.fillRect(c[0] - 6, c[1] - 7, 12, 14);
  linha(x, [c[0], c[1] - 7], [c[0], c[1] - 18], 2, '#6E7175');
  x.beginPath();
  x.ellipse(c[0], c[1] - 19, 9, 4.5, 0.49, 0, Math.PI * 2);
  x.strokeStyle = '#6E7175';
  x.lineWidth = 2.6;
  x.stroke();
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

/** Peças de maquinário com máscara própria (destaque em vermelho da leitura selecionada). */
export type PecaCena = 'equipamento' | 'tanque' | 'sonda';
type Cena = { cena: string; mascaras: Partial<Record<PecaCena, string>> };

const url = async (c: HTMLCanvasElement, tipo: string) => {
  const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, tipo, 0.9));
  return blob ? URL.createObjectURL(blob) : c.toDataURL(tipo);
};

/** Render da biblioteca 3D: o ponto apoio (px do render) vai em onde (px da cena), com escala px da cena por px do render. */
type Peca = { src: string; apoio: [number, number]; escala: number; onde: [number, number] };
const TANQUES: Peca = { src: '/modelos/tanques-cena-1024.webp', apoio: [512, 653.5], escala: 0.34, onde: P(0.76, 0.71) };
const SONDA: Peca = { src: '/modelos/sonda-cena-1024.webp', apoio: [379.1, 809.1], escala: 0.685, onde: FLANGE };

async function compor(metodo: MetodoCena, fase: FaseCena): Promise<Cena> {
  const ic = ICONE[metodo];
  const [base, icone, tanques, sonda] = await Promise.all([carregar(BASE[fase]), carregar(ic.src), carregar(TANQUES.src), fase === 'durante' ? carregar(SONDA.src) : null]);
  const [c, x] = tela(W, H);
  x.drawImage(base, 0, 0);
  limparSuperficie(x);
  const m: [PecaCena, HTMLCanvasElement][] = [['tanque', assentar(x, tanques, TANQUES)]];
  desenharDuto(x);
  const eq = ic.placa === false ? icone : soEquipamento(icone);
  m.push(['equipamento', assentar(x, eq, { src: ic.src, apoio: ic.apoio, escala: ic.escala || ESCALA, onde: FLANGE })]);
  if (sonda) m.push(['sonda', assentar(x, sonda, SONDA)]);
  // cada máscara perde o que as peças assentadas depois cobrem
  for (let i = 0; i < m.length; i++) {
    const mx = m[i][1].getContext('2d')!;
    mx.globalCompositeOperation = 'destination-out';
    for (let j = i + 1; j < m.length; j++) mx.drawImage(m[j][1], 0, 0);
  }
  const mascaras: Cena['mascaras'] = {};
  for (const [k, mc] of m) mascaras[k] = await url(mc, 'image/png');
  return { cena: await url(c, 'image/webp'), mascaras };
}

/** Tira todo o maquinário da renderização base e repinta o topo do bloco: fica o terreno, o revestimento e o recorte do canto. */
function limparSuperficie(x: CanvasRenderingContext2D) {
  const { L, B, R } = TOPO;
  x.save();
  x.beginPath();
  x.rect(0, 0, W, H);
  x.rect(POCO.x0, POCO.y0, POCO.x1 - POCO.x0, H - POCO.y0);
  x.clip('evenodd');
  x.globalCompositeOperation = 'destination-out';
  x.beginPath();
  // corta 3 px abaixo das arestas de trás (onde o maquinário cruzava a aresta) e redesenha o topo até a aresta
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
}

/** Assenta uma peça com sombra suave no topo do bloco e devolve a máscara dela. */
function assentar(x: CanvasRenderingContext2D, img: HTMLImageElement | HTMLCanvasElement, p: Peca): HTMLCanvasElement {
  const lado = img instanceof HTMLImageElement ? img.naturalWidth : img.width;
  const w = lado * p.escala, ox = p.onde[0] - p.apoio[0] * p.escala, oy = p.onde[1] - p.apoio[1] * p.escala;
  const [sc, sx] = tela(W, H);
  sx.filter = 'blur(10px)';
  sx.globalAlpha = 0.22;
  sx.drawImage(img, ox + 14, oy + 6, w, w);
  sx.globalCompositeOperation = 'source-in';
  sx.fillStyle = '#000';
  sx.fillRect(0, 0, W, H);
  x.save();
  caminhoTopo(x);
  x.clip();
  x.drawImage(sc, 0, 0);
  x.restore();
  x.drawImage(img, ox, oy, w, w);
  const [mc, mx] = tela(W, H);
  mx.drawImage(img, ox, oy, w, w);
  return mc;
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

export default function CenaMetodo({ metodo, fase, alt, destacar }: { metodo: MetodoCena; fase: FaseCena; alt: string; destacar?: PecaCena | null }) {
  const [src, setSrc] = useState<string | null>(null);
  const [mascaras, setMascaras] = useState<Cena['mascaras']>({});
  useEffect(() => {
    let vivo = true;
    cenaDoMetodo(metodo, fase).then((u) => { if (vivo) { setSrc(u.cena); setMascaras(u.mascaras); } }, () => {});
    prepararCenas(metodo);
    return () => { vivo = false; };
  }, [metodo, fase]);
  // até a composição ficar pronta, mantém a última cena
  const img = src;
  const mascara = destacar ? mascaras[destacar] : null;
  const m = 'url(' + mascara + ')';
  return img ? (
    <div style={{ position: 'relative' }}>
      <img src={img} alt={alt} draggable="false" style={{ width: '100%', height: 'auto', pointerEvents: 'none', display: 'block' }} />
      {mascara ? (
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: '#C9202D', mixBlendMode: 'multiply', opacity: 0.85, transition: 'opacity .2s', WebkitMaskImage: m, maskImage: m, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' }} />
      ) : null}
    </div>
  ) : (
    <div aria-hidden="true" style={{ width: '100%', aspectRatio: '1.6' }} />
  );
}
