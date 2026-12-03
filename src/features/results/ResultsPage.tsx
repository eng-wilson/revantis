// @ts-nocheck
/* Gerado a partir do protótipo (canvas "Maple", Resultado.dc.html) e ajustado à mão.
   O template e a lógica seguem o protótipo à risca para manter a paridade visual. */
import { Link } from 'react-router-dom';
import { Selo } from '../../app/Selo';
import { DCLogic } from '../../app/dc';
import { mesCurto, useCasosANP, useOperadora } from '../../data/anp';
import PainelCasosANP from './CasosANP';
import { origemANP } from '../../data/anpCache';

/* Paleta Revantis: Red #C9202D, Carbon #202020, Steel #686B6E, Concrete #C7C9CB, Clay #EDEFF1, Mineral White #F7F7F7 */


const css = "body{margin:0;font-family:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"Inter\",\"Helvetica Neue\",sans-serif;-webkit-font-smoothing:antialiased}\na{color:#2C2C2E;text-decoration:none}a:hover{color:#000000}\nbutton,input{font-family:inherit}\n.cl button>span:first-child{display:flex;flex-direction:column;line-height:1.35;white-space:nowrap}.cl button>span:first-child>span:last-child{font-size:12px}.evid summary::-webkit-details-marker{display:none}.evid[open] .evid-l{display:none}.fade{animation:rvFade .2s ease-out}@keyframes rvFade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}.kpis>div{background:#F7F7F9;border-radius:12px;padding:14px}\n.kpis>div>div:nth-child(2){font-size:26px!important;font-weight:700!important;letter-spacing:-0.5px;line-height:1.15}\n.kpis>div:nth-child(2)>div:nth-child(2){color:#217A43}\n.bars [role=img]{height:8px!important;background:#EDEDF0!important;border-radius:4px!important;overflow:hidden}\n.bars [role=img]>div{height:8px!important;background:#217A43!important;border-radius:4px!important}\n*{scrollbar-width:thin;scrollbar-color:rgba(60,60,67,0.22) transparent}*::-webkit-scrollbar{width:8px;height:8px}*::-webkit-scrollbar-track,*::-webkit-scrollbar-corner{background:transparent}*::-webkit-scrollbar-thumb{background:rgba(60,60,67,0.2);border-radius:999px;border:2px solid transparent;background-clip:content-box}*::-webkit-scrollbar-thumb:hover{background:rgba(60,60,67,0.38);background-clip:content-box}\nh1{font-size:24px!important;font-weight:600!important;letter-spacing:-0.2px!important}h1::after{content:\"\";display:block;width:28px;height:3px;border-radius:2px;background:#C9202D;margin-top:8px}[style*=\"color:#1E8E3E\" i],[style*=\"color: #1E8E3E\" i],[style*=\"color: rgb(30, 142, 62)\"],[style*=\"color:#1E6B30\" i],[style*=\"color: #1E6B30\" i],[style*=\"color: rgb(30, 107, 48)\"],[style*=\"color:#248A3D\" i],[style*=\"color: #248A3D\" i],[style*=\"color: rgb(36, 138, 61)\"]{color:#217A43!important}[style*=\"color:#A1261B\" i],[style*=\"color: #A1261B\" i],[style*=\"color: rgb(161, 38, 27)\"],[style*=\"color:#B3261E\" i],[style*=\"color: #B3261E\" i],[style*=\"color: rgb(179, 38, 30)\"],[style*=\"color:#D70015\" i],[style*=\"color: #D70015\" i],[style*=\"color: rgb(215, 0, 21)\"],[style*=\"color:#C4261D\" i],[style*=\"color: #C4261D\" i],[style*=\"color: rgb(196, 38, 29)\"]{color:#C9202D!important}[style*=\"color:#8A4B00\" i],[style*=\"color: #8A4B00\" i],[style*=\"color: rgb(138, 75, 0)\"],[style*=\"color:#B25E00\" i],[style*=\"color: #B25E00\" i],[style*=\"color: rgb(178, 94, 0)\"]{color:#A15C08!important}[style*=\"color:#0A64D6\" i],[style*=\"color: #0A64D6\" i],[style*=\"color: rgb(10, 100, 214)\"],[style*=\"color:#0A4FA8\" i],[style*=\"color: #0A4FA8\" i],[style*=\"color: rgb(10, 79, 168)\"]{color:#202020!important}[style*=\"color:#5856D6\" i],[style*=\"color: #5856D6\" i],[style*=\"color: rgb(88, 86, 214)\"],[style*=\"color:#3634A3\" i],[style*=\"color: #3634A3\" i],[style*=\"color: rgb(54, 52, 163)\"]{color:#6255B8!important}";

class ResultsPage extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 1, per: 'p12', tab: 'c', more: false, how: false }; }
  renderVals() {
    const accent = this.props.accent ?? '#202020';
    const st = this.state || {};
    const per = st.per || 'p12', tab = st.tab || 'c', more = !!st.more, how = !!st.how;
    const anp = this.props.anp || { carregando: true, casos: [], ultimoMes: '' };
    const op = this.props.op || '';
    const cs = anp.casos || [];
    const n = cs.length;
    const pronto = n > 0 && !anp.carregando;
    const pc = (k) => (n ? Math.round((k / n) * 100) + '%' : '…');
    const nRes = cs.filter((c) => c.res).length, nPag = cs.filter((c) => c.pagou === true).length, nRep = cs.filter((c) => c.rep).length;
    const nObs = cs.filter((c) => c.mesesObs < 12).length;
    const meses = cs.map((c) => c.mesIni).sort();
    const SH = '0 1px 2px rgba(0,0,0,0.12)';
    const go = (k) => () => this.setState({ tab: k });
    const tabs = [{ k: 'c', label: 'Casos' }, { k: 'b', label: 'Por campo' }, { k: 'r', label: 'Confiança do ranking' }].map((t) => ({ ...t, on: tab === t.k, go: go(t.k) }));
    const kpis = [
      { label: 'Resolveram o problema', selo: 'calcSucesso', big: pc(nRes), sub: n ? nRes + ' de ' + n : '', c: '#217A43' },
      { label: 'Já se pagaram', selo: 'calcCusto', big: pc(nPag), sub: n ? nPag + ' de ' + n : '', c: '#202020' },
      { label: 'Voltaram à sonda em 12 meses', big: pc(nRep), sub: n ? nRep + ' de ' + n : '', c: '#202020' }
    ];
    const porCampo = new Map();
    for (const c of cs) { const g = porCampo.get(c.campo) || [0, 0]; g[1]++; if (c.res) g[0]++; porCampo.set(c.campo, g); }
    const bars = [...porCampo.entries()].sort((a, b) => b[1][1] - a[1][1] || b[1][0] / b[1][1] - a[1][0] / a[1][1]).slice(0, 8)
      .map(([t, [k, d]]) => ({ t, n: k, d, w: Math.round((k / d) * 100) + '%', pct: Math.round((k / d) * 100) + '%' }));
    const ord = bars.filter((b) => b.d >= 2).slice().sort((a, b) => b.n / b.d - a.n / a.d);
    const barsTxt = ord.length >= 2 && ord[0].n / ord[0].d > ord[ord.length - 1].n / ord[ord.length - 1].d
      ? 'Em ' + ord[0].t + ', ' + ord[0].pct + ' das restaurações resolveram; em ' + ord[ord.length - 1].t + ', ' + ord[ord.length - 1].pct + '. É esse tipo de diferença que o ranking aprende com o histórico.'
      : 'Com mais casos por campo, as diferenças entre campos passam a pesar no ranking.';
    const resumoTxt = pronto ? n + ' restaurações de ' + op + ' entre ' + mesCurto(meses[0]) + ' e ' + mesCurto(meses[n - 1]) + ' · ' + nObs + ' em observação · produção ANP até ' + mesCurto(anp.ultimoMes) : anp.carregando ? 'Consultando a ANP…' : '';
    return {
      accent, tabs, kpis, bars, barsTxt, resumoTxt, anp, op, tb: tab === 'b',
      origem: origemANP({ temDado: n > 0, atualizadoEm: anp.atualizadoEm, atualizando: anp.atualizando, falhou: anp.falhou }),
      p12: per === 'p12', pall: per === 'pall',
      setP12: () => this.setState({ per: 'p12' }), setPall: () => this.setState({ per: 'pall' }),
      b12: per === 'p12' ? '#FFFFFF' : 'transparent', ball: per === 'pall' ? '#FFFFFF' : 'transparent',
      s12: per === 'p12' ? SH : 'none', sall: per === 'pall' ? SH : 'none',
      a12: per === 'p12' ? 'true' : 'false', aall: per === 'pall' ? 'true' : 'false',
      how, toggleHow: () => this.setState({ how: !how }), howLbl: how ? 'Ocultar como medimos' : 'Como medimos', howAria: how ? 'true' : 'false',
      tc: tab === 'c', tr: tab === 'r',
      tabCases: () => this.setState({ tab: 'c' }), tabRank: () => this.setState({ tab: 'r' }),
      tcC: tab === 'c' ? '#202020' : '#686B6E', trC: tab === 'r' ? '#202020' : '#686B6E',
      tcS: tab === 'c' ? 'inset 0 -2px 0 #C9202D' : 'none', trS: tab === 'r' ? 'inset 0 -2px 0 #C9202D' : 'none',
      tcA: tab === 'c' ? 'true' : 'false', trA: tab === 'r' ? 'true' : 'false',
      toggleMore: () => this.setState({ more: !more }),
      moreLbl: more ? 'Ocultar referências' : 'Mostrar prometido e curva',
      moreAria: more ? 'true' : 'false', moreOp: more ? '1' : '0'
    };
  }
}

ResultsPage.prototype.template = function (v) {
  return (
    <>
      <style>{css}</style>
      {" "}
      {" "}
      <div style={{ height: "100vh", minHeight: "600px", background: "#FFFFFF", boxSizing: "border-box" }}>
        {" "}
        <div style={{ width: "100%", height: "100%", background: "#FFFFFF", overflow: "hidden", color: "#202020", fontSize: "13px", display: "flex", flexDirection: "column" }}>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", minHeight: "52px", padding: "8px 16px", borderBottom: "1px solid #E3E5E7", background: "#F7F7F7" }}>
            {" "}
            <span style={{ fontSize: "10.5px", fontWeight: "600", letterSpacing: "2.2px", textTransform: "uppercase", color: "#686B6E", whiteSpace: "nowrap" }}>
              {"Inteligência para campos maduros"}
            </span>
            {" "}
            {" "}
            <div style={{ flex: "1 1 40px" }}></div>
            {" "}
          </div>
          {" "}
          <div style={{ flex: "1", minHeight: "0", display: "flex", alignItems: "stretch" }}>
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
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", background: "#C9202D", color: "#FFFFFF", boxShadow: "0 2px 8px rgba(201,32,45,0.28)" }} aria-current="page" to="/resultados">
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
            <main style={{ flex: "999 1 560px", minWidth: "0", minHeight: "0", padding: "20px 24px 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
              {" "}
              <header style={{ display: "flex", alignItems: "baseline", gap: "10px", flex: "0 0 auto" }}>
                <h1 style={{ margin: "0", lineHeight: "1.1" }}>
                  {"Resultados"}
                </h1>
                <span title={v.origem.dica} style={{ height: "22px", display: "inline-flex", alignItems: "center", gap: "6px", padding: "0 9px", borderRadius: "999px", background: "#EDEFF1", color: "#202020", fontSize: "11.5px", fontWeight: "600", alignSelf: "center" }}>
                  <span aria-hidden="true" style={{ width: "6px", height: "6px", borderRadius: "50%", background: v.origem.cor }}></span>
                  {v.origem.txt + " · " + v.op}
                </span>
              </header>
              <div aria-label="Resumo das restaurações avaliadas" style={{ flex: "0 0 auto", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 36px", margin: "16px 0 4px" }}>
                {v.kpis.map((k: any, i: number) => (
                  <div key={i} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", fontSize: "12px", color: "#5E6164" }}>
                      {k.label}{k.selo ? <Selo id={k.selo} /> : null}
                    </span>
                    <span style={{ fontSize: "24px", fontWeight: "600", letterSpacing: "-0.4px", color: k.c }}>
                      {k.big}
                      <span style={{ fontSize: "13px", fontWeight: "400", color: "#5E6164", marginLeft: "6px" }}>
                        {k.sub}
                      </span>
                    </span>
                  </div>
                ))}
                <span style={{ fontSize: "12px", color: "#5E6164", alignSelf: "flex-end", paddingBottom: "4px" }}>
                  {v.resumoTxt}
                </span>
              </div>
              <div role="tablist" aria-label="Visão" style={{ flex: "0 0 auto", display: "flex", borderBottom: "1px solid #EDEFF1", margin: "14px 0" }}>
                {v.tabs.map((t: any) => (
                  <button key={t.k} role="tab" onClick={t.go} aria-selected={t.on ? "true" : "false"} style={{ border: "0", background: "transparent", padding: "6px 0", marginRight: "22px", fontSize: "13px", cursor: "pointer", color: t.on ? "#202020" : "#5E6164", fontWeight: t.on ? "600" : "400", boxShadow: t.on ? "inset 0 -2px 0 #C9202D" : "none" }}>
                    {t.label}
                  </button>
                ))}
              </div>
              {v.tb ? (
                <section aria-label="Resolveram o problema, por campo" style={{ flex: "1", minHeight: "0", overflowY: "auto", border: "1px solid #EDEFF1", borderRadius: "14px", padding: "20px 24px", boxSizing: "border-box" }}>
                  <div style={{ fontSize: "15px", fontWeight: "600", marginBottom: "16px" }}>
                    {"Resolveram o problema, por campo"}
                  </div>
                  <div className="bars" style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
                    {v.bars.map((b: any, i: number) => (
                      <div key={i} style={{ display: "grid", gridTemplateColumns: "220px minmax(0,1fr) 120px", gap: "14px", alignItems: "center", fontSize: "13px" }}>
                        <span>
                          {b.t}
                        </span>
                        <div role="img" aria-label={b.t + ": " + b.n + " de " + b.d + " resolveram"}>
                          <div style={{ width: b.w }}></div>
                        </div>
                        <span style={{ color: "#5E6164", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                          <b style={{ fontWeight: "600", color: "#202020" }}>
                            {b.pct}
                          </b>
                          {" · " + b.n + " de " + b.d}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize: "12.5px", color: "#5E6164", marginTop: "20px", maxWidth: "760px", lineHeight: "1.5" }}>
                    {v.barsTxt}
                  </div>
                </section>
              ) : null}
              {v.tc ? (
                <>
                  {" "}
                  <PainelCasosANP anp={v.anp} op={v.op} />
                  {" "}
                </>
              ) : null}
              {" "}
              {v.tr ? (
                <>
                  {" "}
                  <div className="kpis-r" style={{ display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center", border: "1px solid #EDEFF1", borderRadius: "14px", padding: "20px 24px" }}>
                    {" "}
                    <svg width="320" viewBox="0 0 260 220" role="img" aria-label="Ganho prometido contra ganho real, por intervenção, últimos 12 meses" style={{ flex: "0 0 320px" }}>
                      <path d="M40 20V200H240" stroke="#C7C9CB" fill="none"></path>
                      <line x1="40.0" y1="200.0" x2="240.0" y2="20.0" stroke="#C7C9CB" strokeDasharray="4 3"></line>
                      <circle cx="102.3" cy="155.5" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="103.5" cy="147.1" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="91.4" cy="150.4" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.8" cy="126.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="102.7" cy="164.8" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="102.7" cy="149.3" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.6" cy="108.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.6" cy="130.2" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="92.6" cy="155.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="92.6" cy="153.4" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.6" cy="130.2" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="102.2" cy="155.6" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="102.2" cy="162.5" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.6" cy="131.8" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="98.7" cy="158.2" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.6" cy="112.4" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="91.1" cy="124.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="101.4" cy="161.9" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.4" cy="116.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.6" cy="50.2" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.4" cy="127.9" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.4" cy="95.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.4" cy="128.3" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="91.3" cy="151.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.6" cy="162.0" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="100.8" cy="162.1" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="97.5" cy="135.6" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="100.8" cy="149.0" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.2" cy="111.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.4" cy="148.6" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.4" cy="118.3" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="99.0" cy="128.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.2" cy="115.6" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="135.7" cy="111.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="91.8" cy="142.4" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="135.7" cy="153.3" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="136.0" cy="125.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="92.5" cy="118.6" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="135.7" cy="136.5" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="135.1" cy="95.8" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="99.9" cy="131.9" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="135.1" cy="128.5" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="134.5" cy="121.9" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="92.2" cy="149.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="100.8" cy="112.3" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="93.7" cy="164.3" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="134.5" cy="140.0" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="101.4" cy="154.8" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="101.4" cy="122.0" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="101.4" cy="162.5" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="134.3" cy="67.9" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="134.3" cy="116.5" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="134.5" cy="127.3" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="134.3" cy="131.6" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="134.0" cy="118.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="134.0" cy="111.0" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="133.7" cy="139.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="98.7" cy="162.6" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="100.8" cy="161.2" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="98.7" cy="171.4" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="100.8" cy="134.0" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="133.4" cy="74.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="99.9" cy="165.4" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="100.8" cy="156.3" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="133.7" cy="111.2" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="134.0" cy="32.9" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="134.0" cy="132.8" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="134.0" cy="162.0" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="92.5" cy="162.8" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="134.0" cy="136.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="133.7" cy="137.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="99.0" cy="141.3" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="133.4" cy="128.9" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="91.3" cy="200.0" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="99.0" cy="140.8" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="132.9" cy="162.0" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="132.9" cy="125.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="132.9" cy="138.8" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="92.6" cy="155.4" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="132.7" cy="134.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="132.6" cy="99.9" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="100.8" cy="138.8" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="132.1" cy="133.8" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="132.6" cy="142.0" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="132.6" cy="135.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="92.2" cy="125.8" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="131.2" cy="139.4" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="131.2" cy="125.0" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="92.6" cy="167.2" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="130.7" cy="113.5" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="101.4" cy="162.0" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="96.3" cy="123.8" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="92.2" cy="164.5" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="130.8" cy="114.6" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="91.8" cy="150.5" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="91.1" cy="161.5" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="131.2" cy="141.5" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="90.9" cy="186.5" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="92.2" cy="145.5" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="130.8" cy="141.4" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="100.8" cy="162.1" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="92.6" cy="162.7" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="130.7" cy="126.9" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="130.7" cy="145.2" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="99.9" cy="147.9" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <circle cx="89.7" cy="153.3" r="3.2" fill="#202020" opacity="0.4"></circle>
                      <text x="168" y="34" fontSize="11" fill="#686B6E">
                        {"real = prometido"}
                      </text>
                      <text x="130" y="216" fontSize="11" fill="#686B6E">
                        {"prometido"}
                      </text>
                      <text x="4" y="14" fontSize="11" fill="#686B6E">
                        {"real"}
                      </text>
                    </svg>
                    {" "}
                    <div style={{ display: "flex", gap: "40px" }}>
                      <div>
                        <div style={{ fontSize: "12px", color: "#686B6E" }}>
                          {"Correlação"}<Selo id="simConfianca" />
                        </div>
                        <div style={{ fontSize: "24px", fontWeight: "600", marginTop: "2px" }}>
                          {"0,57"}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: "12px", color: "#686B6E" }}>
                          {"Erro mediano"}
                        </div>
                        <div style={{ fontSize: "24px", fontWeight: "600", marginTop: "2px" }}>
                          {"2,2 bbl/dia"}
                        </div>
                      </div>
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div style={{ fontSize: "12px", color: "#686B6E", marginTop: "8px" }}>
                    {"106 intervenções dos últimos 12 meses · ganho 3 meses depois"}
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

/** Liga a tela às restaurações reais da operadora escolhida na configuração inicial. */
export default function ResultsRoute(props) {
  const op = useOperadora();
  const anp = useCasosANP(op);
  return <ResultsPage {...props} op={op} anp={anp} />;
}
