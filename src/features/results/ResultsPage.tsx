// @ts-nocheck
/* Gerado a partir do protótipo (canvas "Maple", Resultado.dc.html) e ajustado à mão.
   O template e a lógica seguem o protótipo à risca para manter a paridade visual. */
import { Link } from 'react-router-dom';
import { DCLogic } from '../../app/dc';

const css = "body{margin:0;font-family:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"Inter\",\"Helvetica Neue\",sans-serif;-webkit-font-smoothing:antialiased}\na{color:#2C2C2E;text-decoration:none}a:hover{color:#000000}\nbutton,input{font-family:inherit}\n.kpis>div{background:#F7F7F9;border-radius:12px;padding:14px}\n.kpis>div>div:nth-child(2){font-size:26px!important;font-weight:700!important;letter-spacing:-0.5px;line-height:1.15}\n.kpis>div:nth-child(2)>div:nth-child(2){color:#217A43}\n.bars [role=img]{height:8px!important;background:#EDEDF0!important;border-radius:4px!important;overflow:hidden}\n.bars [role=img]>div{height:8px!important;background:#217A43!important;border-radius:4px!important}\n*{scrollbar-width:thin;scrollbar-color:rgba(60,60,67,0.22) transparent}*::-webkit-scrollbar{width:8px;height:8px}*::-webkit-scrollbar-track,*::-webkit-scrollbar-corner{background:transparent}*::-webkit-scrollbar-thumb{background:rgba(60,60,67,0.2);border-radius:999px;border:2px solid transparent;background-clip:content-box}*::-webkit-scrollbar-thumb:hover{background:rgba(60,60,67,0.38);background-clip:content-box}\nh1{font-size:24px!important;font-weight:600!important;letter-spacing:-0.2px!important}h1::after{content:\"\";display:block;width:28px;height:3px;border-radius:2px;background:#C9202D;margin-top:8px}[style*=\"color:#1E8E3E\" i],[style*=\"color: #1E8E3E\" i],[style*=\"color: rgb(30, 142, 62)\"],[style*=\"color:#1E6B30\" i],[style*=\"color: #1E6B30\" i],[style*=\"color: rgb(30, 107, 48)\"],[style*=\"color:#248A3D\" i],[style*=\"color: #248A3D\" i],[style*=\"color: rgb(36, 138, 61)\"]{color:#217A43!important}[style*=\"color:#A1261B\" i],[style*=\"color: #A1261B\" i],[style*=\"color: rgb(161, 38, 27)\"],[style*=\"color:#B3261E\" i],[style*=\"color: #B3261E\" i],[style*=\"color: rgb(179, 38, 30)\"],[style*=\"color:#D70015\" i],[style*=\"color: #D70015\" i],[style*=\"color: rgb(215, 0, 21)\"],[style*=\"color:#C4261D\" i],[style*=\"color: #C4261D\" i],[style*=\"color: rgb(196, 38, 29)\"]{color:#B42318!important}[style*=\"color:#8A4B00\" i],[style*=\"color: #8A4B00\" i],[style*=\"color: rgb(138, 75, 0)\"],[style*=\"color:#B25E00\" i],[style*=\"color: #B25E00\" i],[style*=\"color: rgb(178, 94, 0)\"]{color:#A15C08!important}[style*=\"color:#0A64D6\" i],[style*=\"color: #0A64D6\" i],[style*=\"color: rgb(10, 100, 214)\"],[style*=\"color:#0A4FA8\" i],[style*=\"color: #0A4FA8\" i],[style*=\"color: rgb(10, 79, 168)\"]{color:#2563A9!important}[style*=\"color:#5856D6\" i],[style*=\"color: #5856D6\" i],[style*=\"color: rgb(88, 86, 214)\"],[style*=\"color:#3634A3\" i],[style*=\"color: #3634A3\" i],[style*=\"color: rgb(54, 52, 163)\"]{color:#6255B8!important}";

class ResultsPage extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 1, per: 'p12', tab: 'c', more: false, how: false }; }
  renderVals() {
    const accent = this.props.accent ?? '#202020';
    const st = this.state || {};
    const per = st.per || 'p12', tab = st.tab || 'c', more = !!st.more, how = !!st.how;
    const vis = per === 'p12' ? [1, 0, 2] : [1, 0, 2, 5, 3, 4];
    const sel = st.sel != null ? st.sel : vis[0];
    const eff = vis.includes(sel) ? sel : vis[0];
    const SH = '0 1px 2px rgba(0,0,0,0.12)';
    return {
      accent,
      p12: per === 'p12', pall: per === 'pall',
      setP12: () => this.setState({ per: 'p12' }), setPall: () => this.setState({ per: 'pall' }),
      b12: per === 'p12' ? '#FFFFFF' : 'transparent', ball: per === 'pall' ? '#FFFFFF' : 'transparent',
      s12: per === 'p12' ? SH : 'none', sall: per === 'pall' ? SH : 'none',
      a12: per === 'p12' ? 'true' : 'false', aall: per === 'pall' ? 'true' : 'false',
      how, toggleHow: () => this.setState({ how: !how }), howLbl: how ? 'Ocultar como medimos' : 'Como medimos', howAria: how ? 'true' : 'false',
      tc: tab === 'c', tr: tab === 'r',
      tabCases: () => this.setState({ tab: 'c' }), tabRank: () => this.setState({ tab: 'r' }),
      tcC: tab === 'c' ? '#1D1D1F' : '#6E6E73', trC: tab === 'r' ? '#1D1D1F' : '#6E6E73',
      tcS: tab === 'c' ? 'inset 0 -2px 0 #C9202D' : 'none', trS: tab === 'r' ? 'inset 0 -2px 0 #C9202D' : 'none',
      tcA: tab === 'c' ? 'true' : 'false', trA: tab === 'r' ? 'true' : 'false',
      ncases: vis.length + ' casos',
      toggleMore: () => this.setState({ more: !more }),
      moreLbl: more ? 'Ocultar referências' : 'Mostrar prometido e curva',
      moreAria: more ? 'true' : 'false', moreOp: more ? '1' : '0',
      pick0: () => this.setState({ sel: 0 }), show0: tab === 'c' && eff === 0, row0: vis.includes(0), ap0: eff === 0 ? 'true' : 'false', bg0: eff === 0 ? 'rgba(44,44,46,0.08)' : 'transparent',
      pick1: () => this.setState({ sel: 1 }), show1: tab === 'c' && eff === 1, row1: vis.includes(1), ap1: eff === 1 ? 'true' : 'false', bg1: eff === 1 ? 'rgba(44,44,46,0.08)' : 'transparent',
      pick2: () => this.setState({ sel: 2 }), show2: tab === 'c' && eff === 2, row2: vis.includes(2), ap2: eff === 2 ? 'true' : 'false', bg2: eff === 2 ? 'rgba(44,44,46,0.08)' : 'transparent',
      pick3: () => this.setState({ sel: 3 }), show3: tab === 'c' && eff === 3, row3: vis.includes(3), ap3: eff === 3 ? 'true' : 'false', bg3: eff === 3 ? 'rgba(44,44,46,0.08)' : 'transparent',
      pick4: () => this.setState({ sel: 4 }), show4: tab === 'c' && eff === 4, row4: vis.includes(4), ap4: eff === 4 ? 'true' : 'false', bg4: eff === 4 ? 'rgba(44,44,46,0.08)' : 'transparent',
      pick5: () => this.setState({ sel: 5 }), show5: tab === 'c' && eff === 5, row5: vis.includes(5), ap5: eff === 5 ? 'true' : 'false', bg5: eff === 5 ? 'rgba(44,44,46,0.08)' : 'transparent'
    };
  }
}

ResultsPage.prototype.template = function (v) {
  return (
    <>
      <style>{css}</style>
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", background: "#EDEFF1", padding: "24px", boxSizing: "border-box" }}>
        {" "}
        <div style={{ maxWidth: "1392px", margin: "0 auto", background: "#FFFFFF", borderRadius: "12px", border: "1px solid rgba(0,0,0,0.14)", boxShadow: "0 24px 60px rgba(0,0,0,0.18)", overflow: "hidden", color: "#1D1D1F", fontSize: "13px" }}>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", minHeight: "52px", padding: "8px 16px", borderBottom: "1px solid #E3E3E8", background: "#F6F6F8" }}>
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
            <div role="group" aria-label="Período" style={{ display: "flex", gap: "2px", background: "#E9E9ED", borderRadius: "7px", padding: "2px" }}>
              {" "}
              <button onClick={v.setP12} aria-pressed={v.a12} style={{ border: "0", borderRadius: "5px", padding: "4px 12px", fontSize: "12px", cursor: "pointer", color: "#1D1D1F", background: v.b12, boxShadow: v.s12 }}>
                {"Últimos 12 meses"}
              </button>
              {" "}
              <button onClick={v.setPall} aria-pressed={v.aall} style={{ border: "0", borderRadius: "5px", padding: "4px 12px", fontSize: "12px", cursor: "pointer", color: "#1D1D1F", background: v.ball, boxShadow: v.sall }}>
                {"Desde jan/2024"}
              </button>
              {" "}
            </div>
            {" "}
            <div style={{ flex: "1 1 40px" }}></div>
            {" "}
            <label style={{ display: "flex", alignItems: "center", gap: "6px", border: "1px solid #D9D9DE", borderRadius: "7px", padding: "4px 10px", background: "#FFFFFF", width: "300px", maxWidth: "100%", boxSizing: "border-box" }}>
              {" "}
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="#6E6E73" strokeWidth="1.6" aria-hidden="true">
                <circle cx="7" cy="7" r="4.5"></circle>
                <path d="M10.5 10.5L14 14"></path>
              </svg>
              {" "}
              <input aria-label="Pergunte à Maple" placeholder="Pergunte à Maple sobre um poço ou caso" style={{ border: "0", outline: "none", fontSize: "12px", flex: "1", minWidth: "0", background: "transparent" }} />
              {" "}
            </label>
            {" "}
            <button style={{ border: "1px solid #D9D9DE", background: "#FFFFFF", borderRadius: "7px", padding: "5px 12px", fontSize: "12px", color: "#1D1D1F" }}>
              {"Exportar relatório"}
            </button>
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch" }}>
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
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#1D1D1F" }} to="/ranking">
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M3 4h10M3 8h7M3 12h4"></path>
                </svg>
                {" "}
                <span style={{ flex: "1" }}>
                  {"Ranking de poços"}
                </span>
                <span style={{ fontSize: "11px", color: "#6E6E73" }}>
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
              <div style={{ fontSize: "11px", fontWeight: "600", color: "#6E6E73", padding: "14px 8px 4px" }}>
                {"Carteira"}
              </div>
              {" "}
              <a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#1D1D1F" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M2 5.5l6-3 6 3-6 3-6-3zM2 10.5l6 3 6-3"></path>
                </svg>
                <span>
                  {"Campos"}
                </span>
              </a>
              {" "}
              <a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#1D1D1F" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M3 4h10M3 8h10M3 12h10"></path>
                </svg>
                <span>
                  {"Premissas"}
                </span>
              </a>
              {" "}
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#1D1D1F" }} to="/resultados">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M3 3h4v10H3zM9 3h4v10H9z"></path>
                </svg>
                <span>
                  {"Biblioteca de casos"}
                </span>
              </Link>
              {" "}
            </nav>
            {" "}
            <main style={{ flex: "999 1 560px", minWidth: "0", padding: "20px 24px 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
              {" "}
              <header style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "8px 24px", marginBottom: "16px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <h1 style={{ margin: "0", fontSize: "26px", fontWeight: "700", letterSpacing: "-0.4px", lineHeight: "1.1" }}>
                    {"Resultados e aprendizado"}
                  </h1>
                  <span style={{ fontSize: "12px", color: "#6E6E73" }}>
                    {"O que as intervenções fechadas ensinaram · produção da ANP até out/26"}
                  </span>
                </div>
                <button onClick={v.toggleHow} aria-expanded={v.howAria} style={{ display: "flex", alignItems: "center", gap: "4px", border: "0", background: "transparent", padding: "2px 0", fontSize: "12px", color: "#0A64D6", cursor: "pointer" }}>
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                    <circle cx="8" cy="8" r="6.5"></circle>
                    <path d="M8 7.2v4M8 4.8v.1"></path>
                  </svg>
                  {v.howLbl}
                </button>
              </header>
              {" "}
              {v.p12 ? (
                <>
                  {" "}
                  <div className="kpis" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "12px" }}>
                    {" "}
                    <div>
                      <div style={{ fontSize: "12px", color: "#6E6E73" }}>
                        {"Intervenções"}
                      </div>
                      <div style={{ fontSize: "24px", fontWeight: "600", marginTop: "2px" }}>
                        {"160"}
                      </div>
                      <div style={{ fontSize: "12px", color: "#6E6E73", marginTop: "2px" }}>
                        {"106 avaliadas · 53 em observação"}
                      </div>
                    </div>
                    {" "}
                    <div>
                      <div style={{ fontSize: "12px", color: "#6E6E73" }}>
                        {"Resolveram o problema"}
                      </div>
                      <div style={{ fontSize: "24px", fontWeight: "600", marginTop: "2px" }}>
                        {"70 de 106"}
                      </div>
                      <div style={{ fontSize: "12px", color: "#6E6E73", marginTop: "2px" }}>
                        {"66%"}
                      </div>
                    </div>
                    {" "}
                    <div>
                      <div style={{ fontSize: "12px", color: "#6E6E73" }}>
                        {"Já se pagaram"}
                      </div>
                      <div style={{ fontSize: "24px", fontWeight: "600", marginTop: "2px" }}>
                        {"47 de 106"}
                      </div>
                      <div style={{ fontSize: "12px", color: "#6E6E73", marginTop: "2px" }}>
                        {"84.400 bbl · US$ 64,1/bbl"}
                      </div>
                    </div>
                    {" "}
                    <div>
                      <div style={{ fontSize: "12px", color: "#6E6E73" }}>
                        {"Voltaram à sonda em 12 meses"}
                      </div>
                      <div style={{ fontSize: "24px", fontWeight: "600", marginTop: "2px" }}>
                        {"12 de 106"}
                      </div>
                      <div style={{ fontSize: "12px", color: "#6E6E73", marginTop: "2px" }}>
                        {"11%"}
                      </div>
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {v.how ? (
                    <>
                      {" "}
                      <ul style={{ margin: "10px 0 0", paddingLeft: "18px", fontSize: "12px", color: "#6E6E73", lineHeight: "1.7" }}>
                        {" "}
                        <li>
                          {"Base: as 106 intervenções últimos 12 meses com pelo menos 3 meses de produção depois. 53 ainda estão em observação."}
                        </li>
                        {" "}
                        <li>
                          {"Resolveu: corte de água cai 5 pontos (serviços de água) ou óleo volta a 90% da curva antes do problema, 3 meses depois."}
                        </li>
                        {" "}
                        <li>
                          {"Pagou: óleo ganho sobre \"se nada fosse feito\", a US$ 70 por bbl (premissa), cobre o custo do relatório diário."}
                        </li>
                        {" "}
                        <li>
                          {"Repetiu: mesmo tipo de serviço no mesmo poço em até 12 meses. Produção da ANP até out/2026."}
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </>
                  ) : null}
                  {" "}
                  <div style={{ height: "1px", background: "#E8E8EC", margin: "22px 0" }}></div>
                  {" "}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "12px" }}>
                    <div style={{ fontSize: "15px", fontWeight: "600" }}>
                      {"Resolveram o problema, por tipo e causa"}
                    </div>
                    <div style={{ fontSize: "12px", color: "#6E6E73" }}>
                      {"70 de 106"}
                    </div>
                  </div>
                  {" "}
                  <div className="bars" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "12px 40px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "200px minmax(0,1fr) 64px", gap: "10px", alignItems: "center", fontSize: "13px" }}>
                      <span>
                        {"Mecânica"}
                      </span>
                      <div style={{ height: "6px", background: "#F5F5F7", borderRadius: "3px" }} role="img" aria-label="Mecânica: 45 de 55 resolveram">
                        <div style={{ width: "82%", height: "6px", background: "#AEAEB2", borderRadius: "3px" }}></div>
                      </div>
                      <span style={{ color: "#6E6E73", textAlign: "right" }}>
                        {"45 de 55"}
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "200px minmax(0,1fr) 64px", gap: "10px", alignItems: "center", fontSize: "13px" }}>
                      <span>
                        {"Limpeza"}
                      </span>
                      <div style={{ height: "6px", background: "#F5F5F7", borderRadius: "3px" }} role="img" aria-label="Limpeza: 8 de 12 resolveram">
                        <div style={{ width: "67%", height: "6px", background: "#AEAEB2", borderRadius: "3px" }}></div>
                      </div>
                      <span style={{ color: "#6E6E73", textAlign: "right" }}>
                        {"8 de 12"}
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "200px minmax(0,1fr) 64px", gap: "10px", alignItems: "center", fontSize: "13px" }}>
                      <span>
                        {"Água · um intervalo dominante"}
                      </span>
                      <div style={{ height: "6px", background: "#F5F5F7", borderRadius: "3px" }} role="img" aria-label="Água · um intervalo dominante: 9 de 15 resolveram">
                        <div style={{ width: "60%", height: "6px", background: "#AEAEB2", borderRadius: "3px" }}></div>
                      </div>
                      <span style={{ color: "#6E6E73", textAlign: "right" }}>
                        {"9 de 15"}
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "200px minmax(0,1fr) 64px", gap: "10px", alignItems: "center", fontSize: "13px" }}>
                      <span>
                        {"Areia"}
                      </span>
                      <div style={{ height: "6px", background: "#F5F5F7", borderRadius: "3px" }} role="img" aria-label="Areia: 4 de 8 resolveram">
                        <div style={{ width: "50%", height: "6px", background: "#AEAEB2", borderRadius: "3px" }}></div>
                      </div>
                      <span style={{ color: "#6E6E73", textAlign: "right" }}>
                        {"4 de 8"}
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "200px minmax(0,1fr) 64px", gap: "10px", alignItems: "center", fontSize: "13px" }}>
                      <span>
                        {"Estimulação"}
                      </span>
                      <div style={{ height: "6px", background: "#F5F5F7", borderRadius: "3px" }} role="img" aria-label="Estimulação: 4 de 9 resolveram">
                        <div style={{ width: "44%", height: "6px", background: "#AEAEB2", borderRadius: "3px" }}></div>
                      </div>
                      <span style={{ color: "#6E6E73", textAlign: "right" }}>
                        {"4 de 9"}
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "200px minmax(0,1fr) 64px", gap: "10px", alignItems: "center", fontSize: "13px" }}>
                      <span>
                        {"Água · vários intervalos"}
                      </span>
                      <div style={{ height: "6px", background: "#F5F5F7", borderRadius: "3px" }} role="img" aria-label="Água · vários intervalos: 0 de 7 resolveram">
                        <div style={{ width: "0%", height: "6px", background: "#AEAEB2", borderRadius: "3px" }}></div>
                      </div>
                      <span style={{ color: "#6E6E73", textAlign: "right" }}>
                        {"0 de 7"}
                      </span>
                    </div>
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
              {v.pall ? (
                <>
                  {" "}
                  <div className="kpis" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "12px" }}>
                    {" "}
                    <div>
                      <div style={{ fontSize: "12px", color: "#6E6E73" }}>
                        {"Intervenções"}
                      </div>
                      <div style={{ fontSize: "24px", fontWeight: "600", marginTop: "2px" }}>
                        {"431"}
                      </div>
                      <div style={{ fontSize: "12px", color: "#6E6E73", marginTop: "2px" }}>
                        {"376 avaliadas · 53 em observação"}
                      </div>
                    </div>
                    {" "}
                    <div>
                      <div style={{ fontSize: "12px", color: "#6E6E73" }}>
                        {"Resolveram o problema"}
                      </div>
                      <div style={{ fontSize: "24px", fontWeight: "600", marginTop: "2px" }}>
                        {"268 de 376"}
                      </div>
                      <div style={{ fontSize: "12px", color: "#6E6E73", marginTop: "2px" }}>
                        {"71%"}
                      </div>
                    </div>
                    {" "}
                    <div>
                      <div style={{ fontSize: "12px", color: "#6E6E73" }}>
                        {"Já se pagaram"}
                      </div>
                      <div style={{ fontSize: "24px", fontWeight: "600", marginTop: "2px" }}>
                        {"256 de 376"}
                      </div>
                      <div style={{ fontSize: "12px", color: "#6E6E73", marginTop: "2px" }}>
                        {"640.352 bbl · US$ 29,3/bbl"}
                      </div>
                    </div>
                    {" "}
                    <div>
                      <div style={{ fontSize: "12px", color: "#6E6E73" }}>
                        {"Voltaram à sonda em 12 meses"}
                      </div>
                      <div style={{ fontSize: "24px", fontWeight: "600", marginTop: "2px" }}>
                        {"48 de 376"}
                      </div>
                      <div style={{ fontSize: "12px", color: "#6E6E73", marginTop: "2px" }}>
                        {"13%"}
                      </div>
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {v.how ? (
                    <>
                      {" "}
                      <ul style={{ margin: "10px 0 0", paddingLeft: "18px", fontSize: "12px", color: "#6E6E73", lineHeight: "1.7" }}>
                        {" "}
                        <li>
                          {"Base: as 376 intervenções desde jan/2024 com pelo menos 3 meses de produção depois. 53 ainda estão em observação."}
                        </li>
                        {" "}
                        <li>
                          {"Resolveu: corte de água cai 5 pontos (serviços de água) ou óleo volta a 90% da curva antes do problema, 3 meses depois."}
                        </li>
                        {" "}
                        <li>
                          {"Pagou: óleo ganho sobre \"se nada fosse feito\", a US$ 70 por bbl (premissa), cobre o custo do relatório diário."}
                        </li>
                        {" "}
                        <li>
                          {"Repetiu: mesmo tipo de serviço no mesmo poço em até 12 meses. Produção da ANP até out/2026."}
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </>
                  ) : null}
                  {" "}
                  <div style={{ height: "1px", background: "#E8E8EC", margin: "22px 0" }}></div>
                  {" "}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "12px" }}>
                    <div style={{ fontSize: "15px", fontWeight: "600" }}>
                      {"Resolveram o problema, por tipo e causa"}
                    </div>
                    <div style={{ fontSize: "12px", color: "#6E6E73" }}>
                      {"268 de 376"}
                    </div>
                  </div>
                  {" "}
                  <div className="bars" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "12px 40px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "200px minmax(0,1fr) 64px", gap: "10px", alignItems: "center", fontSize: "13px" }}>
                      <span>
                        {"Mecânica"}
                      </span>
                      <div style={{ height: "6px", background: "#F5F5F7", borderRadius: "3px" }} role="img" aria-label="Mecânica: 185 de 220 resolveram">
                        <div style={{ width: "84%", height: "6px", background: "#AEAEB2", borderRadius: "3px" }}></div>
                      </div>
                      <span style={{ color: "#6E6E73", textAlign: "right" }}>
                        {"185 de 220"}
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "200px minmax(0,1fr) 64px", gap: "10px", alignItems: "center", fontSize: "13px" }}>
                      <span>
                        {"Limpeza"}
                      </span>
                      <div style={{ height: "6px", background: "#F5F5F7", borderRadius: "3px" }} role="img" aria-label="Limpeza: 22 de 36 resolveram">
                        <div style={{ width: "61%", height: "6px", background: "#AEAEB2", borderRadius: "3px" }}></div>
                      </div>
                      <span style={{ color: "#6E6E73", textAlign: "right" }}>
                        {"22 de 36"}
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "200px minmax(0,1fr) 64px", gap: "10px", alignItems: "center", fontSize: "13px" }}>
                      <span>
                        {"Água · um intervalo dominante"}
                      </span>
                      <div style={{ height: "6px", background: "#F5F5F7", borderRadius: "3px" }} role="img" aria-label="Água · um intervalo dominante: 26 de 43 resolveram">
                        <div style={{ width: "60%", height: "6px", background: "#AEAEB2", borderRadius: "3px" }}></div>
                      </div>
                      <span style={{ color: "#6E6E73", textAlign: "right" }}>
                        {"26 de 43"}
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "200px minmax(0,1fr) 64px", gap: "10px", alignItems: "center", fontSize: "13px" }}>
                      <span>
                        {"Areia"}
                      </span>
                      <div style={{ height: "6px", background: "#F5F5F7", borderRadius: "3px" }} role="img" aria-label="Areia: 18 de 32 resolveram">
                        <div style={{ width: "56%", height: "6px", background: "#AEAEB2", borderRadius: "3px" }}></div>
                      </div>
                      <span style={{ color: "#6E6E73", textAlign: "right" }}>
                        {"18 de 32"}
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "200px minmax(0,1fr) 64px", gap: "10px", alignItems: "center", fontSize: "13px" }}>
                      <span>
                        {"Estimulação"}
                      </span>
                      <div style={{ height: "6px", background: "#F5F5F7", borderRadius: "3px" }} role="img" aria-label="Estimulação: 17 de 35 resolveram">
                        <div style={{ width: "49%", height: "6px", background: "#AEAEB2", borderRadius: "3px" }}></div>
                      </div>
                      <span style={{ color: "#6E6E73", textAlign: "right" }}>
                        {"17 de 35"}
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "200px minmax(0,1fr) 64px", gap: "10px", alignItems: "center", fontSize: "13px" }}>
                      <span>
                        {"Água · vários intervalos"}
                      </span>
                      <div style={{ height: "6px", background: "#F5F5F7", borderRadius: "3px" }} role="img" aria-label="Água · vários intervalos: 0 de 10 resolveram">
                        <div style={{ width: "0%", height: "6px", background: "#AEAEB2", borderRadius: "3px" }}></div>
                      </div>
                      <span style={{ color: "#6E6E73", textAlign: "right" }}>
                        {"0 de 10"}
                      </span>
                    </div>
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
              <div style={{ height: "1px", background: "#E8E8EC", margin: "22px 0 0" }}></div>
              {" "}
              <div role="tablist" aria-label="Visão" style={{ display: "flex", borderBottom: "1px solid #E8E8EC", marginBottom: "14px" }}>
                {" "}
                <button role="tab" onClick={v.tabCases} aria-selected={v.tcA} style={{ border: "0", background: "transparent", padding: "6px 0", marginRight: "20px", fontSize: "13px", cursor: "pointer", color: v.tcC, boxShadow: v.tcS }}>
                  {"Casos"}
                </button>
                {" "}
                <button role="tab" onClick={v.tabRank} aria-selected={v.trA} style={{ border: "0", background: "transparent", padding: "6px 0", marginRight: "20px", fontSize: "13px", cursor: "pointer", color: v.trC, boxShadow: v.trS }}>
                  {"Confiança do ranking"}
                </button>
                {" "}
              </div>
              {" "}
              {v.tc ? (
                <>
                  {" "}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0", alignItems: "flex-start", border: "1px solid #E9E9ED", borderRadius: "14px", padding: "14px 16px" }}>
                    {" "}
                    <div style={{ flex: "0 1 380px", minWidth: "320px", paddingRight: "20px", boxSizing: "border-box" }}>
                      {" "}
                      <div style={{ fontSize: "12px", color: "#6E6E73", padding: "0 10px 10px" }}>
                        {v.ncases}{" · mais recentes primeiro"}
                      </div>
                      {" "}
                      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 64px 58px 44px 70px", gap: "6px", padding: "0 10px 6px", fontSize: "12px", color: "#6E6E73" }}>
                        <span>
                          {"Poço"}
                        </span>
                        <span>
                          {"Data"}
                        </span>
                        <span style={{ textAlign: "center" }}>
                          {"Resolveu"}
                        </span>
                        <span style={{ textAlign: "center" }}>
                          {"Pagou"}
                        </span>
                        <span style={{ textAlign: "center" }}>
                          {"Sem repetir"}
                        </span>
                      </div>
                      {" "}
                      {v.row1 ? (
                        <>
                          <button onClick={v.pick1} aria-pressed={v.ap1} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 64px 58px 44px 70px", gap: "6px", alignItems: "center", width: "100%", textAlign: "left", border: "0", borderRadius: "6px", padding: "7px 10px", fontSize: "13px", color: "#1D1D1F", background: v.bg1, cursor: "pointer" }}>
                            {" "}
                            <span>
                              <span style={{ fontWeight: "600" }}>
                                {"POÇO-C-077"}
                              </span>
                              {" "}
                              <span style={{ color: "#6E6E73" }}>
                                {"água"}
                              </span>
                            </span>
                            <span style={{ color: "#6E6E73" }}>
                              {"06/2026"}
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#A1261B" }}>
                                {"✗"}
                              </span>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#8E8E93" }}>
                                {"…"}
                              </span>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#1D1D1F" }}>
                                {"✓"}
                              </span>
                            </span>
                            {" "}
                          </button>
                        </>
                      ) : null}
                      {" "}
                      {v.row0 ? (
                        <>
                          <button onClick={v.pick0} aria-pressed={v.ap0} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 64px 58px 44px 70px", gap: "6px", alignItems: "center", width: "100%", textAlign: "left", border: "0", borderRadius: "6px", padding: "7px 10px", fontSize: "13px", color: "#1D1D1F", background: v.bg0, cursor: "pointer" }}>
                            {" "}
                            <span>
                              <span style={{ fontWeight: "600" }}>
                                {"POÇO-B-112"}
                              </span>
                              {" "}
                              <span style={{ color: "#6E6E73" }}>
                                {"água"}
                              </span>
                            </span>
                            <span style={{ color: "#6E6E73" }}>
                              {"05/2026"}
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#1D1D1F" }}>
                                {"✓"}
                              </span>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#8E8E93" }}>
                                {"…"}
                              </span>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#1D1D1F" }}>
                                {"✓"}
                              </span>
                            </span>
                            {" "}
                          </button>
                        </>
                      ) : null}
                      {" "}
                      {v.row2 ? (
                        <>
                          <button onClick={v.pick2} aria-pressed={v.ap2} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 64px 58px 44px 70px", gap: "6px", alignItems: "center", width: "100%", textAlign: "left", border: "0", borderRadius: "6px", padding: "7px 10px", fontSize: "13px", color: "#1D1D1F", background: v.bg2, cursor: "pointer" }}>
                            {" "}
                            <span>
                              <span style={{ fontWeight: "600" }}>
                                {"POÇO-A-031"}
                              </span>
                              {" "}
                              <span style={{ color: "#6E6E73" }}>
                                {"limpeza"}
                              </span>
                            </span>
                            <span style={{ color: "#6E6E73" }}>
                              {"05/2026"}
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#A1261B" }}>
                                {"✗"}
                              </span>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#8E8E93" }}>
                                {"…"}
                              </span>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#1D1D1F" }}>
                                {"✓"}
                              </span>
                            </span>
                            {" "}
                          </button>
                        </>
                      ) : null}
                      {" "}
                      {v.row5 ? (
                        <>
                          <button onClick={v.pick5} aria-pressed={v.ap5} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 64px 58px 44px 70px", gap: "6px", alignItems: "center", width: "100%", textAlign: "left", border: "0", borderRadius: "6px", padding: "7px 10px", fontSize: "13px", color: "#1D1D1F", background: v.bg5, cursor: "pointer" }}>
                            {" "}
                            <span>
                              <span style={{ fontWeight: "600" }}>
                                {"POÇO-C-011"}
                              </span>
                              {" "}
                              <span style={{ color: "#6E6E73" }}>
                                {"estimulação"}
                              </span>
                            </span>
                            <span style={{ color: "#6E6E73" }}>
                              {"02/2024"}
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#A1261B" }}>
                                {"✗"}
                              </span>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#A1261B" }}>
                                {"✗"}
                              </span>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#1D1D1F" }}>
                                {"✓"}
                              </span>
                            </span>
                            {" "}
                          </button>
                        </>
                      ) : null}
                      {" "}
                      {v.row3 ? (
                        <>
                          <button onClick={v.pick3} aria-pressed={v.ap3} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 64px 58px 44px 70px", gap: "6px", alignItems: "center", width: "100%", textAlign: "left", border: "0", borderRadius: "6px", padding: "7px 10px", fontSize: "13px", color: "#1D1D1F", background: v.bg3, cursor: "pointer" }}>
                            {" "}
                            <span>
                              <span style={{ fontWeight: "600" }}>
                                {"POÇO-B-029"}
                              </span>
                              {" "}
                              <span style={{ color: "#6E6E73" }}>
                                {"mecânica"}
                              </span>
                            </span>
                            <span style={{ color: "#6E6E73" }}>
                              {"01/2024"}
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#1D1D1F" }}>
                                {"✓"}
                              </span>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#1D1D1F" }}>
                                {"✓"}
                              </span>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#1D1D1F" }}>
                                {"✓"}
                              </span>
                            </span>
                            {" "}
                          </button>
                        </>
                      ) : null}
                      {" "}
                      {v.row4 ? (
                        <>
                          <button onClick={v.pick4} aria-pressed={v.ap4} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 64px 58px 44px 70px", gap: "6px", alignItems: "center", width: "100%", textAlign: "left", border: "0", borderRadius: "6px", padding: "7px 10px", fontSize: "13px", color: "#1D1D1F", background: v.bg4, cursor: "pointer" }}>
                            {" "}
                            <span>
                              <span style={{ fontWeight: "600" }}>
                                {"POÇO-B-088"}
                              </span>
                              {" "}
                              <span style={{ color: "#6E6E73" }}>
                                {"mecânica"}
                              </span>
                            </span>
                            <span style={{ color: "#6E6E73" }}>
                              {"01/2024"}
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#1D1D1F" }}>
                                {"✓"}
                              </span>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#A1261B" }}>
                                {"✗"}
                              </span>
                            </span>
                            <span style={{ textAlign: "center" }}>
                              <span style={{ color: "#A1261B" }}>
                                {"✗"}
                              </span>
                            </span>
                            {" "}
                          </button>
                        </>
                      ) : null}
                      {" "}
                    </div>
                    {" "}
                    <div style={{ flex: "999 1 520px", minWidth: "0", borderLeft: "1px solid #E8E8EC", paddingLeft: "24px", boxSizing: "border-box" }}>
                      {" "}
                      {v.show0 ? (
                        <>
                          {" "}
                          <section aria-label="Caso POÇO-B-112" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            {" "}
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
                              <div style={{ fontSize: "15px", fontWeight: "600" }}>
                                {"POÇO-B-112 "}
                                <span style={{ fontWeight: "400", color: "#6E6E73" }}>
                                  {"· água · 05/2026"}
                                </span>
                              </div>
                              <span style={{ fontSize: "12px", color: "#6E6E73" }}>
                                {"em observação · 5 de 12 meses"}
                              </span>
                            </div>
                            {" "}
                            <div style={{ display: "grid", gridTemplateColumns: "150px minmax(0,1fr)", gap: "8px 16px", alignItems: "center" }}>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Resolveu o problema"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ color: "#1D1D1F" }}>
                                  {"✓"}
                                </span>
                                {" Sim · corte de água 73% → 66% "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"(meta: −5 pontos)"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Custo recuperado"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ display: "inline-block", width: "96px", height: "6px", background: "#F5F5F7", borderRadius: "3px", verticalAlign: "middle", marginRight: "8px" }}>
                                  <span style={{ display: "block", width: "40%", height: "6px", background: "#8E8E93", borderRadius: "3px" }}></span>
                                </span>
                                <span style={{ color: "#8E8E93" }}>
                                  {"…"}
                                </span>
                                {" 40% do custo em 5 meses"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Repetiu em 12 meses"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ color: "#1D1D1F" }}>
                                  {"✓"}
                                </span>
                                {" Não, até agora"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Ganho em 3 meses"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"+3,5 bbl/dia "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"· prometido 2,5"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Causa"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"água por um intervalo dominante "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"— “perfilagem de produção indica que ~82% da água entra pelo intervalo canhoneado inferior (637-648 m).”"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Sonda"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"8 dias · US$ 91.072"}
                              </div>
                              {" "}
                            </div>
                            {" "}
                            <div>
                              {" "}
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                <div style={{ fontSize: "13px", fontWeight: "600" }}>
                                  {"Óleo (bbl/dia)"}
                                </div>
                                <button onClick={v.toggleMore} aria-expanded={v.moreAria} style={{ border: "0", background: "transparent", padding: "2px 0", fontSize: "12px", color: "#6E6E73", cursor: "pointer" }}>
                                  {v.moreLbl}
                                </button>
                              </div>
                              {" "}
                              <svg width="100%" viewBox="0 0 680 180" role="img" aria-label="Óleo do POÇO-B-112 em bbl por dia: real contra se nada fosse feito; ganho de 3,5 bbl por dia 3 meses depois">
                                {" "}
                                <path d="M40 30H540M40 90H540M40 150H540" stroke="#F0F0F2"></path>
                                {" "}
                                <polygon points="358.2,60.2 403.6,63.6 449.1,64.8 494.5,60.2 540.0,68.3 540.0,111.9 494.5,111.7 449.1,111.4 403.6,111.0 358.2,110.7" fill={v.accent} opacity="0.10"></polygon>
                                {" "}
                                <line x1="449.1" y1="20" x2="449.1" y2="150" stroke="#E5E5EA"></line>
                                {" "}
                                <polyline points="40.0,45.7 85.5,46.5 130.9,47.2 176.4,48.0 221.8,48.8 267.3,49.5 312.7,50.4 358.2,51.1 403.6,51.9 449.1,52.6 494.5,53.3 540.0,54.1" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="5 4" opacity={v.moreOp}></polyline>
                                {" "}
                                <polyline points="358.2,76.1 403.6,76.4 449.1,76.8 494.5,77.1 540.0,77.3" fill="none" stroke="#8E8E93" strokeWidth="1.2" strokeDasharray="6 3" opacity={v.moreOp}></polyline>
                                {" "}
                                <polyline points="358.2,110.7 403.6,111.0 449.1,111.4 494.5,111.7 540.0,111.9" fill="none" stroke="#8E8E93" strokeWidth="1.4" strokeDasharray="2 3"></polyline>
                                {" "}
                                <polyline points="40.0,52.3 85.5,51.5 130.9,47.2 176.4,52.0 221.8,82.2 267.3,110.4 312.7,80.9 358.2,60.2 403.6,63.6 449.1,64.8 494.5,60.2 540.0,68.3" fill="none" stroke={v.accent} strokeWidth="2"></polyline>
                                {" "}
                                <rect x="312.7" y="150" width="8.0" height="3" fill="#8E8E93"></rect>
                                <text x="312.7" y="144" fontSize="12" fill="#8E8E93">
                                  {"sonda"}
                                </text>
                                {" "}
                                <text x="454.1" y="57.8" fontSize="12" fill={v.accent} fontWeight="600">
                                  {"+3,5"}
                                </text>
                                <text x="454.1" y="16" fontSize="12" fill="#AEAEB2">
                                  {"3 meses"}
                                </text>
                                {" "}
                                <text x="454.1" y="90.8" fontSize="12" fill="#8E8E93" opacity={v.moreOp}>
                                  {"prometido 2,5"}
                                </text>
                                {" "}
                                <text x="546.0" y="72.3" fontSize="12" fill={v.accent}>
                                  {"real"}
                                </text>
                                <text x="546.0" y="115.9" fontSize="12" fill="#8E8E93">
                                  {"se nada fosse feito"}
                                </text>
                                {" "}
                                <text x="28.0" y="168" fontSize="12" fill="#6E6E73">
                                  {"nov/25"}
                                </text>
                                <text x="300.7" y="168" fontSize="12" fill="#6E6E73">
                                  {"mai/26"}
                                </text>
                                <text x="528.0" y="168" fontSize="12" fill="#6E6E73">
                                  {"out/26"}
                                </text>
                                {" "}
                              </svg>
                              {" "}
                              <div style={{ fontSize: "13px", fontWeight: "600", margin: "6px 0 2px" }}>
                                {"Corte de água (%)"}
                              </div>
                              {" "}
                              <svg width="100%" viewBox="0 0 680 160" role="img" aria-label="Corte de água do POÇO-B-112: de 73% para 66%, meta de cair 5 pontos">
                                {" "}
                                <path d="M40 30H540M40 150H540" stroke="#F0F0F2"></path>
                                <text x="14" y="34" fontSize="12" fill="#8E8E93">
                                  {"100"}
                                </text>
                                <text x="26" y="154" fontSize="12" fill="#8E8E93">
                                  {"0"}
                                </text>
                                {" "}
                                <line x1="40" y1="68.4" x2="540" y2="68.4" stroke="#C7C7CC" strokeDasharray="1 3"></line>
                                <text x="546" y="72.4" fontSize="12" fill="#AEAEB2">
                                  {"meta: 68%"}
                                </text>
                                {" "}
                                <polyline points="40.0,71.5 85.5,71.3 130.9,71.2 176.4,71.1 221.8,62.2 267.3,53.2 312.7,70.7 358.2,70.6 403.6,70.5 449.1,70.4 494.5,70.2 540.0,70.1" fill="none" stroke="#8E8E93" strokeWidth="1.6"></polyline>
                                {" "}
                                <circle cx="449.1" cy="70.8" r="3.5" fill="#1D1D1F"></circle>
                                <text x="455.1" y="64.8" fontSize="12" fill="#1D1D1F" fontWeight="600">
                                  {"66%"}
                                </text>
                                {" "}
                              </svg>
                              {" "}
                            </div>
                            {" "}
                            <div style={{ background: "#F5F5F7", borderRadius: "6px", padding: "10px 12px", fontSize: "13px" }}>
                              <span style={{ color: "#6E6E73" }}>
                                {"Lição ·"}
                              </span>
                              {" Fechamento de água funciona quando a perfilagem mostra um intervalo dominante."}
                            </div>
                            {" "}
                            <div>
                              <div style={{ fontSize: "13px", fontWeight: "600", marginBottom: "2px" }}>
                                {"Histórico do poço"}
                              </div>
                              <svg width="100%" viewBox="0 0 760 150" role="img" aria-label="Produção mensal do POÇO-B-112 de jan/2024 a out/2026 com os serviços marcados">
                                <rect x="34.0" y="36.3" width="12" height="73.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="51.6" y="31.7" width="12" height="78.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="69.2" y="39.2" width="12" height="70.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="86.7" y="35.3" width="12" height="74.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="104.3" y="36.4" width="12" height="73.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="121.9" y="41.7" width="12" height="68.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="139.5" y="38.7" width="12" height="71.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="157.0" y="43.7" width="12" height="66.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="174.6" y="38.3" width="12" height="71.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="192.2" y="44.0" width="12" height="66.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="209.8" y="46.1" width="12" height="63.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="227.3" y="47.6" width="12" height="62.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="244.9" y="45.7" width="12" height="64.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="262.5" y="49.8" width="12" height="60.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="280.1" y="49.8" width="12" height="60.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="297.6" y="51.2" width="12" height="58.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="315.2" y="50.4" width="12" height="59.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="332.8" y="48.3" width="12" height="61.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="350.4" y="48.0" width="12" height="62.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="367.9" y="53.0" width="12" height="57.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="385.5" y="50.4" width="12" height="59.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="403.1" y="52.7" width="12" height="57.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="420.7" y="56.1" width="12" height="53.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="438.2" y="55.7" width="12" height="54.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="455.8" y="53.3" width="12" height="56.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="473.4" y="56.0" width="12" height="54.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="491.0" y="72.6" width="12" height="37.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="508.5" y="88.2" width="12" height="21.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="526.1" y="71.9" width="12" height="38.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="543.7" y="60.5" width="12" height="49.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="561.3" y="62.3" width="12" height="47.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="578.8" y="63.0" width="12" height="47.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="596.4" y="60.5" width="12" height="49.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="614.0" y="64.9" width="12" height="45.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="529.1" y="8" width="6" height="6" rx="3" fill={v.accent}></rect>
                                <text x="538.1" y="15" fontSize="12" fill={v.accent}>
                                  {"água"}
                                </text>
                                <text x="28.0" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/24"}
                                </text>
                                <text x="133.5" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/24"}
                                </text>
                                <text x="238.9" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/25"}
                                </text>
                                <text x="344.4" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/25"}
                                </text>
                                <text x="449.8" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/26"}
                                </text>
                                <text x="555.3" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/26"}
                                </text>
                              </svg>
                            </div>
                            {" "}
                          </section>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                      {v.show1 ? (
                        <>
                          {" "}
                          <section aria-label="Caso POÇO-C-077" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            {" "}
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
                              <div style={{ fontSize: "15px", fontWeight: "600" }}>
                                {"POÇO-C-077 "}
                                <span style={{ fontWeight: "400", color: "#6E6E73" }}>
                                  {"· água · 06/2026"}
                                </span>
                              </div>
                              <span style={{ fontSize: "12px", color: "#6E6E73" }}>
                                {"em observação · 4 de 12 meses"}
                              </span>
                            </div>
                            {" "}
                            <div style={{ display: "grid", gridTemplateColumns: "150px minmax(0,1fr)", gap: "8px 16px", alignItems: "center" }}>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Resolveu o problema"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ color: "#A1261B" }}>
                                  {"✗"}
                                </span>
                                {" Não · corte de água 91% → 99% "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"(meta: −5 pontos)"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Custo recuperado"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ display: "inline-block", width: "96px", height: "6px", background: "#F5F5F7", borderRadius: "3px", verticalAlign: "middle", marginRight: "8px" }}>
                                  <span style={{ display: "block", width: "0%", height: "6px", background: "#8E8E93", borderRadius: "3px" }}></span>
                                </span>
                                <span style={{ color: "#8E8E93" }}>
                                  {"…"}
                                </span>
                                {" 0% do custo em 4 meses"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Repetiu em 12 meses"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ color: "#1D1D1F" }}>
                                  {"✓"}
                                </span>
                                {" Não, até agora"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Ganho em 3 meses"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"+0,0 bbl/dia "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"· prometido 2,6"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Causa"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"água distribuída em vários intervalos "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"— “perfilagem de produção indica entrada de água distribuída entre os intervalos 1151-1177 m e 1189-1200 m.”"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Sonda"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"8 dias · US$ 73.423"}
                              </div>
                              {" "}
                            </div>
                            {" "}
                            <div>
                              {" "}
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                <div style={{ fontSize: "13px", fontWeight: "600" }}>
                                  {"Óleo (bbl/dia)"}
                                </div>
                                <button onClick={v.toggleMore} aria-expanded={v.moreAria} style={{ border: "0", background: "transparent", padding: "2px 0", fontSize: "12px", color: "#6E6E73", cursor: "pointer" }}>
                                  {v.moreLbl}
                                </button>
                              </div>
                              {" "}
                              <svg width="100%" viewBox="0 0 680 180" role="img" aria-label="Óleo do POÇO-C-077 em bbl por dia: real contra se nada fosse feito; ganho de 0,0 bbl por dia 3 meses depois">
                                {" "}
                                <path d="M40 30H540M40 90H540M40 150H540" stroke="#F0F0F2"></path>
                                {" "}
                                <polygon points="390.0,145.2 440.0,145.4 490.0,145.4 540.0,145.4 540.0,145.4 490.0,145.4 440.0,145.4 390.0,145.2" fill={v.accent} opacity="0.10"></polygon>
                                {" "}
                                <line x1="490.0" y1="20" x2="490.0" y2="150" stroke="#E5E5EA"></line>
                                {" "}
                                <polyline points="40.0,45.7 90.0,47.1 140.0,48.3 190.0,49.5 240.0,50.6 290.0,51.8 340.0,53.2 390.0,54.4 440.0,55.4 490.0,56.6 540.0,57.8" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="5 4" opacity={v.moreOp}></polyline>
                                {" "}
                                <polyline points="390.0,93.8 440.0,94.0 490.0,94.0 540.0,94.0" fill="none" stroke="#8E8E93" strokeWidth="1.2" strokeDasharray="6 3" opacity={v.moreOp}></polyline>
                                {" "}
                                <polyline points="390.0,145.2 440.0,145.4 490.0,145.4 540.0,145.4" fill="none" stroke="#8E8E93" strokeWidth="1.4" strokeDasharray="2 3"></polyline>
                                {" "}
                                <polyline points="40.0,49.7 90.0,51.0 140.0,51.8 190.0,74.0 240.0,113.6 290.0,145.2 340.0,146.8 390.0,145.2 440.0,145.4 490.0,145.4 540.0,145.4" fill="none" stroke={v.accent} strokeWidth="2"></polyline>
                                {" "}
                                <rect x="340.0" y="150" width="8.0" height="3" fill="#8E8E93"></rect>
                                <text x="340.0" y="144" fontSize="12" fill="#8E8E93">
                                  {"sonda"}
                                </text>
                                {" "}
                                <text x="495.0" y="138.4" fontSize="12" fill={v.accent} fontWeight="600">
                                  {"+0,0"}
                                </text>
                                <text x="495.0" y="16" fontSize="12" fill="#AEAEB2">
                                  {"3 meses"}
                                </text>
                                {" "}
                                <text x="495.0" y="108.0" fontSize="12" fill="#8E8E93" opacity={v.moreOp}>
                                  {"prometido 2,6"}
                                </text>
                                {" "}
                                <text x="546.0" y="149.4" fontSize="12" fill={v.accent}>
                                  {"real"}
                                </text>
                                <text x="546.0" y="161.4" fontSize="12" fill="#8E8E93">
                                  {"se nada fosse feito"}
                                </text>
                                {" "}
                                <text x="28.0" y="168" fontSize="12" fill="#6E6E73">
                                  {"dez/25"}
                                </text>
                                <text x="328.0" y="168" fontSize="12" fill="#6E6E73">
                                  {"jun/26"}
                                </text>
                                <text x="528.0" y="168" fontSize="12" fill="#6E6E73">
                                  {"out/26"}
                                </text>
                                {" "}
                              </svg>
                              {" "}
                              <div style={{ fontSize: "13px", fontWeight: "600", margin: "6px 0 2px" }}>
                                {"Corte de água (%)"}
                              </div>
                              {" "}
                              <svg width="100%" viewBox="0 0 680 160" role="img" aria-label="Corte de água do POÇO-C-077: de 91% para 99%, meta de cair 5 pontos">
                                {" "}
                                <path d="M40 30H540M40 150H540" stroke="#F0F0F2"></path>
                                <text x="14" y="34" fontSize="12" fill="#8E8E93">
                                  {"100"}
                                </text>
                                <text x="26" y="154" fontSize="12" fill="#8E8E93">
                                  {"0"}
                                </text>
                                {" "}
                                <line x1="40" y1="46.8" x2="540" y2="46.8" stroke="#C7C7CC" strokeDasharray="1 3"></line>
                                <text x="546" y="50.8" fontSize="12" fill="#AEAEB2">
                                  {"meta: 86%"}
                                </text>
                                {" "}
                                <polyline points="40.0,54.9 90.0,54.8 140.0,54.7 190.0,49.9 240.0,40.9 290.0,31.8 340.0,31.8 390.0,31.8 440.0,31.8 490.0,31.8 540.0,31.8" fill="none" stroke="#8E8E93" strokeWidth="1.6"></polyline>
                                {" "}
                                <circle cx="490.0" cy="31.2" r="3.5" fill="#A1261B"></circle>
                                <text x="496.0" y="25.2" fontSize="12" fill="#A1261B" fontWeight="600">
                                  {"99%"}
                                </text>
                                {" "}
                              </svg>
                              {" "}
                            </div>
                            {" "}
                            <div style={{ background: "#F5F5F7", borderRadius: "6px", padding: "10px 12px", fontSize: "13px" }}>
                              <span style={{ color: "#6E6E73" }}>
                                {"Lição ·"}
                              </span>
                              {" Exigir intervalo dominante antes de sugerir fechamento de água."}
                            </div>
                            {" "}
                            <div>
                              <div style={{ fontSize: "13px", fontWeight: "600", marginBottom: "2px" }}>
                                {"Histórico do poço"}
                              </div>
                              <svg width="100%" viewBox="0 0 760 150" role="img" aria-label="Produção mensal do POÇO-C-077 de jan/2024 a out/2026 com os serviços marcados">
                                <rect x="34.0" y="35.9" width="12" height="74.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="51.6" y="34.1" width="12" height="75.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="69.2" y="39.0" width="12" height="71.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="86.7" y="31.7" width="12" height="78.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="104.3" y="35.1" width="12" height="74.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="121.9" y="36.0" width="12" height="74.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="139.5" y="35.7" width="12" height="74.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="157.0" y="41.0" width="12" height="69.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="174.6" y="44.4" width="12" height="65.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="192.2" y="39.7" width="12" height="70.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="209.8" y="44.0" width="12" height="66.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="227.3" y="47.2" width="12" height="62.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="244.9" y="44.8" width="12" height="65.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="262.5" y="46.0" width="12" height="64.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="280.1" y="44.5" width="12" height="65.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="297.6" y="50.0" width="12" height="60.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="315.2" y="51.7" width="12" height="58.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="332.8" y="53.1" width="12" height="56.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="350.4" y="49.0" width="12" height="61.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="367.9" y="54.0" width="12" height="56.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="385.5" y="49.6" width="12" height="60.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="403.1" y="55.5" width="12" height="54.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="420.7" y="51.5" width="12" height="58.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="438.2" y="56.6" width="12" height="53.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="455.8" y="57.4" width="12" height="52.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="473.4" y="57.8" width="12" height="52.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="491.0" y="69.6" width="12" height="40.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="508.5" y="90.6" width="12" height="19.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="526.1" y="107.4" width="12" height="2.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="543.7" y="108.3" width="12" height="1.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="561.3" y="107.4" width="12" height="2.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="578.8" y="107.6" width="12" height="2.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="596.4" y="107.6" width="12" height="2.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="614.0" y="107.6" width="12" height="2.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="546.7" y="8" width="6" height="6" rx="3" fill={v.accent}></rect>
                                <text x="555.7" y="15" fontSize="12" fill={v.accent}>
                                  {"água"}
                                </text>
                                <text x="28.0" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/24"}
                                </text>
                                <text x="133.5" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/24"}
                                </text>
                                <text x="238.9" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/25"}
                                </text>
                                <text x="344.4" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/25"}
                                </text>
                                <text x="449.8" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/26"}
                                </text>
                                <text x="555.3" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/26"}
                                </text>
                              </svg>
                            </div>
                            {" "}
                          </section>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                      {v.show2 ? (
                        <>
                          {" "}
                          <section aria-label="Caso POÇO-A-031" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            {" "}
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
                              <div style={{ fontSize: "15px", fontWeight: "600" }}>
                                {"POÇO-A-031 "}
                                <span style={{ fontWeight: "400", color: "#6E6E73" }}>
                                  {"· limpeza · 05/2026"}
                                </span>
                              </div>
                              <span style={{ fontSize: "12px", color: "#6E6E73" }}>
                                {"em observação · 5 de 12 meses"}
                              </span>
                            </div>
                            {" "}
                            <div style={{ display: "grid", gridTemplateColumns: "150px minmax(0,1fr)", gap: "8px 16px", alignItems: "center" }}>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Resolveu o problema"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ color: "#A1261B" }}>
                                  {"✗"}
                                </span>
                                {" Não · óleo em 80% da curva "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"(meta: 90%)"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Custo recuperado"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ display: "inline-block", width: "96px", height: "6px", background: "#F5F5F7", borderRadius: "3px", verticalAlign: "middle", marginRight: "8px" }}>
                                  <span style={{ display: "block", width: "0%", height: "6px", background: "#8E8E93", borderRadius: "3px" }}></span>
                                </span>
                                <span style={{ color: "#8E8E93" }}>
                                  {"…"}
                                </span>
                                {" 0% do custo em 5 meses"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Repetiu em 12 meses"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ color: "#1D1D1F" }}>
                                  {"✓"}
                                </span>
                                {" Não, até agora"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Ganho em 3 meses"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"−0,8 bbl/dia "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"· prometido 1,4"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Causa"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"depósito de parafina "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"— “queda gradual de produção; suspeita de depósito de parafina.”"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Sonda"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"2 dias · US$ 20.538"}
                              </div>
                              {" "}
                            </div>
                            {" "}
                            <div>
                              {" "}
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                <div style={{ fontSize: "13px", fontWeight: "600" }}>
                                  {"Óleo (bbl/dia)"}
                                </div>
                                <button onClick={v.toggleMore} aria-expanded={v.moreAria} style={{ border: "0", background: "transparent", padding: "2px 0", fontSize: "12px", color: "#6E6E73", cursor: "pointer" }}>
                                  {v.moreLbl}
                                </button>
                              </div>
                              {" "}
                              <svg width="100%" viewBox="0 0 680 180" role="img" aria-label="Óleo do POÇO-A-031 em bbl por dia: real contra se nada fosse feito; ganho de -0,8 bbl por dia 3 meses depois">
                                {" "}
                                <path d="M40 30H540M40 90H540M40 150H540" stroke="#F0F0F2"></path>
                                {" "}
                                <polygon points="358.2,75.7 403.6,81.8 449.1,77.6 494.5,76.8 540.0,84.8 540.0,72.7 494.5,71.5 449.1,70.3 403.6,69.1 358.2,67.9" fill={v.accent} opacity="0.10"></polygon>
                                {" "}
                                <line x1="449.1" y1="20" x2="449.1" y2="150" stroke="#E5E5EA"></line>
                                {" "}
                                <polyline points="358.2,68.0 403.6,69.2 449.1,70.5 494.5,71.7 540.0,72.9" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="1 3"></polyline>
                                <text x="546.0" y="100.8" fontSize="12" fill="#AEAEB2">
                                  {"90% da curva"}
                                </text>
                                {" "}
                                <polyline points="40.0,48.4 85.5,50.0 130.9,51.6 176.4,53.1 221.8,54.5 267.3,56.0 312.7,57.4 358.2,58.9 403.6,60.2 449.1,61.7 494.5,63.0 540.0,64.3" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="5 4" opacity={v.moreOp}></polyline>
                                {" "}
                                <polyline points="358.2,51.0 403.6,52.2 449.1,53.4 494.5,54.6 540.0,55.8" fill="none" stroke="#8E8E93" strokeWidth="1.2" strokeDasharray="6 3" opacity={v.moreOp}></polyline>
                                {" "}
                                <polyline points="358.2,67.9 403.6,69.1 449.1,70.3 494.5,71.5 540.0,72.7" fill="none" stroke="#8E8E93" strokeWidth="1.4" strokeDasharray="2 3"></polyline>
                                {" "}
                                <polyline points="40.0,45.7 85.5,53.3 130.9,56.5 176.4,56.8 221.8,55.8 267.3,66.5 312.7,79.0 358.2,75.7 403.6,81.8 449.1,77.6 494.5,76.8 540.0,84.8" fill="none" stroke={v.accent} strokeWidth="2"></polyline>
                                {" "}
                                <rect x="312.7" y="150" width="8.0" height="3" fill="#8E8E93"></rect>
                                <text x="312.7" y="144" fontSize="12" fill="#8E8E93">
                                  {"sonda"}
                                </text>
                                {" "}
                                <text x="454.1" y="70.6" fontSize="12" fill={v.accent} fontWeight="600">
                                  {"-0,8"}
                                </text>
                                <text x="454.1" y="16" fontSize="12" fill="#AEAEB2">
                                  {"3 meses"}
                                </text>
                                {" "}
                                <text x="454.1" y="67.4" fontSize="12" fill="#8E8E93" opacity={v.moreOp}>
                                  {"prometido 1,4"}
                                </text>
                                {" "}
                                <text x="546.0" y="88.8" fontSize="12" fill={v.accent}>
                                  {"real"}
                                </text>
                                <text x="546.0" y="76.7" fontSize="12" fill="#8E8E93">
                                  {"se nada fosse feito"}
                                </text>
                                {" "}
                                <text x="28.0" y="168" fontSize="12" fill="#6E6E73">
                                  {"nov/25"}
                                </text>
                                <text x="300.7" y="168" fontSize="12" fill="#6E6E73">
                                  {"mai/26"}
                                </text>
                                <text x="528.0" y="168" fontSize="12" fill="#6E6E73">
                                  {"out/26"}
                                </text>
                                {" "}
                              </svg>
                              {" "}
                            </div>
                            {" "}
                            <div style={{ background: "#F5F5F7", borderRadius: "6px", padding: "10px 12px", fontSize: "13px" }}>
                              <span style={{ color: "#6E6E73" }}>
                                {"Lição ·"}
                              </span>
                              {" A limpeza não tratou a causa da queda."}
                            </div>
                            {" "}
                            <div>
                              <div style={{ fontSize: "13px", fontWeight: "600", marginBottom: "2px" }}>
                                {"Histórico do poço"}
                              </div>
                              <svg width="100%" viewBox="0 0 760 150" role="img" aria-label="Produção mensal do POÇO-A-031 de jan/2024 a out/2026 com os serviços marcados">
                                <rect x="34.0" y="35.2" width="12" height="74.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="51.6" y="33.7" width="12" height="76.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="69.2" y="31.7" width="12" height="78.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="86.7" y="37.0" width="12" height="73.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="104.3" y="38.9" width="12" height="71.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="121.9" y="34.2" width="12" height="75.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="139.5" y="39.8" width="12" height="70.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="157.0" y="40.7" width="12" height="69.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="174.6" y="44.4" width="12" height="65.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="192.2" y="42.7" width="12" height="67.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="209.8" y="39.9" width="12" height="70.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="227.3" y="42.6" width="12" height="67.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="244.9" y="42.0" width="12" height="68.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="262.5" y="49.1" width="12" height="60.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="280.1" y="44.1" width="12" height="65.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="297.6" y="48.0" width="12" height="62.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="315.2" y="51.9" width="12" height="58.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="332.8" y="52.4" width="12" height="57.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="350.4" y="52.2" width="12" height="57.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="367.9" y="50.2" width="12" height="59.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="385.5" y="49.0" width="12" height="61.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="403.1" y="51.0" width="12" height="59.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="420.7" y="52.2" width="12" height="57.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="438.2" y="56.5" width="12" height="53.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="455.8" y="58.2" width="12" height="51.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="473.4" y="58.4" width="12" height="51.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="491.0" y="57.9" width="12" height="52.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="508.5" y="63.8" width="12" height="46.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="526.1" y="70.7" width="12" height="39.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="543.7" y="68.9" width="12" height="41.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="561.3" y="72.2" width="12" height="37.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="578.8" y="69.9" width="12" height="40.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="596.4" y="69.5" width="12" height="40.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="614.0" y="73.9" width="12" height="36.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="529.1" y="8" width="6" height="6" rx="3" fill={v.accent}></rect>
                                <text x="538.1" y="15" fontSize="12" fill={v.accent}>
                                  {"limpeza"}
                                </text>
                                <text x="28.0" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/24"}
                                </text>
                                <text x="133.5" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/24"}
                                </text>
                                <text x="238.9" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/25"}
                                </text>
                                <text x="344.4" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/25"}
                                </text>
                                <text x="449.8" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/26"}
                                </text>
                                <text x="555.3" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/26"}
                                </text>
                              </svg>
                            </div>
                            {" "}
                          </section>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                      {v.show3 ? (
                        <>
                          {" "}
                          <section aria-label="Caso POÇO-B-029" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            {" "}
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
                              <div style={{ fontSize: "15px", fontWeight: "600" }}>
                                {"POÇO-B-029 "}
                                <span style={{ fontWeight: "400", color: "#6E6E73" }}>
                                  {"· mecânica · 01/2024"}
                                </span>
                              </div>
                            </div>
                            {" "}
                            <div style={{ display: "grid", gridTemplateColumns: "150px minmax(0,1fr)", gap: "8px 16px", alignItems: "center" }}>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Resolveu o problema"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ color: "#1D1D1F" }}>
                                  {"✓"}
                                </span>
                                {" Sim · óleo em 102% da curva "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"(meta: 90%)"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Custo recuperado"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ display: "inline-block", width: "96px", height: "6px", background: "#F5F5F7", borderRadius: "3px", verticalAlign: "middle", marginRight: "8px" }}>
                                  <span style={{ display: "block", width: "100%", height: "6px", background: v.accent, borderRadius: "3px" }}></span>
                                </span>
                                <span style={{ color: "#1D1D1F" }}>
                                  {"✓"}
                                </span>
                                {" pagou em 3 meses "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"(449% do custo)"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Repetiu em 12 meses"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ color: "#1D1D1F" }}>
                                  {"✓"}
                                </span>
                                {" Não"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Ganho em 3 meses"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"+8,2 bbl/dia"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Causa"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"bomba travada por areia "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"— “constatado: bomba travada por areia.”"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Sonda"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"4 dias · US$ 42.977"}
                              </div>
                              {" "}
                            </div>
                            {" "}
                            <div>
                              {" "}
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                <div style={{ fontSize: "13px", fontWeight: "600" }}>
                                  {"Óleo (bbl/dia)"}
                                </div>
                                <button onClick={v.toggleMore} aria-expanded={v.moreAria} style={{ border: "0", background: "transparent", padding: "2px 0", fontSize: "12px", color: "#6E6E73", cursor: "pointer" }}>
                                  {v.moreLbl}
                                </button>
                              </div>
                              {" "}
                              <svg width="100%" viewBox="0 0 680 180" role="img" aria-label="Óleo do POÇO-B-029 em bbl por dia: real contra se nada fosse feito; ganho de 8,2 bbl por dia 3 meses depois">
                                {" "}
                                <path d="M40 30H540M40 90H540M40 150H540" stroke="#F0F0F2"></path>
                                {" "}
                                <polygon points="234.4,53.7 262.2,53.0 290.0,59.9 317.8,61.2 345.6,60.6 373.3,65.4 401.1,66.8 428.9,61.9 456.7,67.8 484.4,67.3 512.2,65.2 540.0,67.7 540.0,150.0 512.2,150.0 484.4,150.0 456.7,150.0 428.9,150.0 401.1,150.0 373.3,150.0 345.6,150.0 317.8,150.0 290.0,150.0 262.2,150.0 234.4,150.0" fill={v.accent} opacity="0.10"></polygon>
                                {" "}
                                <line x1="290.0" y1="20" x2="290.0" y2="150" stroke="#E5E5EA"></line>
                                {" "}
                                <polyline points="234.4,65.5 262.2,66.7 290.0,67.9 317.8,69.0 345.6,70.1 373.3,71.2 401.1,72.3 428.9,73.4 456.7,74.5 484.4,75.5 512.2,76.5 540.0,77.5" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="1 3"></polyline>
                                <text x="546.0" y="166.0" fontSize="12" fill="#AEAEB2">
                                  {"90% da curva"}
                                </text>
                                {" "}
                                <polyline points="40.0,46.6 67.8,48.0 95.6,49.4 123.3,50.8 151.1,52.1 178.9,53.5 206.7,54.8 234.4,56.1 262.2,57.5 290.0,58.8 317.8,60.0 345.6,61.2 373.3,62.5 401.1,63.6 428.9,64.9 456.7,66.1 484.4,67.2 512.2,68.4 540.0,69.4" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="5 4" opacity={v.moreOp}></polyline>
                                {" "}
                                <polyline points="234.4,150.0 262.2,150.0 290.0,150.0 317.8,150.0 345.6,150.0 373.3,150.0 401.1,150.0 428.9,150.0 456.7,150.0 484.4,150.0 512.2,150.0 540.0,150.0" fill="none" stroke="#8E8E93" strokeWidth="1.2" strokeDasharray="6 3" opacity={v.moreOp}></polyline>
                                {" "}
                                <polyline points="234.4,150.0 262.2,150.0 290.0,150.0 317.8,150.0 345.6,150.0 373.3,150.0 401.1,150.0 428.9,150.0 456.7,150.0 484.4,150.0 512.2,150.0 540.0,150.0" fill="none" stroke="#8E8E93" strokeWidth="1.4" strokeDasharray="2 3"></polyline>
                                {" "}
                                <polyline points="40.0,45.7 67.8,51.7 95.6,47.9 123.3,48.4 151.1,115.8 178.9,150.0 206.7,93.7 234.4,53.7 262.2,53.0 290.0,59.9 317.8,61.2 345.6,60.6 373.3,65.4 401.1,66.8 428.9,61.9 456.7,67.8 484.4,67.3 512.2,65.2 540.0,67.7" fill="none" stroke={v.accent} strokeWidth="2"></polyline>
                                {" "}
                                <rect x="206.7" y="150" width="8.0" height="3" fill="#8E8E93"></rect>
                                <text x="206.7" y="144" fontSize="12" fill="#8E8E93">
                                  {"sonda"}
                                </text>
                                {" "}
                                <text x="295.0" y="52.9" fontSize="12" fill={v.accent} fontWeight="600">
                                  {"+8,2"}
                                </text>
                                <text x="295.0" y="16" fontSize="12" fill="#AEAEB2">
                                  {"3 meses"}
                                </text>
                                {" "}
                                <text x="295.0" y="164.0" fontSize="12" fill="#8E8E93" opacity={v.moreOp}>
                                  {"prometido —"}
                                </text>
                                {" "}
                                <text x="546.0" y="71.7" fontSize="12" fill={v.accent}>
                                  {"real"}
                                </text>
                                <text x="546.0" y="154.0" fontSize="12" fill="#8E8E93">
                                  {"se nada fosse feito"}
                                </text>
                                {" "}
                                <text x="28.0" y="168" fontSize="12" fill="#6E6E73">
                                  {"jul/23"}
                                </text>
                                <text x="194.7" y="168" fontSize="12" fill="#6E6E73">
                                  {"jan/24"}
                                </text>
                                <text x="528.0" y="168" fontSize="12" fill="#6E6E73">
                                  {"jan/25"}
                                </text>
                                {" "}
                              </svg>
                              {" "}
                            </div>
                            {" "}
                            <div style={{ background: "#F5F5F7", borderRadius: "6px", padding: "10px 12px", fontSize: "13px" }}>
                              <span style={{ color: "#6E6E73" }}>
                                {"Lição ·"}
                              </span>
                              {" Troca de bomba com causa clara voltou à curva e se pagou rápido."}
                            </div>
                            {" "}
                            <div>
                              <div style={{ fontSize: "13px", fontWeight: "600", marginBottom: "2px" }}>
                                {"Histórico do poço"}
                              </div>
                              <svg width="100%" viewBox="0 0 760 150" role="img" aria-label="Produção mensal do POÇO-B-029 de jan/2024 a out/2026 com os serviços marcados">
                                <rect x="34.0" y="64.6" width="12" height="45.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="51.6" y="32.3" width="12" height="77.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="69.2" y="31.7" width="12" height="78.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="86.7" y="37.3" width="12" height="72.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="104.3" y="38.4" width="12" height="71.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="121.9" y="37.9" width="12" height="72.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="139.5" y="41.7" width="12" height="68.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="157.0" y="42.9" width="12" height="67.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="174.6" y="38.9" width="12" height="71.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="192.2" y="43.7" width="12" height="66.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="209.8" y="43.3" width="12" height="66.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="227.3" y="41.7" width="12" height="68.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="244.9" y="43.6" width="12" height="66.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="262.5" y="46.4" width="12" height="63.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="280.1" y="46.1" width="12" height="63.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="297.6" y="47.7" width="12" height="62.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="315.2" y="49.4" width="12" height="60.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="332.8" y="45.0" width="12" height="65.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="350.4" y="46.0" width="12" height="64.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="367.9" y="48.7" width="12" height="61.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="385.5" y="48.8" width="12" height="61.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="403.1" y="48.6" width="12" height="61.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="420.7" y="54.4" width="12" height="55.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="438.2" y="50.5" width="12" height="59.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="455.8" y="52.3" width="12" height="57.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="473.4" y="52.2" width="12" height="57.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="491.0" y="52.7" width="12" height="57.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="508.5" y="57.9" width="12" height="52.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="526.1" y="53.1" width="12" height="56.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="543.7" y="53.9" width="12" height="56.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="561.3" y="58.5" width="12" height="51.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="578.8" y="57.8" width="12" height="52.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="596.4" y="58.9" width="12" height="51.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="614.0" y="61.1" width="12" height="48.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="37.0" y="8" width="6" height="6" rx="3" fill={v.accent}></rect>
                                <text x="46.0" y="15" fontSize="12" fill={v.accent}>
                                  {"mecânica"}
                                </text>
                                <line x1="40.0" y1="122" x2="201.7" y2="122" stroke="#AEAEB2"></line>
                                <line x1="201.7" y1="118" x2="201.7" y2="126" stroke="#AEAEB2"></line>
                                <text x="205.7" y="126" fontSize="12" fill="#8E8E93">
                                  {"média do campo: 9,2 meses"}
                                </text>
                                <text x="28.0" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/24"}
                                </text>
                                <text x="133.5" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/24"}
                                </text>
                                <text x="238.9" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/25"}
                                </text>
                                <text x="344.4" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/25"}
                                </text>
                                <text x="449.8" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/26"}
                                </text>
                                <text x="555.3" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/26"}
                                </text>
                              </svg>
                            </div>
                            {" "}
                          </section>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                      {v.show4 ? (
                        <>
                          {" "}
                          <section aria-label="Caso POÇO-B-088" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            {" "}
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
                              <div style={{ fontSize: "15px", fontWeight: "600" }}>
                                {"POÇO-B-088 "}
                                <span style={{ fontWeight: "400", color: "#6E6E73" }}>
                                  {"· mecânica · 01/2024"}
                                </span>
                              </div>
                            </div>
                            {" "}
                            <div style={{ display: "grid", gridTemplateColumns: "150px minmax(0,1fr)", gap: "8px 16px", alignItems: "center" }}>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Resolveu o problema"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ color: "#1D1D1F" }}>
                                  {"✓"}
                                </span>
                                {" Sim · óleo em 96% da curva "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"(meta: 90%)"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Custo recuperado"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ display: "inline-block", width: "96px", height: "6px", background: "#F5F5F7", borderRadius: "3px", verticalAlign: "middle", marginRight: "8px" }}>
                                  <span style={{ display: "block", width: "96%", height: "6px", background: "#A1261B", borderRadius: "3px" }}></span>
                                </span>
                                <span style={{ color: "#A1261B" }}>
                                  {"✗"}
                                </span>
                                {" 96% do custo em 12 meses"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Repetiu em 12 meses"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ color: "#A1261B" }}>
                                  {"✗"}
                                </span>
                                {" Sim, mesmo serviço"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Ganho em 3 meses"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"+4,0 bbl/dia"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Causa"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"bomba travada por areia "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"— “constatado: bomba travada por areia.”"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Sonda"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"5 dias · US$ 49.804"}
                              </div>
                              {" "}
                            </div>
                            {" "}
                            <div>
                              {" "}
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                <div style={{ fontSize: "13px", fontWeight: "600" }}>
                                  {"Óleo (bbl/dia)"}
                                </div>
                                <button onClick={v.toggleMore} aria-expanded={v.moreAria} style={{ border: "0", background: "transparent", padding: "2px 0", fontSize: "12px", color: "#6E6E73", cursor: "pointer" }}>
                                  {v.moreLbl}
                                </button>
                              </div>
                              {" "}
                              <svg width="100%" viewBox="0 0 680 180" role="img" aria-label="Óleo do POÇO-B-088 em bbl por dia: real contra se nada fosse feito; ganho de 4,0 bbl por dia 3 meses depois">
                                {" "}
                                <path d="M40 30H540M40 90H540M40 150H540" stroke="#F0F0F2"></path>
                                {" "}
                                <polygon points="234.4,62.3 262.2,56.1 290.0,62.9 317.8,91.3 345.6,121.0 373.3,150.0 401.1,150.0 428.9,150.0 456.7,126.7 484.4,111.2 512.2,108.1 540.0,112.6 540.0,150.0 512.2,150.0 484.4,150.0 456.7,150.0 428.9,150.0 401.1,150.0 373.3,150.0 345.6,150.0 317.8,150.0 290.0,150.0 262.2,150.0 234.4,150.0" fill={v.accent} opacity="0.10"></polygon>
                                {" "}
                                <line x1="290.0" y1="20" x2="290.0" y2="150" stroke="#E5E5EA"></line>
                                {" "}
                                <polyline points="234.4,64.7 262.2,65.9 290.0,67.1 317.8,68.2 345.6,69.2 373.3,70.4 401.1,71.6 428.9,72.6 456.7,73.6 484.4,74.8 512.2,75.8 540.0,76.8" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="1 3"></polyline>
                                <text x="546.0" y="80.8" fontSize="12" fill="#AEAEB2">
                                  {"90% da curva"}
                                </text>
                                {" "}
                                <polyline points="40.0,45.7 67.8,47.0 95.6,48.5 123.3,49.9 151.1,51.2 178.9,52.5 206.7,53.8 234.4,55.2 262.2,56.5 290.0,57.8 317.8,59.2 345.6,60.3 373.3,61.6 401.1,62.9 428.9,64.0 456.7,65.1 484.4,66.5 512.2,67.6 540.0,68.7" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="5 4" opacity={v.moreOp}></polyline>
                                {" "}
                                <polyline points="234.4,150.0 262.2,150.0 290.0,150.0 317.8,150.0 345.6,150.0 373.3,150.0 401.1,150.0 428.9,150.0 456.7,150.0 484.4,150.0 512.2,150.0 540.0,150.0" fill="none" stroke="#8E8E93" strokeWidth="1.2" strokeDasharray="6 3" opacity={v.moreOp}></polyline>
                                {" "}
                                <polyline points="234.4,150.0 262.2,150.0 290.0,150.0 317.8,150.0 345.6,150.0 373.3,150.0 401.1,150.0 428.9,150.0 456.7,150.0 484.4,150.0 512.2,150.0 540.0,150.0" fill="none" stroke="#8E8E93" strokeWidth="1.4" strokeDasharray="2 3"></polyline>
                                {" "}
                                <polyline points="40.0,47.6 67.8,48.5 95.6,52.1 123.3,46.3 151.1,124.1 178.9,150.0 206.7,114.8 234.4,62.3 262.2,56.1 290.0,62.9 317.8,91.3 345.6,121.0 373.3,150.0 401.1,150.0 428.9,150.0 456.7,126.7 484.4,111.2 512.2,108.1 540.0,112.6" fill="none" stroke={v.accent} strokeWidth="2"></polyline>
                                {" "}
                                <rect x="206.7" y="150" width="8.0" height="3" fill="#8E8E93"></rect>
                                <text x="206.7" y="144" fontSize="12" fill="#8E8E93">
                                  {"sonda"}
                                </text>
                                {" "}
                                <text x="295.0" y="55.9" fontSize="12" fill={v.accent} fontWeight="600">
                                  {"+4,0"}
                                </text>
                                <text x="295.0" y="16" fontSize="12" fill="#AEAEB2">
                                  {"3 meses"}
                                </text>
                                {" "}
                                <text x="295.0" y="164.0" fontSize="12" fill="#8E8E93" opacity={v.moreOp}>
                                  {"prometido —"}
                                </text>
                                {" "}
                                <text x="546.0" y="116.6" fontSize="12" fill={v.accent}>
                                  {"real"}
                                </text>
                                <text x="546.0" y="154.0" fontSize="12" fill="#8E8E93">
                                  {"se nada fosse feito"}
                                </text>
                                {" "}
                                <text x="28.0" y="168" fontSize="12" fill="#6E6E73">
                                  {"jul/23"}
                                </text>
                                <text x="194.7" y="168" fontSize="12" fill="#6E6E73">
                                  {"jan/24"}
                                </text>
                                <text x="528.0" y="168" fontSize="12" fill="#6E6E73">
                                  {"jan/25"}
                                </text>
                                {" "}
                              </svg>
                              {" "}
                            </div>
                            {" "}
                            <div style={{ background: "#F5F5F7", borderRadius: "6px", padding: "10px 12px", fontSize: "13px" }}>
                              <span style={{ color: "#6E6E73" }}>
                                {"Lição ·"}
                              </span>
                              {" Falha repetida por areia pede controle de areia, não outra troca de bomba."}
                            </div>
                            {" "}
                            <div>
                              <div style={{ fontSize: "13px", fontWeight: "600", marginBottom: "2px" }}>
                                {"Histórico do poço"}
                              </div>
                              <svg width="100%" viewBox="0 0 760 150" role="img" aria-label="Produção mensal do POÇO-B-088 de jan/2024 a out/2026 com os serviços marcados">
                                <rect x="34.0" y="80.7" width="12" height="29.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="51.6" y="36.9" width="12" height="73.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="69.2" y="31.7" width="12" height="78.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="86.7" y="37.5" width="12" height="72.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="104.3" y="61.1" width="12" height="48.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="121.9" y="85.8" width="12" height="24.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="139.5" y="110.0" width="12" height="0.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="157.0" y="110.0" width="12" height="0.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="174.6" y="110.0" width="12" height="0.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="192.2" y="90.6" width="12" height="19.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="209.8" y="77.7" width="12" height="32.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="227.3" y="75.1" width="12" height="34.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="244.9" y="78.8" width="12" height="31.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="262.5" y="76.6" width="12" height="33.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="280.1" y="77.0" width="12" height="33.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="297.6" y="79.9" width="12" height="30.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="315.2" y="78.4" width="12" height="31.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="332.8" y="81.6" width="12" height="28.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="350.4" y="81.4" width="12" height="28.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="367.9" y="84.5" width="12" height="25.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="385.5" y="90.3" width="12" height="19.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="403.1" y="93.8" width="12" height="16.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="420.7" y="94.1" width="12" height="15.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="438.2" y="87.5" width="12" height="22.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="455.8" y="84.5" width="12" height="25.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="473.4" y="82.3" width="12" height="27.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="491.0" y="84.0" width="12" height="26.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="508.5" y="85.6" width="12" height="24.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="526.1" y="84.5" width="12" height="25.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="543.7" y="85.3" width="12" height="24.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="561.3" y="87.1" width="12" height="22.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="578.8" y="86.4" width="12" height="23.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="596.4" y="87.5" width="12" height="22.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="614.0" y="87.9" width="12" height="22.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="37.0" y="8" width="6" height="6" rx="3" fill={v.accent}></rect>
                                <text x="46.0" y="15" fontSize="12" fill={v.accent}>
                                  {"mecânica"}
                                </text>
                                <rect x="160.0" y="8" width="6" height="6" rx="3" fill="#8E8E93"></rect>
                                <text x="169.0" y="15" fontSize="12" fill="#6E6E73">
                                  {"água"}
                                </text>
                                <rect x="195.2" y="8" width="6" height="6" rx="3" fill="#8E8E93"></rect>
                                <text x="204.2" y="15" fontSize="12" fill="#6E6E73">
                                  {"mecânica"}
                                </text>
                                <rect x="441.2" y="8" width="6" height="6" rx="3" fill="#8E8E93"></rect>
                                <text x="450.2" y="15" fontSize="12" fill="#6E6E73">
                                  {"areia"}
                                </text>
                                <line x1="40.0" y1="122" x2="201.7" y2="122" stroke="#AEAEB2"></line>
                                <line x1="201.7" y1="118" x2="201.7" y2="126" stroke="#AEAEB2"></line>
                                <text x="205.7" y="126" fontSize="12" fill="#8E8E93">
                                  {"média do campo: 9,2 meses"}
                                </text>
                                <text x="28.0" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/24"}
                                </text>
                                <text x="133.5" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/24"}
                                </text>
                                <text x="238.9" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/25"}
                                </text>
                                <text x="344.4" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/25"}
                                </text>
                                <text x="449.8" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/26"}
                                </text>
                                <text x="555.3" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/26"}
                                </text>
                              </svg>
                            </div>
                            {" "}
                          </section>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                      {v.show5 ? (
                        <>
                          {" "}
                          <section aria-label="Caso POÇO-C-011" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            {" "}
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
                              <div style={{ fontSize: "15px", fontWeight: "600" }}>
                                {"POÇO-C-011 "}
                                <span style={{ fontWeight: "400", color: "#6E6E73" }}>
                                  {"· estimulação · 02/2024"}
                                </span>
                              </div>
                            </div>
                            {" "}
                            <div style={{ display: "grid", gridTemplateColumns: "150px minmax(0,1fr)", gap: "8px 16px", alignItems: "center" }}>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Resolveu o problema"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ color: "#A1261B" }}>
                                  {"✗"}
                                </span>
                                {" Não · óleo em 59% da curva "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"(meta: 90%)"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Custo recuperado"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ display: "inline-block", width: "96px", height: "6px", background: "#F5F5F7", borderRadius: "3px", verticalAlign: "middle", marginRight: "8px" }}>
                                  <span style={{ display: "block", width: "0%", height: "6px", background: "#A1261B", borderRadius: "3px" }}></span>
                                </span>
                                <span style={{ color: "#A1261B" }}>
                                  {"✗"}
                                </span>
                                {" 0% do custo em 12 meses"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Repetiu em 12 meses"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                <span style={{ color: "#1D1D1F" }}>
                                  {"✓"}
                                </span>
                                {" Não"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Ganho em 3 meses"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"−1,0 bbl/dia"}
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Causa"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"dano de formação "}
                                <span style={{ color: "#6E6E73" }}>
                                  {"— “objetivo: remover dano de formação (queda lenta de produção sem aumento de água).”"}
                                </span>
                              </div>
                              {" "}
                              <div style={{ fontSize: "13px", color: "#6E6E73" }}>
                                {"Sonda"}
                              </div>
                              <div style={{ fontSize: "13px", color: "#1D1D1F" }}>
                                {"4 dias · US$ 46.187"}
                              </div>
                              {" "}
                            </div>
                            {" "}
                            <div>
                              {" "}
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                <div style={{ fontSize: "13px", fontWeight: "600" }}>
                                  {"Óleo (bbl/dia)"}
                                </div>
                                <button onClick={v.toggleMore} aria-expanded={v.moreAria} style={{ border: "0", background: "transparent", padding: "2px 0", fontSize: "12px", color: "#6E6E73", cursor: "pointer" }}>
                                  {v.moreLbl}
                                </button>
                              </div>
                              {" "}
                              <svg width="100%" viewBox="0 0 680 180" role="img" aria-label="Óleo do POÇO-C-011 em bbl por dia: real contra se nada fosse feito; ganho de -1,0 bbl por dia 3 meses depois">
                                {" "}
                                <path d="M40 30H540M40 90H540M40 150H540" stroke="#F0F0F2"></path>
                                {" "}
                                <polygon points="234.4,92.6 262.2,93.1 290.0,90.7 317.8,90.2 345.6,93.0 373.3,94.9 401.1,94.9 428.9,96.5 456.7,99.9 484.4,94.8 512.2,98.6 540.0,101.7 540.0,90.3 512.2,89.8 484.4,89.3 456.7,88.8 428.9,88.2 401.1,87.7 373.3,87.2 345.6,86.6 317.8,86.1 290.0,85.6 262.2,85.0 234.4,84.5" fill={v.accent} opacity="0.10"></polygon>
                                {" "}
                                <line x1="290.0" y1="20" x2="290.0" y2="150" stroke="#E5E5EA"></line>
                                {" "}
                                <polyline points="234.4,61.6 262.2,62.4 290.0,63.1 317.8,63.9 345.6,64.6 373.3,65.3 401.1,66.0 428.9,66.8 456.7,67.4 484.4,68.1 512.2,68.8 540.0,69.5" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="1 3"></polyline>
                                <text x="546.0" y="73.5" fontSize="12" fill="#AEAEB2">
                                  {"90% da curva"}
                                </text>
                                {" "}
                                <polyline points="40.0,45.9 67.8,46.8 95.6,47.6 123.3,48.5 151.1,49.3 178.9,50.2 206.7,51.0 234.4,51.8 262.2,52.7 290.0,53.5 317.8,54.3 345.6,55.1 373.3,55.9 401.1,56.7 428.9,57.5 456.7,58.3 484.4,59.0 512.2,59.8 540.0,60.6" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="5 4" opacity={v.moreOp}></polyline>
                                {" "}
                                <polyline points="234.4,84.5 262.2,85.0 290.0,85.6 317.8,86.1 345.6,86.6 373.3,87.2 401.1,87.7 428.9,88.2 456.7,88.8 484.4,89.3 512.2,89.8 540.0,90.3" fill="none" stroke="#8E8E93" strokeWidth="1.2" strokeDasharray="6 3" opacity={v.moreOp}></polyline>
                                {" "}
                                <polyline points="234.4,84.5 262.2,85.0 290.0,85.6 317.8,86.1 345.6,86.6 373.3,87.2 401.1,87.7 428.9,88.2 456.7,88.8 484.4,89.3 512.2,89.8 540.0,90.3" fill="none" stroke="#8E8E93" strokeWidth="1.4" strokeDasharray="2 3"></polyline>
                                {" "}
                                <polyline points="40.0,53.8 67.8,45.7 95.6,51.5 123.3,59.7 151.1,66.9 178.9,83.9 206.7,100.6 234.4,92.6 262.2,93.1 290.0,90.7 317.8,90.2 345.6,93.0 373.3,94.9 401.1,94.9 428.9,96.5 456.7,99.9 484.4,94.8 512.2,98.6 540.0,101.7" fill="none" stroke={v.accent} strokeWidth="2"></polyline>
                                {" "}
                                <rect x="206.7" y="150" width="8.0" height="3" fill="#8E8E93"></rect>
                                <text x="206.7" y="144" fontSize="12" fill="#8E8E93">
                                  {"sonda"}
                                </text>
                                {" "}
                                <text x="295.0" y="83.7" fontSize="12" fill={v.accent} fontWeight="600">
                                  {"-1,0"}
                                </text>
                                <text x="295.0" y="16" fontSize="12" fill="#AEAEB2">
                                  {"3 meses"}
                                </text>
                                {" "}
                                <text x="295.0" y="99.6" fontSize="12" fill="#8E8E93" opacity={v.moreOp}>
                                  {"prometido —"}
                                </text>
                                {" "}
                                <text x="546.0" y="105.7" fontSize="12" fill={v.accent}>
                                  {"real"}
                                </text>
                                <text x="546.0" y="106.3" fontSize="12" fill="#8E8E93">
                                  {"se nada fosse feito"}
                                </text>
                                {" "}
                                <text x="28.0" y="168" fontSize="12" fill="#6E6E73">
                                  {"ago/23"}
                                </text>
                                <text x="194.7" y="168" fontSize="12" fill="#6E6E73">
                                  {"fev/24"}
                                </text>
                                <text x="528.0" y="168" fontSize="12" fill="#6E6E73">
                                  {"fev/25"}
                                </text>
                                {" "}
                              </svg>
                              {" "}
                            </div>
                            {" "}
                            <div style={{ background: "#F5F5F7", borderRadius: "6px", padding: "10px 12px", fontSize: "13px" }}>
                              <span style={{ color: "#6E6E73" }}>
                                {"Lição ·"}
                              </span>
                              {" A estimulação não trouxe ganho sobre o cenário sem serviço."}
                            </div>
                            {" "}
                            <div>
                              <div style={{ fontSize: "13px", fontWeight: "600", marginBottom: "2px" }}>
                                {"Histórico do poço"}
                              </div>
                              <svg width="100%" viewBox="0 0 760 150" role="img" aria-label="Produção mensal do POÇO-C-011 de jan/2024 a out/2026 com os serviços marcados">
                                <rect x="34.0" y="31.7" width="12" height="78.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="51.6" y="51.5" width="12" height="58.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="69.2" y="42.0" width="12" height="68.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="86.7" y="42.7" width="12" height="67.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="104.3" y="39.7" width="12" height="70.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="121.9" y="39.2" width="12" height="70.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="139.5" y="42.5" width="12" height="67.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="157.0" y="44.7" width="12" height="65.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="174.6" y="44.8" width="12" height="65.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="192.2" y="46.6" width="12" height="63.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="209.8" y="50.6" width="12" height="59.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="227.3" y="44.6" width="12" height="65.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="244.9" y="49.1" width="12" height="60.9" rx="1" fill="#E5E5EA"></rect>
                                <rect x="262.5" y="52.8" width="12" height="57.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="280.1" y="51.0" width="12" height="59.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="297.6" y="48.5" width="12" height="61.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="315.2" y="53.9" width="12" height="56.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="332.8" y="50.9" width="12" height="59.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="350.4" y="50.4" width="12" height="59.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="367.9" y="56.5" width="12" height="53.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="385.5" y="55.6" width="12" height="54.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="403.1" y="56.6" width="12" height="53.4" rx="1" fill="#E5E5EA"></rect>
                                <rect x="420.7" y="54.9" width="12" height="55.1" rx="1" fill="#E5E5EA"></rect>
                                <rect x="438.2" y="57.5" width="12" height="52.5" rx="1" fill="#E5E5EA"></rect>
                                <rect x="455.8" y="59.0" width="12" height="51.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="473.4" y="58.3" width="12" height="51.7" rx="1" fill="#E5E5EA"></rect>
                                <rect x="491.0" y="59.2" width="12" height="50.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="508.5" y="59.2" width="12" height="50.8" rx="1" fill="#E5E5EA"></rect>
                                <rect x="526.1" y="59.7" width="12" height="50.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="543.7" y="61.7" width="12" height="48.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="561.3" y="63.4" width="12" height="46.6" rx="1" fill="#E5E5EA"></rect>
                                <rect x="578.8" y="61.7" width="12" height="48.3" rx="1" fill="#E5E5EA"></rect>
                                <rect x="596.4" y="64.8" width="12" height="45.2" rx="1" fill="#E5E5EA"></rect>
                                <rect x="614.0" y="63.0" width="12" height="47.0" rx="1" fill="#E5E5EA"></rect>
                                <rect x="54.6" y="8" width="6" height="6" rx="3" fill={v.accent}></rect>
                                <text x="63.6" y="15" fontSize="12" fill={v.accent}>
                                  {"estimulação"}
                                </text>
                                <line x1="57.6" y1="122" x2="219.3" y2="122" stroke="#AEAEB2"></line>
                                <line x1="219.3" y1="118" x2="219.3" y2="126" stroke="#AEAEB2"></line>
                                <text x="223.3" y="126" fontSize="12" fill="#8E8E93">
                                  {"média do campo: 9,2 meses"}
                                </text>
                                <text x="28.0" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/24"}
                                </text>
                                <text x="133.5" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/24"}
                                </text>
                                <text x="238.9" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/25"}
                                </text>
                                <text x="344.4" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/25"}
                                </text>
                                <text x="449.8" y="142" fontSize="12" fill="#6E6E73">
                                  {"jan/26"}
                                </text>
                                <text x="555.3" y="142" fontSize="12" fill="#6E6E73">
                                  {"jul/26"}
                                </text>
                              </svg>
                            </div>
                            {" "}
                          </section>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
              {v.tr ? (
                <>
                  {" "}
                  <div className="kpis-r" style={{ display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center", border: "1px solid #E9E9ED", borderRadius: "14px", padding: "16px 20px" }}>
                    {" "}
                    <svg width="320" viewBox="0 0 260 220" role="img" aria-label="Ganho prometido contra ganho real, por intervenção, últimos 12 meses" style={{ flex: "0 0 320px" }}>
                      <path d="M40 20V200H240" stroke="#D1D1D6" fill="none"></path>
                      <line x1="40.0" y1="200.0" x2="240.0" y2="20.0" stroke="#C7C7CC" strokeDasharray="4 3"></line>
                      <circle cx="102.3" cy="155.5" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="103.5" cy="147.1" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="91.4" cy="150.4" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.8" cy="126.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="102.7" cy="164.8" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="102.7" cy="149.3" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.6" cy="108.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.6" cy="130.2" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="92.6" cy="155.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="92.6" cy="153.4" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.6" cy="130.2" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="102.2" cy="155.6" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="102.2" cy="162.5" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.6" cy="131.8" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="98.7" cy="158.2" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.6" cy="112.4" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="91.1" cy="124.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="101.4" cy="161.9" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.4" cy="116.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.6" cy="50.2" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.4" cy="127.9" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.4" cy="95.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.4" cy="128.3" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="91.3" cy="151.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.6" cy="162.0" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="100.8" cy="162.1" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="97.5" cy="135.6" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="100.8" cy="149.0" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.2" cy="111.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.4" cy="148.6" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.4" cy="118.3" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="99.0" cy="128.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.2" cy="115.6" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="135.7" cy="111.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="91.8" cy="142.4" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="135.7" cy="153.3" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="136.0" cy="125.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="92.5" cy="118.6" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="135.7" cy="136.5" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="135.1" cy="95.8" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="99.9" cy="131.9" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="135.1" cy="128.5" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="134.5" cy="121.9" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="92.2" cy="149.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="100.8" cy="112.3" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="93.7" cy="164.3" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="134.5" cy="140.0" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="101.4" cy="154.8" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="101.4" cy="122.0" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="101.4" cy="162.5" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="134.3" cy="67.9" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="134.3" cy="116.5" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="134.5" cy="127.3" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="134.3" cy="131.6" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="134.0" cy="118.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="134.0" cy="111.0" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="133.7" cy="139.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="98.7" cy="162.6" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="100.8" cy="161.2" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="98.7" cy="171.4" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="100.8" cy="134.0" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="133.4" cy="74.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="99.9" cy="165.4" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="100.8" cy="156.3" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="133.7" cy="111.2" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="134.0" cy="32.9" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="134.0" cy="132.8" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="134.0" cy="162.0" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="92.5" cy="162.8" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="134.0" cy="136.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="133.7" cy="137.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="99.0" cy="141.3" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="133.4" cy="128.9" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="91.3" cy="200.0" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="99.0" cy="140.8" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="132.9" cy="162.0" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="132.9" cy="125.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="132.9" cy="138.8" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="92.6" cy="155.4" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="132.7" cy="134.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="132.6" cy="99.9" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="100.8" cy="138.8" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="132.1" cy="133.8" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="132.6" cy="142.0" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="132.6" cy="135.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="92.2" cy="125.8" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="131.2" cy="139.4" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="131.2" cy="125.0" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="92.6" cy="167.2" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="130.7" cy="113.5" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="101.4" cy="162.0" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="96.3" cy="123.8" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="92.2" cy="164.5" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="130.8" cy="114.6" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="91.8" cy="150.5" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="91.1" cy="161.5" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="131.2" cy="141.5" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="90.9" cy="186.5" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="92.2" cy="145.5" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="130.8" cy="141.4" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="100.8" cy="162.1" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="92.6" cy="162.7" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="130.7" cy="126.9" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="130.7" cy="145.2" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="99.9" cy="147.9" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <circle cx="89.7" cy="153.3" r="3.2" fill="#2C2C2E" opacity="0.4"></circle>
                      <text x="168" y="34" fontSize="11" fill="#8E8E93">
                        {"real = prometido"}
                      </text>
                      <text x="130" y="216" fontSize="11" fill="#6E6E73">
                        {"prometido"}
                      </text>
                      <text x="4" y="14" fontSize="11" fill="#6E6E73">
                        {"real"}
                      </text>
                    </svg>
                    {" "}
                    <div style={{ display: "flex", gap: "40px" }}>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6E6E73" }}>
                          {"Correlação"}
                        </div>
                        <div style={{ fontSize: "24px", fontWeight: "600", marginTop: "2px" }}>
                          {"0,57"}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6E6E73" }}>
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
                  <div style={{ fontSize: "12px", color: "#6E6E73", marginTop: "8px" }}>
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

export default ResultsPage;
