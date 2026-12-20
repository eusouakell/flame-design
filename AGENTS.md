# Flame Design — instruções para agentes
- Leia README.md, DECISIONS.md, context/PRINCIPLES.md, context/TASTE.md, context/ANTI-PATTERNS.md, [context/EXPERIENCE-QUALITY.md](context/EXPERIENCE-QUALITY.md) e accessibility/ACCESSIBILITY.md.
- Use aliases semânticos em UI; primitivos são fundação. Não invente valores aprovados nem altere tokens sem documentar impacto.
- Preserve compatibilidade Fluent 2 e a mesma estrutura semântica entre Light, Dark e High Contrast. Densidade e expressão são dimensões independentes.
- Escolha Clean, Spark ou Wild conforme o contexto. A experiência funcional permanece previsível e acessível.
- Separe fatos, propostas e decisões aprovadas. Cite testes realmente executados e pendências; não alegue certificação WCAG por contraste isolado.
- Para alterações, descreva intenção, alternativas, arquivos afetados, riscos, validação e migração em pull request.
- Não publique assets de referência sem verificar direitos; não inclua credenciais ou fontes sem licença.

- Foundations first. Expression second. Antes de publicar, conferir os seis princípios do Brandbook, tokens semânticos, layout aprovado, margens internas, legibilidade e ausência de overflow acidental. Registrar exceções e testes não executados; não usar clipping para mascarar falhas.

- Aplique o gate de qualidade de experiência em conteúdo, UI, motion e interação humano–IA aos fluxos afetados. Registre evidências, exceções justificadas e pendências; diferencie regras determinísticas de IA e valide o efeito real das ações.

- Em interfaces editoriais de serviço, consulte [context/EDITORIAL-EXPRESSION.md](context/EDITORIAL-EXPRESSION.md). A comparação V14 não altera tokens aprovados; não unifique as tipografias sem avaliação e decisão explícita.

- Em experiências de serviço, aplicar [context/VALUE-STORYTELLING.md](context/VALUE-STORYTELLING.md): narrativa com tensão e sentido, copy de valor, Lever Framework (ênfase em Comprehension e Motivation), psicologia responsável e registro explícito de evidências. A aprovação do Zine é de aplicação editorial; não muda tokens canônicos.
