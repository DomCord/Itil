/* Progresso local por conta. Vídeos são autoavaliação; atividades são automáticas. */
const BeginnerProgress = (() => {
  const validTask=id=>typeof id==='string' && /^modulo-[1-9]\d*(?::part-[12])?:(video:[A-Za-z0-9_-]{11}|writing-game|review|challenge:[123])$/.test(id);
  let error='',writeError='',scope=null;
  const allowed=()=>typeof AuthGate!=='undefined' && AuthGate.isAuthenticated() && AuthGate.canAccessCourse('ingles-iniciante');
  const key=()=>AuthGate.progressKey('study-beginner-progress-v1');
  function read() {
    error='';
    if(!allowed())return {version:1,completed:{}};
    const currentKey=key();if(scope!==currentKey){scope=currentKey;writeError='';}
    try {
      const raw=localStorage.getItem(currentKey);if(raw===null)return {version:1,completed:{}};
      const data=JSON.parse(raw);
      if(!data || data.version!==1 || !data.completed || typeof data.completed!=='object' || Array.isArray(data.completed) || !Object.entries(data.completed).every(([id,value])=>validTask(id)&&value===true))throw Error('invalid');
      return data;
    }catch{error='Não foi possível ler o progresso. Os dados existentes serão preservados; esta sessão não poderá salvar conclusões.';return null;}
  }
  function set(id,value) {
    if(!allowed() || !validTask(id))return false;
    const data=read();if(!data)return false;
    if(value)data.completed[id]=true;else delete data.completed[id];
    try {localStorage.setItem(key(),JSON.stringify(data));error='';writeError='';return true;}
    catch{writeError='Não foi possível salvar o progresso neste navegador. A conclusão pode se perder ao sair.';return false;}
  }
  const done=id=>Boolean(read()?.completed[id]);
  const summary=ids=>{const data=read(),completed=ids.filter(id=>data?.completed[id]).length;return {completed,total:ids.length,percent:ids.length?Math.round(completed*100/ids.length):0};};
  return {done,summary,setVideo:(id,value)=>validTask(id)&&id.includes(':video:')?set(id,Boolean(value)):false,complete:id=>validTask(id)&&!id.includes(':video:')?set(id,true):false,get error(){return error||writeError;}};
})();
