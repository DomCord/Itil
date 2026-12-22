import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

const read=f=>readFile(new URL('../'+f,import.meta.url),'utf8');
let user='learner-a', granted=true, now=Date.parse('2026-12-21T12:00:00Z');
class Clock extends Date { constructor(...args){super(...(args.length?args:[now]));} static now(){return now;} }
const storage=new Map(), handlers={}, nodes=new Map();
const node=id=>{if(!nodes.has(id))nodes.set(id,{textContent:'',value:'',hidden:true,classList:{toggle(){}}});return nodes.get(id);};
const root={innerHTML:'',addEventListener:(name,fn)=>handlers[name]=fn,querySelector:node};
const ctx=vm.createContext({Date:Clock,console,localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},
  AuthGate:{isAuthenticated:()=>true,canAccessCourse:()=>granted,currentUser:()=>({id:user}),progressKey:k=>user+'-'+k},
  document:{querySelector:()=>root},window:{},FormData:class {constructor(form){this.form=form;}get(){return this.form.value;}}});
for(const file of ['english-writing-game.js','english-data.js','english.js'])vm.runInContext(await read(file),ctx,{filename:file});
const run=s=>vm.runInContext(s,ctx), lessons=JSON.parse(run('JSON.stringify(EnglishData.lessons)'));
assert.equal(lessons.length,15);assert.equal(lessons.filter(l=>l.level==='Pré-A1').length,5);
const ids=new Set();for(const l of lessons){
  for(const id of [l.id,...l.phrases.map(p=>p.id),...l.exercises.map(q=>q.id)]){assert.ok(!ids.has(id));ids.add(id);}
  assert.equal(l.phrases.length,4);assert.equal(l.exercises.length,3);
  assert.equal(new Set(l.exercises.map(q=>q.type)).size,3);
  for(const q of l.exercises)if(q.options){assert.equal(new Set(q.options).size,3);assert.ok(q.options.includes(q.answer));}
  assert.ok(l.dialogue&&l.translation&&l.note&&l.production&&l.model);
}
const click=(en,data={})=>handlers.click({target:{closest:()=>({dataset:{en,...data}})}});
const answer=(q,value)=>{
  const form={dataset:{enForm:q.id},value,querySelector:()=>node('feedback')};
  handlers.submit({target:{closest:()=>form},preventDefault(){}});
};
const input=(id,value,checked=false)=>handlers.input({target:{id,value,checked}});
const stored=()=>JSON.parse(storage.get(user+'-study-english-v1'));
run('EnglishCourse.open()');assert.match(root.innerHTML,/Estudar hoje/);
click('lesson',{id:'p01'});click('complete',{id:'p01'});assert.equal(stored().lessons.p01.completedAt,undefined);
answer(lessons[0].exercises[0],'wrong');assert.equal(stored().lessons.p01.answers['p01-q1'].correct,false);
for(const q of lessons[0].exercises)answer(q,q.answer.toUpperCase()+'!');
input('en-draft','Hello! My name is Rafael.');input('en-spoken','',true);
click('complete',{id:'p01'});assert.ok(stored().lessons.p01.completedAt);
assert.equal(Object.keys(stored().reviews).length,4);
assert.equal(stored().lessons.p01.answers['p01-q1'].attempts,2);
const firstDue=stored().reviews['p01-p1'].due;
assert.equal(firstDue,now+86400000);
click('complete',{id:'p01'});assert.equal(stored().reviews['p01-p1'].due,firstDue);
run('EnglishCourse.open()');click('lesson',{id:'p01'});assert.match(root.innerHTML,/Hello! My name is Rafael/);
click('help',{q:'p01-q3'});assert.equal(stored().lessons.p01.answers['p01-q3'].assisted,true);
now+=86400000;click('view',{view:'review'});assert.match(root.innerHTML,/4 para hoje/);
click('rate',{rating:'good'});assert.equal(stored().reviews['p01-p1'].count,0); // reveal required
click('reveal');click('rate',{rating:'again'});
assert.equal(stored().reviews['p01-p1'].due,now+600000);
assert.equal(stored().reviews['p01-p1'].lapses,1);
click('reveal');click('rate',{rating:'good'});assert.equal(stored().reviews['p01-p2'].count,1);
click('view',{view:'progress'});assert.match(root.innerHTML,/Objetivos praticados/);
user='learner-b';run('EnglishCourse.open()');assert.match(root.innerHTML,/0<small>/);
click('lesson',{id:'a01'});assert.equal(stored().lessons.p01,undefined);
const before=storage.get('learner-a-study-english-v1');
granted=false;click('lesson',{id:'p01'});assert.equal(storage.get('learner-a-study-english-v1'),before);
granted=true;storage.set('learner-b-study-english-v1','{broken');run('EnglishCourse.open()');
assert.match(root.innerHTML,/Não foi possível ler/);click('lesson',{id:'p01'});
assert.equal(storage.get('learner-b-study-english-v1'),'{broken');
// Missing speech support: preserve text fallback and mark assistance.
user='learner-c';run('EnglishCourse.open()');click('lesson',{id:'p01'});click('listen-question',{q:'p01-q3'});
assert.equal(stored().lessons.p01.answers['p01-q3'].assisted,true);
assert.match(root.innerHTML,/Áudio indisponível/);
// Whole curriculum completion produces distinct review IDs and survives reload.
for(const l of lessons){click('lesson',{id:l.id});for(const q of l.exercises)answer(q,q.answer);input('en-draft',l.model);input('en-spoken','',true);click('complete',{id:l.id});}
assert.equal(Object.values(stored().lessons).filter(l=>l.completedAt).length,15);
assert.equal(Object.keys(stored().reviews).length,60);
run('EnglishCourse.open()');assert.match(root.innerHTML,/15<small>/);
// Import requires a valid file and explicit confirmation; repeated merges do not duplicate reviews.
const backup=JSON.stringify(stored());user='learner-d';run('EnglishCourse.open()');
await handlers.input({target:{id:'en-import',files:[{size:backup.length,text:async()=>backup}]}});
assert.equal(storage.has(user+'-study-english-v1'),false);
assert.match(root.innerHTML,/Arquivo válido/);click('import-confirm');
assert.equal(Object.keys(stored().reviews).length,60);
const imported=JSON.stringify(stored());
await handlers.input({target:{id:'en-import',files:[{size:30,text:async()=>'{"version":1,"lessons":1,"reviews":{}}'}]}});
assert.equal(JSON.stringify(stored()),imported);assert.match(root.innerHTML,/Arquivo inválido/);
await handlers.input({target:{id:'en-import',files:[{size:backup.length,text:async()=>backup}]}});click('import-confirm');
assert.equal(Object.keys(stored().reviews).length,60);
const html=await read('index.html');assert.ok(html.indexOf('english-data.js')<html.indexOf('english.js'));assert.ok(html.indexOf('english.js')<html.indexOf('src="app.js'));
assert.match(await read('admin.js'),/ingles: 'Inglês do Zero/);
assert.match(await read('app.js'),/data-course="ingles"/);
console.log('English pilot: 15 lessons, exercises, completion, review scheduling, reload, isolation, permission checks, corrupt storage and audio fallback passed.');
