# Flame UI — Component catalog v0.1


Especificações de design e comportamento, não componentes compilados. Variantes de Figma são candidatos: evitar produto cartesiano de estados; usar propriedades booleanas, slots, variáveis e instâncias.


## Button — `button` (core, P0)

**Base React:** Button, ToggleButton. Validar exports e API na versão instalada.

**Anatomia:** label, icon opcional, container.

**Variantes:** primary, secondary, subtle, transparent, accent-custom.

**Estados:** rest, hover, pressed, focus-visible, disabled, loading.

**Quando usar:** Ações explícitas; uma primária por grupo lógico.

**Evitar:** Usar botão para navegação; utilizar lime em todos os CTAs.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Enter/Espaço para ação; loading mantém nome e bloqueia repetição; toggle usa estado pressionado. A ação de exclusão usa texto explícito e feedback de perigo; nunca apenas cor.

**Eventos conceituais:** activate, toggle. Não são nomes de props do Fluent.

**Receitas:** primary-action, secondary-action, accent-action.

**Mobile:** Button nativo; alvo preferencial 44pt iOS / 48dp Android.


## Icon Button — `icon-button` (core, P0)

**Base React:** Button. Validar exports e API na versão instalada.

**Anatomia:** icon, accessible-name, tooltip opcional.

**Variantes:** regular, subtle.

**Estados:** rest, hover, pressed, focus-visible, disabled.

**Quando usar:** Ação familiar com pouco espaço.

**Evitar:** Símbolo autoral sem rótulo ou tooltip como único nome.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Nome acessível descreve ação; tooltip complementar.

**Eventos conceituais:** activate. Não são nomes de props do Fluent.

**Receitas:** secondary-action.

**Mobile:** Botão nativo com descrição; manter área de toque.


## Link — `link` (core, P0)

**Base React:** Link. Validar exports e API na versão instalada.

**Anatomia:** text, href, icon opcional.

**Variantes:** inline, standalone.

**Estados:** rest, hover, focus-visible, pressed, visited-quando-aplicável.

**Quando usar:** Navegação e referências.

**Evitar:** Disparar ações destrutivas.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Sublinhar links em prosa; informar destinos e aberturas novas quando necessário.

**Eventos conceituais:** navigate. Não são nomes de props do Fluent.

**Receitas:** link.

**Mobile:** Link ou navegação nativa.


## Text Field — `text-field` (core, P0)

**Base React:** Field, Input. Validar exports e API na versão instalada.

**Anatomia:** label, input, helper, error, optional indicator.

**Variantes:** text, email, password, search.

**Estados:** empty, filled, focus-visible, invalid, disabled, read-only.

**Quando usar:** Entrada curta.

**Evitar:** Placeholder substituindo label.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Associar label, ajuda e erro; aria-invalid quando inválido; manter valor após erro.

**Eventos conceituais:** change, blur, submit. Não são nomes de props do Fluent.

**Receitas:** field.

**Mobile:** Campo nativo com label e teclado apropriado.


## Textarea — `textarea` (core, P0)

**Base React:** Field, Textarea. Validar exports e API na versão instalada.

**Anatomia:** label, textarea, helper, error.

**Variantes:** fixed-minimum, auto-grow.

**Estados:** empty, filled, focus-visible, invalid, disabled, read-only.

**Quando usar:** Texto longo e composição de conteúdo.

**Evitar:** Altura rígida que corta texto.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Preservar seleção e redimensionamento; contador não anunciado a cada tecla.

**Eventos conceituais:** change, blur. Não são nomes de props do Fluent.

**Receitas:** field.

**Mobile:** Editor multilinha nativo.


## Select / Combobox — `select` (core, P0)

**Base React:** Select, Dropdown, Combobox, Field. Validar exports e API na versão instalada.

**Anatomia:** label, trigger, list, option, helper.

**Variantes:** single, searchable, multi-combobox.

**Estados:** empty, filled, focus-visible, invalid, disabled, read-only, expanded, loading, no-results.

**Quando usar:** Escolha de opções; pesquisa quando útil.

**Evitar:** Reimplementar teclado de combobox sem necessidade.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Preservar semântica e navegação de teclado Fluent; nome e seleção anunciados.

**Eventos conceituais:** open, close, select, filter. Não são nomes de props do Fluent.

**Receitas:** field, floating-surface.

**Mobile:** Picker nativo ou lista acessível; respeitar opções longas.


## Checkbox — `checkbox` (core, P0)

**Base React:** Checkbox. Validar exports e API na versão instalada.

**Anatomia:** box, mark, label.

**Variantes:** single, group, mixed.

**Estados:** unchecked, checked, mixed, focus-visible, disabled.

**Quando usar:** Escolhas independentes.

**Evitar:** Ação imediata sem relação com seleção.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Rótulo clicável; estado misto somente quando relevante.

**Eventos conceituais:** change. Não são nomes de props do Fluent.

**Receitas:** selection.

**Mobile:** Checkbox nativo ou controle acessível equivalente.


## Radio Group — `radio` (core, P0)

**Base React:** RadioGroup, Radio. Validar exports e API na versão instalada.

**Anatomia:** group-label, option, indicator.

**Variantes:** vertical, horizontal.

**Estados:** unselected, selected, focus-visible, disabled.

**Quando usar:** Escolha exclusiva.

**Evitar:** Múltiplas seleções.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Nome de grupo; teclas de seta na Web; opção única.

**Eventos conceituais:** change. Não são nomes de props do Fluent.

**Receitas:** selection.

**Mobile:** Grupo de opções nativo.


## Switch — `switch` (core, P0)

**Base React:** Switch. Validar exports e API na versão instalada.

**Anatomia:** track, thumb, label.

**Variantes:** default.

**Estados:** on, off, focus-visible, disabled.

**Quando usar:** Configuração binária com efeito imediato.

**Evitar:** Confirmação destrutiva ou envio de formulário.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Rótulo estável; estado on/off acessível.

**Eventos conceituais:** change. Não são nomes de props do Fluent.

**Receitas:** selection.

**Mobile:** Switch nativo.


## Tabs — `tabs` (core, P0)

**Base React:** TabList, Tab. Validar exports e API na versão instalada.

**Anatomia:** tablist, tab, indicator, tabpanel.

**Variantes:** horizontal, vertical.

**Estados:** selected, unselected, focus-visible, disabled.

**Quando usar:** Troca entre painéis relacionados.

**Evitar:** Navegação por etapas irreversíveis.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Manter foco e estado selecionado; setas conforme orientação; ativação manual se carregamento lento.

**Eventos conceituais:** select. Não são nomes de props do Fluent.

**Receitas:** selection.

**Mobile:** Controle segmentado ou navegação acessível.


## Menu — `menu` (core, P0)

**Base React:** Menu, MenuTrigger, MenuPopover, MenuList, MenuItem. Validar exports e API na versão instalada.

**Anatomia:** trigger, popover, items.

**Variantes:** action, contextual.

**Estados:** closed, open, item-focused, item-disabled.

**Quando usar:** Lista compacta de ações.

**Evitar:** Formulário complexo dentro do menu.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Escape fecha; foco retorna ao trigger; manter setas.

**Eventos conceituais:** open, dismiss, activate. Não são nomes de props do Fluent.

**Receitas:** floating-surface, selection.

**Mobile:** Menu contextual nativo.


## Dialog / Drawer — `dialog` (core, P0)

**Base React:** Dialog, DialogSurface, Drawer. Validar exports e API na versão instalada.

**Anatomia:** title, body, actions, dismiss.

**Variantes:** modal, alert, drawer.

**Estados:** closed, open, busy.

**Quando usar:** Decisão bloqueante ou painel de tarefa.

**Evitar:** Exibir diálogo para toda mensagem simples.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Modal contém foco; Escape quando seguro; retorno ao trigger ou destino lógico; ação perigosa explícita.

**Eventos conceituais:** open, confirm, cancel. Não são nomes de props do Fluent.

**Receitas:** modal.

**Mobile:** Sheet/dialog nativo com foco e fechamento previsível.


## Toast / Message Bar — `toast` (core, P0)

**Base React:** Toast, MessageBar. Validar exports e API na versão instalada.

**Anatomia:** status, title, message, optional action.

**Variantes:** inline, toast.

**Estados:** information, success, warning, danger.

**Quando usar:** Feedback de operação.

**Evitar:** Erro crítico somente em toast temporário.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Mensagens de status anunciadas sem mover foco; erro persistente até resolução; não duplicar anúncios.

**Eventos conceituais:** announce, dismiss, retry. Não são nomes de props do Fluent.

**Receitas:** feedback, feedback-success, feedback-danger, feedback-warning.

**Mobile:** Banner ou anúncio nativo; duração adequada.


## Card — `card` (core, P0)

**Base React:** Card. Validar exports e API na versão instalada.

**Anatomia:** heading, content, optional actions.

**Variantes:** static, actionable.

**Estados:** rest, loading, empty, error.

**Quando usar:** Agrupar informação coerente.

**Evitar:** Aninhar ações dentro de link de card inteiro.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Card estático não entra no tab order; ações independentes e nomes contextualizados.

**Eventos conceituais:** activate-action. Não são nomes de props do Fluent.

**Receitas:** surface.

**Mobile:** Contêiner nativo com ordem de leitura.


## Table / DataGrid — `table` (core, P1)

**Base React:** Table, DataGrid. Validar exports e API na versão instalada.

**Anatomia:** caption, headers, rows, cells, toolbar opcional.

**Variantes:** read-only, interactive-grid.

**Estados:** loading, empty, error, sorted, selected.

**Quando usar:** Dados tabulares; DataGrid somente se interação rica.

**Evitar:** Transformar tabela de leitura em grid de teclado sem motivo.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Cabeçalhos associados; anunciar ordenação e seleção; scroll localizado se necessário.

**Eventos conceituais:** sort, select, paginate. Não são nomes de props do Fluent.

**Receitas:** surface, selection.

**Mobile:** Tabela/lista acessível; rótulos de colunas mantidos.


## Navigation — `navigation` (core, P1)

**Base React:** Nav, NavItem, Breadcrumb, Link. Validar exports e API na versão instalada.

**Anatomia:** landmark, links, current-item.

**Variantes:** sidebar, breadcrumb, top.

**Estados:** current, rest, focus-visible, collapsed.

**Quando usar:** Orientação e acesso a destinos.

**Evitar:** Usar tabs para destinos de navegação independentes.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Landmark com nome; aria-current para destino atual; não ocultar foco ao recolher.

**Eventos conceituais:** navigate, collapse. Não são nomes de props do Fluent.

**Receitas:** surface, link, selection.

**Mobile:** Navigation stack/bar nativos.


## Progress / Spinner — `progress` (core, P0)

**Base React:** ProgressBar, Spinner. Validar exports e API na versão instalada.

**Anatomia:** label, indicator, optional value.

**Variantes:** determinate, indeterminate.

**Estados:** idle, running, complete, error.

**Quando usar:** Comunicar progresso real ou espera indeterminada.

**Evitar:** Inventar porcentagem.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Nome acessível; anunciar mudanças relevantes; reduced motion mantém estado.

**Eventos conceituais:** progress, complete, error. Não são nomes de props do Fluent.

**Receitas:** surface, feedback.

**Mobile:** Indicador nativo e texto de status.


## Editorial Card — `editorial-card` (expressive, P0)

**Base React:** Card. Validar exports e API na versão instalada.

**Anatomia:** eyebrow, title, copy, image opcional, action.

**Variantes:** solid, subtle, collage.

**Estados:** static, actionable.

**Quando usar:** Conteúdo editorial, tendências e campanhas.

**Evitar:** Usar fundo expressivo em formulário inteiro.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Cor editorial não codifica status; título real, texto legível; ação independente.

**Eventos conceituais:** navigate. Não são nomes de props do Fluent.

**Receitas:** editorial, surface, link.

**Mobile:** Contêiner nativo; asset decorativo separado.


## Sticker / Stamp — `sticker` (expressive, P0)

**Base React:** Custom. Validar exports e API na versão instalada.

**Anatomia:** shape, lettering, optional mark.

**Variantes:** solid, outline, graphic.

**Estados:** static.

**Quando usar:** Selo conceitual e assinatura.

**Evitar:** Confundir adesivo decorativo com botão.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Sem foco ou role interativo; se texto contém informação, manter texto acessível.

**Eventos conceituais:** nenhum. Não são nomes de props do Fluent.

**Receitas:** editorial.

**Mobile:** Imagem decorativa ou texto nativo.


## Sketch Heading — `sketch-heading` (expressive, P0)

**Base React:** Custom. Validar exports e API na versão instalada.

**Anatomia:** heading, mark SVG.

**Variantes:** underline, circle, arrow, highlight.

**Estados:** static.

**Quando usar:** Intervenção próxima à palavra.

**Evitar:** Cobrir letras, foco ou usar marca como único significado.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Heading permanece texto; SVG decorativo aria-hidden; distância 2–4px ajustável.

**Eventos conceituais:** nenhum. Não são nomes de props do Fluent.

**Receitas:** editorial.

**Mobile:** Texto nativo + asset decorativo.


## Faísca State — `faisca-state` (expressive, P0)

**Base React:** Button. Validar exports e API na versão instalada.

**Anatomia:** illustration, title, description, optional action.

**Variantes:** empty, success, error, onboarding.

**Estados:** static, reduced-motion.

**Quando usar:** Humanizar um estado contextual.

**Evitar:** Substituir texto ou ícone funcional pela mascote.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Não anunciar decoração; descrever ilustração apenas se acrescenta significado; sem loop obrigatório.

**Eventos conceituais:** activate-action. Não são nomes de props do Fluent.

**Receitas:** surface, feedback.

**Mobile:** Imagem ou animação com alternativa estática.


## Prompt Composer — `prompt-composer` (intelligence, P0)

**Base React:** Textarea, Field, Button. Validar exports e API na versão instalada.

**Anatomia:** label, text, attachments, context summary, send, stop.

**Variantes:** chat, task.

**Estados:** empty, ready, submitting, generating, blocked, error.

**Quando usar:** Entrada para pergunta ou tarefa; contexto visível.

**Evitar:** Enviar ao digitar ou enviar arquivo sem confirmar.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Enter para nova linha por padrão; atalho opcional explícito; Stop disponível durante geração.

**Eventos conceituais:** draft, attach, remove, submit, stop. Não são nomes de props do Fluent.

**Receitas:** field, primary-action, secondary-action.

**Mobile:** Editor nativo e controles de envio.


## Context Tray — `context-tray` (intelligence, P0)

**Base React:** Drawer, Button, Checkbox. Validar exports e API na versão instalada.

**Anatomia:** scope, source list, permission status, remove, manage.

**Variantes:** inline, drawer.

**Estados:** empty, ready, unavailable, stale, restricted.

**Quando usar:** Mostrar e editar contexto que será usado.

**Evitar:** Incluir dados de fontes não autorizadas ou ocultar escopo.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Lista e nomes claros; remoção por teclado; explicar indisponibilidade sem expor conteúdo restrito.

**Eventos conceituais:** include, exclude, refresh, manage. Não são nomes de props do Fluent.

**Receitas:** intelligence, selection.

**Mobile:** Lista/folha nativa com seleção.


## AI Response — `ai-response` (intelligence, P0)

**Base React:** Card, Button. Validar exports e API na versão instalada.

**Anatomia:** generated label, body, sources, limitations, actions, status.

**Variantes:** text, structured, partial.

**Estados:** queued, generating, complete, stopped, error.

**Quando usar:** Resposta gerada, revisável, identificada como IA.

**Evitar:** Apresentar inferência como fato; confiança inventada; anunciar cada token.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Status separado da resposta; aria-busy só na área em geração; anúncio agregado; fontes navegáveis; sem mover foco.

**Eventos conceituais:** start, chunk, finish, stop, retry, copy. Não são nomes de props do Fluent.

**Receitas:** intelligence, link, feedback-warning.

**Mobile:** Texto nativo selecionável; anúncios de mudanças agregadas.


## Source Reference — `source-reference` (intelligence, P0)

**Base React:** Link, Card. Validar exports e API na versão instalada.

**Anatomia:** title, source, date opcional, locator opcional, access status.

**Variantes:** inline, source-card.

**Estados:** available, unavailable, restricted, unverified.

**Quando usar:** Proveniência de afirmações e contexto.

**Evitar:** Fabricar citações ou confundir fonte com prova.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Rótulos distintos; destino claro; mostrar indisponibilidade em texto.

**Eventos conceituais:** open, inspect. Não são nomes de props do Fluent.

**Receitas:** intelligence, link.

**Mobile:** Link/lista nativa.


## Agent Run Status — `agent-run` (intelligence, P0)

**Base React:** ProgressBar, MessageBar, Button. Validar exports e API na versão instalada.

**Anatomia:** task, phase, progress, log summary, controls.

**Variantes:** inline, detail.

**Estados:** queued, running, needs-approval, succeeded, failed, cancelled, unknown.

**Quando usar:** Expor andamento real de tarefas com agentes.

**Evitar:** Simular progresso ou afirmar cancelamento antes de confirmação.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Status textuais, mudanças agregadas; ação de cancelar acessível; indicar quando resultado é parcial.

**Eventos conceituais:** start, update, request-approval, approve, deny, cancel, finish, fail. Não são nomes de props do Fluent.

**Receitas:** intelligence, feedback, secondary-action.

**Mobile:** Status e controles nativos.


## Action Review — `action-review` (intelligence, P0)

**Base React:** Dialog, Button, MessageBar. Validar exports e API na versão instalada.

**Anatomia:** action summary, destination, data scope, impact, confirm, cancel.

**Variantes:** inline, modal.

**Estados:** pending, approved, declined, expired, executing, failed, succeeded.

**Quando usar:** Revisar ação externa relevante, publicação ou alteração.

**Evitar:** Confirmar previamente marcado; executar após edição sem nova revisão.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Foco inicial seguro; resumo antes da confirmação; escopo e consequências em texto.

**Eventos conceituais:** review, confirm, cancel, expire, execute, result. Não são nomes de props do Fluent.

**Receitas:** modal, primary-action, secondary-action, feedback-warning.

**Mobile:** Modal/folha nativa; autorização no backend.


## AI Feedback — `ai-feedback` (intelligence, P0)

**Base React:** Button, Textarea. Validar exports e API na versão instalada.

**Anatomia:** helpful controls, reason optional, submit, privacy note.

**Variantes:** quick, detailed.

**Estados:** idle, selected, submitting, sent, error.

**Quando usar:** Feedback voluntário e correção.

**Evitar:** Enviar conversa inteira sem informar; bloquear uso após recusa.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Rótulos de ação claros e estado de seleção; envio anunciado; motivo opcional.

**Eventos conceituais:** select, submit, undo. Não são nomes de props do Fluent.

**Receitas:** secondary-action, field, feedback.

**Mobile:** Controles nativos acessíveis.


## Suggestion Chips — `suggestion-chips` (intelligence, P0)

**Base React:** Button. Validar exports e API na versão instalada.

**Anatomia:** suggestion text, optional category.

**Variantes:** starter, follow-up.

**Estados:** rest, focus-visible, pressed, disabled.

**Quando usar:** Sugestões editáveis de próximos passos.

**Evitar:** Enviar automaticamente conteúdo sensível ou apresentar sugestão como obrigação.

**Acessibilidade:** Nome acessível e foco visível; não ocultar foco sob elementos fixos. Estados não dependem apenas da cor; preservar teclado, reflow e preferências nativas. Cada sugestão é botão; inserir no editor por padrão; confirmar envio separado.

**Eventos conceituais:** insert. Não são nomes de props do Fluent.

**Receitas:** secondary-action.

**Mobile:** Botões em layout fluido.