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
  const visibleGroups=[{id:'all',label:'Todos'},...groups];
  const inGroup=group=>group==='all'?items:items.filter(p=>p.group===group);
  const activeGroup=game=>visibleGroups.some(g=>g.id===game.group)?game.group:'all';
  function figure(game){
    const group=activeGroup(game),visible=group==='all'?items.filter(p=>p.id===(game.focusedId||items[0].id)):inGroup(group);
    return `<svg class="en-kitchen-svg" viewBox="0 0 1756 895" role="img" aria-labelledby="en-kitchen-image-title en-kitchen-image-desc"><title id="en-kitchen-image-title">Cozinha: ${esc(visibleGroups.find(g=>g.id===activeGroup(game)).label)}</title><desc id="en-kitchen-image-desc">${esc(visible.map(p=>`${p.number}: ${p.pt}`).join('; '))}. Os pontos indicam o próprio objeto. A pia é a cuba, separada da torneira.</desc><image href="${esc(assetBase)}assets/english/kitchen-scene.png?v=20261222-kitchen" width="1756" height="895"/>${visible.map(p=>`<g class="en-tableware-pointer en-kitchen-pointer${game.answers[p.id]?' is-correct':''}" data-kitchen-point="${p.id}"><path d="M${p.x} ${p.y} L${p.labelX} ${p.labelY}"/><circle class="en-tableware-dot" cx="${p.x}" cy="${p.y}" r="9"/><circle class="en-tableware-marker" cx="${p.labelX}" cy="${p.labelY}" r="30"/><text x="${p.labelX}" y="${p.labelY}" dominant-baseline="central">${p.number}</text></g>`).join('')}<g class="en-kitchen-sparks" aria-hidden="true"><path d="M700 360 v40 m-20 -20 h40 M950 580 v40 m-20 -20 h40 M1000 300 v30 m-15 -15 h30"/><circle cx="650" cy="620" r="10"/></g></svg>`;
  }
  function markup(game){
    const count=Object.keys(game.answers).length,group=activeGroup(game);
    return `<article class="en-panel en-kitchen-game${game.completed?' is-complete':''}"><header class="en-body-heading"><div><span class="eyebrow">Game · ${items.length} itens · Sem vidas</span><h2 id="en-kitchen-title" tabindex="-1">${game.completed?'Parabéns! Cozinha completa!':'Itens de cozinha'}</h2><p>Escreva os nomes em inglês. Em Todos, selecione um campo para destacar o objeto na imagem; use os grupos para explorar por tema. <strong>Um erro apaga todas as respostas</strong>.</p><p>Confira com Enter ou com a seta. Acerte os ${items.length} itens na mesma tentativa para concluir.</p></div><strong class="en-body-score">${count}<span> / ${items.length}</span></strong></header><progress value="${count}" max="${items.length}" aria-label="Itens de cozinha acertados"></progress><p id="en-kitchen-status" class="en-body-status${game.error?' is-error':''}" role="status" aria-live="polite">${esc(game.feedback||'As marcações foram revisadas. Maiúsculas e espaços extras são ignorados; formas americanas e britânicas equivalentes são aceitas.')}</p><nav class="en-kitchen-groups" aria-label="Grupos de itens da cozinha">${visibleGroups.map(g=>`<button type="button" class="ghost" data-kitchen-group="${g.id}" aria-pressed="${g.id===group}">${esc(g.label)} <span>${inGroup(g.id).filter(p=>game.answers[p.id]).length}/${inGroup(g.id).length}</span></button>`).join('')}</nav><div class="en-kitchen-image-tools"><p>${group==='all'?'Selecione um campo para ver o objeto correspondente na imagem.':inGroup(group).length+' itens neste grupo. A rodada tem '+items.length+' itens no total.'}</p><button type="button" class="ghost" data-kitchen-zoom aria-pressed="${Boolean(game.zoom)}">${game.zoom?'Visão geral':'Ampliar imagem'}</button></div><div class="en-kitchen-photo${game.zoom?' is-zoomed':''}" tabindex="0" aria-label="Imagem da cozinha; quando ampliada, use a rolagem horizontal">${figure(game)}</div><div class="en-kitchen-fields">${inGroup(group).map(p=>`<form class="en-body-row${game.answers[p.id]?' is-correct':''}" data-kitchen-form="${p.id}"><label for="en-kitchen-${p.id}"><span class="en-body-number">${p.number}</span>${esc(p.pt)}${game.answers[p.id]?'<span class="en-body-check" aria-label="Correto">✓</span>':''}</label><div class="en-body-entry"><input id="en-kitchen-${p.id}" data-kitchen-input="${p.id}" name="answer" type="text" lang="en" aria-label="${esc(p.pt)}: escreva em inglês" aria-describedby="en-kitchen-status" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="80" placeholder="Em inglês" value="${esc(game.drafts[p.id]||'')}" ${game.answers[p.id]?'readonly':''} required><button type="submit" class="ghost" aria-label="Conferir ${esc(p.pt)}" ${game.answers[p.id]?'disabled':''}>${game.answers[p.id]?'✓':'→'}</button></div></form>`).join('')}</div><div class="en-actions"><button type="button" class="primary" data-kitchen-action="restart">${game.completed?'Treinar novamente':'Recomeçar'}</button><button type="button" class="ghost" data-en="game-menu">Escolher outro game</button></div><p class="en-body-note">Fogão indica a superfície de cocção; forno, o compartimento abaixo. Chaleira ferve água; panela é o recipiente vermelho. Rodada temporária: sair do curso ou recarregar inicia uma nova tentativa.</p></article>`;
  }
  const config={items,prefix:'kitchen',noun:'itens',success:`Parabéns! Você acertou os ${items.length} itens de cozinha sem errar!`,markup,
    nextItem:game=>{
      if(game.error)game.group='all';
      const group=activeGroup(game),next=inGroup(group).find(p=>!game.answers[p.id]) || items.find(p=>!game.answers[p.id]);
      if(next){if(group!=='all')game.group=next.group;game.focusedId=next.id;}return next;
    },onReset:game=>{game.group='all';game.focusedId=items[0].id;game.zoom=false;}};
  function mount(container,game,allowed){
    const canUse=()=>container.isConnected!==false && allowed();
    EnglishDiagramGame.mount(container,game,allowed,config);
    container.addEventListener('click',event=>{
      const control=event.target.closest('[data-kitchen-group],[data-kitchen-zoom]');if(!control || !canUse())return;
      const group=control.dataset.kitchenGroup;
      if(group){if(!visibleGroups.some(g=>g.id===group))return;game.group=group;}
      else game.zoom=!game.zoom;
      container.innerHTML=markup(game);
      container.querySelector(group?`[data-kitchen-group="${group}"]`:'[data-kitchen-zoom]')?.focus?.();
    });
    container.addEventListener('focusin',event=>{
      if(!canUse())return;
      const id=event.target.dataset.kitchenInput;if(!items.some(p=>p.id===id))return;
      game.focusedId=id;
      if(activeGroup(game)==='all')container.querySelector('.en-kitchen-photo').innerHTML=figure(game);
      container.querySelectorAll('[data-kitchen-point]').forEach(point=>point.classList.toggle('is-active',point.dataset.kitchenPoint===id));
    });
  }
  return {items,groups,create:()=>({...EnglishDiagramGame.create(),group:'all',focusedId:items[0].id,zoom:false}),answer:(game,id,value)=>EnglishDiagramGame.answer(game,id,value,config),markup,mount};
})();
