/* Piloto independente do motor de simulados. Sem serviços externos. */
const EnglishCourse = (() => {
  const lessons = EnglishData.lessons;
  const intervals = [1, 3, 7, 15, 30];
  let root, state, readOnly = false, view = 'today', lessonId = null, reviewId = null, revealed = false;
  let orders = {}, notice = '', owner = null, pendingImport = null, numberGame = null;
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const normalize = text => String(text).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:“”"']/g,'').replace(/\s+/g,' ').trim();
  const key = () => AuthGate.progressKey('study-english-v1');
  const allowed = () => AuthGate.isAuthenticated() && AuthGate.canAccessCourse('ingles') && AuthGate.currentUser()?.id === owner;
  const empty = () => ({version:1,lessons:{},reviews:{},lastLesson:null});
  const phraseList = () => lessons.flatMap(l => l.phrases.map(p => ({...p,lesson:l})));
  function valid(data) {
    if (!data || data.version !== 1 || !data.lessons || !data.reviews || typeof data.lessons !== 'object' || typeof data.reviews !== 'object' || Array.isArray(data.lessons) || Array.isArray(data.reviews)) return false;
    if (data.lastLesson !== null && !lessons.some(l => l.id === data.lastLesson)) return false;
    for (const [id,p] of Object.entries(data.lessons)) {
      const l = lessons.find(l => l.id === id);
      if (!l || !p || typeof p.draft !== 'string' || p.draft.length > 3000 || typeof p.spoken !== 'boolean' || !p.answers || typeof p.answers !== 'object' || Array.isArray(p.answers)) return false;
      if (p.completedAt !== undefined && !Number.isFinite(Date.parse(p.completedAt))) return false;
      for (const [qid,a] of Object.entries(p.answers)) {
        if (!l.exercises.some(q=>q.id===qid) || !a || typeof a.correct !== 'boolean' || typeof a.assisted !== 'boolean' || typeof a.value !== 'string' || a.value.length > 500 || !Number.isInteger(a.attempts) || a.attempts < 1) return false;
      }
    }
    const ids = new Set(phraseList().map(p=>p.id));
    for (const [id,r] of Object.entries(data.reviews)) {
      if (!ids.has(id) || !r || !Number.isInteger(r.step) || r.step < 0 || r.step > 4 || !Number.isFinite(r.due) || !Number.isInteger(r.count) || r.count < 0 || !Number.isInteger(r.lapses) || r.lapses < 0) return false;
    }
    return true;
  }
  function load() {
    readOnly = false;
    try {
      const raw = localStorage.getItem(key());
      if (raw === null) return empty();
      const data = JSON.parse(raw);
      if (!valid(data)) throw new Error('invalid');
      return data;
    } catch {
      readOnly = true;
      notice = 'Não foi possível ler o progresso. Você pode estudar nesta sessão; o registro existente será preservado. Exporte uma cópia do armazenamento antes de limpar dados do navegador.';
      return empty();
    }
  }
  function save() {
    if (!allowed() || readOnly) return false;
    try { localStorage.setItem(key(),JSON.stringify(state)); return true; }
    catch { notice = 'Não foi possível salvar. Mantenha esta aba aberta e exporte seu progresso antes de sair.'; return false; }
  }
  function progress(id) { return state.lessons[id] ||= {draft:'',spoken:false,answers:{}}; }
  const due = () => phraseList().filter(p => state.reviews[p.id] && state.reviews[p.id].due <= Date.now());
  const nextLesson = () => lessons.find(l => !state.lessons[l.id]?.completedAt) || lessons[lessons.length-1];
  function stop() { if (typeof window.speechSynthesis !== 'undefined') window.speechSynthesis.cancel(); }
  function speak(text,slow=false) {
    stop();
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      notice = 'Áudio indisponível neste navegador. Use o texto de apoio; a atividade de escuta não será marcada como avaliação auditiva.';
      render(); return false;
    }
    const utterance = new SpeechSynthesisUtterance(text.replace(/ \/ /g,'. '));
    utterance.lang='en-US'; utterance.rate=slow ? 0.7 : 0.9;
    const voice = window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('en'));
    if (voice) utterance.voice=voice;
    utterance.onerror=event=>{
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      if (!allowed() || !root?.querySelector('.english-course')) return;
      notice='Não foi possível reproduzir o áudio. Confira o texto de apoio; a atividade pode ser feita com ajuda.';
      const status=root.querySelector('#en-status'); if (status) status.textContent=notice;
    };
    window.speechSynthesis.speak(utterance); return true;
  }
  const btn = (action,label,extra='',cls='ghost') => `<button type="button" class="${cls}" data-en="${action}" ${extra}>${label}</button>`;
  function importPanel() {
    return `<article class="en-panel"><h2>Importar uma cópia do progresso</h2><p>Selecione um arquivo exportado pelo curso. A importação será aplicada somente ao confirmar. Textos atuais são preservados; as revisões usam a data mais próxima.</p><label for="en-import">Arquivo JSON de progresso (até 1 MB)</label><input id="en-import" type="file" accept=".json,application/json" ${readOnly?'disabled':''}>${pendingImport?`<p>Arquivo válido: ${Object.keys(pendingImport.lessons).length} aulas registradas e ${Object.keys(pendingImport.reviews).length} expressões. Confirme se esta cópia é sua.</p><div class="en-actions">${btn('import-confirm','Mesclar com meu progresso','','primary')}${btn('import-cancel','Cancelar')}</div>`:''}</article>`;
  }
  function mergeImport() {
    if(!pendingImport || readOnly)return;
    for(const [id,p] of Object.entries(pendingImport.lessons)) {
      if(!state.lessons[id]) {state.lessons[id]=p;continue;}
      const current=state.lessons[id];
      if(!current.draft)current.draft=p.draft;
      current.spoken ||= p.spoken;
      if(!current.completedAt && p.completedAt)current.completedAt=p.completedAt;
      for(const [qid,a] of Object.entries(p.answers)) {
        const old=current.answers[qid];
        current.answers[qid]=old?{...(old.correct?old:a),assisted:old.assisted||a.assisted,attempts:Math.max(old.attempts,a.attempts)}:a;
      }
    }
    for(const [id,r] of Object.entries(pendingImport.reviews)) {
      const old=state.reviews[id];
      state.reviews[id]=old?{step:Math.min(old.step,r.step),due:Math.min(old.due,r.due),count:Math.max(old.count,r.count),lapses:Math.max(old.lapses,r.lapses)}:r;
    }
    state.lastLesson ||= pendingImport.lastLesson;
    pendingImport=null;
    notice=save()?'Cópia importada e mesclada com seu progresso.':'Cópia mesclada somente nesta sessão. Exporte o progresso antes de sair.';
    render();
  }
  function shell(body) {
    const nav=[['today','Estudar hoje'],['trail','Minha trilha'],['review',`Revisar (${due().length})`],['game','Game'],['progress','Meu progresso']];
    root.innerHTML=`<section class="english-course"><header class="en-heading"><div><span class="eyebrow">Inglês do zero · piloto</span><h1>Uma conversa começa<br>com o <em>primeiro passo.</em></h1><p>Pré-A1 → prática inicial A1 · 15 aulas · no seu ritmo</p></div><span class="en-badge">EN / PT-BR</span></header><nav class="en-nav" aria-label="Área de inglês">${nav.map(([id,label])=>btn('view',label,`data-view="${id}" aria-current="${view===id?'page':'false'}"`)).join('')}</nav><p id="en-status" role="status" aria-live="polite">${esc(notice)}</p>${body}<p class="en-footnote">Progresso salvo neste navegador e separado por usuário. Áudio por voz sintética do navegador; depende das vozes disponíveis. As práticas e autoavaliações deste piloto não certificam nível CEFR.</p></section>`;
  }
  function today() {
    const next=nextLesson(), completed=lessons.filter(l=>state.lessons[l.id]?.completedAt).length;
    const resume=lessons.find(l=>l.id===state.lastLesson && !state.lessons[l.id]?.completedAt) || next;
    return `<div class="en-dashboard"><article class="en-panel en-feature"><span class="eyebrow">Sua sessão · cerca de 25 minutos</span><h2>${esc(resume.title)}</h2><p>${esc(resume.goal)}</p><p>Revisar → ouvir → compreender → praticar → produzir</p>${btn('lesson','Continuar aula →',`data-id="${resume.id}"`,'primary')}</article><article class="en-panel"><span class="eyebrow">Pequenos passos, todos os dias</span><strong class="en-number">${completed}<small> / ${lessons.length}</small></strong><p>Aulas concluídas com prática guiada</p><progress value="${completed}" max="${lessons.length}" aria-label="Aulas concluídas"></progress><p>${due().length} expressões para revisar hoje.</p>${btn('view','Fazer revisões', 'data-view="review"')}</article></div><article class="en-panel"><h2>Começando do zero?</h2><p>As instruções estão em português. Ouça, consulte o significado e repita em voz alta. Use o botão de ajuda quando precisar. Na próxima tentativa, tente lembrar antes de consultar.</p><p>Plano sugerido: 5 minutos de revisão, 7 de compreensão, 8 de exercícios e 5 de produção. Faça pausas e repita aulas à vontade.</p><p>Na etapa A1, você pratica apresentações, rotina, horários, alimentação, pedidos, direções e compras. O piloto é uma introdução: terminar as aulas não equivale a dominar todo o A1.</p></article>`;
  }
  function trail() {
    return ['Pré-A1','A1'].map(level=>`<h2 class="en-section-title">${level=== 'Pré-A1'?'01 · Primeiros contatos':'02 · Situações do cotidiano'}</h2><div class="en-lesson-grid">${lessons.filter(l=>l.level===level).map(l=>`<article class="en-panel"><span class="en-label">${l.level} · ${state.lessons[l.id]?.completedAt?'Concluída':state.lessons[l.id]?'Em prática':'Disponível'}</span><h3>${esc(l.title)}</h3><p>${esc(l.goal)}</p>${btn('lesson','Abrir aula →',`data-id="${l.id}"`)}</article>`).join('')}</div>`).join('');
  }
  function exercise(q,p) {
    const a=p.answers[q.id];
    if (!orders[q.id]) orders[q.id]=q.options?.map((value)=>({value,rank:Math.random()})).sort((a,b)=>a.rank-b.rank).map(o=>o.value);
    return `<form class="en-exercise" data-en-form="${q.id}"><h3>${q.type==='listen'?'Escuta':q.type==='choice'?'Compreensão':'Complete a frase'}</h3><p>${esc(q.prompt)}</p>${q.type==='listen'?`<div class="en-actions">${btn('listen-question','Ouvir trecho',`data-q="${q.id}"`)}${btn('help','Ver texto de apoio',`data-q="${q.id}"`)}</div><p id="help-${q.id}" class="en-help" hidden></p>`:''}${q.type==='choice'?`<fieldset><legend class="en-sr">Escolha uma resposta</legend>${orders[q.id].map((value,i)=>`<label class="en-option"><input type="radio" name="answer" value="${esc(value)}" ${a?.value===value?'checked':''} required><span lang="en">${esc(value)}</span></label>`).join('')}</fieldset>`:`<label for="input-${q.id}">Sua resposta em inglês</label><input id="input-${q.id}" name="answer" maxlength="500" autocomplete="off" spellcheck="false" lang="en" value="${esc(a?.value || '')}" required>`}<button class="primary" type="submit">Conferir resposta</button><div role="status" class="en-feedback ${a?.correct?'en-correct':''}">${a?`${a.correct?'✓ Resposta correta.':'Tente novamente.'} ${esc(q.explanation)}${a.assisted?' Prática com apoio.':''}`:''}</div></form>`;
  }
  function lesson() {
    const l=lessons.find(l=>l.id===lessonId); if (!l) return trail();
    const p=progress(l.id);
    return `<div class="en-lesson-head"><div><span class="eyebrow">${l.level} · Aula ${lessons.indexOf(l)+1} de ${lessons.length}</span><h2>${esc(l.title)}</h2><p>Objetivo: ${esc(l.goal)}</p></div>${btn('view','Ver trilha','data-view="trail"')}</div><article class="en-panel"><h2>1. Ouça e compreenda</h2><p>Primeiro, tente reconhecer algo. Depois, consulte a tradução e escute novamente.</p><div class="en-actions">${btn('dialogue','Ouvir diálogo',`data-id="${l.id}"`,'primary')}${btn('dialogue','Ouvir devagar',`data-id="${l.id}" data-slow="true"`)}</div><details><summary>Ver diálogo e tradução</summary><p lang="en" class="en-dialogue">${esc(l.dialogue)}</p><p>${esc(l.translation)}</p></details><h3>Expressões da aula</h3><div class="en-phrases">${l.phrases.map(p=>`<div><strong lang="en">${esc(p.en)}</strong><span>${esc(p.pt)}</span>${btn('phrase','Ouvir',`data-id="${p.id}" aria-label="Ouvir: ${esc(p.en)}"`)}</div>`).join('')}</div></article><article class="en-panel"><h2>2. Entenda o padrão</h2><p>${esc(l.note)}</p><p>Repita uma frase conhecida, troque um detalhe e tente falar sem olhar. Busque uma mensagem compreensível.</p></article><article class="en-panel"><h2>3. Tente lembrar e responder</h2><p>Errou? Leia o comentário e tente de novo. No exercício de escuta, o texto de apoio registra a tentativa como prática com ajuda.</p><div class="en-exercises">${l.exercises.map(q=>exercise(q,p)).join('')}</div></article><article class="en-panel"><h2>4. Use na sua vida</h2><p>${esc(l.production)}</p><label for="en-draft">Seu texto em inglês (rascunho salvo automaticamente)</label><textarea id="en-draft" rows="4" maxlength="3000" lang="en" placeholder="Escreva aqui…">${esc(p.draft)}</textarea><details><summary>Ver um exemplo para comparar</summary><p lang="en">${esc(l.model)}</p></details><p>Confira: minha frase responde ao pedido? Usei as expressões? Consigo entender o que escrevi? O texto livre não recebe correção automática.</p><label class="en-option"><input id="en-spoken" type="checkbox" ${p.spoken?'checked':''}><span>Pratiquei em voz alta e comparei com o modelo. Esta é minha autoavaliação.</span></label><p>Não há gravação nem análise automática da sua voz.</p><div class="en-actions">${btn('complete',p.completedAt?'Salvar nova prática':'Concluir prática da aula',`data-id="${l.id}"`,'primary')}${lessons[lessons.indexOf(l)+1]?btn('lesson','Próxima aula →',`data-id="${lessons[lessons.indexOf(l)+1].id}"`):btn('view','Ver meu progresso','data-view="progress"')}</div><p id="en-complete-status" role="status"></p>${p.completedAt?'<p class="en-correct">✓ Prática concluída. As expressões estão na sua fila de revisão.</p>':''}</article>`;
  }
  function review() {
    const list=due(); const p=list.find(p=>p.id===reviewId) || list[0]; reviewId=p?.id || null;
    if (!p) return `<article class="en-panel en-feature"><h2>Revisões em dia</h2><p>Conclua uma aula para adicionar expressões. A primeira revisão fica para o dia seguinte. Você também pode reabrir qualquer aula.</p>${btn('view','Escolher uma aula','data-view="trail"')}</article>`;
    return `<article class="en-panel en-review"><span class="eyebrow">${list.length} para hoje · ${esc(p.lesson.title)}</span><h2>${esc(p.pt)}</h2><p>Tente dizer ou escrever a expressão em inglês antes de revelar.</p><label for="en-recall">Sua tentativa (opcional, não avaliada automaticamente)</label><input id="en-recall" autocomplete="off" lang="en" maxlength="500">${revealed?`<p class="en-answer" lang="en">${esc(p.en)}</p>${btn('phrase','Ouvir resposta',`data-id="${p.id}"`)}<p>Como foi lembrar antes de olhar?</p><div class="en-actions">${btn('rate','Não lembrei','data-rating="again"')}${btn('rate','Com dificuldade','data-rating="hard"')}${btn('rate','Lembrei','data-rating="good"','primary')}</div>`:btn('reveal','Revelar resposta','','primary')}<p>Intervalos de referência: 1, 3, 7, 15 e 30 dias. Erros antecipam a próxima revisão; a classificação é feita por você.</p></article>`;
  }
  function report() {
    const completed=lessons.filter(l=>state.lessons[l.id]?.completedAt);
    const answers=Object.values(state.lessons).flatMap(p=>Object.values(p.answers));
    const reviews=Object.values(state.reviews);
    return `<div class="en-stats">${[[completed.length+'/'+lessons.length,'Aulas praticadas'],[answers.filter(a=>a.correct&&!a.assisted).length,'Exercícios corretos sem texto de apoio'],[reviews.reduce((n,r)=>n+r.count,0),'Revisões realizadas'],[due().length,'Revisões previstas para hoje']].map(([n,label])=>`<article class="en-panel"><strong class="en-number">${n}</strong><p>${label}</p></article>`).join('')}</div><article class="en-panel"><h2>Objetivos praticados</h2><p>A conclusão registra exercícios guiados e sua autoavaliação de produção. Não é uma comprovação independente de domínio.</p>${completed.length?`<ul>${completed.map(l=>`<li>${esc(l.goal)}</li>`).join('')}</ul>`:'<p>Seus objetivos aparecerão aqui após concluir as práticas.</p>'}<h3>Onde retomar</h3><ul>${lessons.filter(l=>Object.values(state.lessons[l.id]?.answers||{}).some(a=>a.attempts>1||a.assisted)).map(l=>`<li>${btn('lesson',esc(l.title),`data-id="${l.id}"`)} · houve repetição ou uso de ajuda</li>`).join('') || '<li>Sem dificuldades registradas nos exercícios até agora.</li>'}</ul><h3>Guarde uma cópia</h3><p>A exportação contém seu texto, exercícios e revisões. Guarde o arquivo antes de apagar os dados deste navegador. Não há sincronização entre dispositivos nesta versão.</p>${btn('export','Exportar progresso em JSON')}</article><article class="en-panel"><h2>Sobre este piloto</h2><p>Conteúdo autoral organizado por situações comunicativas, com prática de recuperação e revisão distribuída. O A1 completo exige mais exposição, interação e avaliação do que estas 15 aulas oferecem.</p><p>Referências: <a href="https://www.coe.int/en/web/common-european-framework-reference-languages" target="_blank" rel="noopener noreferrer">CEFR / Conselho da Europa</a> · <a href="https://doi.org/10.2167/illt039.0" target="_blank" rel="noopener noreferrer">Four Strands / Paul Nation</a> · <a href="https://doi.org/10.1111/lang.12479" target="_blank" rel="noopener noreferrer">Prática espaçada / Kim e Webb</a>.</p></article>`;
  }
  function startNumberGame(items = null, restartErrors = [], type = 'numbers') {
    const config=EnglishData.writingGames[type];if(!config)return;
    numberGame={type,config,items:[...(items || config.items)],index:0,attempts:0,firstTry:0,missed:[],tries:0,lives:3,mistakes:[],restartErrors,feedback:restartErrors.length?'Você perdeu os três corações. O jogo recomeçou do zero, com três vidas novas.':'',answer:''};
    stop();view='game';render();root.querySelector('#en-number-answer')?.focus?.();
  }
  function numberGameErrors(g) {
    const mistakes=g.mistakes.length?g.mistakes:g.restartErrors;
    if(!mistakes.length)return '';
    return `<section class="en-game-errors" aria-label="Erros que custaram vidas"><h3>${g.mistakes.length?'Erros que custaram um coração':'Erros da rodada anterior · jogo reiniciado'}</h3><ul>${mistakes.map(m=>`<li><span aria-hidden="true">♡</span> ${esc(m.pt)}: você escreveu <strong class="en-wrong" lang="en">${esc(m.typed)}</strong>. Escrita correta: <strong lang="en">${esc(m.en)}</strong>.</li>`).join('')}</ul></section>`;
  }
  function numberGameLives(g) {
    return `<span class="en-game-lives" role="img" aria-label="${g.lives} de 3 vidas">${[0,1,2].map(i=>`<span aria-hidden="true" class="${i<g.lives?'en-heart':'en-heart-lost'}">${i<g.lives?'♥':'♡'}</span>`).join('')}</span>`;
  }
  function game() {
    if(!numberGame)return `<article class="en-panel en-feature"><span class="eyebrow">Game · Treinamento de escrita</span><h2>Escolha seu treinamento</h2><p>Leia em português e escreva em inglês. Cada jogo tem três corações: erros mostram a correção e limpam o campo; acertos avançam automaticamente. Ao perder as três vidas, o treinamento escolhido recomeça do zero.</p><p>Sem cronômetro. As rodadas são temporárias e reiniciam ao recarregar ou trocar de game.</p></article><div class="en-lesson-grid">${Object.entries(EnglishData.writingGames).map(([id,c])=>`<article class="en-panel"><span class="eyebrow">${c.items.length} itens · 3 vidas</span><h2>${esc(c.title)}</h2><p>${esc(c.range)}</p>${btn('number-start','Começar treinamento →',`data-game="${id}"`,'primary')}</article>`).join('')}</div>`;

    const g=numberGame, config=g.config;
    if(g.index>=g.items.length)return `<article class="en-panel en-number-game"><span class="eyebrow">Treinamento concluído</span><h2 tabindex="-1" id="en-number-result">Parabéns por concluir o treinamento!</h2><p class="en-correct">Você escreveu os ${g.items.length} ${esc(config.plural)} em inglês e chegou ao final. Cada tentativa faz parte do seu aprendizado!</p><div class="en-stats"><div><strong class="en-number">${g.firstTry}/${g.items.length}</strong><p>Acertos na primeira tentativa</p></div><div><strong class="en-number">${g.attempts}</strong><p>Tentativas no total</p></div></div>${g.missed.length?`<h3>Para reforçar</h3><ul>${g.missed.map(p=>`<li>${esc(p.pt)} → <strong lang="en">${esc(p.en)}</strong></li>`).join('')}</ul>`:'<p class="en-correct">Você acertou todos na primeira tentativa!</p>'}<div class="en-actions">${btn('number-start',`Treinar os ${config.items.length} ${esc(config.plural)}`,`data-game="${g.type}"`,'primary')}${g.missed.length?btn('number-retry','Praticar os que errei'):''}${btn('game-menu','Escolher outro game')}</div></article>`;
    const item=g.items[g.index];
    return `<article class="en-panel en-number-game"><span class="eyebrow">Game · ${esc(config.title)}</span><div class="en-game-meta"><span>${esc(config.unit)} ${g.index+1} de ${g.items.length}</span>${numberGameLives(g)}<span>${g.firstTry} acertos de primeira</span></div><progress value="${g.index}" max="${g.items.length}" aria-label="Itens concluídos"></progress><p>${esc(config.prompt)}</p><h2 class="en-number-prompt">${esc(item.pt)}</h2><form data-en-number-form><label for="en-number-answer">Sua resposta em inglês</label><input id="en-number-answer" name="answer" type="text" lang="en" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="80" aria-describedby="en-number-feedback" value="${esc(g.answer)}" required><button class="primary" type="submit">Conferir escrita</button><p id="en-number-feedback" role="status" aria-live="polite" class="en-feedback">${esc(g.feedback)}</p></form>${numberGameErrors(g)}<p>Maiúsculas e espaços extras são ignorados. ${esc(config.help)}</p>${btn('game-menu','Escolher outro game')}</article>`;
  }
  function numberAnswer(form) {
    const g=numberGame;if(view!=='game'||!g||g.index>=g.items.length)return;
    const value=String(new FormData(form).get('answer')||'').trim().slice(0,80);
    if(!value)return;
    const item=g.items[g.index];
    g.answer='';g.attempts++;g.tries++;
    const normalized=value.toLowerCase().replace(/\s+/g,' ');
    if(item.answers.includes(normalized)){
      if(g.tries===1)g.firstTry++;
      g.index++;g.tries=0;g.feedback='';g.answer='';
    }else{
      if(!g.missed.some(p=>p.id===item.id))g.missed.push(item);
      g.lives--;g.restartErrors=[];
      g.mistakes.push({pt:item.pt,en:item.en,typed:value});
      if(g.lives===0){startNumberGame(null,g.mistakes,g.type);return;}
      g.feedback=`Ainda não. Você escreveu “${value}” e perdeu um coração. A escrita correta é “${item.en}”. Tente novamente. Restam ${g.lives} ${g.lives===1?'vida':'vidas'}.`;
    }
    render();root.querySelector(g.index>=g.items.length?'#en-number-result':'#en-number-answer')?.focus?.();
  }
  function render() {
    if (!allowed()) return;
    shell(view==='lesson'?lesson():view==='trail'?trail():view==='review'?review():view==='game'?game():view==='progress'?report()+importPanel():today());
  }
  function complete(id) {
    const l=lessons.find(l=>l.id===id), p=progress(id);
    if (!l.exercises.every(q=>p.answers[q.id]?.correct)) return 'Confira e acerte os três exercícios antes de concluir. Você pode usar ajuda.';
    if (p.draft.trim().split(/\s+/).length<3 || !p.spoken) return 'Escreva pelo menos três palavras e confirme sua prática em voz alta. Confira também se respondeu ao pedido da aula.';
    p.completedAt ||= new Date().toISOString();
    for (const phrase of l.phrases) state.reviews[phrase.id] ||= {step:0,due:Date.now()+86400000,count:0,lapses:0};
    return save()?'Prática salva. Suas primeiras revisões estarão disponíveis amanhã.':'Prática concluída apenas nesta sessão. Não foi possível salvar no navegador.';
  }
  function rate(rating) {
    if (!revealed || !reviewId || !['again','hard','good'].includes(rating)) return;
    const r=state.reviews[reviewId]; if (!r) return;
    r.count++;
    if (rating==='again') { r.lapses++; r.step=0; r.due=Date.now()+600000; }
    else { r.due=Date.now()+(rating==='hard'?1:intervals[r.step])*86400000; if (rating==='good') r.step=Math.min(4,r.step+1); }
    revealed=false; reviewId=null; save(); render();
  }
  function click(event) {
    const b=event.target.closest('[data-en]'); if (!b || b.disabled || !allowed()) return;
    const d=b.dataset;
    if (d.en==='view') { stop(); view=d.view; revealed=false; reviewId=null; render(); }
    if (d.en==='lesson') { if(!lessons.some(l=>l.id===d.id))return; stop(); lessonId=d.id; view='lesson'; state.lastLesson=d.id; progress(d.id); save(); render(); window.scrollTo?.({top:0,behavior:'smooth'}); }
    if (d.en==='phrase') { const p=phraseList().find(p=>p.id===d.id); if(p) speak(p.en); }
    if (d.en==='dialogue') { const l=lessons.find(l=>l.id===d.id); if(l) speak(l.dialogue,d.slow==='true'); }
    if (d.en==='listen-question' || d.en==='help') {
      const l=lessons.find(l=>l.id===lessonId), q=l?.exercises.find(q=>q.id===d.q); if(!q) return;
      if(d.en==='listen-question' && speak(q.audio)) return;
      const p=progress(l.id); p.answers[q.id] ||= {correct:false,assisted:false,value:'',attempts:1}; p.answers[q.id].assisted=true; save();
      const help=root.querySelector(`#help-${q.id}`); if(help) {help.hidden=false;help.textContent=q.audio;}
    }
    if (d.en==='complete') { const message=complete(d.id); render(); root.querySelector('#en-complete-status').textContent=message; }
    if (d.en==='reveal') { revealed=true; const value=root.querySelector('#en-recall')?.value||''; render(); const input=root.querySelector('#en-recall'); if(input)input.value=value; }
    if (d.en==='rate') rate(d.rating);
    if (d.en==='number-start') startNumberGame(null,[],d.game || 'numbers');
    if (d.en==='number-retry' && numberGame?.missed.length) startNumberGame(numberGame.missed,[],numberGame.type);
    if (d.en==='game-menu') {numberGame=null;render();}
    if (d.en==='import-confirm') mergeImport();
    if (d.en==='import-cancel') {pendingImport=null;render();}
    if (d.en==='export') {
      let data=JSON.stringify(state,null,2);
      if(readOnly) {
        try {data=localStorage.getItem(key()) || data;}
        catch {notice='O armazenamento está inacessível. A exportação contém apenas a prática desta sessão.';render();}
      }
      const blob=new Blob([data],{type:'application/json'}), url=URL.createObjectURL(blob), a=document.createElement('a');
      a.href=url; a.download='study-ingles-progresso.json'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
  }
  function submit(event) {
    const numberForm=event.target.closest('[data-en-number-form]');
    if(numberForm && view==='game'){event.preventDefault();if(allowed())numberAnswer(numberForm);return;}
    const form=event.target.closest('[data-en-form]'); if(!form || !allowed()) return;
    event.preventDefault();
    const l=lessons.find(l=>l.id===lessonId), q=l?.exercises.find(q=>q.id===form.dataset.enForm); if(!q)return;
    const value=String(new FormData(form).get('answer')||'').trim().slice(0,500); if(!value)return;
    const p=progress(l.id), previous=p.answers[q.id];
    p.answers[q.id]={value,correct:normalize(value)===normalize(q.answer),assisted:previous?.assisted||false,attempts:(previous?.attempts||0)+1};
    save();
    const feedback=form.querySelector('.en-feedback');
    feedback.classList.toggle('en-correct',p.answers[q.id].correct);
    feedback.textContent=`${p.answers[q.id].correct?'✓ Resposta correta.':'Tente novamente.'} ${q.explanation}${p.answers[q.id].assisted?' Prática com apoio.':''}`;
    const status=root.querySelector('#en-status'); if(status)status.textContent=notice;
  }
  async function input(event) {
    if(!allowed())return;
    if(event.target.id==='en-import') {
      const file=event.target.files?.[0], importOwner=owner;
      if(!file || readOnly)return;
      try {
        if(file.size>1048576)throw new Error('too large');
        const data=JSON.parse(await file.text());
        if(!allowed() || owner!==importOwner)return;
        if(!valid(data))throw new Error('invalid');
        pendingImport=data;notice='Confira o resumo do arquivo antes de confirmar a importação.';
      } catch {pendingImport=null;notice='Arquivo inválido ou maior que 1 MB. Selecione uma exportação deste curso; o progresso atual foi preservado.';}
      view='progress';render();return;
    }
    if(view!=='lesson')return;
    const p=progress(lessonId);
    if(event.target.id==='en-draft')p.draft=event.target.value.slice(0,3000);
    else if(event.target.id==='en-spoken')p.spoken=event.target.checked;
    else return;
    save(); const status=root.querySelector('#en-status'); if(status)status.textContent=notice;
  }
  function open() {
    owner=AuthGate.currentUser()?.id;
    if(!allowed())return;
    const target=document.querySelector('#app');
    if(root!==target) {root=target;root.addEventListener('click',click);root.addEventListener('submit',submit);root.addEventListener('input',input);}
    stop(); notice=''; pendingImport=null; numberGame=null; orders={}; view='today'; state=load(); render();
  }
  return {open,close:stop};
})();
