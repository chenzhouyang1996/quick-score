import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ChevronRight, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { adaptiveDiagnosticModules } from '@/data/questionBank';
import type { DiagnosticResult, DiagnosticAnswer } from '@/types';
import { MathText } from '@/components/MathText';
import { QuestionDiagram } from '@/components/QuestionDiagram';

interface DiagnosticViewProps {
  onComplete: (result: DiagnosticResult) => void;
}

const bandScoreMap = {
  strong: 85,
  intermediate: 65,
  basic: 35,
  none: 0
} as const;

function withUnsureOption(options: { id: string; text: string }[]) {
  if (options.some((option) => option.id === 'unknown')) return options;
  return [...options, { id: 'unknown', text: 'I do not know this question yet' }];
}

export function DiagnosticView({ onComplete }: DiagnosticViewProps) {
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answers, setAnswers] = useState<DiagnosticAnswer[]>([]);
  const [moduleBandState, setModuleBandState] = useState<Record<string, 'none' | 'basic' | 'intermediate' | 'strong'>>({});
  const [timeSpent, setTimeSpent] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [startTime] = useState(Date.now());

  const currentModule = adaptiveDiagnosticModules[currentModuleIndex];
  const question = currentModule.questions[currentQuestionIndex];
  const progress = ((currentModuleIndex + currentQuestionIndex / currentModule.questions.length) / adaptiveDiagnosticModules.length) * 100;

  useEffect(() => {
    if (showResults) return;
    const timer = setInterval(() => {
      setTimeSpent(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [startTime, showResults]);

  const moduleBands = useMemo(() => {
    return adaptiveDiagnosticModules.map((entry) => ({
      id: entry.id,
      module: entry.module,
      label: entry.label,
      band: moduleBandState[entry.id]
    }));
  }, [moduleBandState]);

  const completeFlow = useCallback((nextAnswers: DiagnosticAnswer[], nextBands: Record<string, 'none' | 'basic' | 'intermediate' | 'strong'>) => {
    const scoreBuckets = new Map<string, number[]>();
    adaptiveDiagnosticModules.forEach((entry) => {
      const bandScore = bandScoreMap[nextBands[entry.id] || 'none'];
      const bucket = scoreBuckets.get(entry.scoreModule) || [];
      bucket.push(bandScore);
      scoreBuckets.set(entry.scoreModule, bucket);
    });
    const moduleScores = Object.fromEntries(
      Array.from(scoreBuckets.entries()).map(([moduleId, values]) => [
        moduleId,
        Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
      ])
    );
    const totalScore = Math.round(
      (Object.values(moduleScores) as number[]).reduce((sum, score) => sum + score, 0) / Math.max(Object.keys(moduleScores).length, 1)
    );
    const knowledgeMasteryMap = Object.fromEntries(
      adaptiveDiagnosticModules.flatMap((entry) =>
        entry.knowledgeIds.map((knowledgeId) => [knowledgeId, bandScoreMap[nextBands[entry.id] || 'none']])
      )
    );

    setShowResults(true);
    setTimeout(() => {
      onComplete({
        completed: true,
        answers: nextAnswers,
        moduleScores,
        totalScore,
        moduleMasteryBands: nextBands,
        knowledgeMasteryMap
      });
    }, 2200);
  }, [onComplete]);

  const handleSelect = useCallback((optionId: string) => {
    setSelectedOption(optionId);
  }, []);

  const handleNext = useCallback(() => {
    if (!selectedOption) return;

    const isCorrect = question.correctAnswers.includes(selectedOption);
    const answer: DiagnosticAnswer = {
      questionId: question.id,
      selectedOption,
      isCorrect,
      timeSpent: Math.floor((Date.now() - startTime) / 1000) - timeSpent
    };
    const nextAnswers = [...answers, answer];
    const nextBands = { ...moduleBandState };

    if (isCorrect) {
      nextBands[currentModule.id] =
        question.difficultyBand === 'hard'
          ? 'strong'
          : question.difficultyBand === 'medium'
          ? 'intermediate'
          : 'basic';
    } else if (question.difficultyBand === 'easy') {
      nextBands[currentModule.id] = 'none';
    }

    setAnswers(nextAnswers);
    setModuleBandState(nextBands);

    const shouldAdvanceModule = isCorrect || question.difficultyBand === 'easy';
    if (shouldAdvanceModule) {
      if (currentModuleIndex === adaptiveDiagnosticModules.length - 1) {
        completeFlow(nextAnswers, nextBands);
        return;
      }
      setCurrentModuleIndex(currentModuleIndex + 1);
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      return;
    }

    setCurrentQuestionIndex(currentQuestionIndex + 1);
    setSelectedOption(null);
  }, [answers, completeFlow, currentModule, currentModuleIndex, currentQuestionIndex, moduleBandState, question, selectedOption, startTime, timeSpent]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const difficultyLabel =
    question.difficultyBand === 'hard'
      ? 'Hard check'
      : question.difficultyBand === 'medium'
      ? 'Fallback check'
      : 'Foundation check';

  if (showResults) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-4 py-8">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-xl w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-[#00FF88]/10 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#00FF88]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Adaptive Diagnostic Complete</h2>
            <p className="text-[#8A8A9A]">Your knowledge tree is being updated from the ladder results.</p>
          </div>

          <div className="bg-[#141419] border border-[#2A2A35] rounded-xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[#8A8A9A]">Modules tested</span>
              <span className="text-white font-bold">{adaptiveDiagnosticModules.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#8A8A9A]">Time</span>
              <span className="text-white font-bold">{formatTime(timeSpent)}</span>
            </div>

            <div className="border-t border-[#2A2A35] pt-4">
              <p className="text-sm text-[#8A8A9A] mb-3">Board-by-board outcome</p>
              {moduleBands.map((entry) => {
                const band = entry.band || 'none';
                const color = band === 'strong' ? '#00FF88' : band === 'intermediate' ? '#FFB800' : band === 'basic' ? '#FF6666' : '#666677';
                const label = band === 'strong' ? 'Strong' : band === 'intermediate' ? 'Usable' : band === 'basic' ? 'Basic Only' : 'Completely New';
                return (
                  <div key={entry.id} className="mb-3 rounded-xl border border-[#242430] bg-[#101017] p-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-white">{entry.label}</span>
                      <span className="rounded-full px-2 py-1 text-[10px]" style={{ color, backgroundColor: `${color}22` }}>
                        {label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 text-center">
            <div className="flex items-center justify-center gap-2 text-[#FFB800] text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>Building your plan from the adaptive result...</span>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] px-4 py-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-white">Adaptive Diagnostic</h2>
              <p className="text-sm text-[#8A8A9A]">
                {currentModule.label} · {difficultyLabel} · Board {currentModuleIndex + 1} / {adaptiveDiagnosticModules.length}
              </p>
            </div>
            <div className="flex items-center gap-2 text-[#8A8A9A]">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-mono">{formatTime(timeSpent)}</span>
            </div>
          </div>
          <div className="h-2 bg-[#2A2A35] rounded-full overflow-hidden">
            <motion.div className="h-full bg-[#00FF88] rounded-full" initial={false} animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
          </div>
        </div>

        <div className="mb-6 grid grid-cols-2 md:grid-cols-3 gap-3">
          {moduleBands.map((entry) => {
            const active = entry.id === currentModule.id;
            const band = entry.band || 'none';
            const color = band === 'strong' ? '#00FF88' : band === 'intermediate' ? '#FFB800' : band === 'basic' ? '#FF6666' : '#666677';
            const label = band === 'strong' ? 'Strong' : band === 'intermediate' ? 'Usable' : band === 'basic' ? 'Basic Only' : 'Completely New';
            return (
              <div key={entry.id} className={`rounded-xl border p-3 ${active ? 'border-[#00FF88]/35 bg-[#00FF88]/6' : 'border-[#2A2A35] bg-[#101017]'}`}>
                <div className="text-sm text-white mb-1">{entry.label}</div>
                <div className="text-[11px]" style={{ color }}>
                  {entry.band ? label : 'Pending'}
                </div>
              </div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={question.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
            <div className="bg-[#141419] border border-[#2A2A35] rounded-xl p-6 mb-4">
              <div className="mb-3 inline-flex rounded-full bg-[#1A1A22] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#8A8A9A]">
                {difficultyLabel}
              </div>
              <MathText text={question.question} className="text-white text-lg leading-relaxed" />
              {question.diagram && <QuestionDiagram diagram={question.diagram} />}
            </div>

            <div className="mb-4 rounded-xl border border-[#232330] bg-[#101017] p-4 text-sm text-[#8A8A9A]">
              Rule: each board starts with the hardest checkpoint. If you solve it, that board stops immediately. If not, the board drops to an easier checkpoint.
            </div>

            <div className="space-y-3 mb-8">
              {withUnsureOption(question.options).map((option, index) => (
                <motion.button
                  key={option.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  onClick={() => handleSelect(option.id)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                    selectedOption === option.id
                      ? 'border-[#00FF88] bg-[#00FF88]/5'
                      : 'border-[#2A2A35] hover:border-[#4488FF] hover:bg-[#1E1E26]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold ${
                      selectedOption === option.id ? 'bg-[#00FF88] text-[#0A0A0F]' : 'bg-[#2A2A35] text-[#8A8A9A]'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    <MathText text={option.text} className="text-white pt-1" />
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="flex justify-end">
              <Button onClick={handleNext} disabled={!selectedOption} className="bg-[#00FF88] hover:bg-[#00E67A] text-[#0A0A0F] font-semibold px-6">
                Confirm
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
