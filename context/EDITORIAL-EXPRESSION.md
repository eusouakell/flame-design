# Expressão editorial em interfaces de serviço (estudo V14)

A experiência da landing da Cereja Flamejante é um estudo de aplicação, não uma aprovação de novos tokens. O portal legado e o repositório divergem em tipografia. Não silenciar a divergência nem substituir as fundações até validar a combinação com Kell.

## O que a prática mostrou
- A marca é Cereja Flamejante; na interface, símbolo da chama sem texto rasterizado e nome em texto real. Preferir legibilidade e versão negativa quando necessária.
- A consultoria fala diretamente com a pessoa, sem rótulos de segmentos quando não ajudam. Explica o valor de uma ação, em vez de listar quantidades de perguntas, entregáveis ou etapas como proposta de valor. O diagnóstico mostra por onde começar, não uma promessa de resultado garantido.
- Repertório humano orienta as perguntas, a escolha e a validação. IA amplia o que vale a pena; não substituir contexto por automação. Separar fatos confirmados, hipóteses e exemplos ilustrativos. O diagnóstico atual é determinístico, não uma conversa com IA.
- Autoridade por experiência real, nome e retrato da consultora; recomendações reais distinguem-se de exemplos. Não copiar depoimentos ou retratos em laboratórios públicos. Newsletter/hobby fora da jornada de consultoria. Dados de contato revistos antes de enviar; incluir diagnóstico é escolha da pessoa.
- Anti-polish, neubrutalismo, colagem editorial, rabisco em gesto de caneta e texturas reais: contraste e composição intencionais. Não rotacionar o texto funcional ou deformar o alvo. Fundo Sakura não se aplica a esta landing, a pedido da marca. Enfeite que não produz significado, ritmo ou identidade sai.
- A operação precisa ficar Clean: controles nativos, foco, erro, feedback e progressão inteligíveis. Wild pode existir na área visual isolada, Spark na passagem editorial, nunca a custo da tarefa. Não colocar vídeo como principal forma de expressão.
- Grifo é marca-texto translúcido no trecho, não bloco opaco cobrindo a letra. Rabisco pode acompanhar destaque, sem simular ação.

## Card com finalidade e movimento
Card estático não promete clique. Card com destino único pode ser um link real ocupando a superfície. Borda sólida, sombra dura de 5 para 6 px no hover/foco, transição de feedback de até 150 ms; alvo, texto e foco ficam estáveis. Sem escala, perseguição de cursor ou loop. Pressão responde imediatamente, redução de movimento local e do sistema sempre têm prioridade; alto contraste usa contorno funcional. Em dispositivos sem hover, manter estados de seleção e foco. Padronizar pares de controles e bordas; a colagem fica na camada visual, não nas geometrias funcionais.

## Hipóteses tipográficas
- A — portal v2: Alice 400 em display, Nunito Sans no corpo, Licorice num gesto curto (piso 2,05 rem, até duas palavras), Rock Salt para intervenções de 3+ palavras, sem texto essencial nessas fontes manuscritas.
- B — repositório e specimen: Anybody 900 hero, 800 display; Inter no corpo/UI; Space Mono apenas metadados de verdade.
- C — experimento híbrido: Anybody em display, Nunito Sans no corpo/UI, Licorice como gesto pontual; Rock Salt somente nota de margem onde informa autoria, nunca interação.

Teste controlado: mesma copy, medida e ordem das ações; examinar título, parágrafo, diagnóstico e card. Pesos acordados: legibilidade/acessibilidade 30%, identidade 25%, hierarquia 20%, responsividade 15%, desempenho 10%. AA é gate mínimo; AAA é objetivo para contraste quando viável, não certificação. Identidade e hierarquia julgadas por avaliação especializada; evidência de usuário real requer testes com pessoas. Peso de arquivos não é benchmark de Core Web Vitals. Registrar resultados, falhas, fontes realmente carregadas e limitações antes de alterar os tokens.

[Laboratório comparativo](../playground/editorial-typography-lab.html) · [Specimen atual](../core/typography/specimen.html) · [Motion Foundations](../core/motion/README.md) · [Gate de qualidade](EXPERIENCE-QUALITY.md).

## Primeira rodada — resultado provisório (19 dez 2026)

Avaliação autoral/técnica, não teste com usuários. As três amostras foram observadas no navegador, sem overflow a 320, 390 e 441 px de largura de container (não viewport mobile). O título B ocupou 140 px a 320 px; A/C, 114 px. A 390 px: B 126 px; A/C 138 px. Controle de movimento reduzido confirmou transição de 0s; card B com teclado manteve 338 × 134 px, sombra 5→6 px e foco visível. Verificação de fonte por aparência e família CSS; FontFaceSet não pôde ser enumerado. Contrastes medidos: tinta/lima 12,49:1, cereja escura/lima 5,90:1, tinta/branco 17,72:1, cereja escura/branco 8,37:1. Nenhuma certificação WCAG; leitores de tela, zoom 200/400%, viewport real e LP completa ainda requerem teste.

| Critério | Peso | A | B | C |
|---|---:|---:|---:|---:|
| Legibilidade e acessibilidade | 30 | 23 | 28 | 24 |
| Identidade | 25 | 21 | 24 | 23 |
| Hierarquia | 20 | 16 | 19 | 17 |
| Responsividade | 15 | 14 | 13 | 14 |
| Desempenho (proxy) | 10 | 9 | 8 | 7 |
| Total | 100 | 83 | 92 | 85 |

Racional: B expressa melhor o contraste e a rebeldia da referência da Kell, sem enfraquecer “improviso” com letra fina; ocupa mais linhas no container menor. A é editorial, mas gesto cursivo reduz leitura; C é mais forte porém o contraste de pesos faz a palavra principal perder força. Peso bruto de conjunto WOFF local (não transferências medidas): A 236 KiB, B 274 KiB, C 318 KiB. Fontes hospedadas e subsetting mudam o peso real.

B é controle da próxima rodada, não escolha final. A responsável explicitou que todas as propostas podem ser refutadas. Avaliar D (Anybody + Nunito Sans), E (Bricolage Grotesque + Inter), F (Fraunces + Inter) com a mesma copy, sem letra manuscrita no título; Rock Salt pontual, apenas uma palavra em grafite/caneta, como comentário próximo do conteúdo. Metadados em mono apenas se forem metadados. Não instituir estas famílias como tokens aprovados.

### Refinamento da expressão
Rejeitar quadro dentro de quadro quando só duplica moldura. Usar um plano de composição, separação espacial, títulos, linhas e contraste; contornos de campos e nós de diagrama têm função e podem permanecer. No exemplo da landing: superfície branca única, contraplaca colorida externa, interior sem outro card. Rock Salt em uma única palavra existente (“Exemplo”), funcionalmente próxima da demonstração, na tinta/grafite. Evitar aplicar em frase inteira, CTA, rótulo ou texto essencial. Não acrescentar palavras decorativas só para usar a fonte.


## Segunda rodada — resultado provisório (19 dez 2026)

Navegador: screenshot e CSS computado em 441, 320 e 390 px de container. Seis amostras sem overflow. A 320 px, D e B ocupam 140 px de título (4 linhas), E e F 105 px (3 linhas) com 32 px. A 390 px e 441 px, D/E/F ocupam 128 e 144 px respectivamente. Os controles de escolha mediram 76 px de altura a 320 px. Sem teste de viewport móvel real, leitores de tela, zoom ou Core Web Vitals.

| Critério | Peso | D — Anybody/Nunito | E — Bricolage/Inter | F — Fraunces/Inter |
|---|---:|---:|---:|---:|
| Legibilidade | 30 | 28 | 29 | 28 |
| Identidade | 25 | 24 | 24 | 23 |
| Hierarquia | 20 | 19 | 19 | 18 |
| Responsividade | 15 | 13 | 15 | 15 |
| Desempenho (proxy) | 10 | 9 | 7 | 7 |
| Total | 100 | 93 | 94 | 91 |

E e D finalistas; diferença de 1 ponto não é significativa. E tem desenho orgânico e título mais econômico a 320 px. D conversa com a referência de display pesado, corpo Nunito e menor peso de fonte. F é alternativa editorial expressiva para manifesto, mas a serifa pesada compete com headings funcionais. Peso bruto do conjunto WOFF local oficial (com Rock Salt): D 247,5 KiB; E 436,7 KiB; F 431,1 KiB. Não é transferência de rede: fontes variáveis e subsetting alteram bytes. B ficou em 92 no primeiro teste. E abre a V14 comparativa por conveniência, não por aprovação; D também merece avaliação em tela inteira. Não declarar vencedor de marca até o teste comparativo com Kell.

## Sketch e linguagem zine

A referência é um caderno de raciocínio e um zine: croquis em tinta/grafite, trajetórias com setas, hachuras, anotações de margem, fotografias reais recortadas, contraste de impressão, tipo em grande escala. Não reproduzir os desenhos de referência; criar intervenções originais ligadas à função e ao significado. Diagramas são exemplos ilustrativos, não protótipos de controles de verdade. Contorno desenhado pode comunicar relação; não usar borda irregular em alvo funcional. Preferir uma superfície e um gesto, em vez de marca-texto, sombra, selo e rabisco disputando atenção. A textura mora nas contraplacas, não no texto. Deixar a interface Clean no diagnóstico, navegação e formulário, Spark nas seções editoriais e Wild somente na área visual da colagem. Mostrar autoria humana sem fingir que uma fonte manuscrita foi escrita à mão. Uma palavra pontual de Rock Salt em tinta, não frase completa. Fundo Sakura e creme não entram na landing. Remover desenhos decorativos em alto contraste/cores personalizadas, sem retirar conteúdo.

## Decisão de aplicação — Zine (20 dez 2026)

Kell selecionou Zine recortado após a rodada de refinamento/Unslop. V16/V17 aplicam Anybody em largura natural com Nunito Sans para corpo e interface; a escolha vale para a landing editorial de serviço e não altera tokens canônicos multiplataforma. Contraplacas, textura de impressão e croquis originais apenas em áreas editoriais; cabeçalho e rodapé orientam, com navegação funcional, assinatura negativa, preferências de leitura e links diretos. A narrativa de valor orienta a V17: [guia e Lever](VALUE-STORYTELLING.md). Testes em usuários, tecnologias assistivas e validação completa da release ainda necessários.
