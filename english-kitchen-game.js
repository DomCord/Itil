/* Itens e marcações revisados sobre a versão limpa da cozinha de referência. */
const KitchenGame = (() => {
  const assetBase=typeof document!=='undefined' && document.currentScript?.src?new URL('.',document.currentScript.src).href:'';
  const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const groups=[{id:'structure',label:'Estrutura'},{id:'preparation',label:'Preparo'},{id:'counter',label:'Bancada'},{id:'environment',label:'Ambiente'},{id:'extras',label:'Mais itens'}];
  // Coordenadas na imagem original limpa, 1756 × 895. Alvo e número são independentes.
  const items=[
    ['fridge','Geladeira','refrigerator',['refrigerator','fridge'],'structure',160,250,130,110],
    ['cabinet','Armário','cabinet',['cabinet','cupboard','kitchen cabinet'],'structure',315,145,365,70],
    ['microwave','Micro-ondas','microwave',['microwave','microwave oven'],'structure',635,214,630,90],
    ['hood','Coifa','range hood',['range hood','extractor hood','cooker hood','kitchen hood'],'structure',877,180,870,85],
    ['shelf','Prateleira','shelf',['shelf'],'structure',1190,228,1220,285],
    ['clock','Relógio','clock',['clock','wall clock'],'structure',1378,95,1470,165],
    ['cooktop','Fogão','cooktop',['cooktop','stovetop','stove top','hob','stove','gas stove','gas cooktop'],'structure',840,468,735,335],
    ['board','Tábua de corte','cutting board',['cutting board','chopping board'],'preparation',370,400,330,310],
    ['knives','Jogo de facas','knife set',['knife set','set of knives'],'preparation',467,377,470,290],
    ['utensils','Utensílios','kitchen utensils',['kitchen utensils','utensils','cooking utensils'],'preparation',590,375,590,290],
    ['pot','Panela','pot',['pot','cooking pot','pan'],'preparation',775,437,740,315],
    ['kettle','Chaleira','kettle',['kettle','tea kettle','teakettle'],'preparation',908,432,915,305],
    ['blender','Liquidificador','blender',['blender'],'preparation',1105,410,1100,290],
    ['airfryer','Fritadeira a ar','air fryer',['air fryer','air-fryer','airfryer'],'preparation',1225,410,1240,290],
    ['coffee','Cafeteira','coffee maker',['coffee maker','coffeemaker','coffee machine'],'counter',1355,401,1320,285],
    ['toaster','Torradeira','toaster',['toaster'],'counter',1450,423,1460,285],
    ['spices','Temperos','spices',['spices','seasonings','seasoning'],'counter',1020,440,1020,325],
    ['rack','Escorredor de louça','dish rack',['dish rack','dish drying rack','drying rack','dish drainer','plate rack'],'counter',1465,480,1390,590],
    ['sink','Pia','sink',['sink','kitchen sink'],'counter',1545,547,1520,650],
    ['faucet','Torneira','faucet',['faucet','tap','kitchen faucet','kitchen tap'],'counter',1605,340,1665,245],
    ['sponge','Esponja','sponge',['sponge','kitchen sponge','scrub sponge'],'counter',1715,560,1700,675],
    ['fruit','Fruteira','fruit bowl',['fruit bowl','fruit basket'],'environment',290,654,325,765],
    ['pitcher','Jarra','pitcher',['pitcher','jug','juice pitcher','water pitcher'],'environment',495,620,445,765],
    ['mug','Caneca','mug',['mug','coffee mug'],'environment',557,720,615,800],
    ['oven','Forno','oven',['oven'],'environment',850,594,880,720],
    ['chair','Cadeira','chair',['chair','kitchen chair','dining chair'],'environment',1090,756,1060,840],
    ['towel','Pano de prato','dish towel',['dish towel','dishtowel','kitchen towel','tea towel'],'environment',1425,755,1320,780],
    ['bin','Lixeira','trash can',['trash can','trash bin','bin','rubbish bin','garbage can','garbage bin','waste bin','dustbin'],'environment',1648,800,1565,825],
    ['plate','Prato','plate',['plate','dinner plate'],'extras',365,107,280,85],
    ['wineglass','Taça','wine glass',['wine glass','goblet'],'extras',478,106,580,70],
    ['window','Janela','window',['window','kitchen window'],'extras',1705,260,1630,355],
    ['blinds','Persiana','blinds',['blinds','window blinds','blind','window blind','venetian blind','venetian blinds'],'extras',1657,150,1570,75],
    ['countertop','Bancada','countertop',['countertop','counter top','counter','kitchen counter','worktop'],'extras',1535,598,1620,670],
    ['handle','Puxador','handle',['handle','cabinet handle','door handle'],'extras',1085,520,1090,615],
    ['plant','Planta','plant',['plant','houseplant','potted plant'],'extras',1068,87,990,150],
    ['knife','Faca','knife',['knife','kitchen knife'],'extras',453,365,420,290]
  ].map(([id,pt,en,answers,group,x,y,labelX,labelY],i)=>({id,pt,en,answers,group,x,y,labelX,labelY,number:i+1}));
  let activeAudio=null;
  function stopAudio(){activeAudio?.dispose();activeAudio=null;}
  const visibleGroups=[{id:'all',label:'Todos'},...groups];
  const inGroup=(group,game)=>{const ordered=game?EnglishDiagramGame.sequence(game,items):items;return group==='all'?ordered:ordered.filter(p=>p.group===group);};
  const activeGroup=game=>visibleGroups.some(g=>g.id===game.group)?game.group:'all';
  const selectedItem=game=>inGroup(activeGroup(game),game).find(p=>p.id===game.focusedId)||inGroup(activeGroup(game),game)[0];
  function figure(game){
    const p=selectedItem(game);
    return `<svg class="en-kitchen-svg" viewBox="0 0 1756 895" role="img" aria-labelledby="en-kitchen-image-title en-kitchen-image-desc"><title id="en-kitchen-image-title">Cozinha: ${esc(p.pt)}</title><desc id="en-kitchen-image-desc">A seta verde aponta para ${esc(p.pt)}. Escreva o nome em inglês na caixa junto à seta.</desc><defs><marker id="en-kitchen-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z"/></marker></defs><image href="${esc(assetBase)}assets/english/kitchen-scene.png?v=20261222-kitchen" width="1756" height="895"/><g class="en-kitchen-pointer${game.answers[p.id]?' is-correct':''}" data-kitchen-point="${p.id}"><path data-kitchen-line d="M${p.x} ${Math.max(0,p.y-90)} L${p.x} ${p.y}" marker-end="url(#en-kitchen-arrow)"/><circle class="en-tableware-dot" cx="${p.x}" cy="${p.y}" r="9"/></g><g class="en-kitchen-sparks" aria-hidden="true"><path d="M700 360 v40 m-20 -20 h40 M950 580 v40 m-20 -20 h40 M1000 300 v30 m-15 -15 h30"/><circle cx="650" cy="620" r="10"/></g></svg>`;
  }
  function field(game,p){
    return `<form class="en-body-row en-kitchen-answer${game.answers[p.id]?' is-correct':''}" data-kitchen-form="${p.id}"><label for="en-kitchen-${p.id}"><span class="en-body-number">${p.number}</span>${esc(p.pt)}${game.answers[p.id]?'<span class="en-body-check" aria-label="Correto">✓</span>':''}</label><div class="en-body-entry"><input id="en-kitchen-${p.id}" data-kitchen-input="${p.id}" name="answer" type="text" lang="en" aria-label="${esc(p.pt)}: escreva em inglês" aria-describedby="en-kitchen-status" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="80" placeholder="Em inglês" value="${esc(game.drafts[p.id]||'')}" ${game.answers[p.id]?'readonly':''} required><button type="submit" class="ghost" aria-label="Conferir ${esc(p.pt)}" ${game.answers[p.id]?'disabled':''}>${game.answers[p.id]?'✓':'→'}</button></div></form>`;
  }
  function markup(game){
    const count=Object.keys(game.answers).length,group=activeGroup(game),visible=inGroup(group,game),p=selectedItem(game),index=visible.indexOf(p),lastCorrect=items.find(item=>item.id===game.lastCorrectId&&game.answers[item.id]);
    return `<article class="en-panel en-kitchen-game${game.completed?' is-complete':''}"><header class="en-body-heading"><div><span class="eyebrow">Game · ${items.length} itens · Sem vidas</span><h2 id="en-kitchen-title" tabindex="-1">${game.completed?'Parabéns! Cozinha completa!':'Itens de cozinha'}</h2><p>Escreva em inglês na caixa sobre a imagem. A seta verde aponta para o item selecionado. <strong>Um erro apaga todas as respostas</strong>.</p><p>Confira com Enter ou com a seta: ao acertar, ouça a palavra em inglês e a caixa passa para o próximo item. Complete os ${items.length} itens na mesma tentativa.</p></div><strong class="en-body-score">${count}<span> / ${items.length}</span></strong></header><progress value="${count}" max="${items.length}" aria-label="Itens de cozinha acertados"></progress><p id="en-kitchen-status" class="en-body-status${game.error?' is-error':''}" role="status" aria-live="polite">${esc(game.feedback||'Maiúsculas e espaços extras são ignorados; formas americanas e britânicas equivalentes são aceitas.')}</p><nav class="en-kitchen-groups" aria-label="Grupos de itens da cozinha">${visibleGroups.map(g=>`<button type="button" class="ghost" data-kitchen-group="${g.id}" aria-pressed="${g.id===group}">${esc(g.label)} <span>${inGroup(g.id).filter(p=>game.answers[p.id]).length}/${inGroup(g.id).length}</span></button>`).join('')}</nav><div class="en-kitchen-image-tools"><p>${esc(p.pt)} · item ${index+1} de ${visible.length}${group==='all'?'':' neste grupo'}. No celular, deslize a imagem para explorar.</p><div class="en-kitchen-audio-controls"><button type="button" class="ghost" data-kitchen-audio="replay" ${lastCorrect?'':'disabled'} aria-label="Ouvir novamente a pronúncia em inglês de ${esc(lastCorrect?.pt||'seu último acerto')}">🔊 Ouvir último acerto</button><button type="button" class="ghost" data-kitchen-audio="toggle" aria-pressed="${!game.audioMuted}" aria-label="Som automático da pronúncia">${game.audioMuted?'Som desligado':'Som ligado'}</button><button type="button" class="ghost" data-kitchen-zoom aria-pressed="${Boolean(game.zoom)}">${game.zoom?'Visão geral':'Ampliar imagem'}</button></div></div><p id="en-kitchen-audio-status" class="en-kitchen-audio-status" role="status" aria-live="polite"></p><div class="en-kitchen-photo${game.zoom?' is-zoomed':''}" tabindex="0" aria-label="Cozinha com caixa de resposta; use a rolagem horizontal para explorar"><div class="en-kitchen-stage">${figure(game)}${field(game,p)}</div></div><div class="en-kitchen-step"><button type="button" class="ghost" data-kitchen-select="${visible[index-1]?.id||''}" ${index===0?'disabled':''}>← Anterior</button><span>Escolha um item abaixo ou continue respondendo na imagem.</span><button type="button" class="ghost" data-kitchen-select="${visible[index+1]?.id||''}" ${index===visible.length-1?'disabled':''}>Próximo →</button></div><nav class="en-kitchen-items" aria-label="Escolher item da cozinha">${visible.map(item=>`<button type="button" class="ghost${game.answers[item.id]?' is-correct':''}" data-kitchen-select="${item.id}" aria-pressed="${item.id===p.id}"><span class="en-body-number">${item.number}</span>${esc(item.pt)}${game.answers[item.id]?'<span aria-label="Concluído">✓</span>':''}</button>`).join('')}</nav><div class="en-actions"><button type="button" class="primary" data-kitchen-action="restart">${game.completed?'Treinar novamente':'Recomeçar'}</button><button type="button" class="ghost" data-en="game-menu">Escolher outro game</button></div><p class="en-body-note">Fogão indica a superfície de cocção; forno, o compartimento abaixo. Chaleira ferve água; panela é o recipiente vermelho. Nova sequência a cada abertura do game. Sair do curso ou recarregar inicia uma nova tentativa.</p></article>`;
  }
  function createPronunciation(container,game,allowed){
    const browser=typeof window==='undefined'?null:window,synth=browser?.speechSynthesis;
    let disposed=false,utterance=null,pending=false,message='';
    const canUse=()=>!disposed&&container.isConnected!==false&&allowed();
    const notify=text=>{message=text;if(canUse()){const status=container.querySelector('#en-kitchen-audio-status');if(status)status.textContent=text;}};
    const cancel=()=>{
      pending=false;
      if(utterance){utterance.onend=null;utterance.onerror=null;utterance=null;synth?.cancel();}
    };
    function play(){
      if(!canUse())return;
      const item=items.find(p=>p.id===game.lastCorrectId&&game.answers[p.id]);
      if(!item||game.audioMuted){cancel();notify('');return;}
      cancel();
      if(!synth||typeof browser.SpeechSynthesisUtterance!=='function'){notify('Pronúncia indisponível neste navegador. Você pode continuar escrevendo.');return;}
      try{
        const voices=synth.getVoices();
        const voice=voices.find(v=>/^en[-_]US$/i.test(v.lang))||voices.find(v=>/^en(?:[-_]|$)/i.test(v.lang));
        if(!voice){
          pending=voices.length===0;
          notify(pending?'A voz está carregando. Se necessário, toque em Ouvir novamente.':'Nenhuma voz em inglês está disponível. Ative uma voz em inglês no dispositivo para ouvir.');return;
        }
        const spoken=new browser.SpeechSynthesisUtterance(item.en);
        spoken.lang=voice.lang;spoken.voice=voice;spoken.rate=.75;
        utterance=spoken;
        spoken.onend=()=>{if(utterance===spoken){utterance=null;notify('');}};
        spoken.onerror=event=>{
          if(utterance!==spoken)return;utterance=null;
          if(!['canceled','interrupted'].includes(event.error))notify(event.error==='not-allowed'?'Toque em Ouvir novamente para iniciar a pronúncia.':'Não foi possível ouvir agora. Tente Ouvir novamente.');
        };
        notify('');synth.speak(spoken);
      }catch{cancel();notify('Não foi possível ouvir agora. Tente Ouvir novamente.');}
    }
    const voicesChanged=()=>{if(pending)play();};
    const hidden=()=>{if(document.hidden)cancel();};
    const dispose=()=>{
      if(disposed)return;cancel();disposed=true;
      synth?.removeEventListener?.('voiceschanged',voicesChanged);
      browser?.removeEventListener?.('pagehide',cancel);
      if(typeof document!=='undefined')document.removeEventListener?.('visibilitychange',hidden);
    };
    synth?.addEventListener?.('voiceschanged',voicesChanged);
    browser?.addEventListener?.('pagehide',cancel);
    if(typeof document!=='undefined')document.addEventListener?.('visibilitychange',hidden);
    return {
      sync:()=>{if(!game.lastCorrectId||!game.answers[game.lastCorrectId]||game.audioMuted){cancel();message='';}notify(message);},
      correct:id=>{game.lastCorrectId=id;play();},
      clear:()=>{game.lastCorrectId=null;cancel();notify('');},
      replay:play,dispose
    };
  }
  function positionAnswer(container,game,pan=false){
    const stage=container.querySelector('.en-kitchen-stage'),card=container.querySelector('.en-kitchen-answer'),photo=container.querySelector('.en-kitchen-photo');
    if(!stage?.getBoundingClientRect || !card || !photo)return;
    // A caixa fica acima ou abaixo do alvo; a seta usa a mesma escala da foto.
    const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
    card.style.width=Math.min(360,Math.max(220,photo.clientWidth-32))+'px';
    const p=selectedItem(game),x=p.x/1756*w,y=p.y/895*h,cw=card.offsetWidth,ch=card.offsetHeight;
    const clamp=(v,min,max)=>Math.min(Math.max(v,min),max);
    const left=clamp(x<w/2?x-28:x-cw+28,12,w-cw-12);
    const top=clamp(y>=ch+40?y-ch-30:y+30,12,h-ch-12);
    card.style.left=left+'px';card.style.top=top+'px';
    const sx=clamp(x,left+12,left+cw-12),sy=y<top?top:top+ch;
    container.querySelector('[data-kitchen-line]')?.setAttribute('d',`M${sx/w*1756} ${sy/h*895} L${p.x} ${p.y}`);
    if(pan)photo.scrollLeft=clamp(left+cw/2-photo.clientWidth/2,0,Math.max(0,w-photo.clientWidth));
  }
  const config={items,prefix:'kitchen',noun:'itens',success:`Parabéns! Você acertou os ${items.length} itens de cozinha sem errar!`,markup,
    nextItem:game=>{
      if(game.error)game.group='all';
      const group=activeGroup(game),next=inGroup(group,game).find(p=>!game.answers[p.id])||EnglishDiagramGame.sequence(game,items).find(p=>!game.answers[p.id]);
      if(next){if(group!=='all')game.group=next.group;game.focusedId=next.id;}return next;
    },onReset:game=>{game.group='all';game.focusedId=EnglishDiagramGame.sequence(game,items)[0].id;game.zoom=false;game.lastCorrectId=null;}};
  function mount(container,game,allowed){
    stopAudio();
    const canUse=()=>container.isConnected!==false&&allowed();
    const audio=createPronunciation(container,game,allowed);activeAudio=audio;
    const afterRender=()=>{positionAnswer(container,game,true);audio.sync();};
    const render=()=>{container.innerHTML=markup(game);afterRender();};
    EnglishDiagramGame.mount(container,game,allowed,{...config,onRender:afterRender,onAnswer:({id,correct})=>{if(correct)audio.correct(id);else audio.clear();}});
    container.addEventListener('click',event=>{
      const control=event.target.closest('[data-kitchen-audio]');if(!control||control.disabled||!canUse())return;
      if(control.dataset.kitchenAudio==='toggle'){
        game.audioMuted=!game.audioMuted;render();
        container.querySelector('[data-kitchen-audio="toggle"]')?.focus?.({preventScroll:true});
      }else if(control.dataset.kitchenAudio==='replay'){
        if(game.audioMuted){game.audioMuted=false;render();container.querySelector('[data-kitchen-audio="replay"]')?.focus?.({preventScroll:true});}audio.replay();
      }
    });
    if(typeof ResizeObserver!=='undefined'){
      const observer=new ResizeObserver(()=>{if(container.isConnected===false){observer.disconnect();return;}if(canUse())positionAnswer(container,game,true);});observer.observe(container);
    }
    container.addEventListener('click',event=>{
      const control=event.target.closest('[data-kitchen-group],[data-kitchen-zoom],[data-kitchen-select]');if(!control||control.disabled||!canUse())return;
      const {kitchenGroup:group,kitchenSelect:id}=control.dataset;
      if(group){
        if(!visibleGroups.some(g=>g.id===group))return;
        game.group=group;const visible=inGroup(group,game);
        if(!visible.some(p=>p.id===game.focusedId))game.focusedId=(visible.find(p=>!game.answers[p.id])||visible[0]).id;
      }else if(id!==undefined){if(!inGroup(activeGroup(game),game).some(p=>p.id===id))return;game.focusedId=id;}
      else game.zoom=!game.zoom;
      render();container.querySelector('#en-kitchen-'+selectedItem(game).id)?.focus?.({preventScroll:true});
    });
  }
  return {items,groups,create:()=>{const game=EnglishDiagramGame.create(items);return {...game,group:'all',focusedId:game.order[0],zoom:false,audioMuted:false,lastCorrectId:null};},answer:(game,id,value)=>EnglishDiagramGame.answer(game,id,value,config),markup,mount,stopAudio};
})();
