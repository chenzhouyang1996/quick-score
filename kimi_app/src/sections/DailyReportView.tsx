import { motion } from 'framer-motion';
import {
  CheckCircle, Clock, TrendingDown, TrendingUp,
  Target, AlertTriangle, ChevronRight, BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { DailyReport } from '@/types';
import { getKnowledgeTitleLabel } from '@/data/knowledgeTranslations';

interface DailyReportViewProps {
  report: DailyReport;
  onDismiss: () => void;
}

export function DailyReportView({ report, onDismiss }: DailyReportViewProps) {
  const formatTime = (mins: number) => {
    if (mins < 60) return `${mins}min`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m > 0 ? `${h}h ${m}min` : `${h}h`;
  };

  const completionRate = report.totalItems > 0
    ? Math.round((report.completedCount / report.totalItems) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-[#0A0A0F] px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-16 h-16 rounded-full bg-[#00FF88]/10 flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-[#00FF88]" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Day {report.day} Report</h1>
          <p className="text-[#8A8A9A] text-sm">
            {new Date(report.date).toLocaleDateString('en-US', {
              weekday: 'long', month: 'short', day: 'numeric'
            })}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 gap-4 mb-6"
        >
          <div className="bg-[#141419] border border-[#2A2A35] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4 text-[#00FF88]" />
              <span className="text-[#8A8A9A] text-xs">Completed</span>
            </div>
            <span className="text-2xl font-bold text-white">
              {report.completedCount}
              <span className="text-sm text-[#5A5A6A] font-normal"> / {report.totalItems}</span>
            </span>
          </div>

          <div className="bg-[#141419] border border-[#2A2A35] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-[#FFB800]" />
              <span className="text-[#8A8A9A] text-xs">Accuracy</span>
            </div>
            <span className="text-2xl font-bold text-white">
              {report.overallAccuracy}
              <span className="text-sm text-[#5A5A6A] font-normal">%</span>
            </span>
          </div>

          <div className="bg-[#141419] border border-[#2A2A35] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-[#4488FF]" />
              <span className="text-[#8A8A9A] text-xs">Study Time</span>
            </div>
            <span className="text-2xl font-bold text-white">{formatTime(report.totalTimeMinutes)}</span>
          </div>

          <div className="bg-[#141419] border border-[#2A2A35] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-4 h-4 text-[#00FF88]" />
              <span className="text-[#8A8A9A] text-xs">Topics Checked</span>
            </div>
            <span className="text-2xl font-bold text-white">{report.allPoints.length}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-[#141419] border border-[#2A2A35] rounded-xl p-4 mb-6"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[#8A8A9A]">Completion Rate</span>
            <span className="text-sm font-semibold text-[#00FF88]">{completionRate}%</span>
          </div>
          <div className="h-2.5 bg-[#2A2A35] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#00FF88] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${completionRate}%` }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </div>
        </motion.div>

        {report.weakPoints.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#FF4444]/5 border border-[#FF4444]/20 rounded-xl p-4 mb-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-[#FF4444]" />
              <h3 className="text-white font-semibold">Weak Points - Need Review</h3>
            </div>
            <p className="text-[#8A8A9A] text-xs mb-3">
              These topics scored below 60%. Extra review tasks have been inserted into your upcoming plan.
            </p>
            <div className="space-y-2">
              {report.weakPoints.map((wp) => (
                <div key={wp.knowledgeId} className="flex items-center gap-3 p-3 bg-[#0A0A0F] rounded-lg">
                  <TrendingDown className="w-4 h-4 text-[#FF4444] flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm truncate">{getKnowledgeTitleLabel(wp.title)}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="w-16 h-1.5 bg-[#2A2A35] rounded-full overflow-hidden">
                        <div className="h-full bg-[#FF4444] rounded-full" style={{ width: `${wp.mastery}%` }} />
                      </div>
                      <span className="text-xs text-[#FF4444]">{wp.mastery}%</span>
                    </div>
                  </div>
                  <span className="text-xs text-[#8A8A9A] flex-shrink-0">{wp.correct}/{wp.total}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {report.strongPoints.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-[#00FF88]/5 border border-[#00FF88]/20 rounded-xl p-4 mb-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-[#00FF88]" />
              <h3 className="text-white font-semibold">Strong Points - Well Done</h3>
            </div>
            <div className="space-y-2">
              {report.strongPoints.map((sp) => (
                <div key={sp.knowledgeId} className="flex items-center gap-3 p-3 bg-[#0A0A0F] rounded-lg">
                  <CheckCircle className="w-4 h-4 text-[#00FF88] flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm truncate">{getKnowledgeTitleLabel(sp.title)}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="w-16 h-1.5 bg-[#2A2A35] rounded-full overflow-hidden">
                        <div className="h-full bg-[#00FF88] rounded-full" style={{ width: `${sp.mastery}%` }} />
                      </div>
                      <span className="text-xs text-[#00FF88]">{sp.mastery}%</span>
                    </div>
                  </div>
                  <span className="text-xs text-[#8A8A9A] flex-shrink-0">{sp.correct}/{sp.total}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {report.allPoints.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#141419] border border-[#2A2A35] rounded-xl p-4 mb-8"
          >
            <h3 className="text-white font-semibold mb-3">All Topics</h3>
            <div className="space-y-2">
              {report.allPoints.map((ap) => (
                <div key={ap.knowledgeId} className="flex items-center gap-3">
                  <span className="text-sm text-white flex-1 truncate">{getKnowledgeTitleLabel(ap.title)}</span>
                  <div className="w-20 h-1.5 bg-[#2A2A35] rounded-full overflow-hidden flex-shrink-0">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${ap.mastery}%`,
                        backgroundColor: ap.mastery >= 80 ? '#00FF88' : ap.mastery >= 60 ? '#FFB800' : '#FF4444'
                      }}
                    />
                  </div>
                  <span
                    className="text-xs w-10 text-right flex-shrink-0"
                    style={{
                      color: ap.mastery >= 80 ? '#00FF88' : ap.mastery >= 60 ? '#FFB800' : '#FF4444'
                    }}
                  >
                    {ap.mastery}%
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Button
            onClick={onDismiss}
            className="w-full bg-[#00FF88] hover:bg-[#00E67A] text-[#0A0A0F] font-semibold py-6 rounded-xl"
          >
            Back to Plan
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
