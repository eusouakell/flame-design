# Flame UI — Component Foundations v0.1
*Creative chaos. Functional precision. Human taste.*

Status: proposta para aprovação. Layout & Responsive foi aprovado explicitamente pela direção criativa. As demais fundações permanecem intactas.

## Conteúdo
29 especificações: 17 Core, 4 Expressive, 8 Intelligence. 28 receitas reutilizam aliases existentes, sem adicionar tokens. Os componentes React e nativos são candidatos de integração. O HTML é um laboratório offline, com fontes instaladas/fallbacks, não a biblioteca compilada.

- `COMPONENTS.md`: anatomia, variantes, estados, contexto, regras, eventos conceituais.
- `component-registry.json`: catálogo legível por agentes.
- `component-recipes.json`: vínculos semânticos, não arquivo DTCG.
- `INTELLIGENCE.md`: contratos de UX, fontes, revisão, stop, estados, privacidade.
- `figma-component-mapping.csv`, `platform-mapping.csv`: especificação de implementação.
- `ACCESSIBILITY-QA.md`, `TASTE.md`: regras de qualidade.
- `component-lab.html`: estudo visual e interações simuladas.
- `alias-audit.csv`, `contrast-audit.csv`, `lab-layout-audit.csv`, `validation.json`: evidências.
- `INTEGRATION.md`, `CHANGELOG-ENTRY.md`, `SOURCES.md`: handoff.

## Validação
239 vínculos por combinação × 18 combinações (3 temas × 3 densidades × 2 modos de movimento): 4.302 resoluções sem erro, usando cópias locais. 156/156 pares sólidos especificados passaram. A expressão não altera receitas funcionais.
81/81 verificações de overflow horizontal do HTML em Chromium (3 larguras × 3 temas × 3 densidades × 3 expressões). 9 verificações de interação/ambiente passaram, sem erro JS observado. O teste usou conteúdo HTML carregado no browser, pois file URL é bloqueado no ambiente.
O laboratório não demonstra todos os 29 componentes; é uma amostra das três famílias. Não testamos todas as combinações de foco/contraste, zoom real, leitores de tela, React compilado, apps nativos ou a biblioteca Figma. Não houve commit.

## Decisões propostas
Core por composição do Fluent; Expressive para conteúdo editorial, Intelligence para controle humano de experiências de IA. Usar Inter nos controles, Anybody nos destaques, Space Mono em metadados contextuais; manter estados e comportamento estáveis entre Clean/Spark/Wild.
