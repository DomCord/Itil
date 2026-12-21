import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
import {TextEncoder} from 'node:util';
import vm from 'node:vm';
const read=f=>readFile(new URL('../'+f,import.meta.url),'utf8');
const local=new Map(),session=new Map(),nodes=new Map(),events=new Map();
const storage=m=>({getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)});
const node=s=>{if(!nodes.has(s))nodes.set(s,{innerHTML:'',textContent:'',classList:{add(){},remove(){},toggle(){}},style:{setProperty(){}},setAttribute(){},addEventListener:(t,f)=>events.set(s+':'+t,f),querySelector:node,querySelectorAll:()=>[]});return nodes.get(s);};
const location=new URL('https://domcord.github.io/Itil/');
const ctx=vm.createContext({crypto:webcrypto,TextEncoder,URL,location,
  localStorage:storage(local),sessionStorage:storage(session),
  document:{querySelector:node,querySelectorAll:()=>[],documentElement:{style:{}}},
  window:{location,scrollTo(){},addEventListener(){}},requestAnimationFrame:f=>f(),navigator:{userAgent:'Edge',platform:'Win32',maxTouchPoints:0}});
vm.runInContext(await read('accounts.js'),ctx);
const accounts=vm.runInContext('PortalAccounts',ctx);
await accounts.initialize();await accounts.login('admin','domcord');
assert.ok(accounts.canAccessCourse('ingles-iniciante'));
const adminSession=session.get('study-session-v1');
Object.assign(ctx,{AuthGate:{initialize(){},isAuthenticated:()=>Boolean(accounts.currentUser()),currentUser:accounts.currentUser,canAccessCourse:accounts.canAccessCourse,progressKey:accounts.progressKey,isAdministrator:()=>accounts.currentUser()?.role==='admin'},SlidesModule:{total:233}});
const html=await read('index.html');
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1].split('?')[0]);
for(const script of scripts.filter(s=>!['accounts.js','auth.js','slides.js'].includes(s)))vm.runInContext(await read(script),ctx,{filename:script});
const run=s=>vm.runInContext(s,ctx);
run('home()');assert.ok(node('#app').innerHTML.includes('data-course="ingles-iniciante"'));
assert.ok(node('#app').innerHTML.includes('data-course="ingles"')); // Separate existing pilot.
assert.equal(run('VideosModule.countFor("ingles-iniciante")'),1);
assert.equal(run('VideosModule.countFor("itil")'),36);
assert.equal(run('VideosModule.modulesFor("ingles-iniciante")[0].title'),'Módulo 1');
const learner=await accounts.createUser({username:'qa.beginner',password:'BeginnerTest2026',role:'user',courses:['ingles-iniciante'],expiresOn:null});
await accounts.login('qa.beginner','BeginnerTest2026');
assert.equal(accounts.canAccessCourse('ingles'),false);
run('home()');assert.ok(node('#app').innerHTML.includes('data-course="ingles-iniciante"'));assert.ok(!node('#app').innerHTML.includes('data-course="ingles"'));
run('courseHome("ingles-iniciante")');
assert.ok(node('#app').innerHTML.includes('Módulo 1'));assert.ok(node('#app').innerHTML.includes('data-module-index="0"'));
assert.ok(!node('#app').innerHTML.includes('Estatísticas dos simulados'));
events.get('#app:click')({target:{closest:()=>({dataset:{action:'videos',moduleIndex:'0'}})}});
const player=node('#app').innerHTML;
assert.equal((player.match(/<iframe/g)||[]).length,1);
assert.ok(player.includes('S45kHeWnT0M'));assert.ok(player.includes('Módulo 1'));
assert.ok(player.includes('strict-origin-when-cross-origin'));assert.ok(player.includes('allowfullscreen'));
assert.ok(!player.includes('slides e simulados'));
const embedded=new URL(player.match(/<iframe\s+src="([^"]+)"/)[1]);
assert.equal(embedded.origin,'https://www.youtube.com');assert.equal(embedded.pathname,'/embed/S45kHeWnT0M');
assert.equal(embedded.searchParams.get('si'),'OFKlGHPs0VJJfZxg');assert.equal(embedded.searchParams.get('origin'),location.origin);
run('courseHome()');assert.ok(node('#app').innerHTML.includes('Módulo 1'));assert.ok(!node('#app').innerHTML.includes('<iframe'));
run('VideosModule.open("ingles-iniciante",99)');assert.ok(!node('#app').innerHTML.includes('<iframe'));
// Revoked access cannot render the course or its video.
const learnerSession=session.get('study-session-v1');session.set('study-session-v1',adminSession);
await accounts.updateUser(learner.id,{role:'user',courses:['ingles'],expiresOn:null});
session.set('study-session-v1',learnerSession);run('home()');
const before=node('#app').innerHTML;
assert.ok(!before.includes('data-course="ingles-iniciante"'));
run('VideosModule.open("ingles-iniciante")');assert.equal(node('#app').innerHTML,before);
assert.ok((await read('admin.js')).includes("'ingles-iniciante': 'Inglês para iniciante'"));
console.log('Beginner English: separate course and permission, Module 1, one exact YouTube embed, module navigation, invalid module and revocation passed.');
