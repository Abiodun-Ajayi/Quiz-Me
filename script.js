// =========================================
// 1. Grab the elements we need
// =========================================

// Screens
const setupScreen = document.getElementById("setup-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");

// Setup screen
const subjectGrid = document.getElementById("subject-grid");
const selectAllBtn = document.getElementById("select-all");
const clearSubjectsBtn = document.getElementById("clear-subjects");
const countOptions = document.getElementById("count-options");
const timerOptions = document.getElementById("timer-options");
const setupSummary = document.getElementById("setup-summary");
const bestScoreEl = document.getElementById("best-score");
const startBtn = document.getElementById("start-btn");

// Quiz screen
const questionCounter = document.getElementById("question-counter");
const timerBadge = document.getElementById("timer-badge");
const quitBtn = document.getElementById("quit-btn");
const progressFill = document.getElementById("progress-fill");
const subjectTag = document.getElementById("subject-tag");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackText = document.getElementById("feedback-text");
const nextBtn = document.getElementById("next-btn");

// Results screen
const scoreRing = document.getElementById("score-ring");
const scoreText = document.getElementById("score-text");
const scorePercent = document.getElementById("score-percent");
const scoreMessage = document.getElementById("score-message");
const newBestEl = document.getElementById("new-best");
const breakdownList = document.getElementById("breakdown");
const reviewList = document.getElementById("review");
const retryBtn = document.getElementById("retry-btn");
const newQuizBtn = document.getElementById("new-quiz-btn");

const LETTERS = ["A", "B", "C", "D"];
const SETTINGS_KEY = "sharp-settings";
const BEST_SCORE_KEY = "sharp-best";

const savedSettings = loadFromStorage(SETTINGS_KEY, {});

const state = {
  selectedSubjects: new Set(savedSettings.subjects || []),
  questionCount: savedSettings.questionCount || 10,
  timeLimit: savedSettings.timeLimit ?? 0, // seconds; 0 means no timer

  questions: [],
  currentIndex: 0,
  answers: [],
  timeLeft: 0,
};

let timerId = null;

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]]; // swap the two items
  }
  return copy;
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function showScreen(screenToShow) {
  [setupScreen, quizScreen, resultsScreen].forEach((screen) => {
    screen.hidden = screen !== screenToShow;
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getSelectedSubjects() {
  return QUESTION_BANK.filter((subject) =>
    state.selectedSubjects.has(subject.id),
  );
}

function countAvailableQuestions() {
  return getSelectedSubjects().reduce(
    (total, subject) => total + subject.questions.length,
    0,
  );
}

function renderSetup() {
  // Subject cards
  subjectGrid.innerHTML = "";
  QUESTION_BANK.forEach((subject) => {
    const isSelected = state.selectedSubjects.has(subject.id);

    const card = makeElement("button", "subject-card");
    card.dataset.subject = subject.id;
    card.classList.toggle("is-selected", isSelected);
    card.setAttribute("aria-pressed", isSelected);
    card.append(
      makeElement("span", "subject-icon", subject.icon),
      makeElement("span", "subject-name", subject.name),
      makeElement(
        "span",
        "subject-count",
        `${subject.questions.length} questions`,
      ),
    );
    subjectGrid.append(card);
  });

  highlightChip(countOptions, "count", state.questionCount);
  highlightChip(timerOptions, "time", state.timeLimit);

  const subjectCount = state.selectedSubjects.size;
  const available = countAvailableQuestions();
  startBtn.disabled = subjectCount === 0;

  if (subjectCount === 0) {
    setupSummary.textContent = "Pick at least one subject to begin.";
  } else {
    const total = Math.min(state.questionCount, available);
    const note =
      available < state.questionCount ? ` (only ${available} available)` : "";
    const subjectWord = subjectCount === 1 ? "subject" : "subjects";
    setupSummary.textContent = `${subjectCount} ${subjectWord} · ${total} questions${note}`;
  }

  const best = loadFromStorage(BEST_SCORE_KEY, null);
  bestScoreEl.textContent = best === null ? "" : `Your best score: ${best}%`;
}

function highlightChip(container, dataName, selectedValue) {
  container.querySelectorAll(`[data-${dataName}]`).forEach((chip) => {
    const isSelected = Number(chip.dataset[dataName]) === selectedValue;
    chip.classList.toggle("is-selected", isSelected);
    chip.setAttribute("aria-pressed", isSelected);
  });
}

function toggleSubject(subjectId) {
  if (state.selectedSubjects.has(subjectId)) {
    state.selectedSubjects.delete(subjectId);
  } else {
    state.selectedSubjects.add(subjectId);
  }
  saveSettings();
  renderSetup();
}

function saveSettings() {
  saveToStorage(SETTINGS_KEY, {
    subjects: [...state.selectedSubjects], // a Set can't be saved as JSON, so turn it into an array
    questionCount: state.questionCount,
    timeLimit: state.timeLimit,
  });
}

function startQuiz() {
  const pool = getSelectedSubjects().flatMap((subject) =>
    subject.questions.map((question) => ({
      ...question,
      subjectName: subject.name,
      options: shuffle(question.options),
    })),
  );

  if (pool.length === 0) return;

  const total = Math.min(state.questionCount, pool.length);
  state.questions = shuffle(pool).slice(0, total);
  state.currentIndex = 0;
  state.answers = [];

  showScreen(quizScreen);
  renderQuestion();
  startTimer();
}

function chooseAnswer(choice) {
  if (state.answers[state.currentIndex]) return;

  stopTimer();
  const question = state.questions[state.currentIndex];
  state.answers[state.currentIndex] = {
    chosen: choice,
    isCorrect: choice === question.answer,
  };
  renderQuestion();
}

function goToNext() {
  if (!state.answers[state.currentIndex]) return;

  const isLastQuestion = state.currentIndex === state.questions.length - 1;
  if (isLastQuestion) {
    showResults();
    return;
  }

  state.currentIndex++;
  renderQuestion();
  startTimer();
}

function quitQuiz() {
  stopTimer();
  renderSetup();
  showScreen(setupScreen);
}

function renderQuestion() {
  const question = state.questions[state.currentIndex];
  const answer = state.answers[state.currentIndex];
  const total = state.questions.length;
  const answeredCount = state.currentIndex + (answer ? 1 : 0);

  questionCounter.textContent = `Question ${state.currentIndex + 1} of ${total}`;
  progressFill.style.width = `${(answeredCount / total) * 100}%`;
  subjectTag.textContent = question.subjectName;
  questionText.textContent = question.question;

  optionsList.innerHTML = "";
  question.options.forEach((option, index) => {
    const button = makeElement("button", "option");
    button.dataset.option = option;
    button.disabled = Boolean(answer);
    button.append(
      makeElement("span", "option-letter", LETTERS[index]),
      makeElement("span", "option-text", option),
    );

    if (answer) {
      if (option === question.answer) button.classList.add("is-correct");
      else if (option === answer.chosen) button.classList.add("is-wrong");
    }

    const item = document.createElement("li");
    item.append(button);
    optionsList.append(item);
  });

  feedbackEl.hidden = !answer;
  nextBtn.hidden = !answer;

  if (answer) {
    feedbackEl.classList.toggle("is-correct", answer.isCorrect);
    feedbackTitle.textContent = getFeedbackTitle(answer);
    feedbackText.textContent = answer.isCorrect
      ? question.explanation
      : `The answer is ${question.answer}. ${question.explanation}`;

    const isLastQuestion = state.currentIndex === total - 1;
    nextBtn.textContent = isLastQuestion ? "See results" : "Next question →";
    nextBtn.focus();
  }

  renderTimer();
}

function getFeedbackTitle(answer) {
  if (answer.isCorrect) return "Correct! 🎉";
  if (answer.chosen === null) return "Time's up ⏰";
  return "Not quite";
}

function startTimer() {
  stopTimer();
  if (state.timeLimit === 0) {
    renderTimer();
    return;
  }

  state.timeLeft = state.timeLimit;
  renderTimer();

  timerId = setInterval(() => {
    state.timeLeft--;
    renderTimer();
    if (state.timeLeft <= 0) chooseAnswer(null);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function renderTimer() {
  timerBadge.hidden = state.timeLimit === 0;
  timerBadge.textContent = `⏱ ${state.timeLeft}s`;
  timerBadge.classList.toggle("is-low", state.timeLeft <= 5);
}

function showResults() {
  stopTimer();

  const total = state.questions.length;
  const correct = state.answers.filter((answer) => answer.isCorrect).length;
  const percent = Math.round((correct / total) * 100);

  scoreText.textContent = `${correct}/${total}`;
  scorePercent.textContent = `${percent}%`;
  scoreMessage.textContent = getScoreMessage(percent);
  scoreRing.style.setProperty("--percent", percent);

  const previousBest = loadFromStorage(BEST_SCORE_KEY, null);
  const isNewBest = previousBest === null || percent > previousBest;
  if (isNewBest) saveToStorage(BEST_SCORE_KEY, percent);
  newBestEl.hidden = !isNewBest || percent === 0;

  renderBreakdown();
  renderReview();
  showScreen(resultsScreen);
}

function getScoreMessage(percent) {
  if (percent === 100) return "Perfect score! You're sharp. 🏆";
  if (percent >= 80) return "Excellent work! 🔥";
  if (percent >= 60) return "Good job. Keep it up! 💪";
  if (percent >= 40) return "Not bad. A little more practice! 📚";
  return "Keep going. Every attempt makes you better. 🌱";
}

function renderBreakdown() {
  const totals = {};

  state.questions.forEach((question, index) => {
    const name = question.subjectName;
    if (!totals[name]) totals[name] = { correct: 0, total: 0 };

    totals[name].total++;
    if (state.answers[index].isCorrect) totals[name].correct++;
  });

  breakdownList.innerHTML = "";

  Object.entries(totals).forEach(([name, { correct, total }]) => {
    const fill = makeElement("div", "breakdown-fill");
    fill.style.width = `${(correct / total) * 100}%`;

    const track = makeElement("div", "breakdown-track");
    track.append(fill);

    const row = makeElement("li", "breakdown-row");
    row.append(
      makeElement("span", "breakdown-name", name),
      track,
      makeElement("span", "breakdown-score", `${correct}/${total}`),
    );
    breakdownList.append(row);
  });
}

function renderReview() {
  reviewList.innerHTML = "";

  state.questions.forEach((question, index) => {
    const answer = state.answers[index];

    const answerLine = answer.isCorrect
      ? `✓ ${question.answer}`
      : `✗ Your answer: ${answer.chosen ?? "No answer"} · Correct: ${question.answer}`;

    const item = makeElement("li", "review-item");
    item.classList.toggle("is-wrong", !answer.isCorrect);
    item.append(
      makeElement("p", "review-question", `${index + 1}. ${question.question}`),
      makeElement("p", "review-answer", answerLine),
    );
    reviewList.append(item);
  });
}

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage blocked — the quiz still works, it just won't remember
  }
}

subjectGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-subject]");
  if (card) toggleSubject(card.dataset.subject);
});

selectAllBtn.addEventListener("click", () => {
  state.selectedSubjects = new Set(QUESTION_BANK.map((subject) => subject.id));
  saveSettings();
  renderSetup();
});

clearSubjectsBtn.addEventListener("click", () => {
  state.selectedSubjects.clear();
  saveSettings();
  renderSetup();
});

countOptions.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-count]");
  if (!chip) return;
  state.questionCount = Number(chip.dataset.count);
  saveSettings();
  renderSetup();
});

timerOptions.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-time]");
  if (!chip) return;
  state.timeLimit = Number(chip.dataset.time);
  saveSettings();
  renderSetup();
});

startBtn.addEventListener("click", startQuiz);

optionsList.addEventListener("click", (event) => {
  const button = event.target.closest(".option");
  if (button) chooseAnswer(button.dataset.option);
});

nextBtn.addEventListener("click", goToNext);
quitBtn.addEventListener("click", quitQuiz);
retryBtn.addEventListener("click", startQuiz);

newQuizBtn.addEventListener("click", () => {
  renderSetup();
  showScreen(setupScreen);
});

document.addEventListener("keydown", (event) => {
  if (quizScreen.hidden) return;

  const isAnswered = Boolean(state.answers[state.currentIndex]);

  if (isAnswered && event.key === "Enter") {
    event.preventDefault();
    goToNext();
    return;
  }

  const numberIndex = ["1", "2", "3", "4"].indexOf(event.key);
  const letterIndex = LETTERS.indexOf(event.key.toUpperCase());
  const index = numberIndex !== -1 ? numberIndex : letterIndex;

  if (!isAnswered && index !== -1) {
    const option = state.questions[state.currentIndex].options[index];
    if (option !== undefined) chooseAnswer(option);
  }
});

const validIds = QUESTION_BANK.map((subject) => subject.id);
state.selectedSubjects = new Set(
  [...state.selectedSubjects].filter((id) => validIds.includes(id)),
);

renderSetup();
showScreen(setupScreen);
