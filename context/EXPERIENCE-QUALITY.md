# Flame Context — Qualidade da experiência

**Status:** extensão normativa do Flame Context, incorporação autorizada pela direção criativa em 2026-12-18; implementação e validação de produto pendentes.

**Escopo:** conteúdo de interface, fluxos, composição, movimento e interação humano–IA, em produtos, serviços e páginas públicas. Complementa as fundações aprovadas; não redefine identidade visual, tokens, componentes, critérios de acessibilidade ou estados técnicos. As referências externas informam o método, não a estética nem a voz do Flame.

## 1. Content design — intenção antes da redação

- Começar pela necessidade, tarefa e contexto da pessoa. Escrever para uma decisão, uma ação ou um estado real. Remover texto que apenas repete o título, anuncia a própria seção ou descreve o que a interface já mostra.
- Hierarquia: informação essencial e ação principal primeiro. Usar títulos informativos, subtítulos quando acrescentarem conteúdo, blocos curtos e listas só quando facilitarem leitura. Detalhe sob demanda, sem esconder condição, risco, preço, destino ou requisito indispensável à decisão.
- Uma ação principal por unidade de decisão. Rótulos curtos, específicos e previsíveis (verbo + objeto quando natural); usar caixa de frase. Ler título e CTA juntos: a consequência deve ser clara. Evitar urgência artificial, constrangimento, ambiguidades e promessas sem evidência.
- Formulários: pedir apenas dados necessários, com motivo claro quando não for óbvio. Labels persistentes e programaticamente associados; placeholder não substitui label. Informar obrigatoriedade de modo consistente, usar exemplos só quando úteis e preservar dados na correção, retorno de etapa e tentativa seguinte.
- Prevenir erros com restrições e instruções oportunas. Se ocorrerem, indicar o problema e o próximo passo; associar a mensagem ao elemento afetado, sem repetir alertas genéricos. Não culpar a pessoa. Confirmações descrevem o efeito real, com ação específica e alternativa de cancelar quando aplicável.
- Voz coerente com o Flame; tom ajustado à situação. Editorial quando a narrativa pede, direto no controle, calmo na recuperação. Evitar jargão, antropomorfização enganosa e a tecnologia como argumento isolado. Em IA, comunicar benefício concreto, capacidade e limite relevantes.
- Não impor contagem rígida de palavras ou caracteres: concisão não pode sacrificar compreensão, acessibilidade, localização ou precisão. Testar PT-BR e demais idiomas suportados.

| Situação | Evitar | Preferir |
|---|---|---|
| CTA | Saiba mais / Vamos lá | Ver proposta / Iniciar diagnóstico (se for a ação real) |
| Campo | Placeholder como único rótulo | Label “E-mail” e exemplo apenas se necessário |
| Erro recuperável | Algo deu errado. | Não conseguimos salvar. Tente novamente. |
| Confirmação | Sucesso! (sem evidência) | Alterações salvas (somente após confirmação) |
| Oferta com automação | Revolucione com IA | Descrever a tarefa que a automação realmente resolve |

Os exemplos ilustram decisões de conteúdo, não strings obrigatórias.

## 2. Interface, continuidade e movimento

- **CORE:** composição organizada, eixos de alinhamento consistentes, semântica Fluent, legibilidade, hierarquia de ações e estados previsíveis. Evidenciar agrupamentos por proximidade e espaço antes de acrescentar cards, divisórias, ícones, badges ou sombras. Não centralizar texto nem alinhar por decoração sem avaliar leitura e composição.
- **EXPRESSIVE:** um protagonista visual por composição; intervenções editoriais têm propósito e não competem com a tarefa. Clean, Spark e Wild modulam expressão, nunca ordem de leitura, semântica, alvos, foco ou comportamento.
- **INTELLIGENCE:** resultado principal compreensível e revisável; detalhes, fontes e justificativas acessíveis no contexto. Revelação progressiva com controles explícitos e sem camadas desnecessárias. A pessoa consegue voltar, mudar uma escolha, continuar e recuperar trabalho sem recomeçar indevidamente. Preservar estado conforme privacidade e validade dos dados.
- Motion deve comunicar mudança real, orientar atenção ou expressar uma intenção editorial identificável. Usar as receitas e aliases de [Motion Foundations](../core/motion/README.md), não inventar escalas de duração. Efeito funcional discreto em tarefas recorrentes; gesto expressivo pontual conforme Clean/Spark/Wild. Evitar animações genéricas de entrada em todos os elementos.
- Nenhuma informação ou funcionalidade depende da animação. Estado final e feedback disponíveis imediatamente; reduced motion prevalece também sobre mídia, JS e efeitos de terceiros. Não usar brilho ou animação como sinal exclusivo de processamento; não simular espera nem progresso. Manter as restrições Flame de flashes, loops não essenciais e movimento de fundo.
- A transição de estado, o foco e a capacidade de agir não aguardam o fim de um efeito decorativo. Implementação consulta [Component Foundations](../ui/foundations/README.md) e os [critérios de acessibilidade](../accessibility/ACCESSIBILITY.md).

## 3. Interação humano–IA — autonomia proporcional ao risco

- Escolher primeiro a solução mais simples que resolva a tarefa. Usar regras determinísticas quando suficientes, identificando o resultado como tal. Não atribuir geração, análise, fonte, confiança ou inteligência ao que não as possui. IA é uma opção de implementação, não um requisito de experiência.
- Quando houver IA, explicitar sua participação na origem do conteúdo, suas capacidades/limites e, quando relevante, quais informações fundamentam a saída. Distinguir sugestões e hipóteses de fatos; oferecer acesso às fontes efetivamente utilizadas e indicar indisponibilidade. Explicar o critério de uma recomendação sem inventar confiança numérica nem exposição de raciocínio interno.
- Avaliar impacto, probabilidade de erro, sensibilidade de dados, reversibilidade e incerteza. Ajustar o nível de iniciativa e supervisão. Sugestões de baixo risco podem ser prontamente editadas ou recusadas. Operações externas relevantes, compartilhamento de dados ou decisões de alto impacto exigem revisão e autorização proporcionais, nunca consentimento presumido. Apresentar escopo, destino, dados, efeitos e irreversibilidade antes da confirmação; mudança de escopo invalida autorização anterior.
- Distinguir claramente a ação humana, a recomendação e a execução pelo sistema. A pessoa mantém autoridade final, com edição, revisão, cancelamento, interrupção e desfazer quando viável; quando não for reversível, informar isso antes. Não prometer que uma solicitação de cancelamento já interrompeu a execução.
- Mostrar estados reais e compreensíveis. Resultado parcial, fonte restrita, falha, estado desconhecido e limite de capacidade devem ter tratamento e recuperação. Não declarar enviado, salvo, publicado ou concluído sem confirmação. Quando a automação não puder ajudar, disponibilizar alternativa manual ou encaminhamento quando viável.
- Pedir feedback voluntário no contexto, sem prejudicar a tarefa; informar o que será compartilhado. Minimizar dados e preservar privacidade. O controle de UI não substitui autorização e segurança no servidor.

Os contratos de estado, proveniência, controle, segurança e acessibilidade de [Flame UI Intelligence](../ui/foundations/INTELLIGENCE.md) continuam sendo a especificação técnica.

## 4. Gate de qualidade — revisão de interfaces e entrega por agentes

Aplicar o gate aos fluxos afetados antes de considerar uma entrega pronta. No início, explicitar tarefa prioritária, contexto, camada (Core/Expressive/Intelligence), expressão, hipótese e riscos. Consultar regras e componentes existentes antes de propor novos. No fim, documentar evidência, exceção e pendência; "não aplicável" precisa de justificativa. Não confundir checklist preenchido com auditoria ou evidência de melhoria de conversão.

| Dimensão | Critério observável para aceite |
|---|---|
| Conteúdo | Título, conteúdo essencial e ação tornam a tarefa compreensível; textos redundantes removidos; CTAs correspondem às consequências; erros permitem recuperação. |
| UI | Hierarquia, alinhamento, espaçamento, legibilidade e componentes coerentes com os tokens e padrões Flame; um foco visual; sem clipping/overflow acidental. |
| Fluxo | Estados inicial, interação, retorno, vazio, carregamento, erro, recuperação e conclusão testados quando aplicáveis; dados preservados de acordo com escopo e privacidade. |
| Motion | Intenção de cada efeito justificável; transições não bloqueiam ações, não falsificam estados e respeitam redução de movimento. |
| Confiança e IA | Ator, dados, limites, proveniência pertinente, confirmação, cancelamento e estado final verificáveis; regras simples não rotuladas como IA. |
| Acessibilidade | Aplicar [Accessibility QA](../ui/foundations/ACCESSIBILITY-QA.md) e [Accessibility](../accessibility/ACCESSIBILITY.md); teclado, foco, nomes, temas, contraste, reflow, zoom e preferências testados nos fluxos relevantes. |
| Validação | Revisar renderização em viewport estreita e ampla e estados reais quando houver UI; corrigir problemas antes de aprovação de produção. Validar clareza e usabilidade com pessoas representativas quando possível; medir resultados antes de afirmar ganho. |

Em entregas documentais, verificar coerência, links e escopo; não alegar testes de interface que não foram executados. Em entregas de UI, apresentar evidências da implementação real; se não houver acesso ao ambiente de teste ou pessoas usuárias, registrar a limitação.

Exemplo de aplicação: um diagnóstico baseado em regras apresenta uma prioridade e a próxima ação; a lógica fica disponível sob demanda, as respostas podem ser revistas e o compartilhamento é opcional. Se o sistema apenas abre um rascunho de e-mail, o CTA diz isso — ele não informa que a mensagem foi enviada. Se houver IA generativa futura, aplicar os contratos de Intelligence sem confundir suas sugestões com a regra de negócio.

## Referências e relação com o Flame

Síntese autoral adaptada das documentações consultadas em 2026-12-18, sem importar componentes, linguagem visual ou identidade de terceiros.

**Intuit Content Design:** hierarquia de informação, ações previsíveis, labels, recuperação, tom e precisão sobre IA.
- [Product content design](https://contentdesign.intuit.com/product-and-ui/product-content-design/)
- [Actions](https://contentdesign.intuit.com/product-and-ui/actions/)
- [Fields](https://contentdesign.intuit.com/product-and-ui/fields/)
- [Errors](https://contentdesign.intuit.com/product-and-ui/errors/)
- [Confirmations](https://contentdesign.intuit.com/product-and-ui/confirmations/)
- [Writing about AI](https://contentdesign.intuit.com/ai/writing-about-ai/)
- [Voice and tone](https://contentdesign.intuit.com/voice-tone/)

**Atlassian Rovo UI:** assistência contextual, continuidade, controle, movimento intencional e tom.
- [AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines)
- [Motion](https://atlassian.design/rovo-ui/motion)
- [Voice and tone](https://atlassian.design/rovo-ui/voice-and-tone)

**GitLab Pajamas:** necessidade de IA, responsabilidade humana, risco, transparência e divulgação progressiva.
- [AI-human interaction](https://design.gitlab.com/patterns/ai-human-interaction)
- [Progressive disclosure](https://design.gitlab.com/patterns/progressive-disclosure)

Fluent 2 e as decisões aprovadas do Flame continuam a base de implementação. As regras acima não certificam conformidade: executar os testes pertinentes.

## 5. Gate de compreensão, motivação e narrativa

Em experiências comerciais e de serviço, aplicar [Narrativa, comunicação de valor e psicologia responsável](VALUE-STORYTELLING.md). Priorizar compreensão (educação, entendimento da oferta e transação) e motivação (valor, demonstração, acesso à prévia, humanidade e controle); revisar também confiança, custo e usabilidade. Registrar hipóteses e evidências; não converter vieses em padrões manipulativos nem prometer conversão.
