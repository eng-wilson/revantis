import { useState } from 'react';
import { dataCurta, useCronogramaSondas, useOperadora } from '../../data/anp';
import { origemANP } from '../../data/anpCache';

const CARBON = '#202020';
const STEEL = '#686B6E';
const CONCRETE = '#C7C9CB';
const CLAY = '#EDEFF1';
const RED = '#C9202D';

const DOW = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

/** Barras vizinhas alternam vermelho e preto para separar um serviço do outro. */
const corBarra = (k: number) => (k % 2 ? { background: RED, color: '#FFFFFF' } : { background: CARBON, color: '#FFFFFF' });

/** Encurta nomes longos de sonda da ANP para caber na coluna. */
const nomeSonda = (s: string) =>
  s.replace(/SONDA DE PRODU[ÇC][ÃA]O TERRESTRE\s*-?\s*/i, 'SPT ').replace(/\s+/g, ' ').trim();

const diaUtc = (iso: string) => new Date(iso + 'T00:00:00Z');

export default function CronogramaANP() {
  const op = useOperadora();
  const q = useCronogramaSondas(op);
  const c = q.data;
  const n = c?.dias.length || 14;
  const linhas = c?.linhas || [];
  const cols = '150px repeat(' + n + ',minmax(0,1fr))';
  const origem = origemANP({ temDado: !!c, atualizadoEm: q.dataUpdatedAt, atualizando: q.isFetching, falhou: q.isError });
  // barra tocada: as datas aparecem no cabeçalho (o title só funciona com mouse)
  const [aberta, setAberta] = useState<string | null>(null);
  const detalhe = (b: { poco: string; objetivo: string; dataIni: string; dataFim: string; dias: number }) =>
    b.poco + ' · ' + b.objetivo + ' · ' + dataCurta(b.dataIni) + ' a ' + dataCurta(b.dataFim) + ' · ' + b.dias + (b.dias === 1 ? ' dia' : ' dias');
  const barraAberta = aberta ? linhas.flatMap((l, r) => l.barras.map((b, k) => ({ id: r + '-' + k, b }))).find((x) => x.id === aberta)?.b : undefined;

  return (
    <section aria-label="Calendário das sondas" style={{ flex: '0 0 auto', border: '1px solid #E3E5E7', borderRadius: '14px', overflow: 'hidden', background: '#FFFFFF' }}>
      <style>{'@keyframes rvSpin{to{transform:rotate(360deg)}}.rv-spin{animation:rvSpin .8s linear infinite}'}</style>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px 16px', padding: '8px 14px', borderBottom: '1px solid ' + CLAY }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
          {'Sondas · ' + op + ' · últimas 2 semanas registradas'}
          <span title={origem.dica} style={{ height: '20px', display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '0 8px', borderRadius: '999px', background: CLAY, color: CARBON, fontSize: '11px', fontWeight: 600 }}>
            <span aria-hidden="true" style={{ width: '6px', height: '6px', borderRadius: '50%', background: origem.cor }}></span>
            {origem.txt + (c?.ate ? ' · até ' + dataCurta(c.ate) : '')}
          </span>
        </span>
        {barraAberta ? (
          <span role="status" style={{ fontSize: '11px', color: CARBON, fontWeight: 600 }}>
            {detalhe(barraAberta)}
          </span>
        ) : (
          <span style={{ fontSize: '11px', color: STEEL }}>
            <span className="rv-dica-mouse">{'Passe o mouse na barra para ver datas'}</span>
            <span className="rv-dica-toque">{'Toque na barra para ver as datas'}</span>
          </span>
        )}
      </div>
      <div style={{ overflowX: 'auto' }}>
        <div style={{ minWidth: '860px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: cols, borderBottom: '1px solid ' + CLAY, fontSize: '11px', color: STEEL, lineHeight: 1.3 }}>
            <span style={{ padding: '4px 14px', fontWeight: 600 }}>{'Sonda'}</span>
            {(c?.dias || Array.from({ length: n }, () => '')).map((d, i) => {
              const dt = d ? diaUtc(d) : null;
              const fds = dt ? dt.getUTCDay() === 0 || dt.getUTCDay() === 6 : false;
              const ultimo = !!c && i === n - 1;
              return (
                <span key={i} style={{ padding: '4px 0', textAlign: 'center', background: fds ? '#F7F7F7' : undefined, color: ultimo ? CARBON : undefined, fontWeight: ultimo ? 700 : undefined }}>
                  {dt ? DOW[dt.getUTCDay()] : '·'}
                  <br />
                  {dt ? (dt.getUTCDate() === 1 || i === 0 ? dt.getUTCDate() + '/' + (dt.getUTCMonth() + 1) : String(dt.getUTCDate())) : ''}
                </span>
              );
            })}
          </div>
          {!c && q.isLoading ? (
            <div style={{ height: '170px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '12.5px', color: STEEL }}>
              <span className="rv-spin" aria-hidden="true" style={{ width: '14px', height: '14px', borderRadius: '50%', border: '2px solid ' + CLAY, borderTopColor: RED }}></span>
              {'Consultando as intervenções de ' + op + ' na ANP…'}
            </div>
          ) : !c && q.isError ? (
            <div style={{ height: '170px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '12.5px', color: RED }}>
              {'Não foi possível consultar a ANP agora.'}
              <button type="button" onClick={() => q.refetch()} style={{ border: '1px solid ' + CONCRETE, background: '#FFFFFF', borderRadius: '6px', padding: '4px 10px', fontSize: '12px', cursor: 'pointer', color: CARBON }}>
                {'Tentar de novo'}
              </button>
            </div>
          ) : linhas.length === 0 ? (
            <div style={{ height: '170px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12.5px', color: STEEL }}>
              {'Nenhuma intervenção com sonda registrada para ' + op + ' nas últimas semanas.'}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: cols, gridAutoRows: '34px', alignItems: 'center' }}>
              {(c?.dias || []).map((d, i) => {
                const g = diaUtc(d).getUTCDay();
                return g === 0 || g === 6 ? (
                  <span key={'fds' + i} aria-hidden="true" style={{ gridColumn: String(i + 2), gridRow: '1 / span ' + linhas.length, alignSelf: 'stretch', background: '#F7F7F7' }}></span>
                ) : null;
              })}
              {linhas.map((l, r) => [
                <span key={'s' + r} title={l.sonda} style={{ gridColumn: '1', gridRow: String(r + 1), padding: '0 14px', fontWeight: 600, fontSize: '12.5px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {nomeSonda(l.sonda)}
                </span>,
                ...l.barras.map((b, k) => (
                  <div
                    key={'b' + r + '-' + k}
                    className="bar"
                    role="button"
                    tabIndex={0}
                    aria-pressed={aberta === r + '-' + k}
                    title={detalhe(b)}
                    onClick={() => setAberta(aberta === r + '-' + k ? null : r + '-' + k)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setAberta(aberta === r + '-' + k ? null : r + '-' + k); } }}
                    style={{ gridColumn: b.ini + 2 + ' / span ' + (b.fim - b.ini + 1), gridRow: String(r + 1), position: 'relative', cursor: 'pointer', ...corBarra(k) }}
                  >
                    {/* o texto fica num span: em flex, text-overflow não desenha as reticências */}
                    <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {b.fim - b.ini >= 2 ? b.poco + ' · ' + b.objetivo.toLowerCase() : b.poco}
                    </span>
                  </div>
                )),
              ])}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
