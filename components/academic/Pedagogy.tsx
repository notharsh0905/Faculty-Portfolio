import React from 'react';
import { coursesList, teachingContextNotice } from '@/content/teaching';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const Pedagogy: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 border-b border-paper-border" id="pedagogy">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="Curriculum Context // Institutional Syllabus"
          title={teachingContextNotice.header}
          classification={teachingContextNotice.subheading}
        />

        {/* Curricular Disclaimer Banner */}
        <div className="p-4 bg-paper-surface border border-paper-border font-mono-archive text-xs text-charcoal-muted mb-8 flex items-start gap-3">
          <span className="text-telemetry-cerulean font-bold">●</span>
          <p>
            <span className="font-semibold text-charcoal-ink uppercase">CURRICULUM SPECIFICATION:</span>{' '}
            {teachingContextNotice.disclaimer}
          </p>
        </div>

        {/* Curriculum Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coursesList.map((course) => (
            <div
              key={course.number}
              className={`border border-paper-border bg-paper-surface/50 p-6 space-y-4 hover:border-telemetry-cerulean/50 transition-colors ${
                course.isHighlighted ? 'ring-1 ring-emerald-600/30' : ''
              }`}
            >
              <div className="flex items-center justify-between font-mono-archive text-xs">
                <span className="text-telemetry-cerulean font-semibold">
                  SUBJECT {course.number}
                </span>
                <span className="text-slate-400 text-[10px]">{course.area}</span>
              </div>
              <h3 className="font-editorial-serif text-2xl text-charcoal-ink font-normal">
                {course.title}
              </h3>
              <p className="font-editorial-sans text-xs text-charcoal-muted leading-relaxed font-light">
                {course.description}
              </p>
              <div className="pt-3 border-t border-paper-border flex items-center justify-between font-mono-archive text-[10px] text-slate-500">
                <span>{course.level}</span>
                <span
                  className={
                    course.isHighlighted
                      ? 'text-emerald-800 font-semibold'
                      : 'text-slate-600'
                  }
                >
                  {course.status}
                </span>
              </div>
            </div>
          ))}

          {/* Institutional Syllabus Archive Card */}
          <div className="border border-dashed border-paper-border bg-paper-base p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="font-mono-archive text-xs text-slate-400 uppercase">
                INSTITUTIONAL ARCHIVE
              </span>
              <h3 className="font-editorial-serif text-xl text-charcoal-ink font-normal">
                Departmental Syllabus Context
              </h3>
              <p className="font-editorial-sans text-xs text-charcoal-muted leading-relaxed font-light">
                Undergraduate instructional sequences are administered under the Department of
                Computer Science at UIET, CSJM University, Kanpur.
              </p>
            </div>
            <div className="font-mono-archive text-[10px] text-slate-400 border-t border-paper-border pt-3">
              UIET CSJMU · DEPARTMENTAL CURRICULUM
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
