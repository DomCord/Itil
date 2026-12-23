# Inglês do Zero — piloto Pré-A1 ao A1

O piloto integra o portal existente com 15 aulas autorais: cinco de primeiros contatos e dez de situações básicas A1. É uma introdução prática; concluir o conteúdo não certifica domínio de todo o nível A1.

## Acessar

Execute `node serve.mjs`, abra `http://localhost:8080/`, entre no portal e selecione **Inglês do Zero**. Administradores acessam o curso. Para uma conta comum, marque **Inglês do Zero · Pré-A1 ao A1** em **Administração → Usuários → Editar → Cursos liberados**. O curso não é concedido automaticamente às contas existentes.

## Trilha

| Etapa | Aulas |
| --- | --- |
| Pré-A1 | Primeiro contato; Pedir ajuda; Números e idade; Letras e objetos; Primeira conversa |
| Introdução ao A1 | De onde você é?; Pessoas e família; Minha rotina; Perguntar e responder; Horários e dias; Gostos e alimentação; Habilidades e pedidos; Lugares e direções; Compras e quantidades; Missão final: vida cotidiana |

Cada aula tem um objetivo comunicativo, quatro expressões traduzidas, diálogo com transcrição e tradução, explicação em português, três exercícios com feedback, escrita pessoal e autoavaliação da prática oral. Há 60 expressões e 45 exercícios no conjunto.

As alternativas são reorganizadas por sessão. Exercícios de texto ignoram maiúsculas, pontuação e espaços extras; o gabarito continua direcionado à expressão ensinada. Não há avaliação semântica de texto livre. O aluno pode abrir qualquer aula e refazê-la.

## Fluxo de estudo

- **Estudar hoje:** retomada de aula incompleta ou próxima aula ainda não concluída.
- **Minha trilha:** acesso às 15 aulas e indicação de prática iniciada/concluída.
- **Revisar:** recuperação da expressão a partir do significado em português; só permite avaliar depois de revelar a resposta.
- **Meu progresso:** práticas concluídas, exercícios corretos sem texto de apoio, revisões, dificuldades e transferência por arquivo.
- **Game:** escolha entre Números por extenso (40 itens), Dias da semana (sete itens, de segunda-feira a domingo), Meses do ano (12 itens, de janeiro a dezembro), Corpo Humano (19 partes), Utensílios de mesa (seis itens) e Itens de cozinha (36 itens).

### Game — Itens de cozinha

Usa uma versão da imagem do aluno sem legendas, com 36 alvos. Um único campo de resposta aparece sobre a foto, perto do alvo, com nome em português e seta verde. O aluno pode escolher um dos 36 itens pelos botões abaixo da imagem; um acerto avança automaticamente. A caixa acompanha o item selecionado e mantém o ponto visível, inclusive com ampliação e rolagem no celular. Há cinco filtros: Estrutura, Preparo, Bancada, Ambiente e Mais itens, com sete, sete, sete, sete e oito itens. A sequência dos 36 itens é embaralhada em cada abertura, e os filtros seguem essa ordem, mantendo os números dos objetos. A rodada é compartilhada entre os filtros, preservando sequência, acertos e rascunhos. Um erro apaga tudo e retorna ao primeiro campo em Todos. Os oito novos alvos são prato, taça, janela, persiana, bancada, puxador, planta e faca. A última resposta também deve ser correta para concluir.

A imagem pode ser ampliada, com rolagem dentro da moldura. Sinônimos americanos e britânicos relevantes são aceitos. Conclusão mostra parabéns e brilho/partículas na cena, com alternativa estática para movimento reduzido. A partida usa o motor `english-diagram-game.js`; vocabulário, grupos e pontos ficam em `english-kitchen-game.js`. Relatório completo dos 36 alvos e fontes: [KITCHEN_VALIDATION.md](KITCHEN_VALIDATION.md). Teste: `node tests/english-kitchen-game.test.mjs`.

A cozinha pronuncia o nome inglês apenas após o aluno acertar, com velocidade 0,75. A fala corresponde à resposta acertada, mesmo que o campo já mostre o próximo item. Ouvir último acerto repete essa palavra; antes de acertar, após erro ou reinício, o botão fica desabilitado. Navegar não toca áudio. O controle de som permite silenciar, e um novo acerto ou a saída do game interrompe a fala anterior. A voz em inglês é fornecida pelo navegador, com espera por carregamento e aviso se estiver indisponível ou exigir interação. Teste: `node tests/english-kitchen-audio.test.mjs`.

### Game — Utensílios de mesa

Fotografia realista baseada na referência do aluno, sem nomes que revelem as respostas. A ordem dos seis campos é embaralhada a cada abertura; números e alvos permanecem fixos. Erros, Recomeçar e troca de abas mantêm a sequência da tentativa. Números ligam a imagem aos campos de Guardanapo, Garfo, Prato, Copo, Faca e Colher. As correções e os campos acertados usam napkin, fork, plate, glass, knife e spoon. Expressões completas equivalentes e serviette para guardanapo também são aceitas.

Usa a mesma regra de Corpo Humano, implementada no motor comum `english-diagram-game.js`: conferir por Enter ou seta, ordem livre, acertos somente para leitura, rascunhos preservados após acerto e limpeza de tudo após um único erro. Seis respostas corretas concluem com brilho e partículas; há versão estática para movimento reduzido. Trocar de game, sair do curso ou recarregar reinicia a partida; navegar entre abas preserva a sessão. Teste: `node tests/english-tableware-game.test.mjs`. A imagem e o prompt final estão em `assets/english/`.

### Game — Corpo Humano

A ilustração anatômica realista mostra a musculatura, sem cabelo, vestuário ou genitais, sobre as cores do portal e liga números a Cabeça, Rosto, Orelha, Nariz, Braço, Mão, Dedo da mão, Joelho, Pé, Dedo do pé, Cabelo, Olho, Boca, Ombro, Peito, Cotovelo, Costas, Perna e Tornozelo. Há um detalhe de costas para essa parte. Cada nome tem um campo ao lado para a palavra em inglês no singular. Respostas são confirmadas com Enter ou a seta e podem ser dadas em qualquer ordem.

Não há vidas: um erro apaga todas as respostas, inclusive rascunhos ainda não conferidos, mostra a escrita correta e devolve o foco ao primeiro campo. Ao acertar as 19 partes, o boneco acende com brilhos e uma mensagem de parabéns. A preferência de movimento reduzido exibe o efeito estático. No celular, o diagrama fica acima dos campos, ligados pelos mesmos números. Navegar entre abas preserva a rodada; trocar de game, sair do curso ou recarregar inicia outra. Implementação: `english-body-game.js` e `english-body-game.css`; teste: `node tests/english-body-game.test.mjs`.

### Games — Dias da semana e Meses do ano

Os novos jogos usam as mesmas regras de escrita, três corações, correção visível, campo limpo após erro e avanço automático após acerto. Os nomes são apresentados em português e exigem a palavra completa em inglês, sem abreviações. A correção ensina a inicial maiúscula de dias e meses em inglês; respostas minúsculas também são aceitas.

Ao perder três vidas, o jogo escolhido recomeça sua própria lista completa: sete dias ou 12 meses. O resultado mostra parabéns e permite repetir o mesmo tema, praticar somente os erros ou escolher outro game. Trocar de game inicia uma rodada nova; navegar entre as abas do curso preserva a rodada atual. Teste: `node tests/english-calendar-games.test.mjs`.

### Game — Números por extenso

A sequência inclui dez mil, vinte mil, trinta mil, quarenta mil, cinquenta mil, sessenta mil, setenta mil, oitenta mil, noventa mil e cem mil entre mil e milhão. O conjunto tem 40 números; a interface usa a quantidade do banco para apresentar o total.

Em **Inglês do Zero → Game → Começar treinamento**, aparece um número em português por vez. O aluno escreve em inglês e confirma com o botão ou Enter. Uma resposta incorreta mostra a escrita correta e exige nova tentativa antes de avançar. Ao acertar, o jogo avança imediatamente ao próximo número, com o campo vazio e pronto para digitar. O último acerto abre diretamente o resultado, com acertos na primeira tentativa e tentativas totais; é possível refazer os 40 números ou somente os que tiveram erros.

Cada rodada começa com **três corações**. Uma resposta errada consome um coração e limpa o campo, mantendo o foco para digitar. A palavra digitada permanece visível no histórico de erros com o número em português e a escrita correta em inglês. Acertos não recuperam vidas; respostas vazias não consomem vidas. O terceiro erro reinicia automaticamente a lista completa dos 40 números, zera pontuação e tentativas e restaura os três corações. Os três erros que causaram o reinício continuam visíveis como erros da rodada anterior, até um novo erro ou um treinamento iniciado manualmente.

Maiúsculas e espaços extras são ignorados. Algarismos não são aceitos. Para cem, mil, milhão e bilhão são aceitas as formas com `one`, com `a` ou o termo isolado (`hundred`, `thousand`, `million`, `billion`). As demais respostas seguem a escrita por extenso, incluindo `forty`, `fifty` e centenas sem plural em `hundred`.

A rodada é temporária: pode ser retomada ao navegar pelas abas da área de inglês, mas reinicia ao recarregar ou reabrir o curso. Não altera conclusões, revisões ou progresso das aulas. Teste específico: `node tests/english-numbers.test.mjs`.

A conclusão exige os três exercícios corretos, um texto com pelo menos três palavras e confirmação de prática oral. Esse mínimo verifica participação, não qualidade linguística. O aluno compara seu texto com um modelo; escrita e fala não recebem correção automática. A atividade final pede combinar apresentação, origem, rotina e um pedido.

## Revisão distribuída

Ao concluir uma aula pela primeira vez, suas quatro expressões entram para revisão em 24 horas. Concluir novamente não reinicia a agenda. Os intervalos de referência são 1, 3, 7, 15 e 30 dias. **Não lembrei** agenda para dez minutos e reinicia a progressão; **Com dificuldade** agenda para um dia; **Lembrei** usa o próximo intervalo. As respostas são autoavaliadas. A progressão é uma escolha do produto, não um calendário científico universal.

## Áudio e acessibilidade

O áudio usa `speechSynthesis` e vozes em inglês disponíveis no navegador, em velocidade normal ou reduzida para os diálogos. Não há MP3 gravado, serviço pago, chave externa, captura de microfone ou análise de pronúncia. A disponibilidade e a qualidade variam entre dispositivos; o sistema operacional pode usar serviços próprios para sintetizar a voz. O portal não implementa envio de gravações.

Se a API não estiver disponível, o exercício auditivo oferece texto e registra apoio. O botão **Ver texto de apoio** também marca a prática com ajuda. Falhas assíncronas de reprodução são informadas e permitem consultar esse botão. A interface tem rótulos, navegação por teclado, foco visível e mensagens de feedback acessíveis.

## Dados e transferência

O armazenamento usa `AuthGate.progressKey('study-english-v1')`, sem reutilizar chaves dos simulados. Guarda rascunhos, autoavaliações, respostas confirmadas, tentativas, conclusão e agenda de revisão. Limpar dados do navegador remove o progresso local.

Em **Meu progresso**, exporte JSON e importe em outro navegador. A importação valida formato, IDs, tipos e tamanho de até 1 MB e apresenta um resumo antes de pedir confirmação. A mesclagem preserva rascunhos atuais não vazios, considera as datas de revisão mais próximas e usa os maiores contadores, sem somar cópias repetidas. O arquivo contém textos pessoais: guarde sua própria cópia.

Dados locais ilegíveis não são sobrescritos. O curso permite prática temporária e exportação da cópia bruta; a importação fica desabilitada para preservar o registro. Em falha de gravação, a interface orienta exportar a sessão antes de sair. Não há sincronização automática nem coordenação de gravações simultâneas entre várias abas.

## Arquivos e manutenção

- `english-data.js`: conteúdo autoral, IDs de aulas, expressões e exercícios. Preserve IDs quando o objetivo e o gabarito continuarem equivalentes; mudanças incompatíveis exigem migração do progresso.
- `english.js`: telas, exercícios, reprodução, persistência, revisão e exportação/importação.
- `english-writing-game.js`: motor dos games de escrita, compartilhado com o treino de vocabulário do Módulo 1 de **Inglês para iniciante**. Cada área mantém sua própria rodada e permissão de acesso.
- `english.css`: estilos responsivos que seguem o tema existente.
- Integração: `index.html`, `app.js`, `accounts.js` e `admin.js`.

## Verificação

Execute `node tests/english.test.mjs` e `node tests/english-accounts.test.mjs`. Eles verificam integridade das 15 aulas, exercícios, bloqueio de conclusão incompleta, persistência, agenda de revisão, isolamento, permissões, transferência e recuperação em falhas.

Validação local em Edge headless: 23 verificações em 1440×1050 e 390×844, incluindo navegação pelo portal, ausência de transbordamento horizontal, conclusão, revisão, retomada após recarregar e importação com confirmação. O harness isolado e as capturas ficam em `.qa/`, fora do versionamento. Voz audível e inteligibilidade requerem escuta no dispositivo real; o teste automatizado verifica a alternativa textual.

## Próxima validação pedagógica

Observar um iniciante usando as cinco aulas Pré-A1: consegue entender as instruções sem ajuda? Consegue lembrar expressões no dia seguinte? Consegue usá-las em um diálogo diferente? A partir dessa observação, ajustar a carga de conteúdo e ampliar o A1 com compreensão e interação adicionais e revisão humana das produções.
