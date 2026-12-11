# Flame Core — Data Visualization v0.1
Aprovado pela direção criativa; integração técnica pendente. Analytical / Editorial / Exploratory.
## Arquitetura
Color Foundations permanece intacta. Novos tokens data.color.* são valores candidatos específicos de gráficos, não novos papéis de marca ou feedback. 16 tokens por tema, 3 temas. Os valores foram selecionados a partir da direção cromática registrada na conversa; não foram comparados com os arquivos de rampas aprovados, indisponíveis no runtime atual. Na integração, reutilizar aliases de primitivos quando houver correspondência exata; não alterar valores sem revisão. Mesclar apenas um tema. Encodings e registry são JSON de especificação, não DTCG.
## Linguagens
Analytical: eixos claros, Inter, labels diretos, poucas séries, sem ornamentação. Editorial: título Anybody Black, destaque de um achado, anotação manual próxima à evidência, sem alterar geometria. Exploratory: matrizes, dispersão e redes, filtros e incerteza explícita. Não usar radar circular para comparar muitas métricas sem justificar.
## Paletas
Categorical: 6 slots estáveis; cereja, violeta, laranja, ciano, oliva e neutro. Manter identidade de categoria quando filtrar ou reordenar. Usar marcadores, traçados, padrões e rótulos; com mais de seis séries, preferir small multiples ou filtros. Sequential: cinco níveis de violeta para magnitude ordenada, com legenda e extremos. Diverging: ciano/laranja, centro neutro para desvio de referência significativo; não implica sucesso/erro. High Contrast: cores colapsam para branco no preview estático e CanvasText em forced-colors; substituir gradações por rótulos numéricos/tabela e usar padrões distintos para categorias. Não sobrepor áreas brancas sem fronteiras distinguíveis.
## Regras
Barras começam em zero; linhas podem usar intervalo justificado e explícito; sem eixo duplo como padrão, sem 3D, sem interpolar dados ausentes como observados. Período, unidade, denominador, fonte e método visíveis. Dados fictícios rotulados. Diferenciar percentual e ponto percentual. Intervalos de incerteza somente quando disponíveis, sem inventar confiança. Previsão tracejada e rotulada. Em tendências qualitativas, mostrar método e significado dos eixos, não inventar precisão numérica.
## Acessibilidade
WCAG 2.2 AA: texto comum 4,5:1; elementos gráficos essenciais 3:1 quando aplicável. Contraste auditado só para marcas categóricas contra superfícies especificadas. Paletas ordenadas não garantem contraste adjacente; valores e legenda acessível são obrigatórios, com fronteiras quando necessárias. Não depender apenas de cor, hover ou tooltip. Fornecer resumo e tabela ou lista equivalente; controles de filtros e legendas acessíveis por teclado, foco visível, estado anunciado e área de toque adequada. Reflow 320 CSS px; tabela larga em região própria quando necessário. Respeitar reduced motion, forced-colors e preferências nativas. Evitar animar valores durante leitura. Testar deficiência de visão cromática, contraste real, densidade, impressão, leitores de tela e todos os estados.
## Implementação
CSS e Tailwind v4; CSV Figma para coleção Flame / Data com três modos. Registry é agnóstico de biblioteca. Fluent UI para controles; motor de gráficos a selecionar com Codex conforme dependências e acessibilidade, sem prometer compatibilidade. SwiftUI/Android: consumir HEX resolvidos e mapear padrões/marcadores a APIs nativas; testes pendentes. Importação Figma e build não realizados.
## Referências estáveis (não verificadas online nesta sessão)
https://www.w3.org/TR/WCAG22/ — 1.4.1, 1.4.3, 1.4.11, 1.1.1.
https://fluent2.microsoft.design/ — base de design.
Cleveland & McGill (1984), Graphical Perception, JASA; posição em escala comum favorece comparação precisa.
Brewer, Designing Better Maps (2005), paletas categóricas, sequenciais e divergentes.

## Registro de publicação
Valores aprovados preservados. Arquivos derivados reconstruídos a partir do mapeamento aprovado; candidatos de alias exato em `palette-alias-candidates.csv`. A branch anterior `feat/data-visualization-v0.1` contém outra proposta (19 aliases, divergente cereja/lima); não combinar com esta sem revisão. Nenhuma alteração de tokens das fundações existentes.
