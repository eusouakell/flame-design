# Integração incremental — Codex
Repositório informado: https://github.com/eusouakell/flame-design

1. Leia `AGENTS.md`, `DECISIONS.md`, fundações existentes e este pacote. Confirme o branch e as versões reais; não sobrescreva aprovados. Este pacote foi gerado de cópias locais, não de HEAD.
2. Copie o pacote para `ui/foundations/` (ou adapte ao layout vigente documentando o caminho). Mantenha a pasta inteira; o laboratório é autocontido. `component-recipes.json` não é arquivo DTCG: não inclua no glob de build dos tokens.
3. Verifique `component-registry.json`, aliases e diferenças com a fonte de verdade. Gere documentação e testes de regressão. Não crie duplicatas de valores.
4. Implemente Core primeiro por composição de `@fluentui/react-components` com o tema existente. Os nomes em `fluentReactCandidates` são candidatos, não imports validados. Mantenha tokens nativos dos componentes e audite aliases herdados. Acrescente Expressive e Intelligence como composições customizadas. Separar estado de domínio e renderização. Nenhum exemplo HTML é componente de produção.
5. No Figma, criar conjuntos para Core/Expressive/Intelligence; consumir biblioteca Fluent, ligar coleções existentes por semântica, mapear estilos de texto e efeitos. Usar propriedades de texto/boolean/instance swap em vez de gerar todas combinações. Validar modos do plano e publicar após revisão.
6. Executar testes de integração, TypeScript, lint, axe, teclado, leitor de tela, zoom, temas/forced-colors e mobile. Não publicar componente não validado como estável.
7. Registrar Layout & Responsive aprovado por decisão explícita da direção criativa. Component Foundations está em proposta até nova aprovação. Aplicar o patch de changelog como entrada, não substituir arquivos. Registrar evidências no PR.

Commit sugerido: `feat(ui): add component foundations and human-centered AI patterns`
