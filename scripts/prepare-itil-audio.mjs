import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const context = vm.createContext({});
for (const file of ['questions.js', 'explanations.js', 'simulado3.js']) {
  vm.runInContext(await readFile(path.join(root, file), 'utf8'), context, { filename: file });
}
const banks = vm.runInContext('SIMULADOS.slice(0, 3)', context);
const prizes = [1000, 2000, 3000, 4000, 5000, 10000, 20000, 30000, 40000, 50000, 100000, 200000, 300000, 400000, 500000, 1000000];
const text = value => String(value).replace(/`/g, '').replace(/\s+/g, ' ').trim();
const xml = value => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[char]));
const jobs = new Map();
const manifest = { version: 1, voice: 'Microsoft Daniel', language: 'pt-BR', rate: 1.12, alternativePauseMs: 300,
  basePath: 'assets/audio/itil/', rounds: [], letters: {}, cues: {}, questions: {}, clips: {} };

function clip(value, letter = '') {
  const spoken = text(value);
  const aliases = { A: 'á', B: 'bê', C: 'cê', D: 'dê' };
  const body = letter
    ? `Alternativa <sub alias="${aliases[letter]}">${letter}</sub><break time="${manifest.alternativePauseMs}ms"/>`
    : `${xml(spoken)}<break time="300ms"/>`;
  const ssml = `<speak version="1.0" xml:lang="pt-BR" xmlns="http://www.w3.org/2001/10/synthesis"><voice name="Microsoft Daniel"><prosody rate="+12%"><s>${body}</s></prosody></voice></speak>`;
  const file = `${createHash('sha256').update(ssml).digest('hex')}.mp3`;
  jobs.set(file, { file, text: spoken, ssml });
  manifest.clips[file] = spoken;
  return file;
}

manifest.rounds = prizes.map((prize, index) => clip(`Questão ${index + 1} de 16. Valendo ${prize.toLocaleString('pt-BR')} pontos.`));
for (const letter of 'ABCD') manifest.letters[letter] = clip(`Alternativa ${letter}`, letter);
for (const [name, spoken] of Object.entries({ correct: 'Resposta certa!', wrong: 'Resposta incorreta.',
  answer: 'A resposta correta é a', choose: 'Qual é a sua resposta?' })) manifest.cues[name] = clip(spoken);

for (const bank of banks) {
  for (const question of bank.questions) {
    if (!/^itil-s[123]-q\d{3}$/.test(question.id) || manifest.questions[question.id]) throw new Error(`ID inválido: ${question.id}`);
    const explanation = question.x?.['ABCD'.indexOf(question.a)];
    if (!explanation) throw new Error(`Explicação explícita ausente: ${question.id}`);
    manifest.questions[question.id] = { q: clip(question.q), o: question.o.map(option => clip(option)), e: clip(explanation) };
  }
}
if (Object.keys(manifest.questions).length !== 194) throw new Error('O banco deve conter as 194 questões ITIL.');
await mkdir(path.join(root, '.qa'), { recursive: true });
await mkdir(path.join(root, manifest.basePath), { recursive: true });
await writeFile(path.join(root, '.qa/itil-audio-jobs.json'), JSON.stringify({ manifest, jobs: [...jobs.values()] }, null, 2));
console.log(`${Object.keys(manifest.questions).length} questões; ${jobs.size} clipes únicos; ${[...jobs.values()].reduce((total, job) => total + job.text.length, 0)} caracteres.`);
