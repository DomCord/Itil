/* Vocabulário e regras das atividades do curso iniciante. */
const BeginnerEnglishData = (() => {
  const verbs=items=>items.map(([en,pt])=>({id:en.toLowerCase().replace(/ /g,'-'),en,pt,answers:[en.toLowerCase()]}));
  const batches=[
    ["module-1","Módulo 1",[["Have","ter"],["Want","querer"],["Need","precisar"],["Like","gostar"],["Use","usar"]]],
    ["module-2","Módulo 2",[["Go","ir, vou, vai..."],["go out","sair"],["go back","voltar (ir de volta)"],["come","vir"],["come back","voltar (vir de volta)"]]],
    ["module-3","Módulo 3",[["take","pegar, levar, tomar"],["do","fazer (executar)"],["make","fazer (criar)"],["work","trabalhar, funcionar"],["cook","cozinhar"]]],
    ["module-4","Módulo 4",[["watch","assistir"],["can","poder, conseguir"],["think","pensar, achar"],["speak","falar"],["talk to","conversar com, falar com"]]],
    ["module-5","Módulo 5",[["walk","caminhar, andar"],["eat","comer"],["drink","beber"],["stay","ficar"],["say","dizer"]]],
    ["module-6-part-1","Módulo 6 · Parte 1",[["be","ser, estar"],["get","obter, receber, ficar"],["know","conhecer, saber"],["see","ver"],["look at","olhar para"]]],
    ["module-6-part-2","Módulo 6 · Parte 2",[["listen to","escutar"],["love","amar"],["give","dar"],["live","viver, morar"],["find","encontrar"]]],
    ["module-7","Módulo 7",[["tell","dizer, falar, contar"],["buy","comprar"],["sell","vender"],["ask","perguntar, pedir"],["feel","sentir"]]],
    ["module-8","Módulo 8",[["try","tentar, provar"],["call","chamar, telefonar"],["stop","parar"],["help","ajudar"],["finish","terminar"]]],
    ["module-9-part-1","Módulo 9 · Parte 1",[["start","começar"],["play","jogar, brincar, tocar"],["let","deixar"],["study","estudar"],["sleep","dormir"]]]
  ];
  const challenges={},reviews={};let accumulated=[];
  for(const [id,moduleLabel,words] of batches){
    challenges[id]={title:'Memorização 5 Verbos',moduleLabel,words:verbs(words)};
    accumulated=[...accumulated,...challenges[id].words];
    if(id!=='module-1')reviews[id]={
      title:'Revisão Geral Verbos',moduleLabel,unit:'Verbo',plural:'verbos',countArticle:'os',
      mode:'perfect-rounds',roundsRequired:1,prompt:'Escreva este verbo em inglês:',
      help:'Complete a lista uma vez sem errar. Qualquer erro volta ao primeiro verbo. Escreva as expressões completas, incluindo os espaços.',
      items:[...accumulated]
    };
  }
  return {
  games:{
    'module-1':{
      title:'Desafio Módulo 1',moduleLabel:'Módulo 1',unit:'Palavra',plural:'palavras',countArticle:'as',
      mode:'perfect-rounds',roundsRequired:3,
      prompt:'Escreva esta palavra em inglês:',
      help:'Escreva uma palavra por extenso. Os significados podem variar conforme o contexto da frase.',
      items:[
        ['Hurry','Depressa'],
        ['What','que'],
        ['Hi','Oi'],
        ['Yes','Sim'],
        ['Absolutely','Absolutamente'],
        ['Sure','Claro'],
        ['Where','Onde'],
        ['No','Não'],
        ['Me','Eu'],
        ['Deal','Combinado']
      ].map(([en,pt],i)=>({id:`beginner-module-1-word-${i+1}`,pt,en,answers:[en.toLowerCase()]}))
    }
  },
  challenges,
  challenge:challenges['module-1'],
  reviews
};
})();
