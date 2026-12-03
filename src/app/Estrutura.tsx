import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BarraTitulo } from './BarraTitulo';
import { empilha, useLargura } from './largura';

export type Tela = 'ranking' | 'ficha' | 'acompanhamento' | 'resultados';

/**
 * Esqueleto das telas do Fluxo: barra de título + menu "Fluxo" + o <main> da página
 * (passado como filho). Antes cada página tinha a própria cópia do menu.
 *
 * Larguras (ver src/styles/responsivo.css):
 *   ≥ 1280  menu de 220 px, como no design
 *   1024–1279  menu só com ícones (64 px)
 *   768–1023  menu em gaveta, aberta pelo ☰ da barra de título
 *   < 768  barra de abas no rodapé (AbasCelular), ao alcance do polegar; sem ☰
 */
export function Estrutura({ ativo, nAcompanhamento = '3', children }: { ativo: Tela; nAcompanhamento?: ReactNode; children: ReactNode }) {
  const largura = useLargura();
  const gaveta = empilha(largura);
  const { pathname } = useLocation();
  // rota em que a gaveta foi aberta: navegar para outra fecha; com espaço para o menu, ela não existe
  const [abertaEm, setAbertaEm] = useState<string | null>(null);
  const visivel = gaveta && abertaEm === pathname;

  useEffect(() => {
    if (!visivel) return;
    document.getElementById('rv-menu-fechar')?.focus();
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') fechar(); };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [visivel]);

  function fechar() {
    setAbertaEm(null);
    document.getElementById('rv-menu-abrir')?.focus();
  }

  return (
    <>
      <BarraTitulo onMenu={() => setAbertaEm(pathname)} menuAberto={visivel} />
      <div className="rv-corpo" style={{ flex: '1', minHeight: '0', display: 'flex', alignItems: 'stretch' }}>
        <MenuFluxo ativo={ativo} nAcompanhamento={nAcompanhamento} aberto={visivel} onFechar={fechar} />
        {visivel ? <div className="rv-veu" aria-hidden="true" onClick={fechar}></div> : null}
        {children}
      </div>
      <AbasCelular ativo={ativo} nAcompanhamento={nAcompanhamento} />
    </>
  );
}

const LINK = { display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 8px', borderRadius: '6px' } as const;
const LINK_ATIVO = { ...LINK, background: '#C9202D', color: '#FFFFFF', boxShadow: '0 2px 8px rgba(201,32,45,0.28)' };
const LINK_INATIVO = { ...LINK, color: '#202020' };
const NUM_ATIVO = { fontSize: '11px', background: 'rgba(255,255,255,0.25)', borderRadius: '999px', padding: '0 6px' };
const NUM_INATIVO = { fontSize: '11px', color: '#686B6E' };

const ITENS: { tela: Tela; rotulo: string; to: string; icone: ReactNode; num?: 'ranking' | 'acompanhamento' }[] = [
  { tela: 'ranking', rotulo: 'Ranking de poços', to: '/ranking', icone: <path d="M3 4h10M3 8h7M3 12h4"></path>, num: 'ranking' },
  { tela: 'ficha', rotulo: 'Ficha do poço', to: '/pocos/POCO-B-036', icone: <path d="M8 2v12M5 14h6M6 5h4"></path> },
  {
    tela: 'acompanhamento', rotulo: 'Acompanhamento', to: '/acompanhamento', num: 'acompanhamento',
    icone: (<><rect x="2.5" y="3.5" width="11" height="10" rx="1.5"></rect><path d="M2.5 6.5h11M5.5 2v3M10.5 2v3"></path></>),
  },
  { tela: 'resultados', rotulo: 'Resultados', to: '/resultados', icone: <path d="M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5"></path> },
];

export function MenuFluxo({ ativo, nAcompanhamento = '3', aberto = false, onFechar }: { ativo: Tela; nAcompanhamento?: ReactNode; aberto?: boolean; onFechar?: () => void }) {
  return (
    <nav
      id="rv-menu"
      aria-label="Navegação"
      className={'rv-menu' + (aberto ? ' rv-menu-aberto' : '')}
      style={{ flex: '0 0 220px', background: '#F7F7F7', borderRight: '1px solid #EDEFF1', padding: '14px 10px 12px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '2px' }}
    >
      <button id="rv-menu-fechar" type="button" className="rv-so-gaveta rv-menu-fechar" aria-label="Fechar menu" onClick={onFechar} style={{ display: 'none' }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <path d="M4 4l8 8M12 4l-8 8"></path>
        </svg>
      </button>
      <Link aria-label="Revantis, início" className="rv-menu-logo" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '4px 8px 16px', textDecoration: 'none', color: '#202020' }} to="/ranking">
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3.5 3h5v18h-5z" fill="#202020"></path>
          <path d="M11 13.2h4.6L21 21h-5.4z" fill="#202020"></path>
          <path d="M8.5 3h5a5.1 5.1 0 0 1 0 10.2h-5v-3.7h4.6a1.4 1.4 0 0 0 0-2.8H8.5z" fill="#C9202D"></path>
        </svg>
        <span className="rv-menu-txt" style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '-0.8px', lineHeight: '1' }}>
          {'revantis'}
          <span style={{ color: '#C9202D' }}>{'.'}</span>
        </span>
      </Link>
      <div className="rv-menu-txt" style={{ fontSize: '11px', fontWeight: '600', color: '#686B6E', padding: '8px 8px 4px' }}>
        {'Fluxo'}
      </div>
      {ITENS.map((it) => {
        const on = it.tela === ativo;
        const num = it.num === 'ranking' ? '12' : it.num === 'acompanhamento' ? nAcompanhamento : null;
        return (
          <Link key={it.tela} className="rv-menu-link" title={it.rotulo} style={on ? LINK_ATIVO : LINK_INATIVO} aria-current={on ? 'page' : undefined} to={it.to}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              {it.icone}
            </svg>
            <span className="rv-menu-txt" style={{ flex: '1' }}>{it.rotulo}</span>
            {num != null ? <span className="rv-menu-num" style={on ? NUM_ATIVO : NUM_INATIVO}>{num}</span> : null}
          </Link>
        );
      })}
      <div style={{ flex: '1', minHeight: '24px' }}></div>
    </nav>
  );
}

/**
 * Barra de abas do celular (< 768 px): as 4 telas do Fluxo no rodapé, ao alcance do polegar.
 * Em telas maiores fica escondida pelo CSS (src/styles/responsivo.css, .rv-abas).
 */
export function AbasCelular({ ativo, nAcompanhamento = '3' }: { ativo: Tela; nAcompanhamento?: ReactNode }) {
  const CURTO: Record<Tela, string> = { ranking: 'Ranking', ficha: 'Ficha', acompanhamento: 'Acompanhar', resultados: 'Resultados' };
  return (
    <nav className="rv-abas" aria-label="Navegação principal" style={{ display: 'none' }}>
      {ITENS.map((it) => {
        const on = it.tela === ativo;
        const num = it.num === 'acompanhamento' ? nAcompanhamento : null;
        return (
          <Link key={it.tela} to={it.to} className="rv-aba" aria-current={on ? 'page' : undefined} aria-label={it.rotulo}>
            <span className="rv-aba-icone">
              <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                {it.icone}
              </svg>
              {num != null ? <span className="rv-aba-num">{num}</span> : null}
            </span>
            <span className="rv-aba-txt">{CURTO[it.tela]}</span>
          </Link>
        );
      })}
    </nav>
  );
}
