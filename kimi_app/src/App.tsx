import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '@/hooks/useAppStore';
import { WelcomeView } from '@/sections/WelcomeView';
import { AuthView } from '@/sections/AuthView';
import { OnboardingView } from '@/sections/OnboardingView';
import { DiagnosticView } from '@/sections/DiagnosticView';
import { PlanView } from '@/sections/PlanView';
import { LearningView } from '@/sections/LearningView';
import { DailyReportView } from '@/sections/DailyReportView';
import { DiagnosticReportView } from '@/sections/DiagnosticReportView';

function App() {
  const {
    state,
    currentDay,
    currentItem,
    navigateTo,
    signIn,
    signUp,
    signOut,
    completeOnboarding,
    completeDiagnostic,
    startDay,
    startTask,
    completeItem,
    postponeItem,
    nextItem,
    prevItem,
    jumpToItem,
    saveAnswer,
    dismissReport,
    resetPlanToBaseline,
    getEstimatedScore
  } = useAppStore();

  const estimatedScore = getEstimatedScore();

  const pageTransition = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
      <AnimatePresence mode="wait">
        {state.currentView === 'welcome' && (
          <motion.div key="welcome" {...pageTransition}>
            <WelcomeView onStart={() => navigateTo('onboarding')} />
          </motion.div>
        )}

        {state.currentView === 'auth' && (
          <motion.div key="auth" {...pageTransition}>
            <AuthView onBack={() => navigateTo('welcome')} onSignIn={signIn} onSignUp={signUp} />
          </motion.div>
        )}

        {state.currentView === 'onboarding' && (
          <motion.div key="onboarding" {...pageTransition}>
            <OnboardingView onComplete={completeOnboarding} />
          </motion.div>
        )}

        {state.currentView === 'diagnostic' && (
          <motion.div key="diagnostic" {...pageTransition}>
            <DiagnosticView onComplete={completeDiagnostic} />
          </motion.div>
        )}

        {state.currentView === 'plan' && state.learningPlan.length > 0 && state.diagnostic && state.onboarding && (
          <motion.div key="diagnostic-report" {...pageTransition}>
            <DiagnosticReportView
              diagnostic={state.diagnostic}
              targetScore={state.onboarding.targetScore}
              plan={state.learningPlan}
              onRetake={() => navigateTo('diagnostic')}
              onChangeTarget={() => navigateTo('onboarding')}
            />
          </motion.div>
        )}

        {false && state.currentView === 'plan' && state.learningPlan.length > 0 && (
          <motion.div key="plan" {...pageTransition}>
            <PlanView
              plan={state.learningPlan}
              currentDayIndex={state.currentDayIndex}
              targetScore={state.onboarding?.targetScore || 65}
              estimatedScore={estimatedScore}
              knowledgeState={state.knowledgeState}
              currentUser={state.currentUser}
              onStartDay={startDay}
              onStartTask={startTask}
              onResetPlan={resetPlanToBaseline}
              onSignOut={signOut}
            />
          </motion.div>
        )}

        {state.currentView === 'learning' && currentDay && currentItem && (
          <motion.div key="learning" {...pageTransition}>
            <LearningView
              day={currentDay}
              item={currentItem}
              itemIndex={state.currentItemIndex}
              knowledgeState={state.knowledgeState}
              onCompleteItem={completeItem}
              onPostponeItem={postponeItem}
              onPrevItem={prevItem}
              onNextItem={nextItem}
              onJumpToItem={jumpToItem}
              onBackToPlan={() => navigateTo('plan')}
              onSaveAnswer={saveAnswer}
              userAnswers={state.userAnswers}
            />
          </motion.div>
        )}

        {state.currentView === 'report' && state.currentReport && (
          <motion.div key="report" {...pageTransition}>
            <DailyReportView report={state.currentReport} onDismiss={dismissReport} />
          </motion.div>
        )}

        {state.currentView === 'plan' && state.learningPlan.length === 0 && (
          <motion.div key="empty-plan" {...pageTransition} className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <p className="text-[#8A8A9A] mb-4">Complete the diagnostic first to generate your P3 plan.</p>
              <button
                onClick={() => navigateTo('diagnostic')}
                className="px-6 py-3 bg-[#00FF88] hover:bg-[#00E67A] text-[#0A0A0F] font-semibold rounded-xl transition-all"
              >
                Start diagnostic
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
