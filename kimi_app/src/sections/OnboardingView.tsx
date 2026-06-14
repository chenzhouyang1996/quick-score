import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { OnboardingData } from '@/types';

interface OnboardingViewProps {
  onComplete: (data: OnboardingData) => void;
}

const targetOptions = [50, 55, 60, 65, 70, 75];

export function OnboardingView({ onComplete }: OnboardingViewProps) {
  const [targetScore, setTargetScore] = useState<OnboardingData['targetScore']>(60);

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-xl bg-[#00FF88]/10 flex items-center justify-center mx-auto mb-4">
              <Target className="w-7 h-7 text-[#00FF88]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Choose your P3 target score</h2>
            <p className="text-[#8A8A9A]">
              The diagnostic report will compare your current level with this target and highlight the modules that matter most.
            </p>
          </div>

          <div className="bg-[#141419] border border-[#2A2A35] rounded-xl p-6 mb-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {targetOptions.map((score) => {
                const selected = targetScore === score;
                return (
                  <button
                    key={score}
                    type="button"
                    onClick={() => setTargetScore(score)}
                    className={`rounded-2xl border px-4 py-5 transition-all ${
                      selected
                        ? 'border-[#00FF88] bg-[#00FF88]/8 text-[#00FF88]'
                        : 'border-[#2A2A35] bg-[#101017] text-white hover:border-[#3A3A4A]'
                    }`}
                  >
                    <div className="text-3xl font-bold tabular-nums">{score}</div>
                    <div className="mt-1 text-xs opacity-80">/ 75</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-[#2A2A35] bg-[#101017] p-4 mb-6 text-sm text-[#8A8A9A] leading-7">
            This first version focuses on diagnosis, not a full daily study app. After the test, you will see your estimated level,
            module mastery and a short revision priority list.
          </div>

          <Button
            onClick={() => onComplete({ targetScore, daysAvailable: 0 })}
            className="w-full bg-[#00FF88] hover:bg-[#00E67A] text-[#0A0A0F] font-semibold"
          >
            Start diagnostic test
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
