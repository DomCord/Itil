import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import vm from 'node:vm';
const root = new URL('../', import.meta.url);
const read = file => readFile(new URL(file, root), 'utf8');
const manifestSource = await read('game-audio-manifest.js');
const narratorSource = await read('game-narrator.js');
const dataContext = vm.createContext({});
for (const file of ['questions.js', 'explanations.js', 'simulado3.js']) vm.runInContext(await read(file), dataContext);
vm.runInContext(manifestSource, dataContext);
const manifest = vm.runInContext('ITIL_GAME_AUDIO', dataContext);
const questions = vm.runInContext('SIMULADOS.slice(0, 3).flatMap(bank => bank.questions)', dataContext);
const plain = value => String(value).replace(/`/g, '').replace(/\s+/g, ' ').trim();
assert.equal(Object.keys(manifest.questions).length, 194);
assert.equal(manifest.rate, 1.12);
assert.equal(manifest.alternativePauseMs, 550);
assert.ok(Object.values(manifest.clips).every(text => !/bem-vindo/i.test(text)), 'A saudação não deve estar nos áudios das questões');
for (const question of questions) {
  const entry = manifest.questions[question.id];
  assert.equal(manifest.clips[entry.q], plain(question.q));
  assert.deepEqual(Array.from(entry.o, file => manifest.clips[file]), Array.from(question.o, plain));
  assert.equal(manifest.clips[entry.e], plain(question.x['ABCD'.indexOf(question.a)]));
}
let bytes = 0;
for (const file of Object.keys(manifest.clips)) {
  assert.match(file, /^[a-f0-9]{64}\.mp3$/);
  const metadata = await stat(new URL(manifest.basePath + file, root));
  assert.ok(metadata.size > 1024 && metadata.size < 100 * 1024 * 1024, `Arquivo inválido: ${file}`);
  bytes += metadata.size;
}
const html = await read('index.html');
assert.ok(html.indexOf('game-audio-manifest.js?') < html.indexOf('game-narrator.js?'));
assert.ok(html.indexOf('game-narrator.js?') < html.indexOf('game.js?'));

function client({ audio = true, speech = true, rejection = null } = {}) {
  const players = [];
  const played = [];
  const spoken = [];
  const timers = new Map();
  const delays = [];
  const statuses = [];
  let timerId = 0;
  class Audio {
    constructor() { players.push(this); this.paused = true; }
    play() { this.paused = false; played.push(this.src); return rejection ? Promise.reject(Object.assign(new Error('Falha simulada'), { name: rejection })) : Promise.resolve(); }
    pause() { this.paused = true; }
    removeAttribute() { this.src = ''; }
    load() {}
  }
  const context = vm.createContext({ window: {
    ...(audio ? { Audio } : {}),
    ...(speech ? { speechSynthesis: { cancel() {}, getVoices: () => [{ name: 'Microsoft Daniel', lang: 'pt-BR' }], speak: value => spoken.push(value) },
      SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } } } : {}) },
    setTimeout(callback, delay) { const id = ++timerId; timers.set(id, callback); delays.push(delay); return id; },
    clearTimeout(id) { timers.delete(id); }
  });
  vm.runInContext(manifestSource, context);
  vm.runInContext(narratorSource, context);
  const narrator = vm.runInContext('GameNarrator', context);
  return { narrator, players, played, spoken, timers, delays, statuses,
    play: parts => narrator.play(parts, value => statuses.push(value)),
    flush() { const pending = [...timers.values()]; timers.clear(); pending.forEach(callback => callback()); } };
}

const original = questions[0];
const order = [2, 0, 3, 1];
const question = { ...original, o: order.map(index => original.o[index]), optionOrder: order,
  a: 'ABCD'[order.indexOf('ABCD'.indexOf(original.a))], explanation: original.x['ABCD'.indexOf(original.a)] };
const recorded = client();
const parts = recorded.narrator.questionParts(question);
assert.equal(parts.length, 10);
assert.equal(parts[0].text, plain(question.q), 'A leitura começa diretamente pelo enunciado');
assert.equal(parts[0].url, manifest.basePath + manifest.questions[question.id].q);
assert.ok(!parts.some(part => /^Questão \d+ de \d+\./.test(part.text)));
for (let index = 0; index < 4; index++) {
  assert.equal(parts[1 + index * 2].text, `Alternativa ${'ABCD'[index]}`);
  assert.equal(parts[1 + index * 2].pauseAfterMs, 550);
  assert.equal(parts[2 + index * 2].text, question.o[index]);
  assert.equal(parts[2 + index * 2].url, manifest.basePath + manifest.questions[question.id].o[order[index]]);
}
assert.ok(parts.every(part => part.url));
recorded.play(parts);
for (let index = 0; index < parts.length; index++) {
  assert.equal(recorded.played.at(-1), parts[index].url);
  recorded.players.at(-1).onended();
}
assert.equal(recorded.players.length, 1, 'Reutiliza o mesmo elemento para preservar a permissão de reprodução');
assert.equal(recorded.spoken.length, 0);
assert.equal(recorded.timers.size, 0, 'O MP3 já contém a pausa, que não deve ser duplicada');
assert.equal(recorded.statuses.at(-1), 'Leitura concluída');

for (const correct of [true, false]) {
  const feedback = recorded.narrator.answerParts(question, correct);
  assert.equal(feedback[2].text, `Alternativa ${question.a}`);
  assert.equal(feedback[3].text, original.o['ABCD'.indexOf(original.a)]);
  assert.equal(feedback[4].text, plain(question.explanation));
  assert.ok(feedback.every(part => part.url), 'A correção deve acompanhar a letra embaralhada');
}
const modified = recorded.narrator.questionParts({ ...question, q: question.q + ' Texto atualizado.' });
assert.equal(modified[0].url, undefined, 'Um enunciado editado não pode reproduzir gravação antiga');
recorded.play(parts);
const obsoletePlayer = recorded.players.at(-1);
const obsoleteEnd = obsoletePlayer.onended;
recorded.narrator.stop();
const playedBeforeStale = recorded.played.length;
obsoleteEnd();
assert.equal(recorded.played.length, playedBeforeStale);
assert.equal(obsoletePlayer.paused, true);
assert.equal(recorded.narrator.isSpeaking(), false);

const fallback = client({ rejection: 'NotSupportedError' });
fallback.play(parts);
fallback.players[0].onerror();
await Promise.resolve();
assert.equal(fallback.spoken.length, 1, 'Erro de mídia e rejeição da mesma reprodução não duplicam a leitura');
assert.equal(fallback.spoken[0].text, parts[0].text);
assert.equal(fallback.spoken[0].rate, 1.12);
fallback.narrator.stop();

const browser = client({ audio: false });
browser.play(parts.slice(1, 3));
assert.equal(browser.spoken.length, 1);
browser.spoken[0].onend();
assert.equal(browser.spoken.length, 1, 'A resposta aguarda a pausa após a letra');
assert.equal(browser.delays[0], 550);
browser.flush();
assert.equal(browser.spoken[1].text, question.o[0]);
browser.spoken[1].onend();
assert.equal(browser.narrator.isSpeaking(), false);
browser.play(parts.slice(1, 3)); browser.spoken.at(-1).onend();
browser.narrator.stop(); browser.flush();
assert.equal(browser.timers.size, 0, 'Sair ou silenciar cancela a pausa pendente');

const denied = client({ rejection: 'NotAllowedError' });
denied.play(parts);
await Promise.resolve();
assert.match(denied.statuses.at(-1), /Toque em Ouvir novamente/);
assert.equal(denied.narrator.isSpeaking(), false);
assert.equal(denied.played.length, 1);
const unavailable = client({ speech: false });
unavailable.play(parts); unavailable.players[0].onerror();
assert.equal(unavailable.narrator.isSpeaking(), false);
assert.match(unavailable.statuses.at(-1), /Áudio indisponível/);
assert.equal(client({ speech: false }).narrator.available(), true, 'MP3 funciona sem síntese do navegador');
assert.equal(client({ audio: false, speech: false }).narrator.available(), false);
console.log(`Aprovado: 194 questões, ${Object.keys(manifest.clips).length} MP3 (${(bytes / 1048576).toFixed(1)} MiB), embaralhamento, correção, pausas, fallback, cancelamento e bloqueio de autoplay.`);
