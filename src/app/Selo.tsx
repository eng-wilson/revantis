import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import '../styles/selos.css';

/**
 * Selos de transparência, os mesmos do protótipo no canvas.
 *
 * - IA (roxo, ✦): número que vem do modelo de triagem.
 * - Cálculo (branco, ƒ): regra fixa, explicada no balão "Como calculamos".
 * - Simulação (âmbar tracejado): dado de exemplo, com "Nesta demonstração" e "Na versão real".
 *
 * O balão abre ao passar o mouse, ao focar o selo (Tab) ou ao tocar nele.
 */

type Tipo = 'ia' | 'calc' | 'sim';

type Def = {
  tipo: Tipo;
  titulo: string;
  entrada?: string;
  saida?: string;
  texto?: ReactNode;
  formulas?: string[];
  demo?: string;
  real?: string;
  nota?: string;
};

const ENTRADA_MODELO =
  'produção mensal da ANP, curva de declínio do próprio poço, poços semelhantes e histórico de intervenções.';
const NOTA_IA = 'Nesta demonstração os números são de exemplo; na entrega, vêm da saída do modelo.';

const SELOS = {
  // IA
  iaFila: {
    tipo: 'ia', titulo: 'Ordem da fila e potencial', entrada: ENTRADA_MODELO,
    saida: 'ganho de produção estimado e prioridade de cada poço; a fila mostra os poços do maior para o menor.',
  },
  iaGanho: {
    tipo: 'ia', titulo: 'Como a IA estima o ganho', entrada: ENTRADA_MODELO,
    saida: 'quanto óleo o poço volta a produzir se a causa for resolvida, com a faixa provável do cenário pessimista ao otimista.',
  },
  iaPosicao: {
    tipo: 'ia', titulo: 'Posição na fila e ganho', entrada: ENTRADA_MODELO,
    saida: 'ganho estimado para este poço, com faixa provável, e a posição dele na fila de prioridade.',
  },
  iaGanhoEsperado: {
    tipo: 'ia', titulo: 'Ganho esperado', entrada: ENTRADA_MODELO,
    saida: 'ganho estimado pelo modelo para este poço, o mesmo do ranking.',
  },
  iaResultado: {
    tipo: 'ia', titulo: 'Resultado esperado da intervenção', entrada: ENTRADA_MODELO,
    saida: 'ganho de produção, óleo a mais em 12 meses, chance de sucesso, prazo para se pagar e saldo em 12 meses da intervenção escolhida.',
  },

  // Cálculo
  calcFila: {
    tipo: 'calc', titulo: 'Como montamos a fila',
    texto: 'Entram os poços produtores da operadora cuja curva de Arps do backend tem ajuste bom, fraco ou sem declínio (deixamos de fora histórico curto e poços sem produção), que a curva espera ao menos 3 bbl/dia no último mês publicado e que produzem menos de 80% disso. A fila mostra os 12 com maior ganho potencial, do maior para o menor.',
    formulas: ['entra se óleo no último mês < 80% da curva', 'ordem = ganho potencial'],
  },
  calcGanho: {
    tipo: 'calc', titulo: 'Como calculamos o ganho potencial',
    texto: 'O backend ajusta uma curva de declínio de Arps (exponencial, hiperbólica ou plana) à produção mensal do poço na ANP. O ganho é quanto a curva espera no último mês publicado menos o que o poço produziu. A faixa depende da qualidade do ajuste: ±15% se boa, ±25% se sem declínio, ±35% se fraca.',
    formulas: ['ganho = curva no último mês − óleo no último mês', 'faixa = ganho × (1 ± incerteza do ajuste)'],
  },
  calcMotivo: {
    tipo: 'calc', titulo: 'Como calculamos o motivo',
    texto: (
      <>
        Comparamos a última produção mensal da ANP com a curva de Arps do próprio poço. Se a ANP marca o poço como
        fechado, o motivo é <i>produção interrompida</i>; se produz abaixo da curva, <i>produção abaixo da curva</i>.
        Depois olhamos 6 poços do mesmo campo com produção parecida: se metade ou mais também caiu 15% ou mais em 6 meses, o
        motivo vira <i>queda também nos vizinhos</i>, sinal de problema no reservatório e não no poço.
      </>
    ),
    formulas: ['desvio = (produção real − curva) ÷ curva'],
  },
  calcCurva: {
    tipo: 'calc', titulo: 'Como calculamos a curva',
    texto: 'Linha cheia: produção mensal de óleo declarada à ANP nos últimos 12 meses. Linha tracejada: curva de declínio de Arps calculada pelo backend para o poço (exponencial, hiperbólica ou plana). A distância entre as duas é a produção que está faltando.',
    formulas: ['exponencial: q(t) = qᵢ · e^(−Dᵢ·t)', 'hiperbólica: q(t) = qᵢ ÷ (1 + b·Dᵢ·t)^(1/b)'],
  },
  calcProxPasso: {
    tipo: 'calc', titulo: 'Como escolhemos o próximo passo',
    texto: 'Regra fixa a partir do motivo: se os poços semelhantes caíram junto, a sugestão é avaliar o reservatório antes de intervir no poço. Caso contrário, investigar a causa da parada ou da queda na ficha do poço.',
  },
  calcArps: {
    tipo: 'calc', titulo: 'Como calculamos a curva de Arps',
    texto: 'É o declínio esperado do poço, ajustado pelo backend à produção mensal da ANP: exponencial, hiperbólica ou plana, conforme o que melhor descreve o histórico. A legenda do gráfico mostra o modelo, o declínio anual e os meses do ajuste. A diferença no topo é a produção real menos a curva no último mês.',
    formulas: ['exponencial: q(t) = qᵢ · e^(−Dᵢ·t)', 'hiperbólica: q(t) = qᵢ ÷ (1 + b·Dᵢ·t)^(1/b)', 'diferença = real ÷ curva − 1'],
  },
  calcResultado: {
    tipo: 'calc', titulo: 'Como calculamos o resultado',
    texto: 'Ganho: ganho se der certo × chance de sucesso. Óleo em 12 meses: produção recuperada mês a mês, com declínio de 19,5% ao ano e zero nos dias de sonda, × chance. Saldo: óleo × preço do barril (premissa US$ 70) − custo da intervenção. Se paga em: mês em que o saldo acumulado passa de zero.',
    formulas: ['saldo = Σ (óleo do mês × chance × US$ 70) − custo'],
  },
  calcSucesso: {
    tipo: 'calc', titulo: 'Como calculamos a taxa de sucesso',
    texto: 'Tudo sai da produção mensal da ANP. Uma restauração conta como resolvida se a média de óleo nos 3 meses depois da sonda chega a pelo menos 90% da curva "se nada fosse feito": a curva de Arps que o backend ajusta só com os meses antes da sonda (/pocos/{nome}/serie?ref=), nos mesmos meses. Quando já há 6 meses publicados, a média dos 6 também precisa chegar a 90%. Sem curva (histórico curto), vale a média dos meses com produção entre 4 e 12 meses antes. Ganho é a média depois menos a média dos 3 meses antes. Volta à sonda é outra restauração no mesmo poço em até 12 meses. Só entram serviços com pelo menos 2 meses de produção depois.',
    formulas: ['resolveu = 3 meses ≥ 90% e 6 meses ≥ 90% da curva antes da sonda', 'ganho = óleo depois − óleo antes', 'taxa = resolvidas ÷ avaliadas'],
  },
  calcEvento: {
    tipo: 'calc', titulo: 'Como avaliamos a intervenção',
    texto: 'Comparamos o óleo médio 3 e 6 meses depois da sonda com a curva de Arps que o backend ajusta só com os meses antes dela (/pocos/{nome}/serie?ref=), a produção "se nada fosse feito". Resolveu quando chega a 90% da curva em 3 meses e, se já houver 6 meses publicados, também na média dos 6. Mês sem registro na ANP conta como zero, e a janela para na sonda seguinte. O delta é a diferença para a média dos 3 meses antes da sonda.',
    formulas: ['resolveu = 3 meses ≥ 90% e 6 meses ≥ 90% da curva antes da sonda', 'delta = óleo depois − óleo antes', 'barris = delta × 30,4 dias × meses'],
  },
  calcCusto: {
    tipo: 'calc', titulo: 'Como calculamos o custo recuperado',
    texto: 'A ANP registra os dias de sonda, mas não o custo. Usamos uma premissa de US$ 11 mil por dia de sonda e US$ 70 por barril. A receita soma, mês a mês depois do serviço, o óleo acima do nível de antes da sonda. Se pagou quando a receita passa do custo; se não pagou em 12 meses, conta como não pagou.',
    formulas: ['custo = dias de sonda × US$ 11 mil', 'receita = Σ (óleo − óleo antes) × 30,4 dias × US$ 70', 'recuperado = receita ÷ custo'],
  },

  // Simulação
  simAssistente: {
    tipo: 'sim', titulo: 'Assistente',
    demo: 'respostas prontas, escolhidas por palavras-chave da pergunta.',
    real: 'um modelo de linguagem que consulta os dados do poço e cita as fontes.',
  },
  simCenario: {
    tipo: 'sim', titulo: 'Cenário da intervenção',
    demo: 'a curva projetada usa ganho, chance e dias de sonda de uma base de casos fictícia.',
    real: 'medianas das intervenções do mesmo tipo nos relatórios da operadora.',
  },
  simScada: {
    tipo: 'sim', titulo: 'Leituras de SCADA',
    demo: 'nível do fluido, enchimento da bomba e corrente do motor são valores de exemplo.',
    real: 'leituras do SCADA da operadora a cada 15 minutos, depois da integração.',
  },
  simOpcoes: {
    tipo: 'sim', titulo: 'Opções de intervenção',
    demo: 'ganho, chance, custo e dias de sonda vêm de uma base de casos fictícia.',
    real: 'medianas das intervenções do mesmo tipo nos relatórios da operadora.',
    nota: 'O cálculo de payback e saldo é real; só as entradas são de exemplo.',
  },
  simCarteira: {
    tipo: 'sim', titulo: 'Carteira de intervenções',
    demo: 'poços, etapas, prazos e próximas ações são de exemplo.',
    real: 'integração com o sistema de ordens de serviço da operadora. O ganho de cada poço vem do modelo de triagem.',
  },
  simProgresso: {
    tipo: 'sim', titulo: 'Progresso da intervenção',
    demo: 'etapas, datas e documentos são de exemplo.',
    real: 'histórico de cada etapa registrado pela equipe.',
  },
  simCasos: {
    tipo: 'sim', titulo: 'Casos parecidos',
    demo: 'taxa de sucesso e custo calculados sobre uma base fictícia.',
    real: 'intervenções do mesmo tipo nos relatórios da operadora.',
  },
  simHipoteses: {
    tipo: 'sim', titulo: 'Hipóteses',
    demo: 'hipóteses escritas para a demonstração.',
    real: 'registradas pela engenharia durante a investigação.',
  },
  simEtapas: {
    tipo: 'sim', titulo: 'Etapas do serviço',
    demo: 'andamento, custos e ocorrências são de exemplo.',
    real: 'boletins diários da sonda e da prestadora.',
  },
  simPos: {
    tipo: 'sim', titulo: 'Desempenho pós-intervenção',
    demo: 'a curva observada foi gerada para a demonstração.',
    real: 'produção medida depois da partida (teste de produção e ANP).',
  },
  simPendencias: {
    tipo: 'sim', titulo: 'Pendências e dependências',
    demo: 'listas de exemplo; marcar uma pendência só muda a tela.',
    real: 'tarefas e aprovações do fluxo da operadora.',
  },
  simSondas: {
    tipo: 'sim', titulo: 'Cronograma de sondas',
    demo: 'frota e programação de exemplo.',
    real: 'programação de sondas da operadora.',
  },
  simExemplo: {
    tipo: 'sim', titulo: 'Dados de exemplo',
    demo: 'leituras, histórico e intervenções vêm do POÇO-B-036, o único poço com ficha completa na demonstração. A ilustração mostra o método de elevação do poço.',
    real: 'cada poço traz a própria série da ANP, as leituras SCADA e o histórico de intervenções da operadora.',
  },
  simBase: {
    tipo: 'sim', titulo: 'Base histórica',
    demo: 'as intervenções e os resultados desta tela são fictícios.',
    real: 'relatórios de intervenção da operadora cruzados com a produção da ANP.',
  },
  simLicao: {
    tipo: 'sim', titulo: 'Lição do caso',
    demo: 'texto escrito para a demonstração.',
    real: 'lição registrada pela engenharia ao encerrar o caso.',
  },
  simOperadora: {
    tipo: 'sim', titulo: 'Operadoras e números de exemplo',
    demo: 'operadoras, campos e contagens são fictícios, no formato do cadastro público da ANP.',
    real: 'cadastro de operadores e produção mensal por poço publicados pela ANP.',
  },
  simConfianca: {
    tipo: 'sim', titulo: 'Confiança do ranking',
    demo: 'correlação e erro são valores de exemplo.',
    real: 'teste retroativo do modelo: ganho previsto contra o ganho real 3 meses depois da intervenção.',
  },
} satisfies Record<string, Def>;

export type SeloId = keyof typeof SELOS;

const NOME: Record<Tipo, string> = { ia: 'IA', calc: 'Cálculo', sim: 'Simulação' };

function Icone({ tipo }: { tipo: Tipo }) {
  if (tipo === 'calc') {
    return (
      <span aria-hidden="true" className="rv-fx">
        ƒ
      </span>
    );
  }
  if (tipo === 'ia') {
    return (
      <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" style={{ marginRight: 3 }}>
        <path d="M8 1l1.7 4.6L14 7.3l-4.3 1.7L8 13.6 6.3 9 2 7.3l4.3-1.7z" />
      </svg>
    );
  }
  return null;
}

const LARGURA = 288;
const MARGEM = 8;

/**
 * O balão vai para o <body> (portal) com position:fixed. Assim nenhum cartão com
 * overflow:hidden, transform ou backdrop-filter corta o balão. Abre embaixo do selo e
 * sobe quando falta espaço; fica sempre dentro da janela.
 */
export function Selo({ id }: { id: SeloId }) {
  const d: Def = SELOS[id];
  const ref = useRef<HTMLSpanElement>(null);
  const popRef = useRef<HTMLSpanElement>(null);
  const [aberto, setAberto] = useState(false);
  const [lugar, setLugar] = useState<{ top: number; left: number } | null>(null);

  const posicionar = () => {
    if (!ref.current || !popRef.current) return;
    const a = ref.current.getBoundingClientRect();
    const h = popRef.current.offsetHeight;
    const left = Math.min(Math.max(MARGEM, a.left), window.innerWidth - Math.min(LARGURA, window.innerWidth - 2 * MARGEM) - MARGEM);
    const cabeEmbaixo = a.bottom + 6 + h <= window.innerHeight - MARGEM;
    const top = cabeEmbaixo ? a.bottom + 6 : Math.max(MARGEM, a.top - 6 - h);
    setLugar({ top, left });
  };

  // Mede o balão já renderizado (invisível) e só então o mostra no lugar certo.
  useLayoutEffect(() => { if (aberto && !lugar) posicionar(); });

  // Com o balão aberto, rolar a página ou redimensionar a janela leva o balão junto com o selo.
  useEffect(() => {
    if (!aberto) return;
    window.addEventListener('scroll', posicionar, true);
    window.addEventListener('resize', posicionar);
    return () => {
      window.removeEventListener('scroll', posicionar, true);
      window.removeEventListener('resize', posicionar);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberto]);

  const abrir = () => { setLugar(null); setAberto(true); };
  const fechar = () => setAberto(false);

  // No toque, o foco abre o balão antes do clique: guarda se ele já estava aberto quando o
  // dedo encostou, para o segundo toque fechar. Com mouse, o hover já abriu e o clique não fecha.
  const abertoNoToque = useRef<boolean | null>(null);

  // Toque fora do selo e do balão fecha (no celular nem sempre há blur).
  useEffect(() => {
    if (!aberto) return;
    const fora = (e: PointerEvent) => {
      const alvo = e.target as Node;
      if (ref.current?.contains(alvo) || popRef.current?.contains(alvo)) return;
      setAberto(false);
    };
    document.addEventListener('pointerdown', fora);
    return () => document.removeEventListener('pointerdown', fora);
  }, [aberto]);

  return (
    <span
      ref={ref}
      className="rv-help"
      tabIndex={0}
      aria-label={NOME[d.tipo] + '. ' + d.titulo}
      onMouseEnter={abrir}
      onMouseLeave={fechar}
      onFocus={abrir}
      onBlur={fechar}
      onPointerDown={(e) => { abertoNoToque.current = e.pointerType === 'mouse' ? null : aberto; }}
      onClick={(e) => {
        // Dentro de botões e linhas clicáveis, o toque no selo não aciona o que está em volta.
        e.stopPropagation();
        e.preventDefault();
        if (abertoNoToque.current) fechar();
        else if (!aberto) abrir();
        abertoNoToque.current = null;
      }}
    >
      <span className={'rv-tg rv-tg-' + d.tipo}>
        <Icone tipo={d.tipo} />
        {NOME[d.tipo]}
        <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" style={{ marginLeft: 4, opacity: 0.85 }}>
          <circle cx="8" cy="8" r="6.5" />
          <path d="M8 7.2v4M8 4.8v.01" />
        </svg>
      </span>
      {aberto
        ? createPortal(
            <span
              ref={popRef}
              className="rv-pop"
              role="tooltip"
              style={{ top: lugar?.top ?? 0, left: lugar?.left ?? 0, visibility: lugar ? 'visible' : 'hidden' }}
            >
              <b>{d.titulo}</b>
              {d.entrada ? (<><span className="rv-k">Entrada</span>{d.entrada}</>) : null}
              {d.saida ? (<><span className="rv-k">Saída</span>{d.saida}</>) : null}
              {d.texto}
              {d.formulas?.map((f) => <span key={f} className="rv-f">{f}</span>)}
              {d.demo ? (<><span className="rv-k">Nesta demonstração</span>{d.demo}</>) : null}
              {d.real ? (<><span className="rv-k">Na versão real</span>{d.real}</>) : null}
              {d.nota ? <span className="rv-note">{d.nota}</span> : null}
              {d.tipo === 'ia' ? <span className="rv-note">{NOTA_IA}</span> : null}
            </span>,
            document.body,
          )
        : null}
    </span>
  );
}
