// @ts-nocheck
/* Gerado a partir do protótipo (canvas "Maple", Main.dc.html) e ajustado à mão.
   O template e a lógica seguem o protótipo à risca para manter a paridade visual. */
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import ChatIA from '../../assistant/ChatIA';
import { Selo } from '../../app/Selo';
import { slugPoco } from '../../data/pocos';
import { DCLogic, s_ } from '../../app/dc';
import { mesCurto, nf, useOperadora } from '../../data/anp';
import { origemANP } from '../../data/anpCache';
import { totalComQueda, useRankingANP, vizinhosDe } from '../../data/anpRanking';

const css = "body{margin:0;font-family:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"Inter\",\"Helvetica Neue\",sans-serif;-webkit-font-smoothing:antialiased}\na{color:#2C2C2E;text-decoration:none}a:hover{color:#000000}\nbutton{font-family:inherit}\n.well{transition:transform .12s ease}\n.dot{transition:box-shadow .12s ease}\n.hl-ic{position:absolute;inset:0;background:#C9202D;mix-blend-mode:multiply;opacity:.85;pointer-events:none;-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}\n.ic-bm{-webkit-mask-image:url(/blob/3555844eb10c766ee2b45fb9b00a9ee9.webp);mask-image:url(/blob/3555844eb10c766ee2b45fb9b00a9ee9.webp)}\n.ic-pcp{-webkit-mask-image:url(/blob/73230c77fa5a8212906bf278752c2cce.webp);mask-image:url(/blob/73230c77fa5a8212906bf278752c2cce.webp)}\n.ic-bcs{-webkit-mask-image:url(/blob/079cbec577bba53f37b6360ce3319a24.webp);mask-image:url(/blob/079cbec577bba53f37b6360ce3319a24.webp)}\n.ic-surg{-webkit-mask-image:url(/blob/575165c95d5416bc4682ff9c9f175acf.webp);mask-image:url(/blob/575165c95d5416bc4682ff9c9f175acf.webp)}\n*{scrollbar-width:thin;scrollbar-color:rgba(60,60,67,0.22) transparent}*::-webkit-scrollbar{width:8px;height:8px}*::-webkit-scrollbar-track,*::-webkit-scrollbar-corner{background:transparent}*::-webkit-scrollbar-thumb{background:rgba(60,60,67,0.2);border-radius:999px;border:2px solid transparent;background-clip:content-box}*::-webkit-scrollbar-thumb:hover{background:rgba(60,60,67,0.38);background-clip:content-box}\nh1{font-size:24px!important;font-weight:600!important;letter-spacing:-0.2px!important}h1::after{content:\"\";display:block;width:28px;height:3px;border-radius:2px;background:#C9202D;margin-top:8px}[style*=\"color:#1E8E3E\" i],[style*=\"color: #1E8E3E\" i],[style*=\"color: rgb(30, 142, 62)\"],[style*=\"color:#1E6B30\" i],[style*=\"color: #1E6B30\" i],[style*=\"color: rgb(30, 107, 48)\"],[style*=\"color:#248A3D\" i],[style*=\"color: #248A3D\" i],[style*=\"color: rgb(36, 138, 61)\"]{color:#217A43!important}[style*=\"color:#A1261B\" i],[style*=\"color: #A1261B\" i],[style*=\"color: rgb(161, 38, 27)\"],[style*=\"color:#B3261E\" i],[style*=\"color: #B3261E\" i],[style*=\"color: rgb(179, 38, 30)\"],[style*=\"color:#D70015\" i],[style*=\"color: #D70015\" i],[style*=\"color: rgb(215, 0, 21)\"],[style*=\"color:#C4261D\" i],[style*=\"color: #C4261D\" i],[style*=\"color: rgb(196, 38, 29)\"]{color:#C9202D!important}[style*=\"color:#8A4B00\" i],[style*=\"color: #8A4B00\" i],[style*=\"color: rgb(138, 75, 0)\"],[style*=\"color:#B25E00\" i],[style*=\"color: #B25E00\" i],[style*=\"color: rgb(178, 94, 0)\"]{color:#A15C08!important}[style*=\"color:#0A64D6\" i],[style*=\"color: #0A64D6\" i],[style*=\"color: rgb(10, 100, 214)\"],[style*=\"color:#0A4FA8\" i],[style*=\"color: #0A4FA8\" i],[style*=\"color: rgb(10, 79, 168)\"]{color:#202020!important}[style*=\"color:#5856D6\" i],[style*=\"color: #5856D6\" i],[style*=\"color: rgb(88, 86, 214)\"],[style*=\"color:#3634A3\" i],[style*=\"color: #3634A3\" i],[style*=\"color: rgb(54, 52, 163)\"]{color:#6255B8!important}";

class RankingPage extends DCLogic {
  constructor(props) { super(props); this.state = { picked: 0, status: 'todos', campo: 'todos', stages: {}, hoverWell: null, hoverNb: null, below: null }; }
  measureList() {
    const el = this._listEl;
    if (!el) return;
    const rest = el.scrollHeight - el.scrollTop - el.clientHeight;
    const below = rest > 6 ? Math.max(1, Math.ceil((rest - 6) / 48)) : 0;
    if (!this.state || below !== this.state.below) this.setState({ below });
  }
  geo(plateOf) {
    const chave = JSON.stringify(plateOf);
    if (this._geo && this._geoKey === chave) return this._geo;
    this._geoKey = chave;
    const fields = [
      { name: 'Campo Norte', n: 18, poly: [[40,150],[110,60],[260,30],[470,40],[540,110],[520,230],[440,280],[260,285],[110,260]] },
      { name: 'Campo Sul', n: 16, poly: [[70,370],[150,320],[330,305],[520,320],[570,400],[530,500],[380,540],[200,530],[90,470]] },
      { name: 'Campo Leste', n: 16, poly: [[610,120],[720,70],[880,90],[970,180],[950,340],[880,450],[740,490],[640,420],[600,260]] }
    ];
    // Posições ilustrativas: cada placa é um campo real; os poços ocupam vagas fixas na placa.
    const SLOTS = { n: [[160,120],[360,90],[440,210],[220,230],[290,150],[470,120]], s: [[180,390],[420,470],[480,355],[300,450],[230,470],[400,380]], l: [[730,200],[820,300],[700,380],[860,180],[780,420]] };
    const usados = { n: 0, s: 0, l: 0 };
    const pos = {};
    Object.keys(plateOf).forEach((name) => { const k = plateOf[name]; const sl = SLOTS[k][usados[k]++]; if (sl) pos[name] = sl; });
    const plateName = { n: 'Campo Norte', s: 'Campo Sul', l: 'Campo Leste' };
    const stations = [{ label: 'EC-01', x: 330, y: 170 }, { label: 'EC-02', x: 300, y: 430 }, { label: 'EC-03', x: 800, y: 300 }];
    let seed = 20261201;
    const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const inside = (x, y, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1]; if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c; } return c; };
    const deep = (x, y, p) => inside(x, y, p) && inside(x + 16, y, p) && inside(x - 16, y, p) && inside(x, y + 16, p) && inside(x, y - 16, p);
    const d2 = (a, b) => (a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1]);
    const blocked = Object.values(pos).concat(stations.map((s) => [s.x, s.y]));
    const bg = [];
    fields.forEach((f) => {
      const xs = f.poly.map((p) => p[0]), ys = f.poly.map((p) => p[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      let n = 0, tries = 0;
      while (n < f.n && tries < 4000) {
        tries++;
        const p = [x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0)];
        if (!deep(p[0], p[1], f.poly)) continue;
        if (blocked.some((b) => d2(p, b) < 50 * 50)) continue;
        if (bg.some((o) => d2(p, [o.x, o.y]) < 36 * 36)) continue;
        const wet = f.name === 'Campo Sul' && d2(p, [400, 490]) < 95 * 95;
        const r = rnd();
        let st, curve;
        if (wet) { st = 'atencao'; curve = 'abaixo'; }
        else { st = r < 0.6 ? 'estavel' : r < 0.85 ? 'atencao' : 'semdados'; const r2 = rnd(); curve = st === 'atencao' ? (r2 < 0.3 ? 'abaixo' : 'dentro') : (r2 < 0.1 ? 'acima' : 'dentro'); }
        bg.push({ x: p[0], y: p[1], field: f.name, st, curve });
        n++;
      }
    });
    const sims = {};
    Object.keys(pos).forEach((name) => {
      const p = pos[name];
      const fld = plateName[plateOf[name]];
      sims[name] = bg.map((b, i) => ({ i, b, d: d2(p, [b.x, b.y]) })).filter((o) => o.b.field === fld && o.b.st !== 'semdados').sort((a, b) => a.d - b.d).slice(0, 6).map((o) => o.i);
    });
    let seed2 = 4417;
    const rnd2 = () => { seed2 = (seed2 + 0x6D2B79F5) | 0; let t = Math.imul(seed2 ^ (seed2 >>> 15), 1 | seed2); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const next = { 'Campo Norte': ['A', 102], 'Campo Sul': ['B', 104], 'Campo Leste': ['C', 101] };
    bg.forEach((b) => {
      const c = next[b.field];
      c[1] += 3 + Math.floor(rnd2() * 18);
      b.name = c[0] + '-' + c[1];
      const r = rnd2();
      b.dev = Math.round(b.curve === 'abaixo' ? -(14 + r * 16) : b.curve === 'acima' ? (6 + r * 12) : (-10 + r * 14));
    });
    this._geo = { pos, stations, bg, sims };
    return this._geo;
  }
  renderVals() {
    const accent = this.props.accent ?? '#202020';
    const st = this.state || {};
    const sel = st.picked != null ? st.picked : 0;
    // Fila real: poços da operadora que mais perderam óleo contra a própria curva (ANP).
    const rk = this.props.ranking;
    const base = rk.linhas.map((l) => ({ ...l }));
    const ultimoMes = rk.base ? rk.base.ultimoMes : '';
    const maxGanho = Math.max(0.1, ...base.map((r) => r.ganho));
    // Três campos com mais poços na fila viram as três placas do mapa.
    const contaCampo = {};
    base.forEach((r) => { contaCampo[r.field] = (contaCampo[r.field] || 0) + 1; });
    const CAMPOS = Object.keys(contaCampo).sort((a, b) => contaCampo[b] - contaCampo[a]).slice(0, 3);
    const PLACA = ['n', 's', 'l'];
    const plateOf = {};
    base.forEach((r) => { const k = CAMPOS.indexOf(r.field); if (k >= 0) plateOf[r.name] = PLACA[k]; });
    // Cor do status ANP: a mesma no ponto da lista, no número da fila e no alfinete do mapa
    const anpDot = (a) => a === 'Produzindo' ? '#248A3D' : a === 'Em intervenção' ? '#202020' : a === 'Fechado' ? '#686B6E' : '#C93400';
    const status = st.status || 'todos';
    const stageOf = {};
    const overrides = st.stages || {};
    const stIcons = { 'Novo': 'M6 2.5a3.5 3.5 0 1 1 0 7a3.5 3.5 0 1 1 0-7z', 'Em análise': 'M5.2 1.8a3.4 3.4 0 1 1 0 6.8a3.4 3.4 0 1 1 0-6.8zM7.7 7.7L10.5 10.5', 'Adiado': 'M6 1.5a4.5 4.5 0 1 1 0 9a4.5 4.5 0 1 1 0-9zM6 3.5V6l1.8 1.2', 'Descartado': 'M6 1.5a4.5 4.5 0 1 1 0 9a4.5 4.5 0 1 1 0-9zM4.3 4.3l3.4 3.4M7.7 4.3l-3.4 3.4' };
    const stColors = { 'Novo': accent, 'Em análise': '#202020', 'Adiado': '#8A4B00', 'Descartado': '#686B6E' };
    const all = base.map((r, i) => {
      const anp = r.anp;
      const stage = overrides[r.name] || stageOf[r.name] || 'Novo';
      const stopped = r.parado ?? anp === 'Fechado';
      return { ...r, idx: i, rank: i + 1, anp, stopped, anpDot: anpDot(anp), stage, stIcon: stIcons[stage], stColor: stColors[stage], dotFill: anpDot(anp), dotNum: '#FFFFFF' };
    });
    const campo = st.campo || 'todos';
    // Busca por nome: ignora acento, caixa e hífen ("b036", "B-036" e "036" acham o POÇO-B-036).
    const norm = (t) => String(t).normalize('NFD').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    const q = norm(st.q || '').replace(/^poco/, '');
    const visible = all.filter((r) => (status === 'todos' || r.anp === status) && (campo === 'todos' || r.field === campo) && (!q || norm(r.name).includes(q)));
    const selIdx = visible.some((r) => r.idx === sel) ? sel : (visible.length ? visible[0].idx : sel);
    const hoverWell = st.hoverWell;
    const enterWell = (i) => () => this.setState({ hoverWell: i });
    const leaveWell = () => this.setState({ hoverWell: null });
    const rows = visible.map((r, j) => {
      const isSel = r.idx === selIdx;
      const isHover = r.idx === hoverWell && !isSel;
      return {
        ...r,
        expanded: isSel ? 'true' : 'false',
        rowBg: isSel ? 'rgba(44,44,46,0.09)' : isHover ? 'rgba(44,44,46,0.045)' : (j % 2 ? '#F7F7F7' : '#FFFFFF'),
        sparkColor: r.conf === 'Baixa' ? '#686B6E' : accent,
        pick: () => this.setState({ picked: r.idx, ...centerOn(r.name) }),
        enter: enterWell(r.idx),
        leave: leaveWell
      };
    });
    const s = all[selIdx];

    const g = this.geo(plateOf);
    // Projeção meio isométrica: gira o plano 25° e achata a altura (0,58)
    const ISO_C = Math.cos(25 * Math.PI / 180), ISO_S = Math.sin(25 * Math.PI / 180), ISO_K = 0.58;
    const P0 = (x, y) => { const dx = x - 500, dy = y - 280; return [dx * ISO_C - dy * ISO_S + 482, (dx * ISO_S + dy * ISO_C) * ISO_K + 261]; };
    // Arrastar e zoom: a câmera desloca (panX, panY) e amplia (zoom) em torno do centro (490, 237)
    // OY desce o mapa para os poços do topo não ficarem sob a legenda.
    const OY = 24, zoom = st.zoom || 1, panX = st.panX || 0, panY = st.panY || 0;
    const P = (x, y) => { const q = P0(x, y); return [(q[0] - 490) * zoom + 490 + panX, (q[1] - 237) * zoom + 237 + panY + OY]; };
    const clampPan = (zz, x, y) => { const k = Math.max(0, zz - 1), mx = 490 * k + 120, my = 237 * k + 80; return [Math.max(-mx, Math.min(mx, x)), Math.max(-my, Math.min(my, y))]; };
    const zoomAt = (factor, mx, my) => {
      const s0 = this.state || {};
      const z0 = s0.zoom || 1;
      const z1 = Math.max(0.6, Math.min(6, Math.round(z0 * factor * 100) / 100));
      if (z1 === z0) return;
      const p0x = s0.panX || 0, p0y = s0.panY || 0;
      const wx = (mx - 490 - p0x) / z0 + 490, wy = (my - 237 - p0y - OY) / z0 + 237;
      const c = z1 <= 1 ? [0, 0] : clampPan(z1, mx - 490 - (wx - 490) * z1, my - 237 - OY - (wy - 237) * z1);
      this.setState({ zoom: z1, panX: c[0], panY: c[1] });
    };
    const onPanStart = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      const r = e.currentTarget.getBoundingClientRect();
      const s0 = this.state || {};
      this._drag = { x: e.clientX, y: e.clientY, px: s0.panX || 0, py: s0.panY || 0, k: 980 / r.width };
      this._moved = false;
    };
    const onPanMove = (e) => {
      const d = this._drag;
      if (!d) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!this._moved && Math.abs(dx) + Math.abs(dy) < 4) return;
      this._moved = true;
      const c = clampPan((this.state && this.state.zoom) || 1, d.px + dx * d.k, d.py + dy * d.k);
      this.setState({ panX: c[0], panY: c[1], dragging: true });
    };
    const onPanEnd = () => { if (this._drag) { this._drag = null; if (this.state && this.state.dragging) this.setState({ dragging: false }); } };
    const onWheel = (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      zoomAt(e.deltaY < 0 ? 1.2 : 1 / 1.2, (e.clientX - r.left) / r.width * 980, (e.clientY - r.top) / r.height * 474);
    };
    const centerOn = (name) => {
      const s0 = this.state || {};
      const zz = s0.zoom || 1;
      if (zz <= 1) return {};
      const p = this.geo(plateOf).pos[name];
      if (!p) return {};
      const q = P0(p[0], p[1]);
      const c = clampPan(zz, -(q[0] - 490) * zz, -(q[1] - 237) * zz);
      return { panX: c[0], panY: c[1] };
    };
    const pct = (x, y) => { const q = P(x, y); return { left: (q[0] / 9.8).toFixed(2) + '%', top: (q[1] / 4.74).toFixed(2) + '%' }; };
    const zOf = (x, y) => 10 + Math.round(P0(x, y)[1] / 474 * 40);
    const FIELDS = {
      n: [[40,150],[110,60],[260,30],[470,40],[540,110],[520,230],[440,280],[260,285],[110,260]],
      s: [[70,370],[150,320],[330,305],[520,320],[570,400],[530,500],[380,540],[200,530],[90,470]],
      l: [[610,120],[720,70],[880,90],[970,180],[950,340],[880,450],[740,490],[640,420],[600,260]]
    };
    const ptsOf = (poly, lift) => poly.map(([x, y]) => { const q = P(x, y); return q[0].toFixed(1) + ',' + (q[1] + lift * zoom).toFixed(1); }).join(' ');
    // Campos como placas com estratos (mesma linguagem da cena do poço): cópias deslocadas para baixo formam as faixas da borda
    const ptsSh = (poly) => poly.map(([x, y]) => { const q = P(x, y); return (q[0] + 10 * zoom).toFixed(1) + ',' + (q[1] + 40 * zoom).toFixed(1); }).join(' ');
    const iso = {};
    // Extrusão de verdade: só as arestas voltadas para baixo (visíveis) ganham faces laterais, em faixas de estrato
    const inPolyS = (x, y, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1]; if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c; } return c; };
    const BANDS = [[0, 6], [6, 12], [12, 18], [18, 25], [25, 30]];
    BANDS.forEach((b, k) => { iso['b' + k] = ''; });
    ['n', 's', 'l'].forEach((f) => {
      iso[f + 'Top'] = ptsOf(FIELDS[f], 0);
      iso[f + 'L0'] = ptsSh(FIELDS[f]);
      const pts = FIELDS[f].map(([x, y]) => P(x, y));
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        if (inPolyS((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 1.5, pts)) continue;
        BANDS.forEach(([o0, o1], k) => {
          const z0 = o0 * zoom, z1 = o1 * zoom;
          iso['b' + k] += 'M' + a[0].toFixed(1) + ' ' + (a[1] + z0).toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + (b[1] + z0).toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + (b[1] + z1).toFixed(1) + 'L' + a[0].toFixed(1) + ' ' + (a[1] + z1).toFixed(1) + 'Z';
        });
      }
    });
    const fieldLabels = [{ x: 250, y: -15 }, { x: 60, y: 320 }, { x: 820, y: 40 }].map((f, k) => ({ ...pct(f.x, f.y), label: (CAMPOS[k] || '').toUpperCase() })).filter((f) => f.label);
    const selVisible = visible.some((r) => r.idx === selIdx);
    const nbReal = rk.base ? vizinhosDe(rk.base, s.name) : [];
    const simIdx = (selVisible ? (g.sims[s.name] || []) : []).slice(0, nbReal.length);
    // Os vizinhos destacados no mapa recebem nome e variação reais (mesmo campo, produção parecida 6 meses antes).
    const bgv = g.bg.slice();
    simIdx.forEach((i, k) => { bgv[i] = { ...g.bg[i], name: nbReal[k].name, dev: nbReal[k].dev, curve: nbReal[k].curve }; });
    const simSet = {};
    simIdx.forEach((i) => { simSet[i] = true; });
    const hoverNb = (st.hoverNb != null && simSet[st.hoverNb]) ? st.hoverNb : null;
    const shapes = {
      other: { d: 'M7 3.5a3.5 3.5 0 1 1 0 7a3.5 3.5 0 1 1 0-7z', fill: '#C7C9CB', stroke: 'none' },
      abaixo: { d: 'M1.6 2.6h10.8L7 12.4z', fill: '#C2410C', stroke: '#FFFFFF' },
      dentro: { d: 'M7 0.8L13.2 7L7 13.2L0.8 7z', fill: '#202020', stroke: '#FFFFFF' },
      acima: { d: 'M7 1.6L12.4 11.4H1.6z', fill: '#1E8E3E', stroke: '#FFFFFF' }
    };
    const counts = { abaixo: 0, dentro: 0, acima: 0 };
    const bgMarks = bgv.map((b, i) => {
      const isSim = !!simSet[i];
      if (isSim) counts[b.curve]++;
      const sh = isSim ? shapes[b.curve] : shapes.other;
      const big = i === hoverNb;
      if (!isSim) return { ...pct(b.x, b.y), d: 'M1 4a6 3.5 0 1 0 12 0a6 3.5 0 1 0-12 0z', vb: '0 0 14 8', fill: '#C2C6CC', stroke: 'none', w: Math.round(11 * zoom), h: Math.round(6 * zoom), tf: 'translate(-50%,-50%)', op: 0.9, z: 2 };
      const sz = Math.round((big ? 22 : 15) * zoom);
      return { ...pct(b.x, b.y), d: sh.d, vb: '0 0 14 14', fill: sh.fill, stroke: sh.stroke, w: sz, h: sz, tf: 'translate(-50%,-85%)', op: 1, z: big ? 80 : zOf(b.x, b.y) };
    });
    const reservoir = simIdx.length > 0 && counts.abaixo * 2 >= simIdx.length;
    const tone = reservoir
      ? { fg: '#8A4B00', bg: '#FFF1DC', fill: 'rgba(194,65,12,0.05)', stroke: 'rgba(194,65,12,0.45)' }
      : { fg: '#C9202D', bg: '#FDECEA', fill: 'rgba(229,50,42,0.04)', stroke: 'rgba(229,50,42,0.4)' };
    const selP = g.pos[s.name] || [500, 280];
    let maxD = 0;
    const selQ = P(selP[0], selP[1]);
    const simLines = simIdx.map((i) => {
      const b = bgv[i];
      const mdx = b.x - selP[0], mdy = b.y - selP[1];
      const mlen = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mlen > maxD) maxD = mlen;
      const q = P(b.x, b.y);
      const dx = q[0] - selQ[0], dy = q[1] - selQ[1];
      const len = Math.sqrt(dx * dx + dy * dy);
      return { ...pct(selP[0], selP[1]), w: (len / 9.8).toFixed(2) + '%', deg: (Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1), color: i === hoverNb ? 'rgba(29,29,31,0.55)' : 'rgba(72,72,77,0.25)' };
    });
    const R = maxD + 22;
    const bubble = { ...pct(selP[0], selP[1]), w: (2 * R * zoom / 9.8).toFixed(2) + '%', h: (2 * R * ISO_K * zoom / 4.74).toFixed(2) + '%', fill: tone.fill, stroke: tone.stroke };

    const devOf = {};
    all.forEach((r) => { devOf[r.name] = r.dev; });
    const fmtDev = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '%';
    const devColor = (c) => c === 'abaixo' ? '#A3360B' : c === 'acima' ? '#1E7B34' : '#3A3D40';
    const bar = (v) => v < 0
      ? { left: (80 - Math.min(-v, 100) * 0.8).toFixed(1) + '%', w: (Math.min(-v, 100) * 0.8).toFixed(1) + '%' }
      : { left: '80%', w: (Math.min(v, 25) / 25 * 20).toFixed(1) + '%' };
    const devs = simIdx.map((i) => bgv[i].dev).sort((a, b) => a - b);
    const med = devs.length ? Math.round(devs.length % 2 ? devs[(devs.length - 1) / 2] : (devs[devs.length / 2 - 1] + devs[devs.length / 2]) / 2) : 0;
    const nbRows = simIdx.map((i) => bgv[i]).map((b, k) => ({ b, i: simIdx[k] })).sort((a, b) => a.b.dev - b.b.dev).map(({ b, i }, k) => ({
      x: ((Math.max(-100, Math.min(20, b.dev)) + 100) / 1.2).toFixed(1) + '%', y: (2 + (k % 3) * 8) + 'px', sz: i === hoverNb ? 16 : 12,
      name: b.name, dev: fmtDev(b.dev), color: devColor(b.curve), d: shapes[b.curve].d, fill: shapes[b.curve].fill, ...bar(b.dev),
      bg: i === hoverNb ? '#F1F1F4' : 'transparent',
      enter: () => this.setState({ hoverNb: i }),
      leave: () => this.setState({ hoverNb: null })
    }));
    const nbTag = hoverNb != null
      ? { show: true, ...pct(bgv[hoverNb].x, bgv[hoverNb].y), name: bgv[hoverNb].name, dev: fmtDev(bgv[hoverNb].dev), color: devColor(bgv[hoverNb].curve) }
      : { show: false, left: '0%', top: '0%', name: '', dev: '', color: '#202020' };

    // Método de elevação de cada poço → ícone 3D (mesmo estilo da Ficha do poço). a = ponto do chão (poço) no ícone; b = onde fica o número.
    const LIFT = {};
    all.forEach((r) => { LIFT[r.name] = r.lift; });
    const ICON = { bm: { a: [0.2074, 0.785], b: [0.3, 0.1], label: 'Bombeio mecânico' }, pcp: { a: [0.3512, 0.6703], b: [0.36, 0.08], label: 'Cavidades progressivas (PCP)' }, bcs: { a: [0.286, 0.5639], b: [0.24, 0.22], label: 'Bomba centrífuga submersa (BCS)' }, surg: { a: [0.4519, 0.6827], b: [0.45, 0.1], label: 'Surgente (árvore de natal)' } };
    const mapWells = visible.filter((r) => g.pos[r.name]).map((r) => {
      const p = g.pos[r.name];
      const lk = LIFT[r.name] || 'bm', ic = ICON[lk];
      const isz = Math.round((lk === 'bm' ? 102 : 80) * zoom);
      const liftFields = { method: r.metodoTxt || ic.label, sz: isz, ax: (-ic.a[0] * 100).toFixed(1) + '%', ay: (-ic.a[1] * 100).toFixed(1) + '%',
        dBM: lk === 'bm' ? 'block' : 'none', dPCP: lk === 'pcp' ? 'block' : 'none', dBCS: lk === 'bcs' ? 'block' : 'none', dSURG: lk === 'surg' ? 'block' : 'none',
        bx: (ic.b[0] * 100) + '%', by: (ic.b[1] * 100) + '%', rw: Math.round(isz * 0.5), rh: Math.round(isz * 0.2), ringBg: r.dotFill + '33',
        gainTxt: '+' + r.gain + ' bbl/dia',
        // Rótulo ao lado do número (direita; esquerda perto do painel), para não cobrir os vizinhos de cima e de baixo.
        // Fica fora do botão (camada própria acima dos ícones); dx/dy = do ponto do poço até o número.
        ...(() => { const dx = Math.round((ic.b[0] - ic.a[0]) * isz), dy = Math.round((ic.b[1] - ic.a[1]) * isz);
          return { tagTf: P(p[0], p[1])[0] / 980 > 0.6 ? 'translate(calc(' + (dx - 16) + 'px - 100%), calc(' + dy + 'px - 50%))' : 'translate(' + (dx + 16) + 'px, calc(' + dy + 'px - 50%))' }; })() };
      const isSel = r.idx === selIdx;
      const isHover = r.idx === hoverWell && !isSel;
      const d = Math.round(22 + (r.ganho / maxGanho) * 14);
      return {
        ...pct(p[0], p[1]),
        name: r.name, rank: r.rank, ...liftFields, icCls: 'ic-' + lk, hlD: isSel ? 'block' : 'none',
        d, half: Math.round(d / 2), sw: Math.round(d * 0.9), sh: Math.round(d * 0.36),
        fill: isSel ? '#C9202D' : r.dotFill, numColor: isSel ? '#FFFFFF' : r.dotNum,
        tag: isSel || isHover,
        tagPos: (P(p[0], p[1])[1] / 474) < 0.24 ? 'top:calc(100% + 24px)' : 'bottom:calc(100% - 4px)',
        tagBg: isSel ? accent : '#FFFFFF', tagFg: isSel ? '#FFFFFF' : '#202020',
        ring: isSel ? ('0 0 0 3px #FFFFFF, 0 0 0 5px ' + accent) : isHover ? '0 0 0 3px #FFFFFF, 0 0 0 5px #C7C9CB' : 'none',
        // Selecionado segue a profundidade (+1 no empate) para não cobrir o número de poços à frente.
        z: zOf(p[0], p[1]) + (isHover ? 50 : isSel ? 21 : 20),
        pressed: isSel ? 'true' : 'false',
        aria: r.rank + 'º da fila, ' + r.name + ', ' + r.field + ', ' + (r.metodoTxt || ic.label) + (r.stopped ? ', parado' : '') + ', ' + fmtDev(devOf[r.name]) + ' vs. a própria curva',
        pick: () => { if (this._moved) { this._moved = false; return; } this.setState({ picked: r.idx }); },
        enter: enterWell(r.idx),
        leave: leaveWell
      };
    });
    const stations = g.stations.map((e) => ({ ...pct(e.x, e.y), z: zOf(e.x, e.y), w: Math.round(18 * zoom), h: Math.round(20 * zoom) }));

    let verdict, verdictSub;
    const selDev = devOf[s.name];
    if (reservoir) { verdict = 'Os vizinhos caíram junto'; verdictSub = 'Os vizinhos parecidos também estão abaixo da curva. Problema provável no reservatório: investigue a área antes de mexer no poço.'; }
    else if (counts.abaixo === 0) { verdict = 'Só este poço caiu'; verdictSub = 'Os vizinhos parecidos seguem na curva. O problema está no próprio poço.'; }
    else { verdict = 'Quase só este poço caiu'; verdictSub = 'A maioria dos vizinhos parecidos segue na curva. O problema provável está no próprio poço.'; }

    // Painel de contexto e triagem (WellContextPanel)
    const primaryOf = {}, internalOf = {};
    all.forEach((r) => { primaryOf[r.name] = r.primary; internalOf[r.name] = r.internal; });
    const scadaOn = false;
    const tagMain = { tagBg: '#202020', tagFg: '#FFFFFF' }, tagAlt = { tagBg: '#EDEFF1', tagFg: '#202020' };
    const selHyps = reservoir
      ? [{ t: primaryOf[s.name], why: 'Os vizinhos parecidos também caíram (mediana ' + fmtDev(med) + ').', tag: 'Mais provável', ...tagMain },
         { t: 'Falha no conjunto de bombeio', why: 'Possível em paralelo: a troca da bomba resolveu 185 de 220 casos.', tag: 'Possível', ...tagAlt }]
      : [{ t: primaryOf[s.name], why: 'Só este poço caiu; os vizinhos parecidos seguem na curva.', tag: 'Mais provável', ...tagMain },
         { t: 'Queda natural do reservatório', why: 'A mediana dos vizinhos está em ' + fmtDev(med) + ' da própria curva.', tag: 'Pouco provável', ...tagAlt }];
    const confN = s.conf === 'Alta' ? 3 : s.conf === 'Média' ? 2 : 1;
    const signals = [
      { src: 'ANP', t: s.stopped ? 'Fechado: tempo de produção zerado' : ('Produzindo ' + fmtDev(devOf[s.name]) + ' vs. a curva'), dot: s.dotFill, fg: '#202020', line: '1px solid #EDEFF1' },
      { src: 'Interno', t: internalOf[s.name], dot: '#202020', fg: '#202020', line: '1px solid #EDEFF1' },
      { src: 'SCADA', t: scadaOn ? (s.stopped ? 'Corrente do motor zerada desde a parada' : 'Pressão e corrente dentro do normal') : 'Ainda não integrado neste campo', dot: scadaOn ? '#248A3D' : '#C7C9CB', fg: scadaOn ? '#202020' : '#686B6E', line: '0' }
    ];
    const showNb = !!st.showNb;
    const gainScore = Math.min(100, s.ganho / maxGanho * 100);
    const curveScore = Math.min(100, Math.max(0, -devOf[s.name]));
    const nbScore = Math.max(0, Math.min(100, med - devOf[s.name]));
    const confScore = s.conf === 'Alta' ? 95 : s.conf === 'Média' ? 70 : 40;
    const prioIdx = Math.round(0.4 * gainScore + 0.2 * curveScore + 0.2 * nbScore + 0.2 * confScore);
    // Nível pela posição na fila de ganho: 4 primeiros alta, 4 seguintes média.
    const prioLvl = s.rank <= 4 ? ['Alta prioridade', 'rgba(180,35,24,0.10)', '#C9202D'] : s.rank <= 8 ? ['Média prioridade', 'rgba(161,92,8,0.12)', '#A15C08'] : ['Baixa prioridade', '#EDEFF1', '#3A3D40'];
    const since = (s.reason.match(/desde ([a-z]{3}\/\d{2})/) || [])[1];
    const sumA = s.stopped
      ? ('Está parado desde ' + (since || 'a última medição') + ', ' + fmtDev(devOf[s.name]) + ' em relação à própria curva de Arps, enquanto poços semelhantes variaram ' + fmtDev(med) + ' no mesmo período.')
      : ('Produz ' + Math.abs(devOf[s.name]) + '% abaixo da própria curva de Arps, enquanto poços semelhantes variaram ' + fmtDev(med) + ' no mesmo período.');
    const sumB = reservoir ? 'Os vizinhos caíram junto: o problema provável está no reservatório.' : (counts.abaixo === 0 ? 'Só ele caiu: o problema provável está no próprio poço.' : 'Quase só ele caiu: o problema provável está no próprio poço.');
    const todoTxt = reservoir ? 'Os vizinhos também caíram. Avalie o reservatório antes de intervir no poço.' : ((s.stopped ? 'Parada confirmada' : 'Queda confirmada') + ' pela ANP. Investigue a causa na ficha do poço.');
    const toPts = (str) => str.split(' ').map((p) => p.split(',').map(Number));
    const gapArea = toPts(s.arps).map((p) => p.join(',')).concat(toPts(s.spark).reverse().map((p) => p.join(','))).join(' ');

    return {
      selHyps: selHyps.slice(0, 1), signals, showNb,
      prioIdx, prioLabel: prioLvl[0], prioBg: prioLvl[1], prioFg: prioLvl[2],
      sumA, sumB, todoTxt, gapArea,
      nbBelow: counts.abaixo, nbIn: counts.dentro, nbAbove: counts.acima,
      breakdown: [
        { label: 'Ganho potencial', max: 40, pts: Math.round(gainScore * 0.4), track: '100%', w: Math.round(gainScore) + '%' },
        { label: 'Abaixo da curva', max: 20, pts: Math.round(curveScore * 0.2), track: '50%', w: Math.round(curveScore) + '%' },
        { label: 'Abaixo dos vizinhos', max: 20, pts: Math.round(nbScore * 0.2), track: '50%', w: Math.round(nbScore) + '%' },
        { label: 'Confiança dos dados', max: 20, pts: Math.round(confScore * 0.2), track: '50%', w: confScore + '%' }
      ],
      selFact: s.reasons[0],
      selHypT: selHyps[0].t, selHypWhy: selHyps[0].why,
      selX: ((Math.max(-100, Math.min(20, devOf[s.name])) + 100) / 1.2).toFixed(1) + '%',
      medX: ((Math.max(-100, Math.min(25, med)) + 100) / 1.25).toFixed(1) + '%',
      gainPct: Math.round(s.ganho / maxGanho * 100) + '%',
      gainRankTxt: (s.rank === 1 ? 'Maior ganho potencial' : (s.rank + 'º maior ganho potencial')) + ' entre os ' + (rk.base ? totalComQueda(rk.base) : base.length) + ' poços com queda',
      prov: [
        { src: 'ANP', t: 'Produção de ' + mesCurto(ultimoMes), when: '', dot: '#248A3D' },
        { src: 'ANP', t: 'Intervenções', when: '', dot: '#248A3D' },
        { src: 'SCADA', t: scadaOn ? 'Equipamento' : 'Não integrado', when: scadaOn ? 'há 5 min' : '—', dot: scadaOn ? '#248A3D' : '#C7C9CB' }
      ],
      confBars: [1, 2, 3].map((n) => ({ h: (4 + n * 4) + 'px', bg: n <= confN ? '#202020' : '#C7C9CB' })),
      selConfCap: s.conf,
      selSpark: s.spark, selArps: s.arps,
      selAnpTxt: s.anp,
      selSrc: 'ANP (' + mesCurto(ultimoMes) + ')',
      nbToggle: () => this.setState({ showNb: !showNb }),
      nbExpanded: showNb ? 'true' : 'false',
      nbChevron: showNb ? 'rotate(90deg)' : 'rotate(0deg)',
      nbToggleTxt: showNb ? 'Ocultar os 6 vizinhos' : 'Ver os 6 vizinhos',
      selSugs: [{ t: 'Por que é prioritário?' }, { t: 'Há casos semelhantes?' }],
      accent, rows,
      bgMarks: st.hideNb ? [] : bgMarks, mapWells, stations: st.hideSt ? [] : stations, simLines, bubble, nbRows, nbTag, iso, fieldLabels,
      chatOpen: !!(this.state && this.state.chat), chatWell: s.name, openChat: () => this.setState({ chat: true }), closeChat: () => this.setState({ chat: false }),
      onPanStart, onPanMove, onPanEnd, onWheel,
      mapCursor: st.dragging ? 'grabbing' : 'grab',
      zoomPct: Math.round(zoom * 100) + '%',
      zoomIn: () => zoomAt(1.4, 490, 237),
      zoomOut: () => zoomAt(1 / 1.4, 490, 237),
      zoomReset: () => this.setState({ zoom: 1, panX: 0, panY: 0 }),
      stop: (e) => e.stopPropagation(),
      sumWells: all.filter((r) => campo === 'todos' || r.field === campo).length,
      sumGain: nf(all.filter((r) => campo === 'todos' || r.field === campo).reduce((t, r) => t + r.ganho, 0)),
      origem: origemANP({ temDado: base.length > 0, atualizadoEm: rk.atualizadoEm, atualizando: rk.atualizando, falhou: rk.falhou }),
      sumScope: campo === 'todos' ? 'em todos os campos' : ('no ' + campo),
      fieldTabs: ['todos', ...CAMPOS].map((f) => ({
        label: f === 'todos' ? 'Todos os campos' : f,
        pressed: campo === f ? 'true' : 'false',
        bg: campo === f ? '#FFFFFF' : 'transparent',
        shadow: campo === f ? '0 1px 2px rgba(0,0,0,0.12), 0 0 0 0.5px rgba(0,0,0,0.06)' : 'none',
        fw: campo === f ? 600 : 500,
        pick: () => { this.setState({ campo: f }); setTimeout(() => this.measureList(), 0); }
      })),
      setListEl: (el) => { if (el && el !== this._listEl) { this._listEl = el; setTimeout(() => this.measureList(), 0); } },
      onListScroll: () => this.measureList(),
      moreBelow: st.below == null ? rows.length > 4 : st.below > 0,
      belowTxt: st.below == null ? 'Role para ver mais' : ('mais ' + st.below + (st.below === 1 ? ' poço' : ' poços') + ' abaixo'),
      scrollMore: () => { const el = this._listEl; if (el) el.scrollBy({ top: el.clientHeight * 0.8, behavior: 'smooth' }); },
      hasSel: selVisible,
      verdict, verdictSub, verdictBg: tone.bg, verdictFg: tone.fg,
      verdictIsWell: !reservoir, verdictIsRes: reservoir,
      selDevTxt: fmtDev(selDev), selBar: bar(selDev),
      medDevTxt: fmtDev(med), medBar: bar(med),
      medColor: med <= -10 ? '#A3360B' : med >= 6 ? '#1E7B34' : '#202020',
      statusFilter: status,
      lgStatus: [['Produzindo', 'Produzindo', '#248A3D', 'em produção'], ['Fechado', 'Fechado', '#686B6E', 'fechados'], ['Abandonado temporariamente', 'Abandonado', '#C93400', 'abandonados temporariamente']].map(([v, label, c, w]) => ({
        label, c,
        on: status === v ? 'true' : 'false',
        bg: status === v ? 'rgba(0,0,0,0.07)' : 'transparent',
        op: status === 'todos' || status === v ? 1 : 0.45,
        tip: status === v ? 'Mostrar todos os status' : ('Mostrar só poços ' + w),
        pick: () => { this.setState({ status: status === v ? 'todos' : v }); setTimeout(() => this.measureList(), 0); }
      })),
      lgNb: { on: st.hideNb ? 'false' : 'true', op: st.hideNb ? 0.45 : 1, pick: () => this.setState({ hideNb: !this.state.hideNb }) },
      lgSt: { on: st.hideSt ? 'false' : 'true', op: st.hideSt ? 0.45 : 1, pick: () => this.setState({ hideSt: !this.state.hideSt }) },
      empty: rows.length === 0,
      onStatus: (e) => { this.setState({ status: e.target.value }); setTimeout(() => this.measureList(), 0); },
      q: st.q || '',
      onQ: (e) => { this.setState({ q: e.target.value }); setTimeout(() => this.measureList(), 0); },
      selStage: s.stage,
      selReason: s.reason,
      onStage: (e) => this.setState({ stages: { ...overrides, [s.name]: e.target.value } }),
      selRank: s.rank, selName: s.name, selField: s.field, selAnp: s.stopped ? 'parado' : 'produzindo',
      selDotFill: s.dotFill, selDotNum: s.dotNum,
      selGain: s.gain, selLow: s.low, selHigh: s.high, selConf: s.conf.toLowerCase(),
      selReasons: s.reasons.map((t) => ({ t })),
      selMethod: (ICON[LIFT[s.name] || 'bm'] || ICON.bm).label,
      motivoTitle: reservoir ? 'Queda também nos vizinhos' : (s.stopped ? 'Produção interrompida' : 'Produção abaixo da curva'),
      motivoSub: reservoir ? ('Vizinhos caíram junto (mediana ' + fmtDev(med) + ')') : ((s.stopped ? ('Parado desde ' + (since || 'a última medição')) : (Math.abs(selDev) + '% abaixo da curva')) + ' · vizinhos estáveis'),
      motivoPts: [s.stopped ? ('Parada confirmada pela ANP' + (since ? ' desde ' + since : '')) : s.reasons[0], s.stopped ? 'O comportamento recente rompe a curva histórica' : s.reasons[1], reservoir ? 'Os semelhantes caíram junto: sinal de reservatório' : ('Semelhantes variaram ' + fmtDev(med) + ' no mesmo período')].map((t) => ({ t })),
      curveTag: s.stopped ? 'Ruptura da curva' : 'Abaixo da curva',
      simN: (g.sims[s.name] || []).length,
      cmpSelW: Math.max(3, Math.min(100, Math.abs(selDev))) + '%',
      cmpMedW: Math.max(3, Math.min(100, Math.abs(med))) + '%',
      cmpInsight: reservoir ? 'Os semelhantes caíram junto: o problema provável está no reservatório.' : 'Só ele caiu tanto: o problema provável está no próprio poço.',
      bdImpact: [
        { label: 'Ganho potencial', max: 40, pts: Math.round(gainScore * 0.4), w: Math.round(gainScore) + '%' },
        { label: 'Abaixo da curva', max: 20, pts: Math.round(curveScore * 0.2), w: Math.round(curveScore) + '%' }
      ],
      bdCtx: [
        { label: 'Desvio dos semelhantes', max: 20, pts: Math.round(nbScore * 0.2), w: Math.round(nbScore) + '%' },
        { label: 'Qualidade dos dados', max: 20, pts: Math.round(confScore * 0.2), w: confScore + '%' }
      ],
      nextTxt: reservoir ? 'Avaliar o reservatório antes de intervir no poço.' : ('Investigar a causa da ' + (s.stopped ? 'parada' : 'queda') + ' na ficha do poço.'),
      nextWhy: reservoir ? 'Os vizinhos também caíram; intervir só no poço pode não recuperar a produção.' : ((s.stopped ? 'Parada confirmada' : 'Queda confirmada') + ' pela ANP.')
    };
  }
}

RankingPage.prototype.template = function (v) {
  return (
    <>
      <style>{css}</style>
      {" "}
      {" "}
      <div style={{ height: "100vh", background: "#FFFFFF", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
        {" "}
        <ChatIA ctx={"fila"} floating={true} open={v.chatOpen} onOpen={v.openChat} onClose={v.closeChat} well={v.chatWell} />
        {" "}
        <div style={{ flex: "1", minHeight: "0", width: "100%", background: "#FFFFFF", overflow: "hidden", color: "#202020", fontSize: "13px", display: "flex", flexDirection: "column" }}>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", minHeight: "20px", padding: "8px 16px", borderBottom: "1px solid #E3E5E7", background: "#F7F7F7", height: "25px" }}>
            {" "}
            <span style={{ fontSize: "10.5px", fontWeight: "600", letterSpacing: "2.2px", textTransform: "uppercase", color: "#686B6E", whiteSpace: "nowrap" }}>
              {"Inteligência para campos maduros"}
            </span>
            {" "}
            <div style={{ flex: "1 1 40px" }}></div>
            {" "}
          </div>
          {" "}
          <div style={{ flex: "1", minHeight: "0", display: "flex", flexWrap: "wrap", alignItems: "stretch" }}>
            {" "}
            <nav aria-label="Navegação" style={{ flex: "0 0 220px", background: "#F7F7F7", borderRight: "1px solid #EDEFF1", padding: "14px 10px 12px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "2px" }}>
              {" "}
              <Link aria-label="Revantis, início" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "4px 8px 16px", textDecoration: "none", color: "#202020" }} to="/ranking">
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.5 3h5v18h-5z" fill="#202020"></path>
                  <path d="M11 13.2h4.6L21 21h-5.4z" fill="#202020"></path>
                  <path d="M8.5 3h5a5.1 5.1 0 0 1 0 10.2h-5v-3.7h4.6a1.4 1.4 0 0 0 0-2.8H8.5z" fill="#C9202D"></path>
                </svg>
                <span style={{ fontSize: "20px", fontWeight: "800", letterSpacing: "-0.8px", lineHeight: "1" }}>
                  {"revantis"}
                  <span style={{ color: "#C9202D" }}>
                    {"."}
                  </span>
                </span>
              </Link>
              {" "}
              <div style={{ fontSize: "11px", fontWeight: "600", color: "#686B6E", padding: "8px 8px 4px" }}>
                {"Fluxo"}
              </div>
              {" "}
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", background: "#C9202D", color: "#FFFFFF", boxShadow: "0 2px 8px rgba(201,32,45,0.28)" }} aria-current="page" to="/ranking">
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M3 4h10M3 8h7M3 12h4"></path>
                </svg>
                {" "}
                <span style={{ flex: "1" }}>
                  {"Ranking de poços"}
                </span>
                <span style={{ fontSize: "11px", background: "rgba(255,255,255,0.25)", borderRadius: "999px", padding: "0 6px" }}>
                  {"12"}
                </span>
              </Link>
              {" "}
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#202020" }} to="/pocos/POCO-B-036">
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M8 2v12M5 14h6M6 5h4"></path>
                </svg>
                {" "}
                <span style={{ flex: "1" }}>
                  {"Ficha do poço"}
                </span>
              </Link>
              {" "}
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#202020" }} to="/acompanhamento">
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <rect x="2.5" y="3.5" width="11" height="10" rx="1.5"></rect>
                  <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3"></path>
                </svg>
                {" "}
                <span style={{ flex: "1" }}>
                  {"Acompanhamento"}
                </span>
                <span style={{ fontSize: "11px", color: "#686B6E" }}>
                  {"3"}
                </span>
              </Link>
              {" "}
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#202020" }} to="/resultados">
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5"></path>
                </svg>
                {" "}
                <span style={{ flex: "1" }}>
                  {"Resultados"}
                </span>
              </Link>
              {" "}
              <div style={{ flex: "1", minHeight: "24px" }}></div>
              {" "}
            </nav>
            {" "}
            <main style={{ flex: "999 1 560px", minWidth: "0", minHeight: "0", display: "flex", flexDirection: "column", gap: "14px", padding: "20px 24px 24px", boxSizing: "border-box", background: "#FFFFFF" }}>
              {" "}
              <header style={{ display: "flex", alignItems: "center", gap: "12px", flex: "0 0 auto", minHeight: "32px" }}>
                {" "}
                <h1 style={{ margin: "0", fontSize: "26px", fontWeight: "700", letterSpacing: "-0.3px", flex: "1 1 auto", minWidth: "0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {"Ranking de Poços"}
                  <span title={v.origem.dica} style={{ marginLeft: "12px", verticalAlign: "middle", height: "22px", display: "inline-flex", alignItems: "center", gap: "6px", padding: "0 9px", borderRadius: "999px", background: "#EDEFF1", color: "#202020", fontSize: "11.5px", fontWeight: "600", letterSpacing: "0" }}>
                    <span aria-hidden="true" style={{ width: "6px", height: "6px", borderRadius: "50%", background: v.origem.cor }}></span>
                    {v.origem.txt}
                  </span>
                </h1>
                {" "}
                <div role="group" aria-label="Filtrar por campo" style={{ display: "flex", alignItems: "center", gap: "2px", flex: "0 0 auto", background: "#EDEFF1", borderRadius: "8px", padding: "2px" }}>
                  {" "}
                  {(v.fieldTabs || []).map((t: any, $index: number) => (
                    <Fragment key={$index}>
                      {" "}
                      <button onClick={t.pick} aria-pressed={t.pressed} style={{ border: "0", background: t.bg, boxShadow: t.shadow, borderRadius: "6px", height: "24px", padding: "0 12px", fontFamily: "inherit", fontSize: "12px", fontWeight: t.fw, color: "#202020", whiteSpace: "nowrap", cursor: "pointer" }}>
                        {t.label}
                      </button>
                      {" "}
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                <label style={{ display: "flex", alignItems: "center", gap: "6px", flex: "0 0 auto", width: "220px", height: "28px", boxSizing: "border-box", padding: "0 10px", background: "#FFFFFF", border: "1px solid #C7C9CB", borderRadius: "8px" }}>
                  {" "}
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#686B6E" strokeWidth="1.5" aria-hidden="true">
                    <circle cx="7" cy="7" r="4.5"></circle>
                    <path d="M10.5 10.5L14 14"></path>
                  </svg>
                  {" "}
                  <input aria-label="Buscar poço" placeholder="Buscar poço" value={v.q} onChange={v.onQ} style={{ border: "0", outline: "none", fontFamily: "inherit", fontSize: "12px", width: "100%", background: "transparent" }} />
                  {" "}
                </label>
                {" "}
              </header>
              {" "}
              <section aria-label="Mapa e fila" style={{ position: "relative", flex: "1", minHeight: "0", borderRadius: "14px", overflow: "hidden", border: "1px solid #E9EAEE", background: "#EEF0F3" }}>
                {" "}
                <div style={{ position: "absolute", inset: "0", overflow: "hidden", background: "#EEF0F3", zIndex: "0", containerType: "size" }}>
                  {" "}
                  <h2 style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", margin: "0" }}>
                    {"Mapa dos poços da fila"}
                  </h2>
                  {" "}
                  <div onPointerDown={v.onPanStart} onPointerMove={v.onPanMove} onPointerUp={v.onPanEnd} onPointerLeave={v.onPanEnd} onWheel={v.onWheel} style={{ position: "absolute", left: "calc(50% - 179px)", top: "calc(31% + 14px)", transform: "translate(-50%,-50%)", width: "min(calc(100cqw - 420px), calc(66cqh * 2.0675))", aspectRatio: "980/474", background: "transparent", overflow: "visible", zIndex: "1", isolation: "isolate", cursor: v.mapCursor, touchAction: "none", userSelect: "none", WebkitUserSelect: "none" }}>
                    {" "}
                    <svg viewBox="0 0 980 474" style={{ position: "absolute", top: "0", left: "0", width: "100%", height: "100%", overflow: "visible" }} aria-hidden="true">
                      {" "}
                      <polygon points={v.iso.nL0} fill="rgba(30,40,60,0.07)"></polygon>
                      {" "}
                      <polygon points={v.iso.sL0} fill="rgba(30,40,60,0.07)"></polygon>
                      {" "}
                      <polygon points={v.iso.lL0} fill="rgba(30,40,60,0.07)"></polygon>
                      {" "}
                      <path d={v.iso.b0} fill="#E8EAEE"></path>
                      {" "}
                      <path d={v.iso.b1} fill="#DCDFE4"></path>
                      {" "}
                      <path d={v.iso.b2} fill="#D1D5DB"></path>
                      {" "}
                      <path d={v.iso.b3} fill="#E3D8BE"></path>
                      {" "}
                      <path d={v.iso.b4} fill="#C8CDD4"></path>
                      {" "}
                      <polygon points={v.iso.nTop} fill="#FFFFFF" stroke="#C7C9CB" strokeWidth="1" strokeLinejoin="round"></polygon>
                      {" "}
                      <polygon points={v.iso.sTop} fill="#FFFFFF" stroke="#C7C9CB" strokeWidth="1" strokeLinejoin="round"></polygon>
                      {" "}
                      <polygon points={v.iso.lTop} fill="#FFFFFF" stroke="#C7C9CB" strokeWidth="1" strokeLinejoin="round"></polygon>
                      {" "}
                    </svg>
                    {" "}
                    {(v.fieldLabels || []).map((f: any, $index: number) => (
                      <Fragment key={$index}>
                        {" "}
                        <span style={{ position: "absolute", left: f.left, top: f.top, transform: "translate(-50%,-50%)", fontSize: "11px", fontWeight: "600", color: "#686B6E", letterSpacing: "0.3px", whiteSpace: "nowrap", pointerEvents: "none" }}>
                          {f.label}
                        </span>
                        {" "}
                      </Fragment>
                    ))}
                    {" "}
                    {v.hasSel ? (
                      <>
                        {" "}
                        <span aria-hidden="true" style={{ position: "absolute", left: v.bubble.left, top: v.bubble.top, width: v.bubble.w, height: v.bubble.h, transform: "translate(-50%,-50%)", borderRadius: "50%", background: v.bubble.fill, border: `1px dashed ${s_(v.bubble.stroke)}`, pointerEvents: "none", display: "block" }}></span>
                        {" "}
                      </>
                    ) : null}
                    {" "}
                    {(v.simLines || []).map((l: any, $index: number) => (
                      <Fragment key={$index}>
                        {" "}
                        <span aria-hidden="true" style={{ position: "absolute", left: l.left, top: l.top, width: l.w, height: "0", borderTop: `1px dashed ${s_(l.color)}`, transformOrigin: "0 50%", transform: `rotate(${s_(l.deg)}deg)`, pointerEvents: "none", display: "block" }}></span>
                        {" "}
                      </Fragment>
                    ))}
                    {" "}
                    {(v.stations || []).map((e: any, $index: number) => (
                      <Fragment key={$index}>
                        {" "}
                        <span aria-hidden="true" style={{ position: "absolute", left: e.left, top: e.top, transform: "translate(-50%,-78%)", width: `${s_(e.w)}px`, height: `${s_(e.h)}px`, pointerEvents: "none", display: "block", zIndex: e.z }}>
                          <svg width="100%" height="100%" viewBox="0 0 18 20" style={{ display: "block" }}>
                            <path d="M9 1L17 5L9 9L1 5z" fill="#C7C9CB"></path>
                            <path d="M1 5L9 9V19L1 15z" fill="#686B6E"></path>
                            <path d="M17 5L9 9V19L17 15z" fill="#636366"></path>
                          </svg>
                        </span>
                        {" "}
                      </Fragment>
                    ))}
                    {" "}
                    {(v.bgMarks || []).map((p: any, $index: number) => (
                      <Fragment key={$index}>
                        {" "}
                        <span aria-hidden="true" style={{ position: "absolute", left: p.left, top: p.top, width: `${s_(p.w)}px`, height: `${s_(p.h)}px`, transform: p.tf, opacity: p.op, pointerEvents: "none", display: "block", zIndex: p.z }}>
                          <svg width="100%" height="100%" viewBox={p.vb} style={{ display: "block", overflow: "visible" }}>
                            <path d={p.d} fill={p.fill} stroke={p.stroke} strokeWidth="1.3" strokeLinejoin="round"></path>
                          </svg>
                        </span>
                        {" "}
                      </Fragment>
                    ))}
                    {" "}
                    {v.nbTag.show ? (
                      <>
                        {" "}
                        <span aria-hidden="true" style={{ position: "absolute", left: v.nbTag.left, top: v.nbTag.top, transform: "translate(-50%,8px)", whiteSpace: "nowrap", fontSize: "12px", color: "#202020", background: "#FFFFFF", border: "1px solid #E3E5E7", borderRadius: "6px", padding: "2px 7px", boxShadow: "0 2px 6px rgba(0,0,0,0.12)", pointerEvents: "none", zIndex: "130" }}>
                          {v.nbTag.name}{" "}
                          <b style={{ fontWeight: "700", color: v.nbTag.color }}>
                            {v.nbTag.dev}
                          </b>
                        </span>
                        {" "}
                      </>
                    ) : null}
                    {" "}
                    {(v.mapWells || []).map((w: any, $index: number) => (
                      <Fragment key={$index}>
                        {" "}
                        <span aria-hidden="true" style={{ position: "absolute", left: w.left, top: w.top, width: `${s_(w.rw)}px`, height: `${s_(w.rh)}px`, transform: "translate(-50%,-50%)", borderRadius: "50%", boxSizing: "border-box", background: w.ringBg, border: `1.5px solid ${s_(w.fill)}`, pointerEvents: "none", display: "block", zIndex: w.z }}></span>
                        {" "}
                        <button className="well" onClick={w.pick} onMouseEnter={w.enter} onMouseLeave={w.leave} onFocus={w.enter} onBlur={w.leave} aria-label={w.aria} aria-pressed={w.pressed} style={{ position: "absolute", left: w.left, top: w.top, width: `${s_(w.sz)}px`, height: `${s_(w.sz)}px`, transform: `translate(${s_(w.ax)},${s_(w.ay)})`, border: "0", background: "transparent", padding: "0", cursor: "pointer", display: "block", zIndex: w.z }}>
                          {" "}
                          <img src="/blob/2256229da96d3c01bf5a220043fe3ca6.webp" alt="" style={{ display: w.dBM, width: "100%", height: "100%", pointerEvents: "none" }} />
                          {" "}
                          <img src="/blob/56f7d6ae51c49b017f872b0ef107bad9.webp" alt="" style={{ display: w.dPCP, width: "100%", height: "100%", pointerEvents: "none" }} />
                          {" "}
                          <img src="/blob/54f1b407820227fb76b2c5c0ef0f4a02.webp" alt="" style={{ display: w.dBCS, width: "100%", height: "100%", pointerEvents: "none" }} />
                          {" "}
                          <img src="/blob/73278f13e90bb1038a04d5209e5e723b.webp" alt="" style={{ display: w.dSURG, width: "100%", height: "100%", pointerEvents: "none" }} />
                          {" "}
                          <span className={`hl-ic ${s_(w.icCls)}`} aria-hidden="true" style={{ display: w.hlD }}></span>
                          {" "}
                          <span className="dot" aria-hidden="true" style={{ position: "absolute", left: w.bx, top: w.by, transform: "translate(-50%,-50%)", width: "20px", height: "20px", borderRadius: "50%", boxSizing: "border-box", background: w.fill, border: "2px solid #FFFFFF", color: w.numColor, fontSize: "11px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: w.ring }}>
                            {w.rank}
                          </span>
                          {" "}
                        </button>
                        {w.tag ? (
                          <>
                            {" "}
                            <span aria-hidden="true" style={{ position: "absolute", left: w.left, top: w.top, transform: w.tagTf, zIndex: "140", pointerEvents: "none", whiteSpace: "nowrap", background: w.tagBg, color: w.tagFg, fontSize: "11px", fontWeight: "600", padding: "2px 7px", borderRadius: "5px", boxShadow: "0 1px 4px rgba(0,0,0,0.16)" }}>
                              {w.name}{" "}
                              <span style={{ fontWeight: "700", opacity: "0.9" }}>
                                {"· "}{w.gainTxt}
                              </span>
                            </span>
                            {" "}
                          </>
                        ) : null}
                        {" "}
                        {" "}
                      </Fragment>
                    ))}
                    {" "}
                    {v.empty ? (
                      <>
                        {" "}
                        <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", background: "#FFFFFF", border: "1px solid #E3E5E7", borderRadius: "8px", padding: "10px 14px", color: "#686B6E", zIndex: "140" }}>
                          {"Nenhum poço da fila com este filtro."}
                        </div>
                        {" "}
                      </>
                    ) : null}
                    {" "}
                  </div>
                  {" "}
                  <div aria-label="Legenda e filtro do mapa" onPointerDown={v.stop} style={{ position: "absolute", top: "14px", left: "14px", zIndex: "150", display: "flex", flexWrap: "nowrap", alignItems: "center", gap: "2px", padding: "3px", borderRadius: "999px", background: "rgba(255,255,255,0.88)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.8)", boxShadow: "0 4px 14px rgba(0,0,0,0.07)", fontSize: "11px", color: "#3A3D40", whiteSpace: "nowrap" }}>
                    {" "}
                    {(v.lgStatus || []).map((g: any, $index: number) => (
                      <Fragment key={$index}>
                        {" "}
                        <button onClick={g.pick} aria-pressed={g.on} title={g.tip} style={{ display: "flex", alignItems: "center", gap: "5px", height: "22px", padding: "0 9px", border: "0", borderRadius: "999px", background: g.bg, opacity: g.op, fontFamily: "inherit", fontSize: "11px", color: "#202020", cursor: "pointer" }}>
                          <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", background: g.c }}></span>
                          {g.label}
                        </button>
                        {" "}
                      </Fragment>
                    ))}
                    {" "}
                    <span aria-hidden="true" style={{ width: "1px", height: "12px", margin: "0 3px", background: "#DCDCE0" }}></span>
                    {" "}
                    <button onClick={v.lgNb.pick} aria-pressed={v.lgNb.on} title="Mostrar ou ocultar vizinhos (abaixo, dentro e acima da própria curva)" style={{ display: "flex", alignItems: "center", gap: "2px", height: "22px", padding: "0 9px", border: "0", borderRadius: "999px", background: "transparent", opacity: v.lgNb.op, fontFamily: "inherit", fontSize: "11px", color: "#202020", cursor: "pointer" }}>
                      <svg width="9" height="9" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.6 2.6h10.8L7 12.4z" fill="#C2410C"></path>
                      </svg>
                      <svg width="9" height="9" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M7 0.8L13.2 7L7 13.2L0.8 7z" fill="#202020"></path>
                      </svg>
                      <svg width="9" height="9" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M7 1.6L12.4 11.4H1.6z" fill="#1E8E3E"></path>
                      </svg>
                      {" Vizinhos"}
                    </button>
                    {" "}
                    <button onClick={v.lgSt.pick} aria-pressed={v.lgSt.on} title="Mostrar ou ocultar estações coletoras" style={{ display: "none", alignItems: "center", gap: "5px", height: "22px", padding: "0 9px", border: "0", borderRadius: "999px", background: "transparent", opacity: v.lgSt.op, fontFamily: "inherit", fontSize: "11px", color: "#202020", cursor: "pointer" }}>
                      <svg width="9" height="9" viewBox="0 0 16 16" aria-hidden="true">
                        <rect x="1" y="1" width="14" height="14" rx="3.5" fill="#686B6E"></rect>
                      </svg>
                      {"Estações"}
                    </button>
                    {" "}
                  </div>
                  {" "}
                  <div onPointerDown={v.stop} style={{ position: "absolute", zIndex: "150", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", right: "358px", top: "14px" }}>
                    {" "}
                    <button onClick={v.zoomReset} aria-label="Bússola: voltar ao mapa inteiro" title="Ver o mapa inteiro" style={{ width: "32px", height: "32px", borderRadius: "50%", border: "0.5px solid rgba(0,0,0,0.14)", background: "rgba(255,255,255,0.8)", backdropFilter: "blur(20px) saturate(180%)", WebkitBackdropFilter: "blur(20px) saturate(180%)", boxShadow: "0 1px 3px rgba(0,0,0,0.16)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: "0", position: "relative" }}>
                      {" "}
                      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" style={{ transform: "rotate(39deg)" }}>
                        <path d="M12 3.5l2.6 8.5H9.4z" fill="#C9202D"></path>
                        <path d="M12 20.5L9.4 12h5.2z" fill="#C7C9CB"></path>
                      </svg>
                      {" "}
                    </button>
                    {" "}
                    <div role="group" aria-label="Zoom do mapa" title={v.zoomPct} style={{ display: "flex", flexDirection: "column", width: "32px", borderRadius: "9px", overflow: "hidden", border: "0.5px solid rgba(0,0,0,0.14)", background: "rgba(255,255,255,0.8)", backdropFilter: "blur(20px) saturate(180%)", WebkitBackdropFilter: "blur(20px) saturate(180%)", boxShadow: "0 1px 3px rgba(0,0,0,0.16)" }}>
                      {" "}
                      <button onClick={v.zoomIn} aria-label="Aproximar" style={{ height: "32px", border: "0", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#3A3D40", padding: "0" }}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                          <path d="M6 1.5v9M1.5 6h9"></path>
                        </svg>
                      </button>
                      {" "}
                      <span aria-hidden="true" style={{ display: "block", height: "1px", margin: "0 7px", background: "rgba(60,60,67,0.18)" }}></span>
                      {" "}
                      <button onClick={v.zoomOut} aria-label="Afastar" style={{ height: "32px", border: "0", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#3A3D40", padding: "0" }}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                          <path d="M1.5 6h9"></path>
                        </svg>
                      </button>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div style={{ position: "absolute", left: "14px", bottom: "14px", width: "calc(100% - 372px)", height: "38%", minHeight: "180px", zIndex: "20", border: "1px solid rgba(255,255,255,0.8)", borderRadius: "14px", overflow: "hidden", display: "flex", flexDirection: "column", background: "rgba(255,255,255,0.9)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", boxShadow: "0 10px 30px rgba(0,0,0,0.10)" }}>
                  {" "}
                  <div ref={v.setListEl} onScroll={v.onListScroll} style={{ flex: "1", minHeight: "0", overflow: "auto" }}>
                    {" "}
                    <div style={{ minWidth: "760px" }}>
                      {" "}
                      <div style={{ position: "sticky", top: "0", zIndex: "2", display: "grid", gridTemplateColumns: "36px minmax(130px,1.2fr) 104px 140px 116px 76px 120px", gap: "8px", padding: "6px 12px", fontSize: "11px", fontWeight: "600", color: "#686B6E", borderBottom: "1px solid #E3E5E7", background: "#FAFAFB", height: "18px" }}>
                        {" "}
                        <span>
                          {"#"}
                        </span>
                        <span>
                          {"Poço"}
                        </span>
                        <span>
                          {"Campo"}
                        </span>
                        <span>
                          {"Status ANP"}
                        </span>
                        <span>
                          {"Etapa"}
                        </span>
                        <span>
                          {"Tendência"}
                        </span>
                        <span>
                          {"Potencial"}<Selo id="calcFila" />
                          <br />
                        </span>
                        {" "}
                      </div>
                      {" "}
                      {(v.rows || []).map((r: any, $index: number) => (
                        <Fragment key={$index}>
                          {" "}
                          <button onClick={r.pick} onMouseEnter={r.enter} onMouseLeave={r.leave} aria-pressed={r.expanded} style={{ display: "grid", gridTemplateColumns: "36px minmax(130px,1.2fr) 104px 140px 116px 76px 120px", gap: "8px", alignItems: "center", width: "100%", textAlign: "left", border: "0", padding: "4px 12px", fontSize: "13px", color: "#202020", background: r.rowBg, cursor: "pointer", height: "48px" }}>
                            {" "}
                            <span style={{ width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", border: "0", background: r.dotFill, color: r.dotNum, fontSize: "11px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              {r.rank}
                            </span>
                            {" "}
                            <span style={{ fontWeight: "600" }}>
                              {r.name}
                            </span>
                            {" "}
                            <span style={{ color: "#3A3D40" }}>
                              {r.field}
                            </span>
                            {" "}
                            <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#202020", whiteSpace: "nowrap" }}>
                              <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", background: r.anpDot, flex: "0 0 8px" }}></span>
                              {r.anp}
                            </span>
                            {" "}
                            <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: r.stColor, whiteSpace: "nowrap" }}>
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                                <path d={r.stIcon}></path>
                              </svg>
                              {r.stage}
                            </span>
                            {" "}
                            <svg width="64" height="20" viewBox="0 0 64 20" aria-hidden="true">
                              <polyline points={r.arps} fill="none" stroke="#A1A1A6" strokeWidth="1.2" strokeDasharray="3 2"></polyline>
                              <polyline points={r.spark} fill="none" stroke={r.sparkColor} strokeWidth="1.6"></polyline>
                            </svg>
                            {" "}
                            <span>
                              <b style={{ fontWeight: "600" }}>
                                {r.gain}
                              </b>
                              {" "}
                              <span style={{ color: "#686B6E", fontSize: "12px" }}>
                                {"bbl/dia"}
                              </span>
                            </span>
                            {" "}
                          </button>
                          {" "}
                        </Fragment>
                      ))}
                      {" "}
                      {v.empty ? (
                        <>
                          {" "}
                          <div style={{ padding: "24px 14px", color: "#686B6E", textAlign: "center" }}>
                            {"Nenhum poço da fila com este filtro."}
                          </div>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {v.moreBelow ? (
                    <>
                      {" "}
                      <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "72px", background: "linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.92) 60%, #FFFFFF)", pointerEvents: "none", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: "8px", boxSizing: "border-box", zIndex: "3" }}>
                        {" "}
                        <button onClick={v.scrollMore} style={{ pointerEvents: "auto", display: "flex", alignItems: "center", gap: "6px", border: "0.5px solid rgba(0,0,0,0.14)", background: "rgba(255,255,255,0.9)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderRadius: "999px", padding: "4px 12px", fontSize: "12px", fontWeight: "500", color: "#202020", boxShadow: "0 1px 4px rgba(0,0,0,0.12)", cursor: "pointer" }}>
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 3.5L5 6.5L8 3.5"></path>
                          </svg>
                          {v.belowTxt}
                        </button>
                        {" "}
                      </div>
                      {" "}
                    </>
                  ) : null}
                  {" "}
                </div>
                {" "}
                <aside aria-label="Resumo de triagem do poço" style={{ position: "absolute", top: "14px", right: "14px", bottom: "14px", width: "330px", zIndex: "20", overflow: "hidden", border: "1px solid rgba(255,255,255,0.8)", borderRadius: "14px", background: "rgba(251,251,252,0.92)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", boxShadow: "0 10px 30px rgba(0,0,0,0.10)", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
                  {" "}
                  <div aria-label="Urgência" style={{ padding: "16px 18px 14px", borderBottom: "1px solid #EDEFF1", display: "flex", flexDirection: "row", gap: "8px", flex: "0 0 auto" }}>
                    {" "}
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center" }}>
                      {" "}
                      <div data-dc-group="" style={{ boxSizing: "border-box", display: "flex", flexDirection: "row", flexWrap: "wrap", gap: "6px 10px", alignItems: "center" }}>
                        <span style={{ fontSize: "21px", fontWeight: "700", letterSpacing: "-0.3px", color: "#202020", whiteSpace: "nowrap" }}>
                          {v.selName}
                        </span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: v.prioBg, color: v.prioFg, borderRadius: "999px", padding: "4px 10px 4px 8px", fontSize: "12px", fontWeight: "700", whiteSpace: "nowrap", lineHeight: "1.2", flex: "0 0 auto" }}>
                          <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "currentColor" }}></span>
                          {v.prioLabel}
                        </span>
                      </div>
                      <span title="Método de elevação" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "5px", height: "13px", marginTop: "4px", padding: "0 9px 0 7px", borderRadius: "6px", background: "#F7F7F7", border: "1px solid #E3E5E7", fontSize: "11.5px", fontWeight: "500", color: "#3A3D40", whiteSpace: "nowrap", width: "105px" }}>
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "none" }}>
                          <path d="M2 14h12M5 14V9l3-2 3 2v5M8 7V2M5.5 4.5L8 2l2.5 2.5"></path>
                        </svg>
                        {v.selMethod}
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div style={{ flex: "1", minHeight: "0", overflowY: "auto", padding: "18px 18px 16px", display: "flex", flexDirection: "column", gap: "20px" }}>
                    {" "}
                    <div aria-label="Impacto" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "12px" }}>
                      {" "}
                      <div style={{ display: "flex", flexDirection: "column", gap: "3px", minWidth: "0" }}>
                        {" "}
                        <span style={{ fontSize: "11px", color: "#686B6E" }}>
                          {"Ganho potencial estimado"}<Selo id="calcGanho" />
                        </span>
                        {" "}
                        <div style={{ display: "flex", alignItems: "baseline", gap: "5px" }}>
                          <span style={{ fontSize: "32px", lineHeight: "1", fontWeight: "600", letterSpacing: "-0.6px", color: "#217A43" }}>
                            {"+"}{v.selGain}
                          </span>
                          <span style={{ fontSize: "13px", fontWeight: "500", color: "#217A43" }}>
                            {"bbl/dia"}
                          </span>
                        </div>
                        {" "}
                        <span style={{ fontSize: "11px", color: "#686B6E" }}>
                          {"Faixa provável: "}{v.selLow}{"–"}{v.selHigh}
                        </span>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div aria-label="Motivo principal" style={{ display: "flex", flexDirection: "column", gap: "4px", paddingLeft: "12px", borderLeft: `3px solid ${s_(v.prioFg)}` }}>
                      {" "}
                      <span style={{ fontSize: "11px", fontWeight: "600", color: "#686B6E", letterSpacing: "0.4px", textTransform: "uppercase" }}>
                        {"Motivo principal"}<Selo id="calcMotivo" />
                      </span>
                      {" "}
                      <span style={{ fontSize: "16px", fontWeight: "700", letterSpacing: "-0.2px", color: "#202020" }}>
                        {v.motivoTitle}
                      </span>
                      {" "}
                      <span style={{ fontSize: "12px", color: "#686B6E" }}>
                        {v.motivoSub}
                      </span>
                      {" "}
                    </div>
                    {" "}
                    <div aria-label="Evidências" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                      {" "}
                      <span style={{ fontSize: "11px", fontWeight: "600", color: "#686B6E", letterSpacing: "0.4px", textTransform: "uppercase" }}>
                        {"Evidências"}
                      </span>
                      {" "}
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        {" "}
                        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "8px" }}>
                          <span style={{ fontSize: "12px", fontWeight: "600", color: "#202020" }}>
                            {"Histórico de rendimento"}<Selo id="calcCurva" />
                          </span>
                          <span style={{ fontSize: "11px", fontWeight: "600", color: "#C9202D" }}>
                            {v.curveTag}
                          </span>
                        </div>
                        {" "}
                        <svg width="100%" height="44" viewBox="0 0 64 20" preserveAspectRatio="none" role="img" aria-label="Produção real comparada à curva de Arps esperada" style={{ display: "block", background: "#F7F7F7", borderRadius: "6px" }}>
                          <polygon points={v.gapArea} fill="rgba(180,35,24,0.14)"></polygon>
                          <polyline points={v.selArps} fill="none" stroke="#C7C9CB" strokeWidth="1" strokeDasharray="3 2" vectorEffect="non-scaling-stroke"></polyline>
                          <polyline points={v.selSpark} fill="none" stroke="#202020" strokeWidth="1.8" vectorEffect="non-scaling-stroke"></polyline>
                        </svg>
                        {" "}
                        <span style={{ fontSize: "10.5px", color: "#686B6E" }}>
                          {"Linha cheia: produção real · tracejada: curva esperada"}
                        </span>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div aria-label="Próximo passo sugerido" style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px 14px", borderRadius: "10px", background: "#F7F7F7", border: "1px solid #EDEFF1" }}>
                      {" "}
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#C9202D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 16px", marginTop: "1px" }}>
                        <path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5"></path>
                      </svg>
                      {" "}
                      <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                        {" "}
                        <span style={{ fontSize: "12px", fontWeight: "700", color: "#202020" }}>
                          {"Próximo passo sugerido"}<Selo id="calcProxPasso" />
                        </span>
                        {" "}
                        <span style={{ fontSize: "13px", fontWeight: "600", lineHeight: "1.35", color: "#202020" }}>
                          {v.nextTxt}
                        </span>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div aria-label="Ações" style={{ padding: "12px 18px 16px", borderTop: "1px solid #EDEFF1", display: "flex", flexDirection: "column", gap: "8px", flex: "0 0 auto" }}>
                    {" "}
                    <Link style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", height: "36px", boxSizing: "border-box", background: "#C9202D", color: "#FFFFFF", borderRadius: "6px", fontSize: "13px", fontWeight: "600", textDecoration: "none" }} to={"/pocos/" + slugPoco(v.selName)}>
                      {"Investigar na ficha do poço"}
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6h7.5M6.5 3l3 3-3 3"></path>
                      </svg>
                    </Link>
                    {" "}
                  </div>
                  {" "}
                </aside>
                {" "}
              </section>
              {" "}
            </main>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </>
  );
};

function RankingCarregando({ rk, op }) {
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '14px', fontFamily: '-apple-system, BlinkMacSystemFont, "Inter", "Helvetica Neue", sans-serif', color: rk.erro ? '#C9202D' : '#686B6E', fontSize: '13px' }}>
      {rk.erro && !rk.base ? 'Não foi possível consultar a ANP agora. Recarregue a página em instantes.' : (
        <>
          <span style={{ width: '220px', height: '6px', borderRadius: '3px', background: '#EDEFF1', overflow: 'hidden' }}>
            <span style={{ display: 'block', height: '6px', width: Math.max(6, rk.progresso * 100) + '%', background: '#C9202D', borderRadius: '3px', transition: 'width .3s' }}></span>
          </span>
          {'Montando a fila de ' + op + ' com a produção da ANP…'}
        </>
      )}
    </div>
  );
}

/** Liga o Ranking à fila real da operadora escolhida na configuração inicial. */
export default function RankingRoute(props) {
  const op = useOperadora();
  const rk = useRankingANP(op);
  if (!rk.linhas.length) return <RankingCarregando rk={rk} op={op} />;
  return <RankingPage {...props} ranking={rk} op={op} />;
}
