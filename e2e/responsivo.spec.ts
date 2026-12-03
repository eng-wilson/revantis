import { test, expect } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { auditar, assentar, type Problema } from './auditor';
import { TELAS, abrir } from './telas';

/**
 * Varre cada tela em larguras de 360 a 2560 px e algumas alturas baixas, e falha se o
 * auditor achar qualquer problema. O relatório fica em e2e/relatorio/ (um JSON por tela
 * e um resumo.txt com as larguras em que cada problema aparece).
 *
 * TELAS=ranking,ficha-historico limita a varredura; LARGURAS=390,768 troca a lista.
 */
const RELATORIO = fileURLToPath(new URL('./relatorio/', import.meta.url));

const env = (k: string) => process.env[k]?.split(',').map((s) => s.trim()).filter(Boolean);
const LARGURAS = env('LARGURAS')?.map(Number) ?? [...Array.from({ length: 28 }, (_, i) => 360 + i * 40), 1920, 2560];
const EXTRAS = env('LARGURAS') ? [] : [[1440, 700], [1024, 600], [390, 640], [844, 390]];
const TAMANHOS: [number, number][] = [...LARGURAS.map((w) => [w, 900] as [number, number]), ...(EXTRAS as [number, number][])];
const FILTRO = env('TELAS');

for (const tela of TELAS.filter((t) => !FILTRO || FILTRO.includes(t.id))) {
  test(tela.id, async ({ page }) => {
    await abrir(page, tela, 1440, 900);

    const porTamanho: Record<string, Problema[]> = {};
    for (const [w, h] of TAMANHOS) {
      await page.setViewportSize({ width: w, height: h });
      await assentar(page);
      const ps = await auditar(page);
      if (ps.length) porTamanho[`${w}x${h}`] = ps;
    }

    // agrupa: mesmo tipo + alvo → tamanhos
    const grupos = new Map<string, { p: Problema; tam: string[] }>();
    for (const [tam, ps] of Object.entries(porTamanho)) {
      for (const p of ps) {
        const k = p.tipo + ' | ' + p.alvo;
        const g = grupos.get(k) ?? { p, tam: [] };
        if (!g.tam.includes(tam)) g.tam.push(tam);
        grupos.set(k, g);
      }
    }
    mkdirSync(RELATORIO, { recursive: true });
    writeFileSync(RELATORIO + tela.id + '.json', JSON.stringify(porTamanho, null, 1));
    const linhas = [...grupos.values()].map((g) => `- [${g.p.tipo}] ${g.p.alvo} — ${g.p.detalhe} — em ${g.tam.join(', ')}`);
    writeFileSync(RELATORIO + tela.id + '.txt', `${tela.id}: ${grupos.size} problema(s)\n${linhas.join('\n')}\n`);
    expect(linhas, `${tela.id}: ver e2e/relatorio/${tela.id}.txt`).toEqual([]);
  });
}
