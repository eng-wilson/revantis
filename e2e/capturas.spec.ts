import { test } from '@playwright/test';
import { fileURLToPath } from 'node:url';
import { TELAS, abrir } from './telas';

/**
 * Capturas de página inteira para revisão visual (o auditor não julga hierarquia nem
 * espaçamento). Saem em e2e/relatorio/capturas/<tela>-<largura>.png.
 * TELAS=ranking e LARGURAS=390 limitam.
 */
const PASTA = fileURLToPath(new URL('./relatorio/capturas/', import.meta.url));
const env = (k: string) => process.env[k]?.split(',').map((s) => s.trim()).filter(Boolean);
const LARGURAS = env('LARGURAS')?.map(Number) ?? [1024, 768, 390];
const FILTRO = env('TELAS');

for (const tela of TELAS.filter((t) => !FILTRO || FILTRO.includes(t.id))) {
  for (const w of LARGURAS) {
    test(`${tela.id} ${w}`, async ({ page }) => {
      await abrir(page, tela, 1440, 900);
      await page.setViewportSize({ width: w, height: w < 768 ? 844 : 900 });
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${PASTA}${tela.id}-${w}.png`, fullPage: true });
    });
  }
}
