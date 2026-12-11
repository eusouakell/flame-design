# Checklist de aceite — executar antes de publicar

WCAG 2.2 AA como baseline web; verificar equivalentes nas plataformas nativas. A adoção de Fluent não certifica a implementação Flame.

| Teste | Critério / aceite |
|---|---|
| Texto e ícones | 4,5:1 texto comum; 3:1 texto grande e elementos não textuais essenciais quando aplicável. Testar cada estado e superfície; desabilitados têm exceções aplicáveis. |
| Teclado | Tab/Shift+Tab, Enter, Espaço, setas, Escape conforme padrão do componente; não criar armadilhas. |
| Foco | Indicador visível, contraste adequado, retorno após fechamento, não totalmente encoberto (2.4.11). |
| Alvo | 24×24 CSS px ou exceção válida (2.5.8); preferir 44 CSS px para toque na Web, 44pt iOS e 48dp Android como metas de projeto. |
| Reflow | 320 CSS px, zoom real a 400% quando aplicável, redimensionamento textual a 200%; testar texto longo, PT-BR, EN, RTL quando suportado. |
| Status | 4.1.3; não roubar foco para feedback simples; anunciar conclusão/erro/espera relevante, não chunks. |
| Formulário | Labels, ajuda, instruções, erro programático e recuperação; dados preservados. |
| Temas | Light, Dark, HC estático e forced-colors real; sem depender de sombra, cor ou textura. |
| Movimento | Redução do SO prevalece; sem loop não essencial, flashes ou perda de conteúdo. |
| Assistiva | NVDA/JAWS, VoiceOver e TalkBack em fluxos reais; axe + testes manuais. |
| IA | Revisão, stop real, falhas, fonte indisponível, estado parcial, confirmação após mudança de escopo, dados restritos. |

A auditoria CSV cobre apenas pares sólidos explicitados. Não avalia contraste composto, foco em cada superfície, fundos de imagem, estados não listados, nem tecnologia assistiva. `accent-action` verifica borda contra a superfície externa neutra primária, não contra o próprio preenchimento.
