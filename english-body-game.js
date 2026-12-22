/* Diagrama interativo com ilustrações anatômicas, inspirado nas partes indicadas pelo aluno. */
const HumanBodyGame = (() => {
  const assetBase=typeof document!=='undefined' && document.currentScript?.src?new URL('.',document.currentScript.src).href:'';
  const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const items=[
    ['head','Cabeça','head','left',482,130],['face','Rosto','face','left',480,177],
    ['ear','Orelha','ear','left',465,160],['nose','Nariz','nose','left',500,168],
    ['arm','Braço','arm','left',390,320],['hand','Mão','hand','left',318,492],
    ['finger','Dedo da mão','finger','left',295,528],['knee','Joelho','knee','left',442,631],
    ['foot','Pé','foot','left',420,850],['toe','Dedo do pé','toe','left',412,869],
    ['hair','Cabelo','hair','right',500,112],['eye','Olho','eye','right',516,149],
    ['mouth','Boca','mouth','right',500,181],['shoulder','Ombro','shoulder','right',589,253],
    ['chest','Peito','chest','right',555,284],['elbow','Cotovelo','elbow','right',632,388],
    ['back','Costas','back','right',635,650],['leg','Perna','leg','right',546,610],
    ['ankle','Tornozelo','ankle','right',565,802]
  ].map(([id,pt,en,side,x,y],i)=>({id,pt,en,side,x,y,number:i+1}));
  function figure(game){
    const lines=['left','right'].flatMap(side=>{
      const list=items.filter(p=>p.side===side);
      return list.map((p,i)=>{
        const endX=side==='left'?310:690,endY=50+i*900/(list.length-1),bend=side==='left'?336:674;
        return `<g class="en-body-pointer${game.answers[p.id]?' is-correct':''}" data-body-point="${p.id}"><path d="M${p.x} ${p.y} L${bend} ${endY} H${endX}"/><circle cx="${p.x}" cy="${p.y}" r="5"/><circle class="en-body-marker" cx="${endX}" cy="${endY}" r="15"/><text x="${endX}" y="${endY+5}">${p.number}</text></g>`;
      });
    }).join('');
    return `<svg class="en-body-svg" viewBox="0 0 1000 1000" role="img" aria-labelledby="en-body-svg-title en-body-svg-desc"><title id="en-body-svg-title">Mapa das partes do corpo humano</title><desc id="en-body-svg-desc">Modelo anatômico muscular realista de frente e detalhe de costas. Os números ligam cada parte aos campos em português. As partes acertadas ficam iluminadas.</desc>
      <ellipse class="en-body-halo" cx="500" cy="485" rx="170" ry="455"/>
      <image class="en-body-person" href="${esc(assetBase)}assets/english/human-body-muscles-front.png?v=20261222-muscles" x="235" y="40" width="530" height="900" preserveAspectRatio="xMidYMid meet"/>
      <g class="en-body-rear"><image href="${esc(assetBase)}assets/english/human-body-muscles-back.png?v=20261222-muscles" x="585" y="565" width="100" height="135" preserveAspectRatio="xMidYMid meet"/><text x="635" y="714">Vista de costas</text></g>
      ${lines}<g class="en-body-sparks" aria-hidden="true"><path d="M370 95 l0 28 m-14 -14 h28 M635 170 v28 m-14 -14 h28 M375 790 v28 m-14 -14 h28 M625 850 v28 m-14 -14 h28"/><circle cx="640" cy="730" r="6"/><circle cx="350" cy="240" r="6"/><circle cx="600" cy="55" r="5"/></g>
    </svg>`;
  }
  function markup(game){
    const count=Object.keys(game.answers).length;
    const column=side=>`<div class="en-body-labels en-body-${side}">${items.filter(p=>p.side===side).map(p=>`<form class="en-body-row${game.answers[p.id]?' is-correct':''}" data-body-form="${p.id}"><label for="en-body-${p.id}"><span class="en-body-number">${p.number}</span>${p.pt}${game.answers[p.id]?'<span class="en-body-check" aria-label="Correto">✓</span>':''}</label><div class="en-body-entry"><input id="en-body-${p.id}" name="answer" data-body-input="${p.id}" type="text" lang="en" aria-label="${p.pt}: escreva em inglês" aria-describedby="en-body-status" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="80" placeholder="Em inglês" value="${esc(game.drafts[p.id]||'')}" ${game.answers[p.id]?'readonly':''} required><button type="submit" class="ghost" aria-label="Conferir ${p.pt}" ${game.answers[p.id]?'disabled':''}>${game.answers[p.id]?'✓':'→'}</button></div></form>`).join('')}</div>`;
    return `<article class="en-panel en-body-game${game.completed?' is-complete':''}"><header class="en-body-heading"><div><span class="eyebrow">Game · 19 partes · Sem vidas</span><h2 id="en-body-title" tabindex="-1">${game.completed?'Parabéns! Corpo humano completo!':'Corpo Humano'}</h2><p>Escreva em inglês ao lado de cada nome em português. Confira com Enter ou com a seta. Você pode responder na ordem que quiser.</p><p>Um único erro apaga <strong>todas as respostas</strong>. Acerte as 19 partes na mesma tentativa para concluir.</p></div><strong class="en-body-score">${count}<span> / ${items.length}</span></strong></header><progress value="${count}" max="${items.length}" aria-label="Partes do corpo acertadas"></progress><p id="en-body-status" class="en-body-status${game.error?' is-error':''}" role="status" aria-live="polite">${esc(game.feedback||'Ligue os números do boneco aos nomes. Maiúsculas e espaços extras são ignorados.')}</p><div class="en-body-board"><div class="en-body-figure">${figure(game)}</div>${column('left')}${column('right')}</div><div class="en-actions"><button type="button" class="primary" data-body-action="restart">${game.completed?'Treinar novamente':'Recomeçar'}</button><button type="button" class="ghost" data-en="game-menu">Escolher outro game</button></div><p class="en-body-note">Rodada temporária. Sair do curso ou recarregar a página inicia uma nova tentativa.</p></article>`;
  }
  const config={items,prefix:'body',noun:'partes',doneWord:'concluídas',success:'Parabéns! Você acertou todas as 19 partes do corpo humano, sem errar!',markup};
  return {items,create:()=>EnglishDiagramGame.create(),answer:(game,id,value)=>EnglishDiagramGame.answer(game,id,value,config),markup,mount:(container,game,allowed)=>EnglishDiagramGame.mount(container,game,allowed,config)};
})();
