import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { webcrypto } from 'node:crypto';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = file => readFile(new URL(file, root), 'utf8');
const html = await read('index.html');
assert.ok(html.includes('game.css'));
assert.ok(html.indexOf('game.js?') < html.indexOf('app.js?'));
function client(withVoice = true, storage = new Map(), userId = 'qa-game') {
  const nodes = new Map();
  const events = new Map();
  const timers = new Map();
  let timerId = 0;
  let allowed = true;
  let onSessionEnd;
  const node = selector => {
    if (!nodes.has(selector)) nodes.set(selector, {
      innerHTML: '', textContent: '', classList: { add() {}, remove() {} }, style: { setProperty() {} },
      focus() {}, querySelector() { return null; },
      addEventListener(type, listener) { const key = `${selector}:${type}`; events.set(key, [...events.get(key) || [], listener]); }
    });
    return nodes.get(selector);
  };
  const speech = { calls: [], cancellations: 0, cancel() { this.cancellations++; },
    getVoices: () => [{ lang: 'en-US' }, { lang: 'pt-BR', name: 'Voz de teste' }],
    speak(utterance) { this.calls.push(utterance); } };
  const context = vm.createContext({ crypto: webcrypto, URL,
    setTimeout(callback) { const id = ++timerId; timers.set(id, callback); return id; },
    clearTimeout(id) { timers.delete(id); },
    document: { querySelector: node, documentElement: { style: {} } },
    window: { scrollY: 0, scrollTo() {}, addEventListener() {},
      ...(withVoice ? { speechSynthesis: speech, SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } } } : {}) },
    requestAnimationFrame: fn => fn(),
    AuthGate: { initialize(home, end) { onSessionEnd = end; }, isAuthenticated: () => allowed, canAccessCourse: () => allowed,
      progressKey: key => `study-user-${userId}:${key}` },
    SlidesModule: { total: 233 }, VideosModule: { modulesFor: () => [{id:'modulo-1',title:'Módulo 1',count:1}], total: 36, countFor: () => 36 }, TenableStudy: { uniqueCount: () => 260 },
    localStorage: { get length() { return storage.size; }, key: index => [...storage.keys()][index] ?? null,
      getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key) }
  });
  const run = code => vm.runInContext(code, context);
  return { node, speech, run, context, storage,
    flushTimers() { const pending = [...timers.values()]; timers.clear(); pending.forEach(callback => callback()); },
    historyKey: `study-user-${userId}:study-itil-game-history-v1`,
    history: () => JSON.parse(storage.get(`study-user-${userId}:study-itil-game-history-v1`) || '[]'),
    setAllowed: value => { allowed = value; }, endSession: () => onSessionEnd(),
    click(action, letter) {
      const button = { disabled: false, dataset: { gameAction: action, letter } };
      for (const listener of events.get('#app:click') || []) listener({ target: { closest: selector => selector === '[data-game-action]' ? button : null } });
    } };
}
const escape = value => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
async function load(withVoice = true, storage = new Map(), userId = 'qa-game') {
  const instance = client(withVoice, storage, userId);
  for (const file of ['questions.js', 'explanations.js', 'simulado3.js', 'question-metrics.js', 'game-narrator.js', 'game.js', 'app.js']) instance.run(await read(file));
  return instance;
}
const game = await load();
const original = game.run('JSON.stringify(SIMULADOS)');
const source = JSON.parse(original);
const questionsSeen = new Set();
for (let attempt = 0; attempt < 30; attempt++) {
  const questions = JSON.parse(game.run('JSON.stringify(GameModule.createQuestions())'));
  assert.equal(questions.length, 16);
  assert.equal(new Set(questions.map(question => question.q)).size, 16);
  assert.deepEqual([0, 1, 2].map(bank => questions.filter(question => question.bank === bank).length).sort(), [5, 5, 6]);
  for (const question of questions) {
    questionsSeen.add(question.q);
    const originalQuestion = source[question.bank].questions.find(item => item.q === question.q);
    assert.equal(question.o['ABCD'.indexOf(question.a)], originalQuestion.o['ABCD'.indexOf(originalQuestion.a)]);
    assert.deepEqual(question.o, question.optionOrder.map(index => originalQuestion.o[index]));
    assert.ok(question.explanation.length > 0);
  }
}
assert.ok(questionsSeen.size > 50, 'Novas partidas devem variar o sorteio');
assert.equal(game.run('JSON.stringify(SIMULADOS)'), original, 'O banco e os simulados não podem ser alterados');
game.run('courseHome("itil")');
assert.ok(game.node('#app').innerHTML.includes('data-action="game"'));
for (const course of ['ai901', 'tenable', 'tenable-sc']) {
  game.run(`courseHome(${JSON.stringify(course)})`);
  assert.ok(!game.node('#app').innerHTML.includes('data-action="game"'));
}
const correctLetter = instance => {
  const markup = instance.node('#app').innerHTML;
  const question = source.flatMap(sim => sim.questions).find(item => markup.includes(`>${escape(item.q)}</h2>`));
  assert.ok(question);
  const correct = escape(question.o['ABCD'.indexOf(question.a)]);
  const choices = [...markup.matchAll(/id="gameOption([ABCD])"[\s\S]*?<span class="game-letter">[ABCD]<\/span><span>(.*?)<\/span>/g)];
  return choices.find(([, , option]) => option === correct)[1];
};
game.run('GameModule.open()');
assert.ok(game.node('#app').innerHTML.includes('Histórico de pontuações'));
assert.ok(game.node('#app').innerHTML.includes('Seu histórico começa na próxima partida concluída'));
game.click('start');
const expectedPrizes = [1000, 2000, 3000, 4000, 5000, 10000, 20000, 30000, 40000, 50000, 100000, 200000, 300000, 400000, 500000, 1000000];
const ladder = game.node('#app').innerHTML.match(/<ol reversed>([\s\S]*?)<\/ol>/)[1];
assert.deepEqual([...ladder.matchAll(/<strong>([\d.]+)<\/strong>/g)].map(([, value]) => Number(value.replaceAll('.', ''))).reverse(), expectedPrizes);
assert.ok(game.node('#app').innerHTML.includes('<span>Se parar</span><strong>0</strong>'), 'A partida deve começar em zero pontos');
assert.equal(game.speech.calls.at(-1).lang, 'pt-BR');
assert.equal(game.speech.calls.at(-1).voice.name, 'Voz de teste');
const obsoleteUtterance = game.speech.calls.at(-1);
game.click('listen');
const countAfterReplay = game.speech.calls.length;
obsoleteUtterance.onend();
assert.equal(game.speech.calls.length, countAfterReplay, 'A fila antiga deve ser cancelada ao repetir');
const reading = [];
for (let i = 0; i < 10; i++) { const utterance = game.speech.calls.at(-1); reading.push(utterance.text); utterance.onend(); game.flushTimers(); }
assert.ok(source.flatMap(sim => sim.questions).some(question => question.q === reading[0]), 'O primeiro trecho deve ser o enunciado, sem anúncio da rodada ou pontuação');
assert.deepEqual([1, 3, 5, 7].map(index => reading[index]), ['Alternativa A', 'Alternativa B', 'Alternativa C', 'Alternativa D']);
assert.equal(reading.at(-1), 'Qual é a sua resposta?');
assert.equal(game.speech.calls.at(-1).rate, 1.12);
assert.ok(!game.node('#app').innerHTML.includes('data-game-action="listen-answer"'), 'A explicação só fica disponível após confirmar');
const callsBeforePrematureExplanation = game.speech.calls.length;
game.click('listen-answer');
assert.equal(game.speech.calls.length, callsBeforePrematureExplanation);
game.click('confirm');
assert.ok(!game.node('#app').innerHTML.includes('game-feedback'), 'Confirmar sem seleção não responde');
for (let index = 0; index < 16; index++) {
  assert.ok(game.node('#app').innerHTML.includes(`Valendo ${expectedPrizes[index].toLocaleString('pt-BR')} pontos`), `Valor incorreto na pergunta ${index + 1}`);
  assert.ok(game.node('#app').innerHTML.includes('<small> / 16</small>'));
  const letter = correctLetter(game);
  if (index === 0) game.click('listen');
  const questionUtterance = game.speech.calls.at(-1);
  const callsBeforeConfirm = game.speech.calls.length;
  game.click('select', letter);
  game.click('confirm');
  assert.equal(game.speech.calls.length, callsBeforeConfirm, 'Confirmar não inicia leitura da resposta ou explicação');
  assert.equal(game.run('GameNarrator.isSpeaking()'), false, 'Confirmar interrompe a leitura da pergunta');
  assert.ok(game.node('#app').innerHTML.includes('aria-label="Ouvir resposta correta e explicação"'));
  if (index === 0) {
    questionUtterance.onend();
    assert.equal(game.speech.calls.length, callsBeforeConfirm, 'O áudio interrompido não pode continuar após confirmar');
    const storedBeforeListening = JSON.stringify([...game.storage]);
    game.click('listen-answer');
    assert.equal(game.speech.calls.length, callsBeforeConfirm + 1);
    assert.equal(game.speech.calls.at(-1).text, 'Resposta certa!');
    assert.equal(JSON.stringify([...game.storage]), storedBeforeListening, 'Ouvir a explicação não altera métricas nem pontuação');
  }
  assert.ok(game.node('#app').innerHTML.includes('Resposta certa.'));
  assert.equal(game.history().length, index === 15 ? 1 : 0, 'A vitória é salva no 16º acerto, antes de abrir o resultado');
  const answered = game.node('#app').innerHTML;
  game.click('confirm');
  assert.equal(game.node('#app').innerHTML, answered, 'Duplo clique não pode somar pontos novamente');
  game.click('next');
  if (index < 15) assert.ok(!game.node('#app').innerHTML.includes('Você chegou ao milhão'), 'A vitória só pode ocorrer após a 16ª pergunta');
}
assert.ok(game.node('#app').innerHTML.includes('Você chegou ao milhão'));
assert.ok(game.node('#app').innerHTML.includes('16 acertos em 16 perguntas respondidas'));
assert.ok(game.node('#app').innerHTML.includes('1.000.000'));
assert.equal(game.history().length, 1);
assert.equal(game.history()[0].score, 1000000);
assert.equal(game.history()[0].reason, 'won');
assert.equal(game.history()[0].correct, 16);
assert.equal(game.history()[0].answered, 16);
assert.ok(Number.isFinite(Date.parse(game.history()[0].completedAt)));
game.click('next');
assert.equal(game.history().length, 1, 'Reabrir o resultado não pode duplicar a pontuação');
game.click('start');
game.click('select', correctLetter(game)); game.click('confirm'); game.click('next');
game.click('select', 'ABCD'.split('').find(letter => letter !== correctLetter(game)));
const callsBeforeWrong = game.speech.calls.length;
game.click('confirm');
assert.equal(game.speech.calls.length, callsBeforeWrong, 'O erro também mantém a explicação silenciosa');
game.click('listen-answer');
assert.equal(game.speech.calls.at(-1).text, 'Resposta incorreta.');
game.click('next');
assert.ok(game.node('#app').innerHTML.includes('500<span>pontos nesta partida'));
assert.equal(game.history().length, 2);
assert.equal(game.history()[0].score, 500);
assert.equal(game.history()[0].reason, 'wrong');
game.click('start'); game.click('select', correctLetter(game)); game.click('confirm'); game.click('next');
game.click('stop'); game.click('continue');
assert.ok(!game.node('#app').innerHTML.includes('Confirmar encerramento'));
game.click('stop'); game.click('finish');
assert.ok(game.node('#app').innerHTML.includes('Pontos guardados'));
assert.ok(game.node('#app').innerHTML.includes('1.000<span>pontos nesta partida'));
assert.equal(game.history().length, 3);
assert.equal(game.history()[0].reason, 'stopped');
assert.equal(game.history()[0].score, 1000);
game.click('start');
const speaking = game.speech.calls.at(-1);
game.run('courseHome("itil")');
const beforeStaleCallback = game.speech.calls.length;
speaking.onend();
assert.equal(game.speech.calls.length, beforeStaleCallback, 'Sair cancela callbacks de áudio');
game.run('GameModule.open()'); game.click('start');
game.endSession();
const afterLogout = game.node('#app').innerHTML;
game.click('select', 'A');
assert.equal(game.node('#app').innerHTML, afterLogout);
game.setAllowed(false);
game.run('GameModule.open()');
assert.equal(game.node('#app').innerHTML, afterLogout, 'Sem ITIL não pode abrir o game');
assert.equal(game.history().length, 3, 'Abandonar a partida ou encerrar a sessão não registra resultado');
const reloaded = await load(false, game.storage);
reloaded.run('GameModule.open()');
assert.equal(reloaded.history().length, 3);
assert.ok(reloaded.node('#app').innerHTML.includes('1.000.000'));
assert.ok(reloaded.node('#app').innerHTML.includes('500<small>pontos'));
const anotherUser = await load(false, game.storage, 'outro-usuario');
anotherUser.run('GameModule.open()');
assert.ok(anotherUser.node('#app').innerHTML.includes('Seu histórico começa na próxima partida concluída'));
anotherUser.click('start'); anotherUser.click('stop'); anotherUser.click('finish');
assert.equal(anotherUser.history().length, 1);
assert.equal(anotherUser.history()[0].score, 0, 'Parar antes de responder registra zero pontos');
assert.equal(game.history().length, 3, 'O resultado de outra conta não pode alterar o histórico anterior');

const many = await load(false);
const entries = Array.from({ length: 15 }, (_, index) => ({ id: `attempt-${index}`,
  completedAt: new Date(Date.UTC(2026, 11, 3, 15, 20 + index)).toISOString(), score: 1000,
  correct: 1, answered: 1, reason: 'stopped' }));
many.storage.set(many.historyKey, JSON.stringify([...entries, { score: -1 }]));
many.run('GameModule.open()');
assert.equal((many.node('#app').innerHTML.match(/<time /g) || []).length, 10);
assert.ok(many.node('#app').innerHTML.includes('Mostrar mais partidas (5)'));
assert.ok(many.node('#app').innerHTML.includes('03/12/2026, 12:34'), 'A data deve ser exibida no horário de Brasília');
assert.ok(many.node('#app').innerHTML.indexOf(entries[14].completedAt) < many.node('#app').innerHTML.indexOf(entries[13].completedAt), 'As mais recentes aparecem primeiro');
many.click('history-more');
assert.equal((many.node('#app').innerHTML.match(/<time /g) || []).length, 15);

const corrupted = await load(false);
corrupted.storage.set(corrupted.historyKey, '{json inválido');
corrupted.run('GameModule.open()');
assert.ok(corrupted.node('#app').innerHTML.includes('Não foi possível carregar o histórico'));
corrupted.click('start'); corrupted.click('stop'); corrupted.click('finish');
assert.equal(corrupted.storage.get(corrupted.historyKey), '{json inválido', 'Dados ilegíveis não podem ser sobrescritos');
assert.ok(corrupted.node('#app').innerHTML.includes('Não foi possível salvar esta pontuação'));
const full = await load(false);
full.run('GameModule.open()'); full.click('start');
full.context.localStorage.setItem = () => { throw new Error('Quota excedida'); };
full.click('stop'); full.click('finish');
assert.ok(full.node('#app').innerHTML.includes('Não foi possível salvar esta pontuação'));
assert.ok(full.node('#app').innerHTML.includes('Pontos guardados'), 'Uma falha de armazenamento não impede o resultado');
const textOnly = await load(false);
textOnly.run('GameModule.open()'); textOnly.click('start');
assert.ok(textOnly.node('#app').innerHTML.includes('Este navegador não oferece narração'));
textOnly.click('select', correctLetter(textOnly)); textOnly.click('confirm');
assert.ok(textOnly.node('#app').innerHTML.includes('Resposta certa.'));
assert.match(textOnly.node('#app').innerHTML, /data-game-action="listen-answer"[^>]*disabled/);

const optionalExplanation = await load();
optionalExplanation.run('GameModule.open()'); optionalExplanation.click('start'); optionalExplanation.click('mute');
optionalExplanation.click('select', correctLetter(optionalExplanation)); optionalExplanation.click('confirm');
assert.match(optionalExplanation.node('#app').innerHTML, /data-game-action="listen-answer"[^>]*disabled/);
const callsBeforeUnmute = optionalExplanation.speech.calls.length;
optionalExplanation.click('mute');
assert.equal(optionalExplanation.speech.calls.length, callsBeforeUnmute, 'Ativar voz na correção aguarda o clique no ícone');
assert.ok(!/data-game-action="listen-answer"[^>]*disabled/.test(optionalExplanation.node('#app').innerHTML));
optionalExplanation.click('listen-answer');
assert.equal(optionalExplanation.speech.calls.length, callsBeforeUnmute + 1);
optionalExplanation.click('mute');
assert.equal(optionalExplanation.run('GameNarrator.isSpeaking()'), false);
console.log('Aprovado: game ITIL com 16 perguntas, pontuação/voz, histórico de vitória/erro/parada, datas Brasília, recarga, isolamento por usuário, sem duplicação, paginação e falhas de armazenamento.');
