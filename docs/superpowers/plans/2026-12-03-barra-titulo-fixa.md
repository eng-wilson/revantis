# Barra de título com altura fixa no Fluxo: plano de implementação

> **Para agentes:** SUB-SKILL OBRIGATÓRIA: use superpowers:subagent-driven-development (recomendado) ou superpowers:executing-plans para executar este plano tarefa a tarefa. Os passos usam checkbox (`- [ ]`).

**Objetivo:** a barra de título ("INTELIGÊNCIA PARA CAMPOS MADUROS") tem a mesma altura em Ranking, Ficha, Acompanhamento e Resultados, e navegar pelo menu "Fluxo" deixa de mover a barra lateral e o conteúdo.

**Arquitetura:** um componente `BarraTitulo`, em `src/app/BarraTitulo.tsx`, com altura fixa (`box-sizing: border-box`) substitui as quatro cópias da barra escritas à mão em cada página. As páginas continuam montando a própria barra lateral; só a barra de título passa a ser compartilhada.

**Stack:** React 19, TypeScript 7, Vitest 5 (Node 22, `pnpm test`), `react-dom/server` para renderizar nos testes.

**Spec:** a seção Diagnóstico abaixo (medição de 03/12/2026 no app em `localhost:5173`) e a seção "Barra de título" do handoff (`handoff/Revantis — Handoff de desenvolvimento (React).md`, linhas 216-222).

## Diagnóstico

Cada página escreve a própria barra de título, com `min-height`/`height` diferentes e `box-sizing: content-box`. O padding de 8 px e a borda de 1 px se somam a essas alturas:

| Página | Arquivo | CSS da barra | Altura real |
|---|---|---|---|
| Ranking | `src/features/ranking/RankingPage.tsx:483` | `minHeight 20px; height 25px` | 42 px |
| Ficha | `src/features/well/WellPage.tsx:482` | `minHeight 20px; height 20px` | 37 px |
| Acompanhamento | `src/features/tracking/TrackingPage.tsx:380` | `minHeight 30px; height 18px` | 47 px |
| Resultados | `src/features/results/ResultsPage.tsx:79` | `minHeight 52px` | 69 px |

Com a barra variando, a barra lateral e todo o conteúdo descem de 5 a 32 px a cada troca de página. Todo o resto é idêntico nas quatro páginas, medido a partir da borda inferior da barra: largura da lateral (220), padding, logo (+14), "Fluxo" (+60), 1º link (+87) e recuo do conteúdo (20 24 24). A barra é a única causa.

## Decisão pendente: a altura

O handoff pede "altura mínima 36 px na prática (a tela 4 usa 52 px porque tem campo de busca; padronizar em 52 px)". Hoje nenhuma página tem ações nem busca na barra, só o slogan.

- **Recomendado: 36 px no total.** É a altura que o handoff chama de "na prática" e a mais próxima das três telas que já ficam entre 37 e 47 px. Resultados perde 33 px de faixa vazia.
- **Alternativa: 52 px no total**, como o handoff manda padronizar. Ranking e Ficha ganham uns 10-15 px de faixa vazia. O mapa do Ranking, que ocupa `100vh`, perde essa altura.

O valor fica numa constante só (`ALTURA_BARRA`). Trocar depois é uma linha.

## Restrições gerais

- Altura total da barra = `ALTURA_BARRA` px, com `box-sizing: border-box` e `flex: 0 0 auto` (não encolhe no container em coluna).
- Estilo visual inalterado. Container: `display: flex; align-items: center; gap: 12px; padding: 0 16px; border-bottom: 1px solid #E3E5E7; background: #F7F7F7`. Slogan: 10,5 px / 600, tracking 2,2 px, caixa alta, `#686B6E`, `white-space: nowrap`. Espaçador: `flex: 1 1 40px`.
- Sem `flex-wrap`: com a altura fixa, a barra não pode quebrar linha (`overflow: hidden`).
- O Onboarding (`OnboardingPage.tsx`) tem outro cabeçalho, de outro desenho. Fica fora.
- **Não fazer commit nem push.** O usuário revisa tudo localmente. Os passos de "commit" deste plano viram "conferir `git status`".

## Foco da revisão

1. Resultados perde 33 px no topo. Nada abaixo pode depender da altura antiga, como `top`/`sticky` fixos ou `calc(100vh - 69px)`. Verificação na Task 2.
2. Janela estreita ou zoom de 125-200%: o slogan não quebra linha nem estoura a barra. A altura continua fixa. Verificação na Task 2.
3. A Ficha usa `height: 100vh; minHeight: 640px`. O gráfico e o painel de eventos continuam cabendo sem rolagem nova a 1512×688. Verificação na Task 2.
4. A 1ª carga direta de cada rota (sem navegar pelo menu) mostra a barra na mesma altura. Verificação na Task 2.
5. Nenhuma página fica com a barra escrita à mão: uma cópia nova escrita depois voltaria a variar. Teste na Task 1.

---

### Task 1: componente `BarraTitulo`

**Arquivos:**
- Criar: `src/app/BarraTitulo.tsx`
- Teste: `src/app/BarraTitulo.test.tsx`

**Interfaces:**
- Produz: `export const ALTURA_BARRA = 36;` e `export function BarraTitulo(): JSX.Element`, sem props. Renderiza um `<div>` com o slogan "Inteligência para campos maduros" e o espaçador.

- [ ] **Passo 1: escrever os testes que falham** em `src/app/BarraTitulo.test.tsx`:
  - `barra tem altura fixa e não encolhe`: `renderToStaticMarkup(<BarraTitulo />)` contém `height:36px`, `box-sizing:border-box`, `flex:0 0 auto` e `overflow:hidden`, e não contém `min-height` nem `flex-wrap`.
  - `barra mostra o slogan`: o markup contém `Inteligência para campos maduros`.
  - `nenhuma página do Fluxo escreve a barra à mão`: para cada arquivo de `['src/features/ranking/RankingPage.tsx', 'src/features/well/WellPage.tsx', 'src/features/tracking/TrackingPage.tsx', 'src/features/results/ResultsPage.tsx']`, lido com `fs.readFileSync`, o texto não contém `Inteligência para campos maduros` e contém `<BarraTitulo />`. Este teste só passa depois da Task 2; nesta task ele fica vermelho, de propósito.
- [ ] **Passo 2: rodar `pnpm test`**: falha porque `./BarraTitulo` não existe.
- [ ] **Passo 3: implementar `BarraTitulo`** com os valores das Restrições gerais e `height: ALTURA_BARRA`.
- [ ] **Passo 4: rodar `pnpm test`**: os dois primeiros testes passam; o terceiro continua vermelho até a Task 2.
- [ ] **Passo 5: conferir `git status`** (sem commit).

### Task 2: as quatro páginas usam `BarraTitulo`

**Arquivos:**
- Modificar: `src/features/ranking/RankingPage.tsx:483-491`, `src/features/well/WellPage.tsx:482-490`, `src/features/tracking/TrackingPage.tsx:380-388`, `src/features/results/ResultsPage.tsx:79-88`

**Interfaces:**
- Usa: `BarraTitulo` (Task 1), importado de `'../../app/BarraTitulo'`.

- [ ] **Passo 1: em cada página, trocar o bloco `<div style={{ display: "flex", flexWrap: "wrap", … }}>…</div>` da barra por `<BarraTitulo />`**, mantendo os `{" "}` vizinhos.
- [ ] **Passo 2: rodar `pnpm test`**: tudo passa, inclusive `nenhuma página do Fluxo escreve a barra à mão`.
- [ ] **Passo 3: procurar dependências da altura antiga** com `grep -rnE "69px|calc\(100vh" src/features` e conferir que nenhum resultado é offset da barra (Foco 1).
- [ ] **Passo 4: medir no app** (`localhost:5173`, 1512×688): navegar pelos quatro links do "Fluxo" e, em cada rota, medir a altura da barra e o `top` do link "Ranking de poços". Esperado: barra = 36 px e o mesmo `top` do link (36 + 87 = 123 px) nas quatro. Repetir com carga direta de `/resultados` e `/pocos/7-CAM-1432-RN` (Foco 4).
- [ ] **Passo 5: conferir visualmente** a 1512×688 e com a janela a 900 px de largura: o slogan numa linha só, a Ficha sem rolagem nova, Resultados sem sobreposição no topo (Focos 2 e 3).
- [ ] **Passo 6: rodar `pnpm build`**: passa.
- [ ] **Passo 7: conferir `git status`** (sem commit nem push).
