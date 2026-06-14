import { ArrowLeft, BarChart3, CheckCircle2, RotateCcw, Target, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { DayPlan, DiagnosticResult } from '@/types';
import { moduleDisplayNames } from '@/data/knowledgeBase';

interface DiagnosticReportViewProps {
  diagnostic: DiagnosticResult;
  targetScore: number;
  plan: DayPlan[];
  onRetake: () => void;
  onChangeTarget: () => void;
}

const bandLabels: Record<string, { label: string; tone: string; note: string }> = {
  strong: {
    label: 'Strong',
    tone: '#00FF88',
    note: 'Can handle higher-demand checkpoint questions.'
  },
  intermediate: {
    label: 'Usable',
    tone: '#FFB800',
    note: 'Core method is present, but harder exam variants still need work.'
  },
  basic: {
    label: 'Basic only',
    tone: '#FF6666',
    note: 'Foundation is visible, but standard exam questions are not secure yet.'
  },
  none: {
    label: 'Not secure',
    tone: '#8A8A9A',
    note: 'This area should be rebuilt before serious past-paper practice.'
  }
};

function scoreBand(score: number) {
  if (score >= 85) return 'A* / high A range';
  if (score >= 70) return 'A / B range';
  if (score >= 55) return 'B / C range';
  if (score >= 40) return 'C / D range';
  return 'Foundation rebuild needed';
}

function scoreMessage(score: number, targetScore: number) {
  const gap = targetScore - score;
  if (gap <= 0) return 'Your diagnostic score is already around your selected target. The next step is making performance stable under full-paper conditions.';
  if (gap <= 10) return 'You are close to the target. Prioritise medium and hard checkpoints in the weakest modules.';
  if (gap <= 20) return 'There is a clear but manageable gap. Start from high-frequency weak modules before broad paper practice.';
  return 'The target is still some distance away. Build the core methods first, then move into mixed exam questions.';
}

function priorityItems(plan: DayPlan[]) {
  return plan
    .flatMap((bucket) => bucket.items.map((item) => ({ bucket: bucket.title, item })))
    .slice(0, 8);
}

export function DiagnosticReportView({
  diagnostic,
  targetScore,
  plan,
  onRetake,
  onChangeTarget
}: DiagnosticReportViewProps) {
  const moduleEntries = Object.entries(diagnostic.moduleScores)
    .sort(([, a], [, b]) => a - b);
  const weakestModules = moduleEntries.slice(0, 2);
  const strongestModules = [...moduleEntries].reverse().slice(0, 2);
  const targetGap = Math.max(0, targetScore - diagnostic.totalScore);
  const priorities = priorityItems(plan);

  return (
    <div className="min-h-screen bg-[#0A0A0F] px-4 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00FF88]/30 bg-[#00FF88]/10 px-3 py-1 text-sm text-[#00FF88]">
              <BarChart3 className="h-4 w-4" />
              Edexcel IAL P3 Diagnostic Report
            </div>
            <h1 className="text-3xl font-bold md:text-5xl">Your current P3 level and next revision priorities</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#A5A5B5] md:text-base">
              This is a diagnostic estimate, not an official grade prediction. Use it to decide which P3 areas deserve attention first.
            </p>
          </div>
          <div className="flex gap-3">
            <Button onClick={onChangeTarget} variant="outline" className="border-[#2A2A35] bg-[#101017] text-white hover:bg-[#1A1A22]">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Change target
            </Button>
            <Button onClick={onRetake} className="bg-[#00FF88] text-[#0A0A0F] hover:bg-[#00E67A]">
              <RotateCcw className="mr-2 h-4 w-4" />
              Retake test
            </Button>
          </div>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-[#2A2A35] bg-[#141419] p-5">
            <div className="mb-3 flex items-center gap-2 text-[#8A8A9A]">
              <TrendingUp className="h-4 w-4" />
              Estimated level
            </div>
            <div className="text-4xl font-bold text-[#00FF88]">{diagnostic.totalScore}</div>
            <div className="mt-2 text-sm text-[#A5A5B5]">{scoreBand(diagnostic.totalScore)}</div>
          </div>

          <div className="rounded-xl border border-[#2A2A35] bg-[#141419] p-5">
            <div className="mb-3 flex items-center gap-2 text-[#8A8A9A]">
              <Target className="h-4 w-4" />
              Target
            </div>
            <div className="text-4xl font-bold">{targetScore}</div>
            <div className="mt-2 text-sm text-[#A5A5B5]">Selected target mark out of 75</div>
          </div>

          <div className="rounded-xl border border-[#2A2A35] bg-[#141419] p-5">
            <div className="mb-3 text-[#8A8A9A]">Gap to target</div>
            <div className="text-4xl font-bold text-[#FFB800]">{targetGap}</div>
            <div className="mt-2 text-sm text-[#A5A5B5]">Marks to close, based on this test</div>
          </div>

          <div className="rounded-xl border border-[#2A2A35] bg-[#141419] p-5">
            <div className="mb-3 text-[#8A8A9A]">Questions answered</div>
            <div className="text-4xl font-bold">{diagnostic.answers.length}</div>
            <div className="mt-2 text-sm text-[#A5A5B5]">Adaptive checkpoints completed</div>
          </div>
        </div>

        <div className="mb-8 rounded-xl border border-[#2A2A35] bg-[#141419] p-6">
          <h2 className="mb-2 text-xl font-semibold">Summary</h2>
          <p className="text-[#A5A5B5]">{scoreMessage(diagnostic.totalScore, targetScore)}</p>
        </div>

        <div className="mb-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-xl border border-[#2A2A35] bg-[#141419] p-6">
            <h2 className="mb-5 text-xl font-semibold">Module mastery</h2>
            <div className="space-y-4">
              {moduleEntries.map(([moduleId, score]) => {
                const band = diagnostic.moduleMasteryBands?.[moduleId] || (score >= 85 ? 'strong' : score >= 65 ? 'intermediate' : score >= 35 ? 'basic' : 'none');
                const meta = bandLabels[band];
                return (
                  <div key={moduleId}>
                    <div className="mb-2 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-medium">{moduleDisplayNames[moduleId] || moduleId}</div>
                        <div className="text-xs text-[#8A8A9A]">{meta.note}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold" style={{ color: meta.tone }}>{score}</div>
                        <div className="text-xs" style={{ color: meta.tone }}>{meta.label}</div>
                      </div>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#252531]">
                      <div className="h-full rounded-full" style={{ width: `${score}%`, backgroundColor: meta.tone }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-[#2A2A35] bg-[#141419] p-6">
              <h2 className="mb-4 text-xl font-semibold">Strongest areas</h2>
              <div className="space-y-3">
                {strongestModules.map(([moduleId, score]) => (
                  <div key={moduleId} className="flex items-center justify-between rounded-lg bg-[#101017] px-4 py-3">
                    <span>{moduleDisplayNames[moduleId] || moduleId}</span>
                    <span className="font-bold text-[#00FF88]">{score}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#2A2A35] bg-[#141419] p-6">
              <h2 className="mb-4 text-xl font-semibold">Weakest areas</h2>
              <div className="space-y-3">
                {weakestModules.map(([moduleId, score]) => (
                  <div key={moduleId} className="flex items-center justify-between rounded-lg bg-[#101017] px-4 py-3">
                    <span>{moduleDisplayNames[moduleId] || moduleId}</span>
                    <span className="font-bold text-[#FF6666]">{score}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#2A2A35] bg-[#141419] p-6">
          <h2 className="mb-2 text-xl font-semibold">Recommended revision order</h2>
          <p className="mb-5 text-sm text-[#A5A5B5]">
            These are selected from the P3 knowledge map using your diagnostic result and target score. The question bank behind this needs to become much deeper before this can be treated as high-confidence advice.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {priorities.map(({ bucket, item }, index) => (
              <div key={item.id} className="rounded-lg border border-[#242430] bg-[#101017] p-4">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#8A8A9A]">Priority {index + 1}</span>
                  <span className="rounded-full bg-[#00FF88]/10 px-2 py-1 text-xs text-[#00FF88]">{bucket}</span>
                </div>
                <div className="font-semibold">{item.title}</div>
                <div className="mt-2 text-sm leading-6 text-[#A5A5B5]">{item.description}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-[#2A2A35] bg-[#101017] p-5 text-sm leading-6 text-[#A5A5B5]">
          <div className="mb-2 flex items-center gap-2 font-semibold text-white">
            <CheckCircle2 className="h-4 w-4 text-[#00FF88]" />
            Next product step
          </div>
          The current test structure is only a prototype. The important next build is a comprehensive P3 diagnostic bank: every question should be tagged by syllabus point, method family, difficulty, mark value, source, common error, and what a wrong answer means.
        </div>
      </div>
    </div>
  );
}
