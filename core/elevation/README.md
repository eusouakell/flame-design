# Flame Core — Elevation & Depth v0.1

**Status:** proposta para aprovação. AI-native · Human-first · Taste-driven.

> Esta atualização reúne apenas a proposta, o [handoff](INTEGRATION.md) e o [Depth Lab](depth-lab.html). Os JSONs, as exportações e o `validation.json` descritos abaixo não vieram no envio e ainda não foram integrados. Os critérios de uso estão em [Taste](../../context/TASTE.md#profundidade-proposta-v01).

## Intenção
A profundidade funcional comunica hierarquia; a profundidade gráfica comunica atitude; a colagem comunica repertório. Não confundir sombra com foco, estado, seleção ou ordem de leitura.

## Fonte de verdade
- `primitives.tokens.json`: dimensões de sombra, tintas com alpha e níveis de empilhamento.
- `semantic.tokens.json`: z-index e deslocamentos de colagem, compartilhados entre temas.
- `light.tokens.json`, `dark.tokens.json`, `high-contrast.tokens.json`: aliases de sombra com as mesmas chaves.
- Dependências: `core/color/primitives.tokens.json` (Color v0.2) e `core/spacing/primitives.tokens.json` (Spacing v0.1). Combinar com os arquivos desta pasta por tema, sem sobrescrever grupos existentes.
- A estrutura usa tipos DTCG 2025.10. Não houve validação pelo schema oficial.

## Functional Depth
Sombras compostas key + ambient (preto com transparência), escala baseada no Fluent Web.
| Token | Blur principal | Uso sugerido | Fluent |
|---|---:|---|---|
| shadow.functional.none | 0 | superfície plana | — |
| shadow.functional.low | 2px | elevação discreta | shadow2 |
| shadow.functional.card | 4px | card elevado | shadow4 |
| shadow.functional.raised | 8px | barra ou superfície elevada | shadow8 |
| shadow.functional.floating | 16px | menu/popover | shadow16 |
| shadow.functional.panel | 28px | painel flutuante | shadow28 |
| shadow.functional.dialog | 64px | diálogo modal | shadow64 |

As medidas e opacidades são uma proposta Flame baseada na rampa e nos aliases de cor do Fluent React; conferir a paridade com a versão instalada antes de integrar. Os aliases `shadow*Brand` do Fluent não são sobrescritos; conservar os do tema existente e validar superfícies cromáticas.

## Graphic Depth
| Token | Offset X/Y | Blur |
|---|---:|---:|
| shadow.graphic.subtle | 2px | 0 |
| shadow.graphic.signature | 4px | 0 |
| shadow.graphic.bold | 8px | 0 |

Tinta: neutral.20 (#18181B) em Light; neutral.130 (#E4E4E7) em Dark. Em Dark o efeito se aproxima de uma contraplaca gráfica, não de uma sombra física. Em superfícies coloridas, validar a composição e selecionar uma combinação aprovada; nunca usar o efeito para comunicar informação exclusiva.
High Contrast: todas as sombras são suprimidas, com fronteira explícita quando necessária.

## Collage Depth
`space.collage.offset-subtle` = 4px; `offset-bold` = 8px; `offset-wild` = 16px. Recortes, rotação, rasgos e retículas são assets/receitas de composição, não novos tipos de sombra. Aplicar deslocamentos somente em elementos decorativos; não cobrir conteúdo nem alterar ordem de leitura. Rabiscos ficam próximos da palavra (2–4px como referência anterior).

## Empilhamento
`z-index.base` 0; `sticky` 10; `dropdown` 20; `overlay` 30; `dialog` 40; `toast` 50; `tooltip` 60. São níveis relativos para componentes próprios no mesmo contexto de empilhamento, não substituem a pilha de overlays do Fluent. Portals, top layer, foco modal e overlays aninhados exigem gerenciamento contextual; notificações não devem invadir um modal ou gerar foco indevido. Não usar z-index para ordem de leitura. Em Figma os números são referência, não propriedade nativa; mobile exige implementação de pilha própria.

## Expressão
Clean: superfície funcional e sombra discreta apenas quando útil.
Spark: sombra signature e uma intervenção gráfica localizada.
Wild: sombra bold, recortes e deslocamentos controlados; não modificar a camada funcional.
As três intensidades são independentes de tema e densidade.

## Acessibilidade
- Em High Contrast estático: contorno semântico `color.stroke.neutral.accessible` para limites necessários; sem sombras.
- Em `forced-colors: active`: preservar as cores do sistema, contornos apropriados ao contexto e foco nativo. O navegador pode suprimir box-shadow; não depender dele.
- Nunca retirar foco, usar a sombra como único sinal de interação ou impor uma borda que encubra o indicador de foco.
- Validar contraste não textual de limites necessários (3:1 quando aplicável), zoom, ordem de leitura, teclado, modais, clipping, e preferências de movimento quando houver animação.
- Uma sombra decorativa não precisa atingir uma taxa de contraste específica; conteúdo e controles continuam sujeitos aos critérios WCAG aplicáveis.

## Exportação
CSS e Tailwind v4 gerados com valores resolvidos. TypeScript é um patch parcial do tema React. CSV de efeitos Figma preserva cada camada, mais CSV de referência para valores numéricos. Mobile: mapeamento de especificação, não biblioteca executável. Efeitos compostos devem virar Effect Styles, com variantes por tema. Nenhum arquivo foi importado no Figma ou publicado no GitHub.

## Referências
- https://fluent2.microsoft.design/elevation/
- https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/alias/lightColor.ts
- https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/alias/darkColor.ts
- https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors

Veja `validation.json` para testes executados e pendentes. Abra `depth-lab.html` em navegador para ver as composições propostas; não é um teste de componentes reais.
