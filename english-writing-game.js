/* Motor compartilhado dos games de escrita dos dois cursos de inglês. */
const EnglishWritingGame = (() => {
  const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function create(config,type,items=null,restartErrors=[]) {
    const perfect=config.mode==='perfect-rounds';
    return {type,config,items:[...(items || config.items)],index:0,attempts:0,firstTry:0,missed:[],tries:0,...(perfect?{roundsCompleted:0}:{lives:3}),mistakes:[],restartErrors,feedback:restartErrors.length?(perfect?`Você errou. O treino voltou à primeira palavra e a contagem foi zerada. Complete novamente ${config.roundsRequired===1?'a lista uma vez':config.roundsRequired+' rodadas seguidas'} sem errar.`:'Você perdeu os três corações. O jogo recomeçou do zero, com três vidas novas.'):'',answer:''};
  }
  function answer(g,value) {
    if(!g || g.index>=g.items.length)return false;
    value=String(value||'').trim().slice(0,80);if(!value)return false;
    const item=g.items[g.index];g.answer='';g.attempts++;g.tries++;
    if(g.config.mode==='perfect-rounds'){
      if(item.answers.includes(value.toLowerCase().replace(/\s+/g,' '))){
        g.firstTry++;g.index++;g.tries=0;g.feedback='';
        if(g.index===g.items.length){
          g.roundsCompleted++;
          if(g.roundsCompleted<g.config.roundsRequired)g.index=0;
        }
      }else{
        Object.assign(g,create(g.config,g.type,null,[{pt:item.pt,en:item.en,typed:value}]));
      }
      return true;
    }
    if(item.answers.includes(value.toLowerCase().replace(/\s+/g,' '))){
      if(g.tries===1)g.firstTry++;
      g.index++;g.tries=0;g.feedback='';
    }else{
      if(!g.missed.some(p=>p.id===item.id))g.missed.push(item);
      g.lives--;g.restartErrors=[];g.mistakes.push({pt:item.pt,en:item.en,typed:value});
      if(g.lives===0)Object.assign(g,create(g.config,g.type,null,g.mistakes));
      else g.feedback=`Ainda não. Você escreveu “${value}” e perdeu um coração. A escrita correta é “${item.en}”. Tente novamente. Restam ${g.lives} ${g.lives===1?'vida':'vidas'}.`;
    }
    return true;
  }
  function markup(g,{actionAttr='data-en',formAttr='data-en-number-form',menu=true,idPrefix='en-number'}={}) {
    const config=g.config;
    const btn=(action,label,extra='',cls='ghost')=>`<button type="button" class="${cls}" ${actionAttr}="${action}" ${extra}>${label}</button>`;
    const menuButton=menu?btn('game-menu','Escolher outro game'):'';
    const perfect=config.mode==='perfect-rounds';
    if(perfect && g.index>=g.items.length)return `<article class="en-panel en-number-game"><span class="eyebrow">Treinamento concluído</span><h2 tabindex="-1" id="${idPrefix}-result">Parabéns por concluir o treinamento!</h2><p class="en-correct">Você acertou ${config.countArticle||'as'} ${g.items.length} ${esc(config.plural||'palavras')} em ${config.roundsRequired} ${config.roundsRequired===1?'rodada':'rodadas seguidas'}, sem errar!</p><div class="en-stats"><div><strong class="en-number">${g.roundsCompleted}/${config.roundsRequired}</strong><p>Rodadas completas sem errar</p></div><div><strong class="en-number">${g.firstTry}</strong><p>Acertos consecutivos</p></div></div><div class="en-actions">${btn('number-start','Treinar novamente',`data-game="${esc(g.type)}"`,'primary')}${menuButton}</div></article>`;
    if(g.index>=g.items.length)return `<article class="en-panel en-number-game"><span class="eyebrow">Treinamento concluído</span><h2 tabindex="-1" id="${idPrefix}-result">Parabéns por concluir o treinamento!</h2><p class="en-correct">Você escreveu ${config.countArticle || 'os'} ${g.items.length} ${esc(config.plural)} em inglês e chegou ao final. Cada tentativa faz parte do seu aprendizado!</p><div class="en-stats"><div><strong class="en-number">${g.firstTry}/${g.items.length}</strong><p>Acertos na primeira tentativa</p></div><div><strong class="en-number">${g.attempts}</strong><p>Tentativas no total</p></div></div>${g.missed.length?`<h3>Para reforçar</h3><ul>${g.missed.map(p=>`<li>${esc(p.pt)} → <strong lang="en">${esc(p.en)}</strong></li>`).join('')}</ul>`:'<p class="en-correct">Você acertou todos na primeira tentativa!</p>'}<div class="en-actions">${btn('number-start',`Treinar ${config.countArticle || 'os'} ${config.items.length} ${esc(config.plural)}`,`data-game="${esc(g.type)}"`,'primary')}${g.missed.length?btn('number-retry','Praticar os que errei'):''}${menuButton}</div></article>`;
    const item=g.items[g.index],mistakes=g.mistakes.length?g.mistakes:g.restartErrors;
    const hearts=perfect?`<span class="en-rounds">Rodadas completas: ${g.roundsCompleted} de ${config.roundsRequired}</span>`:`<span class="en-game-lives" role="img" aria-label="${g.lives} de 3 vidas">${[0,1,2].map(i=>`<span aria-hidden="true" class="${i<g.lives?'en-heart':'en-heart-lost'}">${i<g.lives?'♥':'♡'}</span>`).join('')}</span>`;
    const errorTitle=perfect?'Erro que reiniciou o treinamento':g.mistakes.length?'Erros que custaram um coração':'Erros da rodada anterior · jogo reiniciado';
    const errors=mistakes.length?`<section class="en-game-errors" aria-label="${errorTitle}"><h3>${errorTitle}</h3><ul>${mistakes.map(m=>`<li>${perfect?'':'<span aria-hidden="true">♡</span> '}${esc(m.pt)}: você escreveu <strong class="en-wrong" lang="en">${esc(m.typed)}</strong>. Escrita correta: <strong lang="en">${esc(m.en)}</strong>.</li>`).join('')}</ul></section>`:'';
    return `<article class="en-panel en-number-game"><span class="eyebrow">Game · ${esc(config.title)}</span><div class="en-game-meta"><span>${esc(config.unit)} ${g.index+1} de ${g.items.length}</span>${hearts}<span>${g.firstTry} ${perfect?'acertos consecutivos':'acertos de primeira'}</span></div><progress value="${perfect?g.firstTry:g.index}" max="${perfect?g.items.length*config.roundsRequired:g.items.length}" aria-label="${perfect?'Acertos consecutivos':'Itens concluídos'}"></progress><p>${esc(config.prompt)}</p><h2 class="en-number-prompt">${esc(item.pt)}</h2><form ${formAttr}><label for="${idPrefix}-answer">Sua resposta em inglês</label><input id="${idPrefix}-answer" name="answer" type="text" lang="en" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="80" aria-describedby="${idPrefix}-feedback" value="${esc(g.answer)}" required><button class="primary" type="submit">Conferir escrita</button><p id="${idPrefix}-feedback" role="status" aria-live="polite" class="en-feedback">${esc(g.feedback)}</p></form>${errors}<p>Maiúsculas e espaços extras são ignorados. ${esc(config.help)}</p>${menuButton}</article>`;
  }
  function mount(container,config,allowed,options={}) {
    let game=null;
    const idPrefix=options.idPrefix || 'en-number';
    const canUse=()=>container.isConnected!==false && allowed();
    const render=()=>{
      if(!canUse())return;
      const rules=config.mode==='perfect-rounds'?`Complete ${config.roundsRequired===1?'a lista uma vez':config.roundsRequired+' rodadas seguidas de '+(config.countArticle==='os'?'todos os':'todas as')+' '+config.items.length+' '+config.plural}, sem errar: ${config.items.length*config.roundsRequired} acertos consecutivos. Qualquer erro mostra a correção, limpa o campo e volta à primeira palavra, zerando todas as rodadas. Acertos avançam automaticamente.`:`São ${config.items.length} palavras e três corações. Cada erro limpa o campo e mostra a correção. Ao perder as três vidas, o treino recomeça do zero. Acertos avançam automaticamente.`;
      container.innerHTML=game?markup(game,{actionAttr:'data-writing-action',formAttr:'data-writing-form',menu:false,idPrefix}):`<article class="en-panel en-feature en-number-game"><span class="eyebrow">Game${config.moduleLabel?' · '+esc(config.moduleLabel):''}</span><h2>${esc(config.title)}</h2><p>Leia os significados em português e escreva ${config.unit==='Verbo'?'o verbo':'a palavra'} em inglês.</p><p>${rules}</p><button type="button" class="primary" data-writing-action="number-start">Começar treinamento →</button><p>Rodada temporária: sair do módulo ou recarregar inicia uma nova sessão.</p></article>`;
    };
    const focus=()=>container.querySelector(game?.index>=game?.items.length?`#${idPrefix}-result`:`#${idPrefix}-answer`)?.focus?.();
    container.addEventListener('click',event=>{
      const button=event.target.closest('[data-writing-action]');if(!button || button.disabled || !canUse())return;
      if(button.dataset.writingAction==='number-start')game=create(config,idPrefix);
      else if(button.dataset.writingAction==='number-retry' && game?.missed.length)game=create(config,idPrefix,game.missed);
      else return;
      render();focus();
    });
    container.addEventListener('submit',event=>{
      const form=event.target.closest('[data-writing-form]');if(!form)return;
      event.preventDefault();if(!canUse() || !answer(game,new FormData(form).get('answer')))return;
      render();focus();
      if(game.index>=game.items.length && canUse())options.onComplete?.();
    });
    render();
  }
  return {create,answer,markup,mount};
})();
