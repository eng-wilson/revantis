import { test, expect } from '@playwright/test';
import { auditar, assentar } from './auditor';

/** Interações que só existem em telas menores ou com toque. */

test.describe('gaveta do menu', () => {
  test('desktop e compacto não mostram o ☰', async ({ page }) => {
    for (const w of [1440, 1100]) {
      await page.setViewportSize({ width: w, height: 800 });
      await page.goto('/resultados');
      await expect(page.getByRole('button', { name: 'Abrir menu' })).toBeHidden();
      await expect(page.getByRole('link', { name: 'Ranking de poços' })).toBeVisible();
    }
  });

  test('abre pelo ☰, fecha com Esc e devolve o foco', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 900 });
    await page.goto('/resultados');
    const abrir = page.getByRole('button', { name: 'Abrir menu' });
    await expect(page.getByRole('link', { name: 'Ranking de poços' })).toBeHidden();
    await abrir.click();
    await expect(abrir).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('link', { name: 'Ranking de poços' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Fechar menu' })).toBeFocused();
    await assentar(page, 300);
    expect(await auditar(page, '#rv-menu')).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('link', { name: 'Ranking de poços' })).toBeHidden();
    await expect(abrir).toBeFocused();
  });

  test('toque fora fecha; tocar num link navega e fecha', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    await page.goto('/resultados');
    await page.getByRole('button', { name: 'Abrir menu' }).tap();
    await page.mouse.click(370, 400); // no véu, fora da gaveta
    await expect(page.getByRole('link', { name: 'Acompanhamento' })).toBeHidden();
    await page.getByRole('button', { name: 'Abrir menu' }).tap();
    await page.getByRole('link', { name: 'Acompanhamento' }).tap();
    await expect(page).toHaveURL(/\/acompanhamento$/);
    await expect(page.getByRole('link', { name: 'Ranking de poços' })).toBeHidden();
    await ctx.close();
  });
});

test('Resultados no celular: lista → detalhe → volta', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto('/resultados');
  const caso = page.locator('.rv-casos-lista button[aria-pressed]').nth(2);
  const nome = (await caso.locator('span').first().innerText()).split('\n')[0].trim();
  await caso.tap();
  await expect(page.locator('.rv-casos-lista')).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'Caso ' + nome })).toBeVisible();
  await page.getByRole('button', { name: '← Casos' }).tap();
  await expect(page.locator('.rv-casos-lista')).toBeVisible();
  await ctx.close();
});

test('cronograma: tocar numa barra mostra as datas', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto('/acompanhamento');
  await expect(page.getByText('Toque na barra para ver as datas')).toBeVisible();
  const barra = page.locator('.bar').first();
  await barra.scrollIntoViewIfNeeded();
  await barra.tap();
  await expect(page.getByRole('status').filter({ hasText: / a .* dias?$/ })).toBeVisible();
  await barra.tap();
  await expect(page.getByText('Toque na barra para ver as datas')).toBeVisible();
  await ctx.close();
});

test('Selo: toque abre, segundo toque fecha, toque fora fecha', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto('/resultados');
  const selo = page.locator('.rv-help').first();
  const balao = page.getByRole('tooltip');
  await selo.tap();
  await expect(balao).toBeVisible();
  expect(await auditar(page, '.rv-pop')).toEqual([]);
  await selo.tap();
  await expect(balao).toHaveCount(0);
  await selo.tap();
  await expect(balao).toBeVisible();
  await page.getByRole('heading', { level: 1 }).tap();
  await expect(balao).toHaveCount(0);
  await ctx.close();
});

test('ChatIA no celular ocupa a tela e não estoura', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto('/pocos/7-CAM-1432-RN');
  await page.getByRole('button', { name: 'Abrir o assistente' }).tap();
  const painel = page.getByRole('region', { name: 'Assistente Revantis' });
  await expect(painel).toBeVisible();
  await assentar(page);
  const r = await painel.boundingBox();
  expect(r).toEqual({ x: 0, y: 0, width: 390, height: 800 });
  expect(await auditar(page, 'section[aria-label="Assistente Revantis"]')).toEqual([]);
  await ctx.close();
});

test('Ficha > gráfico: toque num mês e numa sonda abre e fecha o balão, dentro da tela', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto('/pocos/7-CAM-1432-RN');
  await page.getByRole('tab', { name: /Histórico/ }).tap();
  const balao = page.getByRole('tooltip');
  const meses = page.locator('button[aria-label*="curva de Arps"]');
  for (const i of [0, Math.floor((await meses.count()) / 2), (await meses.count()) - 1]) {
    await meses.nth(i).tap();
    await expect(balao).toBeVisible();
    await assentar(page);
    expect(await auditar(page, '[role="tooltip"]'), `mês ${i}`).toEqual([]);
    await meses.nth(i).tap();
    await expect(balao).toHaveCount(0);
  }
  const sonda = page.locator('button[aria-label*="sonda"], button[aria-label*="Restauração"]').first();
  await sonda.tap();
  await expect(balao).toBeVisible();
  expect(await auditar(page, '[role="tooltip"]')).toEqual([]);
  await sonda.tap();
  await expect(balao).toHaveCount(0);
  await ctx.close();
});

test('Ranking no celular: tocar num poço da fila leva à triagem dele', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto('/ranking');
  const linha = page.locator('.rv-rank-linha').nth(4);
  await linha.scrollIntoViewIfNeeded();
  const nome = (await linha.locator('> :nth-child(2)').textContent())!.trim();
  await linha.tap();
  const triagem = page.locator('.rv-rank-triagem');
  await expect(triagem).toContainText(nome);
  await expect(triagem).toBeInViewport({ ratio: 0.3 });
  await ctx.close();
});

test('toque: segmentados e pills têm 44 px de área sem mudar o desenho', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.goto('/pocos/7-CAM-1432-RN');
  const durante = page.getByRole('group', { name: 'Momento da simulação' }).getByRole('button', { name: 'Durante' });
  const r = (await durante.boundingBox())!;
  expect(r.height).toBeLessThan(44);
  // 8 px abaixo da borda do botão ainda é o botão. Com elementFromPoint, e não com tap: o
  // Chromium emulado ajusta o toque para o controle mais próximo, o Safari do iOS não.
  const alvo = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.textContent, [r.x + r.width / 2, r.y + r.height + 8]);
  expect(alvo).toBe('Durante');
  await ctx.close();
});
