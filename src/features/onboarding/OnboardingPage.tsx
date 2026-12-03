import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { origemANP } from "../../data/anpCache";
import { carregarRankingANP } from "../../data/anpRanking";
import {
  OPERADORAS_SUGERIDAS,
  definirOperadora,
  preCarregarANP,
  mesCurto,
  useBuscaOperadoras,
  useIntervencoesOperadora,
  useOperadora,
  useResumoOperadora,
} from "../../data/anp";

/* Paleta Revantis: Red #C9202D, Carbon #202020, Steel #686B6E, Concrete #C7C9CB, Clay #EDEFF1, Mineral White #F7F7F7 */
const RED = "#C9202D",
  CARBON = "#202020",
  STEEL = "#686B6E",
  CONCRETE = "#C7C9CB",
  CLAY = "#EDEFF1",
  MINERAL = "#F7F7F7";
const FONT =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Helvetica Neue', sans-serif";

const css = `
body{margin:0;font-family:${FONT};-webkit-font-smoothing:antialiased;background:${MINERAL}}
.ob,.ob *{box-sizing:border-box}
.ob button{font-family:inherit}
.ob-op:hover{background:${MINERAL}}
.ob-op[aria-checked=true]{background:rgba(201,32,45,0.06);box-shadow:inset 3px 0 0 ${RED}}
.ob-q:focus{outline:none;border-color:${CARBON}}
.ob-cta:hover{background:#B01B27}
.ob-sec:hover{background:${CLAY}}
.ob-fade{animation:obIn .35s ease-out both}
@keyframes obIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes obBar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes obSpin{to{transform:rotate(360deg)}}
@keyframes obMsg{0%{opacity:0;transform:translateY(4px)}12%,88%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){.ob-fade{animation:none}.ob-msg{animation:none!important}}
@media (max-width:1023.98px){
.ob-colunas{grid-template-columns:minmax(0,1fr)!important}
.ob-niveis{grid-template-columns:minmax(0,1fr)!important}
.ob-abrindo-grade{grid-template-columns:minmax(0,420px)!important;justify-items:center;gap:28px!important}
}
@media (max-width:767.98px){
.ob-topo{padding:12px 16px!important}
.ob-topo-slogan{display:none!important}
.ob-main{padding:16px 16px 24px!important}
.ob-main h1{font-size:24px!important}
.ob-abrindo{padding:24px 16px!important}
.ob-abrindo-halo{width:220px!important;height:220px!important}
.ob-abrindo-arte{width:220px!important}
}
`;
// Função para exibir a marca da empresa
export function Marca({ size = 24 }: { size?: number }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size / 3 + "px",
        color: CARBON,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.5 3h5v18h-5z" fill={CARBON}></path>
        <path d="M11 13.2h4.6L21 21h-5.4z" fill={CARBON}></path>
        <path
          d="M8.5 3h5a5.1 5.1 0 0 1 0 10.2h-5v-3.7h4.6a1.4 1.4 0 0 0 0-2.8H8.5z"
          fill={RED}
        ></path>
      </svg>
      <span
        style={{
          fontSize: size * 0.85 + "px",
          fontWeight: 800,
          letterSpacing: "-0.04em",
          lineHeight: 1,
        }}
      >
        {"revantis"}
        <span style={{ color: RED }}>{"."}</span>
      </span>
    </span>
  );
}

function LinhaOperadora({
  nome,
  on,
  pick,
}: {
  nome: string;
  on: boolean;
  pick: () => void;
}) {
  const r = useResumoOperadora(nome, false);
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      className="ob-op"
      onClick={pick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "10px 12px",
        border: 0,
        borderRadius: "10px",
        background: "transparent",
        textAlign: "left",
        cursor: "pointer",
        color: CARBON,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          flex: "0 0 18px",
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          border: on ? "5px solid " + RED : "1.5px solid " + CONCRETE,
          background: "#FFFFFF",
        }}
      ></span>
      <span
        style={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          gap: "2px",
        }}
      >
        <b style={{ fontSize: "14px", fontWeight: 600 }}>{nome}</b>
        <span style={{ fontSize: "12px", color: STEEL }}>
          {r.data
            ? r.data.bacia
              ? "Bacia " + r.data.bacia + " · " + r.data.estado
              : r.data.estado || "—"
            : r.isError
              ? "sem resposta da ANP"
              : "consultando a ANP…"}
        </span>
      </span>
      <span style={{ fontSize: "12px", color: STEEL, whiteSpace: "nowrap" }}>
        <b style={{ fontSize: "14px", fontWeight: 600, color: CARBON }}>
          {r.data ? r.data.pocos.toLocaleString("pt-BR") : "…"}
        </b>
        {" produtores"}
      </span>
    </button>
  );
}

const NIVEIS = [
  {
    n: 1,
    tag: "disponível agora",
    t: "Explorar meus ativos",
    d: "Usar só a base pública da ANP. Nenhum arquivo, nenhuma conexão.",
    ganho: "mapa, ranking histórico e assistente sobre a base pública",
    on: true,
  },
  {
    n: 2,
    tag: "importar arquivos",
    t: "Importar dados da empresa",
    d: "Arraste BMP, testes de produção, planilhas de custo e ordens de serviço que vocês já produzem.",
    ganho: "triagem com testes e custos reais",
    on: false,
  },
  {
    n: 3,
    tag: "somente leitura",
    t: "Conectar sistemas industriais",
    d: "SCADA, historiador ou software de produção via OPC UA ou API. Nunca enviamos comandos.",
    ganho: "sinais em tempo real e diagnóstico",
    on: false,
  },
];

const MSG_MS = 1800;
/** Enquanto o resumo da operadora não chega: mensagens que se revezam dizendo o que está sendo consultado. */
function CarregandoResumo({ op }: { op: string }) {
  const msgs = [
    "Consultando a ANP sobre a " + op + "…",
    "Lendo a produção mensal de cada campo…",
    "Contando os poços com produção no último mês…",
    "Somando os poços produtores do ano…",
    "Buscando as intervenções registradas…",
    "Conferindo o último mês publicado…",
  ];
  const [k, setK] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setK((x) => x + 1), MSG_MS);
    return () => clearInterval(t);
  }, []);
  const msg = msgs[k % msgs.length];
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: "150px",
        borderRadius: "12px",
        background: MINERAL,
        border: "1px solid " + CLAY,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "14px",
        padding: "20px",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: "22px",
          height: "22px",
          borderRadius: "50%",
          border: "2.5px solid " + CLAY,
          borderTopColor: RED,
          animation: "obSpin .8s linear infinite",
        }}
      ></span>
      <span
        key={k}
        className="ob-msg"
        style={{
          fontSize: "13.5px",
          fontWeight: 600,
          color: CARBON,
          textAlign: "center",
          animation: "obMsg " + MSG_MS + "ms ease-in-out both",
        }}
      >
        {msg}
      </span>
      <span style={{ fontSize: "12px", color: STEEL, textAlign: "center" }}>
        {"A primeira consulta leva alguns segundos; depois fica guardada."}
      </span>
    </div>
  );
}

const rotulo = {
  fontSize: "11px",
  fontWeight: 600,
  letterSpacing: "0.6px",
  textTransform: "uppercase" as const,
  color: STEEL,
};

export default function OnboardingPage() {
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const op = useOperadora();
  const busca = useBuscaOperadoras(q);
  const termo = q.trim();
  const sugeridas = OPERADORAS_SUGERIDAS.slice(0, 3);
  const lista = (
    termo.length >= 2
      ? busca.data || []
      : sugeridas.includes(op)
        ? sugeridas
        : [op, ...sugeridas.slice(0, 2)]
  ).slice(0, 3);
  const resumo = useResumoOperadora(op, true);
  const r = resumo.data;
  const ints = useIntervencoesOperadora(op).data;
  const mesR = r?.ultimoMes ? mesCurto(r.ultimoMes) : "…";
  const qc = useQueryClient();
  const origem = origemANP({
    temDado: !!r,
    atualizadoEm: resumo.dataUpdatedAt,
    atualizando: resumo.isFetching,
    falhou: resumo.isError,
  });
  // Começa a buscar cronograma e casos da operadora já nesta tela, sem esperar o clique.
  useEffect(() => {
    preCarregarANP(qc, op);
    carregarRankingANP(qc, op, false).catch(() => {});
  }, [qc, op]);
  const abrir = () => {
    preCarregarANP(qc, op);
    nav("/abrindo", { state: { op } });
  };

  return (
    <div
      className="ob"
      style={{
        minHeight: "100vh",
        background: MINERAL,
        color: CARBON,
        fontFamily: FONT,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <style>{css}</style>
      <header
        className="ob-topo"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 40px",
          borderBottom: "1px solid " + CLAY,
          background: "#FFFFFF",
        }}
      >
        <Marca size={24} />
        <span
          className="ob-topo-slogan"
          style={{ ...rotulo, letterSpacing: "2.2px" }}
        >
          {"Inteligência para campos maduros"}
        </span>
      </header>
      <main
        className="ob-fade ob-main"
        style={{
          flex: 1,
          width: "100%",
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "22px 40px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <span style={rotulo}>{"Configuração inicial"}</span>
          <h1
            style={{
              margin: 0,
              fontSize: "28px",
              fontWeight: 700,
              letterSpacing: "-0.6px",
              lineHeight: 1.15,
            }}
          >
            {"Comece pelos poços que você já tem"}
          </h1>
          <span
            aria-hidden="true"
            style={{
              width: "32px",
              height: "3px",
              borderRadius: "2px",
              background: RED,
            }}
          ></span>
          <p
            style={{
              margin: "4px 0 0",
              fontSize: "14px",
              color: STEEL,
              lineHeight: 1.5,
            }}
          >
            {
              "Montamos o prontuário de cada poço com a base pública da ANP: sem planilhas, sem integração, antes de qualquer contrato."
            }
          </p>
        </div>

        <div
          className="ob-colunas"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 1fr)",
            gap: "16px",
          }}
        >
          <section
            aria-label="Operadora"
            style={{
              background: "#FFFFFF",
              borderRadius: "14px",
              border: "1px solid " + CLAY,
              padding: "18px 22px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 600 }}>
              {"Qual é a sua operadora?"}
            </h2>
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                fontSize: "12px",
                color: STEEL,
              }}
            >
              {"Buscar na base de operadores da ANP"}
              <span style={{ position: "relative", display: "block" }}>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke={STEEL}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                  }}
                >
                  <circle cx="7" cy="7" r="4.5"></circle>
                  <path d="M10.5 10.5 14 14"></path>
                </svg>
                <input
                  className="ob-q"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Ex.: 3R, Origem, Seacrest, Petrobras"
                  style={{
                    width: "100%",
                    height: "40px",
                    padding: "0 12px 0 34px",
                    border: "1px solid " + CONCRETE,
                    borderRadius: "10px",
                    fontSize: "14px",
                    color: CARBON,
                    background: MINERAL,
                    fontFamily: "inherit",
                  }}
                />
              </span>
            </label>
            <div
              role="radiogroup"
              aria-label="Operadoras encontradas"
              style={{ display: "flex", flexDirection: "column", gap: "2px" }}
            >
              {termo.length >= 2 && busca.isLoading ? (
                <span
                  style={{
                    padding: "14px 12px",
                    fontSize: "13px",
                    color: STEEL,
                  }}
                >
                  {"Buscando na base de operadores da ANP…"}
                </span>
              ) : null}
              {lista.map((nome) => (
                <LinhaOperadora
                  key={nome}
                  nome={nome}
                  on={nome === op}
                  pick={() => definirOperadora(nome)}
                />
              ))}
              {termo.length >= 2 && busca.isSuccess && lista.length === 0 ? (
                <span
                  style={{
                    padding: "14px 12px",
                    fontSize: "13px",
                    color: STEEL,
                  }}
                >
                  {"Nenhuma operadora encontrada na ANP."}
                </span>
              ) : null}
              {busca.isError ? (
                <span
                  style={{ padding: "14px 12px", fontSize: "13px", color: RED }}
                >
                  {"Não foi possível consultar a ANP agora."}
                </span>
              ) : null}
            </div>
            <span
              style={{
                fontSize: "12px",
                color: STEEL,
                lineHeight: 1.5,
                borderTop: "1px solid " + CLAY,
                paddingTop: "10px",
              }}
            >
              {
                "Selecionar uma operadora em modo público não dá acesso a nenhum dado privado. Importações e conexões exigem autorização da empresa."
              }
            </span>
          </section>

          <section
            aria-label="O que já sabemos sem integração"
            style={{
              background: "#FFFFFF",
              borderRadius: "14px",
              border: "1px solid " + CLAY,
              padding: "18px 22px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "8px",
                flexWrap: "wrap",
              }}
            >
              <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 600 }}>
                {"O que já sabemos sem integração"}
              </h2>
              <span style={{ display: "inline-flex", alignItems: "center" }}>
                <span
                  title={origem.dica}
                  style={{
                    height: "22px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "0 9px",
                    borderRadius: "999px",
                    background: CLAY,
                    color: CARBON,
                    fontSize: "11.5px",
                    fontWeight: 600,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: origem.cor,
                    }}
                  ></span>
                  {origem.txt}
                </span>
              </span>
            </div>
            {!r && !resumo.isError ? (
              <CarregandoResumo key={op} op={op} />
            ) : (
              <div
                key={op}
                className="ob-fade"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1px",
                  background: CLAY,
                  borderRadius: "12px",
                  overflow: "hidden",
                }}
              >
                {[
                  [
                    r ? r.campos + (r.camposMais ? "+" : "") : "…",
                    "campos produzindo em " + mesR,
                  ],
                  [
                    r
                      ? r.produzindo.toLocaleString("pt-BR") +
                        (r.camposMais ? "+" : "")
                      : "…",
                    "poços com produção em " + mesR,
                  ],
                  [
                    r ? r.pocos.toLocaleString("pt-BR") : "…",
                    "poços produtores em " + (r?.ultimoMes || "").slice(0, 4),
                  ],
                  [
                    ints
                      ? ints.total.toLocaleString("pt-BR") +
                        (ints.parcial ? "+" : "")
                      : "…",
                    "intervenções registradas",
                  ],
                ].map(([n, l]) => (
                  <div
                    key={l}
                    style={{
                      background: "#FFFFFF",
                      padding: "10px 16px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "2px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "26px",
                        fontWeight: 700,
                        letterSpacing: "-0.6px",
                        lineHeight: 1.1,
                        color: r ? CARBON : CONCRETE,
                      }}
                    >
                      {n}
                    </span>
                    <span style={{ fontSize: "12px", color: STEEL }}>{l}</span>
                  </div>
                ))}
              </div>
            )}
            {resumo.isError && !r ? (
              <span style={{ fontSize: "12.5px", color: RED }}>
                {
                  "Não foi possível consultar a ANP agora. Tente de novo em instantes."
                }
              </span>
            ) : null}
            {r ? (
              <p
                style={{
                  margin: 0,
                  fontSize: "12.5px",
                  color: STEEL,
                  lineHeight: 1.55,
                }}
              >
                {"Último mês publicado: "}
                <b style={{ color: CARBON }}>
                  {r?.ultimoMes
                    ? mesCurto(r.ultimoMes).replace("/", "/20")
                    : "…"}
                </b>
                {". A base é mensal e chega com defasagem: serve para dizer "}
                <i>{"onde investigar"}</i>
                {", não o estado do poço hoje."}
              </p>
            ) : null}
          </section>
        </div>

        <section
          aria-label="Como deseja começar"
          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 600 }}>
              {"Como deseja começar?"}
            </h2>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <button
                type="button"
                className="ob-sec"
                onClick={() => nav("/ranking")}
                style={{
                  height: "44px",
                  padding: "0 20px",
                  border: "1px solid " + CONCRETE,
                  borderRadius: "10px",
                  background: "#FFFFFF",
                  color: CARBON,
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {"Configurar depois"}
              </button>
              <button
                type="button"
                className="ob-cta"
                onClick={abrir}
                style={{
                  height: "44px",
                  padding: "0 22px",
                  border: 0,
                  borderRadius: "10px",
                  background: RED,
                  color: "#FFFFFF",
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow: "0 2px 8px rgba(201,32,45,0.28)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                {"Abrir meus campos"}
                <span aria-hidden="true">{"→"}</span>
              </button>
            </div>
          </div>
          <div
            className="ob-niveis"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "12px",
            }}
          >
            {NIVEIS.map((nv) => (
              <div
                key={nv.n}
                aria-disabled={!nv.on}
                style={{
                  position: "relative",
                  background: "#FFFFFF",
                  borderRadius: "14px",
                  border: nv.on ? "1.5px solid " + RED : "1px solid " + CLAY,
                  padding: "16px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  opacity: nv.on ? 1 : 0.72,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                  }}
                >
                  <span style={{ fontSize: "11.5px", color: STEEL }}>
                    {"Nível " + nv.n + " · " + nv.tag}
                  </span>
                  {nv.on ? (
                    <span
                      aria-label="Selecionado"
                      style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "5px",
                        background: RED,
                        color: "#FFFFFF",
                        fontSize: "12px",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {"✓"}
                    </span>
                  ) : (
                    <span
                      style={{
                        height: "20px",
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "0 8px",
                        borderRadius: "999px",
                        background: CARBON,
                        color: "#FFFFFF",
                        fontSize: "10.5px",
                        fontWeight: 700,
                        letterSpacing: "0.6px",
                        textTransform: "uppercase",
                      }}
                    >
                      {"Em breve"}
                    </span>
                  )}
                </div>
                <b
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                    color: nv.on ? CARBON : STEEL,
                  }}
                >
                  {nv.t}
                </b>
                <span
                  style={{
                    fontSize: "12.5px",
                    color: STEEL,
                    lineHeight: 1.5,
                    flex: 1,
                  }}
                >
                  {nv.d}
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    color: STEEL,
                    borderTop: "1px solid " + CLAY,
                    paddingTop: "8px",
                  }}
                >
                  {"Você ganha: "}
                  <span style={{ color: nv.on ? CARBON : STEEL }}>
                    {nv.ganho}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

const PASSOS = [
  "Lendo a produção mensal da ANP",
  "Montando o prontuário de cada poço",
  "Comparando cada poço com a própria curva",
  "Estimando o ganho de cada intervenção",
  "Ordenando a fila de prioridade",
];
const PASSO_MS = 620;

export function AbrindoPage() {
  const nav = useNavigate();
  const op = useOperadora();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= PASSOS.length) {
      const t = setTimeout(() => nav("/ranking", { replace: true }), 380);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setI(i + 1), PASSO_MS);
    return () => clearTimeout(t);
  }, [i, nav]);
  const total = PASSOS.length * PASSO_MS;

  return (
    <div
      className="ob ob-abrindo"
      role="status"
      aria-live="polite"
      style={{
        minHeight: "100vh",
        background: MINERAL,
        color: CARBON,
        fontFamily: FONT,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
      }}
    >
      <style>{css}</style>
      <div
        className="ob-fade ob-abrindo-grade"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 340px) minmax(0, 420px)",
          alignItems: "center",
          gap: "56px",
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            aria-hidden="true"
            className="ob-abrindo-halo"
            style={{
              position: "absolute",
              width: "300px",
              height: "300px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, #FFFFFF 0%, " + MINERAL + " 70%)",
            }}
          ></div>
          <img
            src="/blob/2256229da96d3c01bf5a220043fe3ca6.webp"
            alt=""
            draggable={false}
            className="ob-abrindo-arte"
            style={{ position: "relative", width: "300px", height: "auto" }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <Marca size={44} />
          <span style={{ ...rotulo, letterSpacing: "3px", fontSize: "12px" }}>
            {"Inteligência para campos maduros"}
          </span>
          <div
            style={{
              position: "relative",
              height: "3px",
              borderRadius: "2px",
              background: CLAY,
              overflow: "hidden",
            }}
          >
            <span
              style={{
                position: "absolute",
                inset: 0,
                background: RED,
                transformOrigin: "left",
                animation: "obBar " + total + "ms linear both",
              }}
            ></span>
          </div>
          <ol
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "9px",
            }}
          >
            {PASSOS.map((p, k) => {
              const feito = k < i,
                agora = k === i;
              return (
                <li
                  key={p}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontSize: "13.5px",
                    color: feito || agora ? CARBON : CONCRETE,
                    fontWeight: agora ? 600 : 400,
                    transition: "color .2s",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      flex: "0 0 16px",
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: feito ? CARBON : "transparent",
                      border: feito
                        ? 0
                        : agora
                          ? "2px solid " + RED
                          : "1.5px solid " + CONCRETE,
                      borderTopColor: agora ? "transparent" : undefined,
                      animation: agora ? "obSpin .8s linear infinite" : "none",
                      color: "#FFFFFF",
                      fontSize: "10px",
                      fontWeight: 700,
                    }}
                  >
                    {feito ? "✓" : ""}
                  </span>
                  {k === 0 ? p + " · " + op : p}
                </li>
              );
            })}
          </ol>
          <span
            style={{
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "-0.4px",
              lineHeight: 1.2,
              marginTop: "6px",
            }}
          >
            {"Novas oportunidades."}
            <br />
            {"Nos mesmos campos."}
          </span>
        </div>
      </div>
    </div>
  );
}
