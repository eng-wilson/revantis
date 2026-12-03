import { useLargura, useLarguraDe } from '../../app/largura';
import { geometriaGrafico } from './grafico';
import { useState, type ReactNode } from 'react';
import { Selo } from '../../app/Selo';
import { PREMISSAS, mesCurto, nf, type CasoANP } from '../../data/anp';

/* Paleta Revantis */
const RED = '#C9202D', CARBON = '#202020', STEEL = '#686B6E', CONCRETE = '#C7C9CB', CLAY = '#EDEFF1', MINERAL = '#F7F7F7', GREEN = '#217A43';
const RED_T = 'rgba(201,32,45,0.09)';

export interface DadosANP {
  carregando: boolean;
  erro: unknown;
  progresso: number;
  casos: CasoANP[];
  ultimoMes: string;
  candidatos: number;
}

const sinal = (n: number) => (n > 0.05 ? '+' : n < -0.05 ? '−' : '') + nf(Math.abs(n));
const mesAno = (ym: string) => ym.slice(5, 7) + '/' + ym.slice(0, 4);
const usd = (n: number) => 'US$ ' + Math.round(n).toLocaleString('pt-BR');

function desfechoANP(c: CasoANP) {
  if (!c.res) return { t: 'Não resolveu', bg: RED_T, fg: RED };
  if (c.rep) return { t: 'Voltou à sonda', bg: RED_T, fg: RED };
  if (c.pagou) return { t: 'Resolveu e pagou', bg: CARBON, fg: '#FFFFFF' };
  return { t: 'Resolveu · pagando', bg: CLAY, fg: CARBON };
}

function Chip({ ok, warn, children }: { ok?: boolean; warn?: boolean; children: ReactNode }) {
  const bg = ok ? CARBON : warn ? RED_T : CLAY, fg = ok ? '#FFFFFF' : warn ? RED : CARBON;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', height: '26px', padding: '0 11px', borderRadius: '999px', background: bg, color: fg, fontSize: '12.5px', fontWeight: 600, whiteSpace: 'nowrap' }}>
      {children}
    </span>
  );
}

function Card({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div style={{ background: MINERAL, borderRadius: '12px', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '8px', minWidth: 0 }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: '11px', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', color: STEEL }}>
        {title}
      </span>
      {children}
    </div>
  );
}

function Anel({ pct, cor }: { pct: number; cor: string }) {
  const r = 22, c = 2 * Math.PI * r, p = Math.max(0, Math.min(100, pct));
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" role="img" aria-label={pct + '% do custo recuperado'} style={{ flex: '0 0 60px' }}>
      <circle cx="30" cy="30" r={r} fill="none" stroke={CLAY} strokeWidth="7"></circle>
      <circle cx="30" cy="30" r={r} fill="none" stroke={cor} strokeWidth="7" strokeLinecap={p > 0 ? 'round' : 'butt'} strokeDasharray={(c * p) / 100 + ' ' + c} transform="rotate(-90 30 30)"></circle>
      <text x="30" y="34" textAnchor="middle" fontSize={pct >= 1000 ? '10' : '12.5'} fontWeight="700" fill={CARBON}>
        {pct + '%'}
      </text>
    </svg>
  );
}

function Lista({ casos, sel, pick, ultimoMes }: { casos: CasoANP[]; sel: number; pick: (i: number) => void; ultimoMes: string }) {
  return (
    <>
      <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', color: STEEL, padding: '2px 10px 8px' }}>
        {casos.length + ' restaurações · produção até ' + mesCurto(ultimoMes)}
      </div>
      {casos.map((c, i) => {
        const d = desfechoANP(c);
        const on = i === sel;
        return (
          <button key={c.id} type="button" onClick={() => pick(i)} aria-pressed={on ? 'true' : 'false'} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', width: '100%', textAlign: 'left', border: '0', borderRadius: '8px', padding: '10px', marginBottom: '2px', background: on ? 'rgba(201,32,45,0.06)' : 'transparent', boxShadow: on ? 'inset 3px 0 0 ' + RED : 'none', cursor: 'pointer', fontFamily: 'inherit', color: CARBON }}>
            <span style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
              <b style={{ fontSize: '13px', fontWeight: 600 }}>
                {c.poco}
              </b>
              <span style={{ fontSize: '12px', color: STEEL, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {c.campo + ' · ' + mesAno(c.mesIni)}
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

function Resumo({ c }: { c: CasoANP }) {
  const corMet = c.res ? CARBON : RED;
  const corCusto = c.pagou ? CARBON : c.pagou === false ? RED : STEEL;
  const maxB = Math.max(c.antes, c.depois, 0.1);
  const maxCurva = Math.max(120, c.pctCurva);
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
        <div style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '-0.2px', color: CARBON }}>
          {c.poco + ' '}
          <span style={{ fontSize: '14px', fontWeight: 400, color: STEEL }}>
            {'· ' + c.campo + ' · restauração · ' + mesAno(c.mesIni)}
          </span>
        </div>
        <span style={{ fontSize: '12px', color: STEEL }}>
          {c.mesesObs >= 12 ? 'encerrado' : 'em observação · ' + c.mesesObs + ' de 12 meses'}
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
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '10px' }}>
        <Card title="Óleo vs. curva">
          <div style={{ display: 'grid', gridTemplateColumns: '44px minmax(0,1fr) 40px', alignItems: 'center', gap: '8px', fontSize: '12px', color: STEEL }}>
            <span>{'depois'}</span>
            <span style={{ position: 'relative', height: '10px', borderRadius: '5px', background: CLAY }}>
              <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: Math.min(100, (c.pctCurva / maxCurva) * 100) + '%', borderRadius: '5px', background: corMet }}></span>
              <span title="meta 90% da curva" style={{ position: 'absolute', left: (90 / maxCurva) * 100 + '%', top: '-4px', bottom: '-4px', width: '2px', background: RED }}></span>
            </span>
            <b style={{ fontWeight: 600, color: CARBON, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
              {c.pctCurva + '%'}
            </b>
          </div>
          <span style={{ fontSize: '12px', color: STEEL, lineHeight: 1.4 }}>
            {'meta 90% · curva ' + nf(c.referencia) + ' bbl/dia'}
            {c.corteAntes != null && c.corteDepois != null ? (
              <>
                <br />
                {'água ' + c.corteAntes + '% → ' + c.corteDepois + '% do líquido'}
              </>
            ) : null}
          </span>
        </Card>
        <Card title={<>{'Custo pago'}<Selo id="calcCusto" /></>}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Anel pct={c.custoPct} cor={corCusto} />
            <span style={{ fontSize: '12.5px', color: STEEL, lineHeight: '1.4' }}>
              {(c.pagou ? 'pagou' : 'do custo') + ' em ' + c.mesesObs + (c.mesesObs === 1 ? ' mês' : ' meses')}
              <br />
              <span title={c.sonda}>{c.dias + (c.dias === 1 ? ' dia' : ' dias') + ' de sonda ≈ ' + usd(c.custo)}</span>
            </span>
          </div>
        </Card>
        <Card title="Ganho em 3 meses">
          <span style={{ fontSize: '24px', fontWeight: 700, letterSpacing: '-0.4px', color: c.ganho > 0.05 ? GREEN : c.ganho < -0.05 ? RED : CARBON, lineHeight: '1' }}>
            {sinal(c.ganho)}
            <span style={{ fontSize: '12.5px', fontWeight: 400, color: STEEL, marginLeft: '4px' }}>
              {'bbl/dia'}
            </span>
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {([['antes', c.antes, CONCRETE], ['depois', c.depois, CARBON]] as [string, number, string][]).map(([l, x, cor]) => (
              <div key={l} style={{ display: 'grid', gridTemplateColumns: '44px minmax(0,1fr) 34px', alignItems: 'center', gap: '8px', fontSize: '12px', color: STEEL }}>
                <span>{l}</span>
                <span style={{ height: '8px', borderRadius: '4px', background: CLAY, overflow: 'hidden' }}>
                  <span style={{ display: 'block', height: '8px', width: (x / maxB) * 100 + '%', background: cor, borderRadius: '4px' }}></span>
                </span>
                <span style={{ textAlign: 'right', color: CARBON, fontVariantNumeric: 'tabular-nums' }}>
                  {nf(x)}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

function Legenda() {
  const item = (el: ReactNode, t: string) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
      {el}
      {t}
    </span>
  );
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px 16px' }}>
      <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', color: STEEL }}>
        {'Óleo (bbl/dia) · produção mensal ANP'}
      </span>
      <span style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 14px', fontSize: '11.5px', color: STEEL }}>
        {item(<span style={{ width: '16px', height: '2px', background: CARBON }}></span>, 'real')}
        {item(<span style={{ width: '16px', borderTop: '2px dotted ' + STEEL }}></span>, 'se nada fosse feito')}
        {item(<span style={{ width: '16px', borderTop: '2px dashed ' + RED }}></span>, 'meta 90% da curva')}
        {item(<span style={{ width: '12px', height: '10px', background: 'rgba(33,122,67,0.16)' }}></span>, 'ganho')}
        {item(<span style={{ width: '8px', height: '3px', background: STEEL }}></span>, 'sonda')}
      </span>
    </div>
  );
}

function Grafico({ c }: { c: CasoANP }) {
  const [medir, largura] = useLarguraDe<HTMLDivElement>();
  const { W, X0, X1, curto } = geometriaGrafico(largura);
  const s = c.serie;
  const L = s.length;
  const Y0 = 112, H = 96;
  const x = (i: number) => X0 + (L > 1 ? (i * (X1 - X0)) / (L - 1) : 0);
  const yMax = Math.max(...s.map((p) => p.oleo), c.referencia, c.antes, 0.5) * 1.12;
  const y = (v: number) => Y0 - (v / yMax) * H;
  const iIni = Math.max(0, s.findIndex((p) => p.ym === c.mesIni));
  const iFimRaw = s.findIndex((p) => p.ym === c.mesFim);
  const iFim = iFimRaw < 0 ? iIni : iFimRaw;
  const pos = s.map((p, i) => ({ i, v: p.oleo })).filter((p) => p.i >= iFim);
  const real = s.map((p, i) => x(i).toFixed(1) + ',' + y(p.oleo).toFixed(1)).join(' ');
  const ganho = pos.length > 1
    ? [...pos.map((p) => x(p.i).toFixed(1) + ',' + y(Math.max(p.v, c.antes)).toFixed(1)), ...pos.slice().reverse().map((p) => x(p.i).toFixed(1) + ',' + y(c.antes).toFixed(1))].join(' ')
    : '';
  const meta = PREMISSAS.meta * c.referencia;
  const yReal = y(s[L - 1].oleo), yCf = y(c.antes);
  const junto = Math.abs(yReal - yCf) < 13;
  // rótulos do eixo: no desenho do design, as pontas ficam e o da sonda sai se encostar nelas;
  // no estreito (~75 px por rótulo) o da sonda é o que importa: ficam só as pontas que não encostam nele
  const marcas = curto
    ? [0, iIni, L - 1].filter((i, k, a) => a.indexOf(i) === k && (i === iIni || Math.abs(x(i) - x(iIni)) > 72))
    : [0, iIni, L - 1].filter((i, k, a) => a.indexOf(i) === k && (k === 0 || i === L - 1 || (x(i) - x(0) > 50 && x(L - 1) - x(i) > 50)));
  const fy = (v: number) => Math.min(Y0 - 2, Math.max(12, v));
  return (
    <div ref={medir}>
    <svg width="100%" viewBox={'0 0 ' + W + ' 132'} role="img" style={{ display: 'block', maxWidth: '860px' }} aria-label={'Óleo do ' + c.poco + ' em bbl por dia, de ' + mesCurto(s[0].ym) + ' a ' + mesCurto(s[L - 1].ym) + ': ganho de ' + sinal(c.ganho) + ' bbl por dia 3 meses depois da sonda'}>
      <path d={'M' + X0 + ' ' + (Y0 - H) + 'H' + X1 + 'M' + X0 + ' ' + (Y0 - H / 2) + 'H' + X1 + 'M' + X0 + ' ' + Y0 + 'H' + X1} stroke={CLAY}></path>
      <text x={X0 - 6} y={Y0 - H + 4} fontSize="11" fill={STEEL} textAnchor="end">{nf(yMax, 0)}</text>
      <text x={X0 - 6} y={Y0 + 4} fontSize="11" fill={STEEL} textAnchor="end">{'0'}</text>
      {ganho ? <polygon points={ganho} fill="rgba(33,122,67,0.16)"></polygon> : null}
      <line x1={x(iIni)} y1={Y0 - H} x2={x(iIni)} y2={Y0} stroke={CLAY}></line>
      {meta > 0 ? (
        <>
          <line x1={x(iFim)} y1={y(meta)} x2={X1} y2={y(meta)} stroke={RED} strokeWidth="1.2" strokeDasharray="6 4"></line>
          <text x={x(iFim) + 4} y={fy(y(meta) - 5)} fontSize="11.5" fill={RED}>{'meta ' + nf(meta)}</text>
        </>
      ) : null}
      <line x1={x(iFim)} y1={yCf} x2={X1} y2={yCf} stroke={STEEL} strokeWidth="1.4" strokeDasharray="2 3"></line>
      <polyline points={real} fill="none" stroke={CARBON} strokeWidth="2"></polyline>
      {s.map((p, i) => (i >= iFim ? <circle key={p.ym} cx={x(i)} cy={y(p.oleo)} r="2.4" fill={CARBON}></circle> : null))}
      <rect x={x(iIni) - 4} y={Y0} width={Math.max(8, x(iFim) - x(iIni) + 8)} height="4" fill={STEEL}></rect>
      {junto ? (
        <text x={X1 + 6} y={fy(yReal + 4)} fontSize="12" fill={CARBON}>{curto ? 'real ≈ sem sonda' : 'real ≈ se nada fosse feito'}</text>
      ) : (
        <>
          <text x={X1 + 6} y={fy(yReal + 4)} fontSize="12" fill={CARBON} fontWeight="600">{'real ' + nf(s[L - 1].oleo)}</text>
          <text x={X1 + 6} y={fy(yCf + 4)} fontSize="12" fill={STEEL}>{(curto ? 'sem sonda ' : 'sem a sonda ') + nf(c.antes)}</text>
        </>
      )}
      {marcas.map((i) => (
        <text key={i} x={x(i)} y="129" fontSize="12" fill={i === iIni ? CARBON : STEEL} fontWeight={i === iIni ? 600 : 400} textAnchor={i === 0 && i !== iIni ? 'start' : 'middle'}>
          {i === iIni ? 'sonda ' + mesCurto(s[i].ym) : mesCurto(s[i].ym)}
        </text>
      ))}
    </svg>
    </div>
  );
}

function leitura(c: CasoANP): string {
  const a = nf(c.antes), d = nf(c.depois);
  const base = 'Antes da sonda, ' + a + ' bbl/dia; depois, ' + d + ' bbl/dia (' + c.pctCurva + '% da curva).';
  let fim: string;
  if (!c.res && c.pctCurva >= PREMISSAS.meta * 100 && c.pct6 != null) fim = ' Chegou a ' + c.pctCurva + '% da curva em 3 meses, mas caiu para ' + c.pct6 + '% em 6 meses.';
  else if (!c.res) fim = c.ganho > 0.05 ? ' Ganhou, mas abaixo da meta de 90%: a causa da queda pode não ter sido tratada.' : ' O serviço não trouxe ganho sobre o cenário sem sonda.';
  else if (c.rep) fim = ' Resolveu, mas o poço voltou à sonda em menos de 12 meses: a falha pode ser recorrente.';
  else if (c.pagou) fim = ' O ganho já pagou o custo estimado da sonda.';
  else fim = ' Resolveu; o custo ainda está sendo recuperado.';
  return base + fim;
}

function Leitura({ c }: { c: CasoANP }) {
  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', padding: '9px 14px', borderRadius: '10px', background: '#FFFFFF', border: '1px solid ' + CLAY, borderLeft: '3px solid ' + RED }}>
      <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke={RED} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: '0 0 18px', marginTop: '1px' }}>
        <path d="M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5"></path>
      </svg>
      <span style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: '11px', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', color: STEEL }}>
          {'Leitura do caso'}<Selo id="calcSucesso" />
        </span>
        <span style={{ fontSize: '13.5px', lineHeight: '1.4', color: CARBON }}>
          {leitura(c)}
        </span>
      </span>
    </div>
  );
}

function Estado({ children, cor = STEEL }: { children: ReactNode; cor?: string }) {
  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', border: '1px solid ' + CLAY, borderRadius: '14px', fontSize: '13px', color: cor }}>
      {children}
    </div>
  );
}

export default function PainelCasosANP({ anp, op }: { anp: DadosANP; op: string }) {
  const [sel, setSel] = useState(0);
  // no celular a lista e o detalhe ocupam a tela, um de cada vez
  const celular = useLargura() === 'celular';
  const [verDetalhe, setVerDetalhe] = useState(false);
  const soLista = celular && !verDetalhe;
  const soDetalhe = celular && verDetalhe;
  const casos = anp.casos;
  if (anp.carregando && !casos.length) {
    return (
      <Estado>
        <span style={{ width: '220px', height: '6px', borderRadius: '3px', background: CLAY, overflow: 'hidden' }}>
          <span style={{ display: 'block', height: '6px', width: Math.max(6, anp.progresso * 100) + '%', background: RED, borderRadius: '3px', transition: 'width .3s' }}></span>
        </span>
        {'Cruzando as restaurações de ' + op + ' com a produção mensal da ANP…'}
      </Estado>
    );
  }
  if (anp.erro && !casos.length) return <Estado cor={RED}>{'Não foi possível consultar a ANP agora. Recarregue a página em instantes.'}</Estado>;
  if (!casos.length) return <Estado>{'Nenhuma restauração de ' + op + ' com produção suficiente para avaliar.'}</Estado>;
  const i = Math.min(sel, casos.length - 1);
  const c = casos[i];
  return (
    <div className="rv-casos" style={{ flex: '1', minHeight: '0', display: 'flex', alignItems: 'stretch', border: '1px solid ' + CLAY, borderRadius: '14px', padding: '14px 16px', boxSizing: 'border-box' }}>
      {soDetalhe ? null : (
        <div className="cl rv-casos-lista" style={{ flex: '0 0 330px', minHeight: '0', overflowY: 'auto', paddingRight: '20px', boxSizing: 'border-box' }}>
          <Lista casos={casos} sel={i} pick={(k) => { setSel(k); setVerDetalhe(true); }} ultimoMes={anp.ultimoMes} />
        </div>
      )}
      {soLista ? null : (
      <div className="fade rv-casos-detalhe" key={c.id} style={{ flex: '1', minWidth: '0', minHeight: '0', overflowY: 'auto', borderLeft: '1px solid ' + CLAY, paddingLeft: '24px', boxSizing: 'border-box' }}>
        {soDetalhe ? (
          <button type="button" className="rv-voltar" onClick={() => setVerDetalhe(false)}>
            {'← Casos'}
          </button>
        ) : null}
        <section aria-label={'Caso ' + c.poco} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Resumo c={c} />
          <div>
            <Legenda />
            <Grafico c={c} />
          </div>
          <Leitura c={c} />
        </section>
      </div>
      )}
    </div>
  );
}
