import { describe, expect, it } from 'vitest';
import { avaliarRestauracao, type MesAval } from './avaliacao';
import { somaMeses } from './anp';

const INI = '2025-01';
const FIM = '2025-01';

/** Meses do poço: `antes` são os 3 meses antes de INI (do mais antigo ao mais recente); `depois` começam em FIM+1. */
function meses(o: { antes: number[]; depois: (number | null)[]; esperado?: (number | null)[]; hist?: number }): MesAval[] {
  const out: MesAval[] = [];
  if (o.hist != null) for (let k = 12; k >= 4; k--) out.push({ ym: somaMeses(INI, -k), oleo: o.hist, esperado: null });
  o.antes.forEach((v, i) => out.push({ ym: somaMeses(INI, i - 3), oleo: v, esperado: null }));
  out.push({ ym: INI, oleo: 0, esperado: null });
  o.depois.forEach((v, i) => out.push({ ym: somaMeses(FIM, i + 1), oleo: v, esperado: o.esperado?.[i] ?? null }));
  return out;
}
const rep = <T,>(v: T, n: number) => Array.from({ length: n }, () => v);
const avaliar = (m: MesAval[], extra: Partial<{ ultimoMes: string; proximaSonda: string | null; mesIni: string; mesFim: string; inicioDados: string }> = {}) =>
  avaliarRestauracao({ mesIni: INI, mesFim: FIM, ultimoMes: somaMeses(FIM, m.filter((x) => x.ym > FIM).length), proximaSonda: null, meses: m, ...extra });

describe('avaliarRestauracao', () => {
  it('resolveu com 3 meses acima de 90% da curva', () => {
    const a = avaliar(meses({ antes: rep(11.29, 3), depois: rep(11.19, 3), esperado: rep(10.38, 3) }));
    expect(a.veredito).toBe('resolveu');
    expect(a.m3!.pct).toBe(108);
    expect(a.m6).toBeNull();
    expect(a.m3!.delta).toBeCloseTo(-0.1, 5);
    expect(a.m3!.barris).toBeCloseTo(-9.12, 5);
  });

  it('nao_resolveu quando não se mantém em 6 meses', () => {
    const a = avaliar(meses({ antes: rep(6.17, 3), depois: [...rep(11.83, 3), ...rep(0.49, 3)], esperado: rep(6.99, 6) }));
    expect(a.m3!.pct).toBe(169);
    expect(a.m6!.pct).toBe(88);
    expect(a.veredito).toBe('nao_resolveu');
  });

  it('nao_resolveu quando só chega à curva depois de 3 meses', () => {
    const a = avaliar(meses({ antes: rep(5, 3), depois: [7, 8, 8, 12, 12, 12], esperado: rep(10, 6) }));
    expect(a.m3!.pct).toBe(77);
    expect(a.m6!.pct).toBe(98);
    expect(a.veredito).toBe('nao_resolveu');
  });

  it('resolveu em 3 e 6 meses', () => {
    const a = avaliar(meses({ antes: rep(5, 3), depois: rep(9.5, 6), esperado: rep(10, 6) }));
    expect(a.veredito).toBe('resolveu');
    expect(a.m6!.delta).toBeCloseTo(4.5, 5);
    expect(a.m6!.barris).toBeCloseTo(820.8, 5);
  });

  it('mes sem registro conta como zero', () => {
    const a = avaliar(meses({ antes: rep(5, 3), depois: [null, 10, 10], esperado: rep(10, 3) }));
    expect(a.m3!.depois).toBeCloseTo(6.667, 2);
    expect(a.m3!.pct).toBe(67);
  });

  it('em_observacao com 1 mês depois', () => {
    const a = avaliar(meses({ antes: rep(5, 3), depois: [10], esperado: [10] }));
    expect(a.veredito).toBe('em_observacao');
  });

  it('sonda que termina depois do último mês não conta meses da sonda', () => {
    const ult = '2025-06';
    const m = meses({ antes: rep(5, 3), depois: rep(10, 5), esperado: rep(10, 5) });
    const a = avaliarRestauracao({ mesIni: somaMeses(ult, -1), mesFim: somaMeses(ult, 1), ultimoMes: ult, proximaSonda: null, meses: m });
    expect(a.veredito).toBe('em_observacao');
    expect(a.mesesObs).toBe(0);
  });

  it('sem_janela quando nova sonda corta', () => {
    const a = avaliar(meses({ antes: rep(5, 3), depois: rep(10, 6), esperado: rep(10, 6) }), { proximaSonda: somaMeses(FIM, 1) });
    expect(a.veredito).toBe('sem_janela');
    expect(a.cortadoEm).toBe(somaMeses(FIM, 1));
  });

  it('sem_producao com poço parado', () => {
    const a = avaliar(meses({ antes: rep(0, 3), depois: rep(0, 6) }));
    expect(a.veredito).toBe('sem_producao');
  });

  it('sem curva usa o histórico', () => {
    const a = avaliar(meses({ hist: 8, antes: rep(6, 3), depois: rep(7.5, 3) }));
    expect(a.m3!.referencia).toBe(8);
    expect(a.m3!.pct).toBe(94);
    expect(a.veredito).toBe('resolveu');
  });

  it('sem_historico quando os dados começam depois dos 3 meses antes da sonda', () => {
    const m = meses({ antes: rep(0, 3), depois: rep(14.5, 3), esperado: rep(null, 3) });
    const a = avaliar(m, { inicioDados: somaMeses(INI, -1) });
    expect(a.veredito).toBe('sem_historico');
  });
});
