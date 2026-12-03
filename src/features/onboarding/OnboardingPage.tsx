import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Selo } from '../../app/Selo';

/* Paleta Revantis: Red #C9202D, Carbon #202020, Steel #686B6E, Concrete #C7C9CB, Clay #EDEFF1, Mineral White #F7F7F7 */
const RED = '#C9202D', CARBON = '#202020', STEEL = '#686B6E', CONCRETE = '#C7C9CB', CLAY = '#EDEFF1', MINERAL = '#F7F7F7';
const FONT = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Helvetica Neue', sans-serif";

const css = `
body{margin:0;font-family:${FONT};-webkit-font-smoothing:antialiased;background:${MINERAL}}
.ob,.ob *{box-sizing:border-box}
.ob button{font-family:inherit}
.ob-op:hover{background:${MINERAL}}
.ob-op[aria-checked=true]{background:rgba(201,32,45,0.06);box-shadow:inset 3px 0 0 ${RED}}
.ob-q:focus{outline:none;border-color:${CARBON}}
.ob-cta:hover{background:#B01B27}
.ob-sec:hover{background:${CLAY}}
.ob-fade{animation:obIn .35s ease-out both}
@keyframes obIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes obBar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes obSpin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.ob-fade{animation:none}}
`;

export function Marca({ size = 24 }: { size?: number }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: size / 3 + 'px', color: CARBON }}>
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.5 3h5v18h-5z" fill={CARBON}></path>
        <path d="M11 13.2h4.6L21 21h-5.4z" fill={CARBON}></path>
        <path d="M8.5 3h5a5.1 5.1 0 0 1 0 10.2h-5v-3.7h4.6a1.4 1.4 0 0 0 0-2.8H8.5z" fill={RED}></path>
      </svg>
      <span style={{ fontSize: size * 0.85 + 'px', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1 }}>
        {'revantis'}
        <span style={{ color: RED }}>
          {'.'}
        </span>
      </span>
    </span>
  );
}

const OPERADORAS = [
  { id: 'demo', nome: 'Operadora Demo S.A.', bacia: 'Bacia Sergipe-Alagoas · terra · 3 campos', pocos: 112, campos: 3, anos: 11, interv: 214 },
  { id: 'energia', nome: 'Operadora Demo Energia Ltda.', bacia: 'Bacia Potiguar · terra · 2 campos', pocos: 64, campos: 2, anos: 9, interv: 131 },
  { id: 'oleo', nome: 'Demo Óleo e Gás', bacia: 'Bacia do Recôncavo · terra · 5 campos', pocos: 231, campos: 5, anos: 14, interv: 402 },
];

const NIVEIS = [
  { n: 1, tag: 'disponível agora', t: 'Explorar meus ativos', d: 'Usar só a base pública da ANP. Nenhum arquivo, nenhuma conexão.', ganho: 'mapa, ranking histórico e assistente sobre a base pública', on: true },
  { n: 2, tag: 'importar arquivos', t: 'Importar dados da empresa', d: 'Arraste BMP, testes de produção, planilhas de custo e ordens de serviço que vocês já produzem.', ganho: 'triagem com testes e custos reais', on: false },
  { n: 3, tag: 'somente leitura', t: 'Conectar sistemas industriais', d: 'SCADA, historiador ou software de produção via OPC UA ou API. Nunca enviamos comandos.', ganho: 'sinais em tempo real e diagnóstico', on: false },
];

const rotulo = { fontSize: '11px', fontWeight: 600, letterSpacing: '0.6px', textTransform: 'uppercase' as const, color: STEEL };

export default function OnboardingPage() {
  const nav = useNavigate();
  const [q, setQ] = useState('Operadora Demo');
  const [op, setOp] = useState('demo');
  const lista = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? OPERADORAS.filter((o) => o.nome.toLowerCase().includes(t) || t.split(' ').some((w) => w.length > 2 && o.nome.toLowerCase().includes(w))) : OPERADORAS;
  }, [q]);
  const sel = OPERADORAS.find((o) => o.id === op) || OPERADORAS[0];
  const abrir = () => nav('/abrindo', { state: { op: sel.id } });

  return (
    <div className="ob" style={{ minHeight: '100vh', background: MINERAL, color: CARBON, fontFamily: FONT, display: 'flex', flexDirection: 'column' }}>
      <style>{css}</style>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 40px', borderBottom: '1px solid ' + CLAY, background: '#FFFFFF' }}>
        <Marca size={24} />
        <span style={{ ...rotulo, letterSpacing: '2.2px' }}>
          {'Inteligência para campos maduros'}
        </span>
      </header>
      <main className="ob-fade" style={{ flex: 1, width: '100%', maxWidth: '1180px', margin: '0 auto', padding: '22px 40px 24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={rotulo}>
            {'Configuração inicial'}
          </span>
          <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 700, letterSpacing: '-0.6px', lineHeight: 1.15 }}>
            {'Comece pelos poços que você já tem'}
          </h1>
          <span aria-hidden="true" style={{ width: '32px', height: '3px', borderRadius: '2px', background: RED }}></span>
          <p style={{ margin: '4px 0 0', fontSize: '14px', color: STEEL, lineHeight: 1.5 }}>
            {'Montamos o prontuário de cada poço com a base pública da ANP: sem planilhas, sem integração, antes de qualquer contrato.'}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.25fr) minmax(0, 1fr)', gap: '16px' }}>
          <section aria-label="Operadora" style={{ background: '#FFFFFF', borderRadius: '14px', border: '1px solid ' + CLAY, padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 600 }}>
              {'Qual é a sua operadora?'}
            </h2>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', color: STEEL }}>
              {'Buscar na base de operadores da ANP'}
              <span style={{ position: 'relative', display: 'block' }}>
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke={STEEL} strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>
                  <circle cx="7" cy="7" r="4.5"></circle>
                  <path d="M10.5 10.5 14 14"></path>
                </svg>
                <input className="ob-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nome ou CNPJ" style={{ width: '100%', height: '40px', padding: '0 12px 0 34px', border: '1px solid ' + CONCRETE, borderRadius: '10px', fontSize: '14px', color: CARBON, background: MINERAL, fontFamily: 'inherit' }} />
              </span>
            </label>
            <div role="radiogroup" aria-label="Operadoras encontradas" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {lista.map((o) => {
                const on = o.id === op;
                return (
                  <button key={o.id} type="button" role="radio" aria-checked={on} className="ob-op" onClick={() => setOp(o.id)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '11px 12px', border: 0, borderRadius: '10px', background: 'transparent', textAlign: 'left', cursor: 'pointer', color: CARBON }}>
                    <span aria-hidden="true" style={{ flex: '0 0 18px', width: '18px', height: '18px', borderRadius: '50%', border: on ? '5px solid ' + RED : '1.5px solid ' + CONCRETE, background: '#FFFFFF' }}></span>
                    <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <b style={{ fontSize: '14px', fontWeight: 600 }}>
                        {o.nome}
                      </b>
                      <span style={{ fontSize: '12px', color: STEEL }}>
                        {o.bacia}
                      </span>
                    </span>
                    <span style={{ fontSize: '12px', color: STEEL, whiteSpace: 'nowrap' }}>
                      <b style={{ fontSize: '14px', fontWeight: 600, color: CARBON }}>
                        {o.pocos}
                      </b>
                      {' poços'}
                    </span>
                  </button>
                );
              })}
              {lista.length === 0 ? (
                <span style={{ padding: '14px 12px', fontSize: '13px', color: STEEL }}>
                  {'Nenhuma operadora encontrada. Tente "Demo".'}
                </span>
              ) : null}
            </div>
            <span style={{ fontSize: '12px', color: STEEL, lineHeight: 1.5, borderTop: '1px solid ' + CLAY, paddingTop: '10px' }}>
              {'Selecionar uma operadora em modo público não dá acesso a nenhum dado privado. Importações e conexões exigem autorização da empresa.'}
            </span>
          </section>

          <section aria-label="O que já sabemos sem integração" style={{ background: '#FFFFFF', borderRadius: '14px', border: '1px solid ' + CLAY, padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
              <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 600 }}>
                {'O que já sabemos sem integração'}
              </h2>
              <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                <span style={{ height: '22px', display: 'inline-flex', alignItems: 'center', padding: '0 9px', borderRadius: '999px', background: CLAY, color: CARBON, fontSize: '11.5px', fontWeight: 600 }}>
                  {'ANP · pública'}
                </span>
                <Selo id="simOperadora" />
              </span>
            </div>
            <div key={sel.id} className="ob-fade" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: CLAY, borderRadius: '12px', overflow: 'hidden' }}>
              {[[sel.campos, 'campos em terra'], [sel.pocos, 'poços com prontuário pronto'], [sel.anos, 'anos de produção mensal'], [sel.interv, 'intervenções registradas']].map(([n, l]) => (
                <div key={l} style={{ background: '#FFFFFF', padding: '10px 16px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: '26px', fontWeight: 700, letterSpacing: '-0.6px', lineHeight: 1.1 }}>
                    {n}
                  </span>
                  <span style={{ fontSize: '12px', color: STEEL }}>
                    {l}
                  </span>
                </div>
              ))}
            </div>
            <p style={{ margin: 0, fontSize: '12.5px', color: STEEL, lineHeight: 1.55 }}>
              {'Último mês publicado: '}
              <b style={{ color: CARBON }}>
                {'set/2026'}
              </b>
              {'. A base é mensal e chega com defasagem: serve para dizer '}
              <i>
                {'onde investigar'}
              </i>
              {', não o estado do poço hoje.'}
            </p>
          </section>
        </div>

        <section aria-label="Como deseja começar" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
            <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 600 }}>
              {'Como deseja começar?'}
            </h2>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', flexWrap: 'wrap' }}>
              <button type="button" className="ob-sec" onClick={() => nav('/ranking')} style={{ height: '44px', padding: '0 20px', border: '1px solid ' + CONCRETE, borderRadius: '10px', background: '#FFFFFF', color: CARBON, fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>
                {'Configurar depois'}
              </button>
              <button type="button" className="ob-cta" onClick={abrir} style={{ height: '44px', padding: '0 22px', border: 0, borderRadius: '10px', background: RED, color: '#FFFFFF', fontSize: '14px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 2px 8px rgba(201,32,45,0.28)', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                {'Abrir meus campos'}
                <span aria-hidden="true">
                  {'→'}
                </span>
              </button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '12px' }}>
            {NIVEIS.map((nv) => (
              <div key={nv.n} aria-disabled={!nv.on} style={{ position: 'relative', background: '#FFFFFF', borderRadius: '14px', border: nv.on ? '1.5px solid ' + RED : '1px solid ' + CLAY, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '8px', opacity: nv.on ? 1 : 0.72 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{ fontSize: '11.5px', color: STEEL }}>
                    {'Nível ' + nv.n + ' · ' + nv.tag}
                  </span>
                  {nv.on ? (
                    <span aria-label="Selecionado" style={{ width: '18px', height: '18px', borderRadius: '5px', background: RED, color: '#FFFFFF', fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {'✓'}
                    </span>
                  ) : (
                    <span style={{ height: '20px', display: 'inline-flex', alignItems: 'center', padding: '0 8px', borderRadius: '999px', background: CARBON, color: '#FFFFFF', fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.6px', textTransform: 'uppercase' }}>
                      {'Em breve'}
                    </span>
                  )}
                </div>
                <b style={{ fontSize: '16px', fontWeight: 600, color: nv.on ? CARBON : STEEL }}>
                  {nv.t}
                </b>
                <span style={{ fontSize: '12.5px', color: STEEL, lineHeight: 1.5, flex: 1 }}>
                  {nv.d}
                </span>
                <span style={{ fontSize: '12px', color: STEEL, borderTop: '1px solid ' + CLAY, paddingTop: '8px' }}>
                  {'Você ganha: '}
                  <span style={{ color: nv.on ? CARBON : STEEL }}>
                    {nv.ganho}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

const PASSOS = [
  'Lendo a produção mensal da ANP',
  'Montando o prontuário de cada poço',
  'Comparando cada poço com a própria curva',
  'Estimando o ganho de cada intervenção',
  'Ordenando a fila de prioridade',
];
const PASSO_MS = 620;

export function AbrindoPage() {
  const nav = useNavigate();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= PASSOS.length) {
      const t = setTimeout(() => nav('/ranking', { replace: true }), 380);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setI(i + 1), PASSO_MS);
    return () => clearTimeout(t);
  }, [i, nav]);
  const total = PASSOS.length * PASSO_MS;

  return (
    <div className="ob" role="status" aria-live="polite" style={{ minHeight: '100vh', background: MINERAL, color: CARBON, fontFamily: FONT, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
      <style>{css}</style>
      <div className="ob-fade" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 340px) minmax(0, 420px)', alignItems: 'center', gap: '56px' }}>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div aria-hidden="true" style={{ position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, #FFFFFF 0%, ' + MINERAL + ' 70%)' }}></div>
          <img src="/blob/2256229da96d3c01bf5a220043fe3ca6.webp" alt="" draggable={false} style={{ position: 'relative', width: '300px', height: 'auto' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <Marca size={44} />
          <span style={{ ...rotulo, letterSpacing: '3px', fontSize: '12px' }}>
            {'Inteligência para campos maduros'}
          </span>
          <div style={{ position: 'relative', height: '3px', borderRadius: '2px', background: CLAY, overflow: 'hidden' }}>
            <span style={{ position: 'absolute', inset: 0, background: RED, transformOrigin: 'left', animation: 'obBar ' + total + 'ms linear both' }}></span>
          </div>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '9px' }}>
            {PASSOS.map((p, k) => {
              const feito = k < i, agora = k === i;
              return (
                <li key={p} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', color: feito || agora ? CARBON : CONCRETE, fontWeight: agora ? 600 : 400, transition: 'color .2s' }}>
                  <span aria-hidden="true" style={{ flex: '0 0 16px', width: '16px', height: '16px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: feito ? CARBON : 'transparent', border: feito ? 0 : agora ? '2px solid ' + RED : '1.5px solid ' + CONCRETE, borderTopColor: agora ? 'transparent' : undefined, animation: agora ? 'obSpin .8s linear infinite' : 'none', color: '#FFFFFF', fontSize: '10px', fontWeight: 700 }}>
                    {feito ? '✓' : ''}
                  </span>
                  {p}
                </li>
              );
            })}
          </ol>
          <span style={{ fontSize: '22px', fontWeight: 700, letterSpacing: '-0.4px', lineHeight: 1.2, marginTop: '6px' }}>
            {'Novas oportunidades.'}
            <br />
            {'Nos mesmos campos.'}
          </span>
        </div>
      </div>
    </div>
  );
}
