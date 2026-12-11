# Handoff — Codex
Repo eusouakell/flame-design. Branch feat/data-visualization-approved-v0.1.
1. Ler AGENTS.md, DECISIONS.md e versões reais. Adicionar pacote em core/data-visualization/ sem alterar fundações aprovadas. Registrar Component Foundations como aprovado apenas se confirmação explícita existir; Data Visualization v0.1 aprovado explicitamente.
2. Confrontar cores com rampas existentes e reutilizar aliases exatos; documentar novos valores. Validar schema DTCG, colisões e modos. Encodings/registry não são arquivos DTCG.
3. Integrar CSS/Tailwind e criar coleção Figma de 16 variáveis com 3 modos, exemplos de gráficos e padrões. Selecionar biblioteca de gráficos após verificar dependências, licenças, acessibilidade e suporte a padrões. Mobile: implementar adaptadores conforme stack.
4. Executar teste de contraste real, CVD, impressão, teclado, leitor de tela, zoom/reflow, forced-colors, reduced motion, labels e tabelas. Validar fidelidade dos dados e estados ausentes. Abrir PR com evidências, atualizar CHANGELOG e DECISIONS sem sobrescrever histórico.
Commit: feat(core): add data visualization foundations and accessible encodings
Existe outra branch feat/data-visualization-v0.1 com uma paleta diferente; não mesclar as duas propostas sem reconciliação.
