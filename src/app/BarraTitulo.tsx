/**
 * Barra de título das telas do Fluxo (Ranking, Ficha, Acompanhamento, Resultados).
 *
 * Altura fixa e igual em todas as telas: navegar pelo menu não move a barra lateral nem o
 * conteúdo. Handoff: "Barra de título" (altura 36 px na prática; 52 px só com busca na barra).
 */
export const ALTURA_BARRA = 36;

export function BarraTitulo() {
  return (
    <div
      style={{
        display: 'flex', alignItems: 'center', gap: '12px', height: ALTURA_BARRA + 'px', boxSizing: 'border-box',
        flex: '0 0 auto', overflow: 'hidden', padding: '0 16px', borderBottom: '1px solid #E3E5E7', background: '#F7F7F7',
      }}
    >
      <span style={{ fontSize: '10.5px', fontWeight: 600, letterSpacing: '2.2px', textTransform: 'uppercase', color: '#686B6E', whiteSpace: 'nowrap' }}>
        {'Inteligência para campos maduros'}
      </span>
      <div style={{ flex: '1 1 40px' }}></div>
    </div>
  );
}
