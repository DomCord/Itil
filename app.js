const app = document.querySelector('#app');
const homeBtn = document.querySelector('#homeBtn');
const coursesBtn = document.querySelector('#coursesBtn');

let activeCourse = null;
let active = null;
let activeQuiz = null;
let index = 0;
let answers = [];
let selections = [];
let quizFinished = false;

const COURSES = {
  itil: { title: 'ITIL v5', target: 65 },
  ai901: { title: 'AI-901', target: 80 },
  tenable: { title: 'Tenable Vulnerability Management Specialist', target: 90 },
  'tenable-sc': { title: 'Tenable Security Center Specialist', target: 90 },
  raciocinio: { title: 'Raciocínio Lógico', target: 0 },
  ingles: { title: 'Inglês do Zero', target: 0 },
  'ingles-iniciante': { title: 'Inglês para iniciante', target: 0 }
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
}

function richText(value) {
  return escapeHTML(value).replace(/`([^`]+)`/g, '<code>$1</code>');
}

function questionType(question) { return question.type || 'single'; }
function isTenableCourse(course) { return course === 'tenable' || course === 'tenable-sc'; }
function courseFor(simIndex) { return SIMULADOS[simIndex].course || 'itil'; }
function courseSimulations(course) {
  return SIMULADOS.map((simulado, i) => ({ simulado, i })).filter(({ i }) => courseFor(i) === course);
}
function hasAnswer(value) { return value !== null && value !== undefined; }

function isCorrectAnswer(question, value) {
  if (!hasAnswer(value)) return false;
  if (questionType(question) === 'single') return value === question.a;
  if (!Array.isArray(value) || value.length !== question.a.length) return false;
  if (questionType(question) === 'yesno') return value.every((answer, i) => answer === question.a[i]);
  return question.a.every(answer => value.includes(answer));
}

function selectionComplete(question, value) {
  if (questionType(question) === 'single') return typeof value === 'string' && value.length === 1 && 'ABCD'.includes(value);
  if (!Array.isArray(value)) return false;
  if (questionType(question) === 'yesno') return value.length === question.o.length && value.every(answer => typeof answer === 'boolean');
  return value.length === question.a.length;
}

function answerLabel(question, value) {
  if (!hasAnswer(value)) return 'Não respondida';
  if (questionType(question) === 'single') return value;
  if (questionType(question) === 'multi') return value.slice().sort().join(', ');
  return value.map((answer, i) => `${i + 1}: ${answer ? 'Sim' : 'Não'}`).join(' · ');
}

const LAST_LAYOUT_KEY = 'itil-last-quiz-layout-v1-';
const PROGRESS_KEY = 'itil-quiz-progress-v1-';
const HISTORY_KEY = 'study-quiz-history-v1-';
const userStorageKey = key => AuthGate.progressKey?.(key) ?? key;
const historyDateTime = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short'
});

function readQuizHistory(course) {
  try {
    const stored = localStorage.getItem(userStorageKey(`${HISTORY_KEY}${course}`));
    if (stored === null) return [];
    const history = JSON.parse(stored);
    if (!Array.isArray(history)) return null;
    return history.filter(attempt => attempt && typeof attempt.title === 'string'
      && typeof attempt.simulationId === 'string'
      && Number.isInteger(attempt.total) && attempt.total > 0
      && Number.isInteger(attempt.correct) && attempt.correct >= 0 && attempt.correct <= attempt.total
      && typeof attempt.completedAt === 'string' && Number.isFinite(Date.parse(attempt.completedAt)));
  } catch {
    return null;
  }
}

function saveQuizResult(correct, total) {
  const history = readQuizHistory(activeCourse);
  if (history === null) return false;
  const attempt = {
    simulationId: SIMULADOS[active].id || `${activeCourse}-${active}`,
    title: activeQuiz.title,
    correct,
    total,
    completedAt: new Date().toISOString()
  };
  try {
    localStorage.setItem(userStorageKey(`${HISTORY_KEY}${activeCourse}`), JSON.stringify([attempt, ...history]));
    return true;
  } catch {
    return false;
  }
}

function courseHistoryMarkup(course) {
  const history = readQuizHistory(course);
  const heading = '<h2 id="courseHistoryTitle">Estatísticas dos simulados</h2>';
  if (history === null) return `<section class="course-history" aria-labelledby="courseHistoryTitle">${heading}<p class="history-empty" role="status">Não foi possível carregar seu histórico neste navegador.</p></section>`;
  const percentages = history.map(attempt => Math.round(attempt.correct / attempt.total * 100));
  const average = history.length ? `${Math.round(percentages.reduce((sum, percentage) => sum + percentage, 0) / history.length)}%` : '—';
  const best = history.length ? `${percentages.reduce((highest, percentage) => Math.max(highest, percentage), 0)}%` : '—';
  return `<section class="course-history" aria-labelledby="courseHistoryTitle">
    ${heading}<p class="history-description">Acompanhe o resultado de cada conclusão neste curso, da mais recente para a mais antiga.</p>
    <dl class="history-summary"><div><dt>Conclusões</dt><dd>${history.length}</dd></div><div><dt>Média das tentativas</dt><dd>${average}</dd></div><div><dt>Melhor resultado</dt><dd>${best}</dd></div></dl>
    ${history.length ? `<ol class="attempt-history-list" aria-label="Resultados dos simulados concluídos" tabindex="0">${history.map((attempt, i) => `<li class="attempt-history-item"><div class="attempt-history-details"><h3>${escapeHTML(attempt.title)}</h3><time datetime="${escapeHTML(attempt.completedAt)}">${historyDateTime.format(new Date(attempt.completedAt))} · Brasília</time></div><div class="attempt-history-score${percentages[i] >= COURSES[course].target ? ' target-met' : ''}"><strong>${percentages[i]}%</strong><span>${attempt.correct} de ${attempt.total} acertos</span></div></li>`).join('')}</ol>` : '<p class="history-empty">Conclua um simulado para registrar seu primeiro resultado. As próximas conclusões aparecerão aqui.</p>'}
    <p class="history-note">Histórico salvo neste navegador para sua conta.</p>
  </section>`;
}

function allowedCourse(course) {
  return AuthGate.canAccessCourse?.(course) ?? AuthGate.isAuthenticated();
}

function requireCourse(course) {
  if (!AuthGate.isAuthenticated()) return false;
  if (allowedCourse(course)) return true;
  home();
  return false;
}

function randomIndex(maxExclusive) {
  if (globalThis.crypto?.getRandomValues) {
    const value = new Uint32Array(1);
    globalThis.crypto.getRandomValues(value);
    return value[0] % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

function shuffledIndices(length) {
  const order = Array.from({ length }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = randomIndex(i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function sameOrder(first, second) {
  return Array.isArray(first) && Array.isArray(second) && first.length === second.length && first.every((value, i) => value === second[i]);
}

function differentQuestionOrder(length, previousOrder) {
  const reference = Array.isArray(previousOrder) && previousOrder.length === length
    ? previousOrder
    : Array.from({ length }, (_, i) => i);
  let order = shuffledIndices(length);
  if (length > 1 && sameOrder(order, reference)) order = [...order.slice(1), order[0]];
  return order;
}

function differentOptionOrder(correctIndices, previousOrder, length) {
  const original = Array.from({ length }, (_, i) => i);
  const reference = isPermutation(previousOrder, length) ? previousOrder : original;
  const positions = order => order.map((value, i) => correctIndices.includes(value) ? i : -1).filter(i => i >= 0);
  const previousPositions = positions(reference);
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const order = shuffledIndices(length);
    if (!sameOrder(order, reference) && (!correctIndices.length || !sameOrder(positions(order), previousPositions))) return order;
  }
  const fallback = reference.slice();
  const firstPosition = previousPositions[0] ?? 0;
  const nextPosition = correctIndices.length ? reference.findIndex(value => !correctIndices.includes(value)) : 1;
  if (nextPosition >= 0 && nextPosition < length) [fallback[firstPosition], fallback[nextPosition]] = [fallback[nextPosition], fallback[firstPosition]];
  return fallback;
}

function isPermutation(values, length) {
  return Array.isArray(values)
    && values.length === length
    && new Set(values).size === length
    && values.every(value => Number.isInteger(value) && value >= 0 && value < length);
}

function validLayout(layout, questions) {
  return isPermutation(layout?.questionOrder, questions.length)
    && Array.isArray(layout?.optionOrders)
    && layout.optionOrders.length === questions.length
    && layout.optionOrders.every((order, i) => isPermutation(order, questions[i].o.length));
}

function readPreviousLayout(simIndex, questions) {
  try {
    const layout = JSON.parse(localStorage.getItem(userStorageKey(`${LAST_LAYOUT_KEY}${simIndex}`)));
    return validLayout(layout, questions) ? layout : null;
  } catch {
    return null;
  }
}

function buildQuizSession(simIndex, layout, attemptId) {
  const source = SIMULADOS[simIndex];
  return {
    title: source.title,
    attemptId: typeof attemptId === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(attemptId)
      ? attemptId : globalThis.crypto?.randomUUID?.() || `quiz-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    translatedQuestionIds: new Set(),
    layout,
    questions: layout.questionOrder.map(originalIndex => {
      const question = source.questions[originalIndex];
      const optionOrder = layout.optionOrders[originalIndex];
      const type = questionType(question);
      const correctLetters = type === 'multi' ? question.a : [question.a];
      return {
        ...question,
        o: optionOrder.map(optionIndex => question.o[optionIndex]),
        a: type === 'yesno' ? optionOrder.map(optionIndex => question.a[optionIndex])
          : type === 'multi' ? correctLetters.map(letter => 'ABCD'[optionOrder.indexOf('ABCD'.indexOf(letter))]).sort()
          : 'ABCD'[optionOrder.indexOf('ABCD'.indexOf(question.a))],
        x: Array.isArray(question.x) ? optionOrder.map(optionIndex => question.x[optionIndex]) : question.x,
        ptBR: question.ptBR ? { ...question.ptBR, o: optionOrder.map(optionIndex => question.ptBR.o[optionIndex]) } : undefined
      };
    })
  };
}

function createQuizSession(simIndex) {
  const source = SIMULADOS[simIndex];
  const previous = readPreviousLayout(simIndex, source.questions);
  const questionOrder = differentQuestionOrder(source.questions.length, previous?.questionOrder);
  const optionOrders = source.questions.map((question, originalIndex) => {
    const correctIndices = questionType(question) === 'yesno' ? []
      : (questionType(question) === 'multi' ? question.a : [question.a]).map(letter => 'ABCD'.indexOf(letter));
    return differentOptionOrder(correctIndices, previous?.optionOrders?.[originalIndex], question.o.length);
  });
  const layout = { questionOrder, optionOrders };
  try {
    localStorage.setItem(userStorageKey(`${LAST_LAYOUT_KEY}${simIndex}`), JSON.stringify(layout));
  } catch {
    // O simulado continua funcionando mesmo quando o armazenamento está indisponível.
  }

  return buildQuizSession(simIndex, layout);
}

function validAnswerList(values, questions, confirmed = false) {
  return Array.isArray(values)
    && values.length === questions.length
    && values.every((value, i) => {
      if (value === null) return true;
      const question = questions[i];
      if (questionType(question) === 'single') return typeof value === 'string' && value.length === 1 && 'ABCD'.includes(value);
      if (!Array.isArray(value)) return false;
      if (questionType(question) === 'yesno') return value.length === question.o.length && value.every(answer => typeof answer === 'boolean' || (!confirmed && answer === null));
      return new Set(value).size === value.length && value.length <= question.a.length
        && (!confirmed || value.length === question.a.length)
        && value.every(answer => typeof answer === 'string' && answer.length === 1 && 'ABCD'.includes(answer));
    });
}

function readProgress(simIndex) {
  if (typeof TenableStudy !== 'undefined') TenableStudy.restoreAttempt?.(simIndex);
  const questions = SIMULADOS[simIndex].questions;
  const questionCount = questions.length;
  try {
    const progress = JSON.parse(localStorage.getItem(userStorageKey(`${PROGRESS_KEY}${simIndex}`)));
    const validIndex = Number.isInteger(progress?.index) && progress.index >= 0 && progress.index < questionCount;
    if (validLayout(progress?.layout, questions) && validIndex) {
      const sessionQuestions = buildQuizSession(simIndex, progress.layout).questions;
      if (validAnswerList(progress.answers, sessionQuestions, true)
        && validAnswerList(progress.selections, sessionQuestions)) return progress;
    }
  } catch {
    // Um progresso inválido é descartado abaixo.
  }
  try { localStorage.removeItem(userStorageKey(`${PROGRESS_KEY}${simIndex}`)); } catch {}
  return null;
}

function saveProgress() {
  if (active === null || !activeQuiz || quizFinished) return;
  try {
    localStorage.setItem(userStorageKey(`${PROGRESS_KEY}${active}`), JSON.stringify({
      layout: activeQuiz.layout,
      attemptId: activeQuiz.attemptId,
      metricsWriteFailed: Boolean(activeQuiz.metricsWriteFailed),
      answers,
      selections,
      index,
      updatedAt: Date.now()
    }));
  } catch {
    // O progresso em memória continua disponível quando o armazenamento falha.
  }
}

function clearProgress(simIndex) {
  try { localStorage.removeItem(userStorageKey(`${PROGRESS_KEY}${simIndex}`)); } catch {}
}

const conceptDefinitions = [
  [/garantia/i, 'Garantia indica que o serviço é adequado ao uso, atendendo aos níveis acordados de disponibilidade, capacidade, continuidade e segurança.'],
  [/utilidade/i, 'Utilidade é o que o serviço faz: a funcionalidade que o torna adequado ao propósito.'],
  [/acesso a recursos/i, 'Acesso a recursos permite ao consumidor usar recursos do provedor sem receber sua propriedade.'],
  [/transferência de bens/i, 'Transferência de bens passa a posse ou propriedade de um bem do provedor para o consumidor.'],
  [/ações de serviço/i, 'Ações de serviço são atividades realizadas pelo provedor, ou conjuntamente com o consumidor, para viabilizar o serviço.'],
  [/sustentabilidade/i, 'Sustentabilidade considera impactos ambientais, sociais e econômicos no longo prazo.'],
  [/experiência do usuário/i, 'Experiência do usuário trata das percepções e reações da pessoa ao utilizar um produto ou serviço.'],
  [/parceiros e fornecedores/i, 'A dimensão parceiros e fornecedores trata das relações externas, contratos e estratégias de fornecimento.'],
  [/fluxos de valor e processos/i, 'A dimensão fluxos de valor e processos mostra como o trabalho é organizado e integrado para criar valor.'],
  [/informação e tecnologia/i, 'A dimensão informação e tecnologia abrange dados, conhecimento, aplicações e infraestrutura tecnológica.'],
  [/organizações e pessoas/i, 'A dimensão organizações e pessoas abrange estrutura, cultura, competências, comunicação e liderança.'],
  [/sistema de valor/i, 'O Sistema de Valor do ITIL integra princípios orientadores, governança, cadeia de valor, práticas e melhoria contínua.'],
  [/acordo documentado|\bSLA\b/i, 'Um SLA documenta serviços e metas de nível de serviço acordadas entre provedor e cliente.'],
  [/incidente/i, 'Incidente é uma interrupção não planejada ou uma redução da qualidade de um serviço.'],
  [/problema|causa raiz/i, 'Problema é uma causa, ou possível causa, de um ou mais incidentes.'],
  [/observabilidade|métricas, logs e traces/i, 'Observabilidade permite inferir o estado interno de um sistema a partir de suas saídas, como métricas, logs e traces.'],
  [/patrocinador/i, 'O patrocinador autoriza o orçamento para o consumo do serviço.'],
  [/cliente/i, 'O cliente define os requisitos do serviço e assume responsabilidade pelos resultados do consumo.'],
  [/usuário/i, 'O usuário é a pessoa que utiliza o serviço no dia a dia.'],
  [/propósito da organização/i, 'O propósito explica por que a organização existe e para quem ela cria valor.'],
  [/modelo operacional/i, 'O modelo operacional descreve como a organização organiza suas capacidades para cumprir seu propósito.'],
  [/prática de gerenciamento|recursos e capacidades/i, 'Uma prática de gerenciamento é um conjunto de recursos organizacionais concebido para executar um trabalho ou atingir um objetivo.'],
  [/serviço digital/i, 'Serviço digital é um serviço que depende total ou amplamente de produtos digitais para habilitar resultados e cocriar valor.'],
  [/produto digital/i, 'Produto digital é uma configuração de recursos baseada em tecnologia digital e projetada para oferecer valor.'],
  [/jornada de serviço|ponta a ponta/i, 'Jornada de serviço é a experiência completa das interações entre consumidor e provedor.'],
  [/mapeamento do fluxo/i, 'Mapeamento do fluxo de valor torna visível como o valor flui e ajuda a identificar oportunidades de melhoria.'],
  [/implantação contínua/i, 'Implantação contínua coloca automaticamente em produção cada alteração que passa pelos controles definidos.'],
  [/entrega contínua/i, 'Entrega contínua mantém alterações prontas para produção, mas a decisão de implantar pode continuar manual.']
];

function definitionFor(text) {
  const found = conceptDefinitions.find(([pattern]) => pattern.test(text));
  return found ? found[1] : '';
}

function correctExplanation(q, option) {
  if (q.course === 'ai901' && q.x) {
    if (questionType(q) === 'yesno') return q.x.join(' ');
    const letters = questionType(q) === 'multi' ? q.a : [q.a];
    return letters.map(letter => q.x['ABCD'.indexOf(letter)]).join(' ');
  }
  const optionIndex = questionType(q) === 'single' ? 'ABCD'.indexOf(q.a) : -1;
  const explicit = q.x?.[optionIndex];
  if (explicit) return explicit;
  if (isTenableCourse(q.course)) throw new Error('Tenable option explanation missing: '+q.id);
  const specific = q.e && !q.e.startsWith('A alternativa ') ? q.e : '';
  return specific || (q.course !== 'ai901' && definitionFor(option)) || `“${option}” corresponde diretamente ao conceito e às condições apresentadas no enunciado.`;
}

function optionExplanation(q, option, letter) {
  const optionIndex = 'ABCD'.indexOf(letter);
  const explicit = q.x?.[optionIndex];
  if (explicit) return explicit;
  const correct = questionType(q) === 'multi' ? q.a.includes(letter) : letter === q.a;
  if (correct) return correctExplanation(q, option);
  if (isTenableCourse(q.course)) throw new Error('Tenable option explanation missing: '+q.id);
  if (q.course === 'ai901') throw new Error(`Comentário AI-901 ausente: ${q.id}, ${letter}`);
  const definition = definitionFor(option);
  const correctOption = q.o['ABCD'.indexOf(q.a)];
  if (definition) return `${definition} Apesar de ser um conceito válido do ITIL, ele não atende ao que esta questão pede; aqui, a resposta aplicável é “${correctOption}”.`;
  return `“${option}” não se aplica às condições do enunciado e confunde o foco do conceito avaliado. A referência correta é “${correctOption}”: ${correctExplanation(q, correctOption)}`;
}

function closeGame() {
  if (typeof GameModule !== 'undefined') GameModule.close();
  if (typeof EnglishCourse !== 'undefined') EnglishCourse.close();
}

function home() {
  if (!AuthGate.isAuthenticated()) return;
  closeGame();
  saveProgress();
  activeCourse = null;
  active = null;
  activeQuiz = null;
  homeBtn.classList.add('hidden');
  coursesBtn.classList.add('hidden');
  const aiSimulations = courseSimulations('ai901');
  const aiQuestionCount = aiSimulations.reduce((total, { simulado }) => total + simulado.questions.length, 0);
  const aiTopicCount = new Set(aiSimulations.flatMap(({ simulado }) => simulado.questions.map(q => q.topic))).size;
  const hasAvailableCourse = Object.keys(COURSES).some(course => allowedCourse(course) && (course !== 'tenable-sc' || courseSimulations(course).length > 0));
  app.innerHTML = `
    <section class="hero course-hero">
      <div><span class="eyebrow">Central de estudos</span><h1>Seu próximo passo começa <em>aqui</em></h1><p>Escolha o curso para acessar os simulados e materiais. Estude no seu ritmo e acompanhe seu progresso em cada área.</p></div>
    </section>
    <h2 class="choose-title">Escolha seu curso</h2>
    <section class="cards course-cards" aria-label="Cursos disponíveis">
      ${allowedCourse('ingles-iniciante') ? `<button class="sim-card course-card" data-action="course" data-course="ingles-iniciante"><span class="course-icon" aria-hidden="true">IN</span><h3>Inglês para iniciante</h3><p>Aulas em vídeo organizadas por módulo.</p><div class="meta"><span>${VideosModule.modulesFor('ingles-iniciante').length} ${VideosModule.modulesFor('ingles-iniciante').length===1?'módulo':'módulos'}</span><span>${VideosModule.countFor('ingles-iniciante')} ${VideosModule.countFor('ingles-iniciante')===1?'vídeo':'vídeos'}</span></div><span class="start">Acessar módulos →</span></button>` : ''}
      ${allowedCourse('ingles') ? `<button class="sim-card course-card" data-action="course" data-course="ingles"><span class="course-icon" aria-hidden="true">EN</span><h3>Inglês do Zero</h3><p>Do primeiro contato às situações cotidianas. Ouça, pratique e revise no seu ritmo.</p><div class="meta"><span>Pré-A1 → A1 · piloto</span><span>15 aulas</span></div><span class="start">Começar a aprender →</span></button>` : ''}
      ${allowedCourse('itil') ? `<button class="sim-card course-card" data-action="course" data-course="itil"><span class="course-icon" aria-hidden="true">IT</span><h3>ITIL v5</h3><p>Gerenciamento de produtos e serviços digitais.</p><div class="meta"><span>3 simulados</span><span>${SlidesModule.total} slides</span><span>${VideosModule.total} vídeos</span></div><span class="start">Acessar material →</span></button>` : ''}
      ${allowedCourse('ai901') ? `<button class="sim-card course-card" data-action="course" data-course="ai901"><span class="course-icon" aria-hidden="true">AI</span><h3>AI-901</h3><p>Conceitos de IA e soluções com Microsoft Foundry.</p><div class="meta"><span>${aiSimulations.length} simulados</span><span>${aiQuestionCount} questões</span><span>${aiTopicCount} tópicos</span></div><span class="start">Acessar simulados →</span></button>` : ''}
      ${allowedCourse('tenable') ? `<button class="sim-card course-card" data-action="course" data-course="tenable"><span class="course-icon" aria-hidden="true">TV</span><h3>${escapeHTML(COURSES.tenable.title)}</h3><p>Vulnerability Management Specialist · Written Exam.</p><div class="meta"><span>${courseSimulations('tenable').length} simulados</span><span>${TenableStudy.uniqueCount()} questões</span><span>${VideosModule.countFor('tenable')} vídeo</span></div><span class="start">Acessar material →</span></button>` : ''}
      ${allowedCourse('tenable-sc') && courseSimulations('tenable-sc').length ? `<button class="sim-card course-card" data-action="course" data-course="tenable-sc"><span class="course-icon" aria-hidden="true">SC</span><h3>${escapeHTML(COURSES['tenable-sc'].title)}</h3><p>Security Center Specialist · Written Exam.</p><div class="meta"><span>${courseSimulations('tenable-sc').length} simulado</span><span>${courseSimulations('tenable-sc').reduce((n,{simulado})=>n+simulado.questions.length,0)} questões</span></div><span class="start">Acessar simulado →</span></button>` : ''}
      ${allowedCourse('raciocinio') ? `<button class="sim-card course-card" data-action="course" data-course="raciocinio"><span class="course-icon" aria-hidden="true">RL</span><h3>Raciocínio Lógico</h3><p>Aulas em vídeo para estudo de raciocínio lógico e análise combinatória.</p><div class="meta"><span>${VideosModule.countFor('raciocinio')} vídeo</span></div><span class="start">Acessar material →</span></button>` : ''}
    </section>
    ${hasAvailableCourse ? '' : `<p class="course-access-note">${allowedCourse('tenable-sc') ? 'O curso liberado para sua conta está indisponível no momento. Recarregue a página ou entre em contato com o administrador.' : 'Nenhum curso foi liberado para sua conta. Solicite o acesso ao administrador.'}</p>`}
    ${AuthGate.currentUser?.()?.expiresOn ? `<p class="course-access-note">Acesso válido até ${escapeHTML(AuthGate.currentUser().expiresOn.split('-').reverse().join('/'))}, às 23h59 de Brasília.</p>` : ''}`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function courseHome(course = activeCourse) {
  if (!COURSES[course]) return home();
  if (!requireCourse(course)) return;
  closeGame();
  saveProgress();
  activeCourse = course;
  active = null;
  activeQuiz = null;
  homeBtn.classList.remove('hidden');
  homeBtn.textContent = '← Menu principal';
  coursesBtn.classList.add('hidden');
  if (course === 'ingles-iniciante') {
    const modules=VideosModule.modulesFor(course);
    app.innerHTML=`<section class="hero"><div><span class="eyebrow">Aprendizagem em vídeo</span><h1>Inglês para <em>iniciante</em></h1><p>Escolha um módulo para assistir à aula.</p></div></section><h2 class="choose-title">Módulos</h2><section class="cards" aria-label="Módulos de inglês para iniciante">${modules.map((module,i)=>`<button class="sim-card video-menu-card" data-action="videos" data-module-index="${i}"><h3>${escapeHTML(module.title)}</h3><div class="meta"><span>${module.count} ${module.count===1?'vídeo':'vídeos'}</span></div><div class="beginner-progress-summary"><strong>${module.progress?.percent || 0}% concluído</strong><progress value="${module.progress?.percent || 0}" max="100" aria-label="Conclusão de ${escapeHTML(module.title)}"></progress><span>${module.progress?.completed || 0} de ${module.progress?.total || module.count} ${(module.progress?.total || module.count)===1?'etapa':'etapas'}</span></div><span class="start">Assistir aula →</span></button>`).join('')}</section><p class="course-access-note">Cada vídeo, o game e cada nível do Desafio contam como uma etapa. O progresso fica salvo por usuário neste navegador.</p>`;
    window.scrollTo({top:0,behavior:'smooth'});
    return;
  }
  if (course === 'ingles') {
    EnglishCourse.open();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const isITIL = course === 'itil';
  const isTenable = course === 'tenable';
  const isSC = course === 'tenable-sc';
  const isLogic = course === 'raciocinio';
  const simulations = courseSimulations(course);
  const questionCount = simulations.reduce((total, { simulado }) => total + simulado.questions.length, 0);
  const topics = isITIL ? [] : [...new Set(simulations.flatMap(({ simulado }) => simulado.questions.map(q => q.topic)))];
  app.innerHTML = `
    <section class="hero">
      <div>
        <span class="eyebrow">${isLogic ? 'Aprendizagem em vídeo' : 'Preparação inteligente'}</span>
        <h1>${isLogic ? 'Estude' : 'Teste seu domínio em'} <em>${COURSES[course].title}</em></h1>
        <p>${isLogic ? 'Assista às aulas de raciocínio lógico e análise combinatória diretamente no painel.' : isSC ? `${simulations.length} simulado com ${questionCount} questões em inglês. Tradução opcional para português do Brasil, correção comentada e retomada de progresso.` : isTenable ? `${simulations.length} opções de simulado e ${TenableStudy.uniqueCount()} questões únicas. Enunciados em inglês, correção comentada por alternativa e retomada de progresso.` : isITIL ? `Três simulados completos, um módulo com ${SlidesModule.total} slides em alta resolução e uma biblioteca de vídeos. Responda no seu ritmo, revise o gabarito comentado e consulte o material de apoio.` : `${simulations.length} simulados com ${questionCount} questões de alternativa única, múltipla seleção e Sim/Não. Pratique os ${topics.length} tópicos, confira as explicações e retome de onde parou.`}</p>
      </div>
      ${isLogic ? '' : `<div class="hero-visual">
        <span class="mini-label">${isITIL ? 'Meta de aprovação' : 'Meta de estudo'}</span>
        <div class="big-score">${COURSES[course].target}%</div>
        <div class="mini-bars">${'<i class="on"></i>'.repeat(isITIL ? 7 : 8)}${'<i></i>'.repeat(isITIL ? 3 : 2)}</div>
        ${isITIL ? '' : '<p class="target-note">Referência de treino do material fornecido.</p>'}
      </div>`}
    </section>
    <h2 class="choose-title">Escolha o que estudar</h2>
    <section class="cards">
      ${simulations.map(({ simulado, i }, position) => `
        <button class="sim-card" data-action="start" data-index="${i}">
          <h3>${isITIL ? `Simulado ${position + 1}` : escapeHTML(simulado.title.replace(/^(AI-901|Tenable) · /, ''))}</h3>
          <div class="meta"><span>${simulado.questions.length} questões</span>${isTenable || isSC ? `<span>${simulado.minutes} min de referência</span>` : ''}</div>
          <span class="start">Começar agora</span>
        </button>`).join('')}
      ${isITIL ? `<button class="sim-card slide-card" data-action="slides">
        <h3>Slide</h3>
        <div class="meta"><span>${SlidesModule.total} slides</span></div>
        <span class="start">Abrir módulo</span>
      </button>` : ''}
      ${isITIL ? `<button class="sim-card game-menu-card" data-action="game">
        <h3>Game</h3>
        <div class="meta"><span>16 questões</span><span>Com narração</span></div>
        <span class="start">Jogar o Desafio do Milhão →</span>
      </button>` : ''}
      ${isITIL || isTenable || isLogic ? `<button class="sim-card video-menu-card" data-action="videos">
        <h3>Vídeos</h3>
        <div class="meta"><span>${VideosModule.countFor(course)} ${VideosModule.countFor(course) === 1 ? 'vídeo' : 'vídeos'}</span></div>
        <span class="start">Assistir agora</span>
      </button>` : ''}
    </section>
    ${isLogic ? '' : courseHistoryMarkup(course)}
    ${isITIL ? '' : `<section class="course-topics" aria-label="Tópicos do simulado"><h2>Conteúdo para praticar</h2><div class="topic-list">${topics.map(topic => `<span>${escapeHTML(topic)}</span>`).join('')}</div></section>`}`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


function tenableMaterials() {
  if (!requireCourse('tenable')) return;
  saveProgress(); active = null; activeQuiz = null;
  const simulations=courseSimulations('tenable').filter(({simulado})=>!simulado.random);
  const sourcePath=id=>id==='complementar100' ? 'Banco_complementar/simulado_100_ingles.md' : id.startsWith('tema') ? 'Por_tema/'+id+'.md' : 'Completos/'+id+'.md';
  const answerPath=id=>id==='complementar100' ? 'Banco_complementar/gabarito_100_ingles.md' : 'Gabaritos/'+(id.startsWith('tema')?id+'_gabarito':id+'_gabarito')+'.md';
  app.innerHTML=`<section class="tenable-materials"><header class="slides-head"><div><span class="eyebrow">Biblioteca Tenable</span><h1>Plano, slides e simulados</h1><p>Estudo em 13 semanas · 65 sessões · 130 horas. Os cadernos temáticos reutilizam os itens dos completos A/B e da reserva.</p></div></header><section class="cards"><article class="sim-card"><h3>Planejamento e prática</h3><ul class="material-links"><li><a href="Tenable/Plano/plano_13_semanas.md" download>Plano de 13 semanas ↓</a></li><li><a href="Tenable/Plano/cronograma_diario.md" download>Cronograma diário ↓</a></li><li><a href="Tenable/Plano/cobertura_temas.md" download>Mapa dos temas ↓</a></li><li><a href="Tenable/Slides/roteiro_com_notas.md" download>Roteiro e notas dos slides ↓</a></li></ul></article>${TenableStudy.decks.map(deck=>`<article class="sim-card"><h3>${escapeHTML(deck.title)}</h3><p>${deck.count} slides</p><a class="start" href="${escapeHTML(deck.pptx)}" download>Baixar PowerPoint ↓</a></article>`).join('')}</section><h2 class="choose-title">Cadernos e gabaritos</h2><section class="cards">${simulations.map(({simulado})=>{const id=simulado.id.replace('tenable-','');return `<article class="sim-card"><h3>${escapeHTML(simulado.title.replace('Tenable · ',''))}</h3><p>${simulado.questions.length} questões · ${simulado.minutes} min de referência</p><ul class="material-links"><li><a href="Tenable/Simulados/${sourcePath(id)}" download>Caderno ↓</a></li><li><a href="Tenable/Simulados/${answerPath(id)}" download>Gabarito e explicações ↓</a></li></ul></article>`;}).join('')}</section><p class="source-note">Meta sugerida de treino: 90%. Consulte o <a href="https://static.tenable.com/ps/DS_VM_Specialist_Cert.pdf" target="_blank" rel="noopener noreferrer">datasheet oficial</a> antes do exame. ${SIMULADOS.some(s=>s.complementary) ? 'O Banco complementar de 100 questões integra os simulados e materiais deste curso. <a href="Tenable/Simulados/Banco_complementar/revisao_fonte.md" download>Origem e revisão da fonte ↓</a>' : ''}</p></section>`;
  window.scrollTo({top:0,behavior:'smooth'});
}

function showCourseNavigation() {
  homeBtn.classList.remove('hidden');
  homeBtn.textContent = `← ${COURSES[activeCourse].title}`;
  coursesBtn.classList.remove('hidden');
}

function beginNewQuiz(i) {
  if (!Number.isInteger(i) || !SIMULADOS[i] || !requireCourse(courseFor(i))) return;
  if (courseFor(i) === 'tenable') TenableStudy.prepareAttempt(i);
  activeCourse = courseFor(i);
  quizFinished = false;
  active = i;
  activeQuiz = createQuizSession(i);
  index = 0;
  answers = Array(activeQuiz.questions.length).fill(null);
  selections = Array(activeQuiz.questions.length).fill(null);
  showCourseNavigation();
  renderQuestion(true);
}

function showResumeChoice(i, progress) {
  activeCourse = courseFor(i);
  active = i;
  activeQuiz = null;
  showCourseNavigation();
  const sim = SIMULADOS[i];
  const answeredCount = progress.answers.filter(Boolean).length;
  const percentage = Math.round(answeredCount / sim.questions.length * 100);
  const lastAccess = progress.updatedAt ? new Date(progress.updatedAt).toLocaleString('pt-BR') : 'acesso anterior';
  app.innerHTML = `<section class="resume-shell"><article class="resume-card"><span class="resume-icon" aria-hidden="true">↻</span><span class="eyebrow">Progresso encontrado</span><h1>Você já iniciou o ${escapeHTML(sim.title)}</h1><p>Foram respondidas <strong>${answeredCount} de ${sim.questions.length} questões</strong>. Você pode continuar exatamente de onde parou, mantendo respostas, correções e a ordem sorteada anteriormente.</p><div class="resume-progress"><div><span>Progresso salvo</span><strong>${percentage}%</strong></div><div class="track"><span></span></div><small>Último acesso: ${lastAccess}</small></div><div class="resume-actions"><button class="primary" data-action="resume" data-index="${i}">Continuar de onde parei →</button><button class="ghost" data-action="restart-saved" data-index="${i}">Recomeçar o simulado</button><button class="text-button" data-action="course-home">Escolher outro simulado</button></div></article></section>`;
  app.querySelector('.resume-progress .track span').style.width = `${percentage}%`;
}

function start(i) {
  if (!Number.isInteger(i) || !SIMULADOS[i]) return;
  if (!requireCourse(courseFor(i))) return;
  saveProgress();
  const progress = readProgress(i);
  if (progress?.answers.some(Boolean)) return showResumeChoice(i, progress);
  if (progress) clearProgress(i);
  beginNewQuiz(i);
}

function resumeQuiz(i) {
  if (!Number.isInteger(i) || !SIMULADOS[i] || !requireCourse(courseFor(i))) return;
  const progress = readProgress(i);
  if (!progress) return beginNewQuiz(i);
  active = i;
  activeCourse = courseFor(i);
  quizFinished = false;
  activeQuiz = buildQuizSession(i, progress.layout, progress.attemptId);
  activeQuiz.metricsWriteFailed = Boolean(progress.metricsWriteFailed);
  answers = progress.answers.slice();
  selections = progress.selections.slice();
  index = progress.index;
  showCourseNavigation();
  renderQuestion(true);
}

function restartSavedQuiz(i) {
  if (!Number.isInteger(i) || !SIMULADOS[i] || !requireCourse(courseFor(i))) return;
  clearProgress(i);
  beginNewQuiz(i);
}

function navigator(s) {
  return `<aside class="question-nav" aria-label="Navegação entre questões"><div class="nav-title"><strong>Questões</strong><span>${answers.filter(Boolean).length}/${s.questions.length}</span></div><div class="number-grid">${s.questions.map((q, i) => {
    const answered = answers[i];
    const status = hasAnswer(answered) ? (isCorrectAnswer(q, answered) ? 'correct' : 'wrong') : '';
    return `<button class="question-number ${status} ${i === index ? 'current' : ''}" data-action="go-to" data-index="${i}" aria-label="Ir para a questão ${i + 1}" ${i === index ? 'aria-current="true"' : ''}>${i + 1}</button>`;
  }).join('')}</div><div class="nav-legend"><span><i class="legend-current"></i>Atual</span><span><i class="legend-correct"></i>Correta</span><span><i class="legend-wrong"></i>Incorreta</span></div>${answers.every(Boolean) ? '<button class="primary finish-button" data-action="result">Finalizar simulado</button>' : ''}</aside>`;
}

function sourcesMarkup(q) {
  if (!q.references?.length) return '';
  return `<details class="answer-sources"><summary>Fontes e documentação</summary><ul>${q.references.map(source => `<li><a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.title)} ↗</a></li>`).join('')}</ul></details>`;
}

function alternativeAnalysis(q, chosen) {
  const yesno = questionType(q) === 'yesno';
  const technicalReview = q.reviewNote ? `<aside class="source-note" lang="en"><strong>Technical review</strong><p>${richText(q.reviewNote)}</p><p>The imported answer key is retained for scoring; review the stated qualification before treating the answer as a universal rule.</p></aside>` : '';
  const personalNotice = q.origin === 'complementar' ? '<p class="source-note" lang="en">Independent study material for personal, noncommercial use. The answer key is not an official certification key.</p>' : '';
  return `${technicalReview}<div class="alternative-analysis"${isTenableCourse(q.course) ? ' lang="en"' : ''}>${q.o.map((option, i) => {
    const letter = 'ABCD'[i];
    const correct = yesno ? chosen[i] === q.a[i] : questionType(q) === 'multi' ? q.a.includes(letter) : letter === q.a;
    return `<article class="analysis-item ${correct ? 'analysis-correct' : 'analysis-wrong'}"><div class="analysis-label"><span>${yesno ? i + 1 : letter}</span><strong>${yesno ? `Gabarito: ${q.a[i] ? 'Sim' : 'Não'}` : correct ? q.reviewNote ? 'Gabarito mantido' : 'Correta' : q.reviewNote ? 'Alternativa não prevista' : 'Incorreta'}</strong></div><p><b>${richText(option)}</b></p>${yesno ? `<p class="statement-answer">Sua resposta: ${chosen[i] ? 'Sim' : 'Não'} — ${correct ? 'Correta' : 'Incorreta'}.</p>` : ''}<p class="option-explanation">${richText(yesno ? q.x[i] : optionExplanation(q, option, letter))}</p></article>`;
  }).join('')}</div>${personalNotice}`;
}

function feedback(q, chosen) {
  if (!hasAnswer(chosen)) return '';
  const isCorrect = isCorrectAnswer(q, chosen);
  return `<section class="answer-feedback ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}" aria-live="polite"><div class="feedback-heading"><span class="feedback-icon">${isCorrect ? '✓' : '×'}</span><div><strong>${isCorrect ? 'Resposta correta!' : 'Resposta incorreta'}</strong><p>${isCorrect ? 'Muito bem. Confira a correção comentada abaixo.' : `Você marcou ${escapeHTML(answerLabel(q, chosen))}. Gabarito: ${escapeHTML(answerLabel(q, q.a))}. Veja a análise completa.`}</p></div></div>${alternativeAnalysis(q, chosen)}${sourcesMarkup(q)}</section>`;
}

function translationFor(question) {
  if (quizFinished || !['tenable-complementar100', 'tenable-sc150'].includes(SIMULADOS[active]?.id)) return null;
  const translation = question.ptBR;
  return translation && typeof translation.q === 'string'
    && Array.isArray(translation.o) && translation.o.length === question.o.length ? translation : null;
}

function translationVisible(question) {
  return Boolean(translationFor(question) && activeQuiz?.translatedQuestionIds.has(question.id));
}

function translationMarkup(question) {
  const translation = translationFor(question);
  if (!translation) return '';
  const expanded = translationVisible(question);
  const panelId = 'translation-' + question.id;
  return `<div class="question-translation-control"><button class="ghost translation-toggle" data-action="toggle-translation" aria-expanded="${expanded}" aria-controls="${escapeHTML(panelId)}">${expanded ? 'Ocultar tradução' : 'Mostrar em Português (Brasil)'}</button><div id="${escapeHTML(panelId)}" class="question-translation-panel" lang="pt-BR" ${expanded ? '' : 'hidden'}><span class="translation-label">Português (Brasil)</span><p>${richText(translation.q)}</p></div></div>`;
}

function optionTextMarkup(question, option, optionIndex) {
  if (!translationVisible(question)) return `<span>${richText(option)}</span>`;
  return `<span class="option-copy"><span lang="en">${richText(option)}</span><span class="option-translation" lang="pt-BR">${richText(question.ptBR.o[optionIndex])}</span></span>`;
}

function toggleTranslation() {
  const question = activeQuiz?.questions[index];
  if (!question || !translationFor(question)) return;
  if (activeQuiz.translatedQuestionIds.has(question.id)) activeQuiz.translatedQuestionIds.delete(question.id);
  else activeQuiz.translatedQuestionIds.add(question.id);
  renderQuestion(false);
  document.querySelector('[data-action="toggle-translation"]')?.focus?.({ preventScroll: true });
}

function optionsMarkup(q, chosen, selected) {
  const answered = hasAnswer(chosen);
  if (questionType(q) === 'yesno') {
    return `<div class="yesno-options">${q.o.map((statement, i) => `<div class="yesno-row ${answered ? chosen[i] === q.a[i] ? 'statement-correct' : 'statement-wrong' : ''}"><p><b>${i + 1}.</b> ${richText(statement)}</p><div class="yesno-choices" role="group" aria-label="Resposta da afirmação ${i + 1}">${[true, false].map(value => `<button class="option ${selected?.[i] === value ? 'selected' : ''} ${answered && q.a[i] === value ? 'correct-option' : answered && chosen[i] === value ? 'wrong-option' : ''}" data-action="choose-yesno" data-statement="${i}" data-value="${value}" aria-pressed="${selected?.[i] === value}" ${answered ? 'disabled' : ''}>${value ? 'Sim' : 'Não'}</button>`).join('')}</div></div>`).join('')}</div>`;
  }
  const multi = questionType(q) === 'multi';
  return `<div class="options">${q.o.map((option, i) => {
    const letter = 'ABCD'[i];
    const correct = multi ? q.a.includes(letter) : q.a === letter;
    const isSelected = multi ? selected?.includes(letter) : selected === letter;
    const wasChosen = multi ? chosen?.includes(letter) : chosen === letter;
    const state = answered ? correct ? 'correct-option' : wasChosen ? 'wrong-option' : 'dimmed-option' : '';
    return `<button class="option ${isSelected ? 'selected' : ''} ${state}" data-action="choose" data-letter="${letter}" aria-pressed="${Boolean(isSelected)}" ${answered ? 'disabled' : ''}><span class="letter">${letter}</span>${optionTextMarkup(q, option, i)}${answered && correct ? '<span class="option-result">✓</span>' : answered && wasChosen ? '<span class="option-result">×</span>' : ''}</button>`;
  }).join('')}</div>`;
}

function questionMetricsWarning() {
  return activeQuiz?.metricsWriteFailed ? '<p class="history-save-warning" role="status">Algumas estatísticas de respostas não puderam ser salvas neste navegador.</p>' : '';
}

function renderQuestion(scrollToTop = false) {
  if (!activeQuiz || !requireCourse(activeCourse)) return;
  const previousScroll = window.scrollY;
  const s = activeQuiz;
  const q = s.questions[index];
  const chosen = answers[index];
  const selected = hasAnswer(chosen) ? chosen : selections[index];
  const answeredCount = answers.filter(Boolean).length;
  const pct = answeredCount / s.questions.length * 100;
  const hint = questionType(q) === 'multi' ? `Selecione ${q.a.length} alternativas (${selected?.length || 0}/${q.a.length}).`
    : questionType(q) === 'yesno' ? 'Responda Sim ou Não em todas as afirmações.' : 'Selecione uma alternativa e clique em Responder.';
  app.innerHTML = `<section class="quiz-shell"><div class="quiz-head"><div class="quiz-row"><div><span class="quiz-kicker">Simulado em andamento</span><h1>${escapeHTML(s.title)}</h1></div><span class="counter">${answeredCount} de ${s.questions.length} respondidas${isTenableCourse(activeCourse) ? ` · ${SIMULADOS[active].minutes} min de referência` : ''}</span></div><div class="track"><span></span></div></div><div class="quiz-layout">${navigator(s)}<div class="question-column"><article class="question-card"><span class="qtag">Questão ${String(index + 1).padStart(2, '0')}${q.topic ? ` · ${escapeHTML(q.topic)}` : ''}${isTenableCourse(q.course) ? ` · ${escapeHTML(q.id)}` : ''}</span><h2${isTenableCourse(q.course) ? ' lang="en"' : ''}>${richText(q.q)}</h2>${translationMarkup(q)}${q.code ? `<pre class="question-code"><code>${escapeHTML(q.code)}</code></pre>` : ''}<p class="question-hint">${hint}</p>${optionsMarkup(q, chosen, selected)}${feedback(q, chosen)}${questionMetricsWarning()}</article><div class="quiz-actions"><button class="ghost" data-action="prev" ${index === 0 ? 'disabled' : ''}>← Anterior</button>${hasAnswer(chosen) ? '<button class="primary" data-action="next">Próxima →</button>' : `<button class="primary" data-action="answer" ${selectionComplete(q, selected) ? '' : 'disabled'}>Responder</button>`}</div></div></div></section>`;
  document.querySelector('.track span').style.width = `${pct}%`;
  saveProgress();
  if (scrollToTop) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    const previousBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, previousScroll);
    requestAnimationFrame(() => {
      window.scrollTo(0, previousScroll);
      document.documentElement.style.scrollBehavior = previousBehavior;
    });
  }
}

function choose(letter) {
  if (!activeQuiz || !requireCourse(activeCourse)) return;
  if (hasAnswer(answers[index]) || !'ABCD'.includes(letter)) return;
  const question = activeQuiz.questions[index];
  if (questionType(question) === 'yesno') return;
  if (questionType(question) === 'multi') {
    const selected = selections[index] || [];
    if (selected.includes(letter)) selections[index] = selected.filter(answer => answer !== letter);
    else if (selected.length < question.a.length) selections[index] = [...selected, letter].sort();
  } else selections[index] = letter;
  renderQuestion(false);
}

function chooseYesNo(statement, value) {
  if (!activeQuiz || !requireCourse(activeCourse)) return;
  const question = activeQuiz.questions[index];
  if (hasAnswer(answers[index]) || questionType(question) !== 'yesno'
    || !Number.isInteger(statement) || statement < 0 || statement >= question.o.length || typeof value !== 'boolean') return;
  const selected = selections[index] || Array(question.o.length).fill(null);
  selections[index] = selected.map((answer, i) => i === statement ? value : answer);
  renderQuestion(false);
}

function answer() {
  if (!activeQuiz || !requireCourse(activeCourse)) return;
  if (hasAnswer(answers[index]) || !selectionComplete(activeQuiz.questions[index], selections[index])) return;
  answers[index] = Array.isArray(selections[index]) ? selections[index].slice() : selections[index];
  if (activeCourse === 'itil' && typeof QuestionMetrics !== 'undefined') {
    const saved = QuestionMetrics.record({ questionId: activeQuiz.questions[index].id,
      attemptId: activeQuiz.attemptId, correct: isCorrectAnswer(activeQuiz.questions[index], answers[index]), source: 'quiz' });
    if (!saved) activeQuiz.metricsWriteFailed = true;
  }
  renderQuestion(false);
}

function goTo(questionIndex, scrollToTop = false) {
  if (!activeQuiz || !requireCourse(activeCourse)) return;
  if (!Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex >= activeQuiz.questions.length) return;
  index = questionIndex;
  renderQuestion(scrollToTop);
}
function prev() { if (index > 0) goTo(index - 1); }
function next() {
  if (!activeQuiz || !requireCourse(activeCourse)) return;
  const total = activeQuiz.questions.length;
  if (!answers[index]) return;
  if (index < total - 1) return goTo(index + 1, true);
  const pending = answers.findIndex(answer => !answer);
  if (pending !== -1) return goTo(pending, true);
  result();
}

function result() {
  if (!requireCourse(activeCourse)) return;
  if (!activeQuiz || !answers.every(hasAnswer)) return;
  const qs = activeQuiz.questions;
  const correct = qs.reduce((total, q, i) => total + isCorrectAnswer(q, answers[i]), 0);
  const pct = Math.round(correct / qs.length * 100);
  const pass = pct >= COURSES[activeCourse].target;
  if (!quizFinished) activeQuiz.historySaved = saveQuizResult(correct, qs.length);
  quizFinished = true;
  clearProgress(active);
  const topics = [...new Set(qs.map(q => q.topic).filter(Boolean))];
  const topicSummary = topics.length ? `<section class="topic-results"><h2>Desempenho por tópico</h2><div class="topic-table-wrap"><table><thead><tr><th scope="col">Tópico</th><th scope="col">Acertos</th><th scope="col">Resultado</th></tr></thead><tbody>${topics.map(topic => {
    const topicQuestions = qs.map((q, i) => ({ q, i })).filter(({ q }) => q.topic === topic);
    const topicCorrect = topicQuestions.filter(({ q, i }) => isCorrectAnswer(q, answers[i])).length;
    return `<tr><th scope="row">${escapeHTML(topic)}</th><td>${topicCorrect}/${topicQuestions.length}</td><td>${Math.round(topicCorrect / topicQuestions.length * 100)}%</td></tr>`;
  }).join('')}</tbody></table></div></section>` : '';
  app.innerHTML = `<section class="result"><div class="result-top"><div class="score-ring"><strong>${pct}%</strong></div><span class="eyebrow">Resultado final · ${escapeHTML(activeQuiz.title)}</span><h1>${pass ? 'Parabéns, você atingiu a meta!' : 'Continue praticando — você está avançando.'}</h1><p>${correct} acertos de ${qs.length} questões • ${qs.length - correct} para revisar</p>${activeCourse === 'ai901' ? '<p class="target-note">Meta de estudo: 80%. Este percentual é uma referência de treino, não a pontuação oficial do exame.</p>' : ''}${activeQuiz.historySaved ? '' : '<p class="history-save-warning" role="status">Não foi possível salvar este resultado no histórico deste navegador.</p>'}${questionMetricsWarning()}<div class="result-actions"><button class="primary" data-action="restart">Refazer simulado</button><button class="ghost" data-action="course-home">Escolher outro</button></div></div>${topicSummary}<div class="review"><h2>Revisão comentada</h2>${qs.map((q, i) => {
    const correct = isCorrectAnswer(q, answers[i]);
    return `<article class="review-item ${correct ? 'ok' : ''}"><strong>${i + 1}. ${correct ? 'Correta' : 'Incorreta'} — gabarito ${escapeHTML(answerLabel(q, q.a))}</strong><p>${richText(q.q)}</p>${q.code ? `<pre class="question-code"><code>${escapeHTML(q.code)}</code></pre>` : ''}${alternativeAnalysis(q, answers[i])}${sourcesMarkup(q)}${correct ? '' : `<small>Sua resposta: ${escapeHTML(answerLabel(q, answers[i]))}</small>`}</article>`;
  }).join('')}</div></section>`;
  document.querySelector('.score-ring').style.setProperty('--score', `${pct * 3.6}deg`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

app.addEventListener('click', event => {
  const control = event.target.closest('[data-action]');
  if (!control || control.disabled || !AuthGate.isAuthenticated()) return;
  if (activeCourse && !requireCourse(activeCourse)) return;
  const actions = {
    course: () => courseHome(control.dataset.course),
    'course-home': () => courseHome(),
    start: () => start(Number(control.dataset.index)),
    game: () => {
      if (activeCourse !== 'itil' || !requireCourse('itil')) return;
      saveProgress(); active = null; activeQuiz = null;
      showCourseNavigation(); GameModule.open();
    },
    slides: () => { if (activeCourse === 'itil' || activeCourse === 'tenable') { showCourseNavigation(); SlidesModule.open(activeCourse === 'tenable' ? { title: 'Tenable Vulnerability Management', decks: TenableStudy.decks } : undefined); } },
    'tenable-material': () => { if (activeCourse === 'tenable') { showCourseNavigation(); tenableMaterials(); } },
    videos: () => { if (activeCourse === 'itil' || activeCourse === 'tenable' || activeCourse === 'raciocinio' || activeCourse === 'ingles-iniciante') { showCourseNavigation(); VideosModule.open(activeCourse, Number(control.dataset.moduleIndex || 0)); } },
    resume: () => resumeQuiz(Number(control.dataset.index)),
    'restart-saved': () => restartSavedQuiz(Number(control.dataset.index)),
    'go-to': () => goTo(Number(control.dataset.index)),
    choose: () => choose(control.dataset.letter),
    'choose-yesno': () => chooseYesNo(Number(control.dataset.statement), control.dataset.value === 'true'),
    'toggle-translation': toggleTranslation,
    answer,
    prev,
    next,
    result,
    restart: () => beginNewQuiz(active),
    home
  };
  actions[control.dataset.action]?.();
});

homeBtn.addEventListener('click', () => {
  if (!AuthGate.isAuthenticated()) return;
  if (active !== null || app.querySelector('.slides-module, .videos-module, .tenable-materials, .game-module')) courseHome();
  else home();
});
coursesBtn.addEventListener('click', () => { if (AuthGate.isAuthenticated()) home(); });
document.querySelector('.brand').addEventListener('click', event => {
  event.preventDefault();
  if (AuthGate.isAuthenticated()) home();
});
document.querySelector('#logoutBtn').addEventListener('click', () => {
  closeGame();
  saveProgress();
  active = null;
  activeQuiz = null;
  activeCourse = null;
});
document.querySelector('#adminBtn').addEventListener('click', () => {
  if (!AuthGate.isAdministrator?.()) return;
  closeGame();
  saveProgress();
  active = null; activeQuiz = null; activeCourse = null;
  AdminModule.open();
});
window.addEventListener('pagehide', saveProgress);
AuthGate.initialize(home, () => { closeGame(); active = null; activeQuiz = null; activeCourse = null; });
