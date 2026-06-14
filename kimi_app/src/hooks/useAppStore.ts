import { useState, useCallback, useEffect } from 'react';
import type { AppState, OnboardingData, DiagnosticResult, DayPlan, LearningItem, KnowledgeState, PlanResetSnapshot } from '@/types';
import { generateLearningPlan, updateKnowledgeState, insertReviewTasks, syncDayStatuses, canStartDayItem } from '@/data/planGenerator';
import { knowledgeBase, unlockMasteryThreshold } from '@/data/knowledgeBase';

const ACCOUNTS_KEY = 'edexcel-p3-prep-accounts';
const ACTIVE_USER_KEY = 'edexcel-p3-active-user';
const STORAGE_RESET_KEY = 'edexcel-p3-storage-reset-version';
const STORAGE_RESET_VERSION = '2026-05-24-clear-all-users';

// Track practice performance for dynamic adjustment
interface PracticeRecord {
  knowledgeId: string;
  correct: number;
  total: number;
  timestamp: string;
}

type PersistedAppState = Omit<AppState, 'currentUser'>;

interface StoredAccount {
  password: string;
  appState: PersistedAppState | null;
  updatedAt: string;
}

const getInitialState = (): AppState => ({
  currentView: 'welcome',
  currentUser: null,
  onboarding: null,
  diagnostic: null,
  learningPlan: [],
  currentDayIndex: 0,
  currentItemIndex: 0,
  knowledgeState: {},
  userAnswers: {},
  practiceRecords: [],
  currentReport: null,
  postponedItems: [] as string[],
  baselineSnapshot: null
});

function createBaselineSnapshot(state: AppState): PlanResetSnapshot {
  return {
    onboarding: state.onboarding,
    diagnostic: state.diagnostic,
    learningPlan: state.learningPlan,
    currentDayIndex: 0,
    currentItemIndex: 0,
    knowledgeState: state.knowledgeState,
    userAnswers: {},
    practiceRecords: state.practiceRecords,
    currentReport: null,
    postponedItems: []
  };
}

function stripCurrentUser(state: AppState): PersistedAppState {
  const { currentUser: _currentUser, ...persisted } = state;
  return persisted;
}

function loadAccounts(): Record<string, StoredAccount> {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '{}') as Record<string, StoredAccount>;
  } catch {
    return {};
  }
}

function saveAccounts(accounts: Record<string, StoredAccount>) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function clearAllAccountsOnce() {
  try {
    const appliedVersion = localStorage.getItem(STORAGE_RESET_KEY);
    if (appliedVersion === STORAGE_RESET_VERSION) return;

    localStorage.removeItem(ACCOUNTS_KEY);
    localStorage.removeItem(ACTIVE_USER_KEY);
    localStorage.setItem(STORAGE_RESET_KEY, STORAGE_RESET_VERSION);
  } catch {
    /* ignore */
  }
}

function normaliseLegacyDay(day: DayPlan) {
  const grouped = new Map<string, LearningItem[]>();

  for (const item of day.items) {
    const key = item.knowledgeId === 'review' ? item.id : item.knowledgeId;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key)!.push(item);
  }

  const items = Array.from(grouped.values()).map((group) => {
    if (group[0].knowledgeId === 'review') return group[0];
    if (group.length === 1 && group[0].type === 'knowledge') return group[0];

    const learnItem = group.find((item) => item.type === 'learn');
    const practiceItem = group.find((item) => item.type === 'practice');
    const examItem = group.find((item) => item.type === 'exam');
    const first = group[0];

    const resolvedTitle =
      learnItem?.title ||
      practiceItem?.title?.replace(/^Practice:\s*/, '') ||
      examItem?.title?.replace(/^Exam Q:\s*/, '') ||
      first.title;

    const resolvedStatus: LearningItem['status'] = group.every((item) => item.status === 'completed')
      ? 'completed'
      : group.some((item) => item.status === 'in_progress')
      ? 'in_progress'
      : group.every((item) => item.status === 'skipped')
      ? 'skipped'
      : 'pending';

    return {
      id: `${first.knowledgeId}-knowledge`,
      knowledgeId: first.knowledgeId,
      type: 'knowledge' as const,
      title: resolvedTitle,
      description: learnItem?.description || first.description,
      estimatedMinutes: group.reduce((sum, item) => sum + item.estimatedMinutes, 0),
      priority: first.priority,
      status: resolvedStatus,
      content: learnItem?.content,
      practiceQuestions: practiceItem?.questions || [],
      examQuestions: examItem?.questions || [],
      questions: [...(practiceItem?.questions || []), ...(examItem?.questions || [])],
      roiScore: first.roiScore,
      skipReason: group.find((item) => item.skipReason)?.skipReason
    };
  });

  return {
    ...day,
    items,
    completedItems: items.filter((item) => item.status === 'completed').length,
    estimatedHours: Math.round(items.reduce((sum, item) => sum + item.estimatedMinutes, 0) / 6) / 10
  };
}

function normaliseLoadedState(state: AppState): AppState {
  const hasUnknownKnowledgeIds = (state.learningPlan || []).some((day) =>
    day.items.some((item) => item.knowledgeId !== 'review' && !knowledgeBase.some((point) => point.id === item.knowledgeId))
  );

  const learningPlan = hasUnknownKnowledgeIds && state.onboarding && state.diagnostic
    ? generateLearningPlan({
        targetScore: state.onboarding.targetScore,
        daysAvailable: state.onboarding.daysAvailable,
        moduleScores: state.diagnostic.moduleScores
      })
    : (state.learningPlan || []).map(normaliseLegacyDay);

  const currentDay = learningPlan[state.currentDayIndex];
  const safeItemIndex = currentDay
    ? Math.min(state.currentItemIndex, Math.max(0, currentDay.items.length - 1))
    : 0;

  return {
    ...state,
    learningPlan: syncDayStatuses(learningPlan, state.knowledgeState),
    currentItemIndex: safeItemIndex
  };
}

function loadState(): AppState {
  try {
    clearAllAccountsOnce();
    localStorage.removeItem(ACTIVE_USER_KEY);
  } catch { /* ignore */ }
  return getInitialState();
}

function saveState(state: AppState) {
  try {
    if (!state.currentUser) return;
    const accounts = loadAccounts();
    const existing = accounts[state.currentUser];
    if (!existing) return;
    accounts[state.currentUser] = {
      ...existing,
      appState: stripCurrentUser(state),
      updatedAt: new Date().toISOString()
    };
    saveAccounts(accounts);
    localStorage.setItem(ACTIVE_USER_KEY, state.currentUser);
  } catch { /* ignore */ }
}

export function useAppStore() {
  const [state, setState] = useState<AppState>(loadState);

  useEffect(() => { saveState(state); }, [state]);

  const navigateTo = useCallback((view: AppState['currentView']) => {
    setState(p => ({ ...p, currentView: view }));
  }, []);

  const signIn = useCallback((username: string, password: string) => {
    const accounts = loadAccounts();
    const account = accounts[username];
    if (!account) return { ok: false, message: '账号不存在。' };
    if (account.password !== password) return { ok: false, message: '密码不正确。' };

    localStorage.setItem(ACTIVE_USER_KEY, username);
    const nextState = account.appState
      ? normaliseLoadedState({
          ...getInitialState(),
          ...account.appState,
          currentUser: username
        })
      : {
          ...getInitialState(),
          currentUser: username,
          currentView: 'onboarding' as const
        };

    setState(nextState);
    return { ok: true };
  }, []);

  const signUp = useCallback((username: string, password: string) => {
    const accounts = loadAccounts();
    if (accounts[username]) return { ok: false, message: '用户名已存在。' };

    accounts[username] = {
      password,
      appState: {
        ...stripCurrentUser({
          ...getInitialState(),
          currentUser: username,
          currentView: 'onboarding'
        })
      },
      updatedAt: new Date().toISOString()
    };
    saveAccounts(accounts);
    localStorage.setItem(ACTIVE_USER_KEY, username);
    setState({
      ...getInitialState(),
      currentUser: username,
      currentView: 'onboarding'
    });
    return { ok: true };
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem(ACTIVE_USER_KEY);
    setState(getInitialState());
  }, []);

  const completeOnboarding = useCallback((data: OnboardingData) => {
    setState(p => ({ ...p, onboarding: data, currentView: 'diagnostic' }));
  }, []);

  const completeDiagnostic = useCallback((result: DiagnosticResult) => {
    setState(p => {
      if (!p.onboarding) return p;
      const adjustedKnowledgeState = { ...p.knowledgeState };
      for (const [knowledgeId, rawMastery] of Object.entries(result.knowledgeMasteryMap || {})) {
        adjustedKnowledgeState[knowledgeId] = {
          ...(adjustedKnowledgeState[knowledgeId] || { practiced: false, skipped: false }),
          mastery: rawMastery,
          practiced: true,
          skipped: false,
          lastReviewed: new Date().toISOString(),
          practiceCorrect: adjustedKnowledgeState[knowledgeId]?.practiceCorrect || 0,
          practiceTotal: adjustedKnowledgeState[knowledgeId]?.practiceTotal || 0
        };
      }
      const plan = generateLearningPlan({
        targetScore: p.onboarding.targetScore,
        daysAvailable: p.onboarding.daysAvailable,
        moduleScores: result.moduleScores
      });
      const nextState: AppState = {
        ...p,
        diagnostic: result,
        knowledgeState: adjustedKnowledgeState,
        learningPlan: syncDayStatuses(plan, adjustedKnowledgeState),
        currentView: 'plan'
      };
      return {
        ...nextState,
        baselineSnapshot: createBaselineSnapshot(nextState)
      };
    });
  }, []);

  const startDay = useCallback((dayIndex: number) => {
    setState(p => {
      const day = p.learningPlan[dayIndex];
      if (!day) return p;

      const firstStartableIndex = day.items.findIndex((item, itemIndex) => {
        if (item.status === 'completed' || item.status === 'skipped') return false;
        return canStartDayItem(day, itemIndex, p.knowledgeState);
      });

      return {
        ...p,
        currentDayIndex: dayIndex,
        currentItemIndex: firstStartableIndex >= 0 ? firstStartableIndex : 0,
        currentView: 'learning'
      };
    });
  }, []);

  const startTask = useCallback((dayIndex: number, itemIndex: number) => {
    setState(p => {
      const day = p.learningPlan[dayIndex];
      if (!day || itemIndex < 0 || itemIndex >= day.items.length) return p;
      return {
        ...p,
        currentDayIndex: dayIndex,
        currentItemIndex: itemIndex,
        currentView: 'learning'
      };
    });
  }, []);

  const completeItem = useCallback((skipReason?: string, autoAdvance = true) => {
    setState(p => {
      const plan = [...p.learningPlan];
      const day = { ...plan[p.currentDayIndex] };
      const items = [...day.items];
      const item = { ...items[p.currentItemIndex] };

      item.status = skipReason ? 'skipped' : 'completed';
      if (skipReason) item.skipReason = skipReason;
      items[p.currentItemIndex] = item;
      day.items = items;
      day.completedItems = items.filter(i => i.status === 'completed').length;
      plan[p.currentDayIndex] = day;

      // Update knowledge state
      let newKS = { ...p.knowledgeState };
      if (item.knowledgeId && item.knowledgeId !== 'review') {
        // Count correct answers from userAnswers
        const qs = item.questions || [];
        let correct = 0;
        let total = 0;
        for (const q of qs) {
          total++;
          const selected = p.userAnswers[q.id] || [];
          const isCorrect = selected.length > 0 && JSON.stringify(selected.sort()) === JSON.stringify(q.correctAnswers.sort());
          if (isCorrect) correct++;
        }
        // Fallback: if no questions, mark as practiced
        if (total === 0 && item.type === 'learn') {
          correct = 1; total = 1; // Learn items count as correct
        }
        newKS = updateKnowledgeState({ ...p, knowledgeState: newKS }, item.knowledgeId, correct, total);
      }

      // Record practice performance
      const newRecords = [...(p.practiceRecords || [])];
      if (item.knowledgeId && item.knowledgeId !== 'review' && item.questions && item.questions.length > 0) {
        let correct = 0; let total = 0;
        for (const q of item.questions) {
          total++;
          const selected = p.userAnswers[q.id] || [];
          if (selected.length > 0 && JSON.stringify(selected.sort()) === JSON.stringify(q.correctAnswers.sort())) correct++;
        }
        newRecords.push({ knowledgeId: item.knowledgeId, correct, total, timestamp: new Date().toISOString() });
      }

      const allDone = items.every(i => i.status === 'completed' || i.status === 'skipped');
      if (allDone) {
        day.status = 'completed';
        plan[p.currentDayIndex] = day;

        // Generate daily report
        const report = generateDailyReport(day, items, newKS, newRecords);

        // Dynamic plan adjustment: insert review for weak knowledge points
        const adjustedPlan = adjustPlanBasedOnPerformance(plan, newKS, p.currentDayIndex);

        return {
          ...p,
          learningPlan: syncDayStatuses(adjustedPlan, newKS),
          knowledgeState: newKS,
          practiceRecords: newRecords,
          currentReport: report,
          currentView: 'report'
        };
      }

      const nextIdx = items.findIndex((it, idx) => idx > p.currentItemIndex && it.status === 'pending' && canStartDayItem(day, idx, newKS));
      const fallbackPendingIdx = items.findIndex((it, idx) => it.status === 'pending' && canStartDayItem(day, idx, newKS));
      return {
        ...p,
        learningPlan: syncDayStatuses(plan, newKS),
        currentItemIndex: autoAdvance
          ? (nextIdx >= 0 ? nextIdx : fallbackPendingIdx >= 0 ? fallbackPendingIdx : p.currentItemIndex)
          : p.currentItemIndex,
        knowledgeState: newKS,
        practiceRecords: newRecords
      };
    });
  }, []);

  // Postpone a difficult knowledge point to later in the plan
  const postponeItem = useCallback(() => {
    setState(p => {
      const plan = [...p.learningPlan];
      const day = { ...plan[p.currentDayIndex] };
      const items = [...day.items];
      const item = items[p.currentItemIndex];
      if (!item) return p;

      const knowledgeId = item.knowledgeId;

      // Remove this item from current day
      const filteredItems = items.filter((_, idx) => idx !== p.currentItemIndex);
      day.items = filteredItems;
      day.completedItems = filteredItems.filter(i => i.status === 'completed').length;
      plan[p.currentDayIndex] = day;

      // Add postponed item to the last pool (or create a buffer area)
      const lastDayIdx = plan.length - 1;
      if (lastDayIdx > p.currentDayIndex) {
        const lastDay = { ...plan[lastDayIdx] };
        lastDay.items = [...lastDay.items, { ...item, status: 'pending', id: `${item.id}-postponed` }];
        lastDay.estimatedHours = Math.round(lastDay.items.reduce((s, i) => s + i.estimatedMinutes, 0) / 6) / 10;
        if (lastDay.status === 'locked') {
          lastDay.status = 'available';
        }
        plan[lastDayIdx] = lastDay;
      } else {
        // Create a new buffer area
        plan.push({
          day: plan.length + 1,
          title: `Buffer Area`,
          subtitle: 'Postponed topics',
          items: [{ ...item, status: 'pending', id: `${item.id}-postponed` }],
          estimatedHours: Math.round(item.estimatedMinutes / 6) / 10,
          status: 'available',
          completedItems: 0,
          modules: [knowledgeId.split('-')[0] || 'misc']
        });
      }

      // Adjust current item index
      const newIdx = Math.min(p.currentItemIndex, filteredItems.length - 1);
      const newPostponed = [...(p.postponedItems || []), knowledgeId];

      return {
        ...p,
        learningPlan: syncDayStatuses(plan, p.knowledgeState),
        currentItemIndex: newIdx >= 0 ? newIdx : 0,
        postponedItems: newPostponed
      };
    });
  }, []);

  const nextItem = useCallback(() => {
    setState(p => {
      const day = p.learningPlan[p.currentDayIndex];
      if (!day) return p;
      const next = day.items.findIndex((item, index) =>
        index > p.currentItemIndex &&
        (item.status === 'completed' || item.status === 'skipped' || canStartDayItem(day, index, p.knowledgeState))
      );
      return next >= 0 ? { ...p, currentItemIndex: next } : p;
    });
  }, []);

  const prevItem = useCallback(() => {
    setState(p => p.currentItemIndex > 0 ? { ...p, currentItemIndex: p.currentItemIndex - 1 } : p);
  }, []);

  const jumpToItem = useCallback((itemIndex: number) => {
    setState(p => {
      const day = p.learningPlan[p.currentDayIndex];
      if (!day || itemIndex < 0 || itemIndex >= day.items.length) return p;
      const item = day.items[itemIndex];
      const canOpen = item.status === 'completed' || item.status === 'skipped' || canStartDayItem(day, itemIndex, p.knowledgeState);
      if (!canOpen) return p;
      return { ...p, currentItemIndex: itemIndex };
    });
  }, []);

  const saveAnswer = useCallback((questionId: string, selected: string[]) => {
    setState(p => ({ ...p, userAnswers: { ...p.userAnswers, [questionId]: selected } }));
  }, []);

  const dismissReport = useCallback(() => {
    setState(p => ({
      ...p,
      learningPlan: syncDayStatuses(p.learningPlan, p.knowledgeState),
      currentView: 'plan',
      currentReport: null
    }));
  }, []);

  const resetPlanToBaseline = useCallback(() => {
    setState((p) => {
      if (!p.baselineSnapshot) return p;
      return {
        ...p,
        ...p.baselineSnapshot,
        currentView: 'plan'
      };
    });
  }, []);

  const resetAll = useCallback(() => {
    localStorage.removeItem(ACTIVE_USER_KEY);
    setState(getInitialState());
  }, []);

  const currentDay = state.learningPlan[state.currentDayIndex];
  const currentItem = currentDay?.items[state.currentItemIndex];

  const getOverallProgress = useCallback(() => {
    if (state.learningPlan.length === 0) return 0;
    return Math.round(state.learningPlan.filter(d => d.status === 'completed').length / state.learningPlan.length * 100);
  }, [state.learningPlan]);

  const getEstimatedScore = useCallback(() => {
    if (!state.diagnostic || !state.onboarding) return 0;
    const base = state.diagnostic.totalScore;
    const progress = getOverallProgress() / 100;
    const target = state.onboarding.targetScore;
    return Math.round(base + (target - base) * progress * 0.8);
  }, [state.diagnostic, state.onboarding, getOverallProgress]);

  return {
    state, currentDay, currentItem,
    navigateTo, signIn, signUp, signOut, completeOnboarding, completeDiagnostic,
    startDay, startTask, completeItem, postponeItem, nextItem, prevItem, jumpToItem,
    saveAnswer, dismissReport, resetPlanToBaseline, resetAll,
    getOverallProgress, getEstimatedScore
  };
}

// Generate daily report from completed day data
function generateDailyReport(
  day: DayPlan,
  items: LearningItem[],
  knowledgeState: Record<string, KnowledgeState>,
  records: PracticeRecord[]
) {
  const completedItems = items.filter(i => i.status === 'completed');
  const skippedItems = items.filter(i => i.status === 'skipped');
  const totalTime = items.reduce((s, i) => s + i.estimatedMinutes, 0);

  // Per-knowledge-point stats
  const kpStats: Record<string, { title: string; correct: number; total: number; mastery: number }> = {};
  for (const item of completedItems) {
    if (item.knowledgeId === 'review') continue;
    const ks = knowledgeState[item.knowledgeId];
    if (!ks) continue;
    const record = records.filter(r => r.knowledgeId === item.knowledgeId).pop();
    kpStats[item.knowledgeId] = {
      title: item.title,
      correct: record?.correct || 0,
      total: record?.total || 0,
      mastery: ks.mastery || 0
    };
  }

  // Identify weak points (mastery below unlock threshold)
  const weakPoints = Object.entries(kpStats)
    .filter(([_, s]) => s.mastery < unlockMasteryThreshold && s.total > 0)
    .map(([id, s]) => ({ knowledgeId: id, ...s }));

  // Identify strong points (mastery >= 80%)
  const strongPoints = Object.entries(kpStats)
    .filter(([_, s]) => s.mastery >= 80)
    .map(([id, s]) => ({ knowledgeId: id, ...s }));

  return {
    day: day.day,
    date: new Date().toISOString(),
    completedCount: completedItems.length,
    skippedCount: skippedItems.length,
    totalItems: items.length,
    totalTimeMinutes: totalTime,
    weakPoints,
    strongPoints,
    allPoints: Object.entries(kpStats).map(([id, s]) => ({ knowledgeId: id, ...s })),
    overallAccuracy: (() => {
      const totalCorrect = Object.values(kpStats).reduce((s, v) => s + v.correct, 0);
      const totalQs = Object.values(kpStats).reduce((s, v) => s + v.total, 0);
      return totalQs > 0 ? Math.round((totalCorrect / totalQs) * 100) : 0;
    })()
  };
}

// Dynamically adjust the plan based on performance
function adjustPlanBasedOnPerformance(
  plan: DayPlan[],
  knowledgeState: Record<string, KnowledgeState>,
  completedDayIndex: number
): DayPlan[] {
  // Find weak knowledge points (mastery below unlock threshold and practiced)
  const weakKPs = Object.entries(knowledgeState)
    .filter(([_, ks]) => ks.practiced && (ks.mastery || 0) < unlockMasteryThreshold)
    .map(([id, _]) => id);

  if (weakKPs.length === 0) return plan;

  // Insert review tasks into upcoming days
  return insertReviewTasks(plan, weakKPs, completedDayIndex);
}
