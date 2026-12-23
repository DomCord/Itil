import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

const sources=await Promise.all(['english-diagram-game.js','english-kitchen-game.js'].map(file=>readFile(new URL('../'+file,import.meta.url),'utf8')));
function setup(initialVoices=[{lang:'pt-BR'},{lang:'en-GB'},{lang:'en-US'}],supported=true){
  const spoken=[],listeners=new Map(),page=new Map(),doc=new Map(),events=new Map(),nodes=new Map();
  let voices=initialVoices,cancels=0,allowed=true;
  const add=(map,type,fn)=>{if(!map.has(type))map.set(type,new Set());map.get(type).add(fn);};
  const synth={getVoices:()=>voices,speak:u=>spoken.push(u),cancel:()=>cancels++,addEventListener:(t,f)=>add(listeners,t,f),removeEventListener:(t,f)=>listeners.get(t)?.delete(f)};
  const document={hidden:false,addEventListener:(t,f)=>add(doc,t,f),removeEventListener:(t,f)=>doc.get(t)?.delete(f)};
  const window={...(supported?{speechSynthesis:synth,SpeechSynthesisUtterance:class{constructor(text){this.text=text;}}}:{}),addEventListener:(t,f)=>add(page,t,f),removeEventListener:(t,f)=>page.get(t)?.delete(f)};
  const ctx=vm.createContext({window,document,FormData:class{constructor(form){this.value=form.value;}get(){return this.value;}}});
  for(const source of sources)vm.runInContext(source,ctx);
  const api=vm.runInContext('KitchenGame',ctx),game=api.create();
  const root={isConnected:true,innerHTML:'',addEventListener:(t,f)=>add(events,t,f),querySelector:s=>{if(!nodes.has(s))nodes.set(s,{focus(){},textContent:''});return nodes.get(s);}};
  api.mount(root,game,()=>allowed);
  const click=data=>events.get('click').forEach(fn=>fn({target:{closest:selector=>{
    if(data.restart)return selector.includes('action="restart"')?{}:null;
    return Object.keys(data).some(k=>selector.includes(k==='kitchenAudio'?'[data-kitchen-audio]':k==='kitchenSelect'?'[data-kitchen-select]':k==='kitchenGroup'?'[data-kitchen-group]':'[data-kitchen-zoom]'))?{dataset:data}:null;
  }}}));
  const submit=(id,value)=>events.get('submit').forEach(fn=>fn({preventDefault(){},target:{closest:()=>({dataset:{kitchenForm:id},value})}}));
  return {api,game,root,spoken,synth,document,click,submit,status:()=>nodes.get('#en-kitchen-audio-status').textContent,cancels:()=>cancels,voicesChanged:value=>{voices=value;listeners.get('voiceschanged')?.forEach(fn=>fn());},setAllowed:value=>allowed=value,hide:()=>{document.hidden=true;doc.get('visibilitychange')?.forEach(fn=>fn());},pagehide:()=>page.get('pagehide')?.forEach(fn=>fn()),listeners};
}

const t=setup();
assert.equal(t.spoken.length,0);assert.match(t.root.innerHTML,/data-kitchen-audio="replay" disabled/);
for(const item of t.api.items)t.click({kitchenSelect:item.id});
t.click({kitchenZoom:true});t.click({kitchenAudio:'replay'});assert.equal(t.spoken.length,0);
t.submit(t.game.focusedId,' ');assert.equal(t.spoken.length,0);
t.submit(t.game.focusedId,'wrong');assert.equal(t.spoken.length,0);assert.equal(t.game.lastCorrectId,null);
t.click({kitchenSelect:'fridge'});t.submit('fridge',' FRIDGE ');
assert.equal(t.spoken.length,1);assert.equal(t.spoken[0].text,'refrigerator');assert.notEqual(t.game.focusedId,'fridge');
assert.equal(t.spoken[0].lang,'en-US');assert.equal(t.spoken[0].voice.lang,'en-US');assert.equal(t.spoken[0].rate,.75);
t.click({kitchenSelect:'sink'});t.click({kitchenZoom:true});assert.equal(t.spoken.length,1);
t.click({kitchenAudio:'replay'});assert.equal(t.spoken.length,2);assert.equal(t.spoken.at(-1).text,'refrigerator');
t.submit('sink','wrong');assert.equal(t.spoken.length,2);assert.equal(t.spoken.at(-1).onerror,null);assert.equal(t.game.lastCorrectId,null);
t.click({kitchenAudio:'replay'});assert.equal(t.spoken.length,2);
t.submit('pot','pot');assert.equal(t.spoken.at(-1).text,'pot');
t.click({kitchenAudio:'toggle'});assert.equal(t.game.audioMuted,true);
const muted=t.spoken.length;t.submit('mug','mug');assert.equal(t.spoken.length,muted);assert.equal(t.game.lastCorrectId,'mug');
t.click({kitchenAudio:'toggle'});assert.equal(t.game.audioMuted,false);assert.equal(t.spoken.length,muted);
t.click({kitchenAudio:'replay'});assert.equal(t.spoken.at(-1).text,'mug');assert.equal(t.spoken.length,muted+1);
const blocked=t.spoken.at(-1);blocked.onerror({error:'not-allowed'});assert.match(t.status(),/Ouvir novamente/);
t.game.drafts.sink='si';t.click({kitchenAudio:'replay'});assert.equal(t.status(),'');assert.equal(t.game.drafts.sink,'si');
const stale=t.spoken.at(-1).onerror;t.submit('sink','sink');stale({error:'synthesis-failed'});assert.equal(t.status(),'');assert.equal(t.spoken.at(-1).text,'sink');
t.click({restart:true});assert.equal(t.game.lastCorrectId,null);
const count=t.spoken.length;
for(const [index,id] of t.game.order.entries()){
  const item=t.api.items.find(p=>p.id===id);t.submit(id,item.en);
  assert.equal(t.spoken.length,count+index+1);assert.equal(t.spoken.at(-1).text,item.en);assert.equal(t.spoken.at(-1).rate,.75);
}
assert.equal(t.game.completed,true);const final=t.spoken.at(-1).text,finished=t.spoken.length;
t.click({kitchenSelect:'mug'});assert.equal(t.spoken.length,finished);t.click({kitchenAudio:'replay'});assert.equal(t.spoken.at(-1).text,final);
t.click({restart:true});assert.equal(t.game.completed,false);assert.equal(t.game.lastCorrectId,null);const reset=t.spoken.length;t.click({kitchenAudio:'replay'});assert.equal(t.spoken.length,reset);
t.setAllowed(false);t.submit('plate','plate');assert.equal(t.spoken.length,reset);
t.setAllowed(true);t.submit('plate','plate');t.hide();assert.equal(t.spoken.at(-1).onerror,null);
t.api.stopAudio();assert.equal(t.listeners.get('voiceschanged').size,0);

const lazy=setup([]);assert.equal(lazy.spoken.length,0);assert.equal(lazy.status(),'');
lazy.submit('coffee','coffee maker');assert.match(lazy.status(),/carregando/);lazy.click({kitchenSelect:'sink'});
lazy.voicesChanged([{lang:'en-GB'}]);assert.equal(lazy.spoken.length,1);assert.equal(lazy.spoken[0].text,'coffee maker');assert.equal(lazy.spoken[0].lang,'en-GB');
lazy.pagehide();assert.equal(lazy.spoken.at(-1).onerror,null);lazy.click({kitchenAudio:'replay'});assert.equal(lazy.spoken.length,2);lazy.api.stopAudio();assert.equal(lazy.listeners.get('voiceschanged').size,0);
const closed=setup([]);closed.submit('pot','pot');closed.api.stopAudio();closed.voicesChanged([{lang:'en-US'}]);assert.equal(closed.spoken.length,0);
const failed=setup([]);failed.submit('pot','pot');failed.submit('sink','wrong');failed.voicesChanged([{lang:'en-US'}]);assert.equal(failed.spoken.length,0);
const portuguese=setup([{lang:'pt-BR'}]);portuguese.submit('pot','pot');assert.equal(portuguese.spoken.length,0);assert.match(portuguese.status(),/Nenhuma voz em inglês/);portuguese.api.stopAudio();
const unsupported=setup([],false);unsupported.submit('sink','sink');assert.match(unsupported.status(),/indisponível/);assert.equal(Object.keys(unsupported.game.answers).length,1);unsupported.api.stopAudio();
console.log('Kitchen audio: silent opening/navigation/errors, 36 correct-answer pronunciations including final word, slower rate, last-correct replay, mute, canceled pending speech, English voices, permissions and cleanup passed.');
