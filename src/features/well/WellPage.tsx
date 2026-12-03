// @ts-nocheck
/* Gerado a partir do protótipo (canvas "Maple", Poco.dc.html) e ajustado à mão.
   O template e a lógica seguem o protótipo à risca para manter a paridade visual. */
import { Fragment, useEffect, useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import ChatIA from '../../assistant/ChatIA';
import CenaMetodo from './CenaMetodo';
import { MODELO_DA_LEITURA, Modelo3D, escolherModelo, modeloDoServico, tipoDoEvento } from '../../app/Modelo3D';
import { Selo } from '../../app/Selo';
import { BarraTitulo } from '../../app/BarraTitulo';
import { DCLogic, s_, css_ } from '../../app/dc';
import { METODOS, POCO_DETALHADO, pocoPorSlug } from '../../data/pocos';
import { mesCurto, nf, somaMeses, useOperadora } from '../../data/anp';
import { origemANP } from '../../data/anpCache';
import { useRankingANP } from '../../data/anpRanking';
import { montarFicha, useFichaANP } from '../../data/anpFicha';
import { producaoSimulada } from './simulacao';

const css = "body{margin:0;font-family:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"Inter\",\"Helvetica Neue\",sans-serif;-webkit-font-smoothing:antialiased}\na{color:#2C2C2E;text-decoration:none}a:hover{color:#000000}\nbutton,input{font-family:inherit}\n@keyframes mpBeam{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}\n@keyframes mpRod{0%,100%{transform:translateY(7px)}50%{transform:translateY(-7px)}}\n@keyframes mpCrank{to{transform:rotate(360deg)}}\n@keyframes mpFlow{to{stroke-dashoffset:-20}}\n@media (prefers-reduced-motion:reduce){.mp-anim{animation:none!important}}\n.hlv,.hlr{position:absolute;inset:0;pointer-events:none;-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;transition:opacity .2s}\n.hlv{display:none}\n.hlr{background:#C9202D;mix-blend-mode:multiply;opacity:0.85}\n.hk-none .hlv,.hk-none .hlr{opacity:0}\n.hk-hoje-func .hlr{-webkit-mask-image:url(/blob/15ce2faf4373c9cd2a624c5647b3ea88.webp);mask-image:url(/blob/15ce2faf4373c9cd2a624c5647b3ea88.webp)}\n.hk-hoje-func .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/15ce2faf4373c9cd2a624c5647b3ea88.webp);mask-image:linear-gradient(#000,#000),url(/blob/15ce2faf4373c9cd2a624c5647b3ea88.webp)}\n.hk-hoje-cpm .hlr{-webkit-mask-image:url(/blob/2ff9a99e39601239f27dcdae18852148.webp);mask-image:url(/blob/2ff9a99e39601239f27dcdae18852148.webp)}\n.hk-hoje-cpm .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/2ff9a99e39601239f27dcdae18852148.webp);mask-image:linear-gradient(#000,#000),url(/blob/2ff9a99e39601239f27dcdae18852148.webp)}\n.hk-hoje-motor .hlr{-webkit-mask-image:url(/blob/899d4322ae3de819a031a3a381a08199.webp);mask-image:url(/blob/899d4322ae3de819a031a3a381a08199.webp)}\n.hk-hoje-motor .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/899d4322ae3de819a031a3a381a08199.webp);mask-image:linear-gradient(#000,#000),url(/blob/899d4322ae3de819a031a3a381a08199.webp)}\n.hk-hoje-oil .hlr{-webkit-mask-image:url(/blob/739a2720b4b0d244454223bba96563d1.webp);mask-image:url(/blob/739a2720b4b0d244454223bba96563d1.webp)}\n.hk-hoje-oil .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/739a2720b4b0d244454223bba96563d1.webp);mask-image:linear-gradient(#000,#000),url(/blob/739a2720b4b0d244454223bba96563d1.webp)}\n.hk-hoje-fluid .hlr{-webkit-mask-image:url(/blob/2c5810d68622b9130766aa0caa8efc51.webp);mask-image:url(/blob/2c5810d68622b9130766aa0caa8efc51.webp)}\n.hk-hoje-fluid .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/2c5810d68622b9130766aa0caa8efc51.webp);mask-image:linear-gradient(#000,#000),url(/blob/2c5810d68622b9130766aa0caa8efc51.webp)}\n.hk-hoje-fill .hlr{-webkit-mask-image:url(/blob/202f313b48fab6a96fc355ad8c4e13aa.webp);mask-image:url(/blob/202f313b48fab6a96fc355ad8c4e13aa.webp)}\n.hk-hoje-fill .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/202f313b48fab6a96fc355ad8c4e13aa.webp);mask-image:linear-gradient(#000,#000),url(/blob/202f313b48fab6a96fc355ad8c4e13aa.webp)}\n.hk-durante-func .hlr{-webkit-mask-image:url(/blob/158f2df72174a4821bdc7cd596a1cb05.webp);mask-image:url(/blob/158f2df72174a4821bdc7cd596a1cb05.webp)}\n.hk-durante-func .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/158f2df72174a4821bdc7cd596a1cb05.webp);mask-image:linear-gradient(#000,#000),url(/blob/158f2df72174a4821bdc7cd596a1cb05.webp)}\n.hk-durante-cpm .hlr{-webkit-mask-image:url(/blob/860b1123099c66dccb8833ec8791e5ad.webp);mask-image:url(/blob/860b1123099c66dccb8833ec8791e5ad.webp)}\n.hk-durante-cpm .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/860b1123099c66dccb8833ec8791e5ad.webp);mask-image:linear-gradient(#000,#000),url(/blob/860b1123099c66dccb8833ec8791e5ad.webp)}\n.hk-durante-motor .hlr{-webkit-mask-image:url(/blob/a8598af03c978b305f93918434cda94b.webp);mask-image:url(/blob/a8598af03c978b305f93918434cda94b.webp)}\n.hk-durante-motor .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/a8598af03c978b305f93918434cda94b.webp);mask-image:linear-gradient(#000,#000),url(/blob/a8598af03c978b305f93918434cda94b.webp)}\n.hk-durante-oil .hlr{-webkit-mask-image:url(/blob/7561cd784b1896c4cdc6f45db93f5c17.webp);mask-image:url(/blob/7561cd784b1896c4cdc6f45db93f5c17.webp)}\n.hk-durante-oil .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/7561cd784b1896c4cdc6f45db93f5c17.webp);mask-image:linear-gradient(#000,#000),url(/blob/7561cd784b1896c4cdc6f45db93f5c17.webp)}\n.hk-durante-fluid .hlr{-webkit-mask-image:url(/blob/83f05aef26686c61555460f0754c0532.webp);mask-image:url(/blob/83f05aef26686c61555460f0754c0532.webp)}\n.hk-durante-fluid .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/83f05aef26686c61555460f0754c0532.webp);mask-image:linear-gradient(#000,#000),url(/blob/83f05aef26686c61555460f0754c0532.webp)}\n.hk-durante-rig .hlr{-webkit-mask-image:url(/blob/915357fa0af5283c9d779c96cb6d2dda.webp);mask-image:url(/blob/915357fa0af5283c9d779c96cb6d2dda.webp)}\n.hk-durante-rig .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/915357fa0af5283c9d779c96cb6d2dda.webp);mask-image:linear-gradient(#000,#000),url(/blob/915357fa0af5283c9d779c96cb6d2dda.webp)}\n.hk-depois-func .hlr{-webkit-mask-image:url(/blob/7ba7e0ed6e0752fb968c29a6d1ce528a.webp);mask-image:url(/blob/7ba7e0ed6e0752fb968c29a6d1ce528a.webp)}\n.hk-depois-func .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/7ba7e0ed6e0752fb968c29a6d1ce528a.webp);mask-image:linear-gradient(#000,#000),url(/blob/7ba7e0ed6e0752fb968c29a6d1ce528a.webp)}\n.hk-depois-cpm .hlr{-webkit-mask-image:url(/blob/27240ad75821ab5f615a4c49e4bad32d.webp);mask-image:url(/blob/27240ad75821ab5f615a4c49e4bad32d.webp)}\n.hk-depois-cpm .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/27240ad75821ab5f615a4c49e4bad32d.webp);mask-image:linear-gradient(#000,#000),url(/blob/27240ad75821ab5f615a4c49e4bad32d.webp)}\n.hk-depois-motor .hlr{-webkit-mask-image:url(/blob/7c30bafd871f6867e7fa680b375afe2e.webp);mask-image:url(/blob/7c30bafd871f6867e7fa680b375afe2e.webp)}\n.hk-depois-motor .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/7c30bafd871f6867e7fa680b375afe2e.webp);mask-image:linear-gradient(#000,#000),url(/blob/7c30bafd871f6867e7fa680b375afe2e.webp)}\n.hk-depois-oil .hlr{-webkit-mask-image:url(/blob/c7b68ac545d59b4a58acb1b5dd161a79.webp);mask-image:url(/blob/c7b68ac545d59b4a58acb1b5dd161a79.webp)}\n.hk-depois-oil .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/c7b68ac545d59b4a58acb1b5dd161a79.webp);mask-image:linear-gradient(#000,#000),url(/blob/c7b68ac545d59b4a58acb1b5dd161a79.webp)}\n.hk-depois-fluid .hlr{-webkit-mask-image:url(/blob/60db05eab25b32f4491daa060f966547.webp);mask-image:url(/blob/60db05eab25b32f4491daa060f966547.webp)}\n.hk-depois-fluid .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/60db05eab25b32f4491daa060f966547.webp);mask-image:linear-gradient(#000,#000),url(/blob/60db05eab25b32f4491daa060f966547.webp)}\n.hk-depois-fill .hlr{-webkit-mask-image:url(/blob/22a04767e5fc7b0be5f46b2a28c20de3.webp);mask-image:url(/blob/22a04767e5fc7b0be5f46b2a28c20de3.webp)}\n.hk-depois-fill .hlv{-webkit-mask-image:linear-gradient(#000,#000),url(/blob/22a04767e5fc7b0be5f46b2a28c20de3.webp);mask-image:linear-gradient(#000,#000),url(/blob/22a04767e5fc7b0be5f46b2a28c20de3.webp)}\n*{scrollbar-width:thin;scrollbar-color:rgba(60,60,67,0.22) transparent}*::-webkit-scrollbar{width:8px;height:8px}*::-webkit-scrollbar-track,*::-webkit-scrollbar-corner{background:transparent}*::-webkit-scrollbar-thumb{background:rgba(60,60,67,0.2);border-radius:999px;border:2px solid transparent;background-clip:content-box}*::-webkit-scrollbar-thumb:hover{background:rgba(60,60,67,0.38);background-clip:content-box}\nh1{font-size:24px!important;font-weight:600!important;letter-spacing:-0.2px!important}h1::after{content:\"\";display:block;width:28px;height:3px;border-radius:2px;background:#C9202D;margin-top:8px}[style*=\"color:#1E8E3E\" i],[style*=\"color: #1E8E3E\" i],[style*=\"color: rgb(30, 142, 62)\"],[style*=\"color:#1E6B30\" i],[style*=\"color: #1E6B30\" i],[style*=\"color: rgb(30, 107, 48)\"],[style*=\"color:#248A3D\" i],[style*=\"color: #248A3D\" i],[style*=\"color: rgb(36, 138, 61)\"]{color:#217A43!important}[style*=\"color:#A1261B\" i],[style*=\"color: #A1261B\" i],[style*=\"color: rgb(161, 38, 27)\"],[style*=\"color:#B3261E\" i],[style*=\"color: #B3261E\" i],[style*=\"color: rgb(179, 38, 30)\"],[style*=\"color:#D70015\" i],[style*=\"color: #D70015\" i],[style*=\"color: rgb(215, 0, 21)\"],[style*=\"color:#C4261D\" i],[style*=\"color: #C4261D\" i],[style*=\"color: rgb(196, 38, 29)\"]{color:#C9202D!important}[style*=\"color:#8A4B00\" i],[style*=\"color: #8A4B00\" i],[style*=\"color: rgb(138, 75, 0)\"],[style*=\"color:#B25E00\" i],[style*=\"color: #B25E00\" i],[style*=\"color: rgb(178, 94, 0)\"]{color:#A15C08!important}[style*=\"color:#0A64D6\" i],[style*=\"color: #0A64D6\" i],[style*=\"color: rgb(10, 100, 214)\"],[style*=\"color:#0A4FA8\" i],[style*=\"color: #0A4FA8\" i],[style*=\"color: rgb(10, 79, 168)\"]{color:#202020!important}[style*=\"color:#5856D6\" i],[style*=\"color: #5856D6\" i],[style*=\"color: rgb(88, 86, 214)\"],[style*=\"color:#3634A3\" i],[style*=\"color: #3634A3\" i],[style*=\"color: rgb(54, 52, 163)\"]{color:#6255B8!important}";

class WellPage extends DCLogic {
  constructor(props) { super(props); this.state = { picked: 0, price: 70, cost: null }; }
  renderVals() {
    const accent = this.props.accent ?? '#202020';
    const pw = this.props.poco;
    const real = this.props.real;
    const metodo = METODOS[pw.metodo];
    const isBM = pw.metodo === 'bm';
    const fechado = pw.anp === 'Fechado';
    const st = this.state || {};
    const sel = st.picked != null ? st.picked : 0;
    const price = Number(st.price) || 0;
    const gReal = real ? Math.max(0.5, Math.round(real.ganhoNum * 10) / 10) : 6.2;
    const base = [
      { name: 'Troca da bomba', p: 0.84, n: 220, g: gReal, cost: 45490, days: 4 },
      { name: 'Controle de areia', p: 0.56, n: 32, g: Math.round(gReal * 0.77 * 10) / 10, cost: 60242, days: 5 }
    ];
    const DATA = real ? real.DATA : {"lab": ["jan/23", "fev/23", "mar/23", "abr/23", "mai/23", "jun/23", "jul/23", "ago/23", "set/23", "out/23", "nov/23", "dez/23", "jan/24", "fev/24", "mar/24", "abr/24", "mai/24", "jun/24", "jul/24", "ago/24", "set/24", "out/24", "nov/24", "dez/24", "jan/25", "fev/25", "mar/25", "abr/25", "mai/25", "jun/25", "jul/25", "ago/25", "set/25", "out/25", "nov/25", "dez/25", "jan/26", "fev/26", "mar/26", "abr/26", "mai/26", "jun/26", "jul/26", "ago/26", "set/26", "out/26"], "oil": [14.81, 14.34, 14.36, 14.91, 14.36, 14.65, 13.49, 14.0, 12.82, 13.37, 13.29, 13.04, 12.33, 12.06, 12.39, 12.71, 11.52, 11.22, 11.06, 11.91, 11.54, 10.21, 8.9, 7.09, 5.27, 5.25, 5.91, 5.85, 4.72, 0.0, 0.0, 0.79, 5.22, 5.43, 4.87, 4.78, 5.26, 4.68, 4.61, 4.86, 4.71, 4.42, 4.67, 4.79, 1.13, 0.0], "wat": [13.8, 13.7, 13.97, 14.72, 16.39, 16.44, 15.36, 15.55, 12.85, 14.13, 15.31, 14.85, 13.07, 11.52, 14.88, 13.62, 11.61, 10.39, 11.54, 13.02, 11.88, 10.81, 9.95, 7.7, 5.31, 5.46, 6.6, 6.03, 4.86, 0.0, 0.0, 1.06, 6.83, 7.66, 6.11, 5.82, 6.25, 6.13, 5.41, 5.54, 6.51, 5.54, 4.85, 5.81, 1.52, 0.0], "h": [744, 672, 744, 720, 744, 720, 744, 744, 720, 744, 720, 744, 744, 696, 744, 720, 744, 720, 744, 744, 720, 744, 696, 672, 552, 552, 648, 624, 528, 0, 0, 96, 624, 648, 624, 648, 648, 576, 648, 624, 648, 624, 648, 648, 168, 0], "arps": [15.48, 15.21, 14.93, 14.66, 14.4, 14.14, 13.89, 13.64, 13.39, 13.15, 12.92, 12.69, 12.46, 12.23, 12.01, 11.8, 11.59, 11.38, 11.17, 10.97, 10.78, 10.58, 10.39, 10.21, 10.02, 9.84, 9.67, 9.49, 9.32, 9.16, 8.99, 8.83, 8.67, 8.52, 8.36, 8.21, 8.06, 7.92, 7.78, 7.64, 7.5, 7.37, 7.23, 7.1, 6.98, 6.85], "b25": [14.55, 14.5, 14.13, 14.14, 13.82, 13.62, 13.47, 13.24, 13.1, 12.9, 12.68, 12.49, 12.19, 12.06, 11.99, 11.81, 11.48, 11.42, 11.19, 10.75, 10.67, 10.54, 10.25, 10.11, 9.9, 9.5, 9.76, 9.67, 9.49, 9.1, 8.9, 8.29, 7.9, 7.75, 7.87, 7.45, 7.32, 7.49, 7.01, 6.81, 6.5, 6.47, 6.47, 6.08, 5.36, 5.62], "b75": [15.24, 15.35, 14.91, 14.81, 14.61, 14.35, 14.2, 13.92, 13.81, 13.7, 13.49, 13.26, 12.94, 12.95, 12.86, 12.65, 12.45, 12.37, 12.23, 11.91, 11.79, 11.62, 11.59, 11.6, 11.22, 11.18, 11.12, 10.88, 10.76, 10.77, 10.43, 10.31, 10.17, 10.12, 10.08, 9.77, 9.76, 9.67, 9.72, 9.38, 9.32, 9.29, 9.03, 9.03, 8.77, 8.53], "iv": [{"i": 24, "s": 24.871, "e": 25.036, "tipo": "Controle de areia", "label": "Controle de areia", "ini": "28/01/25", "fim": "01/02/25", "data": "jan/25", "dias": 5, "custo": "56.145", "ganho": "−1,4", "causa": "produção de areia", "trecho": "poço com queda de produção e paradas por areia na bomba.", "resultado": "Não resolveu"}, {"i": 31, "s": 31.548, "e": 31.645, "tipo": "Troca da bomba", "label": "Troca da bomba", "ini": "18/08/25", "fim": "20/08/25", "data": "ago/25", "dias": 3, "custo": "33.343", "ganho": "+5,2", "causa": "desgaste da bomba", "trecho": "falha constatada: desgaste da bomba (vazamento no pistão).", "resultado": "Resolveu"}], "prob": 44, "last": 45};
    const N = DATA.lab.length;
    // meses da simulação: do mês seguinte ao último publicado pela ANP até 12 meses depois
    const ultM = real ? real.ultimoMes : '2026-10';
    const proxM = mesCurto(somaMeses(ultM, 1)), fimSimM = mesCurto(somaMeses(ultM, 12));
    const view = st.view || 'arps', range = st.range || '3a';
    let lo, hi;
    if (range === 'custom') { lo = Math.max(0, Math.min(Number(st.from ?? N - 12), N - 2)); hi = Math.max(lo + 1, Math.min(Number(st.to ?? N - 1), N - 1)); }
    else { const k = { '6m': 6, '1a': 12, '3a': 36 }[range]; lo = Math.max(0, N - k); hi = N - 1; }
    const n = hi - lo;
    // Simulação: opção em pré-visualização (mouse) ou fixada (clique), projetada 12 meses à frente
    const custom = st.customOn ? [{ name: String(st.cName || '').trim() || 'Minha intervenção', p: Math.max(0, Math.min(100, Number(st.cP ?? 50))) / 100, n: 0, g: Math.max(0, Number(st.cG ?? 4)), cost: Math.max(0, Number(st.cCost ?? 40000)), days: Math.max(1, Number(st.cDays ?? 4)), custom: true }] : [];
    const allOpts = base.concat(custom);
    const selI = Math.min(sel, allOpts.length - 1);
    const simI = st.hov != null && allOpts[st.hov] ? st.hov : selI;
    const so = allOpts[simI];
    const simCost = simI === selI && st.cost != null && st.cost !== '' ? Number(st.cost) : so.cost;
    const simDays = simI === selI && st.days != null && st.days !== '' ? Math.max(1, Number(st.days)) : so.days;
    const F = (view === 'arps' && hi === N - 1) ? 12 : 0;
    const nT = n + F;
    const DEC = 0.018;
    const s0 = (N - 1) + 0.5 + simDays / 30;
    // simQ: óleo a mais (só o ganho), usado no caixa. simP: produção total no gráfico (atual + ganho, zero com a sonda no poço).
    const simQ = (t, mult) => t < s0 ? 0 : so.g * mult * Math.exp(-DEC * (t - s0));
    const agoraOleo = DATA.oil[N - 1] || 0;
    const simP = (t, mult) => producaoSimulada({ t, agora: agoraOleo, ganho: so.g, mult, inicioSonda: N - 1 + 0.5, fimSonda: s0, declinio: DEC });
    const X = (i) => 44 + 584 * (i - lo) / nT;
    const vals = [];
    for (let i = lo; i <= hi; i++) { if (DATA.arps[i] != null) vals.push(DATA.arps[i]); if (DATA.oil[i] != null) vals.push(DATA.oil[i]); if (DATA.b75[i] != null) vals.push(DATA.b75[i]); }
    if (F) vals.push(agoraOleo + so.g * 1.15);
    const top = Math.max(1, Math.ceil(Math.max(...vals) * 1.15));
    const Y = (v) => 190 - 166 * v / top;
    const f1 = (v) => (v == null ? '—' : v.toLocaleString('pt-BR', { maximumFractionDigits: 1 }));
    let realPath = '', arpsPath = '', up = '', dn = [];
    for (let i = lo; i <= hi; i++) {
      if (DATA.arps[i] != null) arpsPath += (arpsPath ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(DATA.arps[i]).toFixed(1);
      if (DATA.b75[i] != null) { up += (up ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(DATA.b75[i]).toFixed(1); dn.unshift('L' + X(i).toFixed(1) + ' ' + Y(DATA.b25[i]).toFixed(1)); }
    }
    if (F) for (let f = 1; f <= F; f++) arpsPath += 'L' + X(N - 1 + f).toFixed(1) + ' ' + Y(DATA.proj ? DATA.proj[f - 1] : DATA.arps[N - 1] * Math.exp(-DEC * f)).toFixed(1);
    let simZone = '', simRig = '', simHigh = '', simLine = '', simExp = '', simX0 = 0;
    if (F) {
      const xA = X(N - 1), xB = X(N - 1 + F);
      simZone = 'M' + xA.toFixed(1) + ' 24H' + xB.toFixed(1) + 'V190H' + xA.toFixed(1) + 'Z';
      const r0 = X(N - 1 + 0.5), r1 = Math.max(X(s0), r0 + 3);
      simRig = 'M' + r0.toFixed(1) + ' 24H' + r1.toFixed(1) + 'V190H' + r0.toFixed(1) + 'Z';
      const ts = []; for (let t = s0; t <= N - 1 + F + 1e-6; t += 0.25) ts.push(t);
      // da produção atual até a sonda, zero enquanto ela está no poço, depois a produção simulada
      const ln = (m) => 'M' + xA.toFixed(1) + ' ' + Y(agoraOleo).toFixed(1) + 'L' + r0.toFixed(1) + ' ' + Y(agoraOleo).toFixed(1) + 'L' + r0.toFixed(1) + ' ' + Y(0).toFixed(1) + 'L' + X(s0).toFixed(1) + ' ' + Y(0).toFixed(1) + ts.map((t) => 'L' + X(t).toFixed(1) + ' ' + Y(simP(t, m)).toFixed(1)).join('');
      simLine = ln(1); simExp = ln(so.p);
      simHigh = ts.map((t, k) => (k ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(simP(t, 1.15)).toFixed(1)).join('') + ts.slice().reverse().map((t) => 'L' + X(t).toFixed(1) + ' ' + Y(simP(t, 0.75)).toFixed(1)).join('') + 'Z';
      simX0 = xA;
    }
    const pts = []; for (let i = lo; i <= hi; i++) if (DATA.oil[i] != null) pts.push([X(i), Y(DATA.oil[i])]);
    const cy = (v) => Math.max(24, Math.min(190, v));
    for (let k = 0; k < pts.length; k++) {
      const [x, y] = pts[k];
      if (k === 0) { realPath = 'M' + x.toFixed(1) + ' ' + y.toFixed(1); continue; }
      const p0 = pts[Math.max(0, k - 2)], p1 = pts[k - 1], p3 = pts[Math.min(pts.length - 1, k + 1)];
      const c1x = p1[0] + (x - p0[0]) / 6, c1y = cy(p1[1] + (y - p0[1]) / 6), c2x = x - (p3[0] - p1[0]) / 6, c2y = cy(y - (p3[1] - p1[1]) / 6);
      realPath += 'C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    const dot = (x, y, r) => 'M' + (x - r).toFixed(1) + ' ' + y.toFixed(1) + 'a' + r + ' ' + r + ' 0 1 0 ' + (2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0';
    const realDots = n <= 40 ? pts.map(([x, y]) => dot(x, y, 2.6)).join('') : '';
    const band = up ? up + dn.join('') + 'Z' : '';
    const isArps = view === 'arps';
    const pct = (x) => (x / 640 * 100).toFixed(2) + '%';
    const yt = isArps ? [0, 1, 2].map((k) => ({ top: ((190 - 83 * k) / 200 * 100).toFixed(2) + '%', t: f1(top * k / 2) })) : [0, 50, 100].map((p) => ({ top: ((190 - 1.66 * p) / 200 * 100).toFixed(2) + '%', t: p + '%' }));
    const mstep = nT <= 12 ? 1 : (nT <= 24 ? 2 : 3); // conta também os 12 meses de projeção
    const mon = (i) => DATA.lab[i].split('/')[0], yr = (i) => '20' + DATA.lab[i].split('/')[1];
    const MI = { jan: 0, fev: 1, mar: 2, abr: 3, mai: 4, jun: 5, jul: 6, ago: 7, set: 8, out: 9, nov: 10, dez: 11 };
    const xt = [], years = [];
    let tickPath = '', ys = lo;
    for (let i = lo; i <= hi; i++) {
      const major = MI[mon(i)] % mstep === 0;
      tickPath += 'M' + X(i).toFixed(1) + ' 190V' + (major ? 197 : 194);
      if (major) xt.push({ left: pct(X(i)), t: mon(i) + ' ' + DATA.lab[i].split('/')[1] });
      if (i === hi || mon(i + 1) === 'jan') { years.push({ left: pct((X(ys) + X(i)) / 2), t: yr(i) }); ys = i + 1; }
    }
    const MN = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    const LM = MI[mon(N - 1)], LY = Number(DATA.lab[N - 1].split('/')[1]);
    if (F) for (let f = 1; f <= F; f++) { const m = (LM + f) % 12, y = LY + Math.floor((LM + f) / 12); if (m % mstep === 0) xt.push({ left: pct(X(N - 1 + f)), t: MN[m] + ' ' + y }); }
    let wPath = '', oPath = '', sPath = '';
    if (!isArps) {
      const prodOk = (i) => DATA.oil[i] + DATA.wat[i] > 0;
      const yo = (i) => 190 - 166 * DATA.oil[i] / (DATA.oil[i] + DATA.wat[i]);
      let i = lo;
      while (i <= hi) {
        if (!prodOk(i)) {
          let j = i; while (j + 1 <= hi && !prodOk(j + 1)) j++;
          const x0 = i === lo ? X(lo) : (X(i - 1) + X(i)) / 2, x1 = j === hi ? X(hi) : (X(j) + X(j + 1)) / 2;
          sPath += 'M' + x0.toFixed(1) + ' 24H' + x1.toFixed(1) + 'V190H' + x0.toFixed(1) + 'Z';
          i = j + 1; continue;
        }
        let j = i; while (j + 1 <= hi && prodOk(j + 1)) j++;
        const x0 = X(i), x1 = X(j);
        if (i === j) { const w = 3; wPath += 'M' + (x0 - w).toFixed(1) + ' 24H' + (x0 + w).toFixed(1) + 'V' + yo(i).toFixed(1) + 'H' + (x0 - w).toFixed(1) + 'Z'; oPath += 'M' + (x0 - w).toFixed(1) + ' ' + yo(i).toFixed(1) + 'H' + (x0 + w).toFixed(1) + 'V190H' + (x0 - w).toFixed(1) + 'Z'; i = j + 1; continue; }
        let line = '';
        for (let k = i; k <= j; k++) line += (k === i ? '' : 'L') + X(k).toFixed(1) + ' ' + yo(k).toFixed(1);
        wPath += 'M' + x0.toFixed(1) + ' 24H' + x1.toFixed(1) + 'V' + yo(j).toFixed(1);
        for (let k = j - 1; k >= i; k--) wPath += 'L' + X(k).toFixed(1) + ' ' + yo(k).toFixed(1);
        wPath += 'Z';
        oPath += 'M' + line + 'V190H' + x0.toFixed(1) + 'Z';
        i = j + 1;
      }
    }
    let vgrid = ''; for (let i = lo; i <= hi; i++) if (MI[mon(i)] % mstep === 0) vgrid += 'M' + X(i).toFixed(1) + ' 24V190';
    const hm = st.hm;
    const colW = 584 / Math.max(1, nT);
    const hcols = [];
    if (isArps) for (let i = lo; i <= hi; i++) {
      const x0 = Math.max(44, X(i) - colW / 2), x1 = Math.min(628, X(i) + colW / 2);
      hcols.push({ left: pct(x0), width: pct(x1 - x0), aria: DATA.lab[i] + ': óleo ' + f1(DATA.oil[i]) + ' bbl/dia, curva de Arps ' + f1(DATA.arps[i]),
        hov: () => this.setState({ hm: i }) });
    }
    const mOn = isArps && hm != null && hm >= lo && hm <= hi && st.tip == null;
    let crossPath = '', hDot = '', hDot2 = '', hPos = null, mt = {};
    if (mOn) {
      const x = X(hm), yo = Y(DATA.oil[hm]), ya = DATA.arps[hm] != null ? Y(DATA.arps[hm]) : yo;
      crossPath = 'M' + x.toFixed(1) + ' 24V190'; hDot = dot(x, yo, 5); hDot2 = dot(x, ya, 3.5);
      hPos = { x: (x / 6.4).toFixed(2) + '%', yo: (yo / 2).toFixed(2) + '%', ya: (ya / 2).toFixed(2) + '%' };
      const o = DATA.oil[hm], w = DATA.wat[hm], d = DATA.arps[hm] ? Math.round((o / DATA.arps[hm] - 1) * 100) : null;
      const [mm, yy] = DATA.lab[hm].split('/');
      mt = { mes: mm + '/20' + yy, oil: f1(o), arps: f1(DATA.arps[hm]), diff: d == null ? 'sem curva' : (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d) + '%', dcor: d != null && d <= -20 ? '#C9202D' : '#202020',
        wc: o + w > 0 ? Math.round(100 * w / (o + w)) + '%' : 'sem produção', h: DATA.h[hm] + ' h',
        viz: DATA.b25[hm] != null ? f1(DATA.b25[hm]) + ' a ' + f1(DATA.b75[hm]) + ' bbl/dia' : '—', flag: hm >= DATA.prob ? 'Abaixo do esperado desde ' + DATA.lab[DATA.prob] : '',
        pos: x > 420 ? 'left:' + pct(x) + ';transform:translateX(calc(-100% - 14px))' : 'left:' + pct(x) + ';transform:translateX(14px)' };
    }
    const pr = Math.max(lo, DATA.prob), pe = Math.min(hi, DATA.last);
    const probOn = isArps && DATA.prob <= hi && pr <= pe;
    const tipI = st.tip;
    const ivIn = DATA.iv.filter((v) => v.e >= lo && v.s <= hi);
    const cl = (v) => Math.max(lo, Math.min(hi, v));
    let rigPath = '', rigPathOn = '';
    const marks = ivIn.map((v) => {
      const r0 = X(cl(v.s)), r1 = Math.max(X(cl(v.e)), r0 + 3), mid = (r0 + r1) / 2;
      const rp = 'M' + r0.toFixed(1) + ' 24H' + r1.toFixed(1) + 'V190H' + r0.toFixed(1) + 'Z';
      if (tipI === v.i) rigPathOn += rp; else rigPath += rp;
      return { hitLeft: pct(Math.min(r0, mid - 11)), hitWidth: pct(Math.max(r1 - r0, 22)),
        hl: 'transparent',
        aria: v.tipo + '. Sonda no poço de ' + v.ini + ' a ' + v.fim + ', ' + v.dias + ' dias. Custo US$ ' + v.custo,
        hov: () => this.setState({ tip: v.i }),
        tip: { ...v, pos: r1 > 420 ? 'left:' + pct(Math.min(r0, mid - 11)) + ';transform:translateX(calc(-100% - 10px))' : 'left:' + pct(Math.max(r1, mid + 11)) + ';transform:translateX(10px)' } };
    });
    const cur = marks.find((m) => m.tip.i === tipI);
    const headD = DATA.arps[hi] ? Math.round((DATA.oil[hi] / DATA.arps[hi] - 1) * 100) : null;
    const headDiff = headD == null ? '—' : (headD > 0 ? '+' : headD < 0 ? '−' : '') + Math.abs(headD) + '%';
    let lastProd = hi; while (lastProd > lo && DATA.oil[lastProd] + DATA.wat[lastProd] <= 0) lastProd--;
    const lw = DATA.oil[lastProd] + DATA.wat[lastProd];
    const headWc = lw > 0 ? Math.round(100 * DATA.wat[lastProd] / lw) + '%' : '—';
    let lblRealY = Y(DATA.oil[hi]) - 6, lblArpsY = Y(DATA.arps[hi] ?? 0) - 6;
    if (Math.abs(lblRealY - lblArpsY) < 12) { if (lblRealY > lblArpsY) lblRealY = lblArpsY + 12; else lblArpsY = lblRealY + 12; }
    lblRealY = Math.max(34, Math.min(186, lblRealY)); lblArpsY = Math.max(34, Math.min(186, lblArpsY));
    const RL = [['6m', '6 meses'], ['1a', '1 ano'], ['3a', '3 anos'], ['custom', 'Personalizado']];
    const ON = 'background:#FFFFFF;box-shadow:0 1px 2px rgba(0,0,0,0.12);font-weight:500', OFF = 'background:transparent';
    const opts = (sel, from, to) => DATA.lab.map((t, i) => ({ v: String(i), t, sel: i === sel })).filter((o) => Number(o.v) >= from && Number(o.v) <= to);
    const chart = {
      views: [['arps', 'Curva de Arps'], ['water', 'Água × petróleo']].map(([k, label]) => ({ label, on: view === k ? 'true' : 'false', look: view === k ? ON : OFF, pick: () => this.setState({ view: k }) })),
      ranges: RL.map(([k, label]) => ({ label, on: range === k ? 'true' : 'false', look: range === k ? ON : OFF,
        pick: () => this.setState(k === 'custom' ? { range: k, from: lo, to: hi } : { range: k }) })),
      custom: range === 'custom', fromV: String(lo), toV: String(hi),
      fromOpts: opts(lo, 0, hi - 1), toOpts: opts(hi, lo + 1, N - 1),
      setFrom: (e) => this.setState({ from: Number(e.target.value) }), setTo: (e) => this.setState({ to: Number(e.target.value) }),
      isArps, isWater: !isArps,
      title: isArps ? 'Produção de óleo' : 'Água × petróleo',
      info: isArps ? (real ? 'bbl/dia · produção ANP · curva de Arps do backend' + (real.curva ? ' (' + real.curva.modelo + ', declínio de ' + nf(real.declinioAno) + '% ao ano, ajuste ' + mesCurto(real.curva.inicio) + '–' + mesCurto(real.curva.fim) + ')' : ': sem curva para este poço') : 'bbl/dia · curva de Arps com declínio de 19,5% ao ano · faixa cinza: metade central dos vizinhos') : 'Proporção de água e de petróleo no líquido produzido; cinza: mês parado',
      headVal: isArps ? headDiff : headWc, headSub: isArps ? 'vs. curva de Arps · ' + DATA.lab[hi] : 'de água · ' + DATA.lab[lastProd],
      headCor: isArps && headD <= -20 ? '#C9202D' : '#202020',
      viewV: view, rangeV: range,
      setView: (e) => this.setState({ view: e.target.value, tip: null, hm: null }),
      setRange: (e) => { const k = e.target.value; this.setState(k === 'custom' ? { range: k, from: lo, to: hi } : { range: k }); },
      lblX: F ? (X(N - 1) - 4).toFixed(1) : 624, lblReal: isArps ? 'Real' : '', lblArps: isArps ? 'Arps' : '', lblRealY: lblRealY.toFixed(1), lblArpsY: lblArpsY.toFixed(1),
      lblWat: isArps ? '' : 'Água', lblOil: isArps ? '' : 'Petróleo',
      aria: isArps ? 'Produção real de óleo contra a curva de Arps e a faixa dos vizinhos, de ' + DATA.lab[lo] + ' a ' + DATA.lab[hi] : 'Proporção mensal de água e petróleo, de ' + DATA.lab[lo] + ' a ' + DATA.lab[hi],
      realPath: isArps ? realPath : '', realDots: isArps ? realDots : '', vgrid, hcols, mOn, mt, crossPath, hDot, hDot2, hPos, unhoverM: () => this.setState({ hm: null }), period: DATA.lab[lo] + ' a ' + DATA.lab[hi], arpsPath: isArps ? arpsPath : '', band: isArps ? band : '', yt, xt, years, tickPath, wPath, oPath, sPath, rigPath, rigPathOn, marks,
      midLine: isArps ? '' : 'M44 107H628',
      probX: X(pr).toFixed(1), probW: probOn ? Math.max(0, X(pe) - X(pr)).toFixed(1) : 0, probTX: (X(pr) + 6).toFixed(1), probLbl: '',
      noIv: marks.length ? '' : ': nenhuma neste período',
      tipOn: !!cur, tip: cur ? cur.tip : {}, unhover: () => this.setState({ tip: null }),
      simOn: !!F, simZone, simRig, simHigh, simLine, simExp, simTx: (simX0 + 6).toFixed(1), simTag: F ? 'Simulação · ' + so.name : ''
    };
    const fmtK = (x) => (x / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
    const fmt = (x) => (x < 0 ? '−' : '') + 'US$ ' + Math.round(Math.abs(x)).toLocaleString('pt-BR');
    // Caixa mês a mês nos 12 meses seguintes ao último mês publicado
    const months = []; let cumOk = -simCost, cumExp = -simCost, bblOk = 0, payM = null;
    for (let m = 1; m <= 12; m++) {
      let q = 0; for (let k = 0; k < 4; k++) q += simQ(N - 1 + m - 1 + (k + 0.5) / 4, 1) / 4;
      const bbl = q * 30.4; bblOk += bbl;
      const prevExp = cumExp;
      cumOk += bbl * price; cumExp += bbl * so.p * price;
      if (payM == null && cumExp >= 0 && bbl > 0) payM = m - 1 + (-prevExp) / (bbl * so.p * price);
      months.push({ m, cumOk, cumExp });
    }
    const cvals = months.map((r) => r.cumOk).concat([-simCost, 0]);
    const cMax = Math.max(...cvals), cMin = Math.min(...cvals);
    const CX = (m) => 8 + 300 * m / 12, CY = (v) => 8 + 92 * (cMax - v) / Math.max(1, cMax - cMin);
    const cashLine = (key) => 'M' + CX(0).toFixed(1) + ' ' + CY(-simCost).toFixed(1) + months.map((r) => 'L' + CX(r.m).toFixed(1) + ' ' + CY(r[key]).toFixed(1)).join('');
    const kPay = payM != null ? payM.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' meses' : 'mais de 12 meses';
    const options = allOpts.map((o, i) => ({
      name: o.name,
      letter: String.fromCharCode(65 + i),
      ring: i === selI ? accent : '#C7C9CB', dotOp: i === selI ? 1 : 0,
      tag: o.custom ? 'Seu plano' : (i === 0 ? 'Sugerida' : ''), tagD: o.custom || i === 0 ? 'inline-block' : 'none',
      border: i === selI ? '1px solid ' + accent : (i === simI ? '1px solid #C7C9CB' : '1px solid transparent'),
      bg: i === selI ? '#F7F7F7' : '#FFFFFF',
      gain: '+' + o.g.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
      pct: Math.round(o.p * 100) + '%', cases: o.n ? 'em ' + o.n + ' casos' : 'sua estimativa',
      costK: fmtK(o.cost), days: o.days,
      on: i === selI ? 'true' : 'false',
      pick: () => this.setState({ picked: i, cost: null, days: null, phase: 'depois', sens: null }),
      hov: () => this.setState({ hov: i }),
      unhov: () => this.setState({ hov: null })
    }));
    const cost = selI === simI ? simCost : (st.cost != null && st.cost !== '' ? Number(st.cost) : allOpts[selI].cost);
    const s = allOpts[selI];
    // Simulador do poço (esquema isométrico): hoje / durante a sonda / depois; só ANP ou com operadora + SCADA
    const phase = st.phase || 'hoje', scada = real ? st.scada === true : st.scada !== false;
    const ag = real ? real.agora : { oleo: 1.13, agua: 1.52, horas: 168, mes: '2026-09' };
    const agMes = mesCurto(ag.mes), agBsw = ag.oleo + ag.agua > 0 ? Math.round(100 * ag.agua / (ag.oleo + ag.agua)) + '%' : '—';
    const isHoje = phase === 'hoje', isDur = phase === 'durante', isDep = phase === 'depois';
    const f1d = (x) => x.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const CH = { ANP: ['rgba(10,100,214,0.10)', '#202020'], Operadora: ['rgba(36,138,61,0.12)', '#1E6B30'], SCADA: ['#FFF1DC', '#8A4B00'], Simulado: ['rgba(88,86,214,0.12)', '#3634A3'], off: ['#EDEFF1', '#686B6E'] };
    const oilNow = isHoje ? ag.oleo : isDur ? 0 : so.g, watNow = isHoje ? ag.agua : isDur ? 0 : so.g * 1.33;
    const fillP = Math.round(Math.min(92, 62 + 24 * Math.min(1, so.g / 6.2)));
    const aboveM = isHoje ? 380 : isDur ? 520 : 40;
    const fluidY = 276 - aboveM * 0.1378;
    // Projeção isométrica (mesma linguagem do mapa): x ↘, y ↙, z ↑
    const K = 3.2, AX = 0.9 * K, BY = 0.29 * K, OX = 233.5, OY = 60;
    const P = (x, y, z) => [OX + (x - y) * AX, OY + (x + y) * BY - z * K];
    const q = (p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
    const poly = (...ps) => 'M' + ps.map(q).join('L') + 'Z';
    const seg = (...ps) => 'M' + ps.map(q).join('L');
    const box = (x0, y0, z0, x1, y1, z1) => ({
      T: poly(P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)),
      L: poly(P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0)),
      R: poly(P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0), P(x1, y0, z0)) });
    const RXk = 1.414 * AX, RYk = 1.414 * BY, f1n = (n) => n.toFixed(1);
    const cyl = (x, y, z0, z1, r) => { const [cx, cb] = P(x, y, z0), ct = P(x, y, z1)[1], rx = RXk * r, ry = RYk * r;
      return { body: 'M' + f1n(cx - rx) + ' ' + f1n(ct) + 'V' + f1n(cb) + 'A' + f1n(rx) + ' ' + f1n(ry) + ' 0 0 0 ' + f1n(cx + rx) + ' ' + f1n(cb) + 'V' + f1n(ct) + 'Z',
        shade: 'M' + f1n(cx) + ' ' + f1n(ct + ry) + 'V' + f1n(cb + ry) + 'A' + f1n(rx) + ' ' + f1n(ry) + ' 0 0 0 ' + f1n(cx + rx) + ' ' + f1n(cb) + 'V' + f1n(ct) + 'A' + f1n(rx) + ' ' + f1n(ry) + ' 0 0 1 ' + f1n(cx) + ' ' + f1n(ct + ry) + 'Z',
        x: f1n(cx), y: f1n(ct), rx: f1n(rx), ry: f1n(ry) }; };
    const zOf = (m) => -m / 900 * 28, fz = zOf(820 - aboveM);
    const pad = box(0, 0, -28, 110, 50, 0);
    const shB = [P(0, 50, -28), P(110, 50, -28), P(110, 0, -28)];
    const shadow = 'M' + shB.map(q).join('L') + 'L' + shB.slice().reverse().map((p) => q([p[0] + 10, p[1] + 7])).join('L') + 'Z';
    const RIGL = [[26.5, 45.5, 29.2, 47.2], [33.5, 45.5, 30.8, 47.2], [33.5, 50, 30.8, 48.8], [26.5, 50, 29.2, 48.8]];
    const rLeg = (l, z) => P(l[0] + (l[2] - l[0]) * z / 30, l[1] + (l[3] - l[1]) * z / 30, z);
    let rig = RIGL.map((l) => seg(rLeg(l, 0), rLeg(l, 30))).join('');
    const LV = [0, 8, 16, 24, 30];
    LV.slice(1).forEach((z) => { rig += 'M' + RIGL.map((l) => q(rLeg(l, z))).join('L') + 'Z'; });
    for (let i = 0; i < LV.length - 1; i++) rig += seg(rLeg(RIGL[3], LV[i]), rLeg(RIGL[2], LV[i + 1])) + seg(rLeg(RIGL[2], LV[i]), rLeg(RIGL[1], LV[i + 1]));
    const hh = P(30, 48.5, 14.9), hx = hh[0], hy = hh[1], ck = P(52.2, 50, 4), pv = P(42.5, 48.5, 14.3);
    const skid = box(33, 46.5, 0, 59, 50, 1.2), gear = box(50, 46.8, 1.2, 54.5, 50, 6), motor = box(55.5, 47, 1.2, 59, 49.8, 4);
    const wh = box(28.9, 47.4, 0, 31.1, 49.6, 3), cap = box(29.4, 47.9, 3, 30.6, 49.1, 3.8), plin = box(73, 5, 0, 107, 30, 0.6), crown = box(28.8, 46.8, 30, 31.2, 49.2, 32);
    const oT = cyl(80, 22, 0.6, 14, 5), wT = cyl(100, 12, 0.6, 11, 5);
    const fo = Math.min(1, oilNow / 10), fw = Math.min(1, watNow / 12);
    const oL = fo > 0 ? cyl(80, 22, 0.7, 0.7 + fo * 12.6, 4.6) : null, wL = fw > 0 ? cyl(100, 12, 0.7, 0.7 + fw * 9.6, 4.6) : null;
    const fq = P(36.5, 50, fz), resvP = P(56, 50, -25.5);
    const g = {
      shadow, padT: pad.T, padL: pad.L, padR: pad.R,
      resv: poly(P(0, 50, -21), P(110, 50, -21), P(110, 50, -28), P(0, 50, -28)) + poly(P(110, 50, -21), P(110, 0, -21), P(110, 0, -28), P(110, 50, -28)),
      strata: [-7, -14, -21].map((z) => seg(P(0, 50, z), P(110, 50, z), P(110, 0, z))).join(''),
      edges: seg(P(0, 50, 0), P(110, 50, 0), P(110, 0, 0)) + seg(P(110, 50, 0), P(110, 50, -28)),
      gravel: [[8, 8], [18, 30], [58, 8], [62, 34], [104, 42], [48, 22], [12, 42], [90, 44], [36, 12], [24, 20], [52, 36], [70, 38], [96, 38], [16, 4], [44, 4]].map(([x, y]) => dot(...P(x, y, 0), 1.2)).join(''),
      resvX: f1n(resvP[0]), resvY: f1n(resvP[1]),
      bore: poly(P(28.8, 50, 0), P(31.2, 50, 0), P(31.2, 50, -27), P(28.8, 50, -27)),
      fluid: poly(P(29.1, 50, fz), P(30.9, 50, fz), P(30.9, 50, -26.8), P(29.1, 50, -26.8)),
      rod: seg(P(30, 50, 0), P(30, 50, -23.8)),
      pump: poly(P(29.2, 50, -23.8), P(30.8, 50, -23.8), P(30.8, 50, -26.2), P(29.2, 50, -26.2)),
      perf: [-24.2, -25.2, -26.2].map((z) => seg(P(26.6, 50, z), P(28.4, 50, z)) + seg(P(31.6, 50, z), P(33.4, 50, z))).join(''),
      fLvl: seg(P(31.4, 50, fz), P(36, 50, fz)), qX: f1n(fq[0] + 1), qY: f1n(fq[1] + 4),
      pipe: seg(P(31.4, 44.5, 0.15), P(66, 44.5, 0.15), P(66, 22, 0.15), P(74.5, 22, 0.15)),
      plT: plin.T, plL: plin.L, plR: plin.R,
      oB: oT.body, oS: oT.shade, oX: oT.x, oY: oT.y, oRx: oT.rx, oRy: oT.ry,
      oLq: oL ? oL.body : '', oLqX: oL ? oL.x : 0, oLqY: oL ? oL.y : 0, oLqRx: oL ? oL.rx : 0, oLqRy: oL ? oL.ry : 0, oLqOp: oL ? 1 : 0,
      wB: wT.body, wS: wT.shade, wX: wT.x, wY: wT.y, wRx: wT.rx, wRy: wT.ry,
      wLq: wL ? wL.body : '', wLqX: wL ? wL.x : 0, wLqY: wL ? wL.y : 0, wLqRx: wL ? wL.rx : 0, wLqRy: wL ? wL.ry : 0, wLqOp: wL ? 1 : 0,
      skT: skid.T, skL: skid.L, skR: skid.R, gbT: gear.T, gbL: gear.L, gbR: gear.R, moT: motor.T, moL: motor.L, moR: motor.R,
      legs: seg(P(39.5, 49.6, 1.2), P(42.5, 48.5, 14), P(45.5, 49.6, 1.2)) + seg(P(42.5, 46.8, 1.2), P(42.5, 48.5, 14)),
      pvO: f1n(pv[0]) + 'px ' + f1n(pv[1]) + 'px', pvX: f1n(pv[0]), pvY: f1n(pv[1]),
      beam: seg(P(30, 48.5, 14.9), P(54, 48.5, 13.8)),
      horse: 'M' + f1n(hx + 4) + ' ' + f1n(hy - 6) + 'Q' + f1n(hx - 8) + ' ' + f1n(hy + 1) + ' ' + f1n(hx) + ' ' + f1n(hy + 10) + 'L' + f1n(hx + 4) + ' ' + f1n(hy + 9) + 'Q' + f1n(hx - 3) + ' ' + f1n(hy + 1) + ' ' + f1n(hx + 7) + ' ' + f1n(hy - 4) + 'Z',
      prod: seg([hx, hy + 10], P(30, 48.5, 3)),
      pitman: seg(P(54, 48.5, 13.8), ck),
      ckO: f1n(ck[0]) + 'px ' + f1n(ck[1]) + 'px', crank: seg(ck, [ck[0] + 6, ck[1] + 4]), cwX: f1n(ck[0] + 6.5), cwY: f1n(ck[1] + 4.5),
      whT: wh.T, whL: wh.L, whR: wh.R, cpT: cap.T, cpL: cap.L, cpR: cap.R,
      rig, hook: seg(P(30, 48, 30), P(30, 48, 4)), crT: crown.T, crL: crown.L, crR: crown.R
    };
    // Sensores: marcador no equipamento + caixa de destaque + balão escuro (como no mapa)
    const SN: any[] = [
      { k: 'func', short: 'Horas', label: 'Funcionamento', src: 'ANP', at: [30, 48.5, 5], hb: [28.4, 46.9, 0, 31.6, 50, 4.2], bad: true,
        v: { hoje: [Math.round(ag.horas) + ' h no mês', agMes + ' · ' + Math.round(ag.horas / 7.3) + '% do tempo', Math.round(ag.horas) + ' h'], durante: ['0 h', 'poço parado para a sonda', '0 h'], depois: ['~700 h/mês', 'sem paradas', '~700 h'] } },
      { k: 'cpm', short: 'CPM', label: 'Ciclos por minuto', src: 'SCADA', at: [42.5, 48.5, 17.5], hb: [28, 46.5, 1.2, 55, 50, 16.5], bad: false,
        v: { hoje: ['7,2 CPM', 'set/26 · antes de fechar', '7,2'], durante: ['0 CPM', 'unidade desligada', '0'], depois: ['7,2 CPM', 'mesmo ritmo de antes', '7,2'] } },
      { k: 'motor', short: 'Motor', label: 'Corrente do motor', src: 'SCADA', at: [57.2, 48.4, 5.6], hb: [55, 46.6, 1.2, 59.5, 50, 4.5], bad: true,
        v: { hoje: ['18,4 A · oscila ±22%', 'esforço irregular', '18,4 A'], durante: ['0 A', 'desligado', '0 A'], depois: ['14,1 A · ±5%', 'estável', '14,1 A'] } },
      { k: 'oil', short: 'Óleo · água', label: 'Óleo × água por dia', src: 'ANP', at: [80, 22, 16], hb: [73.5, 5.5, 0, 106.5, 29.5, 14.5], bad: true,
        v: { hoje: ['óleo ' + f1d(oilNow) + ' · água ' + f1d(watNow), 'bbl/dia · ' + agMes + ' · BSW ' + agBsw, f1d(oilNow) + ' · ' + f1d(watNow)], durante: ['óleo 0,0 · água 0,0', 'sem produção durante a sonda', '0 · 0'], depois: ['óleo ' + f1d(oilNow) + ' · água ' + f1d(watNow), 'bbl/dia · se der certo · BSW 57%', f1d(oilNow) + ' · ' + f1d(watNow)] } },
      { k: 'fluid', short: 'Nível do fluido', label: 'Nível do fluido', src: 'SCADA', at: [34, 50, fz], hb: [28.6, 50, -26.9, 31.4, 50.4, fz], bad: true,
        v: { hoje: ['380 m acima da bomba', 'fluido sobrando no poço', '380 m'], durante: ['~520 m acima da bomba', 'sobe com o poço parado', '~520 m'], depois: ['~40 m acima da bomba', 'a bomba puxa o que o poço dá', '~40 m'] } },
      { k: 'fill', short: 'Enchimento', label: 'Enchimento da bomba', src: 'SCADA', at: [34, 50, -25], hb: [28.6, 50, -26.6, 31.4, 50.4, -23.4], bad: true,
        v: { hoje: ['42%', 'normal: acima de 80%', '42%'], durante: ['—', 'coluna fora do poço', '—'], depois: [fillP + '%', 'normal: acima de 80%', fillP + '%'] } }
    ];
    // Outros métodos: mesma cena completa do bombeio mecânico, com as leituras do equipamento de cada método.
    // px = posição do marcador na cena (px de 1600×1000); hk = máscara de destaque da renderização base
    // (null: destaca o equipamento de superfície); modelo = render com textura do componente.
    if (!isBM) {
      const daBM = (k, extra) => ({ ...SN.find((s) => s.k === k), ...extra });
      const SUP = { pcp: { nome: 'Cabeçote de acionamento do BCP', candidatos: ['bcp-acionamento-detalhe', 'bcp-acionamento'] }, surg: { nome: 'Linha e válvulas de superfície', candidatos: ['tubulacoes-valvulas-valvula-detalhe', 'tubulacoes-valvulas-externo'] } }[pw.metodo] || null;
      const PCAB = { pcp: [473, 454], bcs: [473, 454], surg: [470, 470] }[pw.metodo] || [473, 454];
      const func = daBM('func', { px: PCAB, hk: null, modelo: SUP });
      const oil = daBM('oil', { hk: 'oil', modelo: MODELO_DA_LEITURA.oil });
      const POR = {
        pcp: [func,
          { k: 'rpm', short: 'Rotação', label: 'Rotação da haste', src: 'SCADA', px: [455, 228], hk: null, modelo: SUP, bad: false,
            v: { hoje: ['180 rpm', 'set/26 · antes de fechar', '180 rpm'], durante: ['0 rpm', 'cabeçote desligado', '0 rpm'], depois: ['180 rpm', 'mesma rotação de antes', '180 rpm'] } },
          { k: 'torque', short: 'Torque', label: 'Torque na haste', src: 'SCADA', px: [459, 344], hk: null, modelo: SUP, bad: true,
            v: { hoje: ['1.150 N·m · +30%', 'atrito alto ou bomba gasta', '1.150 N·m'], durante: ['0 N·m', 'hastes paradas', '0 N·m'], depois: ['820 N·m', 'dentro do normal', '820 N·m'] } },
          { k: 'motor', short: 'Motor', label: 'Corrente do motor', src: 'SCADA', px: [636, 317], hk: null, modelo: SUP, bad: true,
            v: { hoje: ['24,6 A · oscila ±18%', 'esforço irregular', '24,6 A'], durante: ['0 A', 'desligado', '0 A'], depois: ['19,8 A · ±4%', 'estável', '19,8 A'] } },
          oil, daBM('fluid', { hk: 'fluid', modelo: { nome: 'Poço em corte com BCP', candidatos: ['bcp-corte-detalhe', 'bcp-corte'] } })],
        bcs: [func,
          { k: 'hz', short: 'Frequência', label: 'Frequência do variador', src: 'SCADA', px: [591, 470], hk: null, modelo: null, bad: false,
            v: { hoje: ['52 Hz', 'set/26 · antes de fechar', '52 Hz'], durante: ['0 Hz', 'variador desligado', '0 Hz'], depois: ['55 Hz', 'ajustada à vazão do poço', '55 Hz'] } },
          { k: 'motor', short: 'Motor de fundo', label: 'Corrente do motor de fundo', src: 'SCADA', px: [500, 836], hk: 'fill', modelo: null, bad: true,
            v: { hoje: ['38 A · +15%', 'carga acima do normal', '38 A'], durante: ['0 A', 'conjunto fora do poço', '0 A'], depois: ['31 A · estável', 'carga normal', '31 A'] } },
          oil, daBM('fluid', { hk: 'fluid', modelo: null })],
        surg: [func,
          { k: 'pcab', short: 'Pressão', label: 'Pressão na cabeça do poço', src: 'SCADA', px: [462, 228], hk: null, modelo: SUP, bad: true,
            v: { hoje: ['12 kgf/cm² · −35%', 'a pressão do poço está caindo', '12 kgf/cm²'], durante: ['—', 'poço fechado para a sonda', '—'], depois: ['18 kgf/cm²', 'pressão recuperada', '18 kgf/cm²'] } },
          { k: 'choke', short: 'Choke', label: 'Abertura do choke', src: 'SCADA', px: [510, 335], hk: null, modelo: SUP, bad: false,
            v: { hoje: ['32/64"', 'abertura de produção', '32/64"'], durante: ['fechado', 'poço fechado', 'fechado'], depois: ['24/64"', 'ajustada depois da intervenção', '24/64"'] } },
          oil],
      };
      SN.splice(0, SN.length, ...(POR[pw.metodo] || [func, oil]));
    }
    const nSin = SN.length, nAnp = SN.filter((s) => s.src !== 'SCADA').length;
    if (isDur) SN.push({ k: 'rig', short: 'Sonda', label: 'Sonda no poço', src: 'Operadora', at: [30, 48, 35], hb: [26, 45, 0, 34, 50.5, 32.5], bad: false,
      v: { durante: [simDays + ' dias', 'custo de ' + fmt(simCost), simDays + ' dias'] } });
    const SCol = (s, locked) => locked ? '#979B9E' : isDep ? '#217A43' : isDur ? (s.k === 'rig' ? '#A15C08' : '#686B6E') : (s.bad ? '#C9202D' : '#686B6E');
    const defK = isDur ? 'rig' : isDep || !scada ? 'oil' : ['fill', 'fluid', 'pcab'].find((k) => SN.some((s) => s.k === k)) || 'oil';
    const actK = SN.some((s) => s.k === st.sens) ? st.sens : defK;
    const actS = SN.find((s) => s.k === actK);
    const compSel = isBM ? MODELO_DA_LEITURA[actK] : actS && 'modelo' in actS ? actS.modelo : MODELO_DA_LEITURA[actK === 'rig' ? 'rig' : ''];
    let tip = {}, hl = { T: '', L: '', R: '' }, hlC = '#686B6E';
    const smarks = SN.map((s) => {
      const locked = !scada && s.src === 'SCADA';
      const vv = s.v[phase] || ['—', '', '—'];
      const c = SCol(s, locked), on = s.k === actK;
      // posições na renderização 3D (metros) → pixels da imagem 1600×1000
      const AT2 = { func: [-3, -8.9, 2.3], cpm: [-3, -4.7, 7.6], motor: [-3.05, 1.05, 2.0], oil: [-1.45, -8.9, 0.8], fluid: [-2.35, -8.9, isHoje ? -2.3 : isDur ? -1.4 : -4.4], fill: [-2.35, -8.9, -4.7], rig: [-2.85, -8.8, 10.4] };
      const a2 = AT2[s.k] || [0, 0, 0];
      const [mx, my] = s.px || [40.312 * a2[0] + 40.312 * a2[1] + 953.1854, 20.7622 * a2[0] - 20.7622 * a2[1] - 48.8669 * a2[2] + 444.0427];
      if (on) {
        if (s.hb) hl = box(...s.hb);
        hlC = c;
        tip = { left: '6px', top: '8px', tf: 'none',
          label: s.label, chip: locked ? 'SCADA' : (isDep && s.k !== 'rig' ? 'Simulado' : s.src),
          val: locked ? 'Sem leitura hoje' : vv[0], sub: locked ? 'Disponível ao integrar o SCADA da operadora' : vv[1] };
      }
      return { left: (mx / 1600 * 100).toFixed(2) + '%', top: (my / 1000 * 100).toFixed(2) + '%', sz: on ? '18px' : '14px', on: on ? 'true' : 'false',
        border: on ? '2px solid #FFFFFF' : locked ? '1.5px dashed #C7C9CB' : '1.5px solid #202020', bg: on ? '#C9202D' : '#FFFFFF', dot: on ? '#FFFFFF' : c,
        aria: s.label + ': ' + (locked ? 'disponível ao integrar SCADA' : vv[0]),
        pick: () => this.setState({ sens: s.k }),
        short: s.short, val: locked ? '—' : vv[2],
        chipBg: on ? '#C9202D' : '#FFFFFF', chipFg: on ? '#FFFFFF' : (locked ? '#979B9E' : '#202020'), chipBd: on ? '#C9202D' : '#EDEFF1' };
    });
    const cyc = (60 / 7.2).toFixed(2) + 's';
    const pctTxt = Math.round(so.p * 100) + '%';
    let head, txt;
    if (isHoje) {
      head = scada ? 'Diagnóstico com sensores.' : 'Diagnóstico só com ANP.';
      txt = real ? (scada ? 'Prévia: com o SCADA da operadora, a ficha mostraria ' + ({ pcp: 'nível do fluido, rotação e torque na haste', bcs: 'nível do fluido, frequência e corrente do motor de fundo', surg: 'pressão na cabeça e abertura do choke' }[pw.metodo] || 'nível do fluido e enchimento da bomba') + ' para confirmar a causa da ' + (pw.anp === 'Fechado' ? 'parada.' : 'queda.') : 'Pela ANP: ' + f1d(ag.oleo) + ' bbl/dia e ' + Math.round(ag.horas) + ' h produzindo em ' + agMes + '. A causa continua hipótese até a operadora integrar os dados de campo.') : scada ? 'Em set/26 havia fluido sobrando, 380 m acima da bomba, e a bomba enchia só 42%: ela não dava conta do que o poço oferecia. Isso aponta para bomba gasta e reforça a troca da bomba.'
        : 'Dá para ver o efeito: 1,1 bbl/dia e só 168 h produzindo em set/26, e o poço fechado em out/26. A causa continua hipótese até a operadora integrar os dados de campo.';
    } else if (isDur) {
      head = so.name + ': ' + simDays + ' dias de sonda.';
      txt = 'Produção zero nesse período e custo de ' + fmt(simCost) + '.' + (scada ? ' Com SCADA, a retomada é acompanhada em tempo real.' : '');
    } else {
      head = 'Com ' + so.name + ', se der certo:';
      txt = 'o poço volta a ' + f1d(so.g) + ' bbl/dia de óleo. A chance é de ' + pctTxt + (so.n ? ' em ' + so.n + ' casos parecidos' : ' (sua estimativa)') + ', então o esperado é ' + f1d(so.g * so.p) + ' bbl/dia.' + (scada ? ({ pcp: ' Os sensores mostrariam rotação e torque estáveis e o fluido perto da bomba.', bcs: ' Os sensores mostrariam a corrente do motor estável e o fluido perto da bomba.', surg: ' Os sensores mostrariam a pressão na cabeça de volta ao normal.' }[pw.metodo] || ' Os sensores mostrariam a bomba enchendo e o fluido perto dela.') : '');
    }
    const scn = {
      hk: isBM ? 'hk-' + phase + '-' + actK : actS && actS.hk ? 'hk-' + phase + '-' + actS.hk : 'hk-none', ph: phase, marks: smarks, tip,
      destEq: !isBM && !!actS && actS.hk === null,
      // Componente da leitura selecionada, com textura (estilo detalhe da biblioteca 3D).
      comp: compSel && escolherModelo(compSel.candidatos) ? compSel : null, hlT: hl.T, hlL: hl.L, hlR: hl.R, hlC, head, txt,
      when: isHoje ? 'última leitura: ' + agMes : isDur ? proxM + ' · ' + simDays + ' dias' : 'de ' + proxM + ' em diante · simulado',
      cover: scada ? nSin + ' de ' + nSin + ' sinais · prévia com SCADA' : nAnp + ' de ' + nSin + ' sinais · só ANP', coverC: scada ? '#1E6B30' : '#8A4B00',
      aria: 'Esquema do poço. ' + head + ' ' + txt,
      fluidY: fluidY.toFixed(1), fluidH: (291 - fluidY).toFixed(1), fluidOp: scada ? 0.85 : 0.3, fluidQ: scada ? '' : '?', fluidTy: (fluidY + 4).toFixed(1),
      rodOp: isDur ? 0 : 1, pumpC: isDur ? '#C9202D' : isDep ? '#248A3D' : (scada ? '#C93400' : '#686B6E'),
      pjOp: isDur ? 0.25 : 1, rigOp: isDur ? 1 : 0, rigTxt: isDur ? 'sonda no poço · ' + simDays + ' dias' : '',
      beamA: isDep ? 'mpBeam ' + cyc + ' ease-in-out infinite' : 'none', rodA: isDep ? 'mpRod ' + cyc + ' ease-in-out infinite' : 'none', crankA: isDep ? 'mpCrank ' + cyc + ' linear infinite' : 'none',
      flowA: isDep ? 'mpFlow 1.4s linear infinite' : 'none', flowOp: isDep ? 1 : 0
    };
    const phases = [['hoje', 'Hoje'], ['durante', 'Durante'], ['depois', 'Depois']].map(([k, label]) => ({ label, on: phase === k ? 'true' : 'false', look: phase === k ? ON : OFF, pick: () => this.setState({ phase: k, sens: null }) }));
    const srcModes = [[false, 'Só ANP'], [true, 'Com operadora + SCADA']].map(([k, label]) => ({ label, on: scada === k ? 'true' : 'false', look: scada === k ? ON : OFF, pick: () => this.setState({ scada: k }) }));
    const tlS = Math.max(1.5, simDays / 365 * 100);
    const tlPay = payM != null ? Math.min(100, payM / 12 * 100) : 100;
    const tlP = Math.max(0, tlPay - tlS);
    const tl = { sW: tlS.toFixed(1) + '%', pW: tlP.toFixed(1) + '%', lW: Math.max(0, 100 - tlS - tlP).toFixed(1) + '%', payL: tlPay.toFixed(1) + '%',
      payTxt: payM != null ? 'se paga em ' + kPay : 'não se paga em 12 meses', payT: tlPay < 15 ? 'none' : tlPay > 80 ? 'translateX(-100%)' : 'translateX(-50%)' };
    const EVC = { ok: '#3B6D11', fail: '#A32D2D', drop: '#D85A30', stop: '#5F5E5A', flat: '#C7C9CB' };
    const events = (real ? real.eventos : [
      { i: 24.9, d: 'jan/2025', k: 'fail', t: 'Controle de areia (28/01 a 01/02).', note: 'Não resolveu: −1,4 bbl/dia', noteFg: '#C9202D', src: 'Operadora', iv: 24 },
      { i: 29.5, d: 'jun/2025', k: 'stop', t: 'Poço parado por dois meses: 0 h produzindo em jun e jul.', note: '', noteFg: '#202020', src: 'ANP' },
      { i: 31.6, d: 'ago/2025', k: 'ok', t: 'Troca da bomba (18 a 20/08): falha por desgaste do pistão.', note: 'Resolveu: +5,2 bbl/dia', noteFg: '#1E6B30', src: 'Operadora', iv: 31 },
      { i: 41, d: 'jun/2026', k: 'flat', t: 'Estabiliza em 4,4 bbl/dia, 40% abaixo da curva esperada (7,4).', note: '', noteFg: '#202020', src: 'ANP' },
      { i: 44, d: 'set/2026', k: 'drop', t: 'Produção cai para 1,1 bbl/dia; só 168 h produzindo no mês.', note: '', noteFg: '#202020', src: 'ANP' },
      { i: 45, d: 'out/2026', k: 'stop', t: 'Poço fechado: tempo de produção zerado.', note: '', noteFg: '#202020', src: 'ANP' }
    ]).map((e, k) => ({ ...e, n: k }));
    const evVis = events.filter((e) => e.i >= lo && e.i <= hi);
    const evSel = (st.ev != null && evVis.some((e) => e.n === st.ev)) ? st.ev : (evVis.length ? evVis[evVis.length - 1].n : null);
    const evMarks = evVis.map((e) => ({
      left: pct(X(e.i)), c: EVC[e.k], sz: e.n === evSel ? 12 : 8, ring: e.n === evSel ? '#202020' : 'rgba(0,0,0,0.18)',
      aria: e.d + ': ' + e.t + ' ' + e.note + ' Fonte: ' + e.src,
      hov: () => this.setState({ ev: e.n, tip: e.iv != null ? e.iv : null })
    }));
    // Intervenções do histórico ganham a miniatura clay do serviço (mesma da carteira de intervenções).
    const tipoEv = (e) => (e.iv != null || e.src === 'Operadora' || e.k === 'ok' || e.k === 'fail') ? tipoDoEvento(e.t) : null;
    const evList = evVis.map((e) => ({ d: e.d, t: e.t, note: e.note, noteFg: e.noteFg, c: EVC[e.k], modelo: tipoEv(e) ? modeloDoServico(tipoEv(e), (real && real.metodoTxt) || metodo.nome) : null, bg: e.n === evSel ? '#F7F7F7' : 'transparent', hov: () => this.setState({ ev: e.n, tip: e.iv != null ? e.iv : null }) }));
    const ev = evSel != null ? { ...events[evSel], c: EVC[events[evSel].k] } : { d: '', t: 'Nenhum evento neste período.', note: '', noteFg: '#202020', src: '—', c: '#C7C9CB' };
    const SRC = { ANP: ['rgba(10,100,214,0.10)', '#202020'], Operadora: ['rgba(36,138,61,0.12)', '#1E6B30'], SCADA: ['#FFF1DC', '#8A4B00'] };
    const hist = (real ? real.eventos.map(({ d, t, note, noteFg, src, iv }) => ({ d, t, note, noteFg, src, iv })) : [
      { d: 'jan/2025', t: 'Controle de areia (28/01 a 01/02).', note: 'Não resolveu: −1,4 bbl/dia', noteFg: '#C9202D', src: 'Operadora', iv: 24 },
      { d: 'jun/2025', t: 'Poço parado por dois meses: 0 h produzindo em jun e jul.', note: '', noteFg: '#202020', src: 'ANP' },
      { d: 'ago/2025', t: 'Troca da bomba (18 a 20/08): falha por desgaste do pistão.', note: 'Resolveu: +5,2 bbl/dia', noteFg: '#1E6B30', src: 'Operadora', iv: 31 },
      { d: 'jun/2026', t: 'Estabiliza em 4,4 bbl/dia, 40% abaixo da curva esperada (7,4).', note: '', noteFg: '#202020', src: 'ANP' },
      { d: 'set/2026', t: 'Produção cai para 1,1 bbl/dia; só 168 h produzindo no mês.', note: '', noteFg: '#202020', src: 'ANP' },
      { d: 'out/2026', t: 'Poço fechado: tempo de produção zerado.', note: '', noteFg: '#202020', src: 'ANP' }
    ]).reverse().map((h, k) => ({ ...h, tagBg: SRC[h.src][0], tagFg: SRC[h.src][1], line: k === 0 ? '0' : '1px solid #EDEFF1',
      bg: h.iv != null && st.tip === h.iv ? '#FFF6EC' : '#FFFFFF',
      hov: () => this.setState({ tip: h.iv != null ? h.iv : null }) }));
    const pocoV = {
      pNome: pw.nome, pCampo: pw.campo, pFila: pw.posicao ? pw.posicao + 'º na fila' : 'Fora da fila', pGanho: '+' + pw.ganho + ' bbl/dia', pFaixa: 'Faixa provável ' + pw.faixa[0] + '–' + pw.faixa[1] + ' bbl/dia',
      pAnp: pw.anp, pAnpBg: fechado ? '#FDECEA' : '#E6F4EA', pAnpFg: fechado ? '#C9202D' : '#1E6B30',
      pMetodo: (real && real.metodoTxt) || metodo.nome, pMetodoK: pw.metodo, pIcone: metodo.icone, pIconeD: isBM ? 'none' : 'block', pExemplo: !real && pw.slug !== POCO_DETALHADO, origem: this.props.origem || null, situacao: real ? real.situacao : '', simJanela: proxM + ' → ' + fimSimM
    };
    return {
      ...pocoV,
      accent, options, price, cost, days: st.days != null && st.days !== '' ? st.days : s.days, ...chart, hist, evMarks, evList, ev,
      simName: so.name, simIsPreview: simI !== selI,
      kBbl: Math.round(bblOk * so.p).toLocaleString('pt-BR'), kBblOk: Math.round(bblOk).toLocaleString('pt-BR'),
      kValue: fmt(cumExp), kValueCor: cumExp >= 0 ? '#1E6B30' : '#C9202D',
      kPay, kRate: Math.round(so.p * 100) + '%', kCases: so.n ? 'em ' + so.n + ' casos parecidos' : 'sua estimativa',
      kCost: fmt(simCost), kDays: simDays,
      scn, g, phases, srcModes, tl,
      chatOpen: !!st.chat, openChat: () => this.setState({ chat: true }), closeChat: () => this.setState({ chat: false }),
      tabHist: (st.tab || 'sim') === 'hist', tabSim: (st.tab || 'sim') === 'sim',
      resLetter: String.fromCharCode(65 + simI), resName: so.name,
      howOpen: !!st.how, openHow: () => this.setState({ how: true }), closeHow: () => this.setState({ how: false }), stopHow: (e) => e.stopPropagation(),
      // Cabe na largura livre (fora do painel) e na altura da cena; o zoom multiplica os dois.
      simW: 'min(calc((100cqw - 340px) * ' + (st.simZ || 1).toFixed(3) + '), calc(100cqh * ' + (1.49 * (st.simZ || 1)).toFixed(3) + '))',
      simTf: 'translate(calc(-50% + ' + (st.simX || 0) + 'px), calc(-50% + ' + (st.simY || 0) + 'px))',
      simCursor: st.simDrag ? 'grabbing' : 'grab',
      simDown: (e) => { if (e.button !== 0) return; const s0 = this.state || {}; this._sd = { x: e.clientX, y: e.clientY, px: s0.simX || 0, py: s0.simY || 0 }; if (e.currentTarget && e.currentTarget.setPointerCapture) e.currentTarget.setPointerCapture(e.pointerId); this.setState({ simDrag: true }); },
      simMove: (e) => { const d = this._sd; if (!d) return; this.setState({ simX: Math.round(d.px + e.clientX - d.x), simY: Math.round(d.py + e.clientY - d.y) }); },
      simUp: () => { if (this._sd) { this._sd = null; this.setState({ simDrag: false }); } },
      simWheel: (e) => { const s0 = this.state || {}; const z0 = s0.simZ || 1; const z1 = Math.max(0.6, Math.min(2.5, z0 * (e.deltaY < 0 ? 1.12 : 1 / 1.12))); const k = z1 / z0; this.setState({ simZ: z1, simX: Math.round((s0.simX || 0) * k), simY: Math.round((s0.simY || 0) * k) }); },
      simIn: () => { const s0 = this.state || {}; const z0 = s0.simZ || 1; const z1 = Math.min(2.5, z0 * 1.25); const k = z1 / z0; this.setState({ simZ: z1, simX: Math.round((s0.simX || 0) * k), simY: Math.round((s0.simY || 0) * k) }); },
      simOut: () => { const s0 = this.state || {}; const z0 = s0.simZ || 1; const z1 = Math.max(0.6, z0 / 1.25); const k = z1 / z0; this.setState({ simZ: z1, simX: Math.round((s0.simX || 0) * k), simY: Math.round((s0.simY || 0) * k) }); },
      simReset: () => this.setState({ simZ: 1, simX: 0, simY: 0 }),
      tabs: [['sim', 'Simulador de intervenções'], ['hist', 'Histórico e projeção']].map(([k, label]) => { const on = (st.tab || 'sim') === k; return { label, on: on ? 'true' : 'false', look: on ? 'color:#202020;font-weight:600;border-bottom:2px solid #202020' : 'color:#686B6E;font-weight:500;border-bottom:2px solid transparent', pick: () => this.setState({ tab: k }) }; }), kGain: '+' + f1d(so.g) + ' bbl/dia',
      cashOk: cashLine('cumOk'), cashExp: cashLine('cumExp'),
      zeroY: CY(0).toFixed(1), zeroLblY: (CY(0) - 4).toFixed(1),
      payX: payM != null ? CX(payM).toFixed(1) : '-20', payTx: payM != null ? (CX(payM) + 4).toFixed(1) : '-100', payLbl: payM != null ? 'retorno: ' + kPay : '',
      cashMinTxt: fmt(-simCost), cashEndTxt: fmt(cumExp),
      customOn: !!st.customOn, showAdd: !st.customOn,
      addCustom: () => this.setState({ customOn: true, picked: base.length, cost: null, days: null, phase: 'depois' }),
      removeCustom: () => this.setState({ customOn: false, picked: 0, hov: null, cost: null, days: null }),
      cName: st.cName ?? '', cG: st.cG ?? 4, cP: st.cP ?? 50, cCost: st.cCost ?? 40000, cDays: st.cDays ?? 4,
      onCName: (e) => this.setState({ cName: e.target.value }), onCG: (e) => this.setState({ cG: e.target.value }), onCP: (e) => this.setState({ cP: e.target.value }), onCCost: (e) => this.setState({ cCost: e.target.value }), onCDays: (e) => this.setState({ cDays: e.target.value }),
      onPrice: (e) => this.setState({ price: e.target.value }),
      onCost: (e) => this.setState({ cost: e.target.value }),
      onDays: (e) => this.setState({ days: e.target.value })
    };
  }
}

WellPage.prototype.template = function (v) {
  return (
    <>
      <style>{css}</style>
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", background: "#FFFFFF", boxSizing: "border-box" }}>
        {" "}
        <div style={{ width: "100%", background: "#FFFFFF", overflow: "hidden", color: "#202020", fontSize: "13px", height: "100vh", minHeight: "640px", display: "flex", flexDirection: "column" }}>
          {" "}
          <BarraTitulo />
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
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#202020" }} to="/ranking">
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M3 4h10M3 8h7M3 12h4"></path>
                </svg>
                {" "}
                <span style={{ flex: "1" }}>
                  {"Ranking de poços"}
                </span>
                <span style={{ fontSize: "11px", color: "#686B6E" }}>
                  {"12"}
                </span>
              </Link>
              {" "}
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", background: "#C9202D", color: "#FFFFFF", boxShadow: "0 2px 8px rgba(201,32,45,0.28)" }} aria-current="page" to="/pocos/POCO-B-036">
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
            </nav>
            {" "}
            <main style={{ flex: "999 1 560px", minWidth: "0", minHeight: "0", height: "100%", padding: "20px 24px 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px" }}>
              {" "}
              <header style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px 40px" }}>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0", width: "100%" }}>
                  {" "}
                  <nav aria-label="Caminho" style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#686B6E" }}>
                    <Link style={{ color: "#686B6E" }} to="/ranking">
                      {"Fila de prioridade"}
                    </Link>
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2.5 1.5L5.5 4l-3 2.5"></path>
                    </svg>
                    <span>
                      {v.pCampo}
                    </span>
                  </nav>
                  {" "}
                  <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "10px", width: "100%" }}>
                    {" "}
                    <h1 style={{ margin: "0", fontSize: "26px", fontWeight: "700", letterSpacing: "-0.4px", lineHeight: "1.1" }}>
                      {v.pNome}
                    </h1>
                    {" "}
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", height: "22px", padding: "0 9px 0 7px", borderRadius: "999px", background: v.pAnpBg, color: v.pAnpFg, fontSize: "12px", fontWeight: "600", whiteSpace: "nowrap" }}>
                      <span aria-hidden="true" style={{ width: "6px", height: "6px", borderRadius: "50%", background: "currentColor" }}></span>
                      {v.pAnp}
                    </span>
                    {" "}
                    <span style={{ display: "inline-flex", alignItems: "center", height: "22px", padding: "0 9px", borderRadius: "999px", background: "#F7F7F7", color: "#3A3D40", fontSize: "12px", fontWeight: "600", whiteSpace: "nowrap" }}>
                      {v.pFila}
                    </span>
                    <span title={v.pFaixa} style={{ display: "inline-flex", alignItems: "baseline", gap: "5px", height: "24px", boxSizing: "border-box", padding: "4px 10px", borderRadius: "999px", background: "#E6F4EA", fontSize: "12px", color: "#1E6B30", whiteSpace: "nowrap" }}>
                      {"Ganho "}
                      <b style={{ fontWeight: "700", color: "#1E8E3E" }}>
                        {v.pGanho}
                      </b>
                    </span><Selo id={v.origem ? "calcGanho" : "iaPosicao"} />
                    {" "}
                  </div>
                  {" "}
                  <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "6px 12px", fontSize: "12px", color: "#686B6E" }}>
                    {" "}
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "none" }}>
                        <path d="M2 14h12M5 14V9l3-2 3 2v5M8 7V2M5.5 4.5L8 2l2.5 2.5"></path>
                      </svg>
                      {v.pMetodo}
                    </span>
                    {v.origem ? (
                      <span title={v.origem.dica} style={{ height: "20px", display: "inline-flex", alignItems: "center", gap: "5px", padding: "0 8px", borderRadius: "999px", background: "#EDEFF1", color: "#202020", fontSize: "11px", fontWeight: "600" }}>
                        <span aria-hidden="true" style={{ width: "6px", height: "6px", borderRadius: "50%", background: v.origem.cor }}></span>
                        {v.origem.txt + (v.situacao ? " · " + v.situacao : "")}
                      </span>
                    ) : null}
                    {v.pExemplo ? (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                        {"Leituras, histórico e intervenções de exemplo (POÇO-B-036)"}<Selo id="simExemplo" />
                      </span>
                    ) : null}
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </header>
              {" "}
              <div role="tablist" aria-label="Seções da ficha" style={{ display: "flex", gap: "4px", borderBottom: "1px solid #E3E5E7" }}>
                {" "}
                {(v.tabs || []).map((t: any, $index: number) => (
                  <Fragment key={$index}>
                    <button role="tab" aria-selected={t.on} onClick={t.pick} style={{ border: "0", background: "transparent", padding: "8px 14px", marginBottom: "-1px", fontSize: "14px", cursor: "pointer", ...css_(t.look) }}>
                      {t.label}
                    </button>
                  </Fragment>
                ))}
                {" "}
              </div>
              {" "}
              {v.tabHist ? (
                <>
                  {" "}
                  <section aria-label="Histórico e projeção" style={{ flex: "1", minHeight: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
                    {" "}
                    <div style={{ fontSize: "12px", color: "#686B6E" }}>
                      {"Produção real contra a curva esperada, eventos do poço e, à direita, a intervenção simulada ("}{v.simName}{")."}
                    </div>
                    {" "}
                    <div style={{ flex: "1", minHeight: "0", display: "flex", gap: "16px", alignItems: "stretch" }}>
                      {" "}
                      <div style={{ flex: "999 1 520px", minWidth: "0", minHeight: "0", border: "1px solid #E3E5E7", borderRadius: "14px", padding: "16px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "10px" }}>
                        {" "}
                        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "10px" }}>
                          {" "}
                          <div>
                            {" "}
                            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                              <span style={{ fontWeight: "600" }}>
                                {v.title}
                              </span>
                              <span title={v.info} aria-label={v.info} style={{ display: "inline-flex", color: "#686B6E" }}>
                                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                                  <circle cx="8" cy="8" r="6.3"></circle>
                                  <path d="M8 7.2V11.2M8 4.8V5.2" strokeLinecap="round"></path>
                                </svg>
                              </span>
                            </div>
                            {" "}
                            <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginTop: "6px" }}>
                              <span style={{ fontSize: "26px", fontWeight: "600", letterSpacing: "-0.4px", color: v.headCor }}>
                                {v.headVal}
                              </span>
                              <span style={{ fontSize: "12px", color: "#686B6E" }}>
                                {v.headSub}<Selo id="calcArps" />
                              </span>
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                            {" "}
                            <select aria-label="Visualização" onChange={v.setView} value={v.viewV} style={{ fontSize: "12px", border: "1px solid #C7C9CB", borderRadius: "6px", padding: "4px 8px", background: "#FFFFFF", color: "#202020" }}>
                              <option value="arps">
                                {"Curva de Arps"}
                              </option>
                              <option value="water">
                                {"Água × petróleo"}
                              </option>
                            </select>
                            {" "}
                            <select aria-label="Período" onChange={v.setRange} value={v.rangeV} style={{ fontSize: "12px", border: "1px solid #C7C9CB", borderRadius: "6px", padding: "4px 8px", background: "#FFFFFF", color: "#202020" }}>
                              <option value="6m">
                                {"6 meses"}
                              </option>
                              <option value="1a">
                                {"1 ano"}
                              </option>
                              <option value="3a">
                                {"3 anos"}
                              </option>
                              <option value="custom">
                                {"Personalizado"}
                              </option>
                            </select>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                        {v.custom ? (
                          <>
                            {" "}
                            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", fontSize: "12px", color: "#3A3D40", justifyContent: "flex-end" }}>
                              {" "}
                              <label style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                {"De "}
                                <select aria-label="Mês inicial" onChange={v.setFrom} value={v.fromV} style={{ fontSize: "12px", border: "1px solid #C7C9CB", borderRadius: "6px", padding: "4px 8px", background: "#FFFFFF", color: "#202020" }}>
                                  {(v.fromOpts || []).map((o: any, $index: number) => (
                                    <Fragment key={$index}>
                                      <option value={o.v}>
                                        {o.t}
                                      </option>
                                    </Fragment>
                                  ))}
                                </select>
                              </label>
                              {" "}
                              <label style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                {"até "}
                                <select aria-label="Mês final" onChange={v.setTo} value={v.toV} style={{ fontSize: "12px", border: "1px solid #C7C9CB", borderRadius: "6px", padding: "4px 8px", background: "#FFFFFF", color: "#202020" }}>
                                  {(v.toOpts || []).map((o: any, $index: number) => (
                                    <Fragment key={$index}>
                                      <option value={o.v}>
                                        {o.t}
                                      </option>
                                    </Fragment>
                                  ))}
                                </select>
                              </label>
                              {" "}
                            </div>
                            {" "}
                          </>
                        ) : null}
                        {" "}
                        <div style={{ position: "relative", flex: "1", minHeight: "0", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                          {" "}
                          <div style={{ position: "relative", flex: "1 1 auto", minHeight: "200px", maxHeight: "420px" }}>
                            {" "}
                            <svg width="100%" height="100%" viewBox="0 0 640 200" preserveAspectRatio="none" role="img" aria-label={v.aria} style={{ display: "block", position: "absolute", inset: "0" }}>
                              {" "}
                              <path d="M44 24H628M44 107H628" stroke="#EDEFF1" strokeDasharray="3 4" vectorEffect="non-scaling-stroke"></path>
                              {" "}
                              <path d="M44 190H628" stroke="#C7C9CB" vectorEffect="non-scaling-stroke"></path>
                              {" "}
                              <path d={v.band} fill="#F2F2F4"></path>
                              {" "}
                              <rect x={v.probX} y="24" width={v.probW} height="166" fill="#FFF1E0" opacity="0.35"></rect>
                              {" "}
                              <path d={v.wPath} fill="#9CC3EE"></path>
                              {" "}
                              <path d={v.oPath} fill="#202020"></path>
                              {" "}
                              <path d={v.sPath} fill="#EDEFF1"></path>
                              {" "}
                              <path d={v.midLine} stroke="#FFFFFF" strokeOpacity="0.6" strokeDasharray="3 3" vectorEffect="non-scaling-stroke"></path>
                              {" "}
                              <path d={v.arpsPath} fill="none" stroke="#686B6E" strokeWidth="2" strokeDasharray="6 5" strokeLinecap="round" vectorEffect="non-scaling-stroke"></path>
                              {" "}
                              <path d={v.realPath} fill="none" stroke={v.accent} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke"></path>
                              {" "}
                              <path d={v.rigPath} fill="#C9202D" opacity="0.35"></path>
                              {" "}
                              <path d={v.rigPathOn} fill="#C9202D"></path>
                              {" "}
                              <path d={v.simZone} fill="#202020" opacity="0.04"></path>
                              {" "}
                              <path d={v.simHigh} fill="#34C759" opacity="0.16"></path>
                              {" "}
                              <path d={v.simRig} fill="#C9202D" opacity="0.55"></path>
                              {" "}
                              <path d={v.simExp} fill="none" stroke="#248A3D" strokeWidth="1.8" strokeDasharray="5 4" strokeLinecap="round" vectorEffect="non-scaling-stroke"></path>
                              {" "}
                              <path d={v.simLine} fill="none" stroke="#248A3D" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke"></path>
                              {" "}
                                                            <path d={v.crossPath} stroke="#3A3D40" strokeWidth="1" vectorEffect="non-scaling-stroke"></path>
                              {" "}
                                                                                                                                                    </svg>
                            <span aria-hidden="true" style={{ position: "absolute", left: `${(+(v.simTx) / 6.4).toFixed(2)}%`, top: `${(+(38) / 2).toFixed(2)}%`, transform: "translate(0,-80%)", fontSize: "11px", whiteSpace: "nowrap", pointerEvents: "none", fontWeight: "600", color: "#3A3D40" }}>
                              {v.simTag}
                            </span>
                            <span aria-hidden="true" style={{ position: "absolute", left: `${(+(v.lblX) / 6.4).toFixed(2)}%`, top: `${(+(v.lblRealY) / 2).toFixed(2)}%`, transform: "translate(-100%,-80%)", fontSize: "11px", whiteSpace: "nowrap", pointerEvents: "none", fontWeight: "600", color: v.accent }}>
                              {v.lblReal}
                            </span>
                            <span aria-hidden="true" style={{ position: "absolute", left: `${(+(v.lblX) / 6.4).toFixed(2)}%`, top: `${(+(v.lblArpsY) / 2).toFixed(2)}%`, transform: "translate(-100%,-80%)", fontSize: "11px", whiteSpace: "nowrap", pointerEvents: "none", color: "#686B6E" }}>
                              {v.lblArps}
                            </span>
                            <span aria-hidden="true" style={{ position: "absolute", left: `${(+(52) / 6.4).toFixed(2)}%`, top: `${(+(40) / 2).toFixed(2)}%`, transform: "translate(0,-80%)", fontSize: "11px", whiteSpace: "nowrap", pointerEvents: "none", color: "#202020" }}>
                              {v.lblWat}
                            </span>
                            <span aria-hidden="true" style={{ position: "absolute", left: `${(+(52) / 6.4).toFixed(2)}%`, top: `${(+(184) / 2).toFixed(2)}%`, transform: "translate(0,-80%)", fontSize: "11px", whiteSpace: "nowrap", pointerEvents: "none", color: "#FFFFFF" }}>
                              {v.lblOil}
                            </span>
                            {v.hPos ? (
                              <>
                                <span aria-hidden="true" style={{ position: "absolute", left: v.hPos.x, top: v.hPos.ya, width: "7px", height: "7px", transform: "translate(-50%,-50%)", borderRadius: "50%", background: "#686B6E", border: "1.5px solid #FFFFFF", pointerEvents: "none" }}></span>
                                <span aria-hidden="true" style={{ position: "absolute", left: v.hPos.x, top: v.hPos.yo, width: "10px", height: "10px", transform: "translate(-50%,-50%)", borderRadius: "50%", background: v.accent, border: "2px solid #FFFFFF", pointerEvents: "none" }}></span>
                              </>
                            ) : null}
                            {" "}
                            {(v.yt || []).map((t: any, $index: number) => (
                              <Fragment key={$index}>
                                <span style={{ position: "absolute", left: "0", width: "6%", textAlign: "right", transform: "translateY(-50%)", fontSize: "11px", color: "#686B6E", top: t.top }}>
                                  {t.t}
                                </span>
                              </Fragment>
                            ))}
                            {" "}
                            {(v.hcols || []).map((c: any, $index: number) => (
                              <Fragment key={$index}>
                                <button onMouseEnter={c.hov} onFocus={c.hov} onMouseLeave={v.unhoverM} onBlur={v.unhoverM} aria-label={c.aria} style={{ position: "absolute", top: "12%", height: "83%", border: "0", padding: "0", background: "transparent", cursor: "default", left: c.left, width: c.width }}></button>
                              </Fragment>
                            ))}
                            {" "}
                            {(v.marks || []).map((m: any, $index: number) => (
                              <Fragment key={$index}>
                                {" "}
                                <button onMouseEnter={m.hov} onFocus={m.hov} onMouseLeave={v.unhover} onBlur={v.unhover} aria-label={m.aria} style={{ position: "absolute", top: "12%", height: "83%", border: "0", borderRadius: "0", padding: "0", cursor: "default", left: m.hitLeft, width: m.hitWidth, background: m.hl }}></button>
                                {" "}
                              </Fragment>
                            ))}
                            {" "}
                          </div>
                          {" "}
                          <div aria-hidden="true" style={{ position: "relative", height: "18px", marginTop: "2px" }}>
                            {" "}
                            {(v.xt || []).map((t: any, $index: number) => (
                              <Fragment key={$index}>
                                <span style={{ position: "absolute", top: "0", transform: "translateX(-50%)", fontSize: "11px", color: "#686B6E", whiteSpace: "nowrap", left: t.left }}>
                                  {t.t}
                                </span>
                              </Fragment>
                            ))}
                            {" "}
                          </div>
                          {" "}
                          <div role="group" aria-label="Eventos do histórico do poço" style={{ position: "relative", height: "24px", marginTop: "4px", borderTop: "1px dashed #E3E5E7" }}>
                            {" "}
                            <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "7px", fontSize: "10px", fontWeight: "600", color: "#686B6E", letterSpacing: "0.2px" }}>
                              {"EVENTOS"}
                            </span>
                            {" "}
                            {(v.evMarks || []).map((e: any, $index: number) => (
                              <Fragment key={$index}>
                                {" "}
                                <button onMouseEnter={e.hov} onFocus={e.hov} onClick={e.hov} onMouseLeave={v.unhover} aria-label={e.aria} style={{ position: "absolute", top: "12px", left: e.left, transform: "translate(-50%,-50%)", width: `${s_(e.sz)}px`, height: `${s_(e.sz)}px`, boxSizing: "content-box", borderRadius: "50%", border: "2px solid #FFFFFF", boxShadow: `0 0 0 1px ${s_(e.ring)}`, background: e.c, padding: "0", cursor: "pointer" }}></button>
                                {" "}
                              </Fragment>
                            ))}
                            {" "}
                          </div>
                          {" "}
                          {v.tipOn ? (
                            <>
                              {" "}
                              <div role="tooltip" style={{ position: "absolute", top: "28px", width: "190px", background: "#FFFFFF", borderRadius: "10px", boxShadow: "0 6px 20px rgba(0,0,0,0.18)", padding: "10px 12px", pointerEvents: "none", zIndex: "4", display: "flex", flexDirection: "column", gap: "6px", ...css_(v.tip.pos) }}>
                                {" "}
                                <div style={{ fontSize: "13px", fontWeight: "600" }}>
                                  {v.tip.tipo}
                                </div>
                                {" "}
                                <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", rowGap: "3px", columnGap: "10px", fontSize: "12px" }}>
                                  {" "}
                                  <span style={{ color: "#686B6E" }}>
                                    {"Início"}
                                  </span>
                                  <span style={{ textAlign: "right" }}>
                                    {v.tip.ini}
                                  </span>
                                  {" "}
                                  <span style={{ color: "#686B6E" }}>
                                    {"Fim"}
                                  </span>
                                  <span style={{ textAlign: "right" }}>
                                    {v.tip.fim}
                                  </span>
                                  {" "}
                                  <span style={{ color: "#686B6E" }}>
                                    {"Duração"}
                                  </span>
                                  <span style={{ textAlign: "right" }}>
                                    {v.tip.dias}{" dias"}
                                  </span>
                                  {" "}
                                  <span style={{ gridColumn: "1 / -1", fontSize: "11px", fontWeight: "600", color: "#202020", marginTop: "4px", borderTop: "1px solid #EDEFF1", paddingTop: "6px" }}></span>
                                  {" "}
                                  <span style={{ color: "#686B6E" }}>
                                    {"Custo"}
                                  </span>
                                  <span style={{ textAlign: "right", fontWeight: "600" }}>
                                    {"US$ "}{v.tip.custo}
                                  </span>
                                  {" "}
                                </div>
                                {" "}
                              </div>
                              {" "}
                            </>
                          ) : null}
                          {" "}
                          {v.mOn ? (
                            <>
                              {" "}
                              <div role="tooltip" style={{ position: "absolute", top: "28px", width: "200px", background: "#FFFFFF", border: "1px solid #EDEFF1", borderRadius: "8px", boxShadow: "0 6px 20px rgba(0,0,0,0.10)", padding: "12px 14px", pointerEvents: "none", zIndex: "4", display: "flex", flexDirection: "column", gap: "6px", ...css_(v.mt.pos) }}>
                                {" "}
                                <div style={{ fontSize: "12px", color: "#686B6E" }}>
                                  {v.mt.mes}
                                </div>
                                {" "}
                                <div style={{ fontSize: "14px", fontWeight: "600" }}>
                                  {"Óleo: "}{v.mt.oil}{" bbl/dia"}
                                </div>
                                {" "}
                                <div style={{ fontSize: "12px", color: "#686B6E" }}>
                                  {"Real"}
                                </div>
                                {" "}
                                <div style={{ height: "1px", background: "#EDEFF1", margin: "2px 0" }}></div>
                                {" "}
                                <div style={{ fontSize: "12px", color: "#3A3D40" }}>
                                  {"Curva de Arps: "}{v.mt.arps}{" bbl/dia"}
                                </div>
                                {" "}
                                <div style={{ fontSize: "12px", color: "#3A3D40" }}>
                                  {"Diferença: "}
                                  <span style={{ fontWeight: "600", color: v.mt.dcor }}>
                                    {v.mt.diff}
                                  </span>
                                </div>
                                {" "}
                                <div style={{ height: "1px", background: "#EDEFF1", margin: "2px 0" }}></div>
                                {" "}
                                <div style={{ fontSize: "12px", color: "#3A3D40" }}>
                                  {"Corte de água: "}{v.mt.wc}
                                </div>
                                {" "}
                                <div style={{ fontSize: "12px", color: "#3A3D40" }}>
                                  {"Horas produzindo: "}{v.mt.h}
                                </div>
                                {" "}
                                <div style={{ fontSize: "12px", color: "#3A3D40" }}>
                                  {"Vizinhos (metade central): "}{v.mt.viz}
                                </div>
                                {" "}
                                <div style={{ fontSize: "12px", fontWeight: "600", color: "#C9202D" }}>
                                  {v.mt.flag}
                                </div>
                                {" "}
                              </div>
                              {" "}
                            </>
                          ) : null}
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <aside aria-label="Eventos e legenda" style={{ flex: "0 0 clamp(300px, 22vw, 380px)", minHeight: "0", boxSizing: "border-box", border: "1px solid #E3E5E7", borderRadius: "14px", background: "#F7F7F7", padding: "16px", display: "flex", flexDirection: "column", gap: "12px", overflowY: "auto" }}>
                        <div style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.4px", textTransform: "uppercase", color: "#686B6E" }}>
                          {"Evento selecionado"}<Selo id="calcEvento" />
                        </div>
                          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", alignContent: "flex-start", gap: "4px 8px", flex: "0 0 auto", minHeight: "64px", boxSizing: "border-box", fontSize: "12px", color: "#202020", padding: "10px 12px", borderRadius: "10px", background: "#F7F7F7", border: "1px solid #EDEFF1" }}>
                            {" "}
                            <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", background: v.ev.c, flex: "0 0 8px" }}></span>
                            {" "}
                            <span style={{ color: "#686B6E", fontVariantNumeric: "tabular-nums" }}>
                              {v.ev.d}
                            </span>
                            {" "}
                            <span style={{ flex: "1", minWidth: "0" }}>
                              {v.ev.t}{" "}
                              <b style={{ fontWeight: "600", color: v.ev.noteFg }}>
                                {v.ev.note}
                              </b>
                            </span>
                            {(v.ev.det || []).map((l: string, i: number, ls: string[]) => (
                              <span key={i} style={{ flexBasis: "100%", paddingLeft: "16px", fontSize: "11px", lineHeight: "1.45", fontVariantNumeric: "tabular-nums", color: i === ls.length - 1 ? v.ev.noteFg : "#686B6E", fontWeight: i === ls.length - 1 ? "600" : "400" }}>
                                {l}
                              </span>
                            ))}
                            {" "}
                            <span style={{ flexBasis: "100%", paddingLeft: "16px", fontSize: "11px", color: "#686B6E" }}>
                              {"Fonte: "}{v.ev.src}
                            </span>
                            {" "}
                          </div>
                          {" "}
                        <div style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.4px", textTransform: "uppercase", color: "#686B6E", marginTop: "4px" }}>
                          {"Eventos do período"}
                        </div>
                        <div role="list" style={{ display: "flex", flexDirection: "column", gap: "2px", flex: "0 0 auto" }}>
                          {(v.evList || []).map((e: any, $index: number) => (
                            <button key={$index} role="listitem" className="rv-ev" onClick={e.hov} style={{ display: "flex", alignItems: "baseline", gap: "8px", textAlign: "left", border: "0", borderRadius: "8px", padding: "6px 8px", background: e.bg, fontFamily: "inherit", fontSize: "12px", color: "#202020", cursor: "pointer" }}>
                              <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", background: e.c, flex: "0 0 8px", transform: "translateY(-1px)" }}></span>
                              <span style={{ color: "#686B6E", fontVariantNumeric: "tabular-nums", flex: "0 0 64px" }}>
                                {e.d}
                              </span>
                              <span style={{ flex: "1", minWidth: "0" }}>
                                {e.t}{" "}
                                <b style={{ fontWeight: "600", color: e.noteFg }}>
                                  {e.note}
                                </b>
                              </span>
                              {e.modelo ? <Modelo3D candidatos={e.modelo} alt={"Serviço: " + e.t} style={{ width: "40px", height: "40px", flex: "0 0 40px", alignSelf: "center", borderRadius: "8px", background: "#FFFFFF" }} /> : null}
                            </button>
                          ))}
                        </div>
                        {v.simOn ? (
                          <>
                            {" "}
                            <div aria-hidden="true" style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "11.5px", color: "#686B6E", flex: "0 0 auto", marginTop: "auto", paddingTop: "12px", borderTop: "1px solid #EDEFF1" }}>
                              {" "}
                              <span style={{ fontWeight: "600", color: "#3A3D40" }}>
                                {"Simulação:"}<Selo id="simCenario" />
                              </span>
                              {" "}
                              <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                                <span style={{ width: "14px", height: "2px", background: "#248A3D", display: "block" }}></span>
                                {"se der certo"}
                              </span>
                              {" "}
                              <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                                <span style={{ width: "14px", borderTop: "2px dashed #248A3D", display: "block" }}></span>
                                {"esperado (× chance de sucesso)"}
                              </span>
                              {" "}
                              <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                                <span style={{ width: "10px", height: "8px", background: "rgba(52,199,89,0.3)", display: "block" }}></span>
                                {"faixa pessimista a otimista"}
                              </span>
                              {" "}
                              <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                                <span style={{ width: "6px", height: "8px", background: "#C9202D", opacity: "0.6", display: "block" }}></span>
                                {"sonda no poço"}
                              </span>
                              {" "}
                            </div>
                            {" "}
                          </>
                        ) : null}
                        {" "}
                      </aside>
                      {" "}
                    </div>
                    {" "}
                  </section>
                  {" "}
                </>
              ) : null}
              {" "}
              {v.tabSim ? (
                <>
                  {" "}
                  <div style={{ flex: "1", minHeight: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
                    {" "}
                    <section aria-label="Simulador de intervenções" style={{ flex: "1", minHeight: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
                      {" "}
                      <div style={{ position: "relative", flex: "1", minHeight: "560px" }}>
                        {" "}
                        <div style={{ position: "relative", borderRadius: "14px", overflow: "hidden", background: "#F5F6F8", height: "100%", border: "1px solid #E9EAEE", width: "100%", boxSizing: "border-box" }}>
                          {" "}
                          <div style={{ position: "absolute", top: "14px", left: "14px", zIndex: "5", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "8px", width: "calc(100% - 355px)", justifyContent: "space-between" }}>
                            {" "}
                            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "5px", boxSizing: "border-box", padding: "3px 3px 7px", borderRadius: "10px", background: "rgba(255,255,255,0.9)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,0.8)", boxShadow: "0 4px 14px rgba(0,0,0,0.08)", width: "200px", height: "36px", position: "relative" }}>
                              {" "}
                              <div role="group" aria-label="Momento da simulação" style={{ display: "flex", background: "#EDEFF1", borderRadius: "8px", padding: "2px", gap: "2px" }}>
                                {" "}
                                {(v.phases || []).map((p: any, $index: number) => (
                                  <Fragment key={$index}>
                                    <button onClick={p.pick} aria-pressed={p.on} style={{ border: "0", borderRadius: "6px", height: "24px", padding: "0 12px", fontSize: "12px", fontFamily: "inherit", whiteSpace: "nowrap", color: "#202020", cursor: "pointer", ...css_(p.look) }}>
                                      {p.label}
                                    </button>
                                  </Fragment>
                                ))}
                                {" "}
                              </div>
                              {" "}
                              <span style={{ fontSize: "11px", color: "#686B6E", whiteSpace: "nowrap", padding: "0 7px", width: "210px", paddingLeft: "0px" }}>
                                {v.scn.when}
                              </span>
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div style={{ position: "absolute", zIndex: "6", top: "14px", right: "348px", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                            <button onClick={v.simReset} aria-label="Centralizar a cena" title="Centralizar" style={{ width: "32px", height: "32px", borderRadius: "50%", border: "0.5px solid rgba(0,0,0,0.14)", background: "rgba(255,255,255,0.85)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", boxShadow: "0 1px 3px rgba(0,0,0,0.16)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#3A3D40", padding: "0" }}>
                                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M1.5 5V1.5H5M9 1.5h3.5V5M12.5 9v3.5H9M5 12.5H1.5V9"></path>
                                </svg>
                              </button>
                            <div role="group" aria-label="Zoom da simulação" style={{ display: "flex", flexDirection: "column", width: "32px", borderRadius: "9px", overflow: "hidden", border: "0.5px solid rgba(0,0,0,0.14)", background: "rgba(255,255,255,0.85)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", boxShadow: "0 1px 3px rgba(0,0,0,0.16)" }}>
                              {" "}
                              <button onClick={v.simIn} aria-label="Aproximar" style={{ height: "32px", border: "0", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#3A3D40", padding: "0" }}>
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                                  <path d="M6 1.5v9M1.5 6h9"></path>
                                </svg>
                              </button>
                              {" "}
                              <span aria-hidden="true" style={{ display: "block", height: "1px", margin: "0 7px", background: "rgba(60,60,67,0.18)" }}></span>
                              {" "}
                              <button onClick={v.simOut} aria-label="Afastar" style={{ height: "32px", border: "0", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#3A3D40", padding: "0" }}>
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                                  <path d="M1.5 6h9"></path>
                                </svg>
                              </button>
                              {" "}
                              {" "}
                            </div>
                          </div>
                          {" "}
                          <div style={{ padding: "10px 14px", fontSize: "12.5px", color: "#202020", lineHeight: "1.45", borderBottom: "1px solid #EDEFF1", display: "none" }}>
                            <b style={{ fontWeight: "600" }}>
                              {v.scn.head}
                            </b>
                            {" "}{v.scn.txt}
                          </div>
                          {" "}
                          <ChatIA ctx={"poco"} floating={true} open={v.chatOpen} onOpen={v.openChat} onClose={v.closeChat} well={v.pNome} style={"font-size: 16px; font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", Inter, \"Helvetica Neue\", sans-serif; font-weight: 400; font-style: normal; line-height: normal; letter-spacing: normal; color: rgb(0, 0, 0); text-align: start; text-transform: none; white-space: normal"} />
                          <div onPointerDown={v.simDown} onPointerMove={v.simMove} onPointerUp={v.simUp} onPointerLeave={v.simUp} onWheel={v.simWheel} onDoubleClick={v.simReset} title="Arraste para mover · role para aproximar · dois cliques para centralizar" style={{ position: "absolute", inset: "0", containerType: "size", overflow: "hidden", cursor: v.simCursor, touchAction: "none", userSelect: "none", WebkitUserSelect: "none" }}>
                            {" "}
                            <div style={{ position: "absolute", left: "calc((100% - 348px) / 2 + 166px)", top: "49%", width: v.simW, aspectRatio: "1.6", transform: v.simTf }}>
                              {" "}
                              <CenaMetodo metodo={v.pMetodoK} fase={v.scn.ph} destacar={v.scn.destEq} alt={v.scn.aria + " Ilustração: " + v.pMetodo} />
                              {" "}
                              <div className={v.scn.hk} aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none" }}>
                                <div className="hlv"></div>
                                <div className="hlr"></div>
                              </div>
                              {" "}
                              <svg width="100%" viewBox="0 0 640 330" aria-hidden="true" style={{ display: "none" }}>
                                {" "}
                                <path d={v.g.shadow} fill="#E8E9ED"></path>
                                {" "}
                                <path d={v.g.padL} fill="#EDEFF1"></path>
                                {" "}
                                <path d={v.g.padR} fill="#E1E2E7"></path>
                                {" "}
                                <path d={v.g.resv} fill="#ECE5D6"></path>
                                {" "}
                                <path d={v.g.strata} fill="none" stroke="#FFFFFF" strokeWidth="1"></path>
                                {" "}
                                <path d={v.g.padT} fill="#FFFFFF"></path>
                                {" "}
                                <path d={v.g.edges} fill="none" stroke="#FFFFFF" strokeWidth="1.2"></path>
                                {" "}
                                <path d={v.g.gravel} fill="#DCDDE2"></path>
                                {" "}
                                <text x={v.g.resvX} y={v.g.resvY} fontSize="10" fill="#9A8A66">
                                  {"reservatório · ~820 m"}
                                </text>
                                {" "}
                                <path d={v.g.bore} fill="#FFFFFF" stroke="#C7C9CB" strokeWidth="0.75"></path>
                                {" "}
                                <path d={v.g.fluid} fill="#5AA9E6" opacity={v.scn.fluidOp}></path>
                                {" "}
                                <path d={v.g.rod} stroke="#686B6E" strokeWidth="1" opacity={v.scn.rodOp}></path>
                                {" "}
                                <path d={v.g.pump} fill={v.scn.pumpC}></path>
                                {" "}
                                <path d={v.g.perf} stroke="#C9A85C" strokeWidth="1.2"></path>
                                {" "}
                                <path d={v.g.fLvl} stroke="#2F86D6" strokeDasharray="2 2" opacity={v.scn.fluidOp}></path>
                                {" "}
                                <text x={v.g.qX} y={v.g.qY} fontSize="12" fontWeight="700" fill="#2F86D6">
                                  {v.scn.fluidQ}
                                </text>
                                {" "}
                                <path d={v.g.pipe} fill="none" stroke="#C7C9CB" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"></path>
                                {" "}
                                <path className="mp-anim" d={v.g.pipe} fill="none" stroke="#D9A441" strokeWidth="1.6" strokeDasharray="3 7" style={{ animation: v.scn.flowA, opacity: v.scn.flowOp }}></path>
                                {" "}
                                <path d={v.g.plT} fill="#F4F5F7"></path>
                                <path d={v.g.plL} fill="#E6E7EB"></path>
                                <path d={v.g.plR} fill="#DADBE0"></path>
                                {" "}
                                <path d={v.g.oB} fill="#FFFFFF" stroke="#C7C9CB" strokeWidth="0.75"></path>
                                {" "}
                                <path d={v.g.oLq} fill="#D9A441" opacity="0.9"></path>
                                {" "}
                                <ellipse cx={v.g.oLqX} cy={v.g.oLqY} rx={v.g.oLqRx} ry={v.g.oLqRy} fill="#ECCB85" opacity={v.g.oLqOp}></ellipse>
                                {" "}
                                <path d={v.g.oS} fill="#000000" opacity="0.05"></path>
                                {" "}
                                <ellipse cx={v.g.oX} cy={v.g.oY} rx={v.g.oRx} ry={v.g.oRy} fill="#F7F7F7" stroke="#C7C9CB" strokeWidth="0.75"></ellipse>
                                {" "}
                                <path d={v.g.wB} fill="#FFFFFF" stroke="#C7C9CB" strokeWidth="0.75"></path>
                                {" "}
                                <path d={v.g.wLq} fill="#7FBDEB" opacity="0.9"></path>
                                {" "}
                                <ellipse cx={v.g.wLqX} cy={v.g.wLqY} rx={v.g.wLqRx} ry={v.g.wLqRy} fill="#B5D8F4" opacity={v.g.wLqOp}></ellipse>
                                {" "}
                                <path d={v.g.wS} fill="#000000" opacity="0.05"></path>
                                {" "}
                                <ellipse cx={v.g.wX} cy={v.g.wY} rx={v.g.wRx} ry={v.g.wRy} fill="#F7F7F7" stroke="#C7C9CB" strokeWidth="0.75"></ellipse>
                                {" "}
                                <g opacity={v.scn.pjOp}>
                                  {" "}
                                  <path d={v.g.skT} fill="#FFFFFF"></path>
                                  <path d={v.g.skL} fill="#EDEFF1"></path>
                                  <path d={v.g.skR} fill="#C7C9CB"></path>
                                  {" "}
                                  <path d={v.g.legs} fill="none" stroke="#686B6E" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"></path>
                                  {" "}
                                  <path d={v.g.gbT} fill="#FFFFFF"></path>
                                  <path d={v.g.gbL} fill="#EDEFF1"></path>
                                  <path d={v.g.gbR} fill="#C7C9CB"></path>
                                  {" "}
                                  <path d={v.g.moT} fill="#FFFFFF"></path>
                                  <path d={v.g.moL} fill="#EDEFF1"></path>
                                  <path d={v.g.moR} fill="#C7C9CB"></path>
                                  {" "}
                                  <g className="mp-anim" style={{ transformOrigin: v.g.ckO, transformBox: "view-box", animation: v.scn.crankA }}>
                                    <path d={v.g.crank} stroke="#686B6E" strokeWidth="2.5" strokeLinecap="round"></path>
                                    <circle cx={v.g.cwX} cy={v.g.cwY} r="4.5" fill="#C7C9CB"></circle>
                                  </g>
                                  {" "}
                                  <g className="mp-anim" style={{ transformOrigin: v.g.pvO, transformBox: "view-box", animation: v.scn.beamA }}>
                                    {" "}
                                    <path d={v.g.pitman} stroke="#C7C9CB" strokeWidth="1.6"></path>
                                    {" "}
                                    <path d={v.g.beam} stroke="#202020" strokeWidth="4" strokeLinecap="round"></path>
                                    {" "}
                                    <path d={v.g.horse} fill="#202020"></path>
                                    {" "}
                                    <circle cx={v.g.pvX} cy={v.g.pvY} r="2.6" fill="#FFFFFF" stroke="#202020" strokeWidth="1.6"></circle>
                                    {" "}
                                  </g>
                                  {" "}
                                  <g className="mp-anim" style={{ transformBox: "view-box", animation: v.scn.rodA }}>
                                    <path d={v.g.prod} stroke="#3A3D40" strokeWidth="1.4"></path>
                                  </g>
                                  {" "}
                                </g>
                                {" "}
                                <path d={v.g.whT} fill="#FFFFFF"></path>
                                <path d={v.g.whL} fill="#E3E5E7"></path>
                                <path d={v.g.whR} fill="#C7C9CB"></path>
                                {" "}
                                <path d={v.g.cpT} fill="#FFFFFF"></path>
                                <path d={v.g.cpL} fill="#E3E5E7"></path>
                                <path d={v.g.cpR} fill="#C7C9CB"></path>
                                {" "}
                                <g opacity={v.scn.rigOp}>
                                  {" "}
                                  <path d={v.g.rig} fill="none" stroke="#686B6E" strokeWidth="1.1" strokeLinejoin="round"></path>
                                  {" "}
                                  <path d={v.g.hook} stroke="#C9202D" strokeWidth="1.2" strokeDasharray="3 2"></path>
                                  {" "}
                                  <path d={v.g.crT} fill="#FFB340"></path>
                                  <path d={v.g.crL} fill="#C9202D"></path>
                                  <path d={v.g.crR} fill="#E07F00"></path>
                                  {" "}
                                </g>
                                {" "}
                                <path d={v.scn.hlL} fill={v.scn.hlC} fillOpacity="0.10" stroke={v.scn.hlC} strokeOpacity="0.75" strokeWidth="1" strokeLinejoin="round"></path>
                                {" "}
                                <path d={v.scn.hlR} fill={v.scn.hlC} fillOpacity="0.14" stroke={v.scn.hlC} strokeOpacity="0.75" strokeWidth="1" strokeLinejoin="round"></path>
                                {" "}
                                <path d={v.scn.hlT} fill={v.scn.hlC} fillOpacity="0.06" stroke={v.scn.hlC} strokeOpacity="0.75" strokeWidth="1" strokeLinejoin="round"></path>
                                {" "}
                              </svg>
                              {" "}
                              {(v.scn.marks || []).map((m: any, $index: number) => (
                                <Fragment key={$index}>
                                  {" "}
                                  <button onMouseEnter={m.pick} onFocus={m.pick} onClick={m.pick} aria-label={m.aria} aria-pressed={m.on} style={{ display: "none", position: "absolute", left: m.left, top: m.top, transform: "translate(-50%,-50%)", width: m.sz, height: m.sz, borderRadius: "50%", boxSizing: "border-box", border: m.border, background: m.bg, padding: "0", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.18)" }}>
                                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: m.dot }}></span>
                                  </button>
                                  {" "}
                                </Fragment>
                              ))}
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div style={{ position: "absolute", left: "14px", bottom: "14px", zIndex: "5", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "8px", maxWidth: "calc(100% - 380px)", pointerEvents: "none" }}>
                            {" "}
                            {v.scn.comp ? (
                              <figure className="fade" key={v.scn.comp.nome + v.scn.tip.label} aria-label={"Componente: " + v.scn.comp.nome} style={{ margin: "0", width: "clamp(170px, 15vw, 230px)", padding: "8px 8px 6px", boxSizing: "border-box", borderRadius: "12px", background: "rgba(255,255,255,0.92)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", boxShadow: "0 6px 20px rgba(0,0,0,0.10)", display: "flex", flexDirection: "column", gap: "4px" }}>
                                <Modelo3D candidatos={v.scn.comp.candidatos} alt={"Componente em detalhe: " + v.scn.comp.nome} style={{ width: "100%", height: "auto", aspectRatio: "1", borderRadius: "8px", background: "#F7F7F7" }} />
                                <figcaption style={{ fontSize: "11px", color: "#686B6E", lineHeight: "1.3" }}>
                                  <b style={{ color: "#202020", fontWeight: "600" }}>{v.scn.comp.nome}</b>{" · em vermelho, onde a leitura é medida"}
                                </figcaption>
                              </figure>
                            ) : null}
                            <div role="status" style={{ background: "#202020", color: "#FFFFFF", borderRadius: "9px", padding: "7px 10px", boxShadow: "0 6px 18px rgba(0,0,0,0.22)", display: "flex", flexDirection: "column", gap: "2px", minWidth: "150px", maxWidth: "230px" }}>
                              {" "}
                              <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11px", color: "#C7C9CB" }}>
                                <span style={{ flex: "1", whiteSpace: "nowrap" }}>
                                  {v.scn.tip.label}
                                </span>
                                <span style={{ fontSize: "10px", fontWeight: "600", borderRadius: "4px", padding: "0 5px", background: "rgba(255,255,255,0.14)", color: "#FFFFFF" }}>
                                  {v.scn.tip.chip}
                                </span>
                              </span>
                              {" "}
                              <span style={{ fontSize: "14px", fontWeight: "600", fontVariantNumeric: "tabular-nums" }}>
                                {v.scn.tip.val}
                              </span>
                              {" "}
                              <span style={{ fontSize: "11px", color: "#C7C9CB" }}>
                                {v.scn.tip.sub}
                              </span>
                              {" "}
                            </div>
                            {" "}
                            <div role="group" aria-label="Leituras do poço" style={{ pointerEvents: "auto", display: "flex", flexWrap: "wrap", gap: "6px", padding: "6px", borderRadius: "12px", background: "rgba(255,255,255,0.82)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", boxShadow: "0 6px 20px rgba(0,0,0,0.08)", alignItems: "center" }}>
                              {" "}
                              {(v.scn.marks || []).map((m: any, $index: number) => (
                                <Fragment key={$index}>
                                  <button onClick={m.pick} onMouseEnter={m.pick} aria-pressed={m.on} style={{ display: "flex", alignItems: "center", gap: "6px", border: `1px solid ${s_(m.chipBd)}`, background: m.chipBg, color: m.chipFg, borderRadius: "999px", padding: "3px 10px 3px 8px", fontSize: "12px", cursor: "pointer" }}>
                                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: m.dot }}></span>
                                    {m.short}{" "}
                                    <b style={{ fontWeight: "600", fontVariantNumeric: "tabular-nums" }}>
                                      {m.val}
                                    </b>
                                  </button>
                                </Fragment>
                              ))}
                              <Selo id="simScada" />
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div aria-hidden="true" style={{ display: "none", flexWrap: "wrap", alignItems: "center", gap: "6px 12px", padding: "8px 12px", borderTop: "1px solid #EDEFF1", fontSize: "11px", color: "#686B6E" }}>
                            {" "}
                            <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                              <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#D9A441", display: "block" }}></span>
                              {"óleo"}
                            </span>
                            {" "}
                            <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                              <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#7FBDEB", display: "block" }}></span>
                              {"água e fluido no poço"}
                            </span>
                            {" "}
                            <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                              <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#C9202D", display: "block" }}></span>
                              {"sonda"}
                            </span>
                            {" "}
                            <span style={{ width: "1px", height: "12px", background: "#E3E5E7" }}></span>
                            {" "}
                            <span style={{ fontSize: "10px", fontWeight: "600", borderRadius: "4px", padding: "0 4px", background: "rgba(10,100,214,0.10)", color: "#202020" }}>
                              {"ANP"}
                            </span>
                            <span>
                              {"mensal"}
                            </span>
                            {" "}
                            <span style={{ fontSize: "10px", fontWeight: "600", borderRadius: "4px", padding: "0 4px", background: "#FFF1DC", color: "#8A4B00" }}>
                              {"SCADA"}
                            </span>
                            <span>
                              {"a cada 15 min"}
                            </span>
                            {" "}
                            <span style={{ fontSize: "10px", fontWeight: "600", borderRadius: "4px", padding: "0 4px", background: "rgba(88,86,214,0.12)", color: "#3634A3" }}>
                              {"Simulado"}
                            </span>
                            {" "}
                            <span style={{ marginLeft: "auto", fontWeight: "600", color: v.scn.coverC }}>
                              {v.scn.cover}
                            </span>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                        <div style={{ position: "absolute", top: "14px", right: "14px", bottom: "14px", width: "320px", zIndex: "6", display: "flex", flexDirection: "column", gap: "10px", overflowY: "auto", overflowX: "hidden" }}>
                          {" "}
                          <div style={{ display: "flex", alignItems: "center", gap: "8px", height: "36px", boxSizing: "border-box", padding: "3px 3px 3px 12px", borderRadius: "10px", background: "rgba(255,255,255,0.9)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,0.8)", boxShadow: "0 4px 14px rgba(0,0,0,0.08)" }}>
                            {" "}
                            <span style={{ fontSize: "11.5px", color: "#686B6E", whiteSpace: "nowrap" }}>
                              {"Dados"}
                            </span>
                            {" "}
                            <div role="group" aria-label="Dados usados" style={{ display: "flex", background: "#EDEFF1", borderRadius: "8px", padding: "2px", gap: "2px" }}>
                              {" "}
                              {(v.srcModes || []).map((p: any, $index: number) => (
                                <Fragment key={$index}>
                                  <button onClick={p.pick} aria-pressed={p.on} style={{ border: "0", borderRadius: "6px", height: "24px", padding: "0 10px", fontSize: "12px", fontFamily: "inherit", whiteSpace: "nowrap", color: "#202020", cursor: "pointer", ...css_(p.look) }}>
                                    {p.label}
                                  </button>
                                </Fragment>
                              ))}
                              {" "}
                            </div>
                            {" "}
                          </div>
                          <div style={{ border: "1px solid rgba(255,255,255,0.8)", borderRadius: "14px", overflow: "hidden", background: "rgba(255,255,255,0.86)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", boxShadow: "0 8px 24px rgba(0,0,0,0.08)", flex: "0 0 auto" }}>
                            {" "}
                            <div style={{ padding: "10px 14px", borderBottom: "1px solid rgba(0,0,0,0.06)", display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "8px" }}>
                              <span style={{ fontWeight: "600" }}>
                                {"Intervenções"}<Selo id="simOpcoes" />
                              </span>
                              <span style={{ fontSize: "11px", color: "#686B6E" }}>
                                {"passe o mouse para comparar"}
                              </span>
                            </div>
                            {" "}
                            <div style={{ display: "flex", flexDirection: "column", padding: "6px", gap: "2px" }}>
                              {" "}
                              {(v.options || []).map((o: any, $index: number) => (
                                <Fragment key={$index}>
                                  {" "}
                                  <button onClick={o.pick} onMouseEnter={o.hov} onMouseLeave={o.unhov} onFocus={o.hov} onBlur={o.unhov} aria-pressed={o.on} style={{ display: "flex", gap: "10px", alignItems: "flex-start", textAlign: "left", border: o.border, background: o.bg, borderRadius: "8px", padding: "10px", cursor: "pointer", color: "#202020" }}>
                                    {" "}
                                    <span aria-hidden="true" style={{ flex: "0 0 16px", width: "16px", height: "16px", borderRadius: "50%", boxSizing: "border-box", border: `1.5px solid ${s_(o.ring)}`, display: "flex", alignItems: "center", justifyContent: "center", marginTop: "1px" }}>
                                      <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: o.ring, opacity: o.dotOp }}></span>
                                    </span>
                                    {" "}
                                    <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "3px" }}>
                                      <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                        <span style={{ fontWeight: "600" }}>
                                          <span style={{ whiteSpaceCollapse: "collapse", fontFamily: "inherit" }}>
                                            <span style={{ fontSize: "14px", textWrapMode: "nowrap" }}>
                                              {o.name}
                                            </span>
                                          </span>
                                        </span>
                                        <span style={{ display: o.tagD, fontSize: "10px", fontWeight: "600", color: "#1e8e3e", borderRadius: "999px", padding: "1px 6px", marginLeft: "auto", whiteSpace: "nowrap", backgroundColor: "transparent", opacity: "1", backgroundImage: "none" }}>
                                          {o.tag}
                                        </span>
                                      </span>
                                      {" "}
                                      <span style={{ fontSize: "12px", color: "#686B6E", fontVariantNumeric: "tabular-nums" }}>
                                        <b style={{ fontWeight: "600", color: "#1E6B30" }}>
                                          {o.gain}
                                        </b>
                                        {" bbl/dia · US$ "}{o.costK}{" mil · "}{o.days}{" dias"}
                                        <br />
                                      </span>
                                      {" "}
                                    </span>
                                    {" "}
                                  </button>
                                  {" "}
                                </Fragment>
                              ))}
                              {" "}
                              {v.showAdd ? (
                                <>
                                  {" "}
                                  <button onClick={v.addCustom} style={{ display: "flex", alignItems: "center", gap: "8px", border: "1px dashed #C7C9CB", background: "#F7F7F7", borderRadius: "8px", padding: "9px 10px", marginTop: "4px", cursor: "pointer", color: "#3A3D40", fontSize: "13px", fontWeight: "500", textAlign: "left" }}>
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                                      <path d="M8 3v10M3 8h10"></path>
                                    </svg>
                                    {"Registrar seu plano de intervenção"}
                                  </button>
                                  {" "}
                                </>
                              ) : null}
                              {" "}
                              {v.customOn ? (
                                <>
                                  {" "}
                                  <div style={{ margin: "4px 2px 2px", border: "1px solid #E3E5E7", borderRadius: "8px", padding: "10px", display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "8px", background: "#F7F7F7" }}>
                                    {" "}
                                    <label style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: "4px", fontSize: "12px", color: "#686B6E" }}>
                                      {"Nome do plano"}
                                      <input value={v.cName} onChange={v.onCName} placeholder="Estimulação ácida" style={{ border: "1px solid #C7C9CB", borderRadius: "6px", padding: "5px 8px", fontSize: "13px", color: "#202020" }} />
                                    </label>
                                    {" "}
                                    <label style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "12px", color: "#686B6E" }}>
                                      {"Ganho (bbl/dia)"}
                                      <input type="number" step="0.1" value={v.cG} onChange={v.onCG} style={{ border: "1px solid #C7C9CB", borderRadius: "6px", padding: "5px 8px", fontSize: "13px", textAlign: "right" }} />
                                    </label>
                                    {" "}
                                    <label style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "12px", color: "#686B6E" }}>
                                      {"Chance (%)"}
                                      <input type="number" value={v.cP} onChange={v.onCP} style={{ border: "1px solid #C7C9CB", borderRadius: "6px", padding: "5px 8px", fontSize: "13px", textAlign: "right" }} />
                                    </label>
                                    {" "}
                                    <label style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "12px", color: "#686B6E" }}>
                                      {"Custo (US$)"}
                                      <input type="number" value={v.cCost} onChange={v.onCCost} style={{ border: "1px solid #C7C9CB", borderRadius: "6px", padding: "5px 8px", fontSize: "13px", textAlign: "right" }} />
                                    </label>
                                    {" "}
                                    <label style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "12px", color: "#686B6E" }}>
                                      {"Dias de sonda"}
                                      <input type="number" value={v.cDays} onChange={v.onCDays} style={{ border: "1px solid #C7C9CB", borderRadius: "6px", padding: "5px 8px", fontSize: "13px", textAlign: "right" }} />
                                    </label>
                                    {" "}
                                    <button onClick={v.removeCustom} style={{ gridColumn: "1 / -1", justifySelf: "start", border: "0", background: "transparent", color: "#C9202D", fontSize: "12px", padding: "2px 0", cursor: "pointer" }}>
                                      {"Remover plano"}
                                    </button>
                                    {" "}
                                  </div>
                                  {" "}
                                </>
                              ) : null}
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div style={{ border: "1px solid rgba(255,255,255,0.8)", borderRadius: "14px", padding: "12px 14px", display: "flex", flexDirection: "column", gap: "12px", background: "rgba(255,255,255,0.86)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", boxShadow: "0 8px 24px rgba(0,0,0,0.08)", flex: "0 0 auto" }}>
                            {" "}
                            <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                              <span style={{ fontWeight: "600" }}>
                                {"Resultado Esperado"}<Selo id="iaResultado" />
                              </span>
                              {v.simIsPreview ? (
                                <>
                                  <span style={{ fontSize: "10px", fontWeight: "600", color: "#3A3D40", background: "#EDEFF1", borderRadius: "999px", padding: "1px 7px" }}>
                                    {"Pré-visualização"}
                                  </span>
                                </>
                              ) : null}
                            </div>
                            {" "}
                            <div role="group" aria-label="Resultado esperado" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", border: "1px solid #EDEFF1", borderRadius: "10px", overflow: "hidden", background: "#FFFFFF" }}>
                              {" "}
                              <div style={{ padding: "9px 10px", display: "flex", flexDirection: "column", gap: "5px", minWidth: "0", borderRight: "1px solid #EDEFF1", borderBottom: "1px solid #EDEFF1" }}>
                                <span style={{ fontSize: "10.5px", lineHeight: "1.25", color: "#686B6E", minHeight: "26px" }}>
                                  {"Ganho de produção"}
                                </span>
                                <span style={{ fontSize: "13.5px", fontWeight: "600", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.1px", lineHeight: "1.2", color: "#1E8E3E", width: "78px" }}>
                                  {v.kGain}
                                </span>
                              </div>
                              {" "}
                              <div style={{ padding: "9px 10px", display: "flex", flexDirection: "column", gap: "5px", minWidth: "0", borderRight: "1px solid #EDEFF1", borderBottom: "1px solid #EDEFF1" }}>
                                <span style={{ fontSize: "10.5px", lineHeight: "1.25", color: "#686B6E", minHeight: "26px" }}>
                                  {"Óleo a mais em 12 meses"}
                                </span>
                                <span style={{ fontSize: "13.5px", fontWeight: "600", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.1px", lineHeight: "1.2" }}>
                                  {v.kBbl}{" "}
                                  <span style={{ fontSize: "11px", fontWeight: "400", color: "#686B6E" }}>
                                    {"bbl"}
                                  </span>
                                </span>
                              </div>
                              {" "}
                              <div style={{ padding: "9px 10px", display: "flex", flexDirection: "column", gap: "5px", minWidth: "0", borderBottom: "1px solid #EDEFF1" }}>
                                <span style={{ fontSize: "10.5px", lineHeight: "1.25", color: "#686B6E", minHeight: "26px" }}>
                                  {"Chance de sucesso"}
                                </span>
                                <span style={{ fontSize: "13.5px", fontWeight: "600", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.1px", lineHeight: "1.2" }}>
                                  {v.kRate}
                                </span>
                              </div>
                              {" "}
                              <div style={{ padding: "9px 10px", display: "flex", flexDirection: "column", gap: "5px", minWidth: "0", borderRight: "1px solid #EDEFF1" }}>
                                <span style={{ fontSize: "10.5px", lineHeight: "1.25", color: "#686B6E", minHeight: "26px" }}>
                                  {"Se paga em"}
                                </span>
                                <span style={{ fontSize: "13.5px", fontWeight: "600", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.1px", lineHeight: "1.2" }}>
                                  {v.kPay}
                                </span>
                              </div>
                              {" "}
                              <div style={{ padding: "9px 10px", display: "flex", flexDirection: "column", gap: "5px", minWidth: "0", borderRight: "1px solid #EDEFF1" }}>
                                <span style={{ fontSize: "10.5px", lineHeight: "1.25", color: "#686B6E", minHeight: "26px" }}>
                                  {"Saldo em 12 meses"}
                                </span>
                                <span style={{ fontSize: "13.5px", fontWeight: "600", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.1px", lineHeight: "1.2", color: v.kValueCor, width: "79px" }}>
                                  {v.kValue}
                                </span>
                              </div>
                              {" "}
                              <div style={{ padding: "9px 10px", display: "flex", flexDirection: "column", gap: "5px", minWidth: "0" }}>
                                <span style={{ fontSize: "10.5px", lineHeight: "1.25", color: "#686B6E", minHeight: "26px" }}>
                                  {"Poço parado"}
                                </span>
                                <span style={{ fontSize: "13.5px", fontWeight: "600", fontVariantNumeric: "tabular-nums", letterSpacing: "-0.1px", lineHeight: "1.2", color: "#C9202D" }}>
                                  {v.kDays}{" dias"}
                                </span>
                              </div>
                              {" "}
                            </div>
                            {" "}
                            <div style={{ background: "#F7F7F7", borderRadius: "10px", padding: "10px 12px", fontSize: "12px", lineHeight: "1.5", color: "#3A3D40", display: "none" }}>
                              <b style={{ fontWeight: "600", color: "#202020" }}>
                                {v.resName}{":"}
                              </b>
                              {" chance de "}{v.kRate}{" "}{v.kCases}{". A sonda fica "}{v.kDays}{" dias no poço e o custo se paga em "}{v.kPay}{", contando a parada."}
                            </div>
                            {" "}
                            <div style={{ display: "none", flexDirection: "column", gap: "4px", borderTop: "1px solid #EDEFF1", paddingTop: "10px" }}>
                              {" "}
                              <div style={{ fontSize: "11px", color: "#686B6E" }}>
                                {"Próximos 12 meses · cenário esperado"}
                              </div>
                              {" "}
                              <div role="img" aria-label={`Linha do tempo: ${s_(v.kDays)} dias de sonda, depois pagando o custo, ${s_(v.tl.payTxt)}`} style={{ display: "flex", height: "12px", borderRadius: "3px", overflow: "hidden", background: "#EDEFF1" }}>
                                <span style={{ width: v.tl.sW, background: "#C9202D" }}></span>
                                <span style={{ width: v.tl.pW, background: "#F7C1C1" }}></span>
                                <span style={{ width: v.tl.lW, background: "#A8D98A" }}></span>
                              </div>
                              {" "}
                              <div style={{ position: "relative", height: "14px", fontSize: "11px", fontWeight: "600", color: "#202020" }}>
                                <span style={{ position: "absolute", left: v.tl.payL, transform: v.tl.payT, whiteSpace: "nowrap" }}>
                                  {v.tl.payTxt}
                                </span>
                              </div>
                              {" "}
                              <div aria-hidden="true" style={{ display: "flex", flexWrap: "wrap", gap: "4px 10px", fontSize: "11px", color: "#686B6E" }}>
                                <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                                  <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#C9202D", display: "block" }}></span>
                                  {"sonda"}
                                </span>
                                <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                                  <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#F7C1C1", display: "block" }}></span>
                                  {"pagando o custo"}
                                </span>
                                <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                                  <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#A8D98A", display: "block" }}></span>
                                  {"lucro"}
                                </span>
                                <span style={{ marginLeft: "auto" }}>
                                  {v.simJanela}
                                </span>
                              </div>
                              {" "}
                            </div>
                            {" "}
                          </div>
                          <div data-dc-group="" style={{ boxSizing: "border-box", display: "flex", flexDirection: "row", gap: "10px", alignItems: "normal", width: "318px", height: "33px", justifyContent: "center" }}>
                            <Link title="Voltar à fila sem abrir intervenção" style={{ display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", border: "1px solid #C7C9CB", borderRadius: "7px", padding: "5px 12px", fontSize: "12px", color: "#ffffff", background: "#C9202D", width: "82px", textDecoration: "none" }} to="/ranking">
                              {"Dispensar"}
                            </Link>
                            <Link title="Enviar para aprovação no Acompanhamento" style={{ display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", border: "1px solid #C7C9CB", borderRadius: "7px", padding: "5px 12px", fontSize: "12px", color: "#ffffff", background: "#1e8e3e", width: "81px", textDecoration: "none" }} to="/acompanhamento">
                              {"Aceitar"}
                            </Link>
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </section>
                    {" "}
                    {v.howOpen ? (
                      <>
                        {" "}
                        <div onClick={v.closeHow} style={{ position: "fixed", inset: "0", zIndex: "1000", background: "rgba(0,0,0,0.28)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
                          {" "}
                          <div role="dialog" aria-modal="true" aria-label="Como a simulação é feita" onClick={v.stopHow} style={{ width: "min(440px,100%)", boxSizing: "border-box", background: "#FFFFFF", borderRadius: "14px", boxShadow: "0 24px 60px rgba(0,0,0,0.25)", padding: "18px 20px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                            {" "}
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                              <span style={{ fontSize: "16px", fontWeight: "700" }}>
                                {"Como a simulação é feita"}
                              </span>
                              <button type="button" onClick={v.closeHow} aria-label="Fechar" style={{ width: "26px", height: "26px", border: "0", borderRadius: "50%", background: "#EDEFF1", color: "#3A3D40", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: "0" }}>
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                                  <path d="M1.5 1.5l7 7M8.5 1.5l-7 7"></path>
                                </svg>
                              </button>
                            </div>
                            {" "}
                            <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                              {" "}
                              <li style={{ display: "flex", gap: "8px", fontSize: "13px", lineHeight: "1.45", color: "#3A3D40" }}>
                                <span aria-hidden="true" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#C7C9CB", flex: "0 0 5px", marginTop: "7px" }}></span>
                                <span>
                                  <b style={{ fontWeight: "600", color: "#202020" }}>
                                    {"Retomada:"}
                                  </b>
                                  {" a produção volta ao ganho esperado depois dos dias de sonda."}
                                </span>
                              </li>
                              {" "}
                              <li style={{ display: "flex", gap: "8px", fontSize: "13px", lineHeight: "1.45", color: "#3A3D40" }}>
                                <span aria-hidden="true" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#C7C9CB", flex: "0 0 5px", marginTop: "7px" }}></span>
                                <span>
                                  <b style={{ fontWeight: "600", color: "#202020" }}>
                                    {"Declínio:"}
                                  </b>
                                  {" cai 19,5% ao ano, como a curva de Arps."}
                                </span>
                              </li>
                              {" "}
                              <li style={{ display: "flex", gap: "8px", fontSize: "13px", lineHeight: "1.45", color: "#3A3D40" }}>
                                <span aria-hidden="true" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#C7C9CB", flex: "0 0 5px", marginTop: "7px" }}></span>
                                <span>
                                  <b style={{ fontWeight: "600", color: "#202020" }}>
                                    {"Faixa:"}
                                  </b>
                                  {" de 75% a 115% do ganho."}
                                </span>
                              </li>
                              {" "}
                              <li style={{ display: "flex", gap: "8px", fontSize: "13px", lineHeight: "1.45", color: "#3A3D40" }}>
                                <span aria-hidden="true" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#C7C9CB", flex: "0 0 5px", marginTop: "7px" }}></span>
                                <span>
                                  <b style={{ fontWeight: "600", color: "#202020" }}>
                                    {"Cenário esperado:"}
                                  </b>
                                  {" produção multiplicada pela chance de sucesso."}
                                </span>
                              </li>
                              {" "}
                              <li style={{ display: "flex", gap: "8px", fontSize: "13px", lineHeight: "1.45", color: "#3A3D40" }}>
                                <span aria-hidden="true" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#C7C9CB", flex: "0 0 5px", marginTop: "7px" }}></span>
                                <span>
                                  <b style={{ fontWeight: "600", color: "#202020" }}>
                                    {"Fonte:"}
                                  </b>
                                  {" custo, dias e chance são a mediana das intervenções do mesmo tipo nos relatórios SOP da operadora (dados fictícios)."}
                                </span>
                              </li>
                              {" "}
                            </ul>
                            {" "}
                            <button type="button" onClick={v.closeHow} style={{ alignSelf: "flex-end", height: "30px", padding: "0 16px", border: "0", borderRadius: "7px", background: "#202020", color: "#FFFFFF", fontSize: "13px", fontWeight: "500", fontFamily: "inherit", cursor: "pointer" }}>
                              {"Entendi"}
                            </button>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </>
                    ) : null}
                    {" "}
                  </div>
                  {" "}
                </>
              ) : null}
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

const CHAVE_POCO = 'rv-ultimo-poco';
const lerUltimo = () => { try { return localStorage.getItem(CHAVE_POCO) || ''; } catch { return ''; } };

function Aviso({ children, cor = '#686B6E' }) {
  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '-apple-system, BlinkMacSystemFont, "Inter", "Helvetica Neue", sans-serif', fontSize: '13px', color: cor }}>
      {children}
    </div>
  );
}

function FichaReal({ nome, rk }) {
  const f = useFichaANP(nome);
  const linha = rk.linhas.find((l) => l.name === nome);
  const pos = linha ? linha.pos : null;
  const serie = f.serie.data;
  const chaveCurvas = JSON.stringify(f.curvasAntes);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const real = useMemo(() => (serie ? montarFicha(nome, serie, linha, pos, f.curvasAntes) : null), [nome, serie, linha, pos, chaveCurvas]);
  // Guarda só poços que existem na ANP, para o atalho "Ficha do poço" não cair num nome inválido.
  useEffect(() => { if (real) try { localStorage.setItem(CHAVE_POCO, nome); } catch { /* sem armazenamento */ } }, [nome, real]);
  if (!real) {
    if (f.erro) return <Aviso cor="#C9202D">{'Não foi possível consultar a ANP agora. Recarregue a página em instantes.'}</Aviso>;
    if (f.carregando) return <Aviso>{'Buscando ' + nome + ' na ANP…'}</Aviso>;
    return (
      <Aviso>
        {'Sem produção registrada na ANP para ' + nome + '.'}
        <Link to="/ranking" style={{ color: '#C9202D', marginLeft: '8px' }}>{'Voltar ao ranking'}</Link>
      </Aviso>
    );
  }
  const origem = origemANP({ temDado: true, atualizadoEm: f.atualizadoEm, atualizando: f.atualizando, falhou: f.falhou });
  return <WellPage key={nome} poco={real.poco} real={real} origem={origem} />;
}

/** Ficha real da ANP. Endereços dos poços de exemplo levam ao último poço real aberto ou ao 1º da fila. */
export default function WellRoute() {
  const { id } = useParams();
  const op = useOperadora();
  const rk = useRankingANP(op);
  if (pocoPorSlug(id)) {
    const alvo = lerUltimo() || (rk.linhas[0] && rk.linhas[0].name);
    if (!alvo) return <Aviso>{'Montando a fila de ' + op + ' com a produção da ANP…'}</Aviso>;
    return <Navigate to={'/pocos/' + encodeURIComponent(alvo)} replace />;
  }
  return <FichaReal nome={id} rk={rk} />;
}
