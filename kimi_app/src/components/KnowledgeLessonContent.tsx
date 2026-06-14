import { BookOpenText, AlertTriangle, PencilRuler } from 'lucide-react';
import type { KnowledgePoint } from '@/types';
import { MathText } from '@/components/MathText';
import { QuestionDiagram } from '@/components/QuestionDiagram';
import { getKnowledgeLesson } from '@/data/knowledgeLessonData';
import { getChapterLabel, getMethodLabel, getTopicLabel } from '@/data/knowledgeTranslations';

export function KnowledgeLessonContent({ knowledge }: { knowledge: KnowledgePoint }) {
  const lesson = getKnowledgeLesson(knowledge);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#242430] bg-[linear-gradient(135deg,rgba(20,20,26,0.96),rgba(15,32,25,0.92))] p-5">
        <div className="mb-2 text-[11px] uppercase tracking-[0.18em] text-[#8FA89A]">教材讲解</div>
        <h3 className="mb-2 text-xl font-semibold text-white">{getMethodLabel(knowledge.l3MethodFamily)}</h3>
        <p className="text-sm leading-7 text-[#D6D6DE]">{lesson.strapline}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
          <span className="rounded-full border border-[#2A2A35] bg-[#0F0F15] px-3 py-1 text-[#D6D6DE]">
            {getChapterLabel(knowledge.l1Module)}
          </span>
          <span className="rounded-full border border-[#2A2A35] bg-[#0F0F15] px-3 py-1 text-[#D6D6DE]">
            {getTopicLabel(knowledge.l2Topic)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-5">
          {lesson.sections.map((section) => (
            <SectionCard key={section.title} icon={PencilRuler} title={section.title}>
              <div className="space-y-3">
                {section.body.map((paragraph, index) => (
                  <p key={index} className="text-sm leading-7 text-[#D8DAE2]">
                    <MathText text={paragraph} />
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pt-1">
                    {section.bullets.map((bullet, index) => (
                      <li key={index} className="flex gap-2 text-sm leading-7 text-[#B8C2D4]">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00FF88]" />
                        <span>
                          <MathText text={bullet} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </SectionCard>
          ))}

          {lesson.example && (
            <SectionCard icon={PencilRuler} title="例题讲解">
              <div className="mb-4 rounded-xl border border-[#2A2A35] bg-[#101017] p-4">
                <div className="mb-2 text-[11px] uppercase tracking-[0.16em] text-[#8A8A9A]">题目</div>
                <div className="text-sm leading-7 text-white">
                  <MathText text={lesson.example.prompt} />
                </div>
              </div>
              <div className="space-y-3">
                {lesson.example.working.map((step, index) => (
                  <div key={index} className="flex gap-3 rounded-xl border border-[#20242F] bg-[#0E1119] px-4 py-3">
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#00FF88]/12 text-[11px] font-semibold text-[#00FF88]">
                      {index + 1}
                    </span>
                    <div className="text-sm leading-7 text-[#D8DAE2]">
                      <MathText text={step} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-[#00FF88]/18 bg-[#00FF88]/6 p-4">
                <div className="mb-2 text-[11px] uppercase tracking-[0.16em] text-[#78E6A9]">结论</div>
                <div className="text-sm leading-7 text-white">
                  <MathText text={lesson.example.answer} />
                </div>
              </div>
            </SectionCard>
          )}
        </div>

        <div className="space-y-5">
          {lesson.diagram && (
            <div className="rounded-2xl border border-[#242430] bg-[#141419] p-4">
              <div className="mb-3 text-[11px] uppercase tracking-[0.16em] text-[#8A8A9A]">图示</div>
              <QuestionDiagram diagram={lesson.diagram} />
            </div>
          )}

          <SectionCard icon={AlertTriangle} title="常见错误">
            <ul className="space-y-2">
              {lesson.traps.map((item, index) => (
                <li key={index} className="flex gap-2 text-sm leading-7 text-[#F0C3C3]">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#FF7B7B]" />
                  <span>
                    <MathText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

function SectionCard({
  icon: Icon,
  title,
  children
}: {
  icon: typeof BookOpenText;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#242430] bg-[#141419] p-5">
      <div className="mb-4 flex items-center gap-2">
        <Icon className="h-4 w-4 text-[#FFB800]" />
        <div className="text-sm font-semibold text-white">{title}</div>
      </div>
      {children}
    </div>
  );
}
