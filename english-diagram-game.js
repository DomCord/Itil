/* Regras comuns dos games ilustrados: uma sequência sem erros, sem vidas. */
const EnglishDiagramGame = (() => {
  const previousOrders=new WeakMap();
  function shuffledOrder(items){
    const order=items.map(p=>p.id),previous=previousOrders.get(items);
    for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
    if(order.length>1&&order.every((id,i)=>id===previous?.[i]))[order[0],order[1]]=[order[1],order[0]];
    previousOrders.set(items,order.slice());return order;
  }
  const create=items=>({answers:{},drafts:{},feedback:'',error:false,completed:false,...(items?{order:shuffledOrder(items)}:{})});
  const sequence=(game,items)=>game.order?game.order.map(id=>items.find(p=>p.id===id)):items;
  function answer(game,id,value,config){
    const item=config.items.find(p=>p.id===id);
    if(!item || game.completed || game.answers[id])return false;
    value=String(value||'').trim().slice(0,80);if(!value)return false;
    const normalized=value.toLowerCase().replace(/\s+/g,' ');
    if(!(item.answers || [item.en]).includes(normalized)){
      game.answers={};game.drafts={};game.error=true;
      game.feedback=`${item.pt}: você escreveu “${value}”. A escrita correta é “${item.en}”. Todas as respostas foram apagadas. Comece novamente.`;
    }else{
      game.answers[id]=item.en;game.drafts[id]=item.en;game.error=false;
      game.completed=config.items.every(p=>game.answers[p.id]);
      game.feedback=game.completed?config.success:`${item.pt}: resposta correta. ${Object.keys(game.answers).length} de ${config.items.length} ${config.noun} ${config.doneWord||'concluídos'}.`;
    }
    return true;
  }
  function mount(container,game,allowed,config){
    const {items,prefix}=config;
    const canUse=()=>container.isConnected!==false && allowed();
    const render=()=>{if(canUse()){container.innerHTML=config.markup(game);config.onRender?.();}};
    container.addEventListener('input',event=>{
      const id=event.target.dataset[prefix+'Input'];
      if(!canUse() || game.completed || game.answers[id] || !items.some(p=>p.id===id))return;
      game.drafts[id]=event.target.value.slice(0,80);
    });
    container.addEventListener('submit',event=>{
      const form=event.target.closest(`[data-${prefix}-form]`);if(!form)return;
      event.preventDefault();if(!canUse() || !answer(game,form.dataset[prefix+'Form'],new FormData(form).get('answer'),config))return;
      config.onAnswer?.({id:form.dataset[prefix+'Form'],correct:!game.error});
      const next=config.nextItem?config.nextItem(game):sequence(game,items).find(p=>!game.answers[p.id]);
      render();
      container.querySelector(game.completed?`#en-${prefix}-title`:`#en-${prefix}-${next.id}`)?.focus?.();
    });
    container.addEventListener('click',event=>{
      if(!event.target.closest(`[data-${prefix}-action="restart"]`) || !canUse())return;
      // Recomeçar mantém a sequência sorteada na abertura.
      Object.assign(game,create());config.onReset?.(game);render();container.querySelector(`#en-${prefix}-${sequence(game,items)[0].id}`)?.focus?.();
    });
    render();
  }
  return {create,sequence,answer,mount};
})();
