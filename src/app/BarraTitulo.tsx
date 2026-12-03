/**
 * Barra de título das telas do Fluxo (Ranking, Ficha, Acompanhamento, Resultados).
 *
 * Altura fixa e igual em todas as telas: navegar pelo menu não move a barra lateral nem o
 * conteúdo. Handoff: "Barra de título" (altura 36 px na prática; 52 px só com busca na barra).
 *
 * Abaixo de 1024 px o menu vira gaveta e a barra mostra o botão ☰ (classe rv-so-gaveta,
 * ver src/styles/responsivo.css); acima disso o botão fica escondido.
 */
export const ALTURA_BARRA = 36;

export function BarraTitulo({ onMenu, menuAberto = false }: { onMenu?: () => void; menuAberto?: boolean }) {
  return (
    <div
      style={{
        display: 'flex', alignItems: 'center', gap: '12px', height: ALTURA_BARRA + 'px', boxSizing: 'border-box',
        flex: '0 0 auto', overflow: 'hidden', padding: '0 16px', borderBottom: '1px solid #E3E5E7', background: '#F7F7F7',
      }}
    >
      {onMenu ? (
        <button
          id="rv-menu-abrir"
          type="button"
          className="rv-so-gaveta rv-menu-abrir"
          aria-label="Abrir menu"
          aria-controls="rv-menu"
          aria-expanded={menuAberto}
          onClick={onMenu}
          style={{ display: 'none' }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <path d="M3 5h12M3 9h12M3 13h12"></path>
          </svg>
        </button>
      ) : null}
      <span style={{ fontSize: '10.5px', fontWeight: 600, letterSpacing: '2.2px', textTransform: 'uppercase', color: '#686B6E', whiteSpace: 'nowrap' }}>
        {'Inteligência para campos maduros'}
      </span>
      <div style={{ flex: '1 1 40px' }}></div>
    </div>
  );
}
