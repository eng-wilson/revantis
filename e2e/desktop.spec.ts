import { test, expect } from '@playwright/test';
import { TELAS, abrir } from './telas';

/**
 * Desktop intacto: cada tela em 1440×900 e 1280×800 igual, pixel a pixel, à captura
 * de referência em e2e/referencias/ (gravada antes da responsividade, com
 * `--update-snapshots`). Uma diferença só é aceita depois de olhar a imagem.
 */
for (const [w, h] of [[1440, 900], [1280, 800]] as const) {
  for (const tela of TELAS) {
    test(`${tela.id} ${w}x${h}`, async ({ page }) => {
      await abrir(page, tela, w, h);
      await page.mouse.move(0, h - 1);
      await expect(page).toHaveScreenshot(`${tela.id}-${w}x${h}.png`, {
        fullPage: true,
        // o selo "ANP · cópia de … · atualizando" muda com o estado do cache, não com o layout
        mask: [page.getByText(/ANP · /)],
      });
    });
  }
}
