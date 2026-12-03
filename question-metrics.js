/* Uma chave por resposta evita perder contagens quando duas abas gravam juntas. */
const QuestionMetrics = (() => {
  const STORAGE_KEY = 'study-itil-question-metrics-v1:';
  const knownIds = new Set(SIMULADOS.filter(sim => !sim.course || sim.course === 'itil')
    .flatMap(sim => sim.questions.map(question => question.id)));
  const prefix = () => AuthGate.progressKey?.(STORAGE_KEY)
    ?? `${STORAGE_KEY}${AuthGate.currentUser?.()?.id || 'guest'}:`;
  const validAttempt = value => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(value);
  const eventSuffix = entry => `${entry.source}:${entry.attemptId}:${entry.questionId}`;
  const validEntry = entry => entry && entry.version === 1
    && typeof entry.questionId === 'string' && /^itil-s[123]-q\d{3}$/.test(entry.questionId)
    && validAttempt(entry.attemptId) && typeof entry.correct === 'boolean'
    && ['quiz', 'game'].includes(entry.source)
    && typeof entry.answeredAt === 'string' && Number.isFinite(Date.parse(entry.answeredAt));

  function record({ questionId, attemptId, correct, source }) {
    if (!knownIds.has(questionId) || !validAttempt(attemptId) || typeof correct !== 'boolean'
      || !['quiz', 'game'].includes(source)) return false;
    const entry = { version: 1, questionId, attemptId, correct, source, answeredAt: new Date().toISOString() };
    try {
      const key = prefix() + eventSuffix(entry);
      const saved = localStorage.getItem(key);
      if (saved !== null) {
        const previous = JSON.parse(saved);
        return Boolean(validEntry(previous) && eventSuffix(previous) === eventSuffix(entry));
      }
      localStorage.setItem(key, JSON.stringify(entry));
      return true;
    } catch { return false; }
  }

  function snapshot() {
    const questions = new Map();
    let available = true;
    try {
      const userPrefix = prefix();
      if (typeof localStorage.length !== 'number' || typeof localStorage.key !== 'function') throw new Error('Armazenamento indisponível');
      const keys = new Set();
      for (let index = 0; index < localStorage.length; index++) {
        const key = localStorage.key(index);
        if (key?.startsWith(userPrefix)) keys.add(key);
      }
      for (const key of keys) {
        const saved = localStorage.getItem(key);
        if (saved === null) continue;
        const entry = JSON.parse(saved);
        if (!validEntry(entry) || key !== userPrefix + eventSuffix(entry)) throw new Error('Estatística inválida');
        if (!knownIds.has(entry.questionId)) continue;
        const stats = questions.get(entry.questionId) || { attempts: 0, errors: 0, sources: { quiz: 0, game: 0 } };
        stats.attempts += 1;
        stats.errors += Number(!entry.correct);
        stats.sources[entry.source] += 1;
        questions.set(entry.questionId, stats);
      }
    } catch {
      available = false;
      questions.clear();
    }
    return {
      available,
      get(questionId) {
        const stats = questions.get(questionId) || { attempts: 0, errors: 0, sources: { quiz: 0, game: 0 } };
        const score = 100 * (stats.errors + 2) / (stats.attempts + 4);
        const provisional = stats.attempts < 5;
        return { ...stats, sources: { ...stats.sources }, available, score, provisional,
          rankingScore: provisional ? 50 : score };
      }
    };
  }

  return { record, snapshot };
})();
