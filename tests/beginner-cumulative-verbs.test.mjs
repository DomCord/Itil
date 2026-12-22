import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const ctx=vm.createContext({FormData:class{constructor(form){this.form=form;}get(){return this.form.value;}}});
for(const file of ['english-writing-game.js','beginner-english-data.js'])vm.runInContext(await readFile(new URL('../'+file,import.meta.url),'utf8'),ctx);
const data=vm.runInContext('BeginnerEnglishData',ctx),engine=vm.runInContext('EnglishWritingGame',ctx);
const expected=[
  ['module-1',['Have','Want','Need','Like','Use']],
  ['module-2',['Go','go out','go back','come','come back']],
  ['module-3',['take','do','make','work','cook']],
  ['module-4',['watch','can','think','speak','talk to']],
  ['module-5',['walk','eat','drink','stay','say']],
  ['module-6-part-1',['be','get','know','see','look at']],
  ['module-6-part-2',['listen to','love','give','live','find']],
  ['module-7',['tell','buy','sell','ask','feel']],
  ['module-8',['try','call','stop','help','finish']],
  ['module-9-part-1',['start','play','let','study','sleep']]
];
const expectedPt=[['pegar, levar, tomar','fazer (executar)','fazer (criar)','trabalhar, funcionar','cozinhar'],['assistir','poder, conseguir','pensar, achar','falar','conversar com, falar com'],['caminhar, andar','comer','beber','ficar','dizer'],['ser, estar','obter, receber, ficar','conhecer, saber','ver','olhar para'],['escutar','amar','dar','viver, morar','encontrar'],['dizer, falar, contar','comprar','vender','perguntar, pedir','sentir'],['tentar, provar','chamar, telefonar','parar','ajudar','terminar'],['começar','jogar, brincar, tocar','deixar','estudar','dormir']];
assert.equal(data.games['module-1'].title,'Desafio Módulo 1');assert.equal(Object.keys(data.challenges).length,10);assert.equal(Object.keys(data.reviews).length,9);
let learned=[];
for(const [index,[id,words]] of expected.entries()){
  const challenge=data.challenges[id];assert.equal(challenge.title,'Memorização 5 Verbos');assert.deepEqual(Array.from(challenge.words,p=>p.en),words);
  if(index>=2)assert.deepEqual(Array.from(challenge.words,p=>p.pt),expectedPt[index-2]);
  learned.push(...words);if(index===0)continue;
  const review=data.reviews[id];assert.equal(review.title,'Revisão Geral Verbos');assert.equal(review.roundsRequired,1);assert.deepEqual(Array.from(review.items,p=>p.en),learned);
  assert.equal(new Set(Array.from(review.items,p=>p.id)).size,(index+1)*5);
  const game=engine.create(review,id);for(const p of review.items.slice(0,-1))engine.answer(game,p.en);
  assert.equal(game.index,review.items.length-1);engine.answer(game,'wrong');assert.equal(game.index,0);assert.equal(game.firstTry,0);
  for(const p of review.items)engine.answer(game,' '+p.en.toUpperCase().replaceAll(' ','   ')+' ');
  assert.equal(game.index,review.items.length);assert.equal(game.roundsCompleted,1);assert.equal(game.firstTry,learned.length);
}
assert.equal(learned.length,50);
// The longest review must not fire its completion callback before the final valid answer.
const events={};let completed=0;const root={isConnected:true,innerHTML:'',addEventListener:(t,f)=>events[t]=f,querySelector:()=>({focus(){}})};
const config=data.reviews['module-9-part-1'];engine.mount(root,config,()=>true,{idPrefix:'review-writing',onComplete:()=>completed++});
assert.match(root.innerHTML,/50 acertos consecutivos/);events.click({target:{closest:()=>({dataset:{writingAction:'number-start'}})}});
const answer=value=>events.submit({preventDefault(){},target:{closest:()=>({value})}});
for(const p of config.items.slice(0,-1))answer(p.en);assert.equal(completed,0);
answer('wrong');assert.equal(completed,0);assert.match(root.innerHTML,/Verbo 1 de 50/);assert.match(root.innerHTML,/0 acertos consecutivos/);
for(const p of config.items)answer(p.en);assert.equal(completed,1);assert.match(root.innerHTML,/50 verbos em 1 rodada, sem errar/);
console.log('Cumulative verbs: 10 exact five-verb batches, nine ordered reviews of 10–50 verbs, supplied Portuguese meanings, unique IDs, one perfect pass, last-answer reset and final callback passed.');
