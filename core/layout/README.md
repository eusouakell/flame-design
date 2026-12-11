# Flame Core — Layout & Responsive v0.1
Proposta para aprovação. AI-native. Human-first. Taste-driven.
Iconography, Shape & Stroke e Motion aprovados na conversa; não implica teste de implementação.

## Fundação
Breakpoints de referência do Fluent 2: 320, 480, 640, 1024, 1366, 1920 CSS px. O modo small é fallback inclusive abaixo de 320; regras min-width inclusivas. Não são dispositivos específicos.
As colunas, margens e gutters são escolhas Flame. Margem significa padding em cada lado do shell; gutter é a lacuna entre colunas. Shell application 1600px e editorial 1280px (largura total incluindo padding), centralizados. Leitura longa: máximo indicativo 68ch, não token DTCG. Não fixar altura dos textos.
As medidas reutilizam primitive.space da fundação Spacing aprovada, sem redefinição.
Functional Grid: alinhamento, fluxo, previsibilidade. Expressive Grid: mesma estrutura, assimetrias, recortes e sobreposições decorativas sem alterar a sequência de leitura. A expressão Clean/Spark/Wild, densidade e tema são dimensões independentes. Não esconder ações nem informações essenciais em telas pequenas.
Receitas de split: abaixo de 640 empilhar; em large usar 5/3 de 8; a partir de x-large 8/4 de 12. Cards pares 4/4 ou 6/6. Para componentes reutilizáveis, preferir auto-fit ou container queries baseadas no espaço real; as classes viewport não devem ser aplicadas cegamente a painéis estreitos. CSS fornece auto-grid com mínimo nominal 16rem limitado à largura disponível.

## Acessibilidade e qualidade
- WCAG 2.2 AA: reflow em 320 CSS px (ou altura equivalente de 256 CSS px quando aplicável); sem perda de funcionalidade. Exceções de conteúdo intrinsecamente bidimensional, como tabelas de dados, devem ficar em regiões próprias, não justificar scroll horizontal na página inteira.
- Testar zoom 400% a partir de 1280px, texto 200%, espaçamento personalizado, RTL, traduções longas, teclado, foco não oculto e leitor de tela. Não inverter a ordem visual de conteúdo significativo via CSS.
- Respeitar áreas seguras e classes de janela das plataformas. Não tratar px, pt e dp como pixels físicos equivalentes.
- Colagens e rabiscos são decorativos, não podem ocultar texto, foco ou controles. Simplificar em forced-colors quando necessário; preservar conteúdo. Não impor altura fixa a cards.
- O lab demonstra layout, com tipografia de sistema e cores ilustrativas; não é certificação WCAG nem componente de produção.

## Referências
https://fluent2.microsoft.design/layout
https://www.w3.org/WAI/WCAG22/Understanding/reflow
https://www.w3.org/TR/WCAG22/

## Validação desta entrega
26 aliases resolvidos com tipos consistentes contra Spacing. Chromium: 22/22 casos de largura/colunas/ausência de overflow horizontal na prévia, com fonte raiz 100% e 200%; controle de viewport e troca para Dark também verificados. Isso não substitui zoom real de navegador, testes de acessibilidade, Figma, Tailwind ou apps nativos. O teste usou HTML carregado diretamente no Chromium, não abertura de arquivo local (bloqueada pelo ambiente).
