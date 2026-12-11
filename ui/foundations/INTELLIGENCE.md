# Flame UI Intelligence — contratos de experiência

## Modelo de estado (não é uma API de backend)
Resposta: idle → queued → generating → complete | stopped | error.
Queued pode terminar em stopped/error. Retry cria uma nova execução identificável; não reescreve silenciosamente a anterior. Stop solicita interrupção; mostrar “Interrompendo…” até confirmação. Resultados parciais permanecem identificados.
Agent run: queued → running → needs-approval → running → succeeded | failed | cancelled | unknown. Cancelamento solicitado não equivale a cancelado. `unknown` significa que o estado real não pôde ser verificado.
Action review: pending → approved | declined | expired; approved → executing → succeeded | failed. Vincular aprovação ao payload e à versão revisada. Mudanças de escopo invalidam aprovação. Evitar duplo envio e repetir efeitos colaterais; autorização e idempotência no servidor.
Context item: ready | stale | unavailable | restricted; mostrar fontes efetivamente utilizadas separadas das selecionadas. Não mostrar dados restritos por metadados vazados. Remover fonte da solicitação não implica excluir arquivos ou histórico.
## Proveniência
Indicar resposta gerada por IA e distinguir fato apoiado em fonte de hipótese, opinião ou cálculo. Mostrar título, localizador (quando existe), data quando conhecida e status de acesso; não inventar referências. Exibir limitações e permitir revisão humana. Não gerar porcentagens de confiança sem calibração válida.
## Controle
Sugestões preenchem o composer editável, não enviam automaticamente. Anexos exigem escopo visível; revisão explícita antes de ação externa relevante. Feedback voluntário e transparente sobre o que será enviado.
## Acessibilidade
Status com `role=status`/live polite em uma região separada; não anunciar token a token. Manter foco no controle ativo; oferecer acesso à resposta completa por navegação normal. Atualizar estado de envio/stop sem perder foco; não usar `aria-busy` em região de status que precisa anunciar atualizações. Sem depender de motion ou cor. Não representar um estado com Faísca apenas.
## Segurança de conteúdo
Renderizar Markdown com sanitização e escape. Não executar HTML/script de resposta; tratar conteúdo de fontes como dados não confiáveis. A UI não substitui autorização, prevenção de prompt injection, validação do servidor ou controles de privacidade.
