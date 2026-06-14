import { useEffect, useRef, useState } from 'react';
import type { PointerEvent, WheelEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Trophy,
  Lock,
  CheckCircle2,
  Play,
  TrendingUp,
  GitBranch,
  BookOpen,
  Target,
  Sparkles,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { DayPlan, Priority, AppState, LearningItem, KnowledgePoint } from '@/types';
import { knowledgeBase, moduleDisplayNames, moduleShortNames, unlockMasteryThreshold } from '@/data/knowledgeBase';
import { getChapterLabel, getKnowledgeTitleLabel, getMethodLabel, getTopicLabel } from '@/data/knowledgeTranslations';
import { getExamCoverageCount, getExamQuestionsByKnowledge } from '@/data/questionBank';

interface PlanViewProps {
  plan: DayPlan[];
  currentDayIndex: number;
  targetScore: number;
  estimatedScore: number;
  knowledgeState: AppState['knowledgeState'];
  currentUser: string | null;
  onStartDay: (dayIndex: number) => void;
  onStartTask: (dayIndex: number, itemIndex: number) => void;
  onResetPlan: () => void;
  onSignOut: () => void;
}

const priorityConfig: Record<Priority, { color: string; bg: string }> = {
  high: { color: '#00FF88', bg: 'rgba(0,255,136,0.1)' },
  medium: { color: '#FFB800', bg: 'rgba(255,184,0,0.1)' },
  low: { color: '#FF6666', bg: 'rgba(255,102,102,0.1)' }
};

function getQuantileThresholds(scores: number[]) {
  const sorted = [...scores].filter((value) => Number.isFinite(value)).sort((a, b) => a - b);
  if (sorted.length === 0) return { mediumMin: 0, highMin: 0 };

  const mediumIndex = Math.max(0, Math.floor(sorted.length / 3));
  const highIndex = Math.max(0, Math.floor((sorted.length * 2) / 3));
  return {
    mediumMin: sorted[mediumIndex] ?? sorted[0],
    highMin: sorted[highIndex] ?? sorted[sorted.length - 1]
  };
}

function getPriorityTier(score: number, scores: number[]): Priority {
  const { mediumMin, highMin } = getQuantileThresholds(scores);
  if (score >= highMin) return 'high';
  if (score >= mediumMin) return 'medium';
  return 'low';
}

function getPriorityLabel(priority: Priority) {
  if (priority === 'high') return '高优先级';
  if (priority === 'medium') return '中优先级';
  return '低优先级';
}

function getPriorityTone(priority: Priority) {
  return priorityConfig[priority];
}

function getPriorityBadge(knowledgeId: string, roiScore?: number) {
  const kp = knowledgeBase.find((point) => point.id === knowledgeId);
  const score = roiScore ?? kp?.priorityScore ?? 0;
  const priority = getPriorityTier(score, knowledgeBase.map((point) => point.priorityScore));
  return { ...priorityConfig[priority], label: getPriorityLabel(priority) };
}

function isUnlocked(knowledgeId: string, knowledgeState: AppState['knowledgeState']) {
  const kp = knowledgeBase.find((point) => point.id === knowledgeId);
  if (!kp || kp.prerequisites.length === 0) return true;
  return kp.prerequisites.every((id) => (knowledgeState[id]?.mastery || 0) >= unlockMasteryThreshold);
}

function nodeState(knowledgeId: string, knowledgeState: AppState['knowledgeState']) {
  const mastery = knowledgeState[knowledgeId]?.mastery || 0;
  if (mastery >= unlockMasteryThreshold) return 'mastered';
  if (isUnlocked(knowledgeId, knowledgeState)) return 'ready';
  return 'locked';
}

function firstKnowledgeIdForDay(day?: DayPlan) {
  return day?.items.find((item) => item.knowledgeId !== 'review')?.knowledgeId || null;
}

function uniqueKnowledgeIds(items: LearningItem[]) {
  return [...new Set(items.map((item) => item.knowledgeId).filter((id) => id && id !== 'review'))];
}

function groupItemsByChapter(items: LearningItem[]) {
  const groups = new Map<string, { chapter: string; items: Array<{ item: LearningItem; itemIndex: number }> }>();

  items.forEach((item, itemIndex) => {
    const linkedKnowledge = knowledgeBase.find((point) => point.id === item.knowledgeId);
    const chapter = linkedKnowledge?.l1Module || 'Review';
    if (!groups.has(chapter)) {
      groups.set(chapter, { chapter, items: [] });
    }
    groups.get(chapter)!.items.push({ item, itemIndex });
  });

  return Array.from(groups.values()).sort((a, b) => {
    const aIndex = TEXTBOOK_CHAPTER_ORDER.indexOf(a.chapter);
    const bIndex = TEXTBOOK_CHAPTER_ORDER.indexOf(b.chapter);
    if (aIndex === -1 && bIndex === -1) return a.chapter.localeCompare(b.chapter);
    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;
    return aIndex - bIndex;
  });
}

interface SectionTreeGroup {
  key: string;
  chapter: string;
  topic: string;
  methods: MethodTreeGroup[];
  points: KnowledgePoint[];
  avgRoi: number;
  avgMarks: number;
  avgDifficulty: number;
  plannableCount: number;
}

interface MethodTreeGroup {
  key: string;
  chapter: string;
  topic: string;
  method: string;
  points: KnowledgePoint[];
  avgRoi: number;
  avgMarks: number;
}

type TreeViewMode = 'mastery' | 'unlock' | 'action';

const TEXTBOOK_CHAPTER_ORDER = [
  'Chapter 1 Algebraic Methods',
  'Chapter 2 Functions and Graphs',
  'Chapter 3 Trigonometric Functions',
  'Chapter 4 Trigonometric Addition Formulae',
  'Chapter 5 Exponentials and Logarithms',
  'Chapter 6 Differentiation',
  'Chapter 7 Integration',
  'Chapter 8 Numerical Methods'
];

export function PlanView({
  plan,
  currentDayIndex,
  targetScore,
  estimatedScore,
  knowledgeState,
  currentUser,
  onStartDay,
  onStartTask,
  onResetPlan,
  onSignOut
}: PlanViewProps) {
  const [selectedDayIndex, setSelectedDayIndex] = useState(currentDayIndex);
  const [selectedKnowledgeId, setSelectedKnowledgeId] = useState<string | null>(firstKnowledgeIdForDay(plan[currentDayIndex]) || knowledgeBase[0]?.id || null);
  const [treeFullscreen, setTreeFullscreen] = useState(false);
  const [treeFocusRequest, setTreeFocusRequest] = useState(0);
  const [treeViewMode, setTreeViewMode] = useState<TreeViewMode>('mastery');

  useEffect(() => {
    setSelectedDayIndex(currentDayIndex);
  }, [currentDayIndex]);

  useEffect(() => {
    const selectedDay = plan[selectedDayIndex];
    const currentDay = plan[currentDayIndex];
    const fallbackKnowledge = firstKnowledgeIdForDay(selectedDay) || firstKnowledgeIdForDay(currentDay) || knowledgeBase[0]?.id || null;
    const exists = selectedKnowledgeId && knowledgeBase.some((point) => point.id === selectedKnowledgeId);
    if (!exists || !selectedKnowledgeId) {
      setSelectedKnowledgeId(fallbackKnowledge);
    }
  }, [currentDayIndex, plan, selectedDayIndex, selectedKnowledgeId]);

  const completedDays = plan.filter((day) => day.status === 'completed').length;
  const totalDays = plan.length;
  const overallProgress = totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;

  const selectedDay = plan[selectedDayIndex] || plan[currentDayIndex] || plan[0];
  const selectedDayKnowledgeIds = selectedDay ? uniqueKnowledgeIds(selectedDay.items) : [];
  const selectedPoolGroups = selectedDay ? groupItemsByChapter(selectedDay.items) : [];
  const selectedDayCompletedItems = selectedDay?.items.filter((item) => item.status === 'completed').length || 0;
  const selectedDayProgress = selectedDay && selectedDay.items.length > 0
    ? Math.round((selectedDayCompletedItems / selectedDay.items.length) * 100)
    : 0;
  const todayKnowledgeIdSet = new Set(selectedDayKnowledgeIds);
  const effectiveKnowledgeId = selectedKnowledgeId && knowledgeBase.some((point) => point.id === selectedKnowledgeId)
    ? selectedKnowledgeId
    : selectedDayKnowledgeIds[0] || knowledgeBase[0]?.id || null;
  const selectedKnowledge = knowledgeBase.find((point) => point.id === effectiveKnowledgeId) || null;
  const mappedExamQuestions = effectiveKnowledgeId ? getExamQuestionsByKnowledge(effectiveKnowledgeId) : [];
  const mappedExamCount = effectiveKnowledgeId ? getExamCoverageCount(effectiveKnowledgeId) : 0;

  const chapterOrder = TEXTBOOK_CHAPTER_ORDER.filter((chapter) =>
    knowledgeBase.some((point) => point.l1Module === chapter)
  );
  const chapterGroups = chapterOrder.map((chapter) => {
    const chapterPoints = knowledgeBase.filter((point) => point.l1Module === chapter);
    const topicOrder = [...new Set(chapterPoints.map((point) => point.l2Topic))];
    const sections: SectionTreeGroup[] = topicOrder.map((topic) => {
      const points = chapterPoints.filter((point) => point.l2Topic === topic);
      const methodOrder = [...new Set(points.map((point) => point.l3MethodFamily))];
      const methods: MethodTreeGroup[] = methodOrder.map((method) => {
        const methodPoints = points.filter((point) => point.l3MethodFamily === method);
        const avgRoi = methodPoints.reduce((sum, point) => sum + point.priorityScore, 0) / Math.max(methodPoints.length, 1);
        const avgMarks = methodPoints.reduce((sum, point) => sum + point.avgMarks, 0) / Math.max(methodPoints.length, 1);
        return {
          key: `${chapter}__${topic}__${method}`,
          chapter,
          topic,
          method,
          points: methodPoints,
          avgRoi: Number(avgRoi.toFixed(2)),
          avgMarks: Number(avgMarks.toFixed(2))
        };
      });
      const avgRoi = points.reduce((sum, point) => sum + point.priorityScore, 0) / Math.max(points.length, 1);
      const avgMarks = points.reduce((sum, point) => sum + point.avgMarks, 0) / Math.max(points.length, 1);
      const avgDifficulty = points.reduce((sum, point) => sum + point.difficulty, 0) / Math.max(points.length, 1);
      const plannableCount = points.filter((point) => point.plannable !== false).length;
      return {
        key: `${chapter}__${topic}`,
        chapter,
        topic,
        methods,
        points,
        avgRoi: Number(avgRoi.toFixed(2)),
        avgMarks: Number(avgMarks.toFixed(2)),
        avgDifficulty: Number(avgDifficulty.toFixed(1)),
        plannableCount
      };
    });

    return {
      chapter,
      totalPoints: chapterPoints.length,
      sections
    };
  });

  function focusKnowledge(knowledgeId: string | null) {
    if (!knowledgeId) return;
    setSelectedKnowledgeId(knowledgeId);
    setTreeFocusRequest((value) => value + 1);
  }

  function focusSection(section: SectionTreeGroup) {
    const nextPoint = section.points.find((point) => point.plannable !== false) || section.points[0];
    if (nextPoint) focusKnowledge(nextPoint.id);
  }

  const actionableWeakPoints = knowledgeBase
    .filter((point) => isUnlocked(point.id, knowledgeState) && (knowledgeState[point.id]?.mastery || 0) < 60)
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .slice(0, 6)
    .map((point) => point.id);
  const bottleneckIdSet = new Set(actionableWeakPoints);
  const knowledgePriorityScores = knowledgeBase.map((point) => point.priorityScore);

  return (
    <div className="min-h-screen bg-[#0A0A0F] px-4 py-6">
      <div className="max-w-[1520px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white mb-2">P3 Fast-Score Route</h1>
              <p className="text-[#8A8A9A] text-sm max-w-3xl">
                The planner now runs on the knowledge graph itself: cheap marks first, but only when their prerequisites are already unlocked.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {currentUser && (
                <span className="rounded-full border border-[#2A2A35] bg-[#101017] px-3 py-1.5 text-xs text-[#C8C8D2]">
                  {currentUser}
                </span>
              )}
              <Button
                type="button"
                variant="outline"
                className="border-[#2A2A35] bg-[#0F0F15] text-[#F4F1E8] hover:bg-[#181822]"
                onClick={onResetPlan}
              >
                Reset Plan
              </Button>
              <Button
                type="button"
                variant="outline"
                className="border-[#2A2A35] bg-[#0F0F15] text-[#F4F1E8] hover:bg-[#181822]"
                onClick={onSignOut}
              >
                Sign Out
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
        >
          <StatCard icon={Trophy} label="Target Score" value={`${targetScore}/75`} accent="#FFB800" />
          <StatCard icon={TrendingUp} label="Projected Score" value={`${estimatedScore}/75`} accent="#00FF88" />
          <StatCard icon={Calendar} label="Completed Pools" value={`${completedDays}/${totalDays}`} accent="#69A4FF" />
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-[248px_minmax(0,1fr)_360px] gap-6 items-start">
          <motion.aside
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 }}
            className="xl:sticky xl:top-6 space-y-4"
          >
            <div className="bg-[#141419] border border-[#2A2A35] rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#8A8A9A]">Priority Pools</span>
                <span className="text-xs text-[#00FF88]">{overallProgress}%</span>
              </div>
              <div className="h-2 bg-[#2A2A35] rounded-full overflow-hidden mb-4">
                <motion.div
                  className="h-full bg-[#00FF88] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${overallProgress}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>

              <div className="space-y-2">
                {plan.map((day, index) => {
                  const isSelected = index === selectedDayIndex;
                  const isLocked = day.status === 'locked';
                  const isCompleted = day.status === 'completed';
                  const isCurrent = day.status === 'available' && index === currentDayIndex;

                  return (
                    <button
                      key={day.day}
                      onClick={() => {
                        setSelectedDayIndex(index);
                        const firstKnowledge = firstKnowledgeIdForDay(day);
                        if (firstKnowledge) setSelectedKnowledgeId(firstKnowledge);
                      }}
                      className={`w-full rounded-2xl border p-3 text-left transition-all ${
                        isSelected
                          ? 'border-[#00FF88]/40 bg-[#00FF88]/8'
                          : 'border-[#242430] bg-[#101017] hover:bg-[#161621]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-[#C8C8D2]'}`}>
                          {day.title}
                        </span>
                        {isCompleted ? (
                          <CheckCircle2 className="w-4 h-4 text-[#00FF88]" />
                        ) : isLocked ? (
                          <Lock className="w-4 h-4 text-[#8A8A9A]" />
                        ) : (
                          <span className={`text-[10px] px-2 py-0.5 rounded-full ${isCurrent ? 'bg-[#00FF88]/12 text-[#00FF88]' : 'bg-[#69A4FF]/12 text-[#69A4FF]'}`}>
                            {isCurrent ? 'current' : 'open'}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[#8A8A9A] mb-2">{day.modules.map((moduleId) => moduleShortNames[moduleId] || moduleId).join(' + ')}</div>
                    <div className="text-[11px] text-[#666677]">{day.items.length} tasks</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.aside>

          <div className="space-y-6">
            {selectedDay && (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-[#141419] border border-[#2A2A35] rounded-2xl p-5"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#8A8A9A]">Selected Pool</span>
                      {selectedDay.status === 'completed' && (
                        <span className="px-2 py-0.5 rounded-full bg-[#00FF88]/12 text-[#00FF88] text-[10px]">done</span>
                      )}
                      {selectedDay.status === 'locked' && (
                        <span className="px-2 py-0.5 rounded-full bg-[#2A2A35] text-[#8A8A9A] text-[10px]">locked</span>
                      )}
                    </div>
                    <h2 className="text-2xl font-semibold text-white mb-2">{selectedDay.title}</h2>
                    <p className="text-sm text-[#8A8A9A] max-w-2xl">
                      {selectedDay.subtitle}。
                      {selectedDay.modules.map((moduleId) => moduleDisplayNames[moduleId] || moduleId).join(' + ')}.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <MiniMetric label="Tasks" value={String(selectedDay.items.length)} />
                    <MiniMetric label="Done" value={`${selectedDayCompletedItems}/${selectedDay.items.length}`} />
                    <MiniMetric label="Progress" value={`${selectedDayProgress}%`} />
                    <MiniMetric label="Knowledge" value={String(selectedDayKnowledgeIds.length)} />
                    {selectedDay.status !== 'locked' && selectedDay.status !== 'completed' && (
                      <Button
                        onClick={() => onStartDay(selectedDayIndex)}
                        className="bg-[#00FF88] hover:bg-[#00E67A] text-[#0A0A0F] font-semibold"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        {selectedDayIndex === currentDayIndex ? '继续这个优先级池' : '进入这个优先级池'}
                      </Button>
                    )}
                  </div>
                </div>

                <div className="mb-5">
                  <div className="flex items-center justify-between text-xs text-[#8A8A9A] mb-2">
                    <span>Pool Progress</span>
                    <span className="text-[#00FF88]">{selectedDayCompletedItems}/{selectedDay.items.length}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#22222D] overflow-hidden">
                    <motion.div
                      className="h-full bg-[#00FF88] rounded-full"
                      initial={false}
                      animate={{ width: `${selectedDayProgress}%` }}
                      transition={{ duration: 0.35 }}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {selectedPoolGroups.map((group) => (
                    <div key={group.chapter} className="rounded-2xl border border-[#242430] bg-[#101017] p-4">
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div>
                          <div className="text-[11px] uppercase tracking-[0.16em] text-[#7C8398] mb-1">Chapter Group</div>
                          <div className="text-sm font-semibold text-white">{getChapterLabel(group.chapter)}</div>
                        </div>
                        <div className="rounded-full border border-[#2A2A35] bg-[#0C0C12] px-3 py-1 text-[11px] text-[#9EA5BA]">
                          {group.items.length} tasks
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  {group.items.map(({ item, itemIndex }) => {
                    const badge = getPriorityBadge(item.knowledgeId, item.roiScore);
                    const isReview = item.knowledgeId === 'review';
                    const isFocused = item.knowledgeId === effectiveKnowledgeId;
                    const linkedKnowledge = knowledgeBase.find((point) => point.id === item.knowledgeId);
                          const canUseLearningButton = selectedDay.status !== 'locked';

                    return (
                      <div
                        key={item.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          setSelectedDayIndex(selectedDayIndex);
                          if (!isReview) {
                            focusKnowledge(item.knowledgeId);
                          }
                        }}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            setSelectedDayIndex(selectedDayIndex);
                            if (!isReview) {
                              focusKnowledge(item.knowledgeId);
                            }
                          }
                        }}
                        className={`text-left rounded-2xl border p-4 transition-all ${
                          isFocused
                            ? 'border-[#00FF88]/35 bg-[#00FF88]/6'
                            : 'border-[#20202B] bg-[#0F0F15] hover:bg-[#15151E]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap mb-2">
                              <span className="text-sm font-semibold text-white">{linkedKnowledge ? getKnowledgeTitleLabel(linkedKnowledge.title) : item.title}</span>
                              <span
                                className="px-1.5 py-0.5 rounded text-[10px] font-medium"
                                style={{ backgroundColor: badge.bg, color: badge.color }}
                              >
                                {badge.label}
                              </span>
                              {item.type !== 'knowledge' && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#202433] text-[#8BA7FF]">
                                  {item.type}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#8A8A9A] leading-relaxed">{item.description}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-[#666677]">
                          <span>{linkedKnowledge ? getTopicLabel(linkedKnowledge.l2Topic) : 'Review'}</span>
                          <span>{linkedKnowledge ? `${linkedKnowledge.avgMarks} mark avg` : 'Reinforcement'}</span>
                        </div>
                        {linkedKnowledge && (
                          <div className="mt-2 text-[11px] text-[#4F5160]">
                            {getChapterLabel(linkedKnowledge.l1Module)}
                          </div>
                        )}
                        <div className="mt-4 flex items-center gap-2">
                          <button
                            type="button"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    if (canUseLearningButton) {
                                      onStartTask(selectedDayIndex, itemIndex);
                                    }
                                  }}
                            disabled={selectedDay.status === 'locked'}
                            className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                              !canUseLearningButton
                                ? 'bg-[#22222D] text-[#666677] cursor-not-allowed'
                                : 'bg-[#00FF88] text-[#0A0A0F] hover:bg-[#00E67A]'
                            }`}
                          >
                            开始学习
                          </button>
                        </div>
                      </div>
                    );
                  })}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 }}
              className="bg-[#141419] border border-[#2A2A35] rounded-2xl p-5"
            >
              <KnowledgeTreeSection
                chapterGroups={chapterGroups}
                selectedKnowledgeId={effectiveKnowledgeId}
                knowledgeState={knowledgeState}
                focusRequest={treeFocusRequest}
                viewMode={treeViewMode}
                todayKnowledgeIds={todayKnowledgeIdSet}
                bottleneckKnowledgeIds={bottleneckIdSet}
                knowledgePriorityScores={knowledgePriorityScores}
                onSelectSection={focusSection}
                onSelectKnowledgePoint={focusKnowledge}
                onToggleFullscreen={() => setTreeFullscreen((value) => !value)}
                onChangeViewMode={setTreeViewMode}
                fullscreen={false}
              />
            </motion.section>
          </div>

          <motion.aside
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12 }}
            className="space-y-4 xl:sticky xl:top-6"
          >
            {selectedKnowledge && (
              <>
                <div className="bg-[#141419] border border-[#2A2A35] rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="w-4 h-4 text-[#00FF88]" />
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#8A8A9A]">Selected Knowledge</span>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-1">{getKnowledgeTitleLabel(selectedKnowledge.title)}</h3>
                      <p className="text-sm text-[#8A8A9A]">{getTopicLabel(selectedKnowledge.l2Topic)}</p>
                      <p className="text-xs text-[#5F6170] mt-1">{getChapterLabel(selectedKnowledge.l1Module)} · {getMethodLabel(selectedKnowledge.l3MethodFamily)}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-[10px] ${nodeState(selectedKnowledge.id, knowledgeState) === 'mastered' ? 'bg-[#00FF88]/12 text-[#00FF88]' : nodeState(selectedKnowledge.id, knowledgeState) === 'ready' ? 'bg-[#69A4FF]/12 text-[#69A4FF]' : 'bg-[#2A2A35] text-[#8A8A9A]'}`}>
                      {nodeState(selectedKnowledge.id, knowledgeState)}
                    </span>
                  </div>

                  <p className="text-sm text-[#D2D2DB] leading-7 mb-5">{selectedKnowledge.description}</p>

                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <SmallStat icon={Target} label="Avg Marks" value={`${selectedKnowledge.avgMarks}`} />
                    <SmallStat icon={Sparkles} label="Difficulty" value={`${selectedKnowledge.difficulty}/10`} />
                    <SmallStat icon={TrendingUp} label="Mastery" value={`${knowledgeState[selectedKnowledge.id]?.mastery || 0}%`} />
                    <SmallStat icon={Target} label="优先级" value={getPriorityLabel(getPriorityTier(selectedKnowledge.priorityScore, knowledgePriorityScores))} />
                    <SmallStat icon={Sparkles} label="Connectivity" value={`${selectedKnowledge.connectivity}/10`} />
                  </div>

                  <div className="rounded-xl border border-[#22222D] bg-[#0F0F15] p-3 mb-5">
                    <div className="text-[11px] uppercase tracking-[0.14em] text-[#8A8A9A] mb-2">Real Exam Coverage</div>
                    <div className="text-white font-semibold mb-2">{mappedExamCount} mapped paper {mappedExamCount === 1 ? 'question' : 'questions'}</div>
                    {mappedExamQuestions.length > 0 && (
                      <div className="space-y-2">
                        {mappedExamQuestions.map((question) => (
                          <div key={question.id} className="rounded-lg border border-[#262633] bg-[#16161F] p-3">
                            <div className="text-xs font-semibold text-white mb-1">
                              {question.sourcePaper} {typeof question.sourceQuestionNumber === 'number' ? `- Q${question.sourceQuestionNumber}` : ''}
                            </div>
                            <div className="text-[11px] text-[#00FF88] mb-1">{question.sourceYear}</div>
                            {question.sourceSnippet && (
                              <p className="text-xs text-[#8A8A9A] leading-5">{question.sourceSnippet}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <InfoBlock
                      title="Prerequisites"
                      empty="None. This is a starting node."
                      items={selectedKnowledge.prerequisites.map((id) => {
                        const point = knowledgeBase.find((kp) => kp.id === id);
                        const mastery = knowledgeState[id]?.mastery || 0;
                        return point ? `${getKnowledgeTitleLabel(point.title)} (${mastery}%)` : id;
                      })}
                    />

                    <InfoBlock
                      title="Unlocks Later"
                      empty="No downstream topics recorded."
                      items={knowledgeBase
                        .filter((point) => point.prerequisites.includes(selectedKnowledge.id))
                        .map((point) => getKnowledgeTitleLabel(point.title))}
                    />

                    <InfoBlock title="Exam Moves" empty="No notes yet." items={selectedKnowledge.tips} />
                  </div>
                </div>

              </>
            )}
          </motion.aside>
        </div>
      </div>
      {treeFullscreen && (
        <div className="fixed inset-0 z-50 bg-[#06060B]/96 backdrop-blur-sm p-4 md:p-6">
          <div className="h-full w-full rounded-[28px] border border-[#2A2A35] bg-[#101017] shadow-[0_30px_80px_rgba(0,0,0,0.45)] p-5 md:p-6">
            <KnowledgeTreeSection
              chapterGroups={chapterGroups}
              selectedKnowledgeId={effectiveKnowledgeId}
              knowledgeState={knowledgeState}
              focusRequest={treeFocusRequest}
              viewMode={treeViewMode}
              todayKnowledgeIds={todayKnowledgeIdSet}
              bottleneckKnowledgeIds={bottleneckIdSet}
              knowledgePriorityScores={knowledgePriorityScores}
              onSelectSection={focusSection}
              onSelectKnowledgePoint={focusKnowledge}
              onToggleFullscreen={() => setTreeFullscreen((value) => !value)}
              onChangeViewMode={setTreeViewMode}
              fullscreen
            />
          </div>
        </div>
      )}
    </div>
  );
}

function KnowledgeTreeSection({
  chapterGroups,
  selectedKnowledgeId,
  knowledgeState,
  focusRequest,
  viewMode,
  todayKnowledgeIds,
  bottleneckKnowledgeIds,
  knowledgePriorityScores,
  onSelectSection,
  onSelectKnowledgePoint,
  onToggleFullscreen,
  onChangeViewMode,
  fullscreen
}: {
  chapterGroups: Array<{ chapter: string; totalPoints: number; sections: SectionTreeGroup[] }>;
  selectedKnowledgeId: string | null;
  knowledgeState: AppState['knowledgeState'];
  focusRequest: number;
  viewMode: TreeViewMode;
  todayKnowledgeIds: Set<string>;
  bottleneckKnowledgeIds: Set<string>;
  knowledgePriorityScores: number[];
  onSelectSection: (section: SectionTreeGroup) => void;
  onSelectKnowledgePoint: (knowledgeId: string) => void;
  onToggleFullscreen: () => void;
  onChangeViewMode: (mode: TreeViewMode) => void;
  fullscreen: boolean;
}) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [zoom, setZoom] = useState(fullscreen ? 0.9 : 0.74);
  const [pan, setPan] = useState(() => ({ x: fullscreen ? 12 : -72, y: fullscreen ? 24 : -12 }));
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const graphWidth = fullscreen ? 1880 : 1560;
  const chapterColumnX = 220;
  const sectionColumnX = 760;
  const methodColumnX = 1260;
  const topPadding = 120;
  const chapterGap = 36;
  const sectionGap = 24;
  const methodGap = 18;
  const methodHeight = 128;
  const sectionHeaderHeight = 72;
  const chapterHeaderHeight = 76;
  const rowCursor = { y: topPadding };
  const chapterNodePositions: Record<string, { x: number; y: number }> = {};
  const sectionNodePositions: Record<string, { x: number; y: number }> = {};
  const methodNodePositions: Record<string, { x: number; y: number }> = {};
  const selectedSection =
    chapterGroups
      .flatMap((chapterGroup) => chapterGroup.sections)
      .find((section) => section.points.some((point) => point.id === selectedKnowledgeId)) ||
    chapterGroups[0]?.sections[0] ||
    null;
  const selectedMethod =
    selectedSection?.methods.find((method) => method.points.some((point) => point.id === selectedKnowledgeId)) ||
    selectedSection?.methods[0] ||
    null;
  const sectionPriorityScores = chapterGroups.flatMap((chapterGroup) => chapterGroup.sections.map((section) => section.avgRoi));

  function getMasteryLevel(mastery: number) {
    if (mastery <= 0) {
      return { key: 'none', label: 'Completely New', border: '#2A2A35', bg: '#0B0B10', text: '#9A9AA6', pillBg: '#16161D' };
    }
    if (mastery < 60) {
      return { key: 'basic', label: 'Basic Questions', border: '#C53B3B', bg: '#3A1114', text: '#FF9A9A', pillBg: '#4A171B' };
    }
    if (mastery < 80) {
      return { key: 'intermediate', label: 'Medium Questions', border: '#D0A11A', bg: '#3A2A08', text: '#FFE070', pillBg: '#4A3710' };
    }
    return { key: 'mastered', label: 'Mastered', border: '#16A34A', bg: '#0C2A16', text: '#74F0A3', pillBg: '#14361F' };
  }

  function averageMastery(points: KnowledgePoint[]) {
    if (points.length === 0) return 0;
    return Math.round(points.reduce((sum, point) => sum + (knowledgeState[point.id]?.mastery || 0), 0) / points.length);
  }

  function getMasteryBucket(mastery: number) {
    if (mastery <= 0) return 'none';
    if (mastery < 60) return 'basic';
    if (mastery < 80) return 'intermediate';
    return 'mastered';
  }

  function getDistribution(points: KnowledgePoint[]) {
    const counts = { none: 0, basic: 0, intermediate: 0, mastered: 0 };
    points.forEach((point) => {
      const bucket = getMasteryBucket(knowledgeState[point.id]?.mastery || 0);
      counts[bucket] += 1;
    });
    return counts;
  }

  function getNodeChrome({
    mastery,
    unlocked,
    selected,
    inToday,
    bottleneck
  }: {
    mastery: number;
    unlocked: boolean;
    selected: boolean;
    inToday: boolean;
    bottleneck: boolean;
  }) {
    const level = getMasteryLevel(mastery);
    let borderColor = level.border;
    let borderStyle: 'solid' | 'dashed' = 'solid';
    let boxShadow = 'none';

    if (viewMode === 'unlock') {
      borderColor = unlocked ? '#69A4FF' : '#7A2E35';
      borderStyle = unlocked ? 'solid' : 'dashed';
    }

    if (viewMode === 'action') {
      if (inToday) borderColor = '#F4F1E8';
      if (bottleneck) borderColor = '#FF7B7B';
    }

    if (selected) {
      boxShadow = '0 0 0 3px rgba(0,255,136,0.42)';
    } else if (inToday && viewMode !== 'mastery') {
      boxShadow = '0 0 0 2px rgba(244,241,232,0.24)';
    }

    return {
      level,
      borderColor,
      borderStyle,
      boxShadow
    };
  }

  function getNodeBadges(points: KnowledgePoint[]) {
    const hasToday = points.some((point) => todayKnowledgeIds.has(point.id));
    const hasLock = points.some((point) => !isUnlocked(point.id, knowledgeState));
    const hasBottleneck = points.some((point) => bottleneckKnowledgeIds.has(point.id));
    const avgRoi = points.reduce((sum, point) => sum + point.priorityScore, 0) / Math.max(points.length, 1);
    const badges: Array<{ label: string; color: string; bg: string }> = [];

    if (hasToday) badges.push({ label: 'TODAY', color: '#F4F1E8', bg: 'rgba(244,241,232,0.12)' });
    if (hasBottleneck) badges.push({ label: '!', color: '#FF9A9A', bg: 'rgba(197,59,59,0.16)' });
    if (hasLock) badges.push({ label: 'LOCK', color: '#E69AA3', bg: 'rgba(122,46,53,0.16)' });
    if (avgRoi > 0) {
      const priority = getPriorityTier(avgRoi, knowledgePriorityScores);
      const tone = getPriorityTone(priority);
      badges.push({
        label: getPriorityLabel(priority),
        color: tone.color,
        bg: tone.bg
      });
    }

    return badges.slice(0, 3);
  }

  chapterGroups.forEach((chapterGroup) => {
    const chapterStartY = rowCursor.y;
    chapterGroup.sections.forEach((section) => {
      const sectionStartY = rowCursor.y;
      section.methods.forEach((method) => {
        methodNodePositions[method.key] = { x: methodColumnX, y: rowCursor.y + methodHeight / 2 };
        rowCursor.y += methodHeight + methodGap;
      });
      const methodBlockHeight = Math.max(section.methods.length, 1) * methodHeight + Math.max(section.methods.length - 1, 0) * methodGap;
      sectionNodePositions[section.key] = { x: sectionColumnX, y: sectionStartY + Math.max(methodBlockHeight, sectionHeaderHeight) / 2 };
      rowCursor.y += sectionGap;
    });
    const chapterEndY = rowCursor.y - sectionGap;
    chapterNodePositions[chapterGroup.chapter] = {
      x: chapterColumnX,
      y: chapterStartY + Math.max(chapterEndY - chapterStartY, chapterHeaderHeight) / 2
    };
    rowCursor.y += chapterGap;
  });

  const graphHeight = Math.max(rowCursor.y + 120, fullscreen ? 1200 : 920);
  const effectiveZoom = zoom;
  const effectivePan = fullscreen ? pan : { x: 0, y: 0 };

  function clampZoom(nextZoom: number) {
    return Math.max(0.5, Math.min(1.8, Number(nextZoom.toFixed(2))));
  }

  function nudgeZoom(delta: number) {
    setZoom((current) => clampZoom(current + delta));
  }

  function resetViewport() {
    setZoom(fullscreen ? 0.9 : 0.74);
    setPan({ x: fullscreen ? 12 : -72, y: fullscreen ? 24 : -12 });
  }

  function centerTreeOnSelection(nextZoom = zoom) {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const methodCenter = selectedMethod ? methodNodePositions[selectedMethod.key] : null;
    const sectionCenter = selectedSection ? sectionNodePositions[selectedSection.key] : null;
    const chapterCenter = selectedSection ? chapterNodePositions[selectedSection.chapter] : null;
    const target = methodCenter || sectionCenter || chapterCenter;
    if (!target) return;

    if (fullscreen) {
      setPan({
        x: viewport.clientWidth / 2 - target.x * nextZoom,
        y: viewport.clientHeight / 2 - target.y * nextZoom
      });
      return;
    }

    const nextLeft = Math.max(0, target.x * nextZoom - viewport.clientWidth / 2);
    const nextTop = Math.max(0, target.y * nextZoom - viewport.clientHeight / 2);
    viewport.scrollTo({
      left: nextLeft,
      top: nextTop,
      behavior: 'smooth'
    });
  }

  useEffect(() => {
    const timer = window.requestAnimationFrame(() => {
      centerTreeOnSelection();
    });
    return () => window.cancelAnimationFrame(timer);
  }, [focusRequest, fullscreen]);

  function beginDrag(event: PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest('[data-tree-node="true"]')) return;
    dragRef.current = { x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const activeDrag = dragRef.current;
    if (!activeDrag) return;
    setPan({
      x: activeDrag.panX + (event.clientX - activeDrag.x),
      y: activeDrag.panY + (event.clientY - activeDrag.y)
    });
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragRef.current = null;
    setDragging(false);
  }

  function handleWheel(event: WheelEvent<HTMLDivElement>) {
    if (!fullscreen) return;
    event.preventDefault();
    const delta = event.deltaY < 0 ? 0.08 : -0.08;
    setZoom((current) => {
      const nextZoom = clampZoom(current + delta);
      centerTreeOnSelection(nextZoom);
      return nextZoom;
    });
  }

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <GitBranch className="w-4 h-4 text-[#00FF88]" />
            <h2 className="text-white font-semibold">{fullscreen ? 'Knowledge Tree Fullscreen' : 'Knowledge Tree'}</h2>
          </div>
          <p className="text-[#8A8A9A] text-xs">
            Horizontal textbook tree: L1 chapter, L2 section, L3 method. The tree stays compact, and detailed knowledge points are handled through the selected panel instead of being fully expanded inside every L3 card.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 lg:items-end">
          <div className="flex flex-wrap gap-2">
            <LegendPill label="Completely New" color="#8A8A9A" bg="#16161D" />
            <LegendPill label="Basic Questions" color="#FF7B7B" bg="#31181B" />
            <LegendPill label="Medium Questions" color="#FFD24D" bg="#342A15" />
            <LegendPill label="Mastered" color="#4ADE80" bg="#16311E" />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-full border border-[#2A2A35] bg-[#0F0F15] p-1">
              {([
                ['mastery', 'Mastery'],
                ['unlock', 'Unlock'],
                ['action', 'Action']
              ] as Array<[TreeViewMode, string]>).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onChangeViewMode(mode)}
                  className={`rounded-full px-3 py-1 text-[11px] transition-all ${
                    viewMode === mode ? 'bg-[#F4F1E8] text-[#111111]' : 'text-[#9A9AA6] hover:text-[#F4F1E8]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                className="h-9 min-w-9 border-[#2A2A35] bg-[#0F0F15] px-0 text-[#F4F1E8] hover:bg-[#181822]"
                onClick={() => nudgeZoom(-0.12)}
              >
                -
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-9 min-w-[78px] border-[#2A2A35] bg-[#0F0F15] text-[#F4F1E8] hover:bg-[#181822]"
                onClick={resetViewport}
              >
                {Math.round(effectiveZoom * 100)}%
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-9 min-w-9 border-[#2A2A35] bg-[#0F0F15] px-0 text-[#F4F1E8] hover:bg-[#181822]"
                onClick={() => nudgeZoom(0.12)}
              >
                +
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-9 border-[#2A2A35] bg-[#0F0F15] text-[#F4F1E8] hover:bg-[#181822]"
                onClick={onToggleFullscreen}
              >
                {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                {fullscreen ? 'Exit Fullscreen' : 'Open Fullscreen'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border border-[#20202B] bg-[#0D0D13] ${fullscreen ? 'h-[calc(100%-84px)]' : ''}`}>
        <div
          ref={viewportRef}
          className={`relative ${fullscreen ? 'h-full overflow-hidden' : 'h-[920px] overflow-auto'} ${
            fullscreen ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-auto'
          }`}
          onPointerDown={fullscreen ? beginDrag : undefined}
          onPointerMove={fullscreen ? moveDrag : undefined}
          onPointerUp={fullscreen ? endDrag : undefined}
          onPointerLeave={fullscreen ? endDrag : undefined}
          onPointerCancel={fullscreen ? endDrag : undefined}
          onWheel={fullscreen ? handleWheel : undefined}
        >
          <div
            className="relative"
            style={{
              transform: `translate(${effectivePan.x}px, ${effectivePan.y}px) scale(${effectiveZoom})`,
              transformOrigin: '0 0',
              width: graphWidth,
              height: graphHeight,
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(140,145,160,0.16) 1px, transparent 0)',
              backgroundSize: '24px 24px'
            }}
          >
            <svg
              viewBox={`0 0 ${graphWidth} ${graphHeight}`}
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none"
            >
              {chapterGroups.flatMap((chapterGroup) =>
                chapterGroup.sections.map((section) => {
                  const chapterPos = chapterNodePositions[chapterGroup.chapter];
                  const sectionPos = sectionNodePositions[section.key];
                  if (!chapterPos || !sectionPos) return null;
                  const isSelected = section.key === selectedSection?.key;
                  return (
                    <path
                      key={`${chapterGroup.chapter}-${section.key}`}
                      d={`M ${chapterPos.x + 116} ${chapterPos.y} C ${chapterPos.x + 260} ${chapterPos.y}, ${sectionPos.x - 180} ${sectionPos.y}, ${sectionPos.x - 116} ${sectionPos.y}`}
                      stroke={isSelected ? '#00FF88' : 'rgba(108,119,154,0.45)'}
                      strokeWidth={isSelected ? '2.4' : '1.4'}
                      strokeOpacity={isSelected ? 0.95 : 0.55}
                      fill="none"
                    />
                  );
                })
              )}
              {chapterGroups.flatMap((chapterGroup) =>
                chapterGroup.sections.flatMap((section) =>
                  section.methods.map((method) => {
                    const sectionPos = sectionNodePositions[section.key];
                    const methodPos = methodNodePositions[method.key];
                    if (!sectionPos || !methodPos) return null;
                    const isSelected = method.key === selectedMethod?.key;
                    return (
                      <path
                        key={`${section.key}-${method.key}`}
                        d={`M ${sectionPos.x + 128} ${sectionPos.y} C ${sectionPos.x + 200} ${sectionPos.y}, ${methodPos.x - 220} ${methodPos.y}, ${methodPos.x - 156} ${methodPos.y}`}
                        stroke={isSelected ? '#FFB800' : 'rgba(255,184,0,0.34)'}
                        strokeWidth={isSelected ? '2.2' : '1.2'}
                        strokeOpacity={isSelected ? 0.95 : 0.72}
                        fill="none"
                      />
                    );
                  })
                )
              )}
            </svg>

            <div className="absolute left-[84px] top-6 flex gap-[372px] text-[11px] uppercase tracking-[0.22em] text-[#707489]">
              <span>L1 Chapter</span>
              <span>L2 Section</span>
              <span>L3 Method</span>
            </div>

            {chapterGroups.map((chapterGroup) => {
              const chapterPos = chapterNodePositions[chapterGroup.chapter];
              const isSelected = chapterGroup.sections.some((section) => section.key === selectedSection?.key);
              const chapterPoints = chapterGroup.sections.flatMap((section) => section.points);
              const chapterMastery = averageMastery(chapterPoints);
              const chapterChrome = getNodeChrome({
                mastery: chapterMastery,
                unlocked: chapterPoints.some((point) => isUnlocked(point.id, knowledgeState)),
                selected: isSelected,
                inToday: chapterPoints.some((point) => todayKnowledgeIds.has(point.id)),
                bottleneck: chapterPoints.some((point) => bottleneckKnowledgeIds.has(point.id))
              });
              const chapterBadges = getNodeBadges(chapterPoints);
              const chapterDistribution = getDistribution(chapterPoints);
              return (
                <button
                  key={chapterGroup.chapter}
                  type="button"
                  data-tree-node="true"
                  onClick={() => {
                    const nextPoint =
                      chapterGroup.sections[0]?.points.find((point) => point.plannable !== false) ||
                      chapterGroup.sections[0]?.points[0];
                    if (nextPoint) onSelectKnowledgePoint(nextPoint.id);
                  }}
                  className={`absolute w-[232px] -translate-x-1/2 -translate-y-1/2 rounded-[28px] border px-5 py-4 text-left shadow-[0_12px_28px_rgba(0,0,0,0.28)] transition-all ${isSelected ? 'ring-2 ring-[#00FF88]/35' : ''}`}
                  style={{
                    left: chapterPos.x,
                    top: chapterPos.y,
                    borderColor: chapterChrome.borderColor,
                    borderStyle: chapterChrome.borderStyle,
                    backgroundColor: chapterChrome.level.bg,
                    boxShadow: `${chapterChrome.boxShadow}${chapterChrome.boxShadow ? ', ' : ''}0 12px 28px rgba(0,0,0,0.28)`
                  }}
                >
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#98A0B8]">Chapter</div>
                    <div className="flex flex-wrap justify-end gap-1">
                      {chapterBadges.map((badge) => (
                        <span key={`${chapterGroup.chapter}-${badge.label}`} className="rounded-full px-1.5 py-0.5 text-[9px]" style={{ color: badge.color, backgroundColor: badge.bg }}>
                          {badge.label}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-sm font-semibold leading-snug" style={{ color: chapterChrome.level.text }}>{getChapterLabel(chapterGroup.chapter)}</div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[#8E95AD]">{chapterGroup.totalPoints} atomic nodes</span>
                    <span className="rounded-full px-2 py-1 text-[10px]" style={{ backgroundColor: chapterChrome.level.pillBg, color: chapterChrome.level.text }}>
                      {chapterChrome.level.label}
                    </span>
                  </div>
                  <ProgressDistribution counts={chapterDistribution} />
                </button>
              );
            })}

            {chapterGroups.flatMap((chapterGroup) =>
              chapterGroup.sections.map((section) => {
                const sectionPos = sectionNodePositions[section.key];
                const isSelected = section.key === selectedSection?.key;
                const sectionMastery = averageMastery(section.points);
                const sectionChrome = getNodeChrome({
                  mastery: sectionMastery,
                  unlocked: section.points.some((point) => isUnlocked(point.id, knowledgeState)),
                  selected: isSelected,
                  inToday: section.points.some((point) => todayKnowledgeIds.has(point.id)),
                  bottleneck: section.points.some((point) => bottleneckKnowledgeIds.has(point.id))
                });
                const sectionBadges = getNodeBadges(section.points);
                const sectionDistribution = getDistribution(section.points);
                const sectionPriority = getPriorityTier(section.avgRoi, sectionPriorityScores);
                const sectionPriorityTone = getPriorityTone(sectionPriority);
                return (
                  <button
                    key={section.key}
                    type="button"
                    data-tree-node="true"
                    onClick={() => onSelectSection(section)}
                    className={`absolute w-[256px] -translate-x-1/2 -translate-y-1/2 rounded-[24px] border px-4 py-4 text-left shadow-[0_10px_24px_rgba(0,0,0,0.22)] transition-all ${isSelected ? 'ring-2 ring-[#00FF88]/40' : ''}`}
                    style={{
                      left: sectionPos.x,
                      top: sectionPos.y,
                      borderColor: sectionChrome.borderColor,
                      borderStyle: sectionChrome.borderStyle,
                      backgroundColor: sectionChrome.level.bg,
                      boxShadow: `${sectionChrome.boxShadow}${sectionChrome.boxShadow ? ', ' : ''}0 10px 24px rgba(0,0,0,0.22)`
                    }}
                  >
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <div className="text-[10px] uppercase tracking-[0.16em] text-[#8D94AA]">Section</div>
                      <div className="flex flex-wrap justify-end gap-1">
                        {sectionBadges.map((badge) => (
                          <span key={`${section.key}-${badge.label}`} className="rounded-full px-1.5 py-0.5 text-[9px]" style={{ color: badge.color, backgroundColor: badge.bg }}>
                            {badge.label}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-sm font-medium leading-snug mb-3" style={{ color: sectionChrome.level.text }}>{getTopicLabel(section.topic)}</div>
                    <div className="flex items-center gap-2 flex-wrap text-[10px] text-[#9AA3BA]">
                      <span className="rounded-full px-2 py-1" style={{ backgroundColor: sectionPriorityTone.bg, color: sectionPriorityTone.color }}>
                        {getPriorityLabel(sectionPriority)}
                      </span>
                      <span className="rounded-full px-2 py-1" style={{ backgroundColor: sectionChrome.level.pillBg, color: sectionChrome.level.text }}>{section.methods.length} L3</span>
                    </div>
                    <ProgressDistribution counts={sectionDistribution} />
                  </button>
                );
              })
            )}

            {chapterGroups.flatMap((chapterGroup) =>
              chapterGroup.sections.flatMap((section) =>
                section.methods.map((method) => {
                  const methodPos = methodNodePositions[method.key];
                  const isSelected = method.key === selectedMethod?.key;
                  const methodMastery = averageMastery(method.points);
                  const methodChrome = getNodeChrome({
                    mastery: methodMastery,
                    unlocked: method.points.some((point) => isUnlocked(point.id, knowledgeState)),
                    selected: isSelected,
                    inToday: method.points.some((point) => todayKnowledgeIds.has(point.id)),
                    bottleneck: method.points.some((point) => bottleneckKnowledgeIds.has(point.id))
                  });
                  const methodBadges = getNodeBadges(method.points);
                  return (
                    <div
                      key={method.key}
                      data-tree-node="true"
                      className={`absolute w-[312px] -translate-x-1/2 -translate-y-1/2 rounded-[24px] border px-4 py-4 shadow-[0_12px_24px_rgba(0,0,0,0.24)] transition-all cursor-pointer ${isSelected ? 'ring-2 ring-[#00FF88]/45' : ''}`}
                      style={{
                        left: methodPos.x,
                        top: methodPos.y,
                        borderColor: methodChrome.borderColor,
                        borderStyle: methodChrome.borderStyle,
                        backgroundColor: methodChrome.level.bg,
                        boxShadow: `${methodChrome.boxShadow}${methodChrome.boxShadow ? ', ' : ''}0 12px 24px rgba(0,0,0,0.24)`
                      }}
                      onClick={() => {
                        const nextPoint = method.points.find((point) => point.plannable !== false) || method.points[0];
                        if (nextPoint) onSelectKnowledgePoint(nextPoint.id);
                      }}
                    >
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <div className="text-[10px] uppercase tracking-[0.16em] text-[#D4B667]">Method</div>
                        <div className="flex flex-wrap justify-end gap-1">
                          {methodBadges.map((badge) => (
                            <span key={`${method.key}-${badge.label}`} className="rounded-full px-1.5 py-0.5 text-[9px]" style={{ color: badge.color, backgroundColor: badge.bg }}>
                              {badge.label}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-sm font-semibold leading-snug mb-3" style={{ color: methodChrome.level.text }}>{getMethodLabel(method.method)}</div>
                      <div className="text-[11px] leading-5 text-[#7D859C]">
                        {method.points.length} linked knowledge point{method.points.length === 1 ? '' : 's'}
                      </div>
                    </div>
                  );
                })
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  accent
}: {
  icon: typeof Trophy;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="bg-[#141419] border border-[#2A2A35] rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4" style={{ color: accent }} />
        <span className="text-[#8A8A9A] text-xs">{label}</span>
      </div>
      <span className="text-2xl font-bold text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
        {value}
      </span>
    </div>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[#232330] bg-[#101017] px-3 py-2 min-w-[76px]">
      <div className="text-[10px] uppercase tracking-[0.14em] text-[#666677] mb-1">{label}</div>
      <div className="text-sm font-semibold text-white">{value}</div>
    </div>
  );
}

function LegendPill({ label, color, bg }: { label: string; color: string; bg: string }) {
  return (
    <span className="px-2 py-1 rounded-full text-[10px]" style={{ color, backgroundColor: bg }}>
      {label}
    </span>
  );
}

function ProgressDistribution({
  counts
}: {
  counts: { none: number; basic: number; intermediate: number; mastered: number };
}) {
  const total = counts.none + counts.basic + counts.intermediate + counts.mastered;
  if (total === 0) return null;

  const segments = [
    { key: 'none', value: counts.none, color: '#2A2A35' },
    { key: 'basic', value: counts.basic, color: '#C53B3B' },
    { key: 'intermediate', value: counts.intermediate, color: '#D0A11A' },
    { key: 'mastered', value: counts.mastered, color: '#16A34A' }
  ];

  return (
    <div className="mt-3">
      <div className="mb-1 text-[9px] uppercase tracking-[0.14em] text-[#72758A]">Knowledge Mix</div>
      <div className="flex h-2 overflow-hidden rounded-full bg-[#111118]">
        {segments.map((segment) => (
          <div
            key={segment.key}
            style={{
              width: `${(segment.value / total) * 100}%`,
              backgroundColor: segment.color
            }}
          />
        ))}
      </div>
    </div>
  );
}

function SmallStat({
  icon: Icon,
  label,
  value,
  valueColor
}: {
  icon: typeof Trophy;
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <div className="rounded-xl border border-[#22222D] bg-[#0F0F15] p-3">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-3.5 h-3.5 text-[#8A8A9A]" />
        <span className="text-[11px] text-[#8A8A9A]">{label}</span>
      </div>
      <div className="font-semibold" style={{ color: valueColor || '#FFFFFF' }}>{value}</div>
    </div>
  );
}

function InfoBlock({
  title,
  items,
  empty
}: {
  title: string;
  items: string[];
  empty: string;
}) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.14em] text-[#8A8A9A] mb-2">{title}</div>
      {items.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <span key={item} className="px-2.5 py-1.5 rounded-full bg-[#0F0F15] border border-[#232330] text-xs text-[#D4D4DD]">
              {item}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-xs text-[#666677]">{empty}</p>
      )}
    </div>
  );
}
