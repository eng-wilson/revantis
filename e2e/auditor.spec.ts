import { test, expect } from '@playwright/test';
import { fileURLToPath } from 'node:url';
import { auditar } from './auditor';

const fixture = (nome: string) => 'file://' + fileURLToPath(new URL(`./fixtures/${nome}`, import.meta.url));

test.use({ viewport: { width: 400, height: 600 } });

test('acusa os cinco tipos de problema na página quebrada', async ({ page }) => {
  await page.goto(fixture('layout-quebrado.html'));
  const tipos = new Set((await auditar(page)).map((p) => p.tipo));
  expect([...tipos].sort()).toEqual(['fora-da-tela', 'rolagem-horizontal', 'sobreposicao', 'texto-cortado', 'texto-ilegivel']);
});

test('reticências declaradas num flex não escondem o corte', async ({ page }) => {
  await page.goto(fixture('layout-quebrado.html'));
  const ps = await auditar(page);
  expect(ps.some((p) => p.tipo === 'texto-cortado' && p.alvo.includes('div#flex'))).toBe(true);
});

test('não acusa nada na página corrigida', async ({ page }) => {
  await page.goto(fixture('layout-ok.html'));
  expect(await auditar(page)).toEqual([]);
});
