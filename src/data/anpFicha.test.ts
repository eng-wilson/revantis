import { describe, expect, it } from 'vitest';
import type { SeriePoco } from '../api';
import { somaMeses } from './anp';
import { montarFicha, refsDeCurva, type CurvasAntes } from './anpFicha';

const INICIO = '2024-11';
const SONDA = '2025-10'; // 12º mês da série

type Ev = SeriePoco['eventos'][number];
const ev = (inicio: string, fim: string, objetivo = 'Restauração', id = 7): Ev =>
  ({ tipo: 'intervencao', inicio, fim, dias: 3, objetivo, sonda: 'S-1', intervencao_id: id });

/** 24 meses: óleo 5 antes da sonda, 0 no mês da sonda e 9,5 depois. */
function serie(eventos: Ev[], depois: (k: number) => number = () => 9.5, inicio = INICIO): SeriePoco {
  const n = 24 + Math.max(0, -(Number(inicio.slice(0, 4)) * 12 + Number(inicio.slice(5, 7)) - (Number(INICIO.slice(0, 4)) * 12 + Number(INICIO.slice(5, 7)))));
  const meses = Array.from({ length: n }, (_, i) => {
    const mes = somaMeses(inicio, i);
    const oleo = mes < SONDA ? 5 : mes === SONDA ? 0 : depois(mesesAte(SONDA, mes));
    return { mes, oleo_bbl_dia: oleo, agua_bbl_dia: 1, horas_mes: 720, esperado_bbl_dia: 6 };
  });
  return {
    poco: { nome_anp: '7-T-1-RN', campo: 'TESTE', operador: 'X', situacao: 'PRODUZINDO', metodo_elevacao: 'BOMBEIO MECÂNICO' },
    meses, curva: null, projecao: [], eventos,
  };
}
const mesesAte = (a: string, b: string) => (Number(b.slice(0, 4)) - Number(a.slice(0, 4))) * 12 + Number(b.slice(5, 7)) - Number(a.slice(5, 7));
const curva = (v: number): Record<string, number> =>
  Object.fromEntries(Array.from({ length: 12 }, (_, k) => [somaMeses(SONDA, k + 1), v]));
const evento = (s: SeriePoco, c: CurvasAntes, n = 0) => {
  const f = montarFicha('7-T-1-RN', s, undefined, null, c)!;
  return { f, e: f.eventos.filter((x) => x.iv != null)[n] };
};

describe('montarFicha: veredito das intervenções', () => {
  it('veredito vem da curva antes da sonda', () => {
    const { e } = evento(serie([ev('2025-10-05', '2025-10-07')]), { [SONDA]: curva(10) });
    expect(e.k).toBe('ok');
    expect(e.note.startsWith('Resolveu: +')).toBe(true);
    expect(e.det[3]).toBe('Chegou a 90% da curva em 3 meses e se manteve em 6.');
  });

  it('nao resolveu quando fica abaixo da curva antes da sonda', () => {
    const { e } = evento(serie([ev('2025-10-05', '2025-10-07')]), { [SONDA]: curva(20) });
    expect(e.k).toBe('fail');
    expect(e.note.startsWith('Não resolveu: +')).toBe(true);
    expect(e.det.at(-1)).toBe('Ficou abaixo de 90% da curva em 3 meses.');
  });

  it('nota usa o delta da janela de 6 meses quando ela existe', () => {
    const s = serie([ev('2025-10-05', '2025-10-07')], (k) => (k <= 3 ? 9.5 : 1.5));
    const { e } = evento(s, { [SONDA]: curva(10) });
    expect(e.k).toBe('fail');
    expect(e.note).toBe('Não resolveu: +0,5 bbl/dia');
  });

  it('avaliando enquanto a curva carrega', () => {
    const { e } = evento(serie([ev('2025-10-05', '2025-10-07')]), {});
    expect(e.note).toBe('Avaliando…');
  });

  it('curva indisponível usa o histórico', () => {
    const { e } = evento(serie([ev('2025-10-05', '2025-10-07')]), { [SONDA]: null });
    expect(e.note).not.toBe('Avaliando…');
    expect(e.k).toBe('ok');
  });

  it('completação não recebe veredito', () => {
    const { f, e } = evento(serie([ev('2025-10-05', '2025-10-07', 'Completação')]), {});
    expect(e.note).toBe('');
    expect(e.det).toEqual([]);
    expect(f.DATA.iv[0].resultado).toBe('Registrado');
  });

  it('próxima sonda corta a janela', () => {
    const s = serie([ev('2025-11-03', '2025-11-04', 'Restauração', 8), ev('2025-10-05', '2025-10-07')]);
    const { e } = evento(s, { [SONDA]: curva(10), '2025-11': curva(10) });
    expect(e.note.startsWith('Sem janela para avaliar')).toBe(true);
  });

  it('nota usa o delta de 3 meses quando a janela de 3 meses já reprova', () => {
    const s = serie([ev('2025-10-05', '2025-10-07')], (k) => (k <= 3 ? 7 : 12));
    const { e } = evento(s, { [SONDA]: curva(10) });
    expect(e.k).toBe('fail');
    expect(e.note).toBe('Não resolveu: +2,0 bbl/dia');
  });

  it('sem histórico quando a sonda é logo no começo dos dados', () => {
    const s = serie([ev('2024-12-05', '2024-12-07')]);
    const { e } = evento(s, { '2024-12': null });
    expect(e.note).toBe('Sem histórico antes da sonda');
  });

  it('só busca curva das restaurações dentro do gráfico', () => {
    const s = serie([ev('2025-10-05', '2025-10-07'), ev('2020-03-01', '2020-03-02', 'Restauração', 9)], undefined, '2019-01');
    expect(refsDeCurva(s)).toEqual([SONDA]);
  });
});
