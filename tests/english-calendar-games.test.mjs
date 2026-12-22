import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const handlers={}, root={innerHTML:'',addEventListener:(type,fn)=>handlers[type]=fn,querySelector:()=>({focus(){}})};
const ctx=vm.createContext({document:{querySelector:()=>root},window:{},
  AuthGate:{isAuthenticated:()=>true,canAccessCourse:()=>true,currentUser:()=>({id:'calendar'}),progressKey:k=>k},
  localStorage:{getItem:()=>null,setItem(){}},FormData:class{constructor(form){this.form=form;}get(){return this.form.value;}}
});
for(const file of ['english-writing-game.js','english-data.js','english.js'])vm.runInContext(await readFile(new URL('../'+file,import.meta.url),'utf8'),ctx);
const run=s=>vm.runInContext(s,ctx), games=JSON.parse(run('JSON.stringify(EnglishData.writingGames)'));
assert.deepEqual(games.weekdays.items.map(p=>[p.pt,p.en]),[['segunda-feira','Monday'],['terça-feira','Tuesday'],['quarta-feira','Wednesday'],['quinta-feira','Thursday'],['sexta-feira','Friday'],['sábado','Saturday'],['domingo','Sunday']]);
assert.deepEqual(games.months.items.map(p=>[p.pt,p.en]),[['janeiro','January'],['fevereiro','February'],['março','March'],['abril','April'],['maio','May'],['junho','June'],['julho','July'],['agosto','August'],['setembro','September'],['outubro','October'],['novembro','November'],['dezembro','December']]);
assert.equal(new Set(Object.values(games).flatMap(g=>g.items.map(p=>p.id))).size,59);
const click=(en,data={})=>handlers.click({target:{closest:()=>({dataset:{en,...data}})}});
const answer=value=>handlers.submit({preventDefault(){},target:{closest:s=>s==='[data-en-number-form]'?{value}:null}});
run('EnglishCourse.open()');click('view',{view:'game'});
for(const id of ['numbers','weekdays','months'])assert.match(root.innerHTML,new RegExp(`data-game="${id}"`));
for(const type of ['weekdays','months']){
  const g=games[type],n=g.items.length;
  click('number-start',{game:type});
  assert.ok(root.innerHTML.includes(`${g.unit} 1 de ${n}`));
  assert.match(root.innerHTML,/aria-label="3 de 3 vidas"/);
  const empty=root.innerHTML;answer(' ');assert.equal(root.innerHTML,empty);
  answer(g.items[0].en.slice(0,3)); // Abbreviations require the full name.
  assert.match(root.innerHTML,/aria-label="2 de 3 vidas"/);assert.match(root.innerHTML,/id="en-number-answer"[^>]*value=""/);
  assert.ok(root.innerHTML.includes(g.items[0].en));
  for(const p of g.items){assert.ok(root.innerHTML.includes(`>${p.pt}<`));answer(`  ${p.en.toUpperCase()}  `);}
  assert.match(root.innerHTML,/Parabéns por concluir/);
  assert.ok(root.innerHTML.includes(`>${n-1}/${n}<`));
  assert.ok(root.innerHTML.includes(`data-game="${type}"`));
  assert.ok(root.innerHTML.includes(`Você escreveu os ${n} ${g.plural}`));
  click('number-retry');assert.ok(root.innerHTML.includes(`${g.unit} 1 de 1`));
  answer('wrong');answer('wrong');answer('wrong');
  assert.ok(root.innerHTML.includes(`${g.unit} 1 de ${n}`)); // Reset to selected game, never numbers.
  assert.match(root.innerHTML,/aria-label="3 de 3 vidas"/);assert.match(root.innerHTML,/0 acertos de primeira/);
  assert.match(root.innerHTML,/Erros da rodada anterior/);assert.ok(root.innerHTML.includes(`>${g.items[0].pt}<`));
  answer(g.items[0].en.toLowerCase());
  click('view',{view:'today'});click('view',{view:'game'});
  assert.ok(root.innerHTML.includes(`${g.unit} 2 de ${n}`));
  click('game-menu');assert.match(root.innerHTML,/Escolha seu treinamento/);
  click('number-start',{game:type});for(const p of g.items)answer(p.en);
  assert.ok(root.innerHTML.includes(`>${n}/${n}<`));
  click('number-start',{game:type});assert.ok(root.innerHTML.includes(`${g.unit} 1 de ${n}`));
}
click('game-menu');click('number-start',{game:'numbers'});assert.match(root.innerHTML,/Número 1 de 40/);
console.log('Calendar games: 7 weekdays and 12 months, full spellings, ordering, case normalization, scores, lives, retry, selected-game restart, navigation and congratulations passed.');
