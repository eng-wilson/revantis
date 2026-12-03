import { expect, type Page } from '@playwright/test';
import { assentar } from './auditor';

/** Telas e estados auditados (responsivo.spec) e fotografados (desktop.spec). */
export interface Tela {
  id: string;
  rota: string;
  /** Roda antes de abrir a rota (ex.: congelar o relógio). */
  antes?: (p: Page) => Promise<void>;
  /** Leva a tela ao estado auditado, depois de carregar. */
  acao?: (p: Page) => Promise<void>;
}

const clicarTexto = (txt: string | RegExp) => async (p: Page) => {
  await p.getByText(txt, { exact: typeof txt === 'string' }).first().click();
};

export const TELAS: Tela[] = [
  { id: 'ranking', rota: '/ranking' },
  { id: 'ranking-selecionado', rota: '/ranking', acao: async (p) => { await p.locator('button[aria-pressed]').filter({ hasText: /\d-[A-Z]+-/ }).nth(1).click(); } },
  { id: 'ficha-simulador', rota: '/pocos/7-CAM-1432-RN' },
  { id: 'ficha-historico', rota: '/pocos/7-CAM-1432-RN', acao: clicarTexto('Histórico e projeção') },
  { id: 'ficha-depois', rota: '/pocos/7-CAM-1432-RN', acao: clicarTexto('Depois') },
  // formulário da intervenção personalizada aberto
  { id: 'ficha-personalizada', rota: '/pocos/7-CAM-1432-RN', acao: clicarTexto('Registrar seu plano de intervenção') },
  // os outros métodos de elevação: cena, leituras e painel do componente mudam por método
  { id: 'ficha-bcp', rota: '/pocos/3-CAM-2-RN' },
  { id: 'ficha-bcs', rota: '/pocos/3-AP-4-RN' },
  { id: 'ficha-surgente', rota: '/pocos/3-MAG-7-RN' },
  // o nome de poço mais longo da cópia da ANP
  { id: 'ficha-nome-longo', rota: '/pocos/7-CAM-1532DA-RN' },
  { id: 'acompanhamento', rota: '/acompanhamento' },
  // escolher um poço na carteira: no celular a tela passa a ser o detalhe, com "← Carteira"
  { id: 'acompanhamento-poco', rota: '/acompanhamento', acao: async (p) => { await p.locator('.rv-acomp-carteira button.wi').nth(2).click(); } },
  { id: 'resultados-casos', rota: '/resultados' },
  // abrir um caso: no celular a tela passa a ser o detalhe, com "← Casos"
  { id: 'resultados-caso-aberto', rota: '/resultados', acao: async (p) => { await p.locator('.rv-casos-lista button[aria-pressed]').nth(1).click(); } },
  { id: 'resultados-campo', rota: '/resultados', acao: clicarTexto('Por campo') },
  { id: 'resultados-confianca', rota: '/resultados', acao: clicarTexto('Confiança do ranking') },
  { id: 'inicio', rota: '/inicio' },
  // a tela de abertura avança sozinha (620 ms por passo) e vai para o Ranking: o relógio
  // fica congelado no 3º passo
  {
    id: 'abrindo', rota: '/abrindo',
    // install() não para o tempo: pausa 300 ms depois de abrir, ainda no 1º passo
    antes: async (p) => { const t0 = new Date('2026-12-03T10:00:00-03:00'); await p.clock.install({ time: t0 }); await p.clock.pauseAt(new Date(t0.getTime() + 300)); },
    acao: async (p) => { await p.clock.runFor(620 * 2); await expect(p).toHaveURL(/\/abrindo$/); },
  },
];


/** Abre a tela no tamanho dado, espera os dados e executa a ação do estado. */
export async function abrir(page: Page, tela: Tela, w: number, h: number): Promise<void> {
  await page.setViewportSize({ width: w, height: h });
  if (tela.antes) await tela.antes(page);
  await page.goto(tela.rota);
  await page.waitForLoadState('networkidle').catch(() => {});
  await assentar(page, 1200);
  if (tela.acao) { await tela.acao(page); await assentar(page, 600); }
}
