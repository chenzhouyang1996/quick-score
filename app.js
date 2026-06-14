const STORAGE_KEY = "quick-score-p3-state-v2";

const GRAPH = window.KNOWLEDGE_GRAPH;
const TOPICS = GRAPH.nodes.map((node) => ({
  id: node.id,
  name: node.name,
  module: node.module,
  method: node.summary,
  difficulty: node.difficulty,
  studyTime: node.studyCost,
  connectivity: node.connectivity,
  avgMarks: node.avgMarks,
  frequency: node.frequency,
  prerequisites: node.prerequisiteIds,
  expensive: node.expensive,
  explanation: node.summary,
  drills: node.drills,
  pastPapers: node.pastPapers,
  tier: node.tier,
  lane: node.lane,
  parentId: node.parentId
}));
const TOPIC_MAP = Object.fromEntries(TOPICS.map((topic) => [topic.id, topic]));

const DIAGNOSTIC_QUESTIONS = [
  {
    id: "dq1",
    topicId: "comp-basic",
    prompt: "If `f(x)=2x+1` and `g(x)=x^2`, what is `f(g(x))`?",
    options: ["`2x^2+1`", "`(2x+1)^2`", "`x^2+1`", "`2x+2`"],
    correct: 0
  },
  {
    id: "dq2",
    topicId: "inverse-basic",
    prompt: "If `f(x)=3x-5`, then `f^-1(x)` is:",
    options: ["`(x+5)/3`", "`3x+5`", "`(x-5)/3`", "`1/(3x-5)`"],
    correct: 0
  },
  {
    id: "dq3",
    topicId: "trig-identities",
    prompt: "Which identity is correct?",
    options: ["`sin 2x = sin x + cos x`", "`cos 2x = 1 - 2sin^2x`", "`tan x = sin^2x / cos x`", "`sec x = 1 / sin x`"],
    correct: 1
  },
  {
    id: "dq4",
    topicId: "reverse-chain",
    prompt: "The fastest antiderivative of `6x e^(3x^2)` is:",
    options: ["`2e^(3x^2) + c`", "`e^(3x^2) + c`", "`3x^2 e^(3x^2) + c`", "`6e^(3x^2) + c`"],
    correct: 1
  },
  {
    id: "dq5",
    topicId: "stationary-points",
    prompt: "A stationary point occurs where:",
    options: ["`y=0`", "`d^2y/dx^2=0` always", "`dy/dx=0`", "`x=0`"],
    correct: 2
  },
  {
    id: "dq6",
    topicId: "root-iteration",
    prompt: "To show a root lies in `[a,b]`, the standard first move is to:",
    options: ["Differentiate the function", "Show `f(a)` and `f(b)` have opposite signs", "Set `f(a)=f(b)`", "Integrate the function"],
    correct: 1
  },
  {
    id: "dq7",
    topicId: "exp-models",
    prompt: "In a decay model `N = Ae^(-kt)`, the constant `A` usually represents:",
    options: ["Half-life", "Initial value", "Decay rate", "Final value"],
    correct: 1
  },
  {
    id: "dq8",
    topicId: "implicit-inverse-trig",
    prompt: "If `x = 2 sin y`, then differentiating with respect to `x` gives:",
    options: ["`1 = 2 cos y (dy/dx)`", "`dy/dx = 2 cos y`", "`dx/dy = 2 sin y`", "`1 = 2 sin y (dy/dx)`"],
    correct: 0
  }
];

const state = loadState();
state.ui = state.ui ?? { wizardOpen: !state.profile || !state.diagnostic, wizardStep: "target", selectedDay: 1 };
if (state.ui.wizardOpen && !state.ui.wizardStep) {
  state.ui.wizardStep = "target";
}

const elements = {
  wizardOverlay: document.getElementById("wizardOverlay"),
  wizardBody: document.getElementById("wizardBody"),
  wizardStepLabel: document.getElementById("wizardStepLabel"),
  wizardStepCount: document.getElementById("wizardStepCount"),
  resultsSummary: document.getElementById("resultsSummary"),
  resultsGrid: document.getElementById("resultsGrid"),
  planOutput: document.getElementById("planOutput"),
  topicViewer: document.getElementById("topicViewer"),
  rebuildPlanBtn: document.getElementById("rebuildPlanBtn"),
  reopenWizardBtn: document.getElementById("reopenWizardBtn"),
  resetStateBtn: document.getElementById("resetStateBtn"),
  skillTreeLegend: document.getElementById("skillTreeLegend"),
  skillTreeCanvas: document.getElementById("skillTreeCanvas"),
  dayMenu: document.getElementById("dayMenu"),
  dayDetailTitle: document.getElementById("dayDetailTitle"),
  planMode: document.getElementById("planMode"),
  projectedScore: document.getElementById("projectedScore"),
  bestTopic: document.getElementById("bestTopic")
};

init();

function init() {
  renderAll();
  bindEvents();
}

function bindEvents() {
  elements.rebuildPlanBtn.addEventListener("click", () => {
    if (!state.profile || !state.diagnostic) return;
    buildPlan();
    renderAll();
  });
  elements.reopenWizardBtn.addEventListener("click", () => {
    state.ui.wizardOpen = true;
    state.ui.wizardStep = "target";
    saveState();
    renderAll();
  });
  elements.resetStateBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  });
}

function buildPlan() {
  const topicStates = {};
  const profile = state.profile;
  const diagnostic = state.diagnostic;
  const mastery = state.mastery ?? {};

  TOPICS.forEach((topic) => {
    const diag = diagnostic.topicScores[topic.id];
    const diagRatio = diag ? diag.correct / diag.total : 0.35;
    const prior = startingLevelFactor(profile.startingLevel);
    const masteryAdjustment = mastery[topic.id] ?? diagRatio;
    const estimatedMastery = clamp((diagRatio * 0.65) + (prior * 0.2) + (masteryAdjustment * 0.15), 0.05, 0.95);
    const roi = ((topic.avgMarks * topic.frequency * topic.connectivity) / (topic.difficulty * topic.studyTime)).toFixed(2);
    const urgency = (1 - estimatedMastery) * Number(roi);
    topicStates[topic.id] = { estimatedMastery, roi: Number(roi), urgency };
  });

  TOPICS.forEach((topic) => {
    topicStates[topic.id].unlocked = isUnlocked(topic.id, topicStates);
    topicStates[topic.id].mastered = topicStates[topic.id].estimatedMastery >= GRAPH.unlockMasteryThreshold;
  });

  const orderedTopics = [...TOPICS].sort((a, b) => {
    const ta = topicStates[a.id];
    const tb = topicStates[b.id];
    const prereqPenaltyA = unresolvedPrereqCount(a, topicStates) * 0.18;
    const prereqPenaltyB = unresolvedPrereqCount(b, topicStates) * 0.18;
    const scoreA = ta.urgency - prereqPenaltyA - expensivePenalty(a, profile.daysLeft);
    const scoreB = tb.urgency - prereqPenaltyB - expensivePenalty(b, profile.daysLeft);
    return scoreB - scoreA;
  });

  const totalHours = profile.daysLeft * profile.hoursPerDay;
  const targetGap = profile.targetScore - projectedScoreBand(topicStates).mid;
  const topicsToStudy = orderedTopics.filter(
    (topic) => topicStates[topic.id].estimatedMastery < 0.86 && topicStates[topic.id].unlocked
  );

  const days = [];
  let topicIndex = 0;

  for (let day = 1; day <= profile.daysLeft; day += 1) {
    let remainingHours = profile.hoursPerDay;
    const tasks = [];

    while (remainingHours > 0.6 && topicIndex < topicsToStudy.length) {
      const topic = topicsToStudy[topicIndex];
      const status = topicStates[topic.id];
      const hoursNeeded = topic.studyTime <= 3 ? 0.8 : topic.studyTime <= 5 ? 1.2 : 1.6;
      const canFit = remainingHours >= 0.7 || tasks.length === 0;

      if (!canFit) break;

      const reviewNeeded = (state.mastery?.[topic.id] ?? status.estimatedMastery) < 0.58;
      tasks.push({
        id: `day-${day}-${topic.id}`,
        topicId: topic.id,
        title: topic.name,
        focus: taskFocus(topic, reviewNeeded),
        hours: Number(Math.min(hoursNeeded, Math.max(remainingHours, 0.8)).toFixed(1)),
        warning:
          topic.expensive || (topic.difficulty >= 7 && profile.daysLeft <= 6)
            ? "Time-cost warning: if score pressure is extreme, you may defer this once and come back later."
            : "",
        completed: Boolean(state.completedTasks?.[`day-${day}-${topic.id}`]),
        reviewNeeded
      });
      remainingHours -= hoursNeeded;
      topicIndex += 1;
    }

    if (day > 1) {
      const weakReviewed = findWeakTopicForReview(topicStates);
      if (weakReviewed) {
        tasks.push({
          id: `day-${day}-${weakReviewed.id}-review`,
          topicId: weakReviewed.id,
          title: `${weakReviewed.name} review`,
          focus: "10-minute retrieval + 1 past-paper attempt + self-rating update",
          hours: 0.5,
          warning: "",
          completed: Boolean(state.completedTasks?.[`day-${day}-${weakReviewed.id}-review`]),
          reviewNeeded: true
        });
      }
    }

    days.push({ day, tasks });
  }

  state.plan = {
    topicStates,
    orderedTopicIds: orderedTopics.map((topic) => topic.id),
    days,
    totalHours,
    targetGap
  };
  state.ui.selectedDay = Math.min(state.ui.selectedDay || 1, days.length || 1);
}

function renderAll() {
  renderWizard();
  renderHeaderStats();
  renderResults();
  renderSkillTree();
  renderDayMenu();
  renderPlan();
  renderTopicViewer(state.activeTopicId ?? state.plan?.orderedTopicIds?.[0] ?? null);
}

function renderWizard() {
  const open = state.ui.wizardOpen ?? (!state.profile || !state.diagnostic);
  elements.wizardOverlay.classList.toggle("hidden", !open);
  if (!open) return;

  const rawStep = state.ui.wizardStep || "target";
  const step = normalizeWizardStep(rawStep);
  const profile = state.profile ?? { targetScore: 60, daysLeft: 10, hoursPerDay: 3, startingLevel: "mixed" };
  const answers = state.diagnosticDraft ?? {};

  const stepMeta = wizardMeta(step);
  elements.wizardStepLabel.textContent = stepMeta.label;
  elements.wizardStepCount.textContent = `${stepMeta.index} / ${stepMeta.total}`;

  if (step === "target") {
    elements.wizardBody.innerHTML = wizardNumberStep({
      eyebrow: "Goal setup",
      title: "What score are you actually chasing?",
      note: "Set the mark target first. Everything else will be built backward from this constraint.",
      value: profile.targetScore,
      min: 30,
      max: 75,
      suffix: "/ 75",
      nextLabel: "Next: time left",
      inputId: "wizardNumber"
    });
    bindWizardNumber("targetScore", "days");
    return;
  }

  if (step === "days") {
    elements.wizardBody.innerHTML = wizardNumberStep({
      eyebrow: "Time pressure",
      title: "How many days do you have left?",
      note: "This determines whether the system prioritises safe marks or allows deeper topic investment.",
      value: profile.daysLeft,
      min: 1,
      max: 60,
      suffix: "days",
      nextLabel: "Next: daily capacity",
      inputId: "wizardNumber"
    });
    bindWizardNumber("daysLeft", "hours", "target");
    return;
  }

  if (step === "hours") {
    elements.wizardBody.innerHTML = wizardNumberStep({
      eyebrow: "Daily capacity",
      title: "How many hours per day can you really sustain?",
      note: "Use the real number, not the fantasy number.",
      value: profile.hoursPerDay,
      min: 1,
      max: 12,
      suffix: "hours / day",
      nextLabel: "Next: current level",
      inputId: "wizardNumber"
    });
    bindWizardNumber("hoursPerDay", "level", "days");
    return;
  }

  if (step === "level") {
    elements.wizardBody.innerHTML = `
      <div class="wizard-stage">
        <p class="section-tag">Current level</p>
        <h2>Which description is closest to your actual state?</h2>
        <p>This only sets the prior. The diagnostic will override it where needed.</p>
        <div class="choice-stack">
          ${[
            ["weak", "Weak", "Basics missing. Several topics are probably dead zones."],
            ["mixed", "Mixed", "Some chapters are fine. Others are unreliable or blank."],
            ["solid", "Solid", "Most of the syllabus is familiar. Need efficient conversion to marks."]
          ]
            .map(
              ([value, label, desc]) => `
                <button type="button" class="choice-btn ${profile.startingLevel === value ? "active" : ""}" data-level-value="${value}">
                  <strong>${label}</strong>
                  <div>${desc}</div>
                </button>
              `
            )
            .join("")}
        </div>
        <div class="wizard-actions">
          <button type="button" class="ghost-btn" data-wizard-back="hours">Back</button>
          <button type="button" class="primary-btn" id="wizardBeginDiagnostic">Start diagnostic</button>
        </div>
      </div>
    `;
    elements.wizardBody.querySelectorAll("[data-level-value]").forEach((button) => {
      button.addEventListener("click", () => {
        state.profile = { ...profile, startingLevel: button.getAttribute("data-level-value") };
        saveState();
        renderWizard();
      });
    });
    elements.wizardBody.querySelector("[data-wizard-back]").addEventListener("click", () => {
      state.ui.wizardStep = "hours";
      renderWizard();
    });
    elements.wizardBody.querySelector("#wizardBeginDiagnostic").addEventListener("click", () => {
      state.profile = { ...profile };
      state.ui.wizardStep = "diag-0";
      saveState();
      renderWizard();
    });
    return;
  }

  if (step === "finish") {
    elements.wizardBody.innerHTML = `
      <div class="wizard-stage">
        <p class="section-tag">Plan build</p>
        <h2>Building your score-first plan...</h2>
        <p>We are converting your goal, time pressure, and diagnostic leaks into a daily route.</p>
      </div>
    `;
    finalizeDiagnostic();
    return;
  }

  if (step.startsWith("diag-")) {
    const index = Number(step.split("-")[1]);
    const question = DIAGNOSTIC_QUESTIONS[index];
    if (!question) {
      finalizeDiagnostic();
      return;
    }
    elements.wizardBody.innerHTML = `
      <div class="wizard-stage">
        <p class="section-tag">Diagnostic ${index + 1}</p>
        <h2>${question.prompt}</h2>
        <p>One quick signal is enough here. We are trying to locate likely scoring leaks fast.</p>
        <div class="choice-stack">
          ${question.options
            .map(
              (option, optionIndex) => `
                <button type="button" class="choice-btn ${answers[question.id] === optionIndex ? "active" : ""}" data-answer-value="${optionIndex}">
                  ${option}
                </button>
              `
            )
            .join("")}
        </div>
        <div class="wizard-actions">
          <button type="button" class="ghost-btn" ${index === 0 ? "data-wizard-back='level'" : `data-wizard-back='diag-${index - 1}'`}>Back</button>
          <button type="button" class="primary-btn" id="wizardNextDiagnostic" disabled>${index === DIAGNOSTIC_QUESTIONS.length - 1 ? "Build plan" : "Next check"}</button>
        </div>
      </div>
    `;
    let selected = answers[question.id];
    const nextButton = elements.wizardBody.querySelector("#wizardNextDiagnostic");
    if (selected !== undefined) nextButton.disabled = false;
    elements.wizardBody.querySelectorAll("[data-answer-value]").forEach((button) => {
      button.addEventListener("click", () => {
        selected = Number(button.getAttribute("data-answer-value"));
        state.diagnosticDraft = { ...answers, [question.id]: selected };
        saveState();
        renderWizard();
      });
    });
    elements.wizardBody.querySelector("[data-wizard-back]").addEventListener("click", () => {
      state.ui.wizardStep = elements.wizardBody.querySelector("[data-wizard-back]").getAttribute("data-wizard-back");
      saveState();
      renderWizard();
    });
    nextButton.addEventListener("click", () => {
      state.ui.wizardStep = index === DIAGNOSTIC_QUESTIONS.length - 1 ? "finish" : `diag-${index + 1}`;
      saveState();
      renderWizard();
    });
  }
}

function normalizeWizardStep(step) {
  const allowed = new Set(["target", "days", "hours", "level", "finish", "done"]);
  if (allowed.has(step)) return step;
  if (typeof step === "string" && /^diag-\d+$/.test(step)) return step;
  state.ui.wizardStep = "target";
  return "target";
}

function wizardMeta(step) {
  if (step === "target") return { label: "Goal", index: 1, total: 12 };
  if (step === "days") return { label: "Time left", index: 2, total: 12 };
  if (step === "hours") return { label: "Capacity", index: 3, total: 12 };
  if (step === "level") return { label: "Current level", index: 4, total: 12 };
  if (step.startsWith("diag-")) return { label: "Diagnostic", index: 5 + Number(step.split("-")[1]), total: 12 };
  return { label: "Build", index: 12, total: 12 };
}

function wizardNumberStep({ eyebrow, title, note, value, min, max, suffix, nextLabel, inputId }) {
  return `
    <div class="wizard-stage">
      <p class="section-tag">${eyebrow}</p>
      <h2>${title}</h2>
      <p>${note}</p>
      <div class="wizard-choice">
        <input class="wizard-input" id="${inputId}" type="number" min="${min}" max="${max}" value="${value}" />
        <strong>${suffix}</strong>
      </div>
      <div class="wizard-actions">
        <div></div>
        <button type="button" class="primary-btn" id="wizardNext">${nextLabel}</button>
      </div>
    </div>
  `;
}

function bindWizardNumber(field, nextStep, backStep) {
  const input = elements.wizardBody.querySelector("#wizardNumber");
  const next = elements.wizardBody.querySelector("#wizardNext");
  if (backStep) {
    const back = document.createElement("button");
    back.type = "button";
    back.className = "ghost-btn";
    back.textContent = "Back";
    back.addEventListener("click", () => {
      state.ui.wizardStep = backStep;
      saveState();
      renderWizard();
    });
    elements.wizardBody.querySelector(".wizard-actions").prepend(back);
  }
  next.addEventListener("click", () => {
    const value = Number(input.value);
    state.profile = {
      ...(state.profile ?? { startingLevel: "mixed" }),
      [field]: value
    };
    state.ui.wizardStep = nextStep;
    saveState();
    renderWizard();
  });
}

function finalizeDiagnostic() {
  const answers = state.diagnosticDraft ?? {};
  let correctCount = 0;
  const topicScores = {};
  DIAGNOSTIC_QUESTIONS.forEach((question) => {
    const answer = answers[question.id] ?? null;
    if (!topicScores[question.topicId]) topicScores[question.topicId] = { correct: 0, total: 0 };
    topicScores[question.topicId].total += 1;
    if (answer === question.correct) {
      correctCount += 1;
      topicScores[question.topicId].correct += 1;
    }
  });
  state.diagnostic = { answers, correctCount, topicScores };
  state.ui.wizardOpen = false;
  state.ui.wizardStep = "done";
  delete state.diagnosticDraft;
  buildPlan();
  saveState();
  renderAll();
}

function renderHeaderStats() {
  if (!state.profile || !state.plan) {
    elements.planMode.textContent = "Awaiting setup";
    elements.projectedScore.textContent = "--";
    elements.bestTopic.textContent = "--";
    return;
  }
  const band = projectedScoreBand(state.plan.topicStates);
  const bestTopic = TOPICS.find((topic) => topic.id === state.plan.orderedTopicIds[0]);
  elements.planMode.textContent = state.profile.daysLeft <= 5 ? "Emergency cram" : state.profile.daysLeft <= 12 ? "Compressed build" : "Layered build";
  elements.projectedScore.textContent = `${band.low}-${band.high} / 75`;
  elements.bestTopic.textContent = bestTopic ? bestTopic.name : "--";
}

function renderResults() {
  if (!state.profile || !state.diagnostic || !state.plan) {
    elements.resultsSummary.classList.remove("hidden");
    elements.resultsGrid.classList.add("hidden");
    elements.resultsSummary.textContent = "Your plan will appear here after the diagnostic.";
    return;
  }

  const band = projectedScoreBand(state.plan.topicStates);
  const weakTopics = TOPICS
    .filter((topic) => state.plan.topicStates[topic.id].estimatedMastery < 0.45)
    .slice(0, 3)
    .map((topic) => topic.name);

  elements.resultsSummary.classList.remove("hidden");
  elements.resultsSummary.innerHTML = `
    <strong>Current read:</strong>
    Diagnostic score ${state.diagnostic.correctCount}/${DIAGNOSTIC_QUESTIONS.length}. 
    Projected current band: <strong>${band.low}-${band.high}/75</strong>.
    Main leak points: <strong>${weakTopics.join(", ") || "none obvious"}</strong>.
    The generated plan biases toward fast marks first, but still protects the prerequisite order.
  `;

  const targetGap = Math.max(0, state.profile.targetScore - band.mid);
  const highRoi = TOPICS.find((topic) => topic.id === state.plan.orderedTopicIds[0]);
  const deferrable = TOPICS.filter((topic) => topic.expensive || topic.difficulty >= 7)
    .map((topic) => topic.name)
    .slice(0, 3)
    .join(", ");

  elements.resultsGrid.classList.remove("hidden");
  elements.resultsGrid.innerHTML = `
    <article class="result-card">
      <span class="tag ${targetGap > 10 ? "high" : targetGap > 4 ? "medium" : "low"}">Score Gap</span>
      <strong>${targetGap}</strong>
      <p>Marks still needed to hit your target, based on the prototype model.</p>
    </article>
    <article class="result-card">
      <span class="tag low">Best First Move</span>
      <strong>${highRoi ? highRoi.name : "--"}</strong>
      <p>Highest combined score return after weakness and prerequisite adjustment.</p>
    </article>
    <article class="result-card">
      <span class="tag medium">Optional Deferral</span>
      <strong>${state.profile.daysLeft <= 6 ? "Active" : "Available"}</strong>
      <p>${deferrable || "No heavy topics flagged yet."}</p>
    </article>
  `;
}

function renderSkillTree() {
  elements.skillTreeLegend.innerHTML = `
    <span class="tag low">Mastered</span>
    <span class="tag medium">Unlocked</span>
    <span class="tag">Locked</span>
    <span class="tag high">Selected</span>
  `;

  if (!state.plan) {
    elements.skillTreeCanvas.className = "skilltree-canvas empty-state";
    elements.skillTreeCanvas.textContent = "Finish the setup and diagnostic to unlock the tree state.";
    return;
  }

  const stageWidth = 1180;
  const stageHeight = 600;
  const colWidth = 250;
  const rowHeight = 102;
  const originX = 42;
  const originY = 64;
  const positions = {};

  TOPICS.forEach((topic) => {
    positions[topic.id] = {
      x: originX + topic.tier * colWidth,
      y: originY + topic.lane * rowHeight
    };
  });

  const links = TOPICS.flatMap((topic) =>
    topic.prerequisites.map((prereqId) => {
      const from = positions[prereqId];
      const to = positions[topic.id];
      const fromState = state.plan.topicStates[prereqId];
      const toState = state.plan.topicStates[topic.id];
      const cls = fromState.mastered ? "ready" : toState.unlocked ? "active" : "locked";
      return `<path class="skilltree-link ${cls}" d="${curvePath(from.x + 198, from.y + 56, to.x, to.y + 56)}" />`;
    })
  ).join("");

  const labels = [...new Set(TOPICS.map((topic) => topic.tier))]
    .map((tier) => `<div class="tree-column-label" style="left:${originX + tier * colWidth}px;">Tier ${tier + 1}</div>`)
    .join("");

  const nodes = TOPICS.map((topic) => {
    const pos = positions[topic.id];
    const status = nodeStatus(topic.id, state.plan.topicStates);
    const active = state.activeTopicId === topic.id ? "active" : "";
    const prereqNames = topic.prerequisites.map((id) => TOPIC_MAP[id]?.name).join(", ");
    return `
      <button
        type="button"
        class="skill-node ${status} ${active}"
        data-skill-node="${topic.id}"
        style="left:${pos.x}px; top:${pos.y}px;"
      >
        <div class="node-topline">
          <span class="node-module">${topic.module}</span>
          <span class="tag ${status === "mastered" ? "low" : status === "ready" ? "medium" : ""}">
            ${status === "mastered" ? "Mastered" : status === "ready" ? "Ready" : "Locked"}
          </span>
        </div>
        <div>
          <strong>${topic.name}</strong>
          <small>${topic.prerequisites.length ? `Needs: ${prereqNames}` : "No prerequisite lock"}</small>
        </div>
        <div class="node-metrics">ROI ${state.plan.topicStates[topic.id].roi.toFixed(2)} · ${topic.avgMarks} marks</div>
      </button>
    `;
  }).join("");

  elements.skillTreeCanvas.className = "skilltree-canvas";
  elements.skillTreeCanvas.innerHTML = `
    <div class="skilltree-stage" style="width:${stageWidth}px; height:${stageHeight}px;">
      ${labels}
      <svg class="skilltree-svg" viewBox="0 0 ${stageWidth} ${stageHeight}" preserveAspectRatio="none">
        ${links}
      </svg>
      ${nodes}
    </div>
  `;

  elements.skillTreeCanvas.querySelectorAll("[data-skill-node]").forEach((button) => {
    button.addEventListener("click", () => {
      const topicId = button.getAttribute("data-skill-node");
      state.activeTopicId = topicId;
      saveState();
      renderSkillTree();
      renderTopicViewer(topicId);
    });
  });
}

function renderDayMenu() {
  if (!state.plan) {
    elements.dayMenu.className = "day-menu empty-state";
    elements.dayMenu.textContent = "Finish the setup and diagnostic to unlock the plan.";
    return;
  }
  const selected = state.ui.selectedDay || 1;
  elements.dayMenu.className = "day-menu";
  elements.dayMenu.innerHTML = state.plan.days
    .map((day) => {
      const active = day.day === selected ? "active" : "";
      return `
        <button type="button" class="day-menu-btn ${active}" data-day-select="${day.day}">
          <strong>DAY ${day.day}</strong>
          <small>${sumTaskHours(day.tasks)}h / ${day.tasks.length} tasks</small>
        </button>
      `;
    })
    .join("");
  elements.dayMenu.querySelectorAll("[data-day-select]").forEach((button) => {
    button.addEventListener("click", () => {
      state.ui.selectedDay = Number(button.getAttribute("data-day-select"));
      saveState();
      renderPlan();
      renderDayMenu();
    });
  });
}

function renderPlan() {
  if (!state.plan) {
    elements.rebuildPlanBtn.disabled = true;
    elements.planOutput.classList.remove("hidden");
    elements.planOutput.textContent = "No plan yet.";
    return;
  }

  elements.rebuildPlanBtn.disabled = false;
  const selectedDay = state.plan.days.find((day) => day.day === (state.ui.selectedDay || 1)) ?? state.plan.days[0];
  elements.dayDetailTitle.textContent = selectedDay ? `DAY ${selectedDay.day}` : "Daily Plan";
  const html = selectedDay
    ? `
      <article class="day-card day-detail">
        <div class="day-head">
          <div>
            <p class="section-tag">Day ${selectedDay.day}</p>
            <h3>${selectedDay.day <= 2 ? "Build scoring floor" : selectedDay.day >= state.profile.daysLeft - 1 ? "Convert and consolidate" : "Patch leaks and convert marks"}</h3>
          </div>
          <div class="subtle">${sumTaskHours(selectedDay.tasks)}h planned</div>
        </div>
        <div class="task-list">
          ${selectedDay.tasks.length ? selectedDay.tasks.map(renderTaskItem).join("") : `<div class="empty-state">Buffer / timed mixed paper / error log review.</div>`}
        </div>
      </article>
    `
    : `<div class="empty-state">No plan yet.</div>`;
  elements.planOutput.innerHTML = html;
  elements.planOutput.classList.remove("hidden");

  elements.planOutput.querySelectorAll("[data-open-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      const topicId = button.getAttribute("data-open-topic");
      state.activeTopicId = topicId;
      saveState();
      renderTopicViewer(topicId);
    });
  });

  elements.planOutput.querySelectorAll("[data-task-check]").forEach((input) => {
    input.addEventListener("change", () => {
      const id = input.getAttribute("data-task-check");
      state.completedTasks = state.completedTasks ?? {};
      state.completedTasks[id] = input.checked;
      saveState();
    });
  });
}

function renderTaskItem(task) {
  return `
    <label class="task-item">
      <input type="checkbox" data-task-check="${task.id}" ${task.completed ? "checked" : ""} />
      <div>
        <div class="task-title">${task.title}</div>
        <div class="task-meta">${task.focus}</div>
        <div class="task-meta">${task.hours}h allocation</div>
        ${task.warning ? `<div class="task-warning">${task.warning}</div>` : ""}
      </div>
      <button type="button" class="ghost-btn" data-open-topic="${task.topicId}">Open topic</button>
    </label>
  `;
}

function renderTopicViewer(topicId) {
  if (!topicId) {
    elements.topicViewer.className = "empty-state";
    elements.topicViewer.textContent = "Select a topic from the generated plan.";
    return;
  }

  const topic = TOPICS.find((entry) => entry.id === topicId);
  if (!topic) return;

  state.activeTopicId = topicId;
  const mastery = state.mastery?.[topicId] ?? state.plan?.topicStates?.[topicId]?.estimatedMastery ?? 0.35;
  const levelLabel = mastery >= 0.8 ? "Secure" : mastery >= 0.55 ? "Usable but shaky" : "Leak";
  const levelClass = mastery >= 0.8 ? "low" : mastery >= 0.55 ? "medium" : "high";
  const unlocked = state.plan?.topicStates?.[topicId]?.unlocked;
  const prereqNames = topic.prerequisites.map((id) => TOPIC_MAP[id]?.name).join(", ");

  elements.topicViewer.className = "topic-viewer";
  elements.topicViewer.innerHTML = `
    <article class="topic-card">
      <div class="day-head">
        <div>
          <p class="section-tag">${topic.module}</p>
          <h3>${topic.name}</h3>
        </div>
        <span class="tag ${levelClass}">${levelLabel}</span>
      </div>
      <div class="topic-grid">
        <div>
          <p>${topic.explanation}</p>
          <p class="subtle">${unlocked ? "Unlocked in the tree." : `Locked until: ${prereqNames}`}</p>
          <div class="control-row">
            <div>
              <strong>Self-rating after work</strong>
              <div class="score-buttons">
                ${[0.25, 0.5, 0.75, 0.95]
                  .map((value) => {
                    const label = value === 0.25 ? "Still lost" : value === 0.5 ? "Half there" : value === 0.75 ? "Mostly fine" : "Secure";
                    const active = Math.abs(mastery - value) < 0.09 ? "active" : "";
                    return `<button type="button" class="score-btn ${active}" data-rate-topic="${topic.id}" data-rate-value="${value}">${label}</button>`;
                  })
                  .join("")}
              </div>
            </div>
          </div>
        </div>
        <div>
          <div class="metric-row"><span>Difficulty</span><strong>${topic.difficulty}/10</strong></div>
          <div class="metric-row"><span>Learning cost</span><strong>${topic.studyTime}/10</strong></div>
          <div class="metric-row"><span>Connectivity</span><strong>${topic.connectivity}/10</strong></div>
          <div class="metric-row"><span>Avg marks when visible</span><strong>${topic.avgMarks}</strong></div>
          <div class="metric-row"><span>Frequency</span><strong>${topic.frequency}/10</strong></div>
        </div>
      </div>
    </article>
    <article class="topic-card">
      <p class="section-tag">Drill Ladder</p>
      <div class="drill-stack">
        ${topic.drills
          .map(
            (drill, index) => `
              <div class="drill-card">
                <strong>Step ${index + 1}</strong>
                <p>${drill}</p>
              </div>
            `
          )
          .join("")}
      </div>
    </article>
    <article class="topic-card">
      <p class="section-tag">Past Paper Jump</p>
      <div class="paper-stack">
        ${topic.pastPapers
          .map(
            (paper) => `
              <div class="paper-card">
                <strong>${paper.label}</strong>
                <p>Go straight to a real paper after the scaffold drills.</p>
                <a href="${paper.href}" target="_blank" rel="noreferrer">Open local PDF</a>
              </div>
            `
          )
          .join("")}
      </div>
    </article>
  `;

  elements.topicViewer.querySelectorAll("[data-rate-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.getAttribute("data-rate-topic");
      const value = Number(button.getAttribute("data-rate-value"));
      state.mastery = state.mastery ?? {};
      state.mastery[id] = value;
      saveState();
      buildPlan();
      renderAll();
    });
  });
}

function taskFocus(topic, reviewNeeded) {
  const base = reviewNeeded
    ? "Patch the blind spot: explanation -> scaffold drill -> one real-paper jump"
    : "Convert to marks: compressed explanation -> two drills -> one real-paper attempt";
  return `${base}.`;
}

function projectedScoreBand(topicStates) {
  const masteryValues = Object.values(topicStates).map((entry) => entry.estimatedMastery);
  const avgMastery = masteryValues.reduce((sum, value) => sum + value, 0) / masteryValues.length;
  const mid = Math.round(34 + avgMastery * 34);
  return {
    low: clamp(Math.round(mid - 5), 0, 75),
    mid: clamp(mid, 0, 75),
    high: clamp(Math.round(mid + 5), 0, 75)
  };
}

function unresolvedPrereqCount(topic, topicStates) {
  return topic.prerequisites.filter((id) => (topicStates[id]?.estimatedMastery ?? 0) < 0.55).length;
}

function isUnlocked(topicId, topicStates) {
  const topic = TOPIC_MAP[topicId];
  if (!topic || topic.prerequisites.length === 0) return true;
  return topic.prerequisites.every(
    (id) => (topicStates[id]?.estimatedMastery ?? 0) >= GRAPH.unlockMasteryThreshold
  );
}

function nodeStatus(topicId, topicStates) {
  const node = topicStates[topicId];
  if (!node) return "locked";
  if (node.mastered) return "mastered";
  if (node.unlocked) return "ready";
  return "locked";
}

function curvePath(x1, y1, x2, y2) {
  const dx = Math.max(40, (x2 - x1) * 0.45);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

function expensivePenalty(topic, daysLeft) {
  if (!topic.expensive && topic.difficulty < 7) return 0;
  return daysLeft <= 5 ? 0.9 : daysLeft <= 8 ? 0.45 : 0.12;
}

function findWeakTopicForReview(topicStates) {
  return TOPICS
    .filter((topic) => topicStates[topic.id].estimatedMastery < 0.7)
    .sort((a, b) => topicStates[a.id].estimatedMastery - topicStates[b.id].estimatedMastery)[0];
}

function sumTaskHours(tasks) {
  return tasks.reduce((sum, task) => sum + task.hours, 0).toFixed(1);
}

function startingLevelFactor(level) {
  if (level === "solid") return 0.72;
  if (level === "mixed") return 0.48;
  return 0.28;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
