# Biblioteca de maquinário 3D da Revantis

Modelos procedurais em Blender (Python), renderizados como `.webp` com fundo transparente em
`public/modelos/`. O app usa só as imagens: nada de motor 3D no navegador, para ficar leve.

## Direção de arte: Industrial Precision

**Minimalist Industrial Isometric Clay Render with Cutaway Diorama**, technically accurate
equipment geometry based on real onshore oilfield machinery, orthographic projection,
monochromatic white and gray materials, soft ambient occlusion and selective red accents.

- **Minimalist Isometric Clay Render**: maquete monocromática, projeção isométrica, materiais
  foscos, geometria simplificada, sombras suaves.
- **Industrial Cutaway Diorama**: corte que mostra equipamentos, componentes internos do poço e
  camadas geológicas.
- **Selective Color**: vermelho só para destacar componente, intervenção, anomalia ou ponto de
  interesse. Nunca decorativo.
- Minimalismo sem perder a fidelidade técnica: a forma de cada equipamento segue o equipamento
  real (proporções, componentes, como as peças se ligam). Simplificar detalhe, não inventar peça.

## Dois estilos do mesmo modelo

| Estilo | Onde aparece | Aparência | Arquivo |
|---|---|---|---|
| `clay` (padrão) | mapa do ranking, maquete, miniaturas do acompanhamento | monocromático e fosco: nada metálico, sem textura; metais em cinza fosco, Carbon vira Steel #686B6E; só o vermelho de destaque tem cor | `<nome>-<variante>-<px>.webp` |
| `detalhe` | ficha do poço, ao selecionar um componente para ver o status | materiais PBR da tabela abaixo com textura procedural (aço escovado, poros do concreto, pintura) | `<nome>-<variante>-detalhe-<px>.webp` |

`renderizar()` gera os dois sozinho: toda variante sai em clay; as variantes de componente (todas
menos `externo`) saem também em detalhe. O modelo tem que ser legível em clay, sem depender do
brilho do metal para separar peças: use forma, recorte e os tons clay/concreto/steel.

## Materiais PBR (fixos, em `revantis3d.MATERIAIS`)

| Chave | Material | Cor | Metalness | Roughness | Uso |
|---|---|---|---|---|---|
| `clay` | Clay White | #E8E9E8 | 0,00 | 0,75 | estruturas e maquetes |
| `aco` | Brushed Steel | #A9ADB0 | 1,00 | 0,38 | motores e tubulações |
| `cromo` | Chrome | #D4D7D9 | 1,00 | 0,12 | só landing page (não usar nos modelos do app) |
| `concreto` | Concrete | #C7C9CB | 0,00 | 0,90 | bases e terreno |
| `carbono` | Carbon pintado | #252525 | 0,00 | 0,60 | partes estruturais |
| `vermelho` | Revantis Red pintado | #C9202D | 0,00 | 0,40 | destaques seletivos |

Estratos geológicos: `revantis3d.ESTRATOS` (tons minerais neutros). Não criar outras cores.

## Regras

- Corte subterrâneo e profundidade são **esquemáticos e fora de escala**. Não inventar
  profundidade, nível de fluido, geologia ou dimensão de um poço real.
- Não confundir métodos: cabeça de poço de bombeio mecânico não é árvore de natal de poço
  surgente; BCP não tem cavalo de pau, viga ou contrapeso.
- Um script por equipamento, em `modelagem/<nome>.py`, usando só `revantis3d.py` (não editar a
  base comum; helper novo fica no próprio script).
- Saída: `public/modelos/<nome>[-<variante>]-512.webp` e `-1024.webp`. Orçamento: 512 px até
  ~40 kB, 1024 px até ~120 kB.
- Fonte editável: `modelagem/blend/<nome>.blend` (gerado por `renderizar`).

## Rodar

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" -b --factory-startup -P modelagem/<nome>.py
```

## Catálogo

| Equipamento | Script | Prioridade |
|---|---|---|
| Unidade de bombeio mecânico (UB) + motor elétrico e redutor | `unidade_bombeio.py` | P0 |
| Cabeça de poço de bombeio mecânico + tubulações e válvulas | `cabeca_poco.py` | P0 / P1 |
| Poço em corte: revestimento, coluna de produção, hastes, bomba de fundo | `poco_corte.py` | P0 |
| Sonda de intervenção (transporte e mobilizada) | `sonda.py` | P0 |
| Separador trifásico e tanques de óleo e água | `separador_tanques.py` | P1 |
| Bombeio por cavidades progressivas (BCP) | `bcp.py` | P1 |
| Superfície do BCS: cabeça do poço, cabo, caixa de junção, variador e transformador | `bcs.py` | P1 |
| Árvore de natal de poço surgente, com choke e linha | `arvore_natal.py` | P1 |

## Cena do simulador (ficha do poço)

A cena mantém o terreno da renderização base e troca todo o maquinário por renders `<nome>-cena-1024.webp`:
só o que fica acima do chão, sem placa nem sombra, câmera a ~31° (a elevação da renderização base).
`cena.py` faz esse render a partir do `.blend` de cada equipamento e imprime o ponto de apoio e a escala,
que vão para `src/features/well/CenaMetodo.tsx`:

```powershell
& "C:Program FilesBlender FoundationBlender 5.2lender.exe" -b modelagem/blend/<blend>.blend --factory-startup -P modelagem/cena.py -- <peça>
```

Peças: `ub`, `sonda`, `tanques`, `bcs`, `arvore` (o BCP usa `bcp.py -- cena`).
