import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Zap,
  Trophy,
  AlertTriangle,
  SkipForward,
  CheckCircle,
  XCircle,
  Lightbulb,
  ArrowLeft,
  Menu
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MathText } from '@/components/MathText';
import { QuestionDiagram } from '@/components/QuestionDiagram';
import { KnowledgeLessonContent } from '@/components/KnowledgeLessonContent';
import type { DayPlan, LearningItem, AppState, Question, KnowledgePoint } from '@/types';
import { knowledgeBase } from '@/data/knowledgeBase';
import { getChapterLabel, getKnowledgeTitleLabel, getMethodLabel, getTopicLabel } from '@/data/knowledgeTranslations';

interface LearningViewProps {
  day: DayPlan;
  item: LearningItem;
  itemIndex: number;
  knowledgeState: AppState['knowledgeState'];
  onCompleteItem: (skipReason?: string, autoAdvance?: boolean) => void;
  onPostponeItem: () => void;
  onPrevItem: () => void;
  onNextItem: () => void;
  onJumpToItem: (itemIndex: number) => void;
  onBackToPlan: () => void;
  onSaveAnswer: (questionId: string, selected: string[]) => void;
  userAnswers: Record<string, string[]>;
}

const typeConfig = {
  knowledge: { icon: BookOpen, label: 'Knowledge', color: '#F4F1E8' },
  learn: { icon: BookOpen, label: 'Learn', color: '#4488FF' },
  practice: { icon: Zap, label: 'Practice', color: '#FFB800' },
  exam: { icon: Trophy, label: 'Exam', color: '#00FF88' }
};

type KnowledgeSubView = 'lesson' | 'practice' | 'exam';

export function LearningView({
  day,
  item,
  itemIndex,
  knowledgeState,
  onCompleteItem,
  onPostponeItem,
  onPrevItem,
  onNextItem,
  onJumpToItem,
  onBackToPlan,
  onSaveAnswer,
  userAnswers
}: LearningViewProps) {
  const [showSidebar, setShowSidebar] = useState(false);
  const [showSkipDialog, setShowSkipDialog] = useState(false);
  const [showDifficultyDialog, setShowDifficultyDialog] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [showCompletionDialog, setShowCompletionDialog] = useState(false);
  const [submittedQuestions, setSubmittedQuestions] = useState<Record<string, boolean>>({});
  const [knowledgeSubView, setKnowledgeSubView] = useState<KnowledgeSubView>('lesson');

  const config = typeConfig[item.type];
  const TypeIcon = config.icon;
  const questions = item.questions || [];
  const practiceQuestions = item.practiceQuestions || [];
  const examQuestions = item.examQuestions || [];
  const knowledge = item.knowledgeId !== 'review'
    ? knowledgeBase.find((point) => point.id === item.knowledgeId) || null
    : null;
  const itemDisplayTitle = knowledge ? getKnowledgeTitleLabel(knowledge.title) : item.title;

  const completedItems = day.items.filter((dayItem) => dayItem.status === 'completed').length;
  const totalItems = day.items.length;
  const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;
  const mastery = item.knowledgeId && knowledgeState[item.knowledgeId]
    ? knowledgeState[item.knowledgeId].mastery
    : 0;

  useEffect(() => {
    if (knowledge && knowledge.difficulty >= 7 && (item.type === 'learn' || item.type === 'knowledge')) {
      setShowDifficultyDialog(true);
    } else {
      setShowDifficultyDialog(false);
    }
  }, [knowledge, item.type]);

  useEffect(() => {
    setShowTip(false);
    setSubmittedQuestions({});
    setKnowledgeSubView('lesson');
  }, [item.id]);

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (submittedQuestions[questionId]) return;
    onSaveAnswer(questionId, [optionId]);
  };

  const handleSkip = (reason: string) => {
    setShowSkipDialog(false);
    onCompleteItem(reason);
  };

  const handleComplete = () => {
    const isLastItem = itemIndex >= day.items.length - 1;
    if (isLastItem) {
      onCompleteItem();
      return;
    }
    onCompleteItem(undefined, false);
    setShowCompletionDialog(true);
  };

  const isQuestionCorrect = (question: Question) => {
    const selectedAnswers = userAnswers[question.id] || [];
    if (selectedAnswers.length !== question.correctAnswers.length) return false;
    return [...selectedAnswers].sort().join('|') === [...question.correctAnswers].sort().join('|');
  };

  const getQuestionStats = (questionList: Question[]) => {
    const completed = questionList.filter((question) => submittedQuestions[question.id]).length;
    const correct = questionList.filter((question) => submittedQuestions[question.id] && isQuestionCorrect(question)).length;
    const accuracy = completed > 0 ? Math.round((correct / completed) * 100) : 0;
    return { total: questionList.length, completed, correct, accuracy };
  };

  const practiceStats = getQuestionStats(practiceQuestions);
  const examStats = getQuestionStats(examQuestions);

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex">
      <AnimatePresence>
        {showSidebar && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="border-r border-[#2A2A35] bg-[#141419] overflow-hidden flex-shrink-0"
          >
            <div className="p-4 border-b border-[#2A2A35]">
              <h3 className="font-semibold text-white text-sm">{day.title}</h3>
              <p className="text-xs text-[#8A8A9A] mt-1">{completedItems}/{totalItems} completed</p>
            </div>
            <div className="p-2 space-y-1 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 80px)' }}>
              {day.items.map((dayItem, index) => {
                const isCurrent = index === itemIndex;
                const isCompleted = dayItem.status === 'completed';
                const isSkipped = dayItem.status === 'skipped';
                const itemConfig = typeConfig[dayItem.type];
                const ItemIcon = itemConfig.icon;

                return (
                  <button
                    key={dayItem.id}
                    onClick={() => onJumpToItem(index)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      isCurrent
                        ? 'bg-[#00FF88]/10 border border-[#00FF88]/30'
                        : 'hover:bg-[#1E1E26] border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <ItemIcon className="w-4 h-4" style={{ color: itemConfig.color }} />
                      <span className={`text-sm truncate ${isCurrent ? 'text-[#00FF88] font-medium' : 'text-[#8A8A9A]'}`}>
                        {dayItem.knowledgeId !== 'review'
                          ? getKnowledgeTitleLabel(knowledgeBase.find((point) => point.id === dayItem.knowledgeId)?.title || dayItem.title)
                          : dayItem.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1 ml-6">
                      {isCompleted && <CheckCircle className="w-3 h-3 text-[#00FF88]" />}
                      {isSkipped && <span className="text-[10px] text-[#FF4444]">skipped</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="border-b border-[#2A2A35] px-4 py-3 flex items-center gap-4">
          <Button
            onClick={onBackToPlan}
            variant="ghost"
            size="sm"
            className="text-[#8A8A9A] hover:text-white hover:bg-[#1E1E26]"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Plan
          </Button>

          <Button
            onClick={() => setShowSidebar(!showSidebar)}
            variant="ghost"
            size="sm"
            className="text-[#8A8A9A] hover:text-white hover:bg-[#1E1E26]"
          >
            <Menu className="w-4 h-4" />
          </Button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#5A5A6A]">{day.title}</span>
              <span className="text-xs text-[#5A5A6A]">-</span>
              <span className="text-xs font-medium" style={{ color: config.color }}>{config.label}</span>
            </div>
            <h1 className="text-sm font-semibold text-white truncate">{itemDisplayTitle}</h1>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            {knowledge && (
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-xs text-[#8A8A9A]">Mastery</span>
                <div className="w-16 h-1.5 bg-[#2A2A35] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${mastery}%`,
                      backgroundColor: mastery >= 70 ? '#00FF88' : mastery >= 40 ? '#FFB800' : '#FF4444'
                    }}
                  />
                </div>
                <span className="text-xs text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{mastery}%</span>
              </div>
            )}
          </div>
        </div>

        <div className="px-4 py-2 bg-[#141419] border-b border-[#2A2A35]">
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#8A8A9A]">Pool Progress</span>
            <div className="flex-1 h-1.5 bg-[#2A2A35] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#00FF88] rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <span className="text-xs text-[#00FF88] font-medium">{Math.round(progress)}%</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="max-w-3xl mx-auto">
            <AnimatePresence>
              {showDifficultyDialog && knowledge && knowledge.difficulty >= 7 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-[#FFB800]/10 border border-[#FFB800]/30 rounded-xl p-4 mb-6"
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-[#FFB800] flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="text-white text-sm font-medium">Difficult topic detected</p>
                        <span className="px-2 py-0.5 rounded bg-[#FF4444]/20 text-[#FF4444] text-xs font-bold">
                          Difficulty {knowledge.difficulty}/10
                        </span>
                      </div>
                      <p className="text-[#8A8A9A] text-xs mb-3">
                        This topic is expensive. Continue now, postpone it to later in the plan, or skip it for the moment.
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        <Button onClick={() => setShowDifficultyDialog(false)} size="sm" className="bg-[#00FF88] hover:bg-[#00E67A] text-[#0A0A0F] font-semibold">
                          Continue
                        </Button>
                        <Button
                          onClick={() => { setShowDifficultyDialog(false); onPostponeItem(); }}
                          size="sm"
                          variant="outline"
                          className="border-[#FFB800] text-[#FFB800] hover:bg-[#FFB800]/10"
                        >
                          Postpone
                        </Button>
                        <Button
                          onClick={() => { setShowDifficultyDialog(false); handleSkip('Too difficult - skipped'); }}
                          size="sm"
                          variant="outline"
                          className="border-[#FF4444] text-[#FF4444] hover:bg-[#FF4444]/10"
                        >
                          <SkipForward className="w-3 h-3 mr-1" />
                          Skip
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showSkipDialog && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-[#FF4444]/10 border border-[#FF4444]/30 rounded-xl p-4 mb-6"
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-[#FF4444] flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium mb-2">Skip this topic?</p>
                      <p className="text-[#8A8A9A] text-xs mb-3">
                        Use skipping only when the time-cost is genuinely not worth it right now.
                      </p>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => setShowSkipDialog(false)}
                          size="sm"
                          variant="outline"
                          className="border-[#2A2A35] text-white hover:bg-[#1E1E26]"
                        >
                          Keep learning
                        </Button>
                        <Button onClick={() => handleSkip('Skipped intentionally')} size="sm" className="bg-[#FF4444] hover:bg-[#E63E3E] text-white">
                          Confirm skip
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {item.type === 'knowledge' && (
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${config.color}15` }}>
                        <TypeIcon className="w-5 h-5" style={{ color: config.color }} />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-white">{itemDisplayTitle}</h2>
                        <p className="text-sm text-[#8A8A9A]">{item.description}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                      <StageCard
                        step="01"
                        title="Knowledge Intro"
                        description="Read the method and understand the exact scoring move."
                        active={knowledgeSubView === 'lesson'}
                        status="current"
                        summary="Full teaching notes are shown on this page."
                        onOpen={knowledgeSubView === 'lesson' ? undefined : () => setKnowledgeSubView('lesson')}
                        openLabel="Back to lesson"
                      />
                      <StageCard
                        step="02"
                        title="Practice"
                        description="Open the targeted practice page and work through the full set there."
                        active={knowledgeSubView === 'practice'}
                        status={practiceQuestions.length > 0 ? (practiceStats.completed === practiceStats.total ? 'completed' : 'pending') : 'done'}
                        summary={practiceQuestions.length > 0 ? `${practiceStats.total} questions · ${practiceStats.completed} completed · ${practiceStats.accuracy}% accuracy` : 'No practice questions'}
                        onOpen={practiceQuestions.length > 0 ? () => setKnowledgeSubView('practice') : undefined}
                        openLabel="Open practice"
                      />
                      <StageCard
                        step="03"
                        title="Exam"
                        description="Open the past-paper page separately and finish the mapped real questions there."
                        active={knowledgeSubView === 'exam'}
                        status={examQuestions.length > 0 ? (examStats.completed === examStats.total ? 'completed' : 'pending') : 'done'}
                        summary={examQuestions.length > 0 ? `${examStats.total} questions · ${examStats.completed} completed · ${examStats.accuracy}% accuracy` : 'No exam questions'}
                        onOpen={examQuestions.length > 0 ? () => setKnowledgeSubView('exam') : undefined}
                        openLabel="Open exam set"
                      />
                    </div>

                    {knowledgeSubView === 'lesson' ? (
                      <>
                        <div className="mb-6">
                          {knowledge ? (
                            <KnowledgeLessonContent knowledge={knowledge} />
                          ) : item.content ? (
                            <div className="bg-[#141419] border border-[#2A2A35] rounded-xl p-6">
                              <div className="prose prose-invert prose-sm max-w-none whitespace-pre-line">
                                {item.content}
                              </div>
                            </div>
                          ) : (
                            <div className="bg-[#141419] border border-[#2A2A35] rounded-xl p-6">
                              <p className="text-[#8A8A9A]">No detailed content loaded yet.</p>
                            </div>
                          )}
                        </div>

                        {knowledge && knowledge.tips.length > 0 && (
                          <div className="bg-[#FFB800]/5 border border-[#FFB800]/20 rounded-xl p-4 mb-6">
                            <div className="flex items-center gap-2 mb-3">
                              <Lightbulb className="w-4 h-4 text-[#FFB800]" />
                              <span className="text-sm font-semibold text-[#FFB800]">Exam moves</span>
                            </div>
                            <ul className="space-y-2">
                              {knowledge.tips.map((tip, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm text-[#8A8A9A]">
                                  <span className="text-[#FFB800] mt-1">-</span>
                                  {tip}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </>
                    ) : (
                      <QuestionStagePage
                        title={knowledgeSubView === 'practice' ? 'Practice Set' : 'Exam Set'}
                        accent={knowledgeSubView === 'practice' ? '#FFB800' : '#00FF88'}
                        questions={knowledgeSubView === 'practice' ? practiceQuestions : examQuestions}
                        stats={knowledgeSubView === 'practice' ? practiceStats : examStats}
                        submittedQuestions={submittedQuestions}
                        userAnswers={userAnswers}
                        reminderKnowledge={knowledge}
                        onBack={() => setKnowledgeSubView('lesson')}
                        onSelectOption={handleSelectOption}
                        onSubmitQuestion={(questionId) => setSubmittedQuestions((prev) => ({ ...prev, [questionId]: true }))}
                      />
                    )}
                  </div>
                )}

                {item.type === 'learn' && (
                  <div className="bg-[#141419] border border-[#2A2A35] rounded-xl p-6">
                    {item.content ? (
                      <div className="prose prose-invert prose-sm max-w-none whitespace-pre-line">
                        {item.content}
                      </div>
                    ) : (
                      <p className="text-[#8A8A9A]">No detailed content loaded yet.</p>
                    )}
                  </div>
                )}

                {(item.type === 'practice' || item.type === 'exam') && questions.length > 0 && (
                  <QuestionStagePage
                    title={item.type === 'practice' ? 'Practice Set' : 'Exam Set'}
                    accent={item.type === 'practice' ? '#FFB800' : '#00FF88'}
                    questions={questions}
                    stats={getQuestionStats(questions)}
                    submittedQuestions={submittedQuestions}
                    userAnswers={userAnswers}
                    reminderKnowledge={knowledge}
                    onSelectOption={handleSelectOption}
                    onSubmitQuestion={(questionId) => setSubmittedQuestions((prev) => ({ ...prev, [questionId]: true }))}
                  />
                )}

                {item.knowledgeId === 'review' && (
                  <div className="text-center py-12">
                    <BookOpen className="w-12 h-12 text-[#8A8A9A] mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">Review block</h3>
                    <p className="text-[#8A8A9A] text-sm mb-6">Revisit weak knowledge points and redo mistakes from earlier days.</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="border-t border-[#2A2A35] px-4 py-3 bg-[#141419]">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <Button onClick={onPrevItem} disabled={itemIndex === 0} variant="ghost" size="sm" className="text-[#8A8A9A] hover:text-white">
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>

            <div className="flex items-center gap-2">
              {knowledge && knowledge.tips.length > 0 && (
                <Button onClick={() => setShowTip(!showTip)} variant="ghost" size="sm" className="text-[#FFB800] hover:text-[#FFB800] hover:bg-[#FFB800]/10">
                  <Lightbulb className="w-4 h-4 mr-1" />
                  Tips
                </Button>
              )}

              {knowledge && knowledge.difficulty >= 7 && (
                <Button onClick={() => setShowSkipDialog(true)} variant="ghost" size="sm" className="text-[#FF4444] hover:text-[#FF4444] hover:bg-[#FF4444]/10">
                  <SkipForward className="w-4 h-4 mr-1" />
                  Skip
                </Button>
              )}

              <Button onClick={handleComplete} size="sm" className="bg-[#00FF88] hover:bg-[#00E67A] text-[#0A0A0F] font-semibold">
                <CheckCircle className="w-4 h-4 mr-1" />
                Complete
              </Button>
            </div>

            <Button onClick={onNextItem} disabled={itemIndex >= day.items.length - 1} variant="ghost" size="sm" className="text-[#8A8A9A] hover:text-white">
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {showCompletionDialog && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#06060B]/72 px-4"
            >
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                className="w-full max-w-md rounded-2xl border border-[#2A2A35] bg-[#141419] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00FF88]/12">
                    <CheckCircle className="w-5 h-5 text-[#00FF88]" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">This section is complete</div>
                    <div className="text-sm text-[#8A8A9A]">Choose what you want to do next.</div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#232330] bg-[#101017] px-4 py-3 mb-5">
                  <div className="text-xs uppercase tracking-[0.14em] text-[#70778E] mb-1">Completed</div>
                  <div className="text-sm text-white">{itemDisplayTitle}</div>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1 border-[#2A2A35] text-white hover:bg-[#1E1E26]"
                    onClick={() => {
                      setShowCompletionDialog(false);
                      onBackToPlan();
                    }}
                  >
                    Exit
                  </Button>
                  <Button
                    className="flex-1 bg-[#00FF88] hover:bg-[#00E67A] text-[#0A0A0F] font-semibold"
                    onClick={() => {
                      setShowCompletionDialog(false);
                      onNextItem();
                    }}
                  >
                    Next Section
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}

          {showTip && knowledge && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-[#1E1E26] border border-[#FFB800]/30 rounded-xl p-4 max-w-md shadow-2xl z-50"
            >
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="w-4 h-4 text-[#FFB800]" />
                <span className="text-sm font-semibold text-[#FFB800]">Exam moves</span>
                <button onClick={() => setShowTip(false)} className="ml-auto text-[#8A8A9A] hover:text-white">
                  <XCircle className="w-4 h-4" />
                </button>
              </div>
              <ul className="space-y-1">
                {knowledge.tips.map((tip, index) => (
                  <li key={index} className="text-sm text-white">- {tip}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function StageCard({
  step,
  title,
  description,
  active,
  status,
  summary,
  onOpen,
  openLabel
}: {
  step: string;
  title: string;
  description: string;
  active: boolean;
  status: string;
  summary?: string;
  onOpen?: () => void;
  openLabel?: string;
}) {
  const statusLabel = status === 'completed' ? 'done' : status === 'skipped' ? 'skipped' : active ? 'current' : 'pending';

  return (
    <div className={`flex h-full flex-col rounded-xl border p-4 ${active ? 'border-[#00FF88]/35 bg-[#00FF88]/6' : 'border-[#242430] bg-[#101017]'}`}>
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="text-[11px] uppercase tracking-[0.14em] text-[#8A8A9A]">{step}</span>
        <span className={`px-2 py-0.5 rounded-full text-[10px] ${statusLabel === 'done' ? 'bg-[#00FF88]/12 text-[#00FF88]' : statusLabel === 'current' ? 'bg-[#69A4FF]/12 text-[#69A4FF]' : statusLabel === 'skipped' ? 'bg-[#FF4444]/12 text-[#FF4444]' : 'bg-[#2A2A35] text-[#8A8A9A]'}`}>
          {statusLabel}
        </span>
      </div>
      <div className="text-sm font-semibold text-white mb-2">{title}</div>
      <p className="text-xs text-[#8A8A9A] leading-6 mb-3">{description}</p>
      <div className="flex-1">
        {summary && <div className="text-[11px] text-[#B7BAC7] leading-5 mb-4">{summary}</div>}
      </div>
      {onOpen && (
        <button
          onClick={onOpen}
          className={`mt-auto inline-flex h-10 w-full items-center justify-center rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
            active
              ? 'border-[#00FF88]/35 bg-[#00FF88]/10 text-[#00FF88] hover:bg-[#00FF88]/16'
              : 'border-[#2C3244] bg-[#171A24] text-white hover:border-[#4B5575] hover:bg-[#1C2130]'
          }`}
        >
          {openLabel || 'Open this stage'}
        </button>
      )}
    </div>
  );
}

function QuestionStagePage({
  title,
  accent,
  questions,
  stats,
  submittedQuestions,
  userAnswers,
  reminderKnowledge,
  onBack,
  onSelectOption,
  onSubmitQuestion
}: {
  title: string;
  accent: string;
  questions: Question[];
  stats: { total: number; completed: number; correct: number; accuracy: number };
  submittedQuestions: Record<string, boolean>;
  userAnswers: Record<string, string[]>;
  reminderKnowledge?: KnowledgePoint | null;
  onBack?: () => void;
  onSelectOption: (questionId: string, optionId: string) => void;
  onSubmitQuestion: (questionId: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#2A2A35] bg-[#141419] p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            {onBack && (
              <button onClick={onBack} className="mb-3 inline-flex items-center gap-2 text-sm text-[#8A8A9A] hover:text-white">
                <ChevronLeft className="h-4 w-4" />
                Back to lesson
              </button>
            )}
            <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
            <p className="text-sm text-[#8A8A9A]">答题后会立即显示完整解析和分步骤思路。</p>
          </div>
          <div className="grid grid-cols-3 gap-3 min-w-[280px]">
            <MiniResult label="Questions" value={String(stats.total)} />
            <MiniResult label="Completed" value={`${stats.completed}/${stats.total}`} />
            <MiniResult label="Accuracy" value={`${stats.accuracy}%`} accent={accent} />
          </div>
        </div>
      </div>

      {reminderKnowledge && (
        <div className="bg-[#141419] border border-[#2A2A35] rounded-xl p-4">
          <div className="text-[11px] uppercase tracking-[0.14em] text-[#8A8A9A] mb-2">Method Reminder</div>
          <p className="text-sm text-[#D0D0D8] leading-7 mb-3">{getTopicLabel(reminderKnowledge.l2Topic)}</p>
          <p className="text-xs text-[#6D7386] mb-3">{getChapterLabel(reminderKnowledge.l1Module)} / {getMethodLabel(reminderKnowledge.l3MethodFamily)}</p>
          <div className="flex flex-wrap gap-2">
            {reminderKnowledge.tips.map((tip, index) => (
              <span key={index} className="px-2.5 py-1.5 rounded-full bg-[#0F0F15] border border-[#232330] text-xs text-[#D4D4DD]">
                {tip}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4">
        {questions.map((question, index) => (
          <QuestionBlock
            key={question.id}
            question={question}
            index={index}
            accent={accent}
            submitted={Boolean(submittedQuestions[question.id])}
            selectedAnswers={userAnswers[question.id] || []}
            onSelectOption={(optionId) => onSelectOption(question.id, optionId)}
            onSubmit={() => onSubmitQuestion(question.id)}
          />
        ))}
      </div>
    </div>
  );
}

function MiniResult({
  label,
  value,
  accent
}: {
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <div className="rounded-xl border border-[#242430] bg-[#101017] px-3 py-3">
      <div className="text-[11px] uppercase tracking-[0.14em] text-[#7C8398] mb-1">{label}</div>
      <div className="text-sm font-semibold" style={{ color: accent || '#FFFFFF' }}>{value}</div>
    </div>
  );
}

function getExplanationSteps(explanation: string) {
  return explanation
    .split(/\n+|(?<=[.!?])\s+|;\s+/)
    .map((step) => step.trim())
    .filter(Boolean);
}

function QuestionBlock({
  question,
  index,
  accent,
  submitted,
  selectedAnswers,
  onSelectOption,
  onSubmit
}: {
  question: Question;
  index: number;
  accent: string;
  submitted: boolean;
  selectedAnswers: string[];
  onSelectOption: (optionId: string) => void;
  onSubmit: () => void;
}) {
  const correct = submitted && selectedAnswers.length === question.correctAnswers.length &&
    [...selectedAnswers].sort().join('|') === [...question.correctAnswers].sort().join('|');
  const explanationSteps = getExplanationSteps(question.explanation);

  return (
    <div className="bg-[#141419] border border-[#2A2A35] rounded-xl p-6">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="text-sm font-semibold text-white">Question {index + 1}</div>
        <div className="flex items-center gap-2">
          {submitted && (
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${correct ? 'bg-[#00FF88]/12 text-[#00FF88]' : 'bg-[#FF4444]/12 text-[#FF4444]'}`}>
              {correct ? 'Correct' : 'Review needed'}
            </span>
          )}
          {question.isExamQuestion && (
            <span className="text-[11px] uppercase tracking-[0.14em]" style={{ color: accent }}>
              Real Paper
            </span>
          )}
        </div>
      </div>

      {question.isExamQuestion && (
        <div className="bg-[#0F0F15] border border-[#232330] rounded-xl p-4 mb-4">
          <div className="text-sm text-white mb-1">
            {question.sourcePaper || 'Past paper'}{typeof question.sourceQuestionNumber === 'number' ? ` - Q${question.sourceQuestionNumber}` : ''}
          </div>
          {question.sourceYear && <div className="text-xs text-[#7BDDA9] mb-2">{question.sourceYear}</div>}
          {question.sourceSnippet && (
            <p className="text-xs text-[#A7A7B4] leading-6">{question.sourceSnippet}</p>
          )}
        </div>
      )}

      <MathText text={question.question} className="text-white text-lg leading-relaxed mb-6 block" />
      {question.diagram && <QuestionDiagram diagram={question.diagram} />}

      <div className="space-y-3 mb-4">
        {question.options.map((option, optionIndex) => {
          const selected = selectedAnswers.includes(option.id);
          const optionCorrect = question.correctAnswers.includes(option.id);
          let borderColor = '#2A2A35';
          let bgColor = 'transparent';

          if (submitted) {
            if (optionCorrect) {
              borderColor = '#00FF88';
              bgColor = 'rgba(0,255,136,0.1)';
            } else if (selected && !optionCorrect) {
              borderColor = '#FF4444';
              bgColor = 'rgba(255,68,68,0.1)';
            }
          } else if (selected) {
            borderColor = accent;
            bgColor = `${accent}12`;
          }

          return (
            <button
              key={option.id}
              onClick={() => !submitted && onSelectOption(option.id)}
              disabled={submitted}
              className="w-full text-left p-4 rounded-xl border-2 transition-all duration-200"
              style={{ borderColor, backgroundColor: bgColor }}
            >
              <div className="flex items-start gap-3">
                <span
                  className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold"
                  style={{
                    backgroundColor: selected ? accent : '#2A2A35',
                    color: selected ? '#0A0A0F' : '#8A8A9A'
                  }}
                >
                  {submitted && optionCorrect ? (
                    <CheckCircle className="w-5 h-5 text-[#00FF88]" />
                  ) : submitted && selected && !optionCorrect ? (
                    <XCircle className="w-5 h-5 text-[#FF4444]" />
                  ) : (
                    String.fromCharCode(65 + optionIndex)
                  )}
                </span>
                <MathText text={option.text} className="text-white pt-1" />
              </div>
            </button>
          );
        })}
      </div>

      {submitted && (
        <div className="rounded-xl border border-[#4488FF]/20 bg-[#4488FF]/5 p-4">
          <div className="text-sm font-semibold text-white mb-3">Detailed solution</div>
          <div className="space-y-3">
            {explanationSteps.map((step, stepIndex) => (
              <div key={`${question.id}-step-${stepIndex}`} className="flex gap-3 rounded-lg border border-[#232A3D] bg-[#0F1320] px-4 py-3">
                <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#69A4FF]/12 text-[11px] font-semibold text-[#69A4FF]">
                  {stepIndex + 1}
                </div>
                <MathText text={step} className="text-sm leading-7 text-white" />
              </div>
            ))}
          </div>
        </div>
      )}

      {!submitted && (
        <Button
          onClick={onSubmit}
          disabled={!selectedAnswers.length}
          className="mt-4 bg-[#00FF88] hover:bg-[#00E67A] text-[#0A0A0F] font-semibold"
        >
          Submit
        </Button>
      )}
    </div>
  );
}
