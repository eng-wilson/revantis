/**
 * Gera a cópia embutida dos dados da ANP (src/data/anp-copia.json).
 * Usa as mesmas consultas das telas, então as chaves batem com o cache do app.
 *
 *   pnpm anp:copia                      # 3R POTIGUAR
 *   pnpm anp:copia "3R POTIGUAR" ORIGEM # várias operadoras
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { QueryClient } from '@tanstack/react-query';
import { carregarTudoANP } from '../src/data/anp';
import { exportarCopia } from '../src/data/anpCache';
import { carregarRankingANP } from '../src/data/anpRanking';

const ops = process.argv.slice(2).length ? process.argv.slice(2) : ['3R POTIGUAR'];
const qc = new QueryClient({ defaultOptions: { queries: { retry: 2 } } });
for (const op of ops) {
  const t = Date.now();
  await carregarTudoANP(qc, op);
  await carregarRankingANP(qc, op);
  console.log(`${op}: ok em ${Math.round((Date.now() - t) / 1000)} s`);
}
const copia = exportarCopia(qc);
const destino = resolve(process.cwd(), 'src/data/anp-copia.json');
writeFileSync(destino, JSON.stringify(copia) + '\n');
console.log(`${copia.itens.length} consultas salvas em ${destino}`);
// Os timers de limpeza do QueryClient mantêm o Node vivo; a cópia já foi salva.
process.exit(0);
