# Flame — Data Visualization v0.1
Status: proposta para aprovação criativa. Base: Color v0.2 e fundações Flame existentes.

## Três linguagens
Analytical: precisão, Inter, eixos e unidades, sem ornamentação concorrente. Editorial: Anybody em títulos, Space Mono em fontes e metadados, anotações manuais próximas ao dado, sem alterar a geometria. Exploratory: mapas de sinais, relações e hipóteses; distinguir avaliação qualitativa de medida quantitativa. Clean/Spark/Wild mudam somente a composição editorial, não os dados.

## Tokens
19 aliases por tema: superfície, texto, eixo, seis categorias, cinco níveis sequenciais e cinco divergentes. Mesclar somente um tema com Color v0.2. Não alterar tokens existentes. Paletas qualitativas usam cereja, violeta, ciano, laranja, lima e magenta. A associação é estável por categoria dentro de um gráfico; não atribuir significados universais às cores. Usar até seis categorias por padrão, depois pequenos múltiplos ou agrupamento explícito. Sequencial: cinco intensidades de violeta, crescente do claro ao escuro em Light e do escuro ao claro em Dark. Divergente: cereja/lima para desvios assinados; não substituir feedback de interface. Usar ponto médio substantivo, não inventado. Escalas discretas, não calibradas perceptualmente. High Contrast: monocromático, padrões, marcadores e valores explícitos obrigatórios.

## Integridade
Barras começam em zero; linhas podem usar domínio contextual claramente rotulado; não suavizar sem explicar; lacunas não são zero; indicar unidades, período, universo, fonte, amostra e incerteza quando pertinentes. Não utilizar 3D, eixos duplos por padrão ou área decorativa como medida. Dados simulados identificados. Em mapas exploratórios, não implicar distância ou ranking sem métrica definida. A Faísca não encobre dados.

## Acessibilidade
WCAG 2.2 AA como meta: texto 4,5:1, partes gráficas essenciais 3:1 quando aplicável. Nunca codificar série ou significado só por cor. Usar rótulos diretos, padrões e marcadores distintos; contorno separador com contraste em marcas adjacentes quando necessário. Oferecer resumo textual e tabela acessível equivalente, teclado para interações, tooltip também por foco, sem depender de hover. Reduced Motion sem animação obrigatória. Forced colors usa Canvas/CanvasText; renderer deve preservar padrões e rótulos. Testar leitor de tela, zoom, reflow, daltonismo e contraste entre marcas adjacentes no produto.

## Validação
54/54 pares específicos de tokens contra superfície primária aprovados; calculados dos JSON reais do repositório. Não prova distinção entre séries, uniformidade perceptual nem conformidade integral. CSS requer flame-colors.css; aliases e seletores devem ser integrados no pipeline. Nenhuma compilação ou teste de navegador/Figma/mobile executado. Figma: coleções Color existentes + aliases Chart em três modos, estilos de padrões e marcadores, componentes de legenda, tabela e anotação. Web: renderer SVG/Canvas com alternativa HTML acessível; manter Fluent para controles. Mobile: renderer nativo com tabela/resumo equivalente. Não há biblioteca de gráficos compilada.

Referências normativas: https://www.w3.org/TR/WCAG22/ ; https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html .
