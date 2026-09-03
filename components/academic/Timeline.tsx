import React from 'react';
import { facultyData } from '@/content/faculty';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const Timeline: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 border-b border-paper-border relative" id="timeline">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="Service Record // Chronological Archive"
          title="Academic Appointment Record"
          classification="STATUS: CURRENT UNIVERSITY FACULTY REGISTER"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Service Chronicle */}
          <div className="lg:col-span-6 space-y-8">
            <h3 className="font-mono-archive text-xs uppercase tracking-widest text-charcoal-muted border-b border-paper-border pb-3 flex items-center justify-between">
              <span>Service Timeline</span>
              <span className="text-telemetry-cerulean font-semibold">UIET // CSJMU</span>
            </h3>

            <div className="relative border-l border-telemetry-cerulean/60 pl-8 ml-3 space-y-12">
              {/* Recorded Service Date */}
              <div className="relative">
                <span className="absolute -left-[39px] top-1.5 w-3 h-3 rounded-full bg-telemetry-cerulean ring-4 ring-paper-base"></span>
                <div className="font-mono-archive text-xs text-amber-700 mb-1.5 font-semibold tracking-wider">
                  {facultyData.serviceRecordNote.toUpperCase()}
                </div>
                <h4 className="font-editorial-serif text-2xl sm:text-3xl text-charcoal-ink font-medium mb-1.5">
                  Assistant Professor Appointment
                </h4>
                <p className="font-editorial-sans text-sm sm:text-base text-charcoal-muted leading-relaxed">
                  {facultyData.department}
                  <br />
                  {facultyData.constituentUnit}
                  <br />
                  {facultyData.institution}
                </p>
              </div>

              {/* Current Academic Status */}
              <div className="relative">
                <span className="absolute -left-[39px] top-1.5 w-3 h-3 rounded-full bg-emerald-600 ring-4 ring-paper-base"></span>
                <div className="font-mono-archive text-xs text-emerald-700 mb-1.5 font-semibold tracking-wider">
                  CURRENT ACADEMIC STATUS — VERIFIED UNIVERSITY RECORD
                </div>
                <h4 className="font-editorial-serif text-xl sm:text-2xl text-charcoal-ink font-normal mb-1">
                  Active Assistant Professor
                </h4>
                <p className="font-editorial-sans text-sm text-charcoal-muted leading-relaxed">
                  Officially listed on the active faculty register of Chhatrapati Shahu Ji Maharaj
                  University, Kanpur.
                </p>
              </div>
            </div>

            <div className="p-5 border border-paper-border bg-paper-surface/60 text-xs font-mono-archive text-charcoal-muted leading-relaxed">
              CHRONOLOGY POLICY: In adherence to academic integrity guidelines, intermediate dates
              and tenure counts are not interpolated without primary documentary verification.
            </div>
          </div>

          {/* Right: Institutional Context */}
          <div className="lg:col-span-6 space-y-8">
            <h3 className="font-mono-archive text-xs uppercase tracking-widest text-charcoal-muted border-b border-paper-border pb-3 flex items-center justify-between">
              <span>Institutional Organization</span>
              <span className="text-slate-400">CSJMU-UIET</span>
            </h3>

            <div className="border border-paper-border bg-paper-base p-6 space-y-6">
              <div>
                <span className="font-mono-archive text-[10px] text-telemetry-cerulean uppercase tracking-widest font-semibold block mb-1">
                  ACADEMIC DEPARTMENT
                </span>
                <h4 className="font-editorial-serif text-2xl text-charcoal-ink font-normal">
                  {facultyData.department}
                </h4>
                <p className="font-editorial-sans text-sm text-charcoal-muted mt-2 leading-relaxed">
                  Responsible for undergraduate and postgraduate instructional sequences, laboratory
                  exercises, and computing curricula within UIET.
                </p>
              </div>

              <div className="border-t border-paper-border pt-4">
                <span className="font-mono-archive text-[10px] text-telemetry-cerulean uppercase tracking-widest font-semibold block mb-1">
                  CONSTITUENT INSTITUTE
                </span>
                <h4 className="font-editorial-serif text-xl text-charcoal-ink font-normal">
                  {facultyData.constituentUnit}
                </h4>
                <p className="font-editorial-sans text-xs text-charcoal-muted mt-1 leading-relaxed">
                  The technical and engineering faculty of CSJM University, Kanpur, fostering
                  computational science and applied engineering research.
                </p>
              </div>

              <div className="border-t border-paper-border pt-4">
                <span className="font-mono-archive text-[10px] text-telemetry-cerulean uppercase tracking-widest font-semibold block mb-1">
                  UNIVERSITY STATUTE
                </span>
                <h4 className="font-editorial-serif text-xl text-charcoal-ink font-normal">
                  {facultyData.institution}
                </h4>
                <p className="font-editorial-sans text-xs text-charcoal-muted mt-1 leading-relaxed">
                  State university established under the Uttar Pradesh State Universities Act, located
                  at {facultyData.campusLocation}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
