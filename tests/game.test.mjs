import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { webcrypto } from 'node:crypto';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = file => readFile(new URL(file, root), 'utf8');
const html = await read('index.html');
assert.ok(html.includes('game.css'));
assert.ok(html.indexOf('game.js?') < html.indexOf('app.js?'));
function client(withVoice = true) {
  const nodes = new Map();
  const events = new Map();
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
    document: { querySelector: node, documentElement: { style: {} } },
    window: { scrollY: 0, scrollTo() {}, addEventListener() {},
      ...(withVoice ? { speechSynthesis: speech, SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } } } : {}) },
    requestAnimationFrame: fn => fn(),
    AuthGate: { initialize(home, end) { onSessionEnd = end; }, isAuthenticated: () => allowed, canAccessCourse: () => allowed },
    SlidesModule: { total: 233 }, VideosModule: { total: 36, countFor: () => 36 }, TenableStudy: { uniqueCount: () => 260 },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} }
  });
  const run = code => vm.runInContext(code, context);
  return { node, speech, run, context, setAllowed: value => { allowed = value; }, endSession: () => onSessionEnd(),
    click(action, letter) {
      const button = { disabled: false, dataset: { gameAction: action, letter } };
      for (const listener of events.get('#app:click') || []) listener({ target: { closest: selector => selector === '[data-game-action]' ? button : null } });
    } };
}
const escape = value => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
async function load(withVoice = true) {
  const instance = client(withVoice);
  for (const file of ['questions.js', 'explanations.js', 'simulado3.js', 'game.js', 'app.js']) instance.run(await read(file));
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
for (let i = 0; i < 5; i++) { const utterance = game.speech.calls.at(-1); reading.push(utterance.text); utterance.onend(); }
assert.ok(reading[0].startsWith('Questão 1 de 16.'));
assert.deepEqual(reading.slice(1).map(text => text.slice(0, 14)), ['Alternativa A.', 'Alternativa B.', 'Alternativa C.', 'Alternativa D.']);
game.click('confirm');
assert.ok(!game.node('#app').innerHTML.includes('game-feedback'), 'Confirmar sem seleção não responde');
for (let index = 0; index < 16; index++) {
  assert.ok(game.node('#app').innerHTML.includes(`Valendo ${expectedPrizes[index].toLocaleString('pt-BR')} pontos`), `Valor incorreto na pergunta ${index + 1}`);
  assert.ok(game.node('#app').innerHTML.includes('<small> / 16</small>'));
  const letter = correctLetter(game);
  game.click('select', letter);
  game.click('confirm');
  assert.ok(game.node('#app').innerHTML.includes('Resposta certa.'));
  const answered = game.node('#app').innerHTML;
  game.click('confirm');
  assert.equal(game.node('#app').innerHTML, answered, 'Duplo clique não pode somar pontos novamente');
  game.click('next');
  if (index < 15) assert.ok(!game.node('#app').innerHTML.includes('Você chegou ao milhão'), 'A vitória só pode ocorrer após a 16ª pergunta');
}
assert.ok(game.node('#app').innerHTML.includes('Você chegou ao milhão'));
assert.ok(game.node('#app').innerHTML.includes('16 acertos em 16 perguntas respondidas'));
assert.ok(game.node('#app').innerHTML.includes('1.000.000'));
game.click('start');
game.click('select', correctLetter(game)); game.click('confirm'); game.click('next');
game.click('select', 'ABCD'.split('').find(letter => letter !== correctLetter(game)));
game.click('confirm'); game.click('next');
assert.ok(game.node('#app').innerHTML.includes('500<span>pontos nesta partida'));
game.click('start'); game.click('select', correctLetter(game)); game.click('confirm'); game.click('next');
game.click('stop'); game.click('continue');
assert.ok(!game.node('#app').innerHTML.includes('Confirmar encerramento'));
game.click('stop'); game.click('finish');
assert.ok(game.node('#app').innerHTML.includes('Pontos guardados'));
assert.ok(game.node('#app').innerHTML.includes('1.000<span>pontos nesta partida'));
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
const textOnly = await load(false);
textOnly.run('GameModule.open()'); textOnly.click('start');
assert.ok(textOnly.node('#app').innerHTML.includes('Este navegador não oferece narração'));
textOnly.click('select', correctLetter(textOnly)); textOnly.click('confirm');
assert.ok(textOnly.node('#app').innerHTML.includes('Resposta certa.'));
console.log('Aprovado: game exclusivo ITIL, 16 perguntas dos 3 simulados, sorteio/gabaritos, milhão, erro, parada, voz/repetição/cancelamento, permissões e ausência de voz.');
