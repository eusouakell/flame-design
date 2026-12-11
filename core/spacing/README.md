# Flame Core — Spacing & Density v0.1
Proposta para aprovação; independente de Light/Dark/High Contrast e Clean/Spark/Wild.

- Preservar escala e métricas dos componentes Fluent 2: 0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32 px.
- Extensões Flame: 40, 44, 48, 56, 64, 80, 96, 128 px para layout, alvos e editorial.
- Standard é o padrão proposto. Compact reduz espaços internos, não alvos interativos. Comfortable amplia a densidade para leitura e toque.
- Os presets de densidade são aplicados a componentes próprios; não alteram automaticamente os componentes Fluent.
- Mesclar primitives.tokens.json + semantic.tokens.json + exatamente um density-*.tokens.json para resolver aliases. Não mesclar os três presets.
- CSS usa rem com referência de 16px. Alvos web mínimos usam max() para não ficar menores do que o limite em CSS px. Não usar tamanhos fixos que cortem texto.
- WCAG 2.2 AA 2.5.8: alvo de 24×24 CSS px, salvo exceções previstas; 44×44 é objetivo confortável do Flame para web/iOS, e 48×48 para Android. Os tokens não garantem área clicável real.
- Native: mapear medidas lógicas para pt (iOS) e dp (Android), preservar expansão de texto e APIs nativas. Validar em dispositivos. Não converter px físicos diretamente.
- Figma: CSV de referência para coleções e modos; não é importador nativo.
- Sketch: aproximar rabiscos a 2–4 px na escala de referência, ajustando visualmente; não encobrir letras nem usar rabiscos como único indicador.
- Testes pendentes: reflow em 320 CSS px, texto a 200%, espaçamento de texto configurável, alvos reais, zoom, toque, componentes Fluent e mobile. Adaptadores CSS/Tailwind não compilados.

Referências:
- https://github.com/microsoft/fluentui/blob/master/packages/tokens/src/global/spacings.ts
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
- https://www.w3.org/TR/WCAG22/
