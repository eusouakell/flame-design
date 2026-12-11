# Flame Core — Iconography Foundations v0.1
**AI-native. Human-first. Taste-driven.** Proposta para aprovação.

Três famílias: Functional Icons (Fluent System Icons, dependência oficial MIT, não redistribuída aqui), Expressive Symbols (6 rascunhos vetoriais próprios) e Human Marks (5 rascunhos de gestos). A Faísca permanece na futura biblioteca de personagem; não substitui feedback funcional.

## Functional Icons
Preferir Regular na navegação e ações comuns; Filled para seleção/ênfase quando a variante existir e fizer sentido. Não depender da diferença de preenchimento/cor para anunciar estado. Escolher ícone pelo significado e pelo contexto, não pela aparência; usar rótulos para conceitos ambíguos. Preservar a geometria original e o tamanho óptico disponível do Fluent. Não aplicar stroke de marca aos paths originais. Os nomes do CSV são candidatos, não imports compilados. Os valores de dimensão são uma escala Flame, não promessa de disponibilidade de todos os glifos em cada tamanho.

| Papel | Tamanho nominal |
|---|---:|
| inline-small | 12px (somente auxiliar, acompanhado de texto) |
| inline | 16px |
| control | 20px |
| navigation | 24px |
| prominent | 28px |
| feature | 32px |
| expressive | 48px |
| hero | 64px |

## Expressive Symbols e Human Marks
Símbolos editoriais em grid 32, traço-base 2 unidades, áreas de segurança e uso monocromático com currentColor. Usar preferencialmente a partir de 32px; revisar à escala real. Gestos podem adaptar largura e composição, sem distorcer glifos funcionais. Underline e Highlight têm viewBox de 32×12; alinhar o risco à palavra, referência de 2–4px de distância ou toque controlado, sem ocultar caracteres. As formas são candidatas editáveis, não logotipos nem ícones de controle. Todos os SVGs desta entrega são decorativos por padrão. Para importação Figma, preservar vetores e vincular cores/estilos; não usar IDs de assets como tokens DTCG.

## Acessibilidade
- Icon-only: nome acessível da ação no botão (ex.: “Fechar”), SVG decorativo aria-hidden="true" focusable="false". Com texto visível, não duplicar o anúncio.
- Ícone informativo independente: alternativa textual equivalente; para SVG inline, role="img" e nome acessível; para imagem, alt apropriado.
- 3:1 mínimo para partes gráficas necessárias conforme WCAG 1.4.11; texto segue 1.4.3. Não depender de cor, forma Regular/Filled ou mascote para comunicar estado. Manter foco e contraste nos estados e superfícies reais.
- Glifo não é alvo de toque. WCAG 2.2 AA 2.5.8: 24×24 CSS px ou exceções documentadas; preferir controles confortáveis de 44×44 CSS px na Web, 44pt iOS e 48dp Android como metas de projeto, verificar regras nativas.
- Forced colors: respeitar cores do usuário, currentColor, bordas e foco; simplificar grafismos. RTL: espelhar apenas símbolos direcionais quando o significado depender da leitura; não espelhar automaticamente todos.
- Sem animação obrigatória; respeitar Reduced Motion. Não usar glitch em ícones funcionais.

## Integração
Mesclar primitives e semantic com exatamente um tema de Color v0.2; icon.color referencia aliases existentes. CSS requer flame-colors.css, e Tailwind v4 requer ambos. Figma: FLOAT e COLOR; color aliases devem referenciar a coleção Color (três modos), sem duplicar valores. Os CSV são mapeamentos, não importações nativas. iOS e Android: escolher glifos ópticos presentes na dependência e aplicar cores semânticas nativas; tamanhos são nominais. Fontes não incluídas.
O laboratório HTML é offline e contém os 11 SVGs de marca, não glifos Fluent. High Contrast é uma simulação estática; forced-colors respeita o sistema. Foram resolvidos 18 aliases por tema, e 27 pares de contraste específicos de ícones não desabilitados passaram (≥3:1). SVGs foram parseados como XML. Ainda faltam avaliação óptica, acessibilidade com tecnologia assistiva, compilação dos imports, schema DTCG integral, testes de renderização e implementação Figma.

## Referências
- https://fluent2.microsoft.design/iconography
- https://github.com/microsoft/fluentui-system-icons
- https://github.com/microsoft/fluentui-system-icons/tree/main/packages/react-icons
- https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- https://design-system.w3.org/styles/svg-icons.html
