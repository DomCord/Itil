import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const ctx=vm.createContext({FormData:class{constructor(form){this.form=form;}get(){return this.form.value;}}});
for(const file of ['english-diagram-game.js','english-kitchen-game.js'])vm.runInContext(await readFile(new URL('../'+file,import.meta.url),'utf8'),ctx);
const api=vm.runInContext('KitchenGame',ctx),items=Array.from(api.items);
assert.equal(items.length,36);assert.equal(new Set(items.map(p=>p.id)).size,36);
assert.deepEqual(Array.from(api.groups,g=>items.filter(p=>p.group===g.id).length),[7,7,7,7,8]);
const expected=['refrigerator','cabinet','microwave','range hood','shelf','clock','cooktop','cutting board','knife set','kitchen utensils','pot','kettle','blender','air fryer','coffee maker','toaster','spices','dish rack','sink','faucet','sponge','fruit bowl','pitcher','mug','oven','chair','dish towel','trash can','plate','wine glass','window','blinds','countertop','handle','plant','knife'];
assert.deepEqual(items.map(p=>p.en),expected);
for(const p of items){assert.ok(p.x>0&&p.x<1756&&p.y>0&&p.y<895);assert.ok(p.answers.includes(p.en));}
const png=await readFile(new URL('../assets/english/kitchen-scene.png',import.meta.url));assert.equal(png.subarray(1,4).toString(),'PNG');assert.equal(png.readUInt32BE(16),1756);assert.equal(png.readUInt32BE(20),895);
// RNG fixo verifica que aberturas consecutivas não repetem a mesma lista.
vm.runInContext('Math.random=()=>0',ctx);
let previousOrder;
for(let i=0;i<6;i++){const next=Array.from(api.create().order);assert.deepEqual([...next].sort(),items.map(p=>p.id).sort());if(previousOrder)assert.notDeepEqual(next,previousOrder);previousOrder=next;}
assert.deepEqual(Array.from(api.items,p=>p.number),items.map((_,i)=>i+1));
let allowed=true;const events={},focus=[];
const root={isConnected:true,innerHTML:'',addEventListener:(t,f)=>(events[t]||=[]).push(f),querySelector:s=>({focus:()=>focus.push(s)}),querySelectorAll:()=>[]};
const game=api.create(),order=Array.from(game.order);assert.deepEqual([...order].sort(),items.map(p=>p.id).sort());assert.equal(game.focusedId,order[0]);
assert.notDeepEqual(Array.from(api.create().order),order);assert.deepEqual(Array.from(game.order),order);
api.mount(root,game,()=>allowed);assert.deepEqual(Array.from(root.innerHTML.matchAll(/class="ghost[^"]*" data-kitchen-select="([^"]+)" aria-pressed/g),m=>m[1]),order);
const click=(kind,value)=>events.click.forEach(fn=>fn({target:{closest:s=>{
if(kind==='restart')return s.includes('action="restart"')?{}:null;
if(!s.includes('[data-kitchen-group]'))return null;
return {dataset:kind==='group'?{kitchenGroup:value}:kind==='select'?{kitchenSelect:value}:{}};
}}}));
const answer=(id,value)=>events.submit.forEach(fn=>fn({preventDefault(){},target:{closest:()=>({dataset:{kitchenForm:id},value})}}));
const draft=(id,value)=>events.input.forEach(fn=>fn({target:{dataset:{kitchenInput:id},value}}));
assert.equal((root.innerHTML.match(/data-kitchen-form=/g)||[]).length,1);assert.equal((root.innerHTML.match(/data-kitchen-point=/g)||[]).length,1);assert.doesNotMatch(root.innerHTML,/en-game-lives|♥|♡/);
assert.match(root.innerHTML,/en-kitchen-stage/);assert.match(root.innerHTML,/marker-end="url\(#en-kitchen-arrow\)"/);
assert.equal((root.innerHTML.match(/data-kitchen-select=/g)||[]).length,38);
click('select','plate');assert.match(root.innerHTML,/data-kitchen-form="plate"/);assert.match(root.innerHTML,/data-kitchen-point="plate"/);assert.doesNotMatch(root.innerHTML,/data-kitchen-point="fridge"/);
draft('plate','dinner');click('select','fridge');click('select','plate');assert.match(root.innerHTML,/value="dinner"/);
click('group','extras');assert.equal((root.innerHTML.match(/data-kitchen-form=/g)||[]).length,1);assert.equal((root.innerHTML.match(/data-kitchen-point=/g)||[]).length,1);assert.equal((root.innerHTML.match(/data-kitchen-select=/g)||[]).length,10);click('group','all');click('select','fridge');
answer('fridge',' FRIDGE ');draft('cabinet','cupboard');click('group','environment');assert.equal(game.drafts.cabinet,'cupboard');assert.match(root.innerHTML,/Fruteira/);
answer('fruit','fruit basket');assert.equal(focus.at(-1),'#en-kitchen-'+order.find(id=>items.find(p=>p.id===id).group==='environment'&&id!=='fruit'));assert.equal(Object.keys(game.answers).length,2);
click('zoom');assert.equal(game.zoom,true);
answer('pitcher','<img src=x>');assert.equal(Object.keys(game.answers).length,0);assert.equal(Object.keys(game.drafts).length,0);assert.equal(game.group,'all');assert.match(root.innerHTML,/&lt;img src=x&gt;/);assert.equal(focus.at(-1),'#en-kitchen-'+order[0]);assert.deepEqual(Array.from(game.order),order);
click('restart');assert.equal(game.zoom,false);assert.equal(game.group,'all');assert.equal(game.focusedId,order[0]);assert.deepEqual(Array.from(game.order),order);
click('group','structure');for(const p of items.slice(0,7))answer(p.id,p.en);const firstRemaining=items.find(p=>p.id===order.find(id=>!game.answers[id]));assert.equal(game.group,firstRemaining.group);assert.equal(focus.at(-1),'#en-kitchen-'+firstRemaining.id);
for(const p of items.slice(7,35))answer(p.id,' '+p.answers.at(-1).toUpperCase().replaceAll(' ','   ')+' ');
assert.equal(game.completed,false);assert.equal(Object.keys(game.answers).length,35);
answer('knife','fork');assert.equal(Object.keys(game.answers).length,0);assert.equal(game.group,'all');
for(const [id,wrong] of [['sink','faucet'],['kettle','teapot'],['blender','mixer']]){answer(id,wrong);assert.equal(Object.keys(game.answers).length,0);}
for(const p of items)answer(p.id,p.en);
assert.equal(game.completed,true);assert.match(root.innerHTML,/en-kitchen-game is-complete/);assert.match(root.innerHTML,/Parabéns! Cozinha completa!/);assert.equal(focus.at(-1),'#en-kitchen-title');
click('group','all');assert.equal((root.innerHTML.match(/readonly/g)||[]).length,1);assert.equal((root.innerHTML.match(/aria-label="Concluído"/g)||[]).length,36);
const completed=root.innerHTML;answer('fridge','wrong');assert.equal(root.innerHTML,completed);
click('restart');allowed=false;const locked=root.innerHTML;click('group','environment');answer('fridge','fridge');assert.equal(root.innerHTML,locked);
allowed=true;root.isConnected=false;answer('fridge','fridge');assert.equal(root.innerHTML,locked);
console.log('Kitchen: shuffled opening order without consecutive repeats, stable reference numbers, 36 reviewed items, floating input inside scene, one connected arrow, item navigation, five filters, retained drafts, valid image coordinates, dialect aliases, cross-group drafts, group focus, reset of all groups after 35 correct, semantic distinctions, completion, replay and permissions passed.');
