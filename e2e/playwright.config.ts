import { defineConfig } from '@playwright/test';

/**
 * Auditoria de layout responsivo.
 *  - auditor: testa o próprio auditor contra páginas-fixture.
 *  - responsivo: varre as telas do app (APP_URL, padrão localhost:5173) de 360 a 2560 px.
 *  - capturas: fotos de página inteira em 1024, 768 e 390 para revisão visual.
 *  - interacao: gaveta, toque e outros comportamentos de telas menores.
 *  - desktop: compara 1440×900 e 1280×800 com as capturas de referência (desktop intacto).
 */
const comum = { deviceScaleFactor: 1, locale: 'pt-BR', timezoneId: 'America/Maceio', colorScheme: 'light' as const, reducedMotion: 'reduce' as const };

export default defineConfig({
  testDir: '.',
  timeout: 15 * 60_000,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list']],
  outputDir: './resultados',
  snapshotPathTemplate: '{testDir}/referencias/{arg}{ext}',
  expect: { toHaveScreenshot: { maxDiffPixels: 0, threshold: 0.1, animations: 'disabled', caret: 'hide', scale: 'css' } },
  use: { ...comum, browserName: 'chromium', baseURL: process.env.APP_URL ?? 'http://localhost:5173' },
  projects: [
    { name: 'auditor', testMatch: /auditor\.spec\.ts/ },
    { name: 'responsivo', testMatch: /responsivo\.spec\.ts/ },
    { name: 'desktop', testMatch: /desktop\.spec\.ts/ },
    { name: 'interacao', testMatch: /interacao\.spec\.ts/ },
    { name: 'capturas', testMatch: /capturas\.spec\.ts/ },
  ],
});
