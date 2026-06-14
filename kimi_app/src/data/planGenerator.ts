import type { DayPlan, LearningItem, AppState } from '@/types';
import { knowledgeBase, unlockMasteryThreshold } from './knowledgeBase';
import { getQuestionsByKnowledge, getExamQuestionsByKnowledge } from './questionBank';

interface PlanConfig {
  targetScore: number;
  daysAvailable: number;
  moduleScores: Record<string, number>;
}

const knowledgeById = Object.fromEntries(knowledgeBase.map((point) => [point.id, point]));
const plannableKnowledge = knowledgeBase.filter((point) => point.plannable !== false);
const practiceQuestionTarget = 4;
const examQuestionTarget = 2;
const basePriorityThresholds = getPriorityThresholds(plannableKnowledge.map((point) => point.priorityScore));

function getPriorityThresholds(scores: number[]) {
  const sorted = [...scores].filter((value) => Number.isFinite(value)).sort((a, b) => a - b);
  if (sorted.length === 0) {
    return { mediumMin: 0, highMin: 0 };
  }

  const mediumIndex = Math.max(0, Math.floor(sorted.length / 3));
  const highIndex = Math.max(0, Math.floor((sorted.length * 2) / 3));

  return {
    mediumMin: sorted[mediumIndex] ?? sorted[0],
    highMin: sorted[highIndex] ?? sorted[sorted.length - 1]
  };
}

function isPlannablePoint(pointId: string) {
  const point = knowledgeById[pointId];
  if (!point || point.plannable === false) return false;
  return getQuestionsByKnowledge(pointId).length > 0 || getExamQuestionsByKnowledge(pointId).length > 0;
}

function getAdjustedPriority(kpIndex: number, moduleScores: Record<string, number>): number {
  const kp = plannableKnowledge[kpIndex];
  if (!kp) return 0;
  const moduleScore = moduleScores[kp.module] || 50;
  const weaknessFactor = (100 - moduleScore) / 100;
  return kp.priorityScore * (0.7 + 0.6 * weaknessFactor);
}

function createLearningItems(kpIndex: number): LearningItem[] {
  const kp = plannableKnowledge[kpIndex];
  let priority: 'high' | 'medium' | 'low' = 'medium';

  if (kp.priorityScore >= basePriorityThresholds.highMin) priority = 'high';
  else if (kp.priorityScore >= basePriorityThresholds.mediumMin) priority = 'medium';
  else priority = 'low';

  const practiceQs = getQuestionsByKnowledge(kp.id);
  const examQs = getExamQuestionsByKnowledge(kp.id);
  const selectedPracticeQs = practiceQs.slice(0, practiceQuestionTarget);
  const selectedExamQs = kp.priorityScore >= basePriorityThresholds.mediumMin
    ? (examQs.length > 0 ? examQs.slice(0, examQuestionTarget) : practiceQs.slice(practiceQuestionTarget, practiceQuestionTarget + 1))
    : [];
  const totalQuestionCount = selectedPracticeQs.length + selectedExamQs.length;

  return [{
    id: `${kp.id}-knowledge`,
    knowledgeId: kp.id,
    type: 'knowledge',
    title: kp.l3MethodFamily,
    description: kp.description,
    estimatedMinutes: Math.min(
      kp.estimatedMinutes + Math.min(totalQuestionCount * 4, 24) + (kp.priorityScore >= basePriorityThresholds.mediumMin ? 6 : 0),
      Math.max(kp.estimatedMinutes + 10, 48)
    ),
    priority,
    status: 'pending',
    content: kp.content,
    practiceQuestions: selectedPracticeQs,
    examQuestions: selectedExamQs,
    questions: [...selectedPracticeQs, ...selectedExamQs],
    roiScore: Number(kp.priorityScore.toFixed(2))
  }];
}

function createLearningItemsForKnowledgeId(knowledgeId: string) {
  const kpIndex = plannableKnowledge.findIndex((point) => point.id === knowledgeId);
  if (kpIndex < 0) return null;
  return createLearningItems(kpIndex);
}

export function generateLearningPlan(config: PlanConfig): DayPlan[] {
  const scoredPoints = plannableKnowledge
    .map((point, kpIndex) => ({ point, kpIndex, adjustedPriority: getAdjustedPriority(kpIndex, config.moduleScores) }))
    .filter(({ point }) => isPlannablePoint(point.id))
    .sort((a, b) => b.adjustedPriority - a.adjustedPriority);
  const thresholds = getPriorityThresholds(scoredPoints.map(({ adjustedPriority }) => adjustedPriority));

  const buckets: Array<{
    key: 'high' | 'medium' | 'low';
    title: string;
    subtitle: string;
  }> = [
    { key: 'high', title: 'High Priority', subtitle: '先解决最值钱、最核心的知识点' },
    { key: 'medium', title: 'Medium Priority', subtitle: '在核心内容稳定后继续扩大得分面' },
    { key: 'low', title: 'Low Priority', subtitle: '最后补齐低频或边缘知识点' }
  ];

  return buckets.map((bucket, index) => {
    const bucketPoints = scoredPoints
      .filter(({ adjustedPriority }) => {
        if (bucket.key === 'high') return adjustedPriority >= thresholds.highMin;
        if (bucket.key === 'medium') return adjustedPriority >= thresholds.mediumMin && adjustedPriority < thresholds.highMin;
        return adjustedPriority < thresholds.mediumMin;
      })
      .sort((a, b) => b.adjustedPriority - a.adjustedPriority);

    const items = bucketPoints.flatMap(({ kpIndex }) => createLearningItems(kpIndex));
    const modules = [...new Set(items
      .map((item) => knowledgeBase.find((point) => point.id === item.knowledgeId)?.module)
      .filter(Boolean) as string[])];

    return {
      day: index + 1,
      title: bucket.title,
      subtitle: bucket.subtitle,
      items,
      estimatedHours: Math.round(items.reduce((sum, item) => sum + item.estimatedMinutes, 0) / 6) / 10,
      status: (items.length > 0 ? 'available' : 'completed') as DayPlan['status'],
      completedItems: items.filter((item) => item.status === 'completed').length,
      modules
    };
  }).filter((bucket) => bucket.items.length > 0);
}

export function updateKnowledgeState(
  state: AppState,
  knowledgeId: string,
  correct: number,
  total: number
): Record<string, { mastery: number; practiced: boolean; skipped: boolean; lastReviewed?: string; practiceCorrect?: number; practiceTotal?: number }> {
  const newState = { ...state.knowledgeState };
  const existing = newState[knowledgeId] || { mastery: 0, practiced: false, skipped: false };
  const totalCorrect = (existing.practiceCorrect || 0) + correct;
  const totalQs = (existing.practiceTotal || 0) + total;

  newState[knowledgeId] = {
    ...existing,
    mastery: totalQs > 0 ? Math.round((totalCorrect / totalQs) * 100) : (existing.mastery || 0),
    practiced: true,
    lastReviewed: new Date().toISOString(),
    skipped: existing.skipped || false,
    practiceCorrect: totalCorrect,
    practiceTotal: totalQs
  };

  return newState;
}

export function isKnowledgeUnlocked(
  knowledgeId: string,
  knowledgeState: AppState['knowledgeState']
) {
  const point = knowledgeById[knowledgeId];
  if (!point || point.prerequisites.length === 0) return true;
  return point.prerequisites.every((prereqId) => (knowledgeState[prereqId]?.mastery || 0) >= unlockMasteryThreshold);
}

export function isReviewLearningItem(item: LearningItem) {
  return item.knowledgeId === 'review' || item.id.includes('-review-') || item.title.startsWith('Review:');
}

export function canStartDayItem(
  day: DayPlan,
  itemIndex: number,
  knowledgeState: AppState['knowledgeState']
) {
  const item = day.items[itemIndex];
  if (!item) return false;
  if (isReviewLearningItem(item)) return true;

  const completedKnowledgeIdsInPool = new Set(
    day.items
      .filter((poolItem) => poolItem.status === 'completed' || poolItem.status === 'skipped')
      .map((poolItem) => poolItem.knowledgeId)
      .filter((knowledgeId) => knowledgeId && knowledgeId !== 'review')
  );

  const point = knowledgeById[item.knowledgeId];
  if (!point || point.prerequisites.length === 0) return true;

  return point.prerequisites.every((prereqId) =>
    (knowledgeState[prereqId]?.mastery || 0) >= unlockMasteryThreshold || completedKnowledgeIdsInPool.has(prereqId)
  );
}

export function syncDayStatuses(
  plan: DayPlan[],
  knowledgeState: AppState['knowledgeState']
): DayPlan[] {
  return plan.map((day) => {
    if (day.status === 'completed') {
      return day;
    }

    const hasStartableItem = day.items.some((_, itemIndex) => {
      const item = day.items[itemIndex];
      if (item.status === 'completed' || item.status === 'skipped') return false;
      return canStartDayItem(day, itemIndex, knowledgeState);
    });

    return {
      ...day,
      status: hasStartableItem ? 'available' : 'locked'
    };
  });
}

export function insertReviewTasks(
  plan: DayPlan[],
  weakKnowledgeIds: string[],
  afterDayIndex: number
): DayPlan[] {
  if (weakKnowledgeIds.length === 0) return plan;

  const newPlan = [...plan];
  const uniqueWeakKnowledgeIds = [...new Set(weakKnowledgeIds)].filter((kpId) =>
    !newPlan.slice(afterDayIndex + 1).some((day) => day.items.some((item) => item.knowledgeId === kpId && item.status === 'pending'))
  );

  if (uniqueWeakKnowledgeIds.length === 0) return newPlan;

  const reviewItems = uniqueWeakKnowledgeIds.flatMap((kpId) => {
    const kp = knowledgeBase.find((point) => point.id === kpId);
    const relearnItems = createLearningItemsForKnowledgeId(kpId);
    if (!kp || !relearnItems) return [];

    return relearnItems.map((item, index) => ({
      ...item,
      id: `${item.id}-review-${Date.now()}-${index}`,
      title: `Review: ${kp.l3MethodFamily}`,
      description: `Revisit ${kp.l3MethodFamily} because this prerequisite is not yet secure.`,
      priority: 'high' as const,
      status: 'pending' as const
    }));
  });

  if (reviewItems.length === 0) return newPlan;

  const nextStudyDayIndex = newPlan.findIndex((day, index) => index > afterDayIndex && !day.modules.includes('review'));

  if (nextStudyDayIndex >= 0) {
    const targetDay = { ...newPlan[nextStudyDayIndex] };
    targetDay.items = [...reviewItems, ...targetDay.items];
    targetDay.estimatedHours = Math.round(targetDay.items.reduce((sum, item) => sum + item.estimatedMinutes, 0) / 6) / 10;
    targetDay.modules = [...new Set([
      ...reviewItems
        .map((item) => knowledgeBase.find((point) => point.id === item.knowledgeId)?.module)
        .filter(Boolean) as string[],
      ...targetDay.modules,
      'review'
    ])];
    targetDay.subtitle = `Review First + ${targetDay.subtitle}`;
    newPlan[nextStudyDayIndex] = targetDay;
  } else {
    const reviewModules = [...new Set(reviewItems
      .map((item) => knowledgeBase.find((point) => point.id === item.knowledgeId)?.module)
      .filter(Boolean) as string[])];

    const reviewDay: DayPlan = {
      day: afterDayIndex + 2,
      title: `Day ${afterDayIndex + 2}`,
      subtitle: 'Prerequisite Review',
      items: reviewItems,
      estimatedHours: Math.round(reviewItems.reduce((sum, item) => sum + item.estimatedMinutes, 0) / 6) / 10,
      status: 'locked',
      completedItems: 0,
      modules: [...reviewModules, 'review']
    };

    newPlan.splice(afterDayIndex + 1, 0, reviewDay);
  }

  newPlan.forEach((day, index) => {
    day.day = index + 1;
    day.title = `Day ${index + 1}`;
  });

  return newPlan;
}
