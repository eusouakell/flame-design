# Flame Core — Motion Foundations v0.1
Status: proposta para aprovação. Human by nature. Intentional by design.

## Arquitetura
Primitives + um único modo semântico (`default.tokens.json` ou `reduced-motion.tokens.json`).
24 primitivos, 18 semânticos por modo, 11 transições compostas.
Mesmos caminhos nos dois modos. Aparência (Light/Dark/High Contrast), densidade e expressão
(Clean/Spark/Wild) são dimensões independentes. Movimento reduzido prevalece sobre a expressão.
JSON DTCG 2025.10: duration, cubicBezier, dimension, number, transition. As referências entre
arquivos são resolvidas depois de mesclar as primitivas com apenas um modo.

## Receitas
- `motion.transition.feedback` — 100 ms, standard. Mudança de cor/estado, sem animar foco.
- `motion.transition.press` — 100 ms, standard. Compressão sutil opcional, nunca mover o alvo.
- `motion.transition.hover` — 150 ms, standard. Resposta discreta; não depender de hover.
- `motion.transition.enter` — 200 ms, enter. Entrada funcional curta; estado final acessível imediatamente.
- `motion.transition.exit` — 150 ms, exit. Saída funcional; retirar interação e gerenciar foco imediatamente.
- `motion.transition.layout` — 250 ms, emphasis. Reorganização localizada; evitar movimento de grandes áreas.
- `motion.transition.expressive.sketch` — 400 ms, standard. Revelação de traço próximo ao texto.
- `motion.transition.expressive.sticker` — 300 ms, expressive. Acento breve com escala controlada.
- `motion.transition.expressive.collage` — 500 ms, enter. Composição em camadas, sem impedir leitura.
- `motion.transition.expressive.faisca` — 400 ms, expressive. Gesto único, complementar ao estado textual.
- `motion.transition.expressive.glitch` — 150 ms, standard. Deslocamento único, sem flashes ou texto distorcido.

## Implementação
- CSS: importar `flame-motion.css`, aplicar `data-motion="reduced"` apenas no elemento raiz.
  A media query do sistema sempre prevalece. Usar propriedades explícitas (opacity, color,
  transform), não transition: all. Ex.: `transition: background-color var(--flame-motion-transition-feedback);`
- Os tokens não desligam animações de terceiros, vídeos, GIFs, JS ou animações de SVG.
  Implementar cancelamento e alternativa estática para cada receita e biblioteca.
- Tailwind v4: importar CSS base e `tailwind-motion.css`; as classes de easing usam os aliases.
- Fluent: `fluent-motion.ts` contém mapeamento de paridade para aliases de tema legados
  verificados no repositório oficial. Não substituir automaticamente o comportamento dos
  componentes Fluent nem pressupor que react-motion consome esses aliases.
- Figma: coleções Motion / Default e Reduced Motion; CSV é especificação, não importador.
  Compor protótipos em variantes e configurar duração/easing onde suportado. Verificar plano e API.
- iOS: SwiftUI `accessibilityReduceMotion`, `Animation.timingCurve` (segundos);
  Android: verificar `ValueAnimator.areAnimatorsEnabled()` em API 26+ e preferências
  da plataforma/usuário, não forçar escala de animação; Compose/View conforme app.
  CSV fornece parâmetros, não uma biblioteca compilada.
- High Contrast: movimento não deve depender de cor ou de sombra. Manter estado final e foco.
- Clean: movimento funcional apenas; Spark: gesto localizado; Wild: composição pontual,
  sem loops decorativos, flashes ou movimento de fundo. Não são três escalas novas de duração.

## Acessibilidade
WCAG 2.2 AA é requisito; desabilitar movimento não essencial iniciado por interação é
também uma regra Flame mais rigorosa, alinhada a 2.3.3 (AAA).
Proibir flashes no sistema expressivo; evitar parallax, zoom de tela inteira e autoplay
decorativo. Se houver conteúdo externo em movimento, verificar 2.2.2 e 2.3.1.
No modo reduzido: duração/delay 0, deslocamento 0 e escala 1; mostrar a cena final sem animação.
Não remover informação de progresso: usar texto, percentual ou estado estático acessível.
Atualizar semântica, foco e feedback imediato; não condicionar a lógica a animationend.
Não animar foco, leitura ou área interativa. A sombra/traço decorativo não comunica estado sozinho.
Teste manual: teclado, leitor de tela, zoom, mudança de preferência durante execução,
forced-colors, toque, baixo desempenho, navegação e cancelamento.

## Referências
- https://fluent2.microsoft.design/motion
- https://raw.githubusercontent.com/microsoft/fluentui/master/packages/tokens/src/global/durations.ts
- https://raw.githubusercontent.com/microsoft/fluentui/master/packages/tokens/src/global/curves.ts
- https://www.designtokens.org/tr/2025.10/format/
- https://www.w3.org/TR/WCAG22/
- https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions

Validação local: resolução de aliases, formatos básicos, paridade de caminhos e neutralização
dos parâmetros reduzidos. Não equivale a validação completa de schema, teste de navegador,
compilação nativa ou auditoria de acessibilidade.
