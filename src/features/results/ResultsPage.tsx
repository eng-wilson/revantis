// @ts-nocheck
/* Gerado a partir do protótipo (canvas "Maple", Resultado.dc.html) e ajustado à mão.
   O template e a lógica seguem o protótipo à risca para manter a paridade visual. */
import { Link } from 'react-router-dom';
import { Selo } from '../../app/Selo';
import { DCLogic } from '../../app/dc';

/* Paleta Revantis: Red #C9202D, Carbon #202020, Steel #686B6E, Concrete #C7C9CB, Clay #EDEFF1, Mineral White #F7F7F7 */
const RED = '#C9202D', CARBON = '#202020', STEEL = '#686B6E', CONCRETE = '#C7C9CB', CLAY = '#EDEFF1', MINERAL = '#F7F7F7';
const RED_T = 'rgba(201,32,45,0.09)';

// casos na mesma ordem dos índices usados pela seleção (0..5)
const CASOS = [
  { id: 'POÇO-B-112', tipo: 'água', data: '05/2026', obs: 'em observação · 5 de 12 meses', res: true, met: { k: 'agua', antes: 73, depois: 66, meta: 68 }, custo: 40, custoTxt: 'do custo em 5 meses', pagou: null, rep: false, ateAgora: true, ganho: 3.5, prom: 2.5,
    causa: 'Água por um intervalo dominante', evid: 'Perfilagem de produção indica que ~82% da água entra pelo intervalo canhoneado inferior (637-648 m).', sonda: '8 dias · US$ 91.072', licao: 'Fechamento de água funciona quando a perfilagem mostra um intervalo dominante.' },
  { id: 'POÇO-C-077', tipo: 'água', data: '06/2026', obs: 'em observação · 4 de 12 meses', res: false, met: { k: 'agua', antes: 91, depois: 99, meta: 86 }, custo: 0, custoTxt: 'do custo em 4 meses', pagou: null, rep: false, ateAgora: true, ganho: 0, prom: 2.6,
    causa: 'Água em vários intervalos', evid: 'Perfilagem de produção indica entrada de água distribuída entre os intervalos 1151-1177 m e 1189-1200 m.', sonda: '8 dias · US$ 73.423', licao: 'Exigir intervalo dominante antes de sugerir fechamento de água.' },
  { id: 'POÇO-A-031', tipo: 'limpeza', data: '05/2026', obs: 'em observação · 5 de 12 meses', res: false, met: { k: 'curva', v: 80 }, custo: 0, custoTxt: 'do custo em 5 meses', pagou: null, rep: false, ateAgora: true, ganho: -0.8, prom: 1.4,
    causa: 'Depósito de parafina', evid: 'Queda gradual de produção; suspeita de depósito de parafina.', sonda: '2 dias · US$ 20.538', licao: 'A limpeza não tratou a causa da queda.' },
  { id: 'POÇO-B-029', tipo: 'mecânica', data: '01/2024', obs: 'encerrado', res: true, met: { k: 'curva', v: 102 }, custo: 100, custoTxt: 'pagou em 3 meses · 449% do custo', pagou: true, rep: false, ateAgora: false, ganho: 8.2, prom: null,
    causa: 'Bomba travada por areia', evid: 'Constatado: bomba travada por areia.', sonda: '4 dias · US$ 42.977', licao: 'Troca de bomba com causa clara voltou à curva e se pagou rápido.' },
  { id: 'POÇO-B-088', tipo: 'mecânica', data: '01/2024', obs: 'encerrado', res: true, met: { k: 'curva', v: 96 }, custo: 96, custoTxt: 'do custo em 12 meses', pagou: false, rep: true, ateAgora: false, ganho: 4.0, prom: null,
    causa: 'Bomba travada por areia', evid: 'Constatado: bomba travada por areia.', sonda: '5 dias · US$ 49.804', licao: 'Falha repetida por areia pede controle de areia, não outra troca de bomba.' },
  { id: 'POÇO-C-011', tipo: 'estimulação', data: '02/2024', obs: 'encerrado', res: false, met: { k: 'curva', v: 59 }, custo: 0, custoTxt: 'do custo em 12 meses', pagou: false, rep: false, ateAgora: false, ganho: -1.0, prom: null,
    causa: 'Dano de formação', evid: 'Objetivo: remover dano de formação (queda lenta de produção sem aumento de água).', sonda: '4 dias · US$ 46.187', licao: 'A estimulação não trouxe ganho sobre o cenário sem serviço.' },
];

const num = (n: number) => (n > 0 ? '+' : n < 0 ? '−' : '+') + Math.abs(n).toFixed(1).replace('.', ',');

// desfecho em uma pílula, para a lista
function desfecho(c: any) {
  if (!c.res) return { t: 'Não resolveu', bg: RED_T, fg: RED };
  if (c.rep) return { t: 'Voltou à sonda', bg: RED_T, fg: RED };
  if (c.pagou) return { t: 'Resolveu e pagou', bg: CARBON, fg: '#FFFFFF' };
  return { t: 'Resolveu · pagando', bg: CLAY, fg: CARBON };
}

function Chip({ ok, warn, children }: any) {
  const bg = ok ? CARBON : warn ? RED_T : CLAY, fg = ok ? '#FFFFFF' : warn ? RED : CARBON;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', height: '26px', padding: '0 11px', borderRadius: '999px', background: bg, color: fg, fontSize: '12.5px', fontWeight: 600, whiteSpace: 'nowrap' }}>
      {children}
    </span>
  );
}

function Card({ title, children }: any) {
  return (
    <div style={{ background: MINERAL, borderRadius: '12px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '10px', minWidth: 0 }}>
      <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', color: STEEL }}>
        {title}
      </span>
      {children}
    </div>
  );
}

// barra horizontal 0–max com marca de meta
function Barra({ label, v, max, meta, cor, metaTxt, metaLbl }: any) {
  return (
    <>
    <div style={{ display: 'grid', gridTemplateColumns: '44px minmax(0,1fr) 34px', alignItems: 'center', gap: '8px', fontSize: '12px', color: STEEL }}>
      <span>
        {label}
      </span>
      <span style={{ position: 'relative', height: '10px', borderRadius: '5px', background: CLAY }}>
        <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: Math.min(100, (v / max) * 100) + '%', borderRadius: '5px', background: cor }}></span>
        {meta != null ? <span title={metaTxt} style={{ position: 'absolute', left: (meta / max) * 100 + '%', top: '-4px', bottom: '-4px', width: '2px', background: RED }}></span> : null}
      </span>
      <b style={{ fontWeight: 600, color: CARBON, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
        {v + '%'}
      </b>
    </div>
    {metaLbl ? (
      <div style={{ display: 'grid', gridTemplateColumns: '44px minmax(0,1fr) 34px', gap: '8px', fontSize: '11px', color: RED, marginTop: '-6px' }}>
        <span></span>
        <span style={{ position: 'relative', height: '14px' }}>
          <span style={{ position: 'absolute', left: (meta / max) * 100 + '%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>
            {metaLbl}
          </span>
        </span>
      </div>
    ) : null}
    </>
  );
}

function Anel({ pct, cor }: any) {
  const r = 22, c = 2 * Math.PI * r, p = Math.max(0, Math.min(100, pct));
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" role="img" aria-label={pct + '% do custo recuperado'} style={{ flex: '0 0 60px' }}>
      <circle cx="30" cy="30" r={r} fill="none" stroke={CLAY} strokeWidth="7"></circle>
      <circle cx="30" cy="30" r={r} fill="none" stroke={cor} strokeWidth="7" strokeLinecap={p > 0 ? 'round' : 'butt'} strokeDasharray={(c * p) / 100 + ' ' + c} transform="rotate(-90 30 30)"></circle>
      <text x="30" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={CARBON}>
        {pct + '%'}
      </text>
    </svg>
  );
}

function CasoResumo({ c }: any) {
  const agua = c.met.k === 'agua';
  const corMet = c.res ? CARBON : RED;
  const corCusto = c.pagou ? CARBON : c.pagou === false ? RED : STEEL;
  const maxG = Math.max(Math.abs(c.ganho), c.prom || 0, 0.1);
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
        <div style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '-0.2px', color: CARBON }}>
          {c.id + ' '}
          <span style={{ fontSize: '14px', fontWeight: 400, color: STEEL }}>
            {'· ' + c.tipo + ' · ' + c.data}
          </span>
        </div>
        <span style={{ fontSize: '12px', color: STEEL }}>
          {c.obs + ' · sonda ' + c.sonda}
        </span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        <Chip ok={c.res} warn={!c.res}>
          {c.res ? '✓ Resolveu o problema' : '✗ Não resolveu'}
        </Chip>
        <Chip ok={c.pagou === true} warn={c.pagou === false}>
          {c.pagou ? '✓ Se pagou' : c.pagou === false ? '✗ Não se pagou' : '… Ainda pagando'}
        </Chip>
        <Chip ok={!c.rep} warn={c.rep}>
          {c.rep ? '✗ Voltou à sonda em 12 meses' : '✓ Não repetiu' + (c.ateAgora ? ' até agora' : '')}
        </Chip>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px' }}>
        <Card title={agua ? 'Corte de água' : 'Óleo vs. curva'}>
          {agua ? (
            <>
              <Barra label="antes" v={c.met.antes} max={100} meta={c.met.meta} cor={CONCRETE} metaTxt={'meta ' + c.met.meta + '%'} />
              <Barra metaLbl={'meta ≤ ' + c.met.meta + '%'} label="depois" v={c.met.depois} max={100} meta={c.met.meta} cor={corMet} metaTxt={'meta ' + c.met.meta + '%'} />
            </>
          ) : (
            <Barra label="depois" metaLbl="meta 90%" v={c.met.v} max={120} meta={90} cor={corMet} metaTxt="meta 90%" />
          )}
        </Card>
        <Card title="Custo recuperado">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Anel pct={c.custo} cor={corCusto} />
            <span style={{ fontSize: '12.5px', color: STEEL, lineHeight: '1.4' }}>
              {c.custoTxt}
            </span>
          </div>
        </Card>
        <Card title="Ganho em 3 meses">
          <span style={{ fontSize: '24px', fontWeight: 700, letterSpacing: '-0.4px', color: c.ganho > 0 ? '#217A43' : c.ganho < 0 ? RED : CARBON, lineHeight: '1' }}>
            {num(c.ganho)}
            <span style={{ fontSize: '12.5px', fontWeight: 400, color: STEEL, marginLeft: '4px' }}>
              {'bbl/dia'}
            </span>
          </span>
          {c.prom != null ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {[['real', Math.max(0, c.ganho), CARBON], ['prometido', c.prom, CONCRETE]].map(([l, x, cor]: any) => (
                <div key={l} style={{ display: 'grid', gridTemplateColumns: '62px minmax(0,1fr) 26px', alignItems: 'center', gap: '8px', fontSize: '12px', color: STEEL }}>
                  <span>
                    {l}
                  </span>
                  <span style={{ height: '8px', borderRadius: '4px', background: CLAY, overflow: 'hidden' }}>
                    <span style={{ display: 'block', height: '8px', width: (x / maxG) * 100 + '%', background: cor, borderRadius: '4px' }}></span>
                  </span>
                  <span style={{ textAlign: 'right', color: CARBON, fontVariantNumeric: 'tabular-nums' }}>
                    {(l === 'real' ? c.ganho : x).toFixed(1).replace('.', ',')}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <span style={{ fontSize: '12px', color: STEEL }}>
              {'Caso anterior ao ranking: sem ganho prometido.'}
            </span>
          )}
        </Card>
      </div>
      <details className="evid" style={{ fontSize: '12.5px' }}>
        <summary style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', cursor: 'pointer', listStyle: 'none' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', height: '24px', padding: '0 10px', borderRadius: '6px', background: CLAY, color: CARBON }}>
            <span style={{ color: STEEL }}>
              {'Causa'}
            </span>
            <b style={{ fontWeight: 600 }}>
              {c.causa}
            </b>
          </span>
          <span className="evid-l" style={{ color: STEEL, textDecoration: 'underline', textUnderlineOffset: '2px' }}>
            {'ver evidência'}
          </span>
        </summary>
        <div style={{ marginTop: '8px', padding: '8px 12px', borderLeft: '2px solid ' + CONCRETE, color: STEEL, lineHeight: '1.45' }}>
          {'“' + c.evid + '”'}
        </div>
      </details>
    </>
  );
}

function LegendaOleo() {
  const item = (el: any, t: string) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
      {el}
      {t}
    </span>
  );
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px 16px' }}>
      <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', color: STEEL }}>
        {'Óleo (bbl/dia)'}
      </span>
      <span style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 14px', fontSize: '11.5px', color: STEEL }}>
        {item(<span style={{ width: '16px', height: '2px', background: CARBON }}></span>, 'real')}
        {item(<span style={{ width: '16px', borderTop: '2px dotted #8E8E93' }}></span>, 'se nada fosse feito')}
        {item(<span style={{ width: '16px', borderTop: '2px dashed #8E8E93' }}></span>, 'prometido')}
        {item(<span style={{ width: '12px', height: '10px', background: 'rgba(32,32,32,0.12)' }}></span>, 'ganho')}
        {item(<span style={{ width: '8px', height: '3px', background: '#8E8E93' }}></span>, 'sonda')}
      </span>
    </div>
  );
}

function Licao({ t }: any) {
  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', padding: '12px 16px', borderRadius: '10px', background: '#FFFFFF', border: '1px solid ' + CLAY, borderLeft: '3px solid ' + RED }}>
      <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke={RED} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: '0 0 18px', marginTop: '1px' }}>
        <path d="M5.5 10.5a4.5 4.5 0 1 1 5 0V12h-5z"></path>
        <path d="M6 14h4"></path>
      </svg>
      <span style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
        <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', color: STEEL }}>
          {'Lição para o ranking'}
        </span>
        <span style={{ fontSize: '14px', lineHeight: '1.45', color: CARBON }}>
          {t}
        </span>
      </span>
    </div>
  );
}

function ListaCasos({ casos }: any) {
  return (
    <>
      <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', color: STEEL, padding: '2px 10px 8px' }}>
        {casos.length + ' casos · mais recentes primeiro'}
      </div>
      {casos.map((c: any) => {
        const d = desfecho(c);
        return (
          <button key={c.id} type="button" onClick={c.pick} aria-pressed={c.on ? 'true' : 'false'} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', width: '100%', textAlign: 'left', border: '0', borderRadius: '8px', padding: '10px', marginBottom: '2px', background: c.on ? 'rgba(201,32,45,0.06)' : 'transparent', boxShadow: c.on ? 'inset 3px 0 0 ' + RED : 'none', cursor: 'pointer', fontFamily: 'inherit', color: CARBON }}>
            <span style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
              <b style={{ fontSize: '13px', fontWeight: 600 }}>
                {c.id}
              </b>
              <span style={{ fontSize: '12px', color: STEEL }}>
                {c.tipo + ' · ' + c.data}
              </span>
            </span>
            <span style={{ flex: '0 0 auto', height: '22px', display: 'inline-flex', alignItems: 'center', padding: '0 9px', borderRadius: '999px', background: d.bg, color: d.fg, fontSize: '11.5px', fontWeight: 600, whiteSpace: 'nowrap' }}>
              {d.t}
            </span>
          </button>
        );
      })}
    </>
  );
}


const css = "body{margin:0;font-family:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"Inter\",\"Helvetica Neue\",sans-serif;-webkit-font-smoothing:antialiased}\na{color:#2C2C2E;text-decoration:none}a:hover{color:#000000}\nbutton,input{font-family:inherit}\n.cl button>span:first-child{display:flex;flex-direction:column;line-height:1.35;white-space:nowrap}.cl button>span:first-child>span:last-child{font-size:12px}.evid summary::-webkit-details-marker{display:none}.evid[open] .evid-l{display:none}.fade{animation:rvFade .2s ease-out}@keyframes rvFade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}.kpis>div{background:#F7F7F9;border-radius:12px;padding:14px}\n.kpis>div>div:nth-child(2){font-size:26px!important;font-weight:700!important;letter-spacing:-0.5px;line-height:1.15}\n.kpis>div:nth-child(2)>div:nth-child(2){color:#217A43}\n.bars [role=img]{height:8px!important;background:#EDEDF0!important;border-radius:4px!important;overflow:hidden}\n.bars [role=img]>div{height:8px!important;background:#217A43!important;border-radius:4px!important}\n*{scrollbar-width:thin;scrollbar-color:rgba(60,60,67,0.22) transparent}*::-webkit-scrollbar{width:8px;height:8px}*::-webkit-scrollbar-track,*::-webkit-scrollbar-corner{background:transparent}*::-webkit-scrollbar-thumb{background:rgba(60,60,67,0.2);border-radius:999px;border:2px solid transparent;background-clip:content-box}*::-webkit-scrollbar-thumb:hover{background:rgba(60,60,67,0.38);background-clip:content-box}\nh1{font-size:24px!important;font-weight:600!important;letter-spacing:-0.2px!important}h1::after{content:\"\";display:block;width:28px;height:3px;border-radius:2px;background:#C9202D;margin-top:8px}[style*=\"color:#1E8E3E\" i],[style*=\"color: #1E8E3E\" i],[style*=\"color: rgb(30, 142, 62)\"],[style*=\"color:#1E6B30\" i],[style*=\"color: #1E6B30\" i],[style*=\"color: rgb(30, 107, 48)\"],[style*=\"color:#248A3D\" i],[style*=\"color: #248A3D\" i],[style*=\"color: rgb(36, 138, 61)\"]{color:#217A43!important}[style*=\"color:#A1261B\" i],[style*=\"color: #A1261B\" i],[style*=\"color: rgb(161, 38, 27)\"],[style*=\"color:#B3261E\" i],[style*=\"color: #B3261E\" i],[style*=\"color: rgb(179, 38, 30)\"],[style*=\"color:#D70015\" i],[style*=\"color: #D70015\" i],[style*=\"color: rgb(215, 0, 21)\"],[style*=\"color:#C4261D\" i],[style*=\"color: #C4261D\" i],[style*=\"color: rgb(196, 38, 29)\"]{color:#B42318!important}[style*=\"color:#8A4B00\" i],[style*=\"color: #8A4B00\" i],[style*=\"color: rgb(138, 75, 0)\"],[style*=\"color:#B25E00\" i],[style*=\"color: #B25E00\" i],[style*=\"color: rgb(178, 94, 0)\"]{color:#A15C08!important}[style*=\"color:#0A64D6\" i],[style*=\"color: #0A64D6\" i],[style*=\"color: rgb(10, 100, 214)\"],[style*=\"color:#0A4FA8\" i],[style*=\"color: #0A4FA8\" i],[style*=\"color: rgb(10, 79, 168)\"]{color:#2563A9!important}[style*=\"color:#5856D6\" i],[style*=\"color: #5856D6\" i],[style*=\"color: rgb(88, 86, 214)\"],[style*=\"color:#3634A3\" i],[style*=\"color: #3634A3\" i],[style*=\"color: rgb(54, 52, 163)\"]{color:#6255B8!important}";

class ResultsPage extends DCLogic {
  constructor(props) { super(props); this.state = { sel: 1, per: 'p12', tab: 'c', more: false, how: false }; }
  renderVals() {
    const accent = this.props.accent ?? '#202020';
    const st = this.state || {};
    const per = st.per || 'p12', tab = st.tab || 'c', more = !!st.more, how = !!st.how;
    const vis = [1, 0, 2, 5, 3, 4];
    const sel = st.sel != null ? st.sel : vis[0];
    const eff = vis.includes(sel) ? sel : vis[0];
    const SH = '0 1px 2px rgba(0,0,0,0.12)';
    const go = (k) => () => this.setState({ tab: k });
    const tabs = [{ k: 'c', label: 'Casos' }, { k: 'b', label: 'Por tipo de serviço' }, { k: 'r', label: 'Confiança do ranking' }].map((t) => ({ ...t, on: tab === t.k, go: go(t.k) }));
    const kpis = [
      { label: 'Resolveram o problema', selo: 'calcSucesso', big: '71%', sub: '268 de 376', c: '#217A43' },
      { label: 'Já se pagaram', big: '68%', sub: '256 de 376', c: '#1D1D1F' },
      { label: 'Voltaram à sonda em 12 meses', big: '13%', sub: '48 de 376', c: '#1D1D1F' }
    ];
    const bars = [['Mecânica', 185, 220], ['Limpeza', 22, 36], ['Água · um intervalo dominante', 26, 43], ['Areia', 18, 32], ['Estimulação', 17, 35], ['Água · vários intervalos', 0, 10]]
      .map(([t, n, d]) => ({ t, n, d, w: Math.round((n / d) * 100) + '%', pct: Math.round((n / d) * 100) + '%' }));
    return {
      accent, tabs, kpis, bars, tb: tab === 'b',
      p12: per === 'p12', pall: per === 'pall',
      setP12: () => this.setState({ per: 'p12' }), setPall: () => this.setState({ per: 'pall' }),
      b12: per === 'p12' ? '#FFFFFF' : 'transparent', ball: per === 'pall' ? '#FFFFFF' : 'transparent',
      s12: per === 'p12' ? SH : 'none', sall: per === 'pall' ? SH : 'none',
      a12: per === 'p12' ? 'true' : 'false', aall: per === 'pall' ? 'true' : 'false',
      how, toggleHow: () => this.setState({ how: !how }), howLbl: how ? 'Ocultar como medimos' : 'Como medimos', howAria: how ? 'true' : 'false',
      tc: tab === 'c', tr: tab === 'r', selKey: eff, caso: CASOS[eff], casos: vis.map((i) => ({ ...CASOS[i], on: i === eff, pick: () => this.setState({ sel: i }) })),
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
      <div style={{ height: "100vh", minHeight: "600px", background: "#FFFFFF", boxSizing: "border-box" }}>
        {" "}
        <div style={{ width: "100%", height: "100%", background: "#FFFFFF", overflow: "hidden", color: "#1D1D1F", fontSize: "13px", display: "flex", flexDirection: "column" }}>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", minHeight: "52px", padding: "8px 16px", borderBottom: "1px solid #E3E3E8", background: "#F6F6F8" }}>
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
            </nav>
            {" "}
            <main style={{ flex: "999 1 560px", minWidth: "0", minHeight: "0", padding: "20px 24px 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
              {" "}
              <header style={{ display: "flex", alignItems: "baseline", gap: "10px", flex: "0 0 auto" }}>
                <h1 style={{ margin: "0", lineHeight: "1.1" }}>
                  {"Resultados"}
                </h1>
                <Selo id="simBase" />
              </header>
              <div aria-label="Resumo desde jan/2024" style={{ flex: "0 0 auto", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 36px", margin: "16px 0 4px" }}>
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
                  {"376 intervenções avaliadas desde jan/2024 · 53 em observação"}
                </span>
              </div>
              <div role="tablist" aria-label="Visão" style={{ flex: "0 0 auto", display: "flex", borderBottom: "1px solid #E8E8EC", margin: "14px 0" }}>
                {v.tabs.map((t: any) => (
                  <button key={t.k} role="tab" onClick={t.go} aria-selected={t.on ? "true" : "false"} style={{ border: "0", background: "transparent", padding: "6px 0", marginRight: "22px", fontSize: "13px", cursor: "pointer", color: t.on ? "#1D1D1F" : "#5E6164", fontWeight: t.on ? "600" : "400", boxShadow: t.on ? "inset 0 -2px 0 #C9202D" : "none" }}>
                    {t.label}
                  </button>
                ))}
              </div>
              {v.tb ? (
                <section aria-label="Resolveram o problema, por tipo de serviço" style={{ flex: "1", minHeight: "0", overflowY: "auto", border: "1px solid #E9E9ED", borderRadius: "14px", padding: "20px 24px", boxSizing: "border-box" }}>
                  <div style={{ fontSize: "15px", fontWeight: "600", marginBottom: "16px" }}>
                    {"Resolveram o problema, por tipo de serviço"}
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
                          <b style={{ fontWeight: "600", color: "#1D1D1F" }}>
                            {b.pct}
                          </b>
                          {" · " + b.n + " de " + b.d}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize: "12.5px", color: "#5E6164", marginTop: "20px", maxWidth: "760px", lineHeight: "1.5" }}>
                    {"Água com vários intervalos nunca resolveu: o ranking deixou de sugerir fechamento de água sem perfilagem que mostre um intervalo dominante."}
                  </div>
                </section>
              ) : null}
              {v.tc ? (
                <>
                  {" "}
                  <div style={{ flex: "1", minHeight: "0", display: "flex", gap: "0", alignItems: "stretch", border: "1px solid #E9E9ED", borderRadius: "14px", padding: "14px 16px", boxSizing: "border-box" }}>
                    {" "}
                    <div className="cl" style={{ flex: "0 0 330px", minHeight: "0", overflowY: "auto", paddingRight: "20px", boxSizing: "border-box" }}>
                      <ListaCasos casos={v.casos} />
                    </div>
                    {" "}
                    <div className="fade" key={"c" + v.selKey} style={{ flex: "1", minWidth: "0", minHeight: "0", overflowY: "auto", borderLeft: "1px solid #E8E8EC", paddingLeft: "24px", boxSizing: "border-box" }}>
                      {" "}
                      {v.show0 ? (
                        <>
                          {" "}
                          <section aria-label="Caso POÇO-B-112" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            <CasoResumo c={v.caso} />
                            <div>
                              {" "}
                              <LegendaOleo />
                              {" "}
                              <svg width="100%" viewBox="0 0 720 180" role="img" style={{ display: "block", maxWidth: "820px" }} aria-label="Óleo do POÇO-B-112 em bbl por dia: real contra se nada fosse feito; ganho de 3,5 bbl por dia 3 meses depois">
                                {" "}
                                <path d="M40 30H540M40 90H540M40 150H540" stroke="#F0F0F2"></path>
                                {" "}
                                <polygon points="358.2,60.2 403.6,63.6 449.1,64.8 494.5,60.2 540.0,68.3 540.0,111.9 494.5,111.7 449.1,111.4 403.6,111.0 358.2,110.7" fill={v.accent} opacity="0.10"></polygon>
                                {" "}
                                <line x1="449.1" y1="20" x2="449.1" y2="150" stroke="#E5E5EA"></line>
                                {" "}
                                <polyline points="40.0,45.7 85.5,46.5 130.9,47.2 176.4,48.0 221.8,48.8 267.3,49.5 312.7,50.4 358.2,51.1 403.6,51.9 449.1,52.6 494.5,53.3 540.0,54.1" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="5 4"></polyline>
                                {" "}
                                <polyline points="358.2,76.1 403.6,76.4 449.1,76.8 494.5,77.1 540.0,77.3" fill="none" stroke="#8E8E93" strokeWidth="1.2" strokeDasharray="6 3"></polyline>
                                {" "}
                                <polyline points="358.2,110.7 403.6,111.0 449.1,111.4 494.5,111.7 540.0,111.9" fill="none" stroke="#8E8E93" strokeWidth="1.4" strokeDasharray="2 3"></polyline>
                                {" "}
                                <polyline points="40.0,52.3 85.5,51.5 130.9,47.2 176.4,52.0 221.8,82.2 267.3,110.4 312.7,80.9 358.2,60.2 403.6,63.6 449.1,64.8 494.5,60.2 540.0,68.3" fill="none" stroke={v.accent} strokeWidth="2"></polyline>
                                {" "}
                                <rect x="312.7" y="150" width="8.0" height="3" fill="#8E8E93"></rect>
                                {" "}
                                <text x="454.1" y="57.8" fontSize="12" fill={v.accent} fontWeight="600">
                                  {"+3,5"}
                                </text>
                                <text x="454.1" y="16" fontSize="12" fill="#AEAEB2">
                                  {"3 meses"}
                                </text>
                                {" "}
                                <text x="454.1" y="90.8" fontSize="12" fill="#8E8E93">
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
                              {" "}
                            </div>
                            {" "}
                            <Licao t={v.caso.licao} />
                            {" "}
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
                            <CasoResumo c={v.caso} />
                            <div>
                              {" "}
                              <LegendaOleo />
                              {" "}
                              <svg width="100%" viewBox="0 0 720 180" role="img" style={{ display: "block", maxWidth: "820px" }} aria-label="Óleo do POÇO-C-077 em bbl por dia: real contra se nada fosse feito; ganho de 0,0 bbl por dia 3 meses depois">
                                {" "}
                                <path d="M40 30H540M40 90H540M40 150H540" stroke="#F0F0F2"></path>
                                {" "}
                                <polygon points="390.0,145.2 440.0,145.4 490.0,145.4 540.0,145.4 540.0,145.4 490.0,145.4 440.0,145.4 390.0,145.2" fill={v.accent} opacity="0.10"></polygon>
                                {" "}
                                <line x1="490.0" y1="20" x2="490.0" y2="150" stroke="#E5E5EA"></line>
                                {" "}
                                <polyline points="40.0,45.7 90.0,47.1 140.0,48.3 190.0,49.5 240.0,50.6 290.0,51.8 340.0,53.2 390.0,54.4 440.0,55.4 490.0,56.6 540.0,57.8" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="5 4"></polyline>
                                {" "}
                                <polyline points="390.0,93.8 440.0,94.0 490.0,94.0 540.0,94.0" fill="none" stroke="#8E8E93" strokeWidth="1.2" strokeDasharray="6 3"></polyline>
                                {" "}
                                <polyline points="390.0,145.2 440.0,145.4 490.0,145.4 540.0,145.4" fill="none" stroke="#8E8E93" strokeWidth="1.4" strokeDasharray="2 3"></polyline>
                                {" "}
                                <polyline points="40.0,49.7 90.0,51.0 140.0,51.8 190.0,74.0 240.0,113.6 290.0,145.2 340.0,146.8 390.0,145.2 440.0,145.4 490.0,145.4 540.0,145.4" fill="none" stroke={v.accent} strokeWidth="2"></polyline>
                                {" "}
                                <rect x="340.0" y="150" width="8.0" height="3" fill="#8E8E93"></rect>
                                {" "}
                                <text x="495.0" y="138.4" fontSize="12" fill={v.accent} fontWeight="600">
                                  {"+0,0"}
                                </text>
                                <text x="495.0" y="16" fontSize="12" fill="#AEAEB2">
                                  {"3 meses"}
                                </text>
                                {" "}
                                <text x="495.0" y="108.0" fontSize="12" fill="#8E8E93">
                                  {"prometido 2,6"}
                                </text>
                                {" "}
                                <text x="546.0" y="140" fontSize="12" fill={v.accent}>
                                  {"real ≈ se nada fosse feito"}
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
                              {" "}
                            </div>
                            {" "}
                            <Licao t={v.caso.licao} />
                            {" "}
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
                            <CasoResumo c={v.caso} />
                            <div>
                              {" "}
                              <LegendaOleo />
                              {" "}
                              <svg width="100%" viewBox="0 0 720 180" role="img" style={{ display: "block", maxWidth: "820px" }} aria-label="Óleo do POÇO-A-031 em bbl por dia: real contra se nada fosse feito; ganho de -0,8 bbl por dia 3 meses depois">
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
                                <polyline points="40.0,48.4 85.5,50.0 130.9,51.6 176.4,53.1 221.8,54.5 267.3,56.0 312.7,57.4 358.2,58.9 403.6,60.2 449.1,61.7 494.5,63.0 540.0,64.3" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="5 4"></polyline>
                                {" "}
                                <polyline points="358.2,51.0 403.6,52.2 449.1,53.4 494.5,54.6 540.0,55.8" fill="none" stroke="#8E8E93" strokeWidth="1.2" strokeDasharray="6 3"></polyline>
                                {" "}
                                <polyline points="358.2,67.9 403.6,69.1 449.1,70.3 494.5,71.5 540.0,72.7" fill="none" stroke="#8E8E93" strokeWidth="1.4" strokeDasharray="2 3"></polyline>
                                {" "}
                                <polyline points="40.0,45.7 85.5,53.3 130.9,56.5 176.4,56.8 221.8,55.8 267.3,66.5 312.7,79.0 358.2,75.7 403.6,81.8 449.1,77.6 494.5,76.8 540.0,84.8" fill="none" stroke={v.accent} strokeWidth="2"></polyline>
                                {" "}
                                <rect x="312.7" y="150" width="8.0" height="3" fill="#8E8E93"></rect>
                                {" "}
                                <text x="454.1" y="70.6" fontSize="12" fill={v.accent} fontWeight="600">
                                  {"-0,8"}
                                </text>
                                <text x="454.1" y="16" fontSize="12" fill="#AEAEB2">
                                  {"3 meses"}
                                </text>
                                {" "}
                                <text x="454.1" y="67.4" fontSize="12" fill="#8E8E93">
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
                            <Licao t={v.caso.licao} />
                            {" "}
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
                            <CasoResumo c={v.caso} />
                            <div>
                              {" "}
                              <LegendaOleo />
                              {" "}
                              <svg width="100%" viewBox="0 0 720 180" role="img" style={{ display: "block", maxWidth: "820px" }} aria-label="Óleo do POÇO-B-029 em bbl por dia: real contra se nada fosse feito; ganho de 8,2 bbl por dia 3 meses depois">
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
                                <polyline points="40.0,46.6 67.8,48.0 95.6,49.4 123.3,50.8 151.1,52.1 178.9,53.5 206.7,54.8 234.4,56.1 262.2,57.5 290.0,58.8 317.8,60.0 345.6,61.2 373.3,62.5 401.1,63.6 428.9,64.9 456.7,66.1 484.4,67.2 512.2,68.4 540.0,69.4" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="5 4"></polyline>
                                {" "}
                                <polyline points="234.4,150.0 262.2,150.0 290.0,150.0 317.8,150.0 345.6,150.0 373.3,150.0 401.1,150.0 428.9,150.0 456.7,150.0 484.4,150.0 512.2,150.0 540.0,150.0" fill="none" stroke="#8E8E93" strokeWidth="1.2" strokeDasharray="6 3"></polyline>
                                {" "}
                                <polyline points="234.4,150.0 262.2,150.0 290.0,150.0 317.8,150.0 345.6,150.0 373.3,150.0 401.1,150.0 428.9,150.0 456.7,150.0 484.4,150.0 512.2,150.0 540.0,150.0" fill="none" stroke="#8E8E93" strokeWidth="1.4" strokeDasharray="2 3"></polyline>
                                {" "}
                                <polyline points="40.0,45.7 67.8,51.7 95.6,47.9 123.3,48.4 151.1,115.8 178.9,150.0 206.7,93.7 234.4,53.7 262.2,53.0 290.0,59.9 317.8,61.2 345.6,60.6 373.3,65.4 401.1,66.8 428.9,61.9 456.7,67.8 484.4,67.3 512.2,65.2 540.0,67.7" fill="none" stroke={v.accent} strokeWidth="2"></polyline>
                                {" "}
                                <rect x="206.7" y="150" width="8.0" height="3" fill="#8E8E93"></rect>
                                {" "}
                                <text x="295.0" y="52.9" fontSize="12" fill={v.accent} fontWeight="600">
                                  {"+8,2"}
                                </text>
                                <text x="295.0" y="16" fontSize="12" fill="#AEAEB2">
                                  {"3 meses"}
                                </text>
                                {" "}
                                <text x="295.0" y="164.0" fontSize="12" fill="#8E8E93">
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
                            <Licao t={v.caso.licao} />
                            {" "}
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
                            <CasoResumo c={v.caso} />
                            <div>
                              {" "}
                              <LegendaOleo />
                              {" "}
                              <svg width="100%" viewBox="0 0 720 180" role="img" style={{ display: "block", maxWidth: "820px" }} aria-label="Óleo do POÇO-B-088 em bbl por dia: real contra se nada fosse feito; ganho de 4,0 bbl por dia 3 meses depois">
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
                                <polyline points="40.0,45.7 67.8,47.0 95.6,48.5 123.3,49.9 151.1,51.2 178.9,52.5 206.7,53.8 234.4,55.2 262.2,56.5 290.0,57.8 317.8,59.2 345.6,60.3 373.3,61.6 401.1,62.9 428.9,64.0 456.7,65.1 484.4,66.5 512.2,67.6 540.0,68.7" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="5 4"></polyline>
                                {" "}
                                <polyline points="234.4,150.0 262.2,150.0 290.0,150.0 317.8,150.0 345.6,150.0 373.3,150.0 401.1,150.0 428.9,150.0 456.7,150.0 484.4,150.0 512.2,150.0 540.0,150.0" fill="none" stroke="#8E8E93" strokeWidth="1.2" strokeDasharray="6 3"></polyline>
                                {" "}
                                <polyline points="234.4,150.0 262.2,150.0 290.0,150.0 317.8,150.0 345.6,150.0 373.3,150.0 401.1,150.0 428.9,150.0 456.7,150.0 484.4,150.0 512.2,150.0 540.0,150.0" fill="none" stroke="#8E8E93" strokeWidth="1.4" strokeDasharray="2 3"></polyline>
                                {" "}
                                <polyline points="40.0,47.6 67.8,48.5 95.6,52.1 123.3,46.3 151.1,124.1 178.9,150.0 206.7,114.8 234.4,62.3 262.2,56.1 290.0,62.9 317.8,91.3 345.6,121.0 373.3,150.0 401.1,150.0 428.9,150.0 456.7,126.7 484.4,111.2 512.2,108.1 540.0,112.6" fill="none" stroke={v.accent} strokeWidth="2"></polyline>
                                {" "}
                                <rect x="206.7" y="150" width="8.0" height="3" fill="#8E8E93"></rect>
                                {" "}
                                <text x="295.0" y="55.9" fontSize="12" fill={v.accent} fontWeight="600">
                                  {"+4,0"}
                                </text>
                                <text x="295.0" y="16" fontSize="12" fill="#AEAEB2">
                                  {"3 meses"}
                                </text>
                                {" "}
                                <text x="295.0" y="164.0" fontSize="12" fill="#8E8E93">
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
                            <Licao t={v.caso.licao} />
                            {" "}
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
                            <CasoResumo c={v.caso} />
                            <div>
                              {" "}
                              <LegendaOleo />
                              {" "}
                              <svg width="100%" viewBox="0 0 720 180" role="img" style={{ display: "block", maxWidth: "820px" }} aria-label="Óleo do POÇO-C-011 em bbl por dia: real contra se nada fosse feito; ganho de -1,0 bbl por dia 3 meses depois">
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
                                <polyline points="40.0,45.9 67.8,46.8 95.6,47.6 123.3,48.5 151.1,49.3 178.9,50.2 206.7,51.0 234.4,51.8 262.2,52.7 290.0,53.5 317.8,54.3 345.6,55.1 373.3,55.9 401.1,56.7 428.9,57.5 456.7,58.3 484.4,59.0 512.2,59.8 540.0,60.6" fill="none" stroke="#C7C7CC" strokeWidth="1.2" strokeDasharray="5 4"></polyline>
                                {" "}
                                <polyline points="234.4,84.5 262.2,85.0 290.0,85.6 317.8,86.1 345.6,86.6 373.3,87.2 401.1,87.7 428.9,88.2 456.7,88.8 484.4,89.3 512.2,89.8 540.0,90.3" fill="none" stroke="#8E8E93" strokeWidth="1.2" strokeDasharray="6 3"></polyline>
                                {" "}
                                <polyline points="234.4,84.5 262.2,85.0 290.0,85.6 317.8,86.1 345.6,86.6 373.3,87.2 401.1,87.7 428.9,88.2 456.7,88.8 484.4,89.3 512.2,89.8 540.0,90.3" fill="none" stroke="#8E8E93" strokeWidth="1.4" strokeDasharray="2 3"></polyline>
                                {" "}
                                <polyline points="40.0,53.8 67.8,45.7 95.6,51.5 123.3,59.7 151.1,66.9 178.9,83.9 206.7,100.6 234.4,92.6 262.2,93.1 290.0,90.7 317.8,90.2 345.6,93.0 373.3,94.9 401.1,94.9 428.9,96.5 456.7,99.9 484.4,94.8 512.2,98.6 540.0,101.7" fill="none" stroke={v.accent} strokeWidth="2"></polyline>
                                {" "}
                                <rect x="206.7" y="150" width="8.0" height="3" fill="#8E8E93"></rect>
                                {" "}
                                <text x="295.0" y="83.7" fontSize="12" fill={v.accent} fontWeight="600">
                                  {"-1,0"}
                                </text>
                                <text x="295.0" y="16" fontSize="12" fill="#AEAEB2">
                                  {"3 meses"}
                                </text>
                                {" "}
                                <text x="295.0" y="99.6" fontSize="12" fill="#8E8E93">
                                  {"prometido —"}
                                </text>
                                {" "}
                                <text x="546.0" y="109.7" fontSize="12" fill={v.accent}>
                                  {"real ≈ se nada fosse feito"}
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
                            <Licao t={v.caso.licao} />
                            {" "}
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
                  <div className="kpis-r" style={{ display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center", border: "1px solid #E9E9ED", borderRadius: "14px", padding: "20px 24px" }}>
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
                          {"Correlação"}<Selo id="simConfianca" />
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
