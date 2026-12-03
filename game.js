/* Game ITIL: estado independente dos simulados e narração pelo navegador. */
const GameModule = (() => {
  const PRIZES = [1000, 2000, 3000, 4000, 5000, 10000, 20000, 30000, 40000, 50000, 100000, 200000, 300000, 400000, 500000, 1000000];
  const ROUND_COUNT = PRIZES.length;
  const QUESTIONS_PER_BANK = Math.floor(ROUND_COUNT / 3);
  const HISTORY_KEY = 'study-itil-game-history-v1';
  const historyKey = () => AuthGate.progressKey?.(HISTORY_KEY) ?? `${HISTORY_KEY}:${AuthGate.currentUser?.()?.id || 'guest'}`;
  const historyDate = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short' });
  const LETTERS = 'ABCD';
  const format = value => value.toLocaleString('pt-BR');
  const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const plainText = value => String(value).replace(/`/g, '').replace(/\s+/g, ' ').trim();
  const canPlay = () => AuthGate.isAuthenticated() && (AuthGate.canAccessCourse?.('itil') ?? true);
  let state = null;
  let speechVersion = 0;
  let speechQueue = [];
  let muted = false;
  let historyLimit = 10;

  function readHistory(key = historyKey()) {
    try {
      const saved = localStorage.getItem(key);
      if (saved === null) return [];
      const entries = JSON.parse(saved);
      if (!Array.isArray(entries)) return null;
      return entries.filter(entry => entry && typeof entry.id === 'string'
        && typeof entry.completedAt === 'string' && Number.isFinite(Date.parse(entry.completedAt))
        && Number.isInteger(entry.score) && entry.score >= 0 && entry.score <= PRIZES.at(-1)
        && Number.isInteger(entry.correct) && entry.correct >= 0 && entry.correct <= ROUND_COUNT
        && Number.isInteger(entry.answered) && entry.answered >= entry.correct && entry.answered <= ROUND_COUNT
        && ['won', 'wrong', 'stopped'].includes(entry.reason))
        .sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
    } catch { return null; }
  }

  function recordResult(reason) {
    if (state.historySaved) return;
    state.reason = reason;
    const entries = readHistory(state.historyKey);
    if (entries === null) return;
    if (entries.some(entry => entry.id === state.attemptId)) { state.historySaved = true; return; }
    const entry = { id: state.attemptId, completedAt: new Date().toISOString(), score: state.score,
      correct: state.correct, answered: state.answered, reason };
    try {
      localStorage.setItem(state.historyKey, JSON.stringify([entry, ...entries]));
      state.historySaved = true;
    } catch { /* A falha de persistência não interrompe a partida. */ }
  }

  function historyMarkup() {
    const entries = readHistory();
    const heading = '<h2 id="gameHistoryTitle" tabindex="-1">Histórico de pontuações</h2>';
    if (entries === null) return `<section class="game-history" aria-labelledby="gameHistoryTitle">${heading}<p role="status">Não foi possível carregar o histórico deste navegador. Seus dados não foram substituídos.</p></section>`;
    const reasons = { won: 'Chegou ao milhão', wrong: 'Partida encerrada após erro', stopped: 'Pontos guardados' };
    return `<section class="game-history" aria-labelledby="gameHistoryTitle"><div class="game-history-head"><div><span class="game-eyebrow">Sua trajetória no game</span>${heading}</div>${entries.length ? `<span class="game-history-best">Melhor pontuação <strong>${format(entries.reduce((best, entry) => Math.max(best, entry.score), 0))}</strong></span>` : ''}</div><p>Data e hora de Brasília · Resultados salvos neste navegador para sua conta.</p>${entries.length ? `<ol class="game-history-list" aria-label="Partidas da mais recente para a mais antiga">${entries.slice(0, historyLimit).map(entry => `<li><div><time datetime="${escape(entry.completedAt)}">${historyDate.format(new Date(entry.completedAt))}</time><span>${reasons[entry.reason]} · ${entry.correct} ${entry.correct === 1 ? 'acerto' : 'acertos'}</span></div><strong>${format(entry.score)}<small>pontos</small></strong></li>`).join('')}</ol>${entries.length > historyLimit ? `<button class="ghost" data-game-action="history-more">Mostrar mais partidas (${entries.length - historyLimit})</button>` : ''}` : '<div class="game-history-empty">Seu histórico começa na próxima partida concluída. Você também pode parar e guardar os pontos.</div>'}</section>`;
  }

  function shuffled(values) {
    const copy = values.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const random = new Uint32Array(1);
      crypto.getRandomValues(random);
      const j = random[0] % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function createQuestions() {
    const seen = new Set();
    const banks = SIMULADOS.filter(sim => !sim.course || sim.course === 'itil').slice(0, 3).map((sim, bank) => ({
      bank,
      questions: shuffled(sim.questions.filter(question => {
        const key = plainText(question.q).toLocaleLowerCase('pt-BR');
        if (seen.has(key) || (question.type && question.type !== 'single') || question.o.length !== 4 || !LETTERS.includes(question.a)) return false;
        seen.add(key);
        return true;
      }))
    }));
    if (banks.length !== 3 || banks.some(bank => bank.questions.length < QUESTIONS_PER_BANK + 1)) throw new Error('Os três simulados ITIL precisam estar disponíveis para iniciar o game.');
    return shuffled(shuffled(banks).flatMap(({ bank, questions }, position) => questions.slice(0, QUESTIONS_PER_BANK + (position < ROUND_COUNT % 3 ? 1 : 0)).map(question => {
      const order = shuffled([0, 1, 2, 3]);
      const correctIndex = LETTERS.indexOf(question.a);
      const correctText = question.o[correctIndex];
      const explanation = typeof correctExplanation === 'function'
        ? correctExplanation(question, correctText)
        : question.x?.[correctIndex] || question.e || correctText;
      return { q: question.q, o: order.map(i => question.o[i]), a: LETTERS[order.indexOf(correctIndex)], explanation, bank };
    })));
  }

  function voiceAvailable() {
    return Boolean(window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function');
  }

  function speechStatus(text) {
    const node = document.querySelector('#gameVoiceStatus');
    if (node) node.textContent = text;
  }

  function stopSpeech() {
    speechVersion += 1;
    speechQueue = [];
    if (voiceAvailable()) window.speechSynthesis.cancel();
  }

  function speak(texts) {
    stopSpeech();
    if (!state || muted || !voiceAvailable()) return;
    const version = speechVersion;
    try {
      const voices = window.speechSynthesis.getVoices();
      const voice = voices.find(item => /^pt[-_]BR$/i.test(item.lang)) || voices.find(item => /^pt\b/i.test(item.lang));
      speechQueue = texts.map(text => {
        const utterance = new window.SpeechSynthesisUtterance(plainText(text));
        utterance.lang = 'pt-BR';
        utterance.rate = 0.95;
        if (voice) utterance.voice = voice;
        return utterance;
      });
      const read = index => {
        if (version !== speechVersion || !state) return;
        if (index >= speechQueue.length) { speechQueue = []; speechStatus('Leitura concluída'); return; }
        const utterance = speechQueue[index];
        utterance.onend = () => read(index + 1);
        utterance.onerror = event => {
          if (version === speechVersion && !['canceled', 'interrupted'].includes(event.error)) {
            speechQueue = [];
            speechStatus('A voz não iniciou. Tente Ouvir novamente.');
          }
        };
        speechStatus('Narrador lendo…');
        window.speechSynthesis.speak(utterance);
      };
      read(0);
    } catch {
      speechStatus('Voz indisponível neste momento. Você pode continuar lendo.');
    }
  }

  function readQuestion() {
    if (!state || !['playing', 'feedback'].includes(state.phase)) return;
    const question = state.questions[state.index];
    speak([`Questão ${state.index + 1} de ${ROUND_COUNT}. Valendo ${format(PRIZES[state.index])} pontos. ${question.q}`,
      ...question.o.map((option, index) => `Alternativa ${LETTERS[index]}. ${option}`)]);
  }

  function close() { stopSpeech(); state = null; }

  function voiceControls() {
    const available = voiceAvailable();
    return `<div class="game-voice"><button class="game-listen" data-game-action="listen" ${!available || muted ? 'disabled' : ''}><span aria-hidden="true">◖))</span> Ouvir novamente</button><button class="game-sound" data-game-action="mute" aria-pressed="${muted}" ${available ? '' : 'disabled'}>${muted ? 'Ativar voz' : 'Silenciar voz'}</button><span id="gameVoiceStatus" role="status">${!available ? 'Este navegador não oferece narração. O game continua por texto.' : muted ? 'Narração desativada' : 'Voz do navegador · Português (Brasil)'}</span></div>`;
  }

  function ladder() {
    return `<aside class="game-ladder" aria-label="Escala de pontos"><span class="game-eyebrow">O caminho até o milhão</span><ol reversed>${PRIZES.map((prize, index) => `<li class="${state.phase !== 'intro' && index === state.index ? 'is-current' : ''} ${state.questions && index < state.correct ? 'is-earned' : ''}" ${state.phase !== 'intro' && index === state.index ? 'aria-current="step"' : ''}><span>${String(index + 1).padStart(2, '0')}</span><strong>${format(prize)}</strong>${index === ROUND_COUNT - 1 ? '<i aria-hidden="true">✦</i>' : ''}</li>`).reverse().join('')}</ol><p>Pontos de estudo.<br>Jogue, aprenda e tente de novo.</p></aside>`;
  }

  function render(focus = '') {
    const app = document.querySelector('#app');
    const intro = state.phase === 'intro';
    const finished = state.phase === 'finished';
    app.innerHTML = `<section class="game-module" aria-labelledby="gameTitle"><header class="game-header"><div><span class="game-eyebrow"><i></i> ITIL v5 · Game</span><h1 id="gameTitle">Desafio do <em>Milhão</em></h1></div><span class="game-edition">${ROUND_COUNT} perguntas <b>∞</b> conhecimento</span></header><div class="game-stage">${intro ? introMarkup() : finished ? resultMarkup() : questionMarkup()}${ladder()}</div>${intro || finished ? historyMarkup() : ''}<footer class="game-footer"><span>3 simulados. Uma nova combinação a cada partida.</span><button class="text-button" data-action="course-home">← Voltar ao ITIL v5</button></footer></section>`;
    if (speechQueue.length && !muted) speechStatus('Narrador lendo…');
    if (focus) document.querySelector(focus)?.focus?.({ preventScroll: true });
  }

  function introMarkup() {
    return `<div class="game-intro"><div class="game-medallion" aria-hidden="true"><span>STUDY</span><strong>1<span>M</span></strong><small>DESAFIO ITIL</small></div><span class="game-eyebrow">Seu conhecimento entra em jogo</span><h2>Dezesseis perguntas.<br>Um milhão de <em>possibilidades.</em></h2><p>Entre no palco, ouça as alternativas e confirme sua resposta. Cada acerto leva você mais longe.</p><div class="game-rules"><span><b>01</b> Questões dos 3 simulados</span><span><b>02</b> Acertou? Suba na escala</span><span><b>03</b> Errou? Encerra com metade dos pontos acumulados</span></div><div class="game-start-row"><button class="primary game-start" data-game-action="start">Entrar no jogo <span aria-hidden="true">→</span></button><span>${voiceAvailable() ? 'Narração por voz incluída' : 'Jogue por texto · voz indisponível neste navegador'}</span></div><p id="gameSetupStatus" role="status"></p><small class="game-intro-note">Você também pode parar e guardar os pontos acumulados. Sem cronômetro: pense no seu ritmo.</small></div>`;
  }

  function questionMarkup() {
    const question = state.questions[state.index];
    const answered = state.phase === 'feedback';
    const previous = state.index ? PRIZES[state.index - 1] : 0;
    const correct = answered && state.selected === question.a;
    return `<div class="game-play"><div class="game-round"><span>QUESTÃO <b>${String(state.index + 1).padStart(2, '0')}</b><small> / ${ROUND_COUNT}</small></span><span>Simulado ${question.bank + 1}</span></div><div class="game-question"><span class="game-eyebrow">Valendo ${format(PRIZES[state.index])} pontos</span><h2 id="gameQuestion" tabindex="-1">${escape(question.q)}</h2></div>${voiceControls()}<div class="game-options" role="group" aria-label="Alternativas da questão">${question.o.map((option, index) => {
      const letter = LETTERS[index];
      const status = answered ? letter === question.a ? 'is-correct' : letter === state.selected ? 'is-wrong' : '' : letter === state.selected ? 'is-selected' : '';
      return `<button id="gameOption${letter}" class="game-option ${status}" data-game-action="select" data-letter="${letter}" aria-pressed="${state.selected === letter}" ${answered ? 'disabled' : ''}><span class="game-letter">${letter}</span><span>${escape(option)}</span>${answered && letter === question.a ? '<b aria-label="Resposta correta">✓</b>' : answered && letter === state.selected ? '<b aria-label="Resposta incorreta">×</b>' : ''}</button>`;
    }).join('')}</div>${answered ? `<div class="game-feedback ${correct ? 'is-correct' : 'is-wrong'}" role="status"><strong>${correct ? 'Resposta certa. Você está no caminho!' : `A resposta correta é ${question.a}.`}</strong><p>${escape(question.explanation)}</p></div>` : ''}<div class="game-action-row">${answered ? `<button class="primary" data-game-action="next">${!correct || state.index === ROUND_COUNT - 1 ? 'Ver resultado' : 'Próxima pergunta'} →</button>` : `<button class="primary" data-game-action="confirm" ${state.selected ? '' : 'disabled'}>Confirmar resposta</button><button class="game-stop" data-game-action="stop">Parar e guardar pontos</button>`}</div>${state.stopRequested ? `<div class="game-stop-confirm" role="group" aria-label="Confirmar encerramento"><p>Encerrar agora e guardar <strong>${format(previous)} pontos</strong>?</p><button class="primary" data-game-action="finish">Sim, encerrar</button><button class="ghost" data-game-action="continue">Continuar jogando</button></div>` : ''}<div class="game-stakes"><div><span>Se errar</span><strong>${format(Math.floor(previous / 2))}</strong></div><div><span>Se parar</span><strong>${format(previous)}</strong></div><div><span>Se acertar</span><strong>${format(PRIZES[state.index])}</strong></div></div></div>`;
  }

  function resultMarkup() {
    const won = state.correct === ROUND_COUNT;
    return `<div class="game-result"><div class="game-result-symbol" aria-hidden="true">${won ? '✦' : '◆'}</div><span class="game-eyebrow">${won ? 'Você chegou ao milhão' : state.reason === 'stopped' ? 'Pontos guardados' : 'Todo desafio ensina'}</span><h2 tabindex="-1" id="gameResultTitle">${won ? 'Um milhão.<br>De conhecimento.' : 'O aprendizado<br>continua.'}</h2><div class="game-final-score">${format(state.score)}<span>pontos nesta partida</span></div>${state.historySaved ? '' : '<p class="game-history-warning" role="status">Não foi possível salvar esta pontuação no histórico deste navegador.</p>'}<p>${state.correct} ${state.correct === 1 ? 'acerto' : 'acertos'} em ${state.answered} ${state.answered === 1 ? 'pergunta respondida' : 'perguntas respondidas'}. ${won ? 'Você acertou as 16 questões. Que tal uma nova combinação?' : 'Uma nova partida traz novas perguntas dos três simulados.'}</p><div class="game-action-row"><button class="primary game-start" data-game-action="start">Jogar novamente <span aria-hidden="true">↗</span></button><button class="ghost" data-action="course-home">Voltar ao curso</button></div></div>`;
  }

  function open() {
    if (!canPlay()) return;
    close();
    historyLimit = 10;
    state = { phase: 'intro', index: 0, correct: 0 };
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function start() {
    try {
      const questions = createQuestions();
      stopSpeech();
      state = { phase: 'playing', questions, index: 0, correct: 0, selected: null, answered: 0, score: 0, stopRequested: false,
        attemptId: crypto.randomUUID(), historyKey: historyKey(), historySaved: false };
      render('#gameQuestion');
      readQuestion();
    } catch (error) {
      const status = document.querySelector('#gameSetupStatus');
      if (status) status.textContent = error.message;
    }
  }

  function handle(event) {
    const button = event.target.closest('[data-game-action]');
    if (!button || button.disabled || !state || !canPlay()) return;
    // Authentication callbacks can close the game while checking permissions.
    if (!state) return;
    const action = button.dataset.gameAction;
    if (action === 'history-more' && ['intro', 'finished'].includes(state.phase)) {
      historyLimit += 10;
      render('#gameHistoryTitle');
      return;
    }
    if (action === 'start') return start();
    if (action === 'listen') return readQuestion();
    if (action === 'mute') {
      muted = !muted;
      stopSpeech();
      render('[data-game-action="mute"]');
      if (!muted) readQuestion();
      return;
    }
    if (state.phase === 'playing') {
      if (action === 'select' && LETTERS.includes(button.dataset.letter) && button.dataset.letter.length === 1) {
        state.selected = button.dataset.letter;
        state.stopRequested = false;
        render(`#gameOption${state.selected}`);
      }
      if (action === 'confirm' && state.selected) {
        state.stopRequested = false;
        state.phase = 'feedback';
        state.answered += 1;
        const question = state.questions[state.index];
        const correct = state.selected === question.a;
        if (correct) { state.correct += 1; state.score = PRIZES[state.index]; }
        else { state.score = Math.floor(state.score / 2); state.reason = 'wrong'; }
        if (!correct || state.correct === ROUND_COUNT) recordResult(correct ? 'won' : 'wrong');
        render('[data-game-action="next"]');
        speak([correct ? 'Resposta certa!' : 'Resposta incorreta.', `A resposta correta é a alternativa ${question.a}. ${question.o[LETTERS.indexOf(question.a)]}. ${question.explanation}`]);
      }
      if (action === 'stop' || action === 'continue') {
        state.stopRequested = action === 'stop';
        render(state.stopRequested ? '[data-game-action="finish"]' : '[data-game-action="stop"]');
      }
      if (action === 'finish' && state.stopRequested) {
        stopSpeech();
        recordResult('stopped');
        state.phase = 'finished';
        render('#gameResultTitle');
      }
    } else if (state.phase === 'feedback' && action === 'next') {
      stopSpeech();
      if (state.reason === 'wrong' || state.index === ROUND_COUNT - 1) {
        state.phase = 'finished';
        render('#gameResultTitle');
      } else {
        state.index += 1;
        state.selected = null;
        state.phase = 'playing';
        render('#gameQuestion');
        readQuestion();
      }
    }
  }

  document.querySelector('#app').addEventListener('click', handle);
  window.addEventListener('pagehide', close);
  return { open, close, createQuestions };
})();
