import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const ctx=vm.createContext({FormData:class{constructor(form){this.form=form;}get(){return this.form.value;}}});
for(const file of ['english-writing-game.js','beginner-english-data.js','beginner-challenge.js'])vm.runInContext(await readFile(new URL('../'+file,import.meta.url),'utf8'),ctx);
assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(BeginnerEnglishData.challenge.words.map(p=>[p.en,p.pt]))',ctx)),[['Have','ter'],['Want','querer'],['Need','precisar'],['Like','gostar'],['Use','usar']]);
for(const moduleId of vm.runInContext('Object.keys(BeginnerEnglishData.challenges)',ctx)){
const config=vm.runInContext(`BeginnerEnglishData.challenges['${moduleId}']`,ctx),ids=Array.from(config.words,p=>p.id);
const completed=new Set(),events={},childEvents={};let allowed=true;
const checkbox={checked:false},levelButton={textContent:''};
const child={isConnected:true,innerHTML:'',addEventListener:(t,f)=>childEvents[t]=f,querySelector:()=>({focus(){}})};
const root={isConnected:true,innerHTML:'',addEventListener:(t,f)=>events[t]=f,querySelector:s=>s==='#beginner-challenge-writing'?child:s==='.en-completion input'?checkbox:s==='[data-level="3"]'?levelButton:{focus(){}}};
vm.runInContext('BeginnerChallenge',ctx).mount(root,{config,allowed:()=>allowed,done:n=>completed.has(n),complete:n=>completed.add(n)});
assert.ok(root.innerHTML.includes(config.moduleLabel));assert.ok(root.innerHTML.includes(config.words[0].en));
const attributes={},faces={'.en-flash-front':{},'.en-flash-back':{}},classes=new Set();
const flashcard={dataset:{challengeAction:'flashcard'},classList:{add:c=>classes.add(c)},setAttribute:(k,v)=>attributes[k]=v,querySelector:s=>({setAttribute:(k,v)=>faces[s][k]=v})};
const click=(action,data={})=>events.click({target:{closest:()=>action==='flashcard'?flashcard:{dataset:{challengeAction:action,...data}}}});
click('level',{level:'2'});assert.match(root.innerHTML,/Cartão 1 de 5/);click('next-card');assert.match(root.innerHTML,/Cartão 1 de 5/);
assert.doesNotMatch(root.innerHTML,/data-challenge-action="(?:flip|next-card)"/);
for(let i=0;i<5;i++){
  assert.match(root.innerHTML,new RegExp(`Cartão ${i+1} de 5`));
  const beforeFlip=root.innerHTML;classes.clear();click('flashcard');
  assert.equal(root.innerHTML,beforeFlip,'Reveal preserves the DOM for the CSS transition');
  assert.equal(classes.has('is-flipped'),true);assert.equal(faces['.en-flash-front']['aria-hidden'],'true');assert.equal(faces['.en-flash-back']['aria-hidden'],'false');
  assert.match(attributes['aria-label'],i===4?/ir ao nível 2/:/próxima palavra/);
  assert.equal(completed.has(1),false);click('flashcard');
  if(i<4)assert.doesNotMatch(root.innerHTML,/class="en-flashcard is-flipped"/);
}
assert.deepEqual([...completed],[1]);assert.match(root.innerHTML,/Nível 2 · Encontre os pares/);
const order=[...root.innerHTML.matchAll(/data-side="pt" data-word="([^"]+)"/g)].map(m=>m[1]);assert.equal(order.length,5);assert.notDeepEqual(order,ids);
click('pair',{side:'en',word:ids[0]});click('pair',{side:'pt',word:ids[2]});assert.match(root.innerHTML,/en-match-word wrong/);assert.equal(completed.has(2),false);
for(const id of ids){click('pair',{side:'en',word:id});click('pair',{side:'pt',word:id});}
assert.equal(completed.has(2),true);assert.match(root.innerHTML,/5 de 5 pares/);assert.equal((root.innerHTML.match(/en-match-word matched/g)||[]).length,10);
click('continue-writing');assert.match(child.innerHTML,/15 acertos consecutivos/);assert.equal(completed.has(3),false);
childEvents.click({target:{closest:()=>({dataset:{writingAction:'number-start'}})}});
const answer=value=>childEvents.submit({preventDefault(){},target:{closest:()=>({value})}});
const words=Array.from(config.words,p=>p.en);
for(let n=0;n<14;n++)answer(words[n%5]);assert.match(child.innerHTML,/14 acertos consecutivos/);assert.equal(completed.has(3),false);
answer('wrong');assert.match(child.innerHTML,/0 acertos consecutivos/);assert.match(child.innerHTML,/Verbo 1 de 5/);
for(let n=0;n<15;n++)answer(words[n%5]);assert.match(child.innerHTML,/Parabéns/);assert.equal(completed.has(3),true);assert.equal(checkbox.checked,true);
allowed=false;const before=root.innerHTML;click('level',{level:'1'});assert.equal(root.innerHTML,before);
}
console.log('Challenge: single-card flip/advance, animated DOM preservation, accessible faces, shuffled pairs, level unlocks, 3×5 writing, reset, completion and permissions passed.');
