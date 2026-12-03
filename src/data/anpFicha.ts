/**
 * Ficha do poço com dados reais da ANP, tudo de /pocos/{nome}/serie: série mensal,
 * curva de Arps calculada no backend, projeção, intervenções e situação do poço.
 */
import { useQueries, useQuery } from '@tanstack/react-query';
import type { SeriePoco } from '../api';
import { PREMISSAS, mes, mesCurto, nf, producaoPocoQuery, somaMeses, titulo } from './anp';
import { avaliarRestauracao, type Avaliacao } from './avaliacao';
import { espalhamentoDe, esperadoEm, liftDe, situacaoDe, mesesEntre, seriePocoQuery, type IntLeve, type LinhaFila } from './anpRanking';

const N_MESES = 46;
const MN = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const mesAno = (ym: string) => MN[Number(ym.slice(5, 7)) - 1] + '/' + ym.slice(0, 4);
const dm = (d?: string | null) => (d ? d.slice(8, 10) + '/' + d.slice(5, 7) : '');
const dmy = (d?: string | null) => (d ? d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(2, 4) : '');
const sinal = (n: number) => (n > 0.05 ? '+' : n < -0.05 ? '−' : '') + nf(Math.abs(n));
const sinalBbl = (n: number) => (n >= 0.5 ? '+' : n <= -0.5 ? '−' : '') + Math.round(Math.abs(n)).toLocaleString('pt-BR');

/** Curva "se nada fosse feito" de cada restauração: AAAA-MM do início → mês → bbl/dia. `null` = sem curva; chave ausente = carregando. */
export type CurvasAntes = Record<string, Record<string, number> | null>;

type Veredito = { k: 'ok' | 'fail' | 'flat'; resultado: string; note: string; noteFg: string; det: string[]; ganho: string };

/** Rótulo, nota e explicação do veredito de uma restauração, para o Evento selecionado e a lista. */
function descrever(a: Avaliacao | null): Veredito {
  if (!a) return { k: 'flat', resultado: 'Avaliando…', note: 'Avaliando…', noteFg: '#686B6E', det: [], ganho: '—' };
  const flat = (t: string): Veredito => ({ k: 'flat', resultado: t, note: t, noteFg: '#202020', det: [], ganho: '—' });
  if (a.veredito === 'em_observacao') return flat('Em observação');
  if (a.veredito === 'sem_janela') return flat('Sem janela para avaliar: nova sonda em ' + mesCurto(a.cortadoEm!));
  if (a.veredito === 'sem_historico') return flat('Sem histórico antes da sonda');
  if (a.veredito === 'sem_producao' || !a.m3) return flat('Sem produção para avaliar');
  const ok = a.veredito === 'resolveu';
  const linha = (n: number, j: NonNullable<Avaliacao['m3']>) =>
    n + ' meses depois: ' + nf(j.depois) + ' bbl/dia, ' + j.pct + '% da curva (' + nf(j.referencia) + ') · ' + sinal(j.delta) + ' bbl/dia, ' + sinalBbl(j.barris) + ' bbl';
  const meta3 = a.m3.pct >= PREMISSAS.meta * 100;
  const motivo = !meta3 ? 'Ficou abaixo de 90% da curva em 3 meses.'
    : !a.m6 ? 'Chegou a 90% da curva em 3 meses; 6 meses ainda não publicados.'
    : ok ? 'Chegou a 90% da curva em 3 meses e se manteve em 6.'
    : 'Chegou a 90% da curva em 3 meses, mas não se manteve em 6.';
  const rot = ok ? 'Resolveu' : 'Não resolveu';
  // o delta da nota é o da janela que decidiu: 3 meses se já reprovou ali; senão 6 meses, quando já há
  const delta = (!meta3 ? a.m3 : a.m6 || a.m3).delta;
  return {
    k: ok ? 'ok' : 'fail', resultado: rot, note: rot + ': ' + sinal(delta) + ' bbl/dia', noteFg: ok ? '#1E6B30' : '#C9202D', ganho: sinal(delta),
    det: ['Antes: ' + nf(a.antes) + ' bbl/dia (média dos 3 meses antes da sonda)', linha(3, a.m3), ...(a.m6 ? [linha(6, a.m6)] : []), motivo],
  };
}

export interface FichaANP {
  poco: { slug: string; nome: string; campo: string; posicao: number | null; ganho: string; faixa: [string, string]; metodo: 'bm' | 'pcp' | 'bcs' | 'surg'; anp: 'Fechado' | 'Produzindo' };
  DATA: {
    lab: string[]; oil: number[]; wat: number[]; h: number[]; arps: (number | null)[]; b25: (number | null)[]; b75: (number | null)[];
    /** Projeção da curva de Arps do backend, 12 meses após o último publicado. */
    proj: number[];
    iv: { i: number; s: number; e: number; tipo: string; label: string; ini: string; fim: string; data: string; dias: number; custo: string; ganho: string; causa: string; trecho: string; resultado: string }[];
    prob: number; last: number;
  };
  /** `det`: linhas de explicação do veredito (vazio fora de restaurações). */
  eventos: { i: number; d: string; k: 'ok' | 'fail' | 'drop' | 'stop' | 'flat'; t: string; note: string; noteFg: string; src: string; iv?: number; det: string[] }[];
  declinioAno: number;
  curva: { modelo: string; qualidade: string; motivo: string; r2: number | null; inicio: string; fim: string } | null;
  ultimoMes: string;
  ganhoNum: number;
  agora: { oleo: number; agua: number; horas: number; mes: string };
  situacao: string;
  metodoTxt: string;
}

/** Meses do gráfico: até 46, mas começando 2 meses antes da 1ª produção (poço novo não mostra anos zerados). */
function mesesGrafico(serie: SeriePoco): number {
  const ultimoMes = serie.meses[serie.meses.length - 1].mes;
  const primeiro = serie.meses.find((x) => (x.oleo_bbl_dia || 0) + (x.agua_bbl_dia || 0) > 0)?.mes || serie.meses[0].mes;
  return Math.max(12, Math.min(N_MESES, mesesEntre(primeiro, ultimoMes) + 3));
}

/** Meses de início (AAAA-MM) das restaurações dentro do gráfico: as que precisam da curva antes da sonda. */
export function refsDeCurva(serie: SeriePoco): string[] {
  if (!serie.meses.length) return [];
  const desde = somaMeses(serie.meses[serie.meses.length - 1].mes, 1 - mesesGrafico(serie));
  return [...new Set(serie.eventos.filter((e) => e.inicio && (e.objetivo || '').startsWith('Restaura')).map((e) => mes(e.inicio)).filter((m) => m >= desde))];
}

export function montarFicha(nome: string, serie: SeriePoco, linha: LinhaFila | undefined, posicao: number | null, curvasAntes: CurvasAntes = {}): FichaANP | null {
  if (!serie.meses.length) return null;
  const ultimoMes = serie.meses[serie.meses.length - 1].mes;
  const c = serie.curva;
  const porMes = new Map(serie.meses.map((x) => [x.mes, x]));
  const nM = mesesGrafico(serie);
  const meses = Array.from({ length: nM }, (_, i) => somaMeses(ultimoMes, i - nM + 1));
  const oleo = meses.map((m) => porMes.get(m)?.oleo_bbl_dia ?? 0);
  const agua = meses.map((m) => porMes.get(m)?.agua_bbl_dia ?? 0);
  // curva do backend: o valor da API no mês, ou a mesma fórmula onde a janela da série não alcança
  const curva = meses.map((m) => porMes.get(m)?.esperado_bbl_dia ?? esperadoEm(c, m));
  let iUlt = -1;
  for (let i = nM - 1; i >= 0; i--) if (oleo[i] > 0.05) { iUlt = i; break; }
  const parado = oleo[nM - 1] < 0.05;
  const k = {
    meses, oleo, agua,
    esperado: curva.map((v) => v ?? 0),
    parado,
    desde: parado && iUlt >= 0 && iUlt < nM - 1 ? meses[iUlt + 1] : parado ? meses[0] : '',
    agora: oleo[nM - 1],
    esperadoAgora: curva[nM - 1] ?? 0,
    espalhamento: espalhamentoDe(c?.qualidade),
  };
  const ints: IntLeve[] = serie.eventos.map((e, n) => ({
    id: e.intervencao_id ?? n, nome_poco_anp: nome, objetivo: e.objetivo, sonda: e.sonda, data_inicio: e.inicio, data_termino: e.fim, dias_em_intervencao: e.dias,
  }));
  const h = meses.map((m, i) => porMes.get(m)?.horas_mes ?? (oleo[i] + agua[i] > 0 ? 720 : 0));
  const idx = (ym: string) => k.meses.indexOf(ym);
  const N = nM;
  // início do problema: mês em que parou, ou a sequência final abaixo de 80% da curva
  let prob = N;
  if (k.parado && k.desde) prob = Math.max(0, idx(k.desde));
  else {
    let j = N - 1;
    while (j >= 0 && k.esperado[j] > 0 && k.oleo[j] < 0.8 * k.esperado[j]) j--;
    if (j < N - 1) prob = j + 1;
  }
  const iv: FichaANP['DATA']['iv'] = [];
  const eventos: FichaANP['eventos'] = [];
  const ordenadas = ints
    .filter((x) => x.data_inicio && mes(x.data_inicio) >= k.meses[0])
    .sort((a, b) => (a.data_inicio! < b.data_inicio! ? -1 : 1));
  ordenadas.forEach((x, n) => {
      const ini = x.data_inicio!, fim = x.data_termino || ini;
      // posição no gráfico; a sonda que termina depois do último mês é desenhada até o fim do mês de início
      const i0 = idx(mes(ini)), i1 = idx(mes(fim)) < 0 ? i0 : idx(mes(fim));
      const s = i0 + (Number(ini.slice(8, 10)) - 1) / 30, e = i1 + Number(fim.slice(8, 10)) / 30;
      const restaura = (x.objetivo || '').startsWith('Restaura');
      let v: Veredito = { k: 'flat', resultado: 'Registrado', note: '', noteFg: '#202020', det: [], ganho: '—' };
      if (restaura) {
        const curvaAntes = curvasAntes[mes(ini)];
        const prox = ordenadas[n + 1]?.data_inicio;
        v = descrever(curvaAntes === undefined ? null : avaliarRestauracao({
          mesIni: mes(ini), mesFim: mes(fim), ultimoMes, proximaSonda: prox ? mes(prox) : null,
          meses: serie.meses.map((m) => ({ ym: m.mes, oleo: m.oleo_bbl_dia, esperado: curvaAntes?.[m.mes] ?? null })),
          inicioDados: serie.meses[0]?.mes,
        }));
      }
      const dias = x.dias_em_intervencao || 1;
      const id = 1000 + n;
      iv.push({
        i: id, s, e, tipo: x.objetivo || 'Intervenção', label: x.objetivo || 'Intervenção', ini: dmy(ini), fim: dmy(fim), data: mesCurto(mes(ini)), dias,
        custo: Math.round(dias * PREMISSAS.custoDiaSonda).toLocaleString('pt-BR'), ganho: v.ganho,
        causa: 'não registrada na ANP', trecho: 'sonda ' + (x.sonda || 'não informada').toLowerCase() + ', ' + dias + (dias === 1 ? ' dia' : ' dias') + '.', resultado: v.resultado,
      });
      eventos.push({
        i: s, d: mesAno(mes(ini)), k: v.k,
        t: (x.objetivo || 'Intervenção') + ' (' + dm(ini) + ' a ' + dm(fim) + '), ' + (x.sonda || 'sonda não informada').toLowerCase() + '.',
        note: v.note, noteFg: v.noteFg, src: 'ANP', iv: id, det: v.det,
      });
    });
  // meses parados (depois de ter produzido)
  for (let i = 1; i < N; i++) {
    if (k.oleo[i] + k.agua[i] <= 0 && k.oleo[i - 1] + k.agua[i - 1] > 0) {
      let j = i;
      while (j + 1 < N && k.oleo[j + 1] + k.agua[j + 1] <= 0) j++;
      const n = j - i + 1;
      eventos.push({ i, d: mesAno(k.meses[i]), k: 'stop', t: j === N - 1 ? 'Poço fechado: tempo de produção zerado desde ' + mesCurto(k.meses[i]) + '.' : 'Poço parado por ' + n + (n === 1 ? ' mês' : ' meses') + ': 0 h produzindo.', note: '', noteFg: '#202020', src: 'ANP', det: [] });
      i = j;
    }
  }
  if (!k.parado && prob < N) {
    const p = Math.round((k.oleo[prob] / k.esperado[prob] - 1) * 100);
    eventos.push({ i: prob, d: mesAno(k.meses[prob]), k: 'drop', t: 'Produção cai para ' + nf(k.oleo[prob]) + ' bbl/dia, ' + Math.abs(p) + '% abaixo da curva esperada (' + nf(k.esperado[prob]) + ').', note: '', noteFg: '#202020', src: 'ANP', det: [] });
  }
  if (!k.parado) {
    const p = k.esperadoAgora > 0 ? Math.round((k.agora / k.esperadoAgora - 1) * 100) : 0;
    eventos.push({ i: N - 1, d: mesAno(ultimoMes), k: 'flat', t: 'Último mês publicado: ' + nf(k.agora) + ' bbl/dia, ' + (p < 0 ? Math.abs(p) + '% abaixo' : p + '% acima') + ' da curva (' + nf(k.esperadoAgora) + ').', note: '', noteFg: '#202020', src: 'ANP', det: [] });
  }
  eventos.sort((a, b) => a.i - b.i);
  const ganhoNum = linha ? linha.ganho : Math.max(0, k.esperadoAgora - k.agora);
  const faixa: [string, string] = linha ? [linha.low, linha.high] : [nf(ganhoNum * (1 - k.espalhamento)), nf(ganhoNum * (1 + k.espalhamento))];
  return {
    poco: {
      slug: nome, nome, campo: titulo(serie.poco.campo || linha?.field || ''), posicao, ganho: nf(ganhoNum), faixa,
      metodo: liftDe(serie.poco.metodo_elevacao), anp: situacaoDe(serie.poco.situacao, k.parado),
    },
    DATA: {
      lab: k.meses.map(mesCurto), oil: k.oleo.map((v) => Math.round(v * 100) / 100), wat: k.agua.map((v) => Math.round(v * 100) / 100), h,
      arps: curva.map((v) => (v == null ? null : Math.round(v * 100) / 100)), b25: k.meses.map(() => null), b75: k.meses.map(() => null),
      proj: Array.from({ length: 12 }, (_, f) => serie.projecao[f]?.esperado_bbl_dia ?? esperadoEm(c, somaMeses(ultimoMes, f + 1)) ?? 0),
      iv, prob, last: N - 1,
    },
    eventos,
    declinioAno: c && c.modelo !== 'plano' ? Math.round((c.di_anual || 0) * 1000) / 10 : 0,
    curva: c ? { modelo: c.modelo || '', qualidade: c.qualidade || '', motivo: c.motivo || '', r2: c.r2, inicio: c.inicio_ajuste || '', fim: c.fim_ajuste || '' } : null,
    ultimoMes,
    ganhoNum,
    agora: { oleo: k.agora, agua: k.agua[N - 1], horas: h[N - 1], mes: ultimoMes },
    situacao: serie.poco.situacao ? titulo(serie.poco.situacao) : '',
    metodoTxt: serie.poco.metodo_elevacao ? titulo(serie.poco.metodo_elevacao) : '',
  };
}

export function useFichaANP(nome: string) {
  const serie = useQuery(seriePocoQuery(nome));
  // curva "se nada fosse feito" de cada restauração (mesma query e cache de Resultados)
  const refs = serie.data ? refsDeCurva(serie.data) : [];
  const curvas = useQueries({ queries: refs.map((ref) => producaoPocoQuery(nome, ref)) });
  const curvasAntes: CurvasAntes = {};
  refs.forEach((ref, i) => {
    const q = curvas[i];
    if (q.data) {
      const c = Object.fromEntries(q.data.items.filter((x) => x.esperado != null).map((x) => [mes(x.periodo), x.esperado!]));
      curvasAntes[ref] = Object.keys(c).length ? c : null;
    } else if (q.isError) curvasAntes[ref] = null;
  });
  return {
    serie,
    curvasAntes,
    carregando: serie.isLoading,
    erro: serie.error && !serie.data ? serie.error : null,
    atualizadoEm: serie.dataUpdatedAt || Infinity,
    atualizando: serie.isFetching,
    falhou: serie.isError,
  };
}
