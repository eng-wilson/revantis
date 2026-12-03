// @ts-nocheck
/* Gerado a partir do protótipo (canvas "Maple", Main.dc.html) e ajustado à mão.
   O template e a lógica seguem o protótipo à risca para manter a paridade visual. */
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import ChatIA from '../../assistant/ChatIA';
import { DCLogic, s_ } from '../../app/dc';

const css = "body{margin:0;font-family:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"Inter\",\"Helvetica Neue\",sans-serif;-webkit-font-smoothing:antialiased}\na{color:#2C2C2E;text-decoration:none}a:hover{color:#000000}\nbutton{font-family:inherit}\n.well{transition:transform .12s ease}\n.dot{transition:box-shadow .12s ease}\n.hl-ic{position:absolute;inset:0;background:#C9202D;mix-blend-mode:multiply;opacity:.85;pointer-events:none;-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}\n.ic-bm{-webkit-mask-image:url(/blob/3555844eb10c766ee2b45fb9b00a9ee9.webp);mask-image:url(/blob/3555844eb10c766ee2b45fb9b00a9ee9.webp)}\n.ic-pcp{-webkit-mask-image:url(/blob/73230c77fa5a8212906bf278752c2cce.webp);mask-image:url(/blob/73230c77fa5a8212906bf278752c2cce.webp)}\n.ic-bcs{-webkit-mask-image:url(/blob/079cbec577bba53f37b6360ce3319a24.webp);mask-image:url(/blob/079cbec577bba53f37b6360ce3319a24.webp)}\n.ic-surg{-webkit-mask-image:url(/blob/575165c95d5416bc4682ff9c9f175acf.webp);mask-image:url(/blob/575165c95d5416bc4682ff9c9f175acf.webp)}\n*{scrollbar-width:thin;scrollbar-color:rgba(60,60,67,0.22) transparent}*::-webkit-scrollbar{width:8px;height:8px}*::-webkit-scrollbar-track,*::-webkit-scrollbar-corner{background:transparent}*::-webkit-scrollbar-thumb{background:rgba(60,60,67,0.2);border-radius:999px;border:2px solid transparent;background-clip:content-box}*::-webkit-scrollbar-thumb:hover{background:rgba(60,60,67,0.38);background-clip:content-box}\nh1{font-size:24px!important;font-weight:600!important;letter-spacing:-0.2px!important}h1::after{content:\"\";display:block;width:28px;height:3px;border-radius:2px;background:#C9202D;margin-top:8px}[style*=\"color:#1E8E3E\" i],[style*=\"color: #1E8E3E\" i],[style*=\"color: rgb(30, 142, 62)\"],[style*=\"color:#1E6B30\" i],[style*=\"color: #1E6B30\" i],[style*=\"color: rgb(30, 107, 48)\"],[style*=\"color:#248A3D\" i],[style*=\"color: #248A3D\" i],[style*=\"color: rgb(36, 138, 61)\"]{color:#217A43!important}[style*=\"color:#A1261B\" i],[style*=\"color: #A1261B\" i],[style*=\"color: rgb(161, 38, 27)\"],[style*=\"color:#B3261E\" i],[style*=\"color: #B3261E\" i],[style*=\"color: rgb(179, 38, 30)\"],[style*=\"color:#D70015\" i],[style*=\"color: #D70015\" i],[style*=\"color: rgb(215, 0, 21)\"],[style*=\"color:#C4261D\" i],[style*=\"color: #C4261D\" i],[style*=\"color: rgb(196, 38, 29)\"]{color:#B42318!important}[style*=\"color:#8A4B00\" i],[style*=\"color: #8A4B00\" i],[style*=\"color: rgb(138, 75, 0)\"],[style*=\"color:#B25E00\" i],[style*=\"color: #B25E00\" i],[style*=\"color: rgb(178, 94, 0)\"]{color:#A15C08!important}[style*=\"color:#0A64D6\" i],[style*=\"color: #0A64D6\" i],[style*=\"color: rgb(10, 100, 214)\"],[style*=\"color:#0A4FA8\" i],[style*=\"color: #0A4FA8\" i],[style*=\"color: rgb(10, 79, 168)\"]{color:#2563A9!important}[style*=\"color:#5856D6\" i],[style*=\"color: #5856D6\" i],[style*=\"color: rgb(88, 86, 214)\"],[style*=\"color:#3634A3\" i],[style*=\"color: #3634A3\" i],[style*=\"color: rgb(54, 52, 163)\"]{color:#6255B8!important}";

class RankingPage extends DCLogic {
  constructor(props) { super(props); this.state = { picked: 0, status: 'todos', campo: 'todos', stages: {}, hoverWell: null, hoverNb: null, below: null }; }
  measureList() {
    const el = this._listEl;
    if (!el) return;
    const rest = el.scrollHeight - el.scrollTop - el.clientHeight;
    const below = rest > 6 ? Math.max(1, Math.ceil((rest - 6) / 48)) : 0;
    if (!this.state || below !== this.state.below) this.setState({ below });
  }
  geo() {
    if (this._geo) return this._geo;
    const fields = [
      { name: 'Campo Norte', n: 18, poly: [[40,150],[110,60],[260,30],[470,40],[540,110],[520,230],[440,280],[260,285],[110,260]] },
      { name: 'Campo Sul', n: 16, poly: [[70,370],[150,320],[330,305],[520,320],[570,400],[530,500],[380,540],[200,530],[90,470]] },
      { name: 'Campo Leste', n: 16, poly: [[610,120],[720,70],[880,90],[970,180],[950,340],[880,450],[740,490],[640,420],[600,260]] }
    ];
    const pos = { 'POÇO-A-077': [160,120], 'POÇO-B-075': [180,390], 'POÇO-C-069': [730,200], 'POÇO-A-080': [360,90], 'POÇO-A-073': [440,210], 'POÇO-A-019': [220,230], 'POÇO-B-043': [420,470], 'POÇO-B-036': [480,355] };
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
      const fld = name.indexOf('-A-') > 0 ? 'Campo Norte' : name.indexOf('-B-') > 0 ? 'Campo Sul' : 'Campo Leste';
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
    const base = [
      {"name": "POÇO-A-077", "field": "Campo Norte", "gain": "9,9", "low": "8,4", "high": "11,0", "reason": "Parado desde jul/26: falha no bombeio", "conf": "Alta", "change": "Novo", "spark": "0,2.5 6,2.5 12,2.5 17,2.6 23,2.9 29,2.2 35,2.3 41,2.6 47,6.5 52,18.5 58,18.5 64,18.5", "arps": "0,2.0 6,2.3 12,2.6 17,2.9 23,3.2 29,3.5 35,3.8 41,4.1 47,4.4 52,4.6 58,4.9 64,5.2", "reasons": ["Tempo de produção zerado desde jul/26 (ANP)", "Antes da parada produzia 13,1 bbl/dia; a curva de Arps espera 11,0", "Segunda falha mecânica: a anterior foi em jul/24"]},
      {"name": "POÇO-B-075", "field": "Campo Sul", "gain": "9,5", "low": "5,3", "high": "10,5", "reason": "Óleo abaixo da curva, histórico de areia", "conf": "Média", "change": "Novo", "spark": "0,10.8 6,9.3 12,10.0 17,10.2 23,10.1 29,9.8 35,10.2 41,10.1 47,10.0 52,10.4 58,10.0 64,10.6", "arps": "0,2.0 6,2.1 12,2.3 17,2.4 23,2.5 29,2.7 35,2.8 41,2.9 47,3.1 52,3.2 58,3.3 64,3.4", "reasons": ["Produz 11,5 bbl/dia contra 22,0 esperados pela curva de Arps (48% abaixo)", "Corte de água em 55% (54% há 9 meses)", "Controle de areia atingiu o objetivo em 18 de 32 casos"]},
      {"name": "POÇO-C-069", "field": "Campo Leste", "gain": "9,4", "low": "5,3", "high": "10,5", "reason": "Óleo abaixo da curva, histórico de areia", "conf": "Média", "change": "Novo", "spark": "0,17.4 6,17.5 12,16.0 17,15.6 23,15.4 29,15.5 35,15.7 41,15.6 47,15.5 52,15.8 58,15.7 64,15.8", "arps": "0,2.0 6,2.3 12,2.5 17,2.8 23,3.1 29,3.3 35,3.6 41,3.8 47,4.1 52,4.3 58,4.6 64,4.8", "reasons": ["Produz 2,6 bbl/dia contra 13,1 esperados pela curva de Arps (80% abaixo)", "Corte de água em 87% (86% há 9 meses)", "Controle de areia atingiu o objetivo em 18 de 32 casos"]},
      {"name": "POÇO-A-080", "field": "Campo Norte", "gain": "8,4", "low": "7,1", "high": "9,4", "reason": "Parado desde ago/26: falha no bombeio", "conf": "Alta", "change": "Novo", "spark": "0,2.6 6,2.6 12,2.8 17,2.7 23,2.0 29,3.3 35,2.9 41,4.2 47,3.9 52,5.2 58,18.5 64,18.5", "arps": "0,2.9 6,3.1 12,3.2 17,3.4 23,3.6 29,3.8 35,4.0 41,4.2 47,4.3 52,4.5 58,4.7 64,4.9", "reasons": ["Tempo de produção zerado desde ago/26 (ANP)", "Antes da parada produzia 10,0 bbl/dia; a curva de Arps espera 9,4", "Falha mecânica: a troca recolocou o poço na curva em 185 de 220 casos"]},
      {"name": "POÇO-A-073", "field": "Campo Norte", "gain": "7,3", "low": "6,2", "high": "8,1", "reason": "Parado desde set/26: falha no bombeio", "conf": "Alta", "change": "Novo", "spark": "0,2.0 6,2.6 12,2.7 17,2.8 23,4.1 29,3.6 35,2.9 41,4.5 47,4.4 52,3.5 58,7.0 64,18.5", "arps": "0,2.5 6,2.8 12,3.0 17,3.2 23,3.4 29,3.6 35,3.8 41,4.0 47,4.2 52,4.4 58,4.6 64,4.8", "reasons": ["Tempo de produção zerado desde set/26 (ANP)", "Antes da parada produzia 8,9 bbl/dia; a curva de Arps espera 8,1", "Falha mecânica: a troca recolocou o poço na curva em 185 de 220 casos"]},
      {"name": "POÇO-A-019", "field": "Campo Norte", "gain": "7,1", "low": "6,0", "high": "7,9", "reason": "Parado desde ago/26: falha no bombeio", "conf": "Alta", "change": "Novo", "spark": "0,2.0 6,2.8 12,3.8 17,3.0 23,3.5 29,3.3 35,4.2 41,5.1 47,7.2 52,18.2 58,18.5 64,18.5", "arps": "0,3.2 6,3.3 12,3.5 17,3.7 23,3.8 29,4.0 35,4.2 41,4.3 47,4.5 52,4.7 58,4.8 64,5.0", "reasons": ["Tempo de produção zerado desde ago/26 (ANP)", "Antes da parada produzia 6,6 bbl/dia; a curva de Arps espera 7,9", "Falha mecânica: a troca recolocou o poço na curva em 185 de 220 casos"]},
      {"name": "POÇO-B-043", "field": "Campo Sul", "gain": "6,3", "low": "5,3", "high": "7,0", "reason": "Falha de bombeio e óleo abaixo da curva", "conf": "Alta", "change": "Novo", "spark": "0,15.1 6,15.3 12,15.1 17,15.2 23,15.4 29,15.5 35,15.7 41,15.9 47,16.0 52,16.1 58,15.9 64,16.1", "arps": "0,2.0 6,2.2 12,2.5 17,2.7 23,3.0 29,3.2 35,3.4 41,3.6 47,3.8 52,4.1 58,4.3 64,4.5", "reasons": ["Produz 1,5 bbl/dia contra 8,5 esperados pela curva de Arps (83% abaixo)", "Corte de água em 96% (96% há 9 meses)", "Troca da bomba atingiu o objetivo em 185 de 220 casos"]},
      {"name": "POÇO-B-036", "field": "Campo Sul", "gain": "6,2", "low": "5,2", "high": "6,9", "reason": "Parado desde set/26: falha no bombeio", "conf": "Alta", "change": "Novo", "spark": "0,8.9 6,9.1 12,8.1 17,9.3 23,9.4 29,8.9 35,9.2 41,9.8 47,9.3 52,9.0 58,16.3 64,18.5", "arps": "0,2.0 6,2.3 12,2.6 17,2.9 23,3.2 29,3.4 35,3.7 41,4.0 47,4.2 52,4.5 58,4.7 64,5.0", "reasons": ["Tempo de produção zerado desde set/26 (ANP)", "Antes da parada produzia 4,8 bbl/dia; a curva de Arps espera 6,9", "Segunda falha mecânica: a anterior foi em ago/25"]}
    ];
    // Ordem da fila = índice de prioridade (40% ganho, 20% abaixo da própria curva, 20% abaixo dos vizinhos, 20% confiança)
    const PRIO = { 'POÇO-A-077': 98, 'POÇO-A-080': 92, 'POÇO-A-073': 87, 'POÇO-A-019': 86, 'POÇO-C-069': 83, 'POÇO-B-036': 82, 'POÇO-B-043': 72, 'POÇO-B-075': 71 };
    base.sort((a, b) => PRIO[b.name] - PRIO[a.name]);
    const anpOf = {"POÇO-A-077": "Fechado", "POÇO-A-080": "Fechado", "POÇO-A-073": "Fechado", "POÇO-A-019": "Fechado", "POÇO-B-036": "Fechado"};
    // Cor do status ANP: a mesma no ponto da lista, no número da fila e no alfinete do mapa
    const anpDot = (a) => a === 'Produzindo' ? '#248A3D' : a === 'Em intervenção' ? '#2C2C2E' : a === 'Fechado' ? '#6E6E73' : '#C93400';
    const status = st.status || 'todos';
    const stageOf = { 'POÇO-B-036': 'Em análise' };
    const overrides = st.stages || {};
    const stIcons = { 'Novo': 'M6 2.5a3.5 3.5 0 1 1 0 7a3.5 3.5 0 1 1 0-7z', 'Em análise': 'M5.2 1.8a3.4 3.4 0 1 1 0 6.8a3.4 3.4 0 1 1 0-6.8zM7.7 7.7L10.5 10.5', 'Adiado': 'M6 1.5a4.5 4.5 0 1 1 0 9a4.5 4.5 0 1 1 0-9zM6 3.5V6l1.8 1.2', 'Descartado': 'M6 1.5a4.5 4.5 0 1 1 0 9a4.5 4.5 0 1 1 0-9zM4.3 4.3l3.4 3.4M7.7 4.3l-3.4 3.4' };
    const stColors = { 'Novo': accent, 'Em análise': '#1D1D1F', 'Adiado': '#8A4B00', 'Descartado': '#6E6E73' };
    const all = base.map((r, i) => {
      const anp = anpOf[r.name] || 'Produzindo';
      const stage = overrides[r.name] || stageOf[r.name] || 'Novo';
      const stopped = anp === 'Fechado';
      return { ...r, idx: i, rank: i + 1, anp, stopped, anpDot: anpDot(anp), stage, stIcon: stIcons[stage], stColor: stColors[stage], dotFill: anpDot(anp), dotNum: '#FFFFFF' };
    });
    const campo = st.campo || 'todos';
    const visible = all.filter((r) => (status === 'todos' || r.anp === status) && (campo === 'todos' || r.field === campo));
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
        rowBg: isSel ? 'rgba(44,44,46,0.09)' : isHover ? 'rgba(44,44,46,0.045)' : (j % 2 ? '#F7F7F9' : '#FFFFFF'),
        sparkColor: r.conf === 'Baixa' ? '#6E6E73' : accent,
        pick: () => this.setState({ picked: r.idx, ...centerOn(r.name) }),
        enter: enterWell(r.idx),
        leave: leaveWell
      };
    });
    const s = all[selIdx];

    const g = this.geo();
    // Projeção meio isométrica: gira o plano 25° e achata a altura (0,58)
    const ISO_C = Math.cos(25 * Math.PI / 180), ISO_S = Math.sin(25 * Math.PI / 180), ISO_K = 0.58;
    const P0 = (x, y) => { const dx = x - 500, dy = y - 280; return [dx * ISO_C - dy * ISO_S + 482, (dx * ISO_S + dy * ISO_C) * ISO_K + 261]; };
    // Arrastar e zoom: a câmera desloca (panX, panY) e amplia (zoom) em torno do centro (490, 237)
    const zoom = st.zoom || 1, panX = st.panX || 0, panY = st.panY || 0;
    const P = (x, y) => { const q = P0(x, y); return [(q[0] - 490) * zoom + 490 + panX, (q[1] - 237) * zoom + 237 + panY]; };
    const clampPan = (zz, x, y) => { const mx = 490 * (zz - 1) + 120, my = 237 * (zz - 1) + 80; return [Math.max(-mx, Math.min(mx, x)), Math.max(-my, Math.min(my, y))]; };
    const zoomAt = (factor, mx, my) => {
      const s0 = this.state || {};
      const z0 = s0.zoom || 1;
      const z1 = Math.max(1, Math.min(4, Math.round(z0 * factor * 100) / 100));
      if (z1 === z0) return;
      const p0x = s0.panX || 0, p0y = s0.panY || 0;
      const wx = (mx - 490 - p0x) / z0 + 490, wy = (my - 237 - p0y) / z0 + 237;
      const c = z1 === 1 ? [0, 0] : clampPan(z1, mx - 490 - (wx - 490) * z1, my - 237 - (wy - 237) * z1);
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
      const p = this.geo().pos[name];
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
    const fieldLabels = [{ label: 'CAMPO NORTE', x: 250, y: -15 }, { label: 'CAMPO SUL', x: 60, y: 320 }, { label: 'CAMPO LESTE', x: 820, y: 40 }].map((f) => ({ ...pct(f.x, f.y), label: f.label }));
    const num = (v) => parseFloat(String(v).replace(',', '.'));
    const selVisible = visible.some((r) => r.idx === selIdx);
    const simIdx = selVisible ? (g.sims[s.name] || []) : [];
    const simSet = {};
    simIdx.forEach((i) => { simSet[i] = true; });
    const hoverNb = (st.hoverNb != null && simSet[st.hoverNb]) ? st.hoverNb : null;
    const shapes = {
      other: { d: 'M7 3.5a3.5 3.5 0 1 1 0 7a3.5 3.5 0 1 1 0-7z', fill: '#C7C7CC', stroke: 'none' },
      abaixo: { d: 'M1.6 2.6h10.8L7 12.4z', fill: '#C2410C', stroke: '#FFFFFF' },
      dentro: { d: 'M7 0.8L13.2 7L7 13.2L0.8 7z', fill: '#0A64D6', stroke: '#FFFFFF' },
      acima: { d: 'M7 1.6L12.4 11.4H1.6z', fill: '#1E8E3E', stroke: '#FFFFFF' }
    };
    const counts = { abaixo: 0, dentro: 0, acima: 0 };
    const bgMarks = g.bg.map((b, i) => {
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
      : { fg: '#A1261B', bg: '#FDECEA', fill: 'rgba(229,50,42,0.04)', stroke: 'rgba(229,50,42,0.4)' };
    const selP = g.pos[s.name];
    let maxD = 0;
    const selQ = P(selP[0], selP[1]);
    const simLines = simIdx.map((i) => {
      const b = g.bg[i];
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

    const devOf = { 'POÇO-A-077': -100, 'POÇO-B-075': -48, 'POÇO-C-069': -80, 'POÇO-A-080': -100, 'POÇO-A-073': -100, 'POÇO-A-019': -100, 'POÇO-B-043': -83, 'POÇO-B-036': -100 };
    const fmtDev = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '%';
    const devColor = (c) => c === 'abaixo' ? '#A3360B' : c === 'acima' ? '#1E7B34' : '#48484D';
    const bar = (v) => v < 0
      ? { left: (80 - Math.min(-v, 100) * 0.8).toFixed(1) + '%', w: (Math.min(-v, 100) * 0.8).toFixed(1) + '%' }
      : { left: '80%', w: (Math.min(v, 25) / 25 * 20).toFixed(1) + '%' };
    const devs = simIdx.map((i) => g.bg[i].dev).sort((a, b) => a - b);
    const med = devs.length ? Math.round(devs.length % 2 ? devs[(devs.length - 1) / 2] : (devs[devs.length / 2 - 1] + devs[devs.length / 2]) / 2) : 0;
    const nbRows = simIdx.map((i) => g.bg[i]).map((b, k) => ({ b, i: simIdx[k] })).sort((a, b) => a.b.dev - b.b.dev).map(({ b, i }, k) => ({
      x: ((Math.max(-100, Math.min(20, b.dev)) + 100) / 1.2).toFixed(1) + '%', y: (2 + (k % 3) * 8) + 'px', sz: i === hoverNb ? 16 : 12,
      name: b.name, dev: fmtDev(b.dev), color: devColor(b.curve), d: shapes[b.curve].d, fill: shapes[b.curve].fill, ...bar(b.dev),
      bg: i === hoverNb ? '#F1F1F4' : 'transparent',
      enter: () => this.setState({ hoverNb: i }),
      leave: () => this.setState({ hoverNb: null })
    }));
    const nbTag = hoverNb != null
      ? { show: true, ...pct(g.bg[hoverNb].x, g.bg[hoverNb].y), name: g.bg[hoverNb].name, dev: fmtDev(g.bg[hoverNb].dev), color: devColor(g.bg[hoverNb].curve) }
      : { show: false, left: '0%', top: '0%', name: '', dev: '', color: '#1D1D1F' };

    // Método de elevação de cada poço → ícone 3D (mesmo estilo da Ficha do poço). a = ponto do chão (poço) no ícone; b = onde fica o número.
    const LIFT = { 'POÇO-A-077': 'bm', 'POÇO-A-080': 'bm', 'POÇO-A-073': 'pcp', 'POÇO-A-019': 'bm', 'POÇO-C-069': 'pcp', 'POÇO-B-036': 'bm', 'POÇO-B-043': 'bcs', 'POÇO-B-075': 'surg' };
    const ICON = { bm: { a: [0.2074, 0.785], b: [0.3, 0.1], label: 'Bombeio mecânico' }, pcp: { a: [0.3512, 0.6703], b: [0.36, 0.08], label: 'Cavidades progressivas (PCP)' }, bcs: { a: [0.286, 0.5639], b: [0.24, 0.22], label: 'Bomba centrífuga submersa (BCS)' }, surg: { a: [0.4519, 0.6827], b: [0.45, 0.1], label: 'Surgente (árvore de natal)' } };
    const mapWells = visible.map((r) => {
      const p = g.pos[r.name];
      const lk = LIFT[r.name] || 'bm', ic = ICON[lk];
      const isz = Math.round((lk === 'bm' ? 102 : 80) * zoom);
      const liftFields = { method: ic.label, sz: isz, ax: (-ic.a[0] * 100).toFixed(1) + '%', ay: (-ic.a[1] * 100).toFixed(1) + '%',
        dBM: lk === 'bm' ? 'block' : 'none', dPCP: lk === 'pcp' ? 'block' : 'none', dBCS: lk === 'bcs' ? 'block' : 'none', dSURG: lk === 'surg' ? 'block' : 'none',
        bx: (ic.b[0] * 100) + '%', by: (ic.b[1] * 100) + '%', rw: Math.round(isz * 0.5), rh: Math.round(isz * 0.2), ringBg: r.dotFill + '33',
        gainTxt: '+' + r.gain + ' bbl/dia',
        ...(P(p[0], p[1])[1] / 474 < 0.32
          ? { tagL: (ic.a[0] * 100).toFixed(1) + '%', tagT: (ic.a[1] * 100).toFixed(1) + '%', tagTf: 'translate(-50%, ' + Math.round(isz * 0.12 + 8) + 'px)' }
          : { tagL: (ic.b[0] * 100) + '%', tagT: (ic.b[1] * 100) + '%', tagTf: 'translate(-50%, calc(-100% - 13px))' }) };
      const isSel = r.idx === selIdx;
      const isHover = r.idx === hoverWell && !isSel;
      const d = Math.round(24 + (num(r.gain) - 6) * 4);
      return {
        ...pct(p[0], p[1]),
        name: r.name, rank: r.rank, ...liftFields, icCls: 'ic-' + lk, hlD: isSel ? 'block' : 'none',
        d, half: Math.round(d / 2), sw: Math.round(d * 0.9), sh: Math.round(d * 0.36),
        fill: isSel ? '#C9202D' : r.dotFill, numColor: isSel ? '#FFFFFF' : r.dotNum,
        tag: isSel || isHover,
        tagPos: (P(p[0], p[1])[1] / 474) < 0.24 ? 'top:calc(100% + 24px)' : 'bottom:calc(100% - 4px)',
        tagBg: isSel ? accent : '#FFFFFF', tagFg: isSel ? '#FFFFFF' : '#1D1D1F',
        ring: isSel ? ('0 0 0 3px #FFFFFF, 0 0 0 5px ' + accent) : isHover ? '0 0 0 3px #FFFFFF, 0 0 0 5px #AEAEB2' : 'none',
        z: zOf(p[0], p[1]) + (isSel ? 60 : isHover ? 50 : 20),
        pressed: isSel ? 'true' : 'false',
        aria: r.rank + 'º da fila, ' + r.name + ', ' + r.field + ', ' + ic.label + (r.stopped ? ', parado' : '') + ', ' + fmtDev(devOf[r.name]) + ' vs. a própria curva',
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
    const primaryOf = { 'POÇO-A-077': 'Falha no conjunto de bombeio', 'POÇO-B-075': 'Produção de areia restringindo o fluxo', 'POÇO-C-069': 'Produção de areia restringindo o fluxo', 'POÇO-A-080': 'Falha no conjunto de bombeio', 'POÇO-A-073': 'Falha no conjunto de bombeio', 'POÇO-A-019': 'Falha no conjunto de bombeio', 'POÇO-B-043': 'Avanço de água na zona produtora', 'POÇO-B-036': 'Falha no conjunto de bombeio' };
    const internalOf = { 'POÇO-A-077': '2ª falha mecânica; a anterior foi em jul/24', 'POÇO-B-075': 'Histórico de produção de areia', 'POÇO-C-069': 'Histórico de produção de areia', 'POÇO-A-080': 'Sem intervenção nos últimos 24 meses', 'POÇO-A-073': 'Sem intervenção nos últimos 24 meses', 'POÇO-A-019': 'Sem intervenção nos últimos 24 meses', 'POÇO-B-043': 'Corte de água acima de 90% há 9 meses', 'POÇO-B-036': '2ª falha mecânica; a anterior foi em ago/25' };
    const scadaOn = s.field === 'Campo Norte';
    const tagMain = { tagBg: '#2C2C2E', tagFg: '#FFFFFF' }, tagAlt = { tagBg: '#E9E9ED', tagFg: '#1D1D1F' };
    const selHyps = reservoir
      ? [{ t: primaryOf[s.name], why: 'Os vizinhos parecidos também caíram (mediana ' + fmtDev(med) + ').', tag: 'Mais provável', ...tagMain },
         { t: 'Falha no conjunto de bombeio', why: 'Possível em paralelo: a troca da bomba resolveu 185 de 220 casos.', tag: 'Possível', ...tagAlt }]
      : [{ t: primaryOf[s.name], why: 'Só este poço caiu; os vizinhos parecidos seguem na curva.', tag: 'Mais provável', ...tagMain },
         { t: 'Queda natural do reservatório', why: 'A mediana dos vizinhos está em ' + fmtDev(med) + ' da própria curva.', tag: 'Pouco provável', ...tagAlt }];
    const confN = s.conf === 'Alta' ? 3 : s.conf === 'Média' ? 2 : 1;
    const signals = [
      { src: 'ANP', t: s.stopped ? 'Fechado: tempo de produção zerado' : ('Produzindo ' + fmtDev(devOf[s.name]) + ' vs. a curva'), dot: s.dotFill, fg: '#1D1D1F', line: '1px solid #EFEFF2' },
      { src: 'Interno', t: internalOf[s.name], dot: '#2C2C2E', fg: '#1D1D1F', line: '1px solid #EFEFF2' },
      { src: 'SCADA', t: scadaOn ? (s.stopped ? 'Corrente do motor zerada desde a parada' : 'Pressão e corrente dentro do normal') : 'Ainda não integrado neste campo', dot: scadaOn ? '#248A3D' : '#C7C7CC', fg: scadaOn ? '#1D1D1F' : '#6E6E73', line: '0' }
    ];
    const showNb = !!st.showNb;
    const gainScore = Math.min(100, num(s.gain) / 9.9 * 100);
    const curveScore = Math.min(100, Math.max(0, -devOf[s.name]));
    const nbScore = Math.max(0, Math.min(100, med - devOf[s.name]));
    const confScore = s.conf === 'Alta' ? 95 : s.conf === 'Média' ? 70 : 40;
    const prioIdx = Math.round(0.4 * gainScore + 0.2 * curveScore + 0.2 * nbScore + 0.2 * confScore);
    const prioLvl = prioIdx >= 85 ? ['Alta prioridade', 'rgba(180,35,24,0.10)', '#B42318'] : prioIdx >= 70 ? ['Média prioridade', 'rgba(161,92,8,0.12)', '#A15C08'] : ['Baixa prioridade', '#EFEFF2', '#48484D'];
    const since = (s.reason.match(/desde ([a-z]{3}\/\d{2})/) || [])[1];
    const sumA = s.stopped
      ? ('Está parado desde ' + (since || 'a última medição') + ', ' + fmtDev(devOf[s.name]) + ' em relação à própria curva de Arps, enquanto poços semelhantes variaram ' + fmtDev(med) + ' no mesmo período.')
      : ('Produz ' + Math.abs(devOf[s.name]) + '% abaixo da própria curva de Arps, enquanto poços semelhantes variaram ' + fmtDev(med) + ' no mesmo período.');
    const sumB = reservoir ? 'Os vizinhos caíram junto: o problema provável está no reservatório.' : (counts.abaixo === 0 ? 'Só ele caiu: o problema provável está no próprio poço.' : 'Quase só ele caiu: o problema provável está no próprio poço.');
    const todoTxt = reservoir ? 'Os vizinhos também caíram. Avalie o reservatório antes de intervir no poço.' : ((s.stopped ? 'Parada confirmada' : 'Queda confirmada') + ' pela ANP e pelos dados internos. Investigue a causa na ficha do poço.');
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
      gainPct: Math.round(num(s.gain) / 9.9 * 100) + '%',
      gainRankTxt: s.rank === 1 ? 'Maior ganho potencial entre os 71 poços da fila' : (s.rank + 'º maior ganho potencial entre os 71 poços da fila'),
      prov: [
        { src: 'ANP', t: 'Produção de out/26', when: '28/nov', dot: '#248A3D' },
        { src: 'Interno', t: 'Intervenções', when: '25/nov', dot: '#248A3D' },
        { src: 'SCADA', t: scadaOn ? 'Equipamento' : 'Não integrado', when: scadaOn ? 'há 5 min' : '—', dot: scadaOn ? '#248A3D' : '#C7C7CC' }
      ],
      confBars: [1, 2, 3].map((n) => ({ h: (4 + n * 4) + 'px', bg: n <= confN ? '#2C2C2E' : '#D1D1D6' })),
      selConfCap: s.conf,
      selSpark: s.spark, selArps: s.arps,
      selAnpTxt: s.anp,
      selSrc: 'ANP (out/26) · base interna' + (scadaOn ? ' · SCADA' : ''),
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
      sumWells: ({ 'todos': 71, 'Campo Norte': 32, 'Campo Sul': 24, 'Campo Leste': 15 })[campo],
      sumGain: ({ 'todos': '254,4', 'Campo Norte': '118,6', 'Campo Sul': '82,3', 'Campo Leste': '53,5' })[campo],
      sumScope: campo === 'todos' ? 'em todos os campos' : ('no ' + campo),
      fieldTabs: ['todos', 'Campo Norte', 'Campo Sul', 'Campo Leste'].map((f) => ({
        label: f === 'todos' ? 'Todos os campos' : f.replace('Campo ', ''),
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
      medColor: med <= -10 ? '#A3360B' : med >= 6 ? '#1E7B34' : '#1D1D1F',
      statusFilter: status,
      lgStatus: [['Produzindo', 'Produzindo', '#248A3D', 'em produção'], ['Fechado', 'Fechado', '#6E6E73', 'fechados'], ['Abandonado temporariamente', 'Abandonado', '#C93400', 'abandonados temporariamente']].map(([v, label, c, w]) => ({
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
      nextWhy: reservoir ? 'Os vizinhos também caíram; intervir só no poço pode não recuperar a produção.' : ((s.stopped ? 'Parada confirmada' : 'Queda confirmada') + ' pela ANP e pelos dados internos.')
    };
  }
}

RankingPage.prototype.template = function (v) {
  return (
    <>
      <style>{css}</style>
      {" "}
      {" "}
      <div style={{ height: "100vh", background: "#EDEFF1", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
        {" "}
        <ChatIA ctx={"fila"} floating={true} open={v.chatOpen} onOpen={v.openChat} onClose={v.closeChat} well={v.chatWell} />
        {" "}
        <div style={{ flex: "1", minHeight: "0", width: "1531px", maxWidth: "1392px", margin: "0 auto", background: "#FFFFFF", borderRadius: "12px", border: "1px solid rgba(0,0,0,0.14)", boxShadow: "0 24px 60px rgba(0,0,0,0.18)", overflow: "hidden", color: "#1D1D1F", fontSize: "13px", display: "flex", flexDirection: "column", height: "831px" }}>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", minHeight: "20px", padding: "8px 16px", borderBottom: "1px solid #E3E3E8", background: "#F6F6F8", width: "1360px", height: "25px" }}>
            {" "}
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }} aria-hidden="true">
              {" "}
              <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FF5F57", display: "block" }}></span>
              {" "}
              <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FEBC2E", display: "block" }}></span>
              {" "}
              <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#28C840", display: "block" }}></span>
              {" "}
            </div>
            {" "}
            <span style={{ paddingLeft: "12px", fontSize: "10.5px", fontWeight: "600", letterSpacing: "2.2px", textTransform: "uppercase", color: "#686B6E", whiteSpace: "nowrap" }}>
              {"Inteligência para campos maduros"}
            </span>
            {" "}
            <div style={{ flex: "1 1 40px" }}></div>
            {" "}
            <button style={{ border: "1px solid #D9D9DE", background: "#FFFFFF", borderRadius: "7px", padding: "5px 12px", fontSize: "12px", color: "#1D1D1F" }}>
              {"Exportar"}
            </button>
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
              <div style={{ fontSize: "11px", fontWeight: "600", color: "#6E6E73", padding: "8px 8px 4px" }}>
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
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#1D1D1F" }} to="/pocos/POCO-B-036">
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
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#1D1D1F" }} to="/acompanhamento">
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <rect x="2.5" y="3.5" width="11" height="10" rx="1.5"></rect>
                  <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3"></path>
                </svg>
                {" "}
                <span style={{ flex: "1" }}>
                  {"Acompanhamento"}
                </span>
                <span style={{ fontSize: "11px", color: "#6E6E73" }}>
                  {"3"}
                </span>
              </Link>
              {" "}
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#1D1D1F" }} to="/resultados">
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
                </h1>
                {" "}
                <div role="group" aria-label="Filtrar por campo" style={{ display: "flex", alignItems: "center", gap: "2px", flex: "0 0 auto", background: "#EDEDF0", borderRadius: "8px", padding: "2px" }}>
                  {" "}
                  {(v.fieldTabs || []).map((t: any, $index: number) => (
                    <Fragment key={$index}>
                      {" "}
                      <button onClick={t.pick} aria-pressed={t.pressed} style={{ border: "0", background: t.bg, boxShadow: t.shadow, borderRadius: "6px", height: "24px", padding: "0 12px", fontFamily: "inherit", fontSize: "12px", fontWeight: t.fw, color: "#1D1D1F", whiteSpace: "nowrap", cursor: "pointer" }}>
                        {t.label}
                      </button>
                      {" "}
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                <label style={{ display: "flex", alignItems: "center", gap: "6px", flex: "0 0 auto", width: "220px", height: "28px", boxSizing: "border-box", padding: "0 10px", background: "#FFFFFF", border: "1px solid #D9D9DE", borderRadius: "8px" }}>
                  {" "}
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#6E6E73" strokeWidth="1.5" aria-hidden="true">
                    <circle cx="7" cy="7" r="4.5"></circle>
                    <path d="M10.5 10.5L14 14"></path>
                  </svg>
                  {" "}
                  <input aria-label="Buscar poço" placeholder="Buscar poço" style={{ border: "0", outline: "none", fontFamily: "inherit", fontSize: "12px", width: "100%", background: "transparent" }} />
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
                      <polygon points={v.iso.nTop} fill="#FFFFFF" stroke="#D3D7DC" strokeWidth="1" strokeLinejoin="round"></polygon>
                      {" "}
                      <polygon points={v.iso.sTop} fill="#FFFFFF" stroke="#D3D7DC" strokeWidth="1" strokeLinejoin="round"></polygon>
                      {" "}
                      <polygon points={v.iso.lTop} fill="#FFFFFF" stroke="#D3D7DC" strokeWidth="1" strokeLinejoin="round"></polygon>
                      {" "}
                    </svg>
                    {" "}
                    {(v.fieldLabels || []).map((f: any, $index: number) => (
                      <Fragment key={$index}>
                        {" "}
                        <span style={{ position: "absolute", left: f.left, top: f.top, transform: "translate(-50%,-50%)", fontSize: "11px", fontWeight: "600", color: "#6E6E73", letterSpacing: "0.3px", whiteSpace: "nowrap", pointerEvents: "none" }}>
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
                            <path d="M9 1L17 5L9 9L1 5z" fill="#C7C7CC"></path>
                            <path d="M1 5L9 9V19L1 15z" fill="#8E8E93"></path>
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
                        <span aria-hidden="true" style={{ position: "absolute", left: v.nbTag.left, top: v.nbTag.top, transform: "translate(-50%,8px)", whiteSpace: "nowrap", fontSize: "12px", color: "#1D1D1F", background: "#FFFFFF", border: "1px solid #E3E3E8", borderRadius: "6px", padding: "2px 7px", boxShadow: "0 2px 6px rgba(0,0,0,0.12)", pointerEvents: "none", zIndex: "130" }}>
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
                          {w.tag ? (
                            <>
                              {" "}
                              <span aria-hidden="true" style={{ position: "absolute", left: w.tagL, top: w.tagT, transform: w.tagTf, whiteSpace: "nowrap", background: w.tagBg, color: w.tagFg, fontSize: "11px", fontWeight: "600", padding: "2px 7px", borderRadius: "5px", boxShadow: "0 1px 4px rgba(0,0,0,0.16)" }}>
                                {w.name}{" "}
                                <span style={{ fontWeight: "700", opacity: "0.9" }}>
                                  {"· "}{w.gainTxt}
                                </span>
                              </span>
                              {" "}
                            </>
                          ) : null}
                          {" "}
                        </button>
                        {" "}
                      </Fragment>
                    ))}
                    {" "}
                    {v.empty ? (
                      <>
                        {" "}
                        <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", background: "#FFFFFF", border: "1px solid #E3E3E8", borderRadius: "8px", padding: "10px 14px", color: "#6E6E73", zIndex: "140" }}>
                          {"Nenhum poço da fila com este filtro."}
                        </div>
                        {" "}
                      </>
                    ) : null}
                    {" "}
                  </div>
                  {" "}
                  <div aria-label="Legenda e filtro do mapa" onPointerDown={v.stop} style={{ position: "absolute", top: "14px", left: "14px", zIndex: "150", display: "flex", flexWrap: "nowrap", alignItems: "center", gap: "2px", padding: "3px", borderRadius: "999px", background: "rgba(255,255,255,0.88)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.8)", boxShadow: "0 4px 14px rgba(0,0,0,0.07)", fontSize: "11px", color: "#3C3C43", whiteSpace: "nowrap" }}>
                    {" "}
                    {(v.lgStatus || []).map((g: any, $index: number) => (
                      <Fragment key={$index}>
                        {" "}
                        <button onClick={g.pick} aria-pressed={g.on} title={g.tip} style={{ display: "flex", alignItems: "center", gap: "5px", height: "22px", padding: "0 9px", border: "0", borderRadius: "999px", background: g.bg, opacity: g.op, fontFamily: "inherit", fontSize: "11px", color: "#1D1D1F", cursor: "pointer" }}>
                          <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", background: g.c }}></span>
                          {g.label}
                        </button>
                        {" "}
                      </Fragment>
                    ))}
                    {" "}
                    <span aria-hidden="true" style={{ width: "1px", height: "12px", margin: "0 3px", background: "#DCDCE0" }}></span>
                    {" "}
                    <button onClick={v.lgNb.pick} aria-pressed={v.lgNb.on} title="Mostrar ou ocultar vizinhos (abaixo, dentro e acima da própria curva)" style={{ display: "flex", alignItems: "center", gap: "2px", height: "22px", padding: "0 9px", border: "0", borderRadius: "999px", background: "transparent", opacity: v.lgNb.op, fontFamily: "inherit", fontSize: "11px", color: "#1D1D1F", cursor: "pointer" }}>
                      <svg width="9" height="9" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.6 2.6h10.8L7 12.4z" fill="#C2410C"></path>
                      </svg>
                      <svg width="9" height="9" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M7 0.8L13.2 7L7 13.2L0.8 7z" fill="#0A64D6"></path>
                      </svg>
                      <svg width="9" height="9" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M7 1.6L12.4 11.4H1.6z" fill="#1E8E3E"></path>
                      </svg>
                      {" Vizinhos"}
                    </button>
                    {" "}
                    <button onClick={v.lgSt.pick} aria-pressed={v.lgSt.on} title="Mostrar ou ocultar estações coletoras" style={{ display: "none", alignItems: "center", gap: "5px", height: "22px", padding: "0 9px", border: "0", borderRadius: "999px", background: "transparent", opacity: v.lgSt.op, fontFamily: "inherit", fontSize: "11px", color: "#1D1D1F", cursor: "pointer" }}>
                      <svg width="9" height="9" viewBox="0 0 16 16" aria-hidden="true">
                        <rect x="1" y="1" width="14" height="14" rx="3.5" fill="#8E8E93"></rect>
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
                        <path d="M12 20.5L9.4 12h5.2z" fill="#AEAEB2"></path>
                      </svg>
                      {" "}
                    </button>
                    {" "}
                    <div role="group" aria-label="Zoom do mapa" title={v.zoomPct} style={{ display: "flex", flexDirection: "column", width: "32px", borderRadius: "9px", overflow: "hidden", border: "0.5px solid rgba(0,0,0,0.14)", background: "rgba(255,255,255,0.8)", backdropFilter: "blur(20px) saturate(180%)", WebkitBackdropFilter: "blur(20px) saturate(180%)", boxShadow: "0 1px 3px rgba(0,0,0,0.16)" }}>
                      {" "}
                      <button onClick={v.zoomIn} aria-label="Aproximar" style={{ height: "32px", border: "0", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#3C3C43", padding: "0" }}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                          <path d="M6 1.5v9M1.5 6h9"></path>
                        </svg>
                      </button>
                      {" "}
                      <span aria-hidden="true" style={{ display: "block", height: "1px", margin: "0 7px", background: "rgba(60,60,67,0.18)" }}></span>
                      {" "}
                      <button onClick={v.zoomOut} aria-label="Afastar" style={{ height: "32px", border: "0", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#3C3C43", padding: "0" }}>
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
                      <div style={{ position: "sticky", top: "0", zIndex: "2", display: "grid", gridTemplateColumns: "36px minmax(130px,1.2fr) 104px 140px 116px 76px 120px", gap: "8px", padding: "6px 12px", fontSize: "11px", fontWeight: "600", color: "#6E6E73", borderBottom: "1px solid #E3E3E8", background: "#FAFAFB", height: "18px" }}>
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
                          {"Potencial"}
                          <br />
                        </span>
                        {" "}
                      </div>
                      {" "}
                      {(v.rows || []).map((r: any, $index: number) => (
                        <Fragment key={$index}>
                          {" "}
                          <button onClick={r.pick} onMouseEnter={r.enter} onMouseLeave={r.leave} aria-pressed={r.expanded} style={{ display: "grid", gridTemplateColumns: "36px minmax(130px,1.2fr) 104px 140px 116px 76px 120px", gap: "8px", alignItems: "center", width: "100%", textAlign: "left", border: "0", padding: "4px 12px", fontSize: "13px", color: "#1D1D1F", background: r.rowBg, cursor: "pointer", height: "48px" }}>
                            {" "}
                            <span style={{ width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", border: "0", background: r.dotFill, color: r.dotNum, fontSize: "11px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              {r.rank}
                            </span>
                            {" "}
                            <span style={{ fontWeight: "600" }}>
                              {r.name}
                            </span>
                            {" "}
                            <span style={{ color: "#48484D" }}>
                              {r.field}
                            </span>
                            {" "}
                            <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#1D1D1F", whiteSpace: "nowrap" }}>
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
                              <span style={{ color: "#6E6E73", fontSize: "12px" }}>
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
                          <div style={{ padding: "24px 14px", color: "#6E6E73", textAlign: "center" }}>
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
                        <button onClick={v.scrollMore} style={{ pointerEvents: "auto", display: "flex", alignItems: "center", gap: "6px", border: "0.5px solid rgba(0,0,0,0.14)", background: "rgba(255,255,255,0.9)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderRadius: "999px", padding: "4px 12px", fontSize: "12px", fontWeight: "500", color: "#1D1D1F", boxShadow: "0 1px 4px rgba(0,0,0,0.12)", cursor: "pointer" }}>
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
                  <div aria-label="Urgência" style={{ padding: "16px 18px 14px", borderBottom: "1px solid #E9E9ED", display: "flex", flexDirection: "row", gap: "8px", flex: "0 0 auto" }}>
                    {" "}
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", justifyContent: "center" }}>
                      {" "}
                      <div data-dc-group="" style={{ boxSizing: "border-box", display: "flex", flexDirection: "row", gap: "2px", justifyContent: "normal", alignItems: "center" }}>
                        <span style={{ fontSize: "21px", fontWeight: "700", letterSpacing: "-0.3px", color: "#1D1D1F", width: "157px", textAlign: "justify" }}>
                          {v.selName}
                        </span>
                        <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "6px", background: v.prioBg, color: v.prioFg, borderRadius: "999px", padding: "4px 10px 4px 8px", fontSize: "12px", fontWeight: "700", whiteSpace: "nowrap", width: "106px", height: "10px", textAlign: "left", justifyContent: "flex-start", paddingTop: "4px" }}>
                          <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "currentColor" }}></span>
                          {v.prioLabel}
                          <br />
                          <br />
                        </span>
                      </div>
                      <span title="Método de elevação" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "5px", height: "13px", marginTop: "4px", padding: "0 9px 0 7px", borderRadius: "6px", background: "#F2F2F5", border: "1px solid #E3E3E8", fontSize: "11.5px", fontWeight: "500", color: "#3C3C43", whiteSpace: "nowrap", width: "105px" }}>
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
                        <span style={{ fontSize: "11px", color: "#6E6E73" }}>
                          {"Ganho potencial estimado"}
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
                        <span style={{ fontSize: "11px", color: "#8E8E93" }}>
                          {"Faixa provável: "}{v.selLow}{"–"}{v.selHigh}
                        </span>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div aria-label="Motivo principal" style={{ display: "flex", flexDirection: "column", gap: "4px", paddingLeft: "12px", borderLeft: `3px solid ${s_(v.prioFg)}` }}>
                      {" "}
                      <span style={{ fontSize: "11px", fontWeight: "600", color: "#8E8E93", letterSpacing: "0.4px", textTransform: "uppercase" }}>
                        {"Motivo principal"}
                      </span>
                      {" "}
                      <span style={{ fontSize: "16px", fontWeight: "700", letterSpacing: "-0.2px", color: "#1D1D1F" }}>
                        {v.motivoTitle}
                      </span>
                      {" "}
                      <span style={{ fontSize: "12px", color: "#6E6E73" }}>
                        {v.motivoSub}
                      </span>
                      {" "}
                    </div>
                    {" "}
                    <div aria-label="Evidências" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                      {" "}
                      <span style={{ fontSize: "11px", fontWeight: "600", color: "#8E8E93", letterSpacing: "0.4px", textTransform: "uppercase" }}>
                        {"Evidências"}
                      </span>
                      {" "}
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        {" "}
                        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "8px" }}>
                          <span style={{ fontSize: "12px", fontWeight: "600", color: "#1D1D1F" }}>
                            {"Histórico de rendimento"}
                          </span>
                          <span style={{ fontSize: "11px", fontWeight: "600", color: "#B42318" }}>
                            {v.curveTag}
                          </span>
                        </div>
                        {" "}
                        <svg width="100%" height="44" viewBox="0 0 64 20" preserveAspectRatio="none" role="img" aria-label="Produção real comparada à curva de Arps esperada" style={{ display: "block", background: "#F7F7F9", borderRadius: "6px" }}>
                          <polygon points={v.gapArea} fill="rgba(180,35,24,0.14)"></polygon>
                          <polyline points={v.selArps} fill="none" stroke="#AEAEB2" strokeWidth="1" strokeDasharray="3 2" vectorEffect="non-scaling-stroke"></polyline>
                          <polyline points={v.selSpark} fill="none" stroke="#1D1D1F" strokeWidth="1.8" vectorEffect="non-scaling-stroke"></polyline>
                        </svg>
                        {" "}
                        <span style={{ fontSize: "10.5px", color: "#8E8E93" }}>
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
                          {"Próximo passo sugerido"}
                        </span>
                        {" "}
                        <span style={{ fontSize: "13px", fontWeight: "600", lineHeight: "1.35", color: "#1D1D1F" }}>
                          {v.nextTxt}
                        </span>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div aria-label="Ações" style={{ padding: "12px 18px 16px", borderTop: "1px solid #E9E9ED", display: "flex", flexDirection: "column", gap: "8px", flex: "0 0 auto" }}>
                    {" "}
                    <Link style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", height: "36px", boxSizing: "border-box", background: "#C9202D", color: "#FFFFFF", borderRadius: "6px", fontSize: "13px", fontWeight: "600", textDecoration: "none" }} to="/pocos/POCO-B-036">
                      {"Investigar na ficha do poço"}
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 6h7.5M6.5 3l3 3-3 3"></path>
                      </svg>
                    </Link>
                    {" "}
                    <div style={{ display: "flex", gap: "8px" }}>
                      {" "}
                      <button type="button" onClick={v.openChat} style={{ flex: "1", display: "flex", alignItems: "center", justifyContent: "center", gap: "5px", height: "32px", background: "#FFFFFF", color: "#1D1D1F", border: "1px solid #D9D9DE", borderRadius: "8px", fontSize: "13px", fontWeight: "500", fontFamily: "inherit", cursor: "pointer" }}>
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="#6255B8" aria-hidden="true">
                          <path d="M8 1.5l1.3 3.6 3.7 1.3-3.7 1.3L8 11.3 6.7 7.7 3 6.4l3.7-1.3z"></path>
                        </svg>
                        {"Perguntar à IA"}
                      </button>
                      {" "}
                      <button type="button" style={{ flex: "0 0 auto", height: "32px", padding: "0 12px", border: "0", background: "transparent", borderRadius: "8px", fontSize: "13px", fontFamily: "inherit", color: "#8E8E93", cursor: "pointer" }}>
                        {"Dispensar"}
                      </button>
                      {" "}
                    </div>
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

export default RankingPage;
