import React from 'react';
import { coursesList } from '@/content/teaching';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const Pedagogy: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 border-b border-paper-border" id="pedagogy">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="Instructional Syllabus // Course Catalog"
          title="Documented Curriculum Subjects"
          classification="PROGRAM: B.TECH CURRICULUM SYLLABUS"
        />

        {/* Curriculum Cards Grid */}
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
                  COURSE {course.number}
                </span>
                <span className="text-slate-400">{course.area}</span>
              </div>
              <h3 className="font-editorial-serif text-2xl text-charcoal-ink font-normal">
                {course.title}
              </h3>
              <p className="font-editorial-sans text-xs text-charcoal-muted leading-relaxed">
                {course.description}
              </p>
              <div className="pt-3 border-t border-paper-border flex items-center justify-between font-mono-archive text-[10px] text-slate-500">
                <span>LEVEL: {course.level}</span>
                <span
                  className={
                    course.isHighlighted
                      ? 'text-emerald-700 font-medium'
                      : 'text-slate-600'
                  }
                >
                  {course.status}
                </span>
              </div>
            </div>
          ))}

          {/* Pedagogical Governance Card */}
          <div className="border border-dashed border-paper-border bg-paper-base p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="font-mono-archive text-xs text-slate-400 uppercase">
                PEDAGOGICAL STATUS
              </span>
              <h3 className="font-editorial-serif text-xl text-charcoal-ink font-normal">
                Curricular Index Notice
              </h3>
              <p className="font-editorial-sans text-xs text-charcoal-muted leading-relaxed">
                Course titles represent documented curriculum subjects in the departmental syllabus.
                Specific instructional allocation history is maintained in university academic
                registers.
              </p>
            </div>
            <div className="font-mono-archive text-[10px] text-slate-400">
              UIET CSJMU · CURRICULUM ARCHIVE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
