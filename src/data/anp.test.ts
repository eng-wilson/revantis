import { describe, expect, it } from 'vitest';
import { avaliar, type IntervLeve, type ProdLeve } from './anp';

const it1: IntervLeve = {
  id: 1, nome_poco_anp: '1-SE-1-RN', campo: 'SERRARIA', objetivo: 'Restauração', sonda: 'S-1',
  data_inicio: '2023-12-25', data_termino: '2023-12-27', dias_em_intervencao: 3,
};
const p = (ym: string, oleo: number, esperado: number | null = null): ProdLeve =>
  ({ nome_poco_anp: '1-SE-1-RN', periodo: ym + '-01', oleo_bbl_dia: oleo, agua_bbl_dia: 0, esperado });

describe('avaliar (Resultados)', () => {
  it('avaliar usa 3 e 6 meses', () => {
    const prod = [
      p('2023-09', 34.11), p('2023-10', 34.11), p('2023-11', 34.11), p('2023-12', 30),
      p('2024-01', 28.82, 31.45), p('2024-02', 28.82, 31.45), p('2024-03', 28.82, 31.45),
      p('2024-04', 21.56, 29.95), p('2024-05', 21.56, 29.95), p('2024-06', 21.56, 29.95),
    ];
    const c = avaliar(it1, prod, [it1], '2024-06')!;
    expect(c.pctCurva).toBe(92);
    expect(c.pct6).toBe(82);
    expect(c.res).toBe(false);
  });

  it('próxima intervenção de qualquer tipo corta a janela, como na ficha', () => {
    const it2: IntervLeve = { ...it1, id: 2, data_inicio: '2026-04-04', data_termino: '2026-04-06' };
    const prod = [
      p('2026-01', 12), p('2026-02', 12), p('2026-03', 12), p('2026-04', 6),
      p('2026-05', 3.03, 12.67), p('2026-06', 15.97, 12.67), p('2026-07', 8.52, 12.67),
    ];
    expect(avaliar(it2, prod, [it2], '2026-07', ['2026-04-04', '2026-05-13'])).toBeNull();
  });
});
