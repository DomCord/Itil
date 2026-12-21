import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { webcrypto } from 'node:crypto';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const files = ['questions.js', 'explanations.js', 'simulado3.js', 'ai901.js', 'ai901-explanations.js', 'question-metrics.js', 'game-narrator.js', 'game.js', 'app.js'];
const sources = await Promise.all(files.map(async file => [file, await readFile(new URL(file, root), 'utf8')]));
const html = await readFile(new URL('index.html', root), 'utf8');
assert.ok(html.indexOf('question-metrics.js?') < html.indexOf('game.js?'));
function client(storage = new Map(), userId = 'metrics-test') {
  const nodes = new Map();
  const listeners = [];
  const node = selector => {
    if (!nodes.has(selector)) nodes.set(selector, { innerHTML: '', textContent: '', style: {},
      classList: { add() {}, remove() {} }, focus() {}, querySelector() { return null; },
      addEventListener(type, callback) { if (selector === '#app' && type === 'click') listeners.push(callback); } });
    return nodes.get(selector);
  };
  const context = vm.createContext({ crypto: webcrypto, URL,
    document: { querySelector: node, documentElement: { style: {} } },
    window: { addEventListener() {}, scrollTo() {}, scrollY: 0 }, requestAnimationFrame: callback => callback(),
    localStorage: { get length() { return storage.size; }, key: index => [...storage.keys()][index] ?? null,
      getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key) },
    AuthGate: { initialize() {}, isAuthenticated: () => true, canAccessCourse: () => true,
      progressKey: key => `study-user-${userId}:${key}` },
    SlidesModule: { total: 233 }, VideosModule: { modulesFor: () => [{id:'modulo-1',title:'Módulo 1',count:1}], total: 36, countFor: () => 36 }, TenableStudy: { uniqueCount: () => 260 }
  });
  const run = code => vm.runInContext(code, context);
  for (const [file, source] of sources) vm.runInContext(source, context, { filename: file });
  const metrics = run('QuestionMetrics');
  return { run, context, metrics, storage, node, stats: id => metrics.snapshot().get(id),
    click(action, letter) {
      const button = { disabled: false, dataset: { gameAction: action, letter } };
      for (const listener of listeners) listener({ target: { closest: selector => selector === '[data-game-action]' ? button : null } });
    } };
}
const plain = value => JSON.parse(JSON.stringify(value));
const first = client();
const banks = plain(first.run('SIMULADOS.slice(0, 3)'));
const questions = banks.flatMap(bank => bank.questions);
assert.equal(questions.length, 194);
assert.equal(new Set(questions.map(question => question.id)).size, 194);
assert.ok(questions.every(question => /^itil-s[123]-q\d{3}$/.test(question.id)));
const id = 'itil-s1-q001';
const otherId = 'itil-s1-q002';
assert.equal(first.stats(id).score, 50);
assert.equal(first.stats(id).attempts, 0);
assert.ok(first.metrics.record({ questionId: id, attemptId: 'first', correct: false, source: 'quiz' }));
assert.equal(first.stats(id).attempts, 1);
assert.equal(first.stats(id).errors, 1);
assert.equal(first.stats(id).score, 60);
assert.equal(first.stats(id).rankingScore, 50);
assert.equal(first.stats(id).provisional, true);
assert.ok(first.metrics.record({ questionId: id, attemptId: 'first', correct: true, source: 'quiz' }));
assert.equal(first.stats(id).errors, 1, 'A mesma resposta não pode ser recontada nem ter a correção original trocada');
for (const [index, [correct, source]] of [[false, 'quiz'], [true, 'quiz'], [false, 'game'], [false, 'game']].entries()) {
  first.metrics.record({ questionId: id, attemptId: `next-${index}`, correct, source });
}
assert.equal(first.stats(id).attempts, 5);
assert.equal(first.stats(id).errors, 4);
assert.equal(first.stats(id).provisional, false);
assert.ok(Math.abs(first.stats(id).score - 100 * 6 / 9) < 1e-9);
assert.equal(first.stats(id).rankingScore, first.stats(id).score);
assert.deepEqual(plain(first.stats(id).sources), { quiz: 3, game: 2 });
assert.equal(first.stats(otherId).attempts, 0);
assert.equal(first.metrics.record({ questionId: 'ai901-1', attemptId: 'other', correct: true, source: 'quiz' }), false);
const reloaded = client(first.storage);
assert.equal(reloaded.stats(id).attempts, 5);
reloaded.run('SIMULADOS[0].questions.reverse()');
assert.equal(reloaded.stats(id).attempts, 5, 'A identidade não depende da posição no banco');
const anotherUser = client(first.storage, 'another-user');
assert.equal(anotherUser.stats(id).attempts, 0);
anotherUser.metrics.record({ questionId: id, attemptId: 'user-two', correct: true, source: 'game' });
assert.equal(anotherUser.stats(id).attempts, 1);
assert.equal(first.stats(id).attempts, 5);
first.metrics.record({ questionId: otherId, attemptId: 'tab-one', correct: true, source: 'quiz' });
reloaded.metrics.record({ questionId: otherId, attemptId: 'tab-two', correct: false, source: 'quiz' });
assert.equal(first.stats(otherId).attempts, 2, 'Gravações de abas distintas não podem substituir contadores');

// Dados de dificuldade variada: as cotas e os gabaritos sobrevivem à ordenação.
const ranked = client();
for (const [index, question] of questions.entries()) {
  const category = index % 4;
  const count = category === 0 ? 0 : category === 3 ? 1 : 5;
  for (let attempt = 0; attempt < count; attempt++) ranked.metrics.record({ questionId: question.id,
    attemptId: `seed-${attempt}`, correct: category === 1, source: 'quiz' });
}
const frozenBank = ranked.run('JSON.stringify(SIMULADOS)');
const recordCount = ranked.storage.size;
for (let attempt = 0; attempt < 20; attempt++) {
  const round = plain(ranked.run('GameModule.createQuestions()'));
  assert.equal(round.length, 16);
  assert.equal(new Set(round.map(question => question.id)).size, 16);
  assert.deepEqual([0, 1, 2].map(bank => round.filter(question => question.bank === bank).length).sort(), [5, 5, 6]);
  assert.ok(round.every((question, index) => !index || question.metrics.rankingScore >= round[index - 1].metrics.rankingScore));
  for (const question of round) {
    const original = questions.find(item => item.id === question.id);
    assert.equal(question.o['ABCD'.indexOf(question.a)], original.o['ABCD'.indexOf(original.a)]);
    if (question.metrics.attempts < 5) assert.equal(question.metrics.rankingScore, 50);
  }
}
assert.equal(ranked.storage.size, recordCount, 'Sortear e exibir não contam respostas');
assert.equal(ranked.run('JSON.stringify(SIMULADOS)'), frozenBank);

// Correção real do simulado, recarga, retomada e nova tentativa.
const quiz = client();
quiz.run('beginNewQuiz(0)');
const quizQuestionId = quiz.run('activeQuiz.questions[0].id');
const quizAttempt = quiz.run('activeQuiz.attemptId');
quiz.run('choose(activeQuiz.questions[index].a); answer(); answer(); renderQuestion();');
assert.equal(quiz.stats(quizQuestionId).attempts, 1);
assert.equal(quiz.stats(quizQuestionId).errors, 0);
const resumed = client(quiz.storage);
resumed.run('resumeQuiz(0); answer();');
assert.equal(resumed.run('activeQuiz.attemptId'), quizAttempt);
assert.equal(resumed.stats(quizQuestionId).attempts, 1);
resumed.run('goTo(1); choose([..."ABCD"].find(letter => letter !== activeQuiz.questions[index].a)); answer();');
const secondQuestionId = resumed.run('activeQuiz.questions[1].id');
assert.equal(resumed.stats(secondQuestionId).errors, 1);
resumed.run('beginNewQuiz(0)');
assert.notEqual(resumed.run('activeQuiz.attemptId'), quizAttempt);
resumed.run(`goTo(activeQuiz.questions.findIndex(question => question.id === ${JSON.stringify(quizQuestionId)})); choose(activeQuiz.questions[index].a); answer();`);
assert.equal(resumed.stats(quizQuestionId).attempts, 2);

// Um progresso legado recebe ID, sem importar respostas antigas como novas.
const legacyStorage = new Map(quiz.storage);
for (const key of legacyStorage.keys()) if (key.includes('study-itil-question-metrics-v1:')) legacyStorage.delete(key);
const progressKey = 'study-user-metrics-test:itil-quiz-progress-v1-0';
const legacyProgress = JSON.parse(legacyStorage.get(progressKey));
delete legacyProgress.attemptId;
legacyStorage.set(progressKey, JSON.stringify(legacyProgress));
const legacy = client(legacyStorage);
legacy.run('resumeQuiz(0); answer();');
assert.equal(legacy.stats(quizQuestionId).attempts, 0);
const legacyAttempt = legacy.run('activeQuiz.attemptId');
assert.ok(legacyAttempt);
const legacyAgain = client(legacyStorage);
legacyAgain.run('resumeQuiz(0)');
assert.equal(legacyAgain.run('activeQuiz.attemptId'), legacyAttempt);

const ai = client();
ai.run('beginNewQuiz(3); selections[index] = activeQuiz.questions[index].a; answer();');
assert.equal([...ai.storage.keys()].filter(key => key.includes('study-itil-question-metrics-v1:')).length, 0);

// Game: score congelado na partida, uma confirmação por resposta e gravação comum.
const game = client();
game.run('GameModule.open()'); game.click('start');
const markup = game.node('#app').innerHTML;
const escape = value => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const shown = questions.find(question => markup.includes(`>${escape(question.q)}</h2>`));
assert.ok(shown);
for (let i = 0; i < 5; i++) game.metrics.record({ questionId: shown.id, attemptId: `parallel-${i}`, correct: false, source: 'quiz' });
const choices = [...markup.matchAll(/id="gameOption([ABCD])"[\s\S]*?<span class="game-letter">[ABCD]<\/span><span>(.*?)<\/span>/g)];
const letter = choices.find(([, , option]) => option === escape(shown.o['ABCD'.indexOf(shown.a)]))[1];
game.click('select', letter);
assert.ok(game.node('#app').innerHTML.includes('Dificuldade em avaliação · 0 respostas'), 'A dificuldade da partida não pode mudar enquanto ela está em andamento');
game.click('confirm'); game.click('confirm'); game.click('listen');
assert.equal(game.stats(shown.id).attempts, 6);
assert.equal(game.stats(shown.id).errors, 5);
assert.deepEqual(plain(game.stats(shown.id).sources), { quiz: 5, game: 1 });

const failed = client();
failed.run('beginNewQuiz(0)');
failed.context.localStorage.setItem = () => { throw Error('Quota excedida'); };
failed.run('choose(activeQuiz.questions[index].a); answer();');
assert.ok(failed.node('#app').innerHTML.includes('Algumas estatísticas de respostas não puderam ser salvas'));
assert.ok(failed.run('answers[index] !== null'), 'Falhas de gravação não bloqueiam a resposta');
const corrupted = client();
const corruptedKey = `study-user-metrics-test:study-itil-question-metrics-v1:quiz:bad:${id}`;
corrupted.storage.set(corruptedKey, '{json inválido');
assert.equal(corrupted.metrics.snapshot().available, false);
assert.equal(corrupted.metrics.record({ questionId: id, attemptId: 'bad', correct: true, source: 'quiz' }), false);
assert.equal(corrupted.storage.get(corruptedKey), '{json inválido');
assert.ok(plain(corrupted.run('GameModule.createQuestions()')).every(question => question.metrics.rankingScore === 50));
console.log('Aprovado: 194 IDs permanentes, score suavizado/mínimo de amostras, ordenação 6/5/5, coleta quiz/Game, retomada sem duplicação, legado, isolamento, múltiplas abas e falhas de armazenamento.');
