/* Desafios dos módulos: flashcards, pares e três rodadas de escrita. */
const BeginnerChallenge = (() => {
  const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function mount(container,options) {
    const config=options.config || BeginnerEnglishData.challenge;
    const words=config.words;
    const localDone={},done=n=>Boolean(localDone[n]||options.done(n));
    let stage=!done(1)?1:!done(2)?2:3,card=0,revealed=false,matched=new Set(),left=null,right=null,wrong=false,feedback='';
    const shuffled=()=>{
      const list=[...words];
      for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];}
      if(list.every((p,i)=>p.id===words[i].id))list.push(list.shift());
      return list;
    };
    let translations=shuffled();
    const canUse=()=>container.isConnected!==false && options.allowed();
    const mark=n=>{localDone[n]=true;options.complete(n);};
    const button=(action,label,extra='',cls='ghost')=>`<button type="button" class="${cls}" data-challenge-action="${action}" ${extra}>${label}</button>`;
    function flashcards() {
      const word=words[card];
      const next=card===words.length-1?'Clique para ir ao nível 2 →':'Clique para ver a próxima palavra →';
      return `<section aria-label="Nível 1: flashcards"><h3>Nível 1 · Flashcards</h3><p>Clique no cartão para revelar a tradução. Clique novamente para ver a próxima palavra.</p><p>Cartão ${card+1} de ${words.length}</p><button type="button" class="en-flashcard${revealed?' is-flipped':''}" data-challenge-action="flashcard" aria-label="${esc(revealed?word.pt+'. '+next:word.en+'. Clique para revelar a tradução.')}"><span class="en-flash-inner"><span class="en-flash-face en-flash-front" aria-hidden="${revealed}"><strong lang="en">${esc(word.en)}</strong><span class="en-flash-hint">Tente lembrar. Clique para virar ↻</span></span><span class="en-flash-face en-flash-back" aria-hidden="${!revealed}"><strong class="en-flash-translation">${esc(word.pt)}</strong><span class="en-flash-hint">${next}</span></span></span></button></section>`;
    }
    function pairs() {
      const column=(list,side)=>`<div class="en-match-column"><h4>${side==='en'?'Palavras em inglês':'Traduções'}</h4>${list.map(word=>{
        const selected=(side==='en'?left:right)===word.id;
        const status=matched.has(word.id)?'matched':selected?(wrong?'wrong':'selected'):'';
        return button('pair',`${esc(side==='en'?word.en:word.pt)}${matched.has(word.id)?' ✓':''}`,`data-side="${side}" data-word="${word.id}" ${matched.has(word.id)?'disabled':''} aria-pressed="${selected?'true':'false'}" ${side==='en'?'lang="en"':''}`,'en-match-word '+status);
      }).join('')}</div>`;
      return `<section aria-label="Nível 2: associação"><h3>Nível 2 · Encontre os pares</h3><p>Selecione uma palavra em inglês e seu significado em português. Pares corretos ficam verdes; um erro fica vermelho para tentar novamente.</p><p>${matched.size} de ${words.length} pares encontrados</p><div class="en-match-board">${column(words,'en')}${column(translations,'pt')}</div><p role="status" aria-live="polite">${esc(feedback)}</p>${matched.size===words.length?button('continue-writing','Ir para o nível 3 →','','primary'):''}</section>`;
    }
    function render() {
      if(!canUse())return;
      const labels=['Flashcards','Encontre os pares','Escrita'];
      container.innerHTML=`<article class="en-panel en-challenge"><span class="eyebrow">${esc(config.moduleLabel)} · 3 níveis</span><h2>${esc(config.title)}</h2>${config.description?`<p>${esc(config.description)}</p>`:''}<label class="en-option en-completion"><input type="checkbox" disabled ${done(3)?'checked':''}><span>${esc(config.title)} concluída automaticamente ao finalizar os três níveis</span></label><nav class="en-challenge-levels" aria-label="Níveis de memorização">${labels.map((label,i)=>button('level',`${done(i+1)?'✓ ':''}Nível ${i+1} · ${label}`,`data-level="${i+1}" ${i>0&&!done(i)?'disabled':''} aria-current="${stage===i+1?'step':'false'}"`)).join('')}</nav>${stage===1?flashcards():stage===2?pairs():'<section><h3>Nível 3 · Escrita sem erros</h3><p>Escreva os cinco verbos a partir do significado em português. Complete três rodadas inteiras sem errar: 15 acertos consecutivos. Qualquer erro zera as três rodadas deste nível.</p><div id="beginner-challenge-writing"></div></section>'}</article>`;
      if(stage===3){
        const writingConfig={title:config.title+' · Escrita',moduleLabel:config.moduleLabel,unit:'Verbo',plural:'verbos',countArticle:'os',mode:'perfect-rounds',roundsRequired:3,items:words,prompt:'Escreva esta palavra em inglês:',help:'Use a palavra completa. Qualquer erro volta à primeira palavra deste nível.'};
        EnglishWritingGame.mount(container.querySelector('#beginner-challenge-writing'),writingConfig,canUse,{idPrefix:'challenge-writing',onComplete:()=>{
          if(!canUse())return;mark(3);
          const checkbox=container.querySelector('.en-completion input');if(checkbox)checkbox.checked=true;
          const level=container.querySelector('[data-level="3"]');if(level)level.textContent='✓ Nível 3 · Escrita';
        }});
      }
    }
    container.addEventListener('click',event=>{
      const control=event.target.closest('[data-challenge-action]');if(!control || control.disabled || !canUse())return;
      const action=control.dataset.challengeAction;
      if(action==='level'){
        const target=Number(control.dataset.level);if(![1,2,3].includes(target)||(target>1&&!done(target-1)))return;
        stage=target;
      }else if(action==='flashcard'&&stage===1){
        if(!revealed){
          revealed=true;
          control.classList.add('is-flipped');
          control.querySelector('.en-flash-front').setAttribute('aria-hidden','true');
          control.querySelector('.en-flash-back').setAttribute('aria-hidden','false');
          control.setAttribute('aria-label',words[card].pt+'. '+(card===words.length-1?'Clique para ir ao nível 2.':'Clique para ver a próxima palavra.'));
          return;
        }
        if(card===words.length-1){mark(1);stage=2;}
        else {card++;revealed=false;}
      }else if(action==='pair'&&stage===2){
        const id=control.dataset.word,side=control.dataset.side;
        if(!words.some(p=>p.id===id)||matched.has(id)||!['en','pt'].includes(side))return;
        if(wrong){left=null;right=null;wrong=false;feedback='';}
        if(side==='en')left=id;else right=id;
        if(left&&right){
          if(left===right){matched.add(left);feedback='Par correto!';left=null;right=null;if(matched.size===words.length){mark(2);feedback='Todos os pares estão corretos. O nível 3 está liberado.';}}
          else {wrong=true;feedback='Essas palavras não formam um par. Selecione novamente a palavra e sua tradução.';}
        }
      }else if(action==='continue-writing'&&stage===2&&matched.size===words.length)stage=3;
      else return;
      render();
      const focus=stage===1?container.querySelector('[data-challenge-action="flashcard"]'):stage===3?container.querySelector('[data-writing-action="number-start"]'):container.querySelector(matched.size===words.length?'[data-challenge-action="continue-writing"]':`[data-side="${left?'pt':'en'}"]:not(:disabled)`);
      focus?.focus?.();
    });
    render();
  }
  return {mount};
})();
