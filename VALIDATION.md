# Validação — ITIL v5 e AI-901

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
