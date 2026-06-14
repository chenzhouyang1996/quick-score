import { motion } from 'framer-motion';
import { Zap, Target, BarChart3, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WelcomeViewProps {
  onStart: () => void;
}

export function WelcomeView({ onStart }: WelcomeViewProps) {
  const features = [
    {
      icon: Target,
      title: 'Target-aware diagnosis',
      description: 'Choose the P3 score you want, then compare your current level against that target.'
    },
    {
      icon: Zap,
      title: 'Adaptive checkpoints',
      description: 'Each topic starts with a demanding checkpoint and drops down only when needed.'
    },
    {
      icon: BarChart3,
      title: 'Actionable report',
      description: 'See estimated level, weak modules, strong modules and the next revision priorities.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex flex-col items-center justify-center px-6 py-16">
      <div
        className="fixed inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,255,136,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0,255,136,0.5) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative z-10 max-w-2xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] text-sm font-medium">
            <Zap className="w-4 h-4" />
            Edexcel IAL P3 Quick Diagnostic
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Find your current P3 level
          <br />
          <span className="text-[#00FF88]">before you start revising</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-[#8A8A9A] mb-12 max-w-lg mx-auto"
        >
          Take a short adaptive diagnostic for Edexcel IAL P3. Get an estimated level, a module-by-module
          mastery report and a focused list of what to revise next.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Button
            onClick={onStart}
            className="bg-[#00FF88] hover:bg-[#00E67A] text-[#0A0A0F] font-semibold text-lg px-8 py-6 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Start diagnostic
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
              className="bg-[#141419] border border-[#2A2A35] rounded-xl p-6 text-left hover:border-[#3A3A4A] transition-colors duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-[#00FF88]/10 flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-[#00FF88]" />
              </div>
              <h3 className="text-white font-semibold text-base mb-2">{feature.title}</h3>
              <p className="text-[#8A8A9A] text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-12 text-[#5A5A6A] text-xs"
        >
          No login required for this prototype. The result is an estimate for revision planning, not an official grade prediction.
        </motion.p>
      </div>
    </div>
  );
}
