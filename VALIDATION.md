# Validação — ITIL v5 e AI-901

## Cozinha — pronúncia somente após acerto e mais lenta — 23/12/2026

O motor de resposta notifica o item validado antes do avanço. A voz lê essa palavra, incluindo a última resposta da rodada, em velocidade 0,75 (antes 0,85). Abrir, selecionar, ampliar, digitar e errar ficam em silêncio. Ouvir último acerto repete somente uma resposta já acertada; fica desabilitado antes do primeiro acerto e após erro/reinício. Reativar o som não toca uma palavra nova. Vozerio atrasado mantém o último acerto como alvo, e erro/reinício cancela falas pendentes.

Teste english-kitchen-audio atualizado: 36 acertos e palavra final, velocidade, silêncio antes de acertar e após erro, alias, avanço para outro campo sem ler a resposta seguinte, repetição restrita ao último acerto, silêncio ao navegar e reativar som, vozes atrasadas e limpeza. Edge headless: **97/97 verificações**, com síntese simulada, em computador 1440×1050 e celular 390×844. Relatório: .qa/kitchen-correct-audio-report.json.

## Cozinha — pronúncia automática em inglês — 23/12/2026

Pronúncia pelo SpeechSynthesis para os 36 nomes principais, na abertura e seleção de itens e nos avanços automáticos. Uma voz en-US é preferida; outra voz inglesa serve de alternativa. A voz anterior é cancelada antes de tocar outra. Incluídos Ouvir novamente e Som ligado/desligado, com foco de teclado preservado. A fala não é repetida ao ampliar, digitar ou redimensionar. Rascunhos e sequência são preservados. Ao sair por menu, aba ou curso, a fala para e os listeners são removidos. Ocultar a página interrompe a fala, mantendo o botão de repetição utilizável ao retornar.

A síntese trata vozes carregadas tardiamente, ausência de voz inglesa, indisponibilidade da API, falhas e bloqueio de reprodução automática, sem impedir a escrita. Teste english-kitchen-audio cobre os 36 nomes, idioma, preferência/alternativa, cancelamento, repetição, silêncio, erros, vozes atrasadas, revisão após conclusão e limpeza. Edge headless: **105/105 verificações** em 1440×1050 e 390×844, com síntese simulada para testar eventos sem reproduzir som. O navegador real listou 49 vozes inglesas; a qualidade audível não foi avaliada automaticamente. Capturas inspecionadas: .qa/kitchen-voice-desktop.png e .qa/kitchen-voice-mobile.png. Relatório: .qa/kitchen-voice-report.json.

## Cozinha e mesa — sequência aleatória por abertura — 23/12/2026

Cada abertura sorteia uma permutação dos IDs dos itens com Fisher–Yates. Aberturas consecutivas não repetem a lista anterior. A ordem é própria de cada tentativa: renderização, troca de abas, rascunhos, erros e Recomeçar não sorteiam novamente. Campos da mesa, botões e filtros da cozinha, avanço automático e foco inicial/de reinício seguem a sequência sorteada. Números, coordenadas e respostas permanecem ligados aos objetos originais. Corpo Humano mantém sua ordem.

Testes english-kitchen-game, english-tableware-game, english-body-game e english aprovados. RNG fixo cobre permutações completas, ausência de repetições consecutivas e preservação da numeração. Edge headless: **85/85 verificações** em computador 1440×1050 e celular 390×844, com múltiplas aberturas dos dois games, ordem estável na tentativa, foco, números, avanço, filtros, erro após 35/cinco acertos, conclusão, novo sorteio ao reabrir e layout sem transbordamento. Relatório: .qa/shuffled-diagrams-report.json.

## Itens de cozinha — preenchimento junto ao objeto — 23/12/2026

A caixa com nome em português, entrada em inglês e confirmação foi movida para dentro da foto. Uma seta verde liga a borda da caixa ao ponto do objeto selecionado. Há um campo por vez, avanço automático no acerto, botões Anterior/Próximo e seleção livre dos 36 itens pelos botões abaixo. Filtros, rascunhos, acertos, sinônimos, reinício integral ao errar e conclusão foram preservados. A posição é calculada na escala real da foto, com alvo fora da caixa; ampliação e redimensionamento recalculam caixa e seta. No celular, a imagem rola localmente e acompanha o campo.

Edge headless: **166/166 verificações** em 1440×1050, 800×1000 e 390×844, incluindo geometria e alvo dos 36 itens em cada largura, campos legíveis dentro da cena e da área visível, filtros, rascunhos, Enter, avanço, leitura de itens acertados, zoom, erro após 35 acertos, conclusão de 36, repetição, permissões, IDs e movimento reduzido. Capturas inspecionadas de geladeira, pia, planta e lixeira: .qa/kitchen-overlay-{item}-{desktop,tablet,mobile}.png. Relatório: .qa/kitchen-overlay-report.json. O motor compartilhado ganhou um callback opcional após renderizar para posicionar o campo; Corpo Humano e Utensílios de mesa mantêm seus layouts.

## Itens de cozinha — 36 itens e campos compactos — 22/12/2026

Acrescentados prato, taça, janela, persiana, bancada, puxador, planta e faca aos 28 itens originais. A opção Todos exibe os 36 campos e destaca na fotografia o objeto do campo focado. Cinco filtros mantêm a navegação por tema, com sete itens nos quatro primeiros e oito em Mais itens. O layout usa nome e campo na mesma linha, em três colunas no computador, duas no tablet e uma no celular. Quadros de aproximadamente 62–64 px substituem os anteriores de cerca de 126 px.

Testes english-kitchen-game, english-body-game, english-tableware-game e english aprovados; sintaxe e git diff --check sem erros. Edge headless: **49/49 verificações**, em 1440×1050 e 390×844. Conferidos os cinco grupos, foco e destaque em Todos, campos sem cortes, ampliação local, Enter, sinônimos, rascunhos, erro após 35 acertos limpando toda a rodada, conclusão dos 36, movimento reduzido, repetição, permissões e IDs únicos. Capturas inspecionadas: .qa/kitchen-compact-desktop.png, .qa/kitchen-compact-mobile.png e .qa/kitchen-extras-desktop.png. Relatório: .qa/kitchen-game-report.json.

## Inglês para iniciante — verbos cumulativos e Módulo 10 — 22/12/2026

Renomeados os títulos e as marcações automáticas: Desafio Módulo 1, Memorização 5 Verbos e Revisão Geral Verbos. Incluídos os oito novos conjuntos fornecidos, dos Módulos 3 a 9 · Parte 1, totalizando dez conjuntos de cinco verbos. As nove revisões acumulam 10, 15, 20, 25, 30, 35, 40, 45 e 50 verbos, na ordem informada. Os sentidos em português foram preservados, incluindo as distinções de do/make e pistas diferentes de go back/come back. A memorização mantém flashcards com giro, associação e três rodadas de escrita; cada revisão exige uma única sequência sem erros.

Atividades agora podem pertencer ao vídeo de uma parte. O Módulo 6 tem cinco etapas por parte, com IDs separados e dez etapas totais. O Módulo 9 · Parte 1 tem memorização e revisão; a parte 2 continua com vídeo, somando seis etapas no módulo. O novo Módulo 10 incorpora exatamente NPC825DRYyM com si=wbQTRHs9V9LqAlwM, referrerpolicy e tela cheia. O curso tem dez módulos e 12 vídeos. Conclusões antigas dos Módulos 1 e 2 e marcações de vídeo mantêm seus IDs e permanecem válidas.

Testes beginner-cumulative-verbs, beginner-challenge (dez conjuntos), beginner-review, beginner-module-game, beginner-english e beginner-progress aprovados. Edge headless: **137/137 verificações**, em 1440×1050 e 390×844, cobrindo os dez conjuntos, todas as revisões de 10–50 verbos, erro na última resposta de cada revisão, erro após 14 acertos na parte 2 do Módulo 6, independência entre partes, progresso agregado, preservação dos registros antigos e iframe, nomes, IDs únicos, conteúdo somente em vídeo nas partes sem vocabulário e persistência de 100% em todos os módulos após recarga. Capturas inspecionadas: .qa/beginner-module-1-renamed-desktop.png, .qa/beginner-module-6-part-2-renamed-mobile.png e .qa/beginner-review50-mobile.png. Relatório: .qa/beginner-cumulative-verbs-report.json.

## Inglês do Zero — Itens de cozinha — 22/12/2026

Sexto game do menu, com 28 alvos revisados individualmente na versão limpa da imagem do aluno. Nomes e variantes foram comparados com referências de ensino e dicionários; os pontos foram inspecionados visualmente. Pia/cuba, torneira, pano, cooktop, forno, panela e chaleira têm alvos distintos. Detalhes dos 28 nomes, alternativas, coordenadas e fontes em `KITCHEN_VALIDATION.md`; imagem e prompt em `assets/english/kitchen-scene.png` e `KITCHEN_PROMPT.md`.

Quatro grupos de sete campos reduzem a sobreposição de setas, com uma contagem compartilhada de 28. Há ampliação da imagem com rolagem local. Os acertos e rascunhos sobrevivem à troca de grupo e às abas do curso. Um erro limpa todos os grupos, inclusive após 27 respostas corretas. Completar um grupo foca o próximo item pendente; recomeçar restaura o primeiro grupo e o tamanho da imagem. A conclusão tem efeito visual com movimento reduzido respeitado. O motor comum recebeu apenas pontos de extensão para foco e reinício por grupo.

Testes `english-kitchen-game`, `english-body-game`, `english-tableware-game`, `english` e `beginner-english` aprovados. Edge headless: **43/43 verificações** do novo game, **31/31 de Utensílios de mesa** e **27/27 de Corpo Humano**, em desktop 1440×1050 e celular 390×844. Cobertura de grupos, imagens carregadas, ampliação, alias, Enter, foco, rascunhos, reinício integral, conclusão, movimento reduzido, permissões, IDs únicos e isolamento entre games. Relatório: `.qa/kitchen-game-report.json`; capturas dos quatro grupos: `.qa/kitchen-{structure,preparation,counter,environment}-{desktop,mobile}.png`.

## Inglês do Zero — Utensílios de mesa — 22/12/2026

Quinto card do menu Game, com seis itens da referência: guardanapo, garfo de mesa, prato raso, copo, faca de mesa e colher de sopa. A imagem foi editada com `image_gen` para remover todo o texto e as marcações originais; os números e as linhas são sobrepostos pelo site. Os campos aceitam expressões completas e equivalentes simples. Um erro, inclusive após cinco acertos, limpa todos os campos, acertos e rascunhos, mostra a correção e retorna o foco a Guardanapo. Concluir seis respostas ilumina a mesa, respeitando movimento reduzido.

Corpo Humano e Utensílios compartilham o novo motor `english-diagram-game.js`, preservando jogos e IDs separados. Testes `english-tableware-game`, `english-body-game`, `english-numbers`, `english-calendar-games`, `english` e `beginner-english` aprovados. Os rótulos foram simplificados para Guardanapo, Garfo, Prato, Copo, Faca e Colher, com napkin, fork, plate, glass, knife e spoon nas correções. Edge headless: **31/31 verificações** do novo game e **27/27 do Corpo Humano**, em desktop e celular. Cobertura: imagem carregada, layout, Enter, rascunhos preservados, reinício integral, equivalências, conclusão, movimento reduzido, repetição, navegação entre abas, isolamento entre jogos, permissões e IDs únicos. Relatórios: `.qa/tableware-game-report.json` e `.qa/body-game-report.json`; capturas: `.qa/tableware-game-desktop.png` e `.qa/tableware-game-mobile.png`. Prompt final: `assets/english/TABLEWARE_PROMPT.md`.

## Corpo Humano — ilustração anatômica realista — 22/12/2026

Substituídos os traços do boneco e do detalhe posterior por PNGs anatômicos realistas com transparência, gerados pela ferramenta integrada `image_gen`. A versão final mostra musculatura facial e craniana, sem cabelo, vestuário ou genitais. Arquivos em `assets/english/human-body-muscles-front.png` e `human-body-muscles-back.png`; prompts finais em `assets/english/IMAGE_PROMPTS.md`. Linhas foram reposicionadas para a nova anatomia, e as imagens preservam suas proporções. Campos, vocabulário e reinício integral por erro foram mantidos.

URLs das imagens são resolvidas em relação ao script, inclusive em subpastas como GitHub Pages. `english-body-game` aprovado; Edge headless: **27/27 verificações aprovadas** em computador e celular, incluindo carregamento e decodificação de ambas as imagens, conclusão animada e alternativa com movimento reduzido. Capturas finais inspecionadas em `.qa/body-game-desktop.png` e `.qa/body-game-mobile.png`.

## Inglês do Zero — Corpo Humano — 22/12/2026

Novo card no menu Game, separado das regras de vidas dos treinos anteriores. Inclui 19 termos da imagem de referência, campos em inglês ao lado dos nomes em português, boneco vetorial nas cores do tema, pontos numerados, linhas e detalhe posterior para costas. No celular, o desenho aparece acima dos campos com números correspondentes. Cada formulário tem label, confirmação por Enter ou botão e foco no próximo campo pendente. Acertos deixam os campos somente para leitura e iluminam os pontos. Um erro limpa todos os acertos e rascunhos, mostra a correção escapada e foca Cabeça. Concluir tudo aciona brilho e partículas no corpo, com alternativa estática para movimento reduzido.

Testes `english-body-game`, `english-numbers`, `english-calendar-games` e `english` aprovados. O teste novo verifica reinício após 18 acertos, ordem livre, rascunhos preservados após acerto, campos limpos após erro, bloqueio de respostas após conclusão, repetição e permissões. Edge headless: **25/25 verificações aprovadas**, em 1440×1050 e 390×844, cobrindo os quatro cards, 19 campos/pontos, layout sem transbordamento, teclado, limpeza integral após erro, conclusão animada, movimento reduzido, navegação entre abas, IDs únicos e bloqueio após revogar acesso. Relatório: `.qa/body-game-report.json`; capturas: `.qa/body-game-desktop.png`, `.qa/body-game-mobile.png` e `.qa/body-game-complete-desktop.png`.

## Módulo 2 — Desafio de verbos e Revisão Geral — 22/12/2026

O Módulo 2 usa Go, go out, go back, come e come back no mesmo Desafio de três níveis: flashcards com giro, associação e escrita com 15 acertos consecutivos. “Go back” e “come back” têm dicas distintas: voltar (ir de volta) e voltar (vir de volta). A Revisão Geral fica abaixo, reunindo os dez verbos dos dois módulos e exigindo uma única sequência perfeita. Erro, inclusive na décima resposta, limpa o campo e reinicia a revisão. A conclusão é automática depois dos dez acertos; não há vidas. Mensagens do motor compartilhado respeitam uma ou três rodadas.

O módulo soma cinco etapas de 20%: vídeo, três níveis do Desafio e revisão. Progresso, campos e partidas são separados entre atividades e módulos. Uma conclusão anterior apenas do vídeo passa a representar 20%, preservando a marcação do vídeo. O Desafio e a revisão podem ser praticados independentemente; os níveis internos do Desafio continuam sequenciais.

Testes `beginner-challenge` (ambos os módulos), `beginner-review`, `beginner-progress`, `beginner-english` e `beginner-module-game` aprovados. Edge headless: **69/69 verificações aprovadas** em desktop 1440×1050 e celular 390×844, incluindo o fluxo anterior, os dois novos games, reinício após 14 acertos no Desafio e nove na revisão, normalização de expressões, campos independentes, marcações automáticas, porcentagem 0–100%, preservação do iframe e das conclusões do Módulo 1. Relatório: `.qa/beginner-challenge-progress-report.json`; captura: `.qa/beginner-module2-review-mobile.png`.

## Progresso por módulo e Desafio de três níveis — 22/12/2026

O curso iniciante mostra porcentagem de conclusão por módulo. Vídeos têm marcação manual **Assisti a este vídeo**; o game principal e os níveis do Desafio registram conclusão automaticamente. O Módulo 1 soma cinco etapas de 20% (vídeo, game e três níveis); os Módulos 6 e 9 somam duas etapas de 50%. O estado é separado por conta, persiste ao recarregar e permite desmarcar vídeos. Registros ilegíveis são preservados e falhas de gravação exibem aviso. Conclusões antigas ao desenvolvimento desta função não são inferidas retroativamente.

O Desafio, abaixo do game principal, usa Have/ter, Want/querer, Need/precisar, Like/gostar e Use/usar: flashcards com revelação obrigatória; associação em colunas, traduções embaralhadas e feedback verde/vermelho; escrita com três rodadas perfeitas das cinco palavras. Qualquer erro no nível 3 reinicia os 15 acertos, preservando os níveis anteriores. Concluir esse nível marca o Desafio automaticamente. Os dois games usam IDs de campo diferentes e atualizam só seus próprios contêineres, preservando o iframe do vídeo.

As dicas do game principal foram simplificadas conforme a nova lista: Depressa, que, Oi, Sim, Absolutamente, Claro, Onde, Não, Eu e Combinado. A regra de três rodadas das dez palavras foi preservada.

Os flashcards agora usam somente o próprio cartão: primeiro clique revela a tradução com giro de 180° em 0,5 segundo; segundo clique mostra a próxima palavra. No último cartão, o segundo clique conclui o nível 1 e abre a associação. A revelação preserva o elemento para animar, as faces têm visibilidade acessível atualizada e o novo cartão recebe foco. Espaço e Enter funcionam como no botão nativo; a preferência por movimento reduzido desativa a transição.

`beginner-progress`, `beginner-challenge`, `beginner-english`, `beginner-module-game`, `english-numbers` e `english-calendar-games` aprovados; `english`, `quiz`, `history`, `game` e `security-center-course` também passaram. Na revisão dos flashcards, `beginner-challenge` foi atualizado e aprovado. Edge headless: **51/51 verificações aprovadas** em 1440×1050 e 390×844, cobrindo giro, teclado, foco, movimento reduzido, fluxo 0–100%, checkboxes automáticos, níveis bloqueados/liberados, erro de associação, reinício da escrita após 14 acertos, persistência após recarga, separação por conta, 50% por parte e preservação do player. Relatório local: `.qa/beginner-challenge-progress-report.json`; capturas: `.qa/beginner-flashcard-mobile.png`, `.qa/beginner-challenge-pairs-mobile.png` e `.qa/beginner-progress-desktop.png`.

## Inglês para iniciante — vídeos dos Módulos 3 a 9 — 22/12/2026

Foram acrescentados nove vídeos nos Módulos 3, 4, 5, 6 (duas partes), 7, 8 e 9 (duas partes), preservando todos os IDs do YouTube e parâmetros `si` fornecidos. O curso agora tem nove módulos e 11 vídeos. Os Módulos 6 e 9 agrupam as partes 1 e 2 na mesma pasta e começam pela primeira parte. A seleção mantém a pasta do módulo aberta. Os novos módulos apresentam somente vídeos.

`beginner-english`, `beginner-module-game` e `security-center-course` aprovados. A integração verifica todos os links, parâmetros, ordem das partes, contagens, isolamento do game e permissões. Edge headless: **67/67 verificações aprovadas** em 1440×1050 e 390×844, cobrindo os nove módulos, navegação nas duas partes dos Módulos 6 e 9, pastas abertas e ausência de transbordamento horizontal ou erros JavaScript. A reprodução continua sendo fornecida pelo YouTube. Relatório: `.qa/beginner-modules-3-9-report.json`; capturas: `.qa/beginner-module-6-mobile.png` e `.qa/beginner-module-9-desktop.png`.

## Módulo 1 — três rodadas perfeitas — 22/12/2026

O game do Módulo 1 agora exige três sequências completas das dez palavras, sem erros: 30 respostas corretas consecutivas. O modo de vidas foi removido somente desta atividade. As telas mostram a palavra atual, rodadas completas (0 a 3) e acertos consecutivos (0 a 30). Ao terminar uma rodada, a próxima começa automaticamente pela primeira palavra. Qualquer resposta errada mostra o erro e a correção, limpa e refocaliza o campo, volta à primeira palavra e zera todas as rodadas. Respostas vazias não alteram o progresso. O resultado aparece apenas após o trigésimo acerto consecutivo. Os games de números, dias e meses mantêm suas regras anteriores.

`beginner-module-game`, `beginner-english`, `english-numbers`, `english-calendar-games` e `english` aprovados. O teste específico cobre erro após 29 acertos, reinício integral, ausência de vidas, transição automática entre rodadas, conclusão somente após 30 acertos e isolamento de permissões. Edge headless: **109/109 verificações aprovadas** em computador e celular, incluindo a preservação do iframe durante as três rodadas e os reinícios.

## Inglês para iniciante — game do Módulo 1 e vídeo do Módulo 2 — 22/12/2026

O Módulo 1 mantém seu vídeo e apresenta abaixo dele o treino das dez palavras fornecidas (Hurry, What, Hi, Yes, Absolutely, Sure, Where, No, Me e Deal). Todos os significados fornecidos aparecem em português; as respostas exigem a palavra em inglês. O Módulo 2 incorpora `fVZhgNAXMd0` com o parâmetro `si` fornecido e não apresenta game.

O motor de escrita foi extraído para `english-writing-game.js` e reutilizado nos dois cursos. As regras anteriores foram preservadas: três corações, correção e histórico de erros, campo limpo e focado após erro, avanço imediato no acerto, reinício após três erros, repetição dos erros e parabéns. O game incorporado atualiza somente seu contêiner, preservando o elemento do player. O vocabulário fica em `beginner-english-data.js`. A montagem verifica permissão, conta atual, módulo ativo e se o contêiner continua na página.

`beginner-module-game`, `beginner-english`, `english-numbers`, `english-calendar-games`, `english` e `security-center-course` aprovados. Edge headless: **105/105 verificações aprovadas** em 1440×1050 e 390×844, incluindo posição do game abaixo do vídeo, conclusão das dez palavras sem substituir o iframe, corações/reinício, troca entre módulos, Módulo 2 sem game e abertura direta pela lista de módulos. Capturas: `.qa/beginner-module-1-game-mobile.png` e `.qa/beginner-module-2-desktop.png`.

## Inglês para iniciante — Módulo 1 — 21/12/2026

Novo curso independente (`ingles-iniciante`) com permissão própria no cadastro, menu de módulos e apenas o vídeo YouTube `S45kHeWnT0M` no Módulo 1. O player preserva o parâmetro `si` informado e a política `strict-origin-when-cross-origin`, adicionando a origem do portal para incorporação. A integração reutiliza a biblioteca de vídeos responsiva. A lista de módulos é extensível em `BEGINNER_ENGLISH_VIDEO_LIBRARY`, em `videos.js`.

`beginner-english` aprovado: permissão própria, acesso separado do piloto, um módulo e um iframe, URL exata, tela cheia, retorno à lista, rejeição de índice inexistente e revogação de acesso. `security-center-course`, `english`, `english-calendar-games`, `quiz`, `question-metrics`, `game` e `history` também passaram. Os mocks da biblioteca de vídeos foram atualizados para fornecer `modulesFor`; contagens administrativas foram ajustadas para sete cursos.

Edge headless: **87/87 verificações aprovadas**, em computador (1440×1050) e celular (390×844). Incluem a seleção do curso, Módulo 1, iframe do vídeo correto, política de referência, tela cheia, ausência de transbordamento e navegação de volta ao módulo e ao portal. A validação verifica a incorporação e a interface; a reprodução é fornecida pelo YouTube. Capturas em `.qa/beginner-english-desktop.png` e `.qa/beginner-english-mobile.png`.

## Games de dias da semana e meses — 21/12/2026

O menu **Inglês do Zero → Game** oferece três treinamentos: números (40 itens), dias da semana (segunda-feira a domingo, sete itens) e meses (janeiro a dezembro, 12 itens). Os dois novos games compartilham o fluxo de escrita, avanço automático, três vidas, histórico de erros e mensagem de parabéns. O terceiro erro reinicia a lista completa do tema escolhido, inclusive ao praticar somente erros. Há opção de escolher outro game e repetir o mesmo tema.

`english-calendar-games`, `english-numbers`, `english` e `english-accounts` aprovados. O novo teste verifica as 19 traduções, ordem, nomes completos, aceitação de maiúsculas/minúsculas, contagens, pontuação, tentativas, vidas, repetição dos erros, retorno ao tema correto e conclusão. Edge headless: **73/73 verificações aprovadas**, em 1440×1050 e 390×844, com navegação pelos três games, conclusão dos dias/meses, foco e limpeza do campo, vidas e reinício. Sem erros JavaScript ou transbordamento horizontal. Capturas locais: `.qa/english-games-menu-desktop.png`, `.qa/english-weekdays-mobile.png` e `.qa/english-months-mobile.png`.

## Game de escrita de números em inglês — 21/12/2026

Ampliação da lista: dez mil até cem mil, em intervalos de dez mil, inseridos entre mil e milhão. O Game agora tem 40 números e mostra a contagem obtida do banco. `english-numbers` aprovado com a ordem completa, respostas dos 40 números, pontuação, vidas e reinício; `english` também aprovado.

Sistema de vidas: três corações por rodada; cada erro limpa e refocaliza o campo, mantém a palavra digitada no histórico com a correção e consome uma vida. No terceiro erro, a lista completa recomeça com contadores zerados e três vidas novas, preservando os erros da rodada anterior para consulta. Respostas vazias não consomem vidas e acertos não recuperam corações. `english-numbers` e `english` aprovados. A validação atual no Edge passou em **49/49 verificações** nas duas resoluções, incluindo limpeza do campo, exibição do erro, perda de vida e reinício da lista completa mesmo após uma rodada reduzida de revisão. Capturas: `.qa/english-numbers-lives-desktop.png` e `.qa/english-numbers-lives-mobile.png`.

Ajuste posterior: acertos agora avançam imediatamente, sem mensagem intermediária nem botão **Próximo número**. O campo da próxima pergunta recebe foco vazio e o último acerto abre diretamente o resultado. O teste `english-numbers` foi atualizado para validar o fluxo, preservando a contagem de tentativas e a repetição dos erros.

Menu **Inglês do Zero → Game** com os 30 números fornecidos, de dez a bilhão. `node tests/english-numbers.test.mjs` aprovado: traduções, ordem, grafia, variantes de cem/mil/milhão/bilhão, rejeição de algarismos, correção, bloqueio até acertar, pontuação de primeira tentativa, prevenção de confirmação duplicada, repetição dos erros, retomada entre abas do curso e permissões. Os testes `english` e `english-accounts` também passaram.

Edge headless: **41/41 verificações aprovadas** em computador (1440×1050) e celular (390×844), incluindo as 23 verificações anteriores do piloto e 18 do novo Game. As duas telas completaram os 30 números, exibiram a pontuação esperada e repetiram apenas o número errado; sem transbordamento horizontal ou erros JavaScript. Capturas em `.qa/english-numbers-desktop.png` e `.qa/english-numbers-mobile.png`.

## Piloto de inglês Pré-A1 ao A1 — 21/12/2026

- `node tests/english.test.mjs`: aprovado. Integridade das 15 aulas, 60 expressões e 45 exercícios; respostas, conclusão, retomada, revisões, isolamento, armazenamento ilegível, ausência de voz, importação com confirmação, validação de arquivo e mesclagem sem duplicar expressões.
- `node tests/english-accounts.test.mjs`: aprovado. Acesso do administrador, concessão explícita ao aluno, chave de progresso por conta e revogação sem liberação automática posterior.
- `node tests/security-center-course.test.mjs`: aprovado com contagens atualizadas para seis cursos (cinco se o material SC estiver indisponível).
- Edge headless: **23/23 verificações aprovadas**, em 1440×1050 e 390×844. Navegação pelo menu, layout sem transbordamento, exercícios, conclusão, 15 aulas na trilha, revisão, retomada após recarregar, prévia de importação, mesclagem e retorno ao portal. Sem erros JavaScript. Relatório e capturas locais em `.qa/english-browser-report.json`, `.qa/english-desktop.png` e `.qa/english-mobile.png`.
- Verificação completa: **12 arquivos de teste aprovados e quatro com falhas anteriores ao piloto**. `accounts`, `luciano` e `william` ainda esperam permissões sem `raciocinio`; o mesmo erro foi reproduzido carregando `accounts.js` original do Git em cópias isoladas dos testes. `videos-oficiais` usa um contexto VM sem `navigator`, exigido pelo código atual de vídeo. Esses problemas não impedem os testes específicos de inglês nem a navegação validada no Edge.

A voz audível não foi avaliada automaticamente. Escrita livre e fala são práticas com autoavaliação, sem certificação de nível. Consulte [ENGLISH_PILOT.md](ENGLISH_PILOT.md).

## Pausa de 0,30 segundo entre letra e alternativa — 04/12/2026

A pausa passou de 550 ms para 300 ms nos quatro MP3 compartilhados das letras A/B/C/D e na leitura de contingência pelo navegador. O gerador e o manifesto registram a nova duração; os nomes dos arquivos e as versões dos scripts foram atualizados para evitar reprodução em cache da pausa anterior. Uma comparação dos manifestos confirmou que enunciados, alternativas, explicações, voz e ritmo foram preservados. A análise dos quatro MP3 encontrou silêncios finais entre 0,292 e 0,300 segundo, conforme a resolução do áudio. Os arquivos anteriores foram guardados somente na área local de QA.

Os testes de áudio conferem os 300 ms tanto na sequência das alternativas quanto no temporizador da voz do navegador. A leitura continua iniciando pelo enunciado, e o áudio da correção continua facultativo pelo botão na explicação.

## Leitura direta e explicação facultativa no Game — 04/12/2026

A narração inicia pelo enunciado, sem anúncio de número da rodada ou pontuação. Confirmar uma alternativa cancela a leitura corrente e apresenta a correção por texto, sem reproduzir resposta ou explicação automaticamente. O ícone de áudio no painel da explicação inicia a leitura da resposta correta e do comentário somente quando acionado, tanto após acerto quanto após erro. O botão respeita o silenciamento; reativar a voz durante a correção também aguarda uma solicitação explícita.

As 14 suítes passaram. Os testes de áudio verificam o enunciado como primeiro trecho, a ordem dos MP3 após embaralhamento e a pausa de 550 ms entre letra e alternativa. Os testes do Game cobrem cancelamento ao confirmar, ausência de leitura automática em acertos/erros, botão indisponível antes de responder, leitura por clique sem alterar métricas ou pontuação, silenciamento, reativação na correção e ausência de suporte a voz. No navegador, o primeiro MP3 correspondeu diretamente ao enunciado; confirmar removeu o elemento de áudio; o ícone iniciou a reprodução e o silenciamento a interrompeu. Não houve erros no console nem transbordamento horizontal. Captura: `.qa/game-optional-explanation.png`, fora do Git.

## Áudio gravado no Game ITIL — 03/12/2026

As 194 questões dos três bancos ITIL receberam enunciados, alternativas e explicações narrados com Microsoft Daniel (pt-BR), ritmo +12%, pausa de 550 ms após as letras e sem saudação de abertura. Foram gerados 773 MP3 únicos, totalizando 66,9 MiB; o maior arquivo tem menos de 1 MiB. Todos foram decodificados com FFmpeg sem erros. O servidor local entrega os arquivos como `audio/mpeg`, e o Game carrega somente a sequência em reprodução.

As 14 suítes de testes passaram. `tests/game-audio.test.mjs` confere a cobertura e os textos das 194 questões, existência dos arquivos, mapeamento após embaralhamento, letra correta na correção, pausa sem duplicação, ausência da saudação, substituição por voz do navegador quando o áudio falta ou o texto muda, cancelamento, eventos concorrentes de falha e orientação quando o navegador bloqueia autoplay. As regressões de pontuação, histórico, contas, métricas, simulados, outros cursos e vídeos foram preservadas.

No navegador, uma fixture local com usuário de QA separado confirmou a reprodução dos MP3 até a conclusão da leitura, correção com alternativa embaralhada, próxima rodada, repetição, silenciamento/reativação e interrupção ao voltar ao curso. Não houve erros no console nem transbordamento horizontal. Captura: `.qa/itil-game-audio.png`. A tela real de login foi conferida em `http://localhost:8081/`, sem autenticar ou modificar contas reais.

Reexecutar: `node tests/game-audio.test.mjs` e `node tests/game.test.mjs`. Regenerar o áudio: `node scripts/prepare-itil-audio.mjs` seguido de `scripts/generate-itil-audio.ps1` no Windows com a voz Daniel e FFmpeg.

## Dificuldade adaptativa por questão ITIL — 03/12/2026

`tests/question-metrics.test.mjs` verifica 194 IDs únicos, score suavizado, neutralidade com menos de cinco respostas, ordenação crescente da partida, cotas 6/5/5, integridade dos gabaritos, coleta comum em quiz e Game, persistência, isolamento por usuário, retomada e repetição sem duplicação, nova tentativa, progresso legado, exclusão dos outros cursos e falhas de armazenamento. Também verifica que registros de abas distintas não se substituem e que o score exibido não muda durante a partida. As estatísticas começam nas novas respostas confirmadas.

As 13 suítes passaram. Uma comparação com a versão anterior confirmou que os enunciados, alternativas, gabaritos e explicações das 194 questões foram preservados, acrescentando somente os IDs. No navegador, a partida com dados de teste exibiu score 22,2/100 e zero erros em cinco respostas na primeira rodada; a confirmação manteve o score da partida e mostrou a correção normalmente. Não houve transbordamento horizontal em 1280 px. Captura: `.qa/game-adaptive.png`, fora do Git.

## Game ITIL v5 — 03/12/2026

O teste do Game também cobre o histórico de pontuações: vitória, erro e parada confirmada; registro imediato e único; pontuação zero; datas no horário de Brasília; ordenação; persistência após recarga; isolamento por usuário; paginação; ausência de registros para partidas abandonadas; dados inválidos e falhas de gravação sem interromper o resultado.

As 12 suítes automatizadas passaram. `tests/game.test.mjs` cobre a exclusividade do menu ITIL, dezesseis perguntas dos três simulados na proporção 6/5/5, ausência de enunciados repetidos, preservação dos bancos e dos gabaritos após embaralhamento, vitória com dezesseis acertos e conferência dos 16 valores da escala, erro, confirmação de parada e rejeição de resposta sem seleção ou duplicada. A voz é testada com um sintetizador controlado: sequência de pergunta e quatro alternativas, escolha de português do Brasil, repetição, cancelamento de callbacks antigos ao sair e funcionamento por texto sem suporte a voz. A saída por navegação e encerramento da sessão também é coberta.

A interface foi inspecionada no navegador em larguras de 494 e 1280 px, sem transbordamento horizontal. Foram acionados o menu, o início da partida, Ouvir novamente, seleção, confirmação, correção, próxima pergunta e silenciamento/reativação. O navegador exibiu o estado de narração; a qualidade e a disponibilidade da voz continuam dependentes do sistema do visitante. As capturas estão em `.qa/game-mobile.png` e `.qa/game-desktop.png`, fora do Git. O servidor local respondeu HTTP 200 para o site, `game.js` e `game.css`.

## Usuário Hugo e limpeza dos vídeos locais — 11/11/2026

As 11 suítes de teste passaram. `tests/hugo.test.mjs` verifica o login solicitado, perfil Usuário, acesso a Tenable VM e Security Center, ausência de administração, separação do progresso e inclusão única em navegadores existentes. Também cobre preservação de cadastros preexistentes, sessões e auditoria, além de respeito a alterações e remoções posteriores. Os originais dos vídeos no OneDrive foram preservados; os trechos e o vínculo local foram removidos, mantendo os quatro players incorporados.

## Integração dos Vídeos Oficiais ITIL — 11/11/2026

O teste `tests/videos-oficiais.test.mjs` valida a pasta **Vídeos Oficiais** no módulo de vídeos do ITIL v5, totalizando 36 vídeos disponíveis. As quatro partes (`Parte 1` a `Parte 4`) são incorporadas do OneDrive/SharePoint por iframe responsivo, com tela cheia e links externos. O teste verifica os IDs e parâmetros dos links, a permissão do domínio na CSP e a integração existente com Google Drive e YouTube. A reprodução real depende das permissões do SharePoint. Os vídeos divididos, o vínculo para a pasta local e os scripts de divisão foram removidos; os originais do OneDrive foram preservados.

## Usuário Luciano e restrição de Hasleane ao ITIL — 10/11/2026

O teste `tests/luciano.test.mjs` valida a criação da conta inicial `luciano` com a senha inicial `luciano`, perfil **Usuário**, acesso restrito ao treinamento **ITIL v5** (`itil`), sem expiração e sem acesso a áreas ou recursos administrativos. Também valida que a conta `hasleane` mantém exclusivamente a permissão ao **ITIL v5**, bloqueando acessos a AI-901, Tenable VM e Tenable SC, enquanto preserva sua chave histórica de progresso.

A migração `luciano-itil-v1` foi verificada sobre instalações existentes: provisiona a conta `luciano` sem sobrescrever cadastros existentes e restringe `hasleane` apenas ao curso ITIL v5. Todas as nove suítes (`accounts`, `history`, `luciano`, `quiz`, `security-center-course`, `tenable`, `traducao-sc`, `traducao-tenable` e `william`) passaram.

As oito suítes (`accounts`, `quiz`, `tenable`, `traducao-tenable`, `william`, `security-center-course`, `traducao-sc` e `history`) passaram. O novo teste cobre o registro das conclusões de ITIL, AI-901, VM e SC; notas 0%, 50% e 100%; média e melhor resultado; datas de Brasília; tentativas repetidas; ausência de duplicatas ao reabrir o resultado; retomada e recarga; e isolamento entre usuários e cursos. Históricos ilegíveis não são sobrescritos. Falhas de gravação são informadas sem impedir a exibição da nota e da correção.

No Edge headless, passaram **27/27 verificações em desktop (1365 px)** e **27/27 em celular (390 px)**, com dados fictícios e prefixo exclusivo de QA. Foram conferidos os quatro menus, navegação pelos botões reais, estados vazio e preenchido, percentuais, resumo, ordenação, isolamento de contas, ausência de erros JavaScript e de transbordamento horizontal. As capturas dos dois tamanhos foram inspecionadas visualmente; relatórios e imagens permanecem em `.qa`, fora do Git. O histórico registra novas conclusões e é salvo por conta neste navegador.

## Security Center para William — 16/10/2026

O teste `tests/william.test.mjs` verifica VM e Security Center no cadastro inicial e a atualização única de um cadastro publicado com a migração antiga já aplicada. A nova liberação preserva senha, perfil, validade, ID, cursos anteriores, sessão ativa, auditoria e progresso; não duplica uma permissão existente nem recria William removido. Reabrir a aplicação respeita edições posteriores do administrador. Outros usuários não recebem a nova permissão.

Na integração com o motor real, William vê os dois cursos, mantém os 13 simulados VM e acessa o simulado SC de 150 questões no índice 19, com tradução, correção e retomada próprias. ITIL, AI-901 e administração continuam bloqueados. A versão de `accounts.js` no HTML foi atualizada para carregar a nova migração. As sete suítes (`accounts`, `quiz`, `tenable`, `traducao-tenable`, `william`, `security-center-course` e `traducao-sc`) passaram.

## Publicação do Security Center — 15/10/2026

Por solicitação explícita do usuário, o curso Security Center passou a integrar o carregamento padrão do site. O carregador restrito a localhost/file foi removido e `Tenable/Simulados/Security_Center/` foi liberado no Git. O manifesto registra a publicação habilitada; a atribuição e os termos originais da fonte são preservados. O workflow existente já concede `pages: write` e `id-token: write` ao deploy.

As sete suítes (`accounts`, `quiz`, `tenable`, `traducao-tenable`, `william`, `security-center-course` e `traducao-sc`) verificam a versão publicada. A integração usa a ordem real dos scripts do HTML em HTTPS de GitHub Pages e localhost, com 150 questões SC no índice 19, 600 alternativas traduzidas, correção e retomada. O menu público oferece quatro cursos ao administrador e apenas os cursos autorizados a cada usuário. A liberação de SC continua independente de VM.

## Menus e curso Security Center — 15/10/2026

As sete suítes (`accounts`, `quiz`, `tenable`, `traducao-tenable`, `william`, `security-center-course` e `traducao-sc`) passaram com o banco pessoal presente. Foram conferidos os nomes completos dos cursos, a permissão independente `tenable-sc`, cadastro e edição no painel, bloqueio de acesso cruzado, 150 questões com 600 alternativas traduzidas, correção em inglês, embaralhamento e retomada. O banco VM permanece com 260 questões e 13 simulados, e os índices existentes são preservados.

O teste de integração também verifica o carregador em `file://`, localhost, loopback IPv4/IPv6 e endereços públicos. O banco SC não é carregado em hospedagem pública. Sem ele, o menu oferece os três cursos publicados e orienta uma conta com acesso exclusivo ao SC sobre a disponibilidade local; contas sem permissão de curso continuam recebendo a mensagem de solicitação de acesso. O painel administrativo informa essa limitação. Os arquivos pessoais de `Tenable/Simulados/Security_Center/` permanecem ignorados pelo Git.

## Conta inicial William — 15/10/2026

O teste `node tests/william.test.mjs` passou com a senha inicial solicitada, perfil **Usuário**, apenas o curso Tenable, nenhuma expiração, registro de login na auditoria e bloqueio das operações administrativas. A integração com o motor real verifica que o menu mostra somente Tenable, com 13 simulados; ITIL e AI-901 são recusados, enquanto uma questão do banco complementar pode ser respondida com correção comentada e progresso próprio.

A migração foi verificada sobre dados da versão anterior: adiciona William uma vez, preserva contas, senhas, histórico e progresso, e mantém integralmente um cadastro William preexistente. Reabrir o portal não desfaz uma edição ou remoção posterior dessa conta. As quatro suítes de regressão (`accounts`, `quiz`, `tenable` e `traducao-tenable`) também passaram. A versão do script `accounts.js` no HTML foi atualizada para carregar a migração publicada.

## Contas e administração local — 15/10/2026

O teste `node tests/accounts.test.mjs` valida as contas iniciais (`admin` e `hasleane`), a preservação da credencial anterior, login com PBKDF2 real, perfis, inclusão/edição/remoção, rejeição de duplicatas e dados inválidos, permissões por curso e isolamento do progresso. Também verifica a validade até 23h59 de Brasília e a expiração a partir da meia-noite, sessões revogadas após troca de senha ou remoção, auditoria preservada, ausência de senhas em texto puro no armazenamento e recusa de sobrescrever dados corrompidos.

No Edge headless, com autenticação real e perfis isolados, passaram **9/9 cenários em desktop** e **9/9 em iframe com viewport real de 390 px**: contas iniciais, cadastro pela interface, auditoria com data/hora/perfil, usuário limitado ao Tenable, bloqueio do painel e de outros cursos, resolução e correção de questões com tradução, vídeo Tenable, edição da validade, recusa de login expirado, renovação com os três cursos e remoção com confirmação e retenção do histórico. Não foram registrados erros JavaScript nem transbordamento horizontal da página. A tela de Usuários também foi inspecionada por captura visual.

As regressões `tests/quiz.test.mjs`, `tests/tenable.test.mjs` e `tests/traducao-tenable.test.mjs` passaram: gabaritos e explicações, embaralhamento, formatos de questão, retomada, tradução e resultados continuam funcionando. Os testes do painel usam apenas dados de QA, sem modificar cadastros de uma origem já publicada.

**Escopo:** esta validação cobre o modo local do portal estático. Os cadastros e registros ficam no navegador; não há backend ou sincronização de usuários e auditoria entre dispositivos. A senha antiga de `hasleane` foi preservada por comparação dos parâmetros e do hash, sem precisar conhecê-la ou alterá-la.

Data: 2 de outubro de 2026.

## Resultado

- **23/23 testes funcionais** aprovados no Microsoft Edge em modo headless, usando um servidor HTTP local e um perfil de navegador exclusivo para testes.
- **10/10 testes de autenticação** aprovados em ambiente isolado com credenciais de fixture e as implementações reais de SHA-256 e PBKDF2. Os hashes e as credenciais do projeto foram preservados.
- **64/64 verificações de layout** aprovadas: menu principal, áreas ITIL e AI-901, correções de questões com código, múltipla seleção, Sim/Não, fontes expandidas e login, nas larguras de 320, 390, 768 e 1365 pixels, sem transbordamento horizontal.
- Sintaxe dos scripts JavaScript validada; `git diff --check` aprovado.

## Cobertura funcional

Resolução completa das **295 questões** dos seis simulados (40 + 40 + 114 + 54 + 23 + 24), com comparação dos gabaritos e explicações antes e depois do embaralhamento. Resultados de 100% e pontuação mista conferidos.

Foram verificadas respostas erradas nos três formatos, confirmação obrigatória, limite de alternativas selecionadas, bloqueio de edição após correção, navegação numerada, anterior/próxima, busca de questões pendentes, finalização, revisão comentada e desempenho por tópico.

A navegação entre cursos, a volta ao menu, o logout, o salvamento independente dos simulados, a retomada com o mesmo layout e seleções parciais, o descarte de progresso inválido, a ausência de retomada em 0% e o recomeço com novo embaralhamento foram aprovados. Um simulado finalizado não recria progresso ao retornar ao menu.

No material ITIL, foram conferidos os **233 arquivos de slides**, as 11 apresentações, navegação entre apresentações, teclado, seleção direta e zoom. Foram resolvidas as **30 questões de fixação** e as **duas PBQs**, incluindo correção e nova tentativa. O botão de tela cheia foi testado com uma fixture da API do navegador; a entrada nativa em tela cheia depende de interação real do usuário.

Na biblioteca de vídeos, foram verificados os **32 itens**, a seleção dos títulos e estados ativos, a construção dos players HTTPS e o retorno ao menu ITIL. A reprodução audiovisual nos serviços externos YouTube e Google Drive não foi verificada.

Os testes de autenticação cobriram tela inicial protegida, exibição da senha, CAPTCHA entre 2 e 9, credenciais inválidas, três tentativas e bloqueio de 30 segundos, persistência e encerramento do bloqueio, login válido com fixture, sessão existente e logout.

## Importação

Os três HTMLs atuais fornecidos em `Google AI` são bancos distintos. Foram importados os **três simulados**, com **101 questões** (54, 23 e 24), preservando enunciados, gabaritos, explicações e 16 exemplos de código. Os originais foram mantidos. As explicações gerais originais continuam disponíveis no banco; a interface usa os comentários revisados por alternativa.

## Revisão das explicações

Foram elaborados **394 comentários AI-901**: 211 no primeiro simulado, 90 no segundo e 93 no terceiro. Cada alternativa contém sua definição e a justificativa contextual; cada afirmação de Sim/Não explica sua veracidade. A revisão consultou documentação primária, principalmente Microsoft Learn, além dos artigos originais de Transformer, ViT e difusão e das referências PyTorch/TorchAudio para esses fundamentos. As referências estão associadas à questão em `ai901-explanations.js` e acessíveis na correção e na revisão final.

Foram esclarecidos limites relevantes: filtros não garantem veracidade, menor temperatura não garante determinismo absoluto, Batch tem meta de 24 horas, credenciais de projetos diferem das chaves de APIs de modelos, e propriedades de Chat Completions diferem das de Responses. Os gabaritos recebidos foram mantidos, com condições e ressalvas explicadas nos comentários.

A conferência estrutural dos **1.170 comentários dos seis simulados** não encontrou comentários ausentes nem idênticos entre as alternativas de uma mesma questão. Foram corrigidas as duas questões ITIL com repetições, sobre interação dos princípios orientadores (questão 14 do primeiro banco) e propósito/modelo operacional (questão 19), usando as referências já presentes no material.

No navegador, os textos exibidos foram comparados com os comentários correspondentes às alternativas embaralhadas de todas as 295 questões. Também foram resolvidas incorretamente as **101 questões AI-901**, conferindo feedback, comentários completos e gabaritos. Foram verificados abertura das referências e conteúdo da revisão final. Os links de referência apontam para sites externos; seu carregamento pelo navegador do usuário não faz parte do teste offline da aplicação.

A questão de transparência mostrada no chat foi conferida visualmente: equidade, responsabilidade e privacidade apresentam definições e razões próprias, sem repetir a justificativa da transparência.

## Reexecutar as verificações do motor

Com Node.js instalado, execute na raiz do projeto:

```sh
node tests/quiz.test.mjs
```

Esse teste usa apenas módulos nativos do Node.js e cobre 180 sessões embaralhadas, gabaritos, os 394 comentários AI-901 e suas referências, ausência de repetições nos seis bancos, feedback de respostas certas/erradas, compatibilidade do progresso antigo do ITIL, os três formatos de resposta, retomada, resultado, armazenamento indisponível e referências locais do HTML. Nesta sessão, ele foi executado no runtime Node disponível à ferramenta, com adaptação somente da entrada dos imports e do diretório raiz.

Os relatórios HTML/JSON e capturas utilizados na validação de navegador estão na pasta local `.qa`, ignorada pelo Git.

## Integração Tenable — 14/10/2026

- Os testes anteriores passaram: 295 questões, comentários AI-901, 180 sessões embaralhadas, progresso legado, três formatos, retomada e resultado.
- O teste preserva os 260 enunciados, alternativas, gabaritos e explicações; confere 13 opções padrão, A/B sem sobreposição, verdadeiro/falso com duas opções, 65 sessões embaralhadas, correção, resultado e retomada do conjunto aleatório de 60 itens.
- Os nove PPTX revisados e 73 PNG estão acessíveis. Foram preservadas também as versões originais e incorporadas notas e fontes ao visualizador.
- No navegador, uma fixture de QA independente foi usada para testar o conteúdo sem alterar ou resolver a autenticação real. Foram conferidos o terceiro curso, os 13 cards de simulado, o visualizador, a navegação até o slide 73, zoom, notas, fontes, links de PPTX, a correção em inglês do Banco complementar e sua retomada após uma resposta.
- A biblioteca exibe nove links de apresentações e 29 links Markdown. A tela real de login foi conferida, com os três cursos no texto e campos originais. Não foi realizado login com credenciais reais.
- O menu e o visualizador não têm rolagem horizontal em viewport de 390 px. Foi corrigida a largura mínima da barra de miniaturas que expandia o layout móvel. O desktop foi conferido em 1280 px, com os três cursos na mesma linha.
- O botão de tela cheia existente foi acionado, e a árvore de acessibilidade passou a exibir apenas o visualizador. Não houve teste de download; os arquivos e destinos dos links foram conferidos estruturalmente.
- Na integração inicial, o banco complementar ficou restrito ao acesso local. Essa configuração foi substituída pela integração padrão descrita abaixo; os arquivos combinados antigos continuam ignorados pelo Git.

Reexecutar: `node tests/quiz.test.mjs` e `node tests/tenable.test.mjs`.


## Correção comentada por alternativa — 14/10/2026

As 260 questões recebem 976 justificativas individuais em inglês, usando o mesmo painel de alternativas corretas/incorretas dos demais cursos. As justificativas acompanham suas opções durante o embaralhamento e aparecem tanto após responder quanto na revisão final e nos gabaritos para download. Os 32 itens verdadeiro/falso recebem duas justificativas cada. Os enunciados, opções e respostas da base permanecem iguais; notas técnicas identificam itens complementares ambíguos ou imprecisos sem alterar silenciosamente sua pontuação. A origem e os termos do banco complementar permanecem registrados nos materiais.

## Banco complementar na integração padrão — 14/10/2026

Por solicitação expressa do responsável pelo projeto, os arquivos do Banco complementar foram incluídos no versionamento e no carregamento padrão do site. O `index.html` carrega diretamente a integração e suas explicações, sem restrição de hostname ou protocolo. O carregador local anterior foi removido. O curso passa a oferecer 13 opções e 260 questões únicas também em hospedagem pública.

O teste `tests/tenable.test.mjs` usa a ordem real dos scripts do HTML em contextos HTTPS de `domcord.github.io` e `localhost`. Foram conferidas as 100 questões e suas 400 justificativas, respostas corretas e incorretas, retomada do mesmo embaralhamento, revisão final, resultado misto de 50% e remoção do progresso concluído. O índice do banco permanece 18, preservando a compatibilidade do progresso local anterior. Caderno, gabarito, revisão técnica e demais links da biblioteca foram verificados. As regressões ITIL/AI-901 e os 65 embaralhamentos Tenable passaram.

## Vídeos Tenable — 14/10/2026

O curso Tenable recebeu um menu de Vídeos com o mesmo visualizador responsivo do ITIL. Foi incluído o vídeo “Gerenciamento de Vulnerabilidades Tenable | Criação de Varreduras de Agente Nessus”, com URL de incorporação `https://www.youtube.com/embed/kj1EfweEEgM` e link para o vídeo original. As bibliotecas são selecionadas por curso: 32 itens no ITIL e um no Tenable.

As regressões `tests/quiz.test.mjs` e `tests/tenable.test.mjs` passaram. O teste Tenable carrega o módulo real de vídeos e confere a presença do menu, as contagens por curso e a ausência de menu de vídeos no AI-901.

No Microsoft Edge headless, foram aprovadas **6/6 verificações em desktop (1280 px)** e **6/6 em viewport móvel de 390 px**: abertura do menu, título/URL/origem/permissões do iframe, seleção ativa, retorno ao curso, alternância com os 32 vídeos ITIL, retorno ao vídeo Tenable sem resíduos da biblioteca anterior, índice inválido, layout e ausência de erros JavaScript. A largura móvel medida foi de 390 px, sem transbordamento horizontal. A fixture de autenticação existe apenas no ambiente local de QA; a autenticação do site não foi alterada. A reprodução audiovisual no serviço YouTube não foi verificada.
