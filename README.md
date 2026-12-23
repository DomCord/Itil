# Study — ITIL v5, AI-901 e Tenable

## Inglês para iniciante — aulas em vídeo

Curso independente do piloto **Inglês do Zero**, com **10 módulos e 12 vídeos**. O **Módulo 1** contém o vídeo S45kHeWnT0M, o **Desafio Módulo 1** de escrita das dez palavras (Hurry, What, Hi, Yes, Absolutely, Sure, Where, No, Me e Deal) e a **Memorização 5 Verbos**. O desafio exige três rodadas inteiras sem errar: 30 acertos consecutivos. Erro limpa o campo, mostra a correção e reinicia as três rodadas.

A **Memorização 5 Verbos** segue o mesmo padrão nos módulos e partes com vocabulário: flashcards que giram no primeiro clique e avançam no segundo; associação em colunas; escrita com três rodadas perfeitas dos cinco verbos, totalizando 15 acertos consecutivos. Os níveis são liberados em sequência e suas conclusões ficam salvas. Um erro no nível de escrita reinicia seus 15 acertos, preservando os níveis anteriores.

A partir do Módulo 2, a **Revisão Geral Verbos** reúne todos os verbos ensinados até aquele módulo ou parte. É necessário acertar a lista apenas uma vez, sem errar. Qualquer erro, inclusive na última resposta, limpa o campo, mostra a correção e volta ao primeiro verbo. As pistas de go back e come back distinguem ir de volta e vir de volta; do e make distinguem executar e criar.

| Módulo / parte | Cinco verbos novos | Verbos na revisão |
| --- | --- | --- |
| 1 | Have, Want, Need, Like, Use | — |
| 2 | Go, go out, go back, come, come back | 10 |
| 3 | take, do, make, work, cook | 15 |
| 4 | watch, can, think, speak, talk to | 20 |
| 5 | walk, eat, drink, stay, say | 25 |
| 6 · Parte 1 | be, get, know, see, look at | 30 |
| 6 · Parte 2 | listen to, love, give, live, find | 35 |
| 7 | tell, buy, sell, ask, feel | 40 |
| 8 | try, call, stop, help, finish | 45 |
| 9 · Parte 1 | start, play, let, study, sleep | 50 |

O Módulo 9 · Parte 2 contém seu vídeo existente. O Módulo 10 contém o novo vídeo NPC825DRYyM com o parâmetro si fornecido. Ambos ficam somente com vídeo até receberem suas listas de palavras. Os players são responsivos, permitem tela cheia e têm link para abrir no YouTube. Responder às atividades preserva o iframe; sair da tela ou recarregar reinicia apenas a rodada em andamento.

Cada módulo mostra sua porcentagem no menu, na biblioteca e junto ao vídeo. O aluno marca **Assisti a este vídeo** manualmente; atividades são marcadas automaticamente. Cada vídeo e nível conta como uma etapa. Módulos 1 a 5, 7 e 8 têm cinco etapas de 20%. O Módulo 6 tem dez etapas, cinco por parte, com conclusão independente: completar uma parte inteira vale 50%. O Módulo 9 tem seis etapas: cinco na parte 1 (83% arredondados) e o vídeo da parte 2 (17%). O Módulo 10 tem somente a etapa do vídeo. Acrescentar atividades pode reduzir a porcentagem exibida sem apagar as conclusões anteriores.

O progresso fica salvo por conta neste navegador, na chave study-beginner-progress-v1. Os IDs existentes dos Módulos 1 e 2 e das marcações de vídeo foram preservados. Atividades das partes usam escopos distintos, como modulo-6:part-1 e modulo-6:part-2. Dados ilegíveis são preservados e falhas de gravação são informadas. Refazer uma atividade não apaga uma conclusão anterior.

Administradores têm acesso. Para outras contas, libere **Inglês para iniciante** em **Administração → Usuários → Cursos liberados**. Sua permissão é ingles-iniciante, separada da permissão ingles do piloto. Execute node serve.mjs e abra http://localhost:8080/.

Vocabulários e revisões cumulativas: beginner-english-data.js. Biblioteca e atividades por vídeo: videos.js. Memorização: beginner-challenge.js e beginner-challenge.css. Escrita compartilhada: english-writing-game.js. Testes: node tests/beginner-cumulative-verbs.test.mjs, node tests/beginner-challenge.test.mjs, node tests/beginner-review.test.mjs, node tests/beginner-english.test.mjs, node tests/beginner-progress.test.mjs e node tests/beginner-module-game.test.mjs.

## Inglês do Zero — piloto Pré-A1 ao A1

Em **Inglês do Zero → Game**, escolha **Números por extenso**, **Dias da semana** (segunda-feira a domingo), **Meses do ano** (janeiro a dezembro), **Corpo Humano**, **Utensílios de mesa** ou **Itens de cozinha**. Os três primeiros usam três corações, correção de escrita, avanço automático e uma mensagem de parabéns ao concluir.

O **Itens de cozinha** tem **36 alvos revisados** na cena sem respostas visíveis. A caixa de resposta fica sobre a fotografia, junto ao objeto selecionado, com nome em português e campo em inglês. Uma seta verde liga a caixa ao alvo. Após um acerto, o próximo item aparece automaticamente; os botões abaixo permitem escolher livremente entre os 36 itens em Todos. A caixa se reposiciona para não cobrir o alvo; no celular, a cena tem rolagem local e acompanha o campo. Há cinco filtros: Estrutura, Preparo, Bancada, Ambiente e Mais itens (sete nos quatro primeiros e oito no último). Trocar de grupo preserva acertos e rascunhos; a imagem pode ser ampliada com rolagem local. Os oito acréscimos são prato, taça, janela, persiana, bancada, puxador, planta e faca. A lista é embaralhada a cada abertura, com avanço e filtros seguindo a mesma ordem sorteada. Os números dos objetos ficam fixos. Qualquer erro limpa a rodada inteira e retorna ao primeiro item dessa sequência. São aceitas variantes americanas e britânicas equivalentes. Concluir tudo mostra parabéns e efeito na cena, respeitando movimento reduzido. Conferência dos nomes, variantes, pontos e fontes: [KITCHEN_VALIDATION.md](KITCHEN_VALIDATION.md). Teste: `node tests/english-kitchen-game.test.mjs`.

Na cozinha, a palavra é pronunciada em inglês somente após uma resposta correta, em velocidade reduzida (0,75). Abrir o game, navegar ou errar não reproduz áudio. **Ouvir último acerto** repete a palavra acertada, mesmo após o campo avançar; fica desabilitado antes do primeiro acerto e após erro ou reinício. Há **Som ligado/desligado**. Um novo acerto interrompe a fala anterior; sair do game também encerra o áudio. A pronúncia usa uma voz em inglês disponível no navegador/dispositivo; se não houver voz ou o navegador bloquear a reprodução automática, um aviso orienta o aluno sem bloquear a escrita.

O **Utensílios de mesa** embaralha os seis campos a cada abertura; números e marcações na fotografia permanecem fixos. Durante a tentativa, navegação, erros e Recomeçar preservam a ordem sorteada. Usa uma fotografia sem respostas visíveis e seis referências numeradas: Guardanapo (napkin), Garfo (fork), Prato (plate), Copo (glass), Faca (knife) e Colher (spoon). Cada nome em português tem um campo para escrever em inglês, confirmado com Enter ou a seta, na ordem que o aluno preferir. As correções usam esses nomes simples; expressões equivalentes completas e serviette para guardanapo também são aceitas. Um erro apaga todos os acertos e rascunhos; é necessário completar os seis itens na mesma tentativa. A conclusão ilumina a mesa com um efeito visual, respeitando movimento reduzido. Implementação em `english-tableware-game.js`, com regras compartilhadas com Corpo Humano por `english-diagram-game.js`. Teste: `node tests/english-tableware-game.test.mjs`.

O **Corpo Humano** tem uma ilustração anatômica realista sobre o tema escuro, com destaque verde nos acertos, com 19 partes ligadas aos nomes em português e campos ao lado para escrever em inglês. No celular, o desenho aparece acima dos campos com os mesmos números de referência. Confira cada resposta com Enter ou a seta; a ordem é livre. Uma resposta errada limpa todos os campos e acertos, mostra a correção e volta ao primeiro campo. Acertar tudo ilumina o boneco com uma animação de conclusão, respeitando a preferência de movimento reduzido. A partida é temporária; navegar entre abas do curso a preserva, mas trocar de game, sair do curso ou recarregar a reinicia. Teste: `node tests/english-body-game.test.mjs`.

O menu **Game** oferece o treino **Números por extenso**: 40 números em português, de dez a bilhão, para escrever em inglês. A atividade exige acertar para avançar, mostra correção, contabiliza acertos na primeira tentativa e permite repetir somente os erros. A rodada é temporária, sem alterar o progresso das aulas.

O Game começa com três corações. Cada erro limpa o campo e fica visível com a correção, consumindo uma vida. O terceiro erro reinicia a lista completa, com pontuação zerada e três vidas novas. Acertos avançam imediatamente para o próximo número.

O novo curso reúne **15 aulas**, **60 expressões** e **45 exercícios**, com diálogos por voz do navegador, traduções, prática escrita e oral, revisões espaçadas e progresso por usuário. Inclui exportação e importação de progresso por JSON e layout para celular. A etapa A1 é introdutória; a conclusão não certifica proficiência.

Administradores já acessam **Inglês do Zero** no menu principal. Para outras contas, libere **Inglês do Zero · Pré-A1 ao A1** em **Administração → Usuários → Editar → Cursos liberados**. Abra localmente com `node serve.mjs`. Instruções, currículo, limitações e manutenção: [ENGLISH_PILOT.md](ENGLISH_PILOT.md).

## Cursos existentes

Após o login, o menu principal permite escolher **ITIL v5**, **AI-901**, **Tenable Vulnerability Management Specialist** ou **Tenable Security Center Specialist**, conforme os cursos liberados para a conta. Cada curso tem seu próprio menu, e os botões do cabeçalho permitem voltar ao curso ou trocar de curso. As credenciais e o progresso ITIL já salvo continuam válidos.

O curso **Tenable Security Center Specialist** está incluído no Git e no carregamento padrão do site, com 150 questões em `Tenable/Simulados/Security_Center/`. Funciona no GitHub Pages e localmente, com tradução opcional para português do Brasil, correção em inglês e retomada no índice 19. A publicação foi habilitada por solicitação explícita do usuário; a atribuição e os termos originais da fonte permanecem nos materiais. A área Vulnerability Management mantém seus 13 simulados e 260 questões.

O Security Center tem permissão própria (`tenable-sc`), configurável em **Administração → Cursos liberados**. Administradores acessam todos os cursos; para liberar o novo menu a um usuário, marque **Tenable Security Center Specialist** em seu cadastro. A liberação automática fica restrita à conta `william`, conforme descrito abaixo. Os testes `security-center-course` verificam a integração pública e as permissões; `traducao-sc` verifica as 150 questões e 600 alternativas traduzidas.

A área **ITIL v5** mantém o painel estático com três simulados, progresso, correção comentada e percentual final. Os dois primeiros possuem 40 questões cada; o terceiro reúne 114 termos e definições do Guia de Referência Rápida ITIL Foundation v5.0 em português.

O menu **Game**, exclusivo do ITIL v5, abre o **Desafio do Milhão**: uma partida de dezesseis perguntas de alternativa única, sorteadas dos três simulados (distribuição 6/5/5, com o simulado que fornece seis variando a cada partida). Enunciados não se repetem na partida e as alternativas são embaralhadas sem alterar os gabaritos ou o progresso dos simulados. A escala de pontos segue 1.000, 2.000, 3.000, 4.000, 5.000, 10.000, 20.000, 30.000, 40.000, 50.000, 100.000, 200.000, 300.000, 400.000, 500.000 e 1.000.000. A partida começa em zero pontos. Cada acerto avança um patamar; um erro encerra a partida com metade dos pontos já acumulados. É possível parar e guardar a pontuação, com confirmação antes de encerrar. A pontuação é simbólica e a partida não tem cronômetro nem retomada após sair da tela.

A narração do Game usa arquivos MP3 com a voz masculina **Microsoft Daniel**, em português do Brasil, para as 194 questões ITIL. A leitura usa o ritmo aprovado (+12%) e uma pausa de 300 ms entre a letra de cada alternativa e seu texto, sem saudação de abertura. A leitura começa diretamente pelo enunciado, sem anunciar o número da rodada nem a pontuação. Os enunciados, alternativas e explicações ficam em `assets/audio/itil/`; os textos repetidos compartilham o mesmo arquivo. O embaralhamento preserva a associação entre o texto, seu áudio e o gabarito. Apenas os áudios da leitura atual são carregados.

**Ouvir novamente** repete a pergunta e as quatro opções; **Silenciar voz** permite jogar por texto. Ao confirmar uma alternativa, a leitura é interrompida e a correção aparece somente por texto. O botão com ícone de áudio ao lado da explicação permite ouvir a resposta correta e o comentário quando desejar, tanto após acerto quanto após erro. O botão respeita o silenciamento; reativar a voz na tela de correção não inicia leitura automática. Sair do Game, trocar de curso, sair da conta ou ter a sessão encerrada cancela a reprodução. Se um MP3 estiver ausente, falhar ou pertencer a um texto que foi alterado, o narrador tenta ler esse trecho com `speechSynthesis`, com o mesmo ritmo e a pausa após a letra. Sem nenhuma forma de narração disponível, o jogo continua por texto. O navegador pode exigir um toque em **Ouvir novamente** para permitir a reprodução. Arquivos: `game-narrator.js`, `game-audio-manifest.js`, `game.js`. Testes: `node tests/game-audio.test.mjs` e `node tests/game.test.mjs`.

Para atualizar as gravações após editar o banco, execute `node scripts/prepare-itil-audio.mjs` e depois `scripts/generate-itil-audio.ps1` no PowerShell, em um Windows com a voz Microsoft Daniel instalada e FFmpeg disponível (ou informe `-FfmpegPath`). O gerador reutiliza arquivos correspondentes ao mesmo SSML e só publica o manifesto após concluir o lote. Nenhuma chave de serviço externo é necessária. Os simulados tradicionais continuam com sua interface atual; a narração está integrada ao menu **Game** do ITIL.

A dificuldade do Game se adapta às respostas do próprio usuário nos três simulados ITIL e no Game. Cada uma das 194 questões tem um ID permanente, mantido ao embaralhar perguntas e alternativas. O score é `100 × (erros + 2) / (respostas + 4)`. Questões com menos de cinco respostas ficam **em avaliação**, com valor neutro 50 para ordenação. O sorteio continua selecionando 16 perguntas na proporção 6/5/5; em seguida, as selecionadas são ordenadas do menor para o maior score, com desempate aleatório. Assim, as mais difíceis entre as sorteadas aparecem nas rodadas de maior valor. A ordem e o score exibido ficam definidos no início da partida; novas respostas afetam as partidas seguintes.

Somente confirmações contam: selecionar uma alternativa, repetir a voz, revisitar uma pergunta ou retomar o simulado não aumenta os contadores. Um ID de tentativa é salvo com o progresso; o progresso antigo recebe um ID ao ser retomado, sem importar respostas anteriores como novas. As estatísticas são separadas por usuário e salvas neste navegador, com registros independentes por resposta para evitar substituição de contagens entre abas. Não há coleta retroativa nem base compartilhada entre dispositivos. Em caso de falha de leitura, o Game mantém o sorteio aleatório; falhas de gravação são informadas sem bloquear o estudo. Arquivo: `question-metrics.js`. Teste: `node tests/question-metrics.test.mjs`. Ao editar o banco, mantenha o ID de uma mesma questão e use um novo ID quando a alteração representar outra questão ou mudar seu gabarito/conceito.

O **Histórico de pontuações** aparece na entrada do Game e na tela de resultado. Cada vitória, erro que encerra a partida ou parada confirmada registra a pontuação final, data e hora de Brasília, acertos e motivo do encerramento. A vitória ou erro é salvo imediatamente após confirmar a resposta final, mesmo se o jogador sair antes de abrir o resultado. O histórico é separado por usuário, fica no `localStorage` deste navegador e mostra as partidas mais recentes primeiro, com dez por vez e botão **Mostrar mais partidas**. Não há sincronização entre dispositivos nem importação de partidas antigas. Partidas abandonadas sem conclusão ou parada confirmada não entram no histórico. Falhas de leitura ou gravação são informadas sem impedir o jogo; dados ilegíveis não são sobrescritos.

O menu **Vídeos** do ITIL reúne 36 conteúdos em uma biblioteca com pastas expansíveis, navegação lateral e rolagem própria. Selecione um item da lista para reproduzi-lo no player responsivo sem sair do painel.

- **Canal Value Insights:** 31 vídeos do YouTube sobre termos essenciais, dimensões, ciclo de vida, sistema de valor, princípios, governança, práticas, melhoria contínua, atividades da cadeia de valor, fluxos de valor, IA e outras estruturas.
- **Conferência AKSolution:** um vídeo compartilhado pelo Google Drive e reproduzido pelo visualizador incorporado.
- **Vídeos Oficiais:** quatro vídeos completos (Parte 1 a Parte 4), incorporados pelos links OneDrive/SharePoint fornecidos pelo responsável. O player é responsivo e oferece tela cheia e link para abrir diretamente no OneDrive/SharePoint. A CSP permite o domínio exato `https://goiasgovbr-my.sharepoint.com`.

Os vídeos oficiais são carregados diretamente do OneDrive/SharePoint, sem arquivos de vídeo no projeto. O acesso depende das permissões de compartilhamento e da sessão Microsoft do visitante. Valide com uma conta que represente o público esperado.

Para validar localmente, execute `node serve.mjs` e acesse `http://localhost:8080/`. Após o login, abra **ITIL v5 → Vídeos → Vídeos Oficiais**. Verificação automatizada da integração: `node tests/videos-oficiais.test.mjs`. O teste verifica links e marcação; a reprodução real depende da autorização do SharePoint.

Os players devem ser abertos por HTTP ou HTTPS, como no GitHub Pages ou em um servidor local. A abertura direta do `index.html` por `file://` não fornece a origem necessária para os players incorporados e, por isso, é substituída por uma orientação de acesso.

O módulo **Slide** reúne 233 slides em resolução 2560×1440, separados em Introdução (10), Módulo 1 (20), Módulo 2 (20), Módulo 3 (10), Módulo 4 (6), Módulo 5 (36), Módulo 6 (71), Módulo 7 (10), Módulo 8 (14), Módulo 9 (28) e Módulo 10 (8). Os Módulos 1 e 2 terminam com três questões comentadas e uma PBQ própria: ordenação da cadeia de serviços no primeiro e posicionamento dos papéis de fornecedor, provedor e consumidor no segundo. O Módulo 3 termina com três questões comentadas sobre o Sistema de Valor do ITIL e SLA; o Módulo 4, com três questões comentadas sobre governança e faixa de visibilidade; o Módulo 5, com três questões comentadas sobre os Princípios Orientadores do ITIL; o Módulo 6, com três questões comentadas sobre descoberta, métricas de sucesso e suporte; o Módulo 7, com três questões comentadas sobre propósito organizacional e mapeamento de fluxos de valor; o Módulo 8, com três questões comentadas sobre melhoria contínua e práticas de gerenciamento; o Módulo 9, com três questões comentadas sobre as quatro dimensões do gerenciamento de produtos e serviços; e o Módulo 10, com três questões comentadas sobre a integração do ITIL com DevOps e PRINCE2 Agile. Em cada nova tentativa de fixação, as alternativas são reorganizadas e a resposta correta muda de posição em relação à tentativa anterior. O visualizador oferece seleção por apresentação, miniaturas, navegação contínua, atalhos de teclado, zoom e modo de tela cheia.

No Simulado 3, cada definição gera uma questão própria. Depois da resposta, o painel explica o conceito correto e também o significado de cada alternativa incorreta, com indicação da seção correspondente do guia.

Ao abrir ou refazer qualquer simulado, a sequência das questões e a posição das alternativas são embaralhadas. A última configuração é registrada no navegador para que a abertura seguinte não repita a mesma ordem nem mantenha a resposta correta na mesma posição.

Se o usuário sair antes de finalizar e tiver respondido ao menos uma questão, o navegador salva a questão atual, as respostas, as correções e a ordem sorteada. Na próxima abertura desse simulado, é possível continuar exatamente de onde parou ou descartar o progresso e recomeçar com um novo embaralhamento. Progresso em 0% é descartado sem exibir a tela de retomada.

Na tela de cada um dos quatro cursos, abaixo dos botões **Começar agora**, a seção **Estatísticas dos simulados** lista cada conclusão com nome do simulado, data e hora de Brasília, quantidade de acertos e porcentagem, em ordem da mais recente para a mais antiga. O resumo mostra o total de conclusões, a média dos percentuais das tentativas e o melhor resultado. Refazer um simulado acrescenta uma nova linha; tentativas incompletas não entram no histórico. Os resultados são separados por usuário e curso e ficam salvos neste navegador. O registro começa com as conclusões feitas a partir desta atualização; resultados anteriores não eram armazenados. Teste: `node tests/history.test.mjs`.

O acesso possui autenticação no navegador, CAPTCHA matemático e bloqueio de 30 segundos depois de três tentativas consecutivas inválidas.

## Administração e contas locais

O botão **Administração** aparece no cabeçalho para o perfil administrador. Na primeira abertura desta versão são criadas a conta `admin`, com a senha inicial solicitada pelo responsável pelo projeto, a conta `hasleane`, com perfil **Usuário**, a mesma senha anterior e permissão exclusiva ao **ITIL v5**, e a conta `luciano`, com perfil **Usuário**, senha inicial `luciano` e permissão exclusiva ao **ITIL v5**. As contas começam sem expiração. A senha do administrador pode ser alterada em **Usuários → admin → Editar**.

A conta inicial `william` tem perfil **Usuário**, acesso ao **Tenable Vulnerability Management Specialist** e ao **Tenable Security Center Specialist**, sem expiração. A inclusão ocorre uma única vez, também em navegadores que já possuíam cadastros. Cadastros William existentes recebem `tenable-sc` uma única vez ao abrir a versão atualizada, mantendo seus cursos anteriores, senha, perfil, validade, ID, sessão, auditoria e progresso. Uma conta removida não é recriada por essa liberação; alterações posteriores do administrador, inclusive a remoção da permissão SC, continuam valendo. A senha inicial solicitada é armazenada apenas como hash PBKDF2 no cadastro.

A conta inicial `hugo` tem perfil **Usuário**, senha inicial solicitada pelo responsável e as mesmas permissões iniciais de William: **Tenable Vulnerability Management Specialist** e **Tenable Security Center Specialist**, sem expiração. A migração `hugo-tenable-v1` inclui a conta uma única vez, também em navegadores existentes, sem substituir contas Hugo já cadastradas nem recriar contas removidas depois da migração. A senha é armazenada como hash PBKDF2-SHA-256 com salt próprio; o progresso é separado do de William. Teste: `node tests/hugo.test.mjs`.

A migração `luciano-itil-v1` provisiona a conta `luciano` caso ainda não exista e atualiza a conta `hasleane` para manter exclusivamente a permissão ao **ITIL v5** (`itil`), preservando suas credenciais, sessões e histórico de progresso.

- **Usuários:** adicionar, editar e remover contas, selecionar ITIL v5, AI-901 e Tenable, definir o perfil e a data de expiração. A remoção exige confirmação e não permite excluir a própria conta em uso.
- **Validade:** a data informada inclui o dia inteiro, até 23h59 no horário de Brasília. Um campo vazio significa acesso sem expiração. Contas expiradas não entram no portal; sessões abertas são revalidadas durante a navegação, ao voltar à janela, em alterações feitas por outra aba e a cada 15 segundos.
- **Permissões:** usuários comuns veem somente os cursos liberados e não acessam os controles administrativos. Administradores gerenciam as contas e acessam todos os cursos. Uma conta sem cursos pode entrar, mas recebe a orientação de solicitar liberação.
- **Auditoria:** registra cada login concluído, com usuário, perfil no momento da entrada e data/hora em Brasília. Reabrir uma sessão existente não duplica o evento. A remoção de uma conta preserva seu histórico.
- **Progresso:** os simulados e o sorteio aleatório Tenable usam chaves por usuário. O progresso anterior de `hasleane` permanece nas chaves originais. Alterar uma senha encerra as outras sessões dessa conta.

**Esta implementação mantém o GitHub Pages estático: cadastros e auditoria ficam no `localStorage` deste navegador e desta origem, sem sincronização entre computadores.** Os dados criados no endereço local não aparecem automaticamente no domínio publicado. Eles não são enviados ao GitHub e serão perdidos se o armazenamento do site for apagado. O painel informa essa condição. A senha usa PBKDF2-SHA-256 com 210.000 iterações e salt individual para novos cadastros; a sessão fica na aba, em `sessionStorage`.

Para que o administrador cadastre uma conta em seu computador e outra pessoa use essa conta em outro dispositivo, é necessário integrar um backend ou provedor de identidade, com banco e auditoria compartilhados e autorização no servidor. O modo local não fornece esse controle central nem proteção contra alterações feitas pelo próprio visitante no navegador.

Arquivos: `accounts.js` (contas e persistência), `auth.js` (login e sessão), `admin.js` / `admin.css` (painel). Verificação automatizada: `node tests/accounts.test.mjs`.

> **Limitação de segurança:** por ser hospedado apenas como arquivos estáticos no GitHub Pages, o login funciona como controle de acesso casual. Ele não substitui autenticação no servidor e não deve proteger dados sensíveis. A senha não é armazenada em texto puro, mas o navegador precisa receber todo o código e conteúdo da aplicação.


## AI-901

A área **AI-901** reúne os três simulados fornecidos na pasta `Google AI`, com **101 questões** organizadas em sete tópicos: IA responsável; modelos e configuração; cargas de trabalho de IA; apps generativos e agentes; texto e fala; visão e geração de imagens; extração de informações.

| Simulado | Arquivo de origem | Questões |
| --- | --- | ---: |
| Simulado 1 | `1-simulado-ai901.html` | 54 |
| Simulado 2 — Na prática | `2-ai901-na-pratica.html` | 23 |
| Simulado 3 — Rodada 3 | `3-ai901-rodada-3.html` | 24 |

O conteúdo foi importado em `ai901.js`, mantendo os arquivos originais. Foram preservados os enunciados, as alternativas, os gabaritos, as explicações e os **16 exemplos de código**.

As correções exibidas usam `ai901-explanations.js`: **394 comentários individuais** para as alternativas e afirmações das 101 questões. Cada comentário explica o conceito e por que ele atende ou não ao enunciado. As fontes primárias, principalmente a documentação Microsoft Learn, aparecem em **Fontes e documentação** abaixo da correção. Questões Sim/Não também recebem uma justificativa por afirmação, e a revisão final apresenta todas as alternativas.

- 82 questões de alternativa única.
- 9 questões de múltipla seleção: selecione a quantidade solicitada antes de confirmar. A questão conta como correta quando todas as alternativas corretas forem selecionadas.
- 10 questões de Sim/Não, com três afirmações cada: responda todas antes de confirmar. A questão conta como correta quando as três respostas estiverem corretas.

Os simulados utilizam o mesmo painel de questões, embaralhamento, feedback, progresso salvo, retomada e revisão final do ITIL. Cada um salva seu próprio progresso, e o resultado também mostra o desempenho por tópico. A meta de **80%** é uma referência de estudo do material fornecido, não uma conversão da pontuação oficial do exame.

O progresso dos simulados AI-901 usa as posições 3, 4 e 5 no banco; as posições e chaves existentes do ITIL (0, 1 e 2) foram mantidas. Os comentários foram revisados em 2 de outubro de 2026, incluindo distinções entre APIs, autenticação, modelos e recursos. Parâmetros e modalidades dependem do modelo e da versão: os comentários indicam essas condições quando relevantes. O embaralhamento mantém cada explicação vinculada à alternativa original.

Os testes e seus resultados estão documentados em [VALIDATION.md](VALIDATION.md). O teste reutilizável do motor pode ser executado com `node tests/quiz.test.mjs`.

## Publicar no GitHub Pages

Em **Settings → Pages**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)`.

Abra `index.html` diretamente para testar localmente. Nenhuma instalação é necessária.

## Tenable

O terceiro curso usa o mesmo tema, cabeçalho, cards, motor de questões e visualizador dos cursos existentes. A pasta `Tenable` reúne 9 apresentações revisadas (73 slides PNG para leitura no navegador e PPTX editáveis), versões originais, notas, fontes, planejamento, cadernos e gabaritos.

O menu **Tenable → Vídeos** usa o mesmo player responsivo e a navegação por pastas do ITIL. Inclui [Gerenciamento de Vulnerabilidades Tenable | Criação de Varreduras de Agente Nessus](https://www.youtube.com/watch?v=kj1EfweEEgM), com reprodução incorporada, tela cheia e link para abrir no YouTube. Cada curso mostra sua própria biblioteca, e o cabeçalho permite voltar ao menu Tenable ou trocar de curso.

- 8 simulados temáticos de 20 questões.
- Completos A/B de 60 questões cada, sem itens comuns entre eles.
- Reserva de 40 questões e seleção aleatória de 60 do banco autoral de 160.
- Banco complementar: 100 questões em inglês, incluídas na integração padrão do site.

O total é de 260 questões únicas; os cadernos, completos e aleatório reutilizam os mesmos itens. Os tempos de 40, 80, 120 e 200 minutos aparecem como referência de treino. O motor mantém o padrão do site de correção após cada resposta; as versões originais dos simuladores cronometrados também estão arquivadas na pasta `Tenable/Simulados`.

As questões mantêm enunciado, alternativas, resposta e explicação originais. Verdadeiro/falso usa duas opções em inglês. Os novos índices são anexados depois dos seis simulados existentes, preservando suas chaves de progresso. O aleatório salva os 60 IDs escolhidos para retomar a mesma tentativa após recarregar a página.

### Banco complementar e publicação

O banco complementar é carregado diretamente pelo `index.html`, tanto localmente quanto no GitHub Pages. O curso Tenable oferece **260 questões únicas, 13 opções de simulado e 73 slides**. O simulado “Banco complementar — 100 questions (English)” inclui 400 justificativas, notas técnicas, caderno e gabarito para download. Seus arquivos são versionados em `Tenable/Simulados/Banco_complementar`; a atribuição e os termos originais da fonte permanecem no manifesto e nos materiais. Os arquivos combinados antigos e as capturas locais continuam fora da integração padrão.

Validação adicional: `node tests/tenable.test.mjs`. Os testes antigos continuam em `node tests/quiz.test.mjs`.


## Correção comentada por alternativa — 14/10/2026

As 260 questões recebem 976 justificativas individuais em inglês, usando o mesmo painel de alternativas corretas/incorretas dos demais cursos. As justificativas acompanham suas opções durante o embaralhamento e aparecem tanto após responder quanto na revisão final e nos gabaritos para download. Os 32 itens verdadeiro/falso recebem duas justificativas cada. Os enunciados, opções e respostas da base permanecem iguais; notas técnicas identificam itens complementares ambíguos ou imprecisos sem alterar silenciosamente sua pontuação. O nome do banco complementar foi padronizado nos menus, arquivos e materiais. O banco complementar integra o site padrão, com sua origem e seus termos registrados nos materiais.
