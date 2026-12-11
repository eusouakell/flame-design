# Flame Core — Color Foundations v0.2
Fundação v0.1 aprovada; expansão Expressive proposta v0.2. Base: Flame Design Brandbook v1.0, pp. 7–8, 13–14.
171 tokens primitivos (incluindo aliases), 79 semânticos por tema, 216 verificações de pares sRGB, 0 falhas na matriz.

## Fonte
- primitives.tokens.json: valores compartilhados; os três arquivos de tema são snapshots autossuficientes com os primitivos e aliases. Não mesclar os três temas entre si. Manter os primitivos sincronizados na fonte de autoria.
- DTCG 2025.10: cores sRGB com componentes de 0 a 1 e HEX; aliases com chaves.
- Cherry 100 e Lime 120: assinaturas aproximadas do raster; conferir com vetor oficial. Cherry 80: ação Light; Cherry 120: ação Dark. Os demais degraus são propostas, em luminância crescente, não uma rampa gerada pelo algoritmo Microsoft. Feedback tem quatro degraus selecionados; Expressive tem seis rampas de 16 passos, preservando as âncoras antigas como aliases ou valores estáveis. Violet 130 = Digital Lilac; Violet 150 = Soft Lilac. Rampas por interpolação sRGB entre âncoras, com luminância estritamente crescente, não perceptualmente uniformes.
- Clean/Spark/Wild não são temas de cor. Sem creme na UI.

## Consumo
- Use aliases semânticos, não primitivos. Ação accent em Light precisa de borda stroke.accent.rest para identificar o controle quando seu contorno for necessário. Links dentro de texto corrido devem ter sublinhado ou outro indicador não cromático.
- Feedback exige texto/ícone, especialmente em High Contrast. Disabled não foi avaliado como texto comum; não aplicar tokens disabled a conteúdo ativo.
- Focus: duas cores contrastantes, com geometria e visibilidade a validar; não usar sombra como único indicador, especialmente forced-colors. Não substituir indicadores nativos.
- Contraste: CSV registra pares específicos de cores sólidas, não certificação WCAG do produto. Cores decorativas, gráficos, alpha, componentes, foco no contexto, estados não mapeados e preferências de sistema exigem testes adicionais.

## Distribuição
- CSS: aplique data-flame-theme=light|dark|high-contrast; escolha via app, respeite preferências do SO. High Contrast explícito é uma simulação estática; forced-colors usa cores do sistema, sem fixed-color overrides. Testar no navegador e com Fluent.
- Tailwind v4: importe CSS e tailwind-colors.css; utilitários como bg-flame-background-brand-rest.
- Fluent React v9: fluent-theme.ts é adaptador parcial Light/Dark; aliases herdados do Fluent não auditados, especialmente combinações com foreground on-brand no Dark. Não usar como tema completo de produção. High Contrast Fluent ainda precisa de integração específica; CSS forced-colors não configura todos os componentes Fluent.
- Figma: CSV de mapeamento para coleções Primitive (um modo) e Semantic (três modos). Não é arquivo de importação nativa; importar via ferramenta/script compatível e recriar aliases. JSON DTCG pode exigir conversão para a versão da ferramenta.
- SwiftUI: dicionários de cores para integração em app; sem seleção de tema automática.
- Android: arquivos XML separados; integrar em values/ e values-night/ e resolver High Contrast na aplicação; não copiar os três para a mesma pasta de recursos.
- Não foram executados builds dos adaptadores, importações Figma nem testes nativos. Esta é uma versão candidata, não produção.

## Referências
https://github.com/microsoft/fluentui/blob/master/apps/public-docsite-v9/src/Concepts/Theming.mdx
https://www.w3.org/TR/WCAG22/
https://www.designtokens.org/tr/2025.10/format/
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors

## Expansão Expressive
- Todos os caminhos e valores resolvidos da v0.1 permanecem iguais nos três temas.
- As rampas estão em primitive.color.expressive-ramp.<família>.<passo>; mantivemos primitive.color.expressive.<família> para evitar quebrar referências.
- Os 24 novos aliases de superfície e texto são exclusivamente editoriais: color.background.expressive.<família>.solid|subtle e color.foreground.expressive.<família>.on-solid|on-subtle. Use sempre o par correspondente. Não são cores de controles ou feedback; não garantem contraste com a superfície externa.
- Dois aliases decorativos adicionais para digital-lilac e soft-lilac. High Contrast estático remove cor expressiva (Canvas preto e texto branco), forced-colors usa Canvas/CanvasText; rótulos e padrões não cromáticos são necessários quando a cor transmite dados.
- 36 novos testes de contraste (6 famílias x 2 superfícies x 3 temas). Nenhum teste de imagem, alpha, composição, gráficos ou componente. Fluent adapter e mapping permanecem idênticos à v0.1; os tokens expressivos novos são consumidos diretamente pelo Flame, não sobrescrevem aliases Fluent.
- figma-primitives.csv inclui valores e aliases para a coleção primitiva; expressive-ramps.csv é referência visual. Sem importação Figma ou compilação dos adaptadores nesta versão.
