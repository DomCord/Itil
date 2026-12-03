/* Narração do Game: MP3 locais e leitura pelo navegador quando necessário. */
const GameNarrator = (() => {
  const LETTERS = 'ABCD';
  const plain = value => String(value).replace(/`/g, '').replace(/\s+/g, ' ').trim();
  const manifest = () => typeof ITIL_GAME_AUDIO !== 'undefined' ? ITIL_GAME_AUDIO : null;
  const hasAudio = () => typeof window.Audio === 'function' && Boolean(manifest());
  const hasSpeech = () => Boolean(window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function');
  let version = 0;
  let player = null;
  let timer = null;
  let utterance = null;
  let active = false;
  let message = '';

  function part(file, text, pauseAfterMs = 0) {
    const spoken = plain(text);
    const data = manifest();
    const valid = typeof file === 'string' && /^[a-f0-9]{64}\.mp3$/.test(file) && data?.clips[file] === spoken;
    return { text: spoken, ...(valid ? { url: `${data.basePath}${file}` } : {}), pauseAfterMs };
  }

  function questionParts(question, round, prize, total = 16) {
    const data = manifest();
    const entry = data?.questions[question.id];
    return [part(data?.rounds[round - 1], `Questão ${round} de ${total}. Valendo ${prize.toLocaleString('pt-BR')} pontos.`),
      part(entry?.q, question.q),
      ...question.o.flatMap((option, index) => [part(data?.letters[LETTERS[index]], `Alternativa ${LETTERS[index]}`, 550),
        part(entry?.o[question.optionOrder?.[index] ?? index], option)]),
      part(data?.cues.choose, 'Qual é a sua resposta?')];
  }

  function answerParts(question, correct) {
    const data = manifest();
    const index = LETTERS.indexOf(question.a);
    const entry = data?.questions[question.id];
    return [part(correct ? data?.cues.correct : data?.cues.wrong, correct ? 'Resposta certa!' : 'Resposta incorreta.'),
      part(data?.cues.answer, 'A resposta correta é a'),
      part(data?.letters[question.a], `Alternativa ${question.a}`, 550),
      part(entry?.o[question.optionOrder?.[index] ?? index], question.o[index]), part(entry?.e, question.explanation)];
  }

  function stop() {
    version += 1;
    active = false;
    if (timer !== null) { clearTimeout(timer); timer = null; }
    if (player) {
      player.onended = null; player.onerror = null;
      player.pause(); player.removeAttribute('src'); player.load(); player.remove?.(); player = null;
    }
    if (hasSpeech()) window.speechSynthesis.cancel();
    utterance = null;
    message = '';
  }

  function play(parts, onStatus) {
    stop();
    const token = version;
    const queue = parts.filter(item => item.text);
    const notify = text => { if (token === version) { message = text; onStatus(text); } };
    let index = 0;
    active = true;

    const fail = text => { active = false; utterance = null; notify(text); };
    const next = () => {
      if (token !== version) return;
      if (index === queue.length) { active = false; utterance = null; notify('Leitura concluída'); return; }
      const item = queue[index++];
      let settled = false;
      let fallbackStarted = false;
      const advance = (delay = 0) => {
        if (token !== version || settled) return;
        settled = true;
        if (delay) timer = setTimeout(() => { timer = null; next(); }, delay);
        else next();
      };
      const fallback = () => {
        if (token !== version || settled || fallbackStarted) return;
        fallbackStarted = true;
        if (player) { player.onended = null; player.onerror = null; player.pause(); }
        if (!hasSpeech()) { fail('Áudio indisponível. Tente Ouvir novamente.'); return; }
        try {
          utterance = new window.SpeechSynthesisUtterance(item.text);
          utterance.lang = 'pt-BR'; utterance.rate = 1.12;
          const voices = window.speechSynthesis.getVoices();
          const voice = voices.find(candidate => /^pt[-_]BR$/i.test(candidate.lang) && /Daniel/i.test(candidate.name))
            || voices.find(candidate => /^pt[-_]BR$/i.test(candidate.lang)) || voices.find(candidate => /^pt\b/i.test(candidate.lang));
          if (voice) utterance.voice = voice;
          utterance.onend = () => advance(item.pauseAfterMs);
          utterance.onerror = event => {
            if (token === version && !['canceled', 'interrupted'].includes(event.error)) {
              settled = true; fail('A voz não iniciou. Tente Ouvir novamente.');
            }
          };
          notify('Voz do navegador lendo…');
          window.speechSynthesis.speak(utterance);
        } catch { fail('Voz indisponível neste momento. Você pode continuar lendo.'); }
      };

      if (item.url && hasAudio()) {
        try {
          if (!player) {
            player = new window.Audio(); player.preload = 'none';
            if (typeof document !== 'undefined' && document.body?.append) {
              player.hidden = true;
              player.setAttribute('data-game-narrator', '');
              document.body.append(player);
            }
          }
          player.onended = () => advance(); // A pausa da letra já está no arquivo MP3.
          player.onerror = fallback;
          player.src = item.url;
          notify('Daniel lendo…');
          const pending = player.play();
          pending?.catch(error => {
            if (token !== version || settled) return;
            if (error.name === 'NotAllowedError') { settled = true; fail('Toque em Ouvir novamente para iniciar o áudio.'); }
            else fallback();
          });
        } catch { fallback(); }
      } else fallback();
    };
    next();
  }

  return { available: () => hasAudio() || hasSpeech(),
    defaultLabel: () => hasAudio() ? 'Daniel · Voz masculina · Português (Brasil)' : 'Voz do navegador · Português (Brasil)',
    isSpeaking: () => active, status: () => message, stop, play, questionParts, answerParts };
})();
