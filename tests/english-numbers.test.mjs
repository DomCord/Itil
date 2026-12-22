import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const handlers={}, storage=new Map();let granted=true,user='numbers-a';
const root={innerHTML:'',addEventListener:(type,fn)=>handlers[type]=fn,querySelector:()=>({focus(){}})};
const ctx=vm.createContext({
  document:{querySelector:()=>root},window:{},
  AuthGate:{isAuthenticated:()=>true,canAccessCourse:()=>granted,currentUser:()=>({id:user}),progressKey:k=>user+'-'+k},
  localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},
  FormData:class{constructor(form){this.form=form;}get(){return this.form.value;}}
});
for(const file of ['english-writing-game.js','english-data.js','english.js'])vm.runInContext(await readFile(new URL('../'+file,import.meta.url),'utf8'),ctx);
const run=s=>vm.runInContext(s,ctx);
const numbers=JSON.parse(run('JSON.stringify(EnglishData.numberGame)'));
assert.equal(numbers.length,40);assert.equal(new Set(numbers.map(p=>p.id)).size,40);
assert.deepEqual(numbers.slice(27).map(p=>p.pt),['mil','dez mil','vinte mil','trinta mil','quarenta mil','cinquenta mil','sessenta mil','setenta mil','oitenta mil','noventa mil','cem mil','milhão','bilhão']);
assert.deepEqual(numbers.map(p=>p.en),['ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety','one hundred','two hundred','three hundred','four hundred','five hundred','six hundred','seven hundred','eight hundred','nine hundred','one thousand','ten thousand','twenty thousand','thirty thousand','forty thousand','fifty thousand','sixty thousand','seventy thousand','eighty thousand','ninety thousand','one hundred thousand','one million','one billion']);
const click=(en,data={})=>handlers.click({target:{closest:()=>({dataset:{en,...data}})}});
const answer=value=>handlers.submit({preventDefault(){},target:{closest:selector=>selector==='[data-en-number-form]'?{value}:null}});
run('EnglishCourse.open()');assert.match(root.innerHTML,/>Game</);
click('view',{view:'game'});assert.match(root.innerHTML,/Números por extenso/);
click('number-start');assert.match(root.innerHTML,/Número 1 de 40/);
assert.match(root.innerHTML,/aria-label="3 de 3 vidas"/);
const initial=root.innerHTML;click('number-next');assert.equal(root.innerHTML,initial);
answer(' ');assert.equal(root.innerHTML,initial);
answer('10');assert.match(root.innerHTML,/Ainda não/);assert.match(root.innerHTML,/“ten”/);
assert.match(root.innerHTML,/aria-label="2 de 3 vidas"/);
assert.match(root.innerHTML,/id="en-number-answer"[^>]*value=""/);
assert.match(root.innerHTML,/class="en-wrong" lang="en">10</);
click('number-next');assert.match(root.innerHTML,/Número 1 de 40/);
answer(' TEN ');assert.match(root.innerHTML,/Número 2 de 40/);
assert.match(root.innerHTML,/aria-label="2 de 3 vidas"/); // A correct answer does not refill hearts.
assert.match(root.innerHTML,/class="en-wrong" lang="en">10</); // Mistake remains visible after advancing.
assert.doesNotMatch(root.innerHTML,/✓ Correto!|data-en="number-next"/);
click('view',{view:'today'});click('view',{view:'game'});assert.match(root.innerHTML,/Número 2 de 40/);
for(const p of numbers.slice(1)){
  assert.match(root.innerHTML,new RegExp('>'+p.pt+'<'));
  if(p.en==='forty'){answer('fourty');assert.match(root.innerHTML,/Ainda não/);assert.match(root.innerHTML,/aria-label="1 de 3 vidas"/);}
  answer(p.en==='two hundred'?' TWO   HUNDRED ':p.pt==='cem'?'a hundred':p.pt==='mil'?'thousand':p.pt==='milhão'?'million':p.pt==='bilhão'?'billion':p.en);
  assert.doesNotMatch(root.innerHTML,/✓ Correto!|data-en="number-next"/);
}
assert.match(root.innerHTML,/Você escreveu os 40 números/);assert.match(root.innerHTML,/>38\/40</);assert.match(root.innerHTML,/>42</);
assert.match(root.innerHTML,/dez →/);assert.match(root.innerHTML,/quarenta →/);
click('number-next');assert.match(root.innerHTML,/Você escreveu os 40 números/);
click('number-retry');assert.match(root.innerHTML,/Número 1 de 2/);
answer('ten');answer('forty');
assert.match(root.innerHTML,/Você acertou todos na primeira tentativa/);
click('number-start');assert.match(root.innerHTML,/Número 1 de 40/);
answer('ten');answer('eleven');assert.match(root.innerHTML,/Número 3 de 40/);
answer('twelv');answer('12');answer('<img src=x>');
assert.match(root.innerHTML,/Número 1 de 40/);
assert.match(root.innerHTML,/aria-label="3 de 3 vidas"/);
assert.match(root.innerHTML,/0 acertos de primeira/);
assert.match(root.innerHTML,/jogo recomeçou do zero/);
assert.match(root.innerHTML,/Erros da rodada anterior/);
assert.match(root.innerHTML,/&lt;img src=x&gt;/);assert.doesNotMatch(root.innerHTML,/<img src=x>/);
assert.match(root.innerHTML,/id="en-number-answer"[^>]*value=""/);
answer(' ');assert.match(root.innerHTML,/aria-label="3 de 3 vidas"/);
for(const p of numbers)answer(p.en);
assert.match(root.innerHTML,/>40\/40</);assert.match(root.innerHTML,/>40</);
click('number-start');
granted=false;answer('ten');assert.match(root.innerHTML,/Número 1 de 40/);
granted=true;user='numbers-b';run('EnglishCourse.open()');click('view',{view:'game'});assert.match(root.innerHTML,/Começar treinamento/);
console.log('Number game: translations, automatic advance, cleared input, three hearts, visible escaped mistakes, restart with zero score, retry, scores, navigation and permissions passed.');
