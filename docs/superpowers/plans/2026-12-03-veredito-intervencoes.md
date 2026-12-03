# Veredito das intervenções na ficha do poço: plano de implementação

> **Para agentes:** SUB-SKILL OBRIGATÓRIA: use superpowers:subagent-driven-development (recomendado) ou superpowers:executing-plans para executar este plano tarefa a tarefa. Os passos usam checkbox (`- [ ]`).

**Objetivo:** o "Resolveu / Não resolveu" das intervenções na ficha e em Resultados passa a seguir a produção do poço 3 e 6 meses depois da sonda. A tela mostra os números da conta e o delta de produção, em bbl/dia e em barris, antes e depois.

**Arquitetura:** uma função pura, `avaliarRestauracao`, em `src/data/avaliacao.ts`, decide o veredito a partir dos meses do poço e da curva de Arps ajustada antes da sonda (`/pocos/{nome}/serie?ref=`). Resultados (`src/data/anp.ts`) e a ficha (`src/data/anpFicha.ts`) chamam a mesma função. A ficha busca a curva de antes da sonda com `producaoPocoQuery(poco, ref)`, a mesma query e o mesmo cache de Resultados.

**Stack:** React 19, TypeScript 7, TanStack Query 5, Vite 8. Os testes usam Vitest, que entra na Tarefa 1.

**Spec:** a seção Diagnóstico abaixo, que é a investigação de 03/12/2026 feita contra o backend local (`http://127.0.0.1:8000/docs`), mais a decisão do usuário: o veredito é binário (Resolveu / Não resolveu), com explicação e delta de produção.

## Diagnóstico

Hoje `montarFicha` (`src/data/anpFicha.ts:83-92`) compara a média de óleo dos 3 meses antes da sonda com a dos 3 meses depois. Marca "Resolveu" quando o ganho passa de 0,3 bbl/dia e "Não resolveu" nos outros casos. Não olha a curva nem o 6º mês. Resultados (`avaliar`, em `src/data/anp.ts:266`) usa outra regra: a média dos 3 meses depois tem de chegar a pelo menos 90% da curva ajustada antes da sonda.

Amostra: 375 restaurações da 3R Potiguar. Cerca de 37% dos "Não resolveu" (49 de 133) e 12% dos "Resolveu" (30 de 242) não batem com a produção. Exemplos que viram aceitação:

| Poço, início da sonda | Hoje | Antes | 3 meses (curva) | 6 meses (curva) | Esperado |
|---|---|---|---|---|---|
| 1-AP-2-RN, 02/07/2026 | Não resolveu | 11,29 | 11,19 (10,38) → 108% | sem 6 meses | Resolveu |
| 7-AP-142D-RN, 17/04/2023 | Não resolveu | 12,90 | 12,93 (11,90) → 109% | 13,37 (11,61) → 115% | Resolveu |
| 3-SE-3-RN, 11/11/2024 | Não resolveu | 9,13 | 7,97 (6,25) → 128% | 11,19 (5,75) → 194% | Resolveu |
| 1-SE-1-RN, 25/12/2023 | Não resolveu | 34,11 | 28,82 (31,45) → 92% | 25,19 (30,70) → 82% | Não resolveu (não se manteve) |
| 7-AP-13-RN, 17/06/2025 | Resolveu | 6,17 | 11,83 (6,99) → 169% | 6,16 (6,99) → 88% | Não resolveu (não se manteve) |

Outros defeitos: a janela não para na sonda seguinte; quando a sonda termina depois do último mês publicado, `i1` cai para `i0` e os meses com a sonda no poço contam como "depois"; e aparece "Não resolveu: +0,2 bbl/dia" em vermelho.

## Restrições gerais

- **Resolveu** = `pct3 >= 90` e, quando há 6 meses observados, também `pct6 >= 90`. Em qualquer outro caso com janela válida, **Não resolveu**. `pctN = Math.round(depoisN / referenciaN * 100)`, com meta `PREMISSAS.meta` = 0.9 (`src/data/anp.ts:227`).
- Mês sem registro na ANP (`oleo_bbl_dia` null ou ausente) conta como 0 bbl/dia.
- Curva de referência: `esperado_bbl_dia` de `/pocos/{nome}/serie?ref=<AAAA-MM do início>&de=<ref−13>&horizonte=0`, via `producaoPocoQuery`. Sem curva, a referência é `max(média dos meses com óleo > 0 entre 4 e 12 meses antes, média dos 3 meses antes)`.
- Poço com `max(referência3, depois3) < 1` bbl/dia fica sem veredito.
- Delta: `deltaN = depoisN − antes` (bbl/dia); `barrisN = deltaN × PREMISSAS.diasMes × N`, com `diasMes` = 30.4.
- Textos em português; números com `nf()` de `src/data/anp.ts`; delta com sinal (`+` / `−`, o caractere U+2212).

## Foco da revisão

1. Sonda que termina depois do último mês publicado: "Em observação", sem usar meses com a sonda no poço. Teste na Tarefa 1.
2. Duas sondas no mesmo mês (1-MA-5-RN, fev/2025): a primeira fica "Sem janela para avaliar". Teste na Tarefa 1.
3. Curva de antes da sonda com 404 ou erro: a ficha usa a referência pelo histórico em vez de ficar em "Avaliando…". Teste na Tarefa 3.
4. Poço parado antes e depois (óleo 0): "Sem produção para avaliar", nunca "Não resolveu". Teste na Tarefa 1.
5. Intervenção que não é Restauração: continua "Registrado", sem veredito. Teste na Tarefa 3.

---

### Task 1: função `avaliarRestauracao` e Vitest

**Arquivos:**
- Criar: `src/data/avaliacao.ts`
- Teste: `src/data/avaliacao.test.ts`
- Modificar: `package.json` (devDependency `vitest` e script `"test": "vitest run"`)

**Interfaces:**
- Produz:

```ts
export interface MesAval { ym: string; oleo: number | null; esperado: number | null }
export type Veredito = 'resolveu' | 'nao_resolveu' | 'em_observacao' | 'sem_producao' | 'sem_janela';
export interface Janela { meses: number; depois: number; referencia: number; pct: number; delta: number; barris: number }
export interface Avaliacao {
  veredito: Veredito;
  antes: number;               // média do óleo nos 3 meses antes de mesIni
  m3: Janela | null;           // até 3 meses depois de mesFim (mínimo 2)
  m6: Janela | null;           // só com 6 meses observados
  mesesObs: number;            // meses depois de mesFim usados (0 a 6)
  cortadoEm: string | null;    // AAAA-MM da próxima sonda, se cortou a janela
}
export function avaliarRestauracao(a: {
  mesIni: string; mesFim: string; ultimoMes: string;
  proximaSonda: string | null;
  meses: MesAval[];            // pode ter buracos; mês ausente = sem registro
}): Avaliacao
```

**Regra:** janela depois = `mesFim+1 … mesFim+6`, só meses `≤ ultimoMes` e `< proximaSonda`. Com menos de 2 meses na janela, o resultado é `sem_janela` se ela foi cortada pela próxima sonda, ou `em_observacao` se não foi. Depois aplique as Restrições gerais.

- [ ] **Passo 1: instalar o Vitest** com `pnpm add -D vitest` e adicionar `"test": "vitest run"`.
- [ ] **Passo 2: escrever os testes que falham**, um `it` por caso, montando `meses` à mão:
  - `resolveu com 3 meses acima de 90% da curva` (1-AP-2-RN): antes 11.29 ×3, depois 11.19 ×3, esperado 10.38 ×3, `ultimoMes` = mesFim+3 → `'resolveu'`, `m3.pct` 108, `m6` null, `m3.delta` ≈ −0.1, `m3.barris` ≈ −9.1.
  - `nao_resolveu quando não se mantém em 6 meses` (7-AP-13-RN): depois [11.83 ×3, 0.49 ×3], esperado 6.99 ×6 → `m3.pct` 169, `m6.pct` 88, `'nao_resolveu'`.
  - `nao_resolveu quando só chega à curva depois de 3 meses`: esperado 10 ×6, óleo [7, 8, 8, 12, 12, 12] → `m3.pct` 77, `m6.pct` 98, `'nao_resolveu'`.
  - `resolveu em 3 e 6 meses`: esperado 10 ×6, óleo 9.5 ×6, antes 5 → `'resolveu'`, `m6.delta` 4.5, `m6.barris` ≈ 820.8.
  - `mes sem registro conta como zero`: depois [null, 10, 10], esperado 10 ×3 → `m3.depois` ≈ 6.67, `m3.pct` 67.
  - `em_observacao com 1 mês depois`: `ultimoMes` = mesFim+1.
  - `sonda que termina depois do último mês`: mesIni = ultimoMes−1, mesFim = ultimoMes+1 → `'em_observacao'`, `mesesObs` 0.
  - `sem_janela quando nova sonda corta`: `proximaSonda` = mesFim+1 → `'sem_janela'`, `cortadoEm` = mesFim+1.
  - `sem_producao com poço parado`: óleo 0 em tudo, esperado null → `'sem_producao'`.
  - `sem curva usa o histórico`: esperado null; meses −12…−4 com óleo 8; antes 6; depois 7.5 ×3 → `m3.referencia` 8, `m3.pct` 94, `'resolveu'`.
- [ ] **Passo 3: rodar `pnpm test`**: falha porque `./avaliacao` não existe.
- [ ] **Passo 4: implementar** em `src/data/avaliacao.ts`, usando `somaMeses` e `PREMISSAS` de `./anp`.
- [ ] **Passo 5: rodar `pnpm test`**: tudo passa.
- [ ] **Passo 6: commit** `feat(avaliacao): veredito da restauração por 3 e 6 meses contra a curva antes da sonda`.

### Task 2: Resultados usa `avaliarRestauracao`

**Arquivos:**
- Modificar: `src/data/anp.ts:240-323` (`CasoANP`, `avaliar`)
- Modificar: `src/features/results/CasosANP.tsx:256-260` (frase do caso)
- Modificar: `src/app/Selo.tsx` (texto de `calcSucesso`)
- Teste: `src/data/anp.test.ts`

**Interfaces:**
- Usa: `avaliarRestauracao` (Tarefa 1).
- Produz: `CasoANP` com `antes`, `depois` (= `m3.depois`), `referencia` (= `m3.referencia`), `pctCurva` (= `m3.pct`) e `ganho` (= `m3.delta`) vindos da função, `res` = `veredito === 'resolveu'`, mais o campo novo `pct6: number | null`.

- [ ] **Passo 1: escrever o teste que falha** `avaliar usa 3 e 6 meses`: com o caso 1-SE-1-RN (antes 34.11; depois [28.82 ×3, 21.56 ×3]; esperado [31.45 ×3, 29.95 ×3]; `ultimoMes` = mesFim+6), confira `pctCurva === 92`, `pct6 === 82` e `res === false`. Para isso, `avaliar` precisa ser exportada.
- [ ] **Passo 2: rodar `pnpm test`**: falha.
- [ ] **Passo 3: exportar `avaliar` e trocar a conta pela função**, com `proximaSonda: null` (Resultados já marca a volta à sonda em `rep`). Retorne `null` para `em_observacao`, `sem_janela` e `sem_producao`.
- [ ] **Passo 4: frase do caso em `CasosANP.tsx`**: com `c.pctCurva >= 90` e `!c.res`, use `' Chegou a ' + c.pctCurva + '% da curva em 3 meses, mas caiu para ' + c.pct6 + '% em 6 meses.'`.
- [ ] **Passo 5: texto de `calcSucesso`**: "Uma restauração conta como resolvida se a média de óleo nos 3 meses depois da sonda chega a pelo menos 90% da curva… e, quando já há 6 meses publicados, a média dos 6 também." Inclua a fórmula `resolveu = 3 meses ≥ 90% e 6 meses ≥ 90% da curva antes da sonda`.
- [ ] **Passo 6: rodar `pnpm test` e `pnpm build`**: passam.
- [ ] **Passo 7: commit** `refactor(resultados): mesma avaliação da ficha, com 6 meses`.

### Task 3: a ficha usa a curva de antes da sonda

**Arquivos:**
- Modificar: `src/data/anpFicha.ts` (`montarFicha`, tipo `FichaANP`)
- Modificar: `src/features/well/WellPage.tsx:1747-1766` (`FichaReal`)
- Teste: `src/data/anpFicha.test.ts`

**Interfaces:**
- Usa: `avaliarRestauracao` (Tarefa 1); `producaoPocoQuery(poco, ref)` (`src/data/anp.ts:342`).
- Produz:
  - `montarFicha(nome, serie, linha, posicao, curvasAntes: CurvasAntes)`, com `export type CurvasAntes = Record<string, Record<string, number> | null>`. A chave é o AAAA-MM do início da sonda. Valor `null` quer dizer sem curva; chave ausente quer dizer carregando.
  - Cada evento de `FichaANP['eventos']` ganha `det: string[]`: linhas de explicação, vazias fora de restaurações. `DATA.iv[n].resultado` = rótulo do veredito.

| Situação | `k` | `note` | `noteFg` |
|---|---|---|---|
| resolveu | ok | `Resolveu: {delta3} bbl/dia` | #1E6B30 |
| nao_resolveu | fail | `Não resolveu: {delta3} bbl/dia` | #C9202D |
| em_observacao | flat | `Em observação` | #202020 |
| sem_janela | flat | `Sem janela para avaliar: nova sonda em {mesCurto(cortadoEm)}` | #202020 |
| sem_producao | flat | `Sem produção para avaliar` | #202020 |
| curva carregando | flat | `Avaliando…` | #686B6E |

`det` com veredito:
1. `Antes: {nf(antes)} bbl/dia (média dos 3 meses antes da sonda)`
2. `3 meses depois: {nf(m3.depois)} bbl/dia, {m3.pct}% da curva ({nf(m3.referencia)}) · {delta3} bbl/dia, {barris3} bbl`
3. (com 6 meses) `6 meses depois: {nf(m6.depois)} bbl/dia, {m6.pct}% da curva ({nf(m6.referencia)}) · {delta6} bbl/dia, {barris6} bbl`
4. Motivo, só um destes: `Chegou a 90% da curva em 3 meses e se manteve em 6.` · `Chegou a 90% da curva em 3 meses; 6 meses ainda não publicados.` · `Chegou a 90% da curva em 3 meses, mas não se manteve em 6.` · `Ficou abaixo de 90% da curva em 3 meses.`

- [ ] **Passo 1: escrever os testes que falham**, com uma `SeriePoco` mínima de 24 meses e uma restauração no 12º mês:
  - `veredito vem da curva antes da sonda`: `curvasAntes` com esperado 10 e óleo depois 9.5 → `k: 'ok'`, `note` começando por `Resolveu: +`, `det[3]` = `Chegou a 90% da curva em 3 meses e se manteve em 6.`
  - `avaliando enquanto a curva carrega`: `curvasAntes = {}` → `note: 'Avaliando…'`.
  - `curva indisponível usa o histórico`: `curvasAntes = { [mesIni]: null }` → `note` diferente de `Avaliando…`.
  - `completação não recebe veredito`: objetivo `Completação` → `note: ''`, `det: []`, `iv[0].resultado === 'Registrado'`.
  - `próxima sonda corta a janela`: duas restaurações com 1 mês de intervalo → a primeira tem `note` começando por `Sem janela para avaliar`.
- [ ] **Passo 2: rodar `pnpm test`**: falham.
- [ ] **Passo 3: em `montarFicha`, trocar o bloco `antes/depois/ganho/resultado` por `avaliarRestauracao`.** Os `meses` vêm de `serie.meses` com `esperado` de `curvasAntes[mesIni]`. `proximaSonda` é o mês de início do próximo evento de intervenção, de qualquer objetivo. Remova o fallback `i1 = i0`. `DATA.iv[n].ganho` = `delta3` com sinal.
- [ ] **Passo 4: em `FichaReal`, buscar as curvas** com `useQueries` sobre `producaoPocoQuery(nome, inicio.slice(0, 7))` para cada restauração do `serie.eventos`. Monte `curvasAntes`: dado com itens → mapa mês → `esperado`; erro ou `items` vazio → `null`; carregando → chave ausente. Passe para o `useMemo` de `montarFicha`.
- [ ] **Passo 5: rodar `pnpm test` e `pnpm build`**: passam.
- [ ] **Passo 6: commit** `fix(ficha): veredito das intervenções pela produção de 3 e 6 meses contra a curva antes da sonda`.

### Task 4: Evento selecionado mostra a explicação

**Arquivos:**
- Modificar: `src/features/well/WellPage.tsx` (montagem de `ev`, linha ~402; bloco "Evento selecionado", linhas 970-992)
- Modificar: `src/app/Selo.tsx` (selo `calcEvento`)

- [ ] **Passo 1: no bloco "Evento selecionado", renderizar cada linha de `v.ev.det`** entre o texto e "Fonte:", com o estilo de "Fonte:" (`flexBasis: 100%`, 11px, `#686B6E`, `paddingLeft: 16px`, `tabular-nums`). A linha do motivo usa a cor de `noteFg`.
- [ ] **Passo 2: selo `calcEvento`** (tipo `calc`, título `Como avaliamos a intervenção`) ao lado de "Evento selecionado". O texto diz que comparamos o óleo médio 3 e 6 meses depois da sonda com a curva de Arps ajustada só com os meses antes dela, que mês sem registro conta como zero, que a janela para na sonda seguinte e que o delta é a diferença para a média dos 3 meses antes. Fórmulas: `resolveu = 3 meses ≥ 90% e 6 meses ≥ 90% da curva antes da sonda`, `delta = óleo depois − óleo antes` e `barris = delta × 30,4 dias × meses`.
- [ ] **Passo 3: verificar no app** os cinco casos do Diagnóstico (aba "Histórico e projeção", período que inclua a data, clique no evento): 1-AP-2-RN, 7-AP-142D-RN e 3-SE-3-RN → Resolveu; 1-SE-1-RN e 7-AP-13-RN → Não resolveu, com o motivo "não se manteve em 6".
- [ ] **Passo 4: rodar `pnpm build` e `pnpm lint`**: passam.
- [ ] **Passo 5: commit** `feat(ficha): explicação e delta de produção no evento selecionado`.
