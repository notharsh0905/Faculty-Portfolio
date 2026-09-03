import React from 'react';
import { facultyData } from '@/content/faculty';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const Timeline: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 border-b border-paper-border relative" id="timeline">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="Service Record // Institutional Chronicle"
          title="Institutional Service Record"
          classification="LEDGER // AUTHENTICATED UNIVERSITY TIMELINE"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Service Chronicle */}
          <div className="lg:col-span-6 space-y-8">
            <h3 className="font-mono-archive text-xs uppercase tracking-widest text-charcoal-muted border-b border-paper-border pb-3 flex items-center justify-between">
              <span>Recorded Appointment Timeline</span>
              <span className="text-telemetry-cerulean font-semibold">UIET // CSJMU</span>
            </h3>

            <div className="relative border-l border-telemetry-cerulean/60 pl-8 ml-3 space-y-12">
              {/* Recorded Service Date with Explicit Status */}
              <div className="relative">
                <span className="absolute -left-[39px] top-1.5 w-3 h-3 rounded-full bg-amber-500 ring-4 ring-paper-base"></span>
                <div className="font-mono-archive text-xs text-amber-800 mb-1.5 font-semibold tracking-wider">
                  RECORDED DATE: {facultyData.serviceRecordDate.toUpperCase()}
                </div>
                <h4 className="font-editorial-serif text-2xl sm:text-3xl text-charcoal-ink font-medium mb-1.5">
                  Assistant Professor Service Entry
                </h4>
                <p className="font-editorial-sans text-sm sm:text-base text-charcoal-muted leading-relaxed font-light">
                  {facultyData.department}
                  <br />
                  {facultyData.constituentUnit}
                  <br />
                  {facultyData.institution}
                </p>
                <div className="mt-3 font-mono-archive text-[11px] text-amber-700 bg-amber-50 p-2.5 border border-amber-200">
                  {facultyData.serviceRecordNote}
                </div>
              </div>

              {/* Current Verified Standing */}
              <div className="relative">
                <span className="absolute -left-[39px] top-1.5 w-3 h-3 rounded-full bg-emerald-600 ring-4 ring-paper-base"></span>
                <div className="font-mono-archive text-xs text-emerald-800 mb-1.5 font-semibold tracking-wider">
                  CURRENT STANDING // VERIFIED UNIVERSITY RECORD
                </div>
                <h4 className="font-editorial-serif text-xl sm:text-2xl text-charcoal-ink font-normal mb-1">
                  Active Assistant Professor
                </h4>
                <p className="font-editorial-sans text-sm text-charcoal-muted leading-relaxed font-light">
                  Officially authenticated on the active faculty register of Chhatrapati Shahu Ji
                  Maharaj University, Kanpur (Faculty ID: 15971).
                </p>
              </div>
            </div>

            <div className="p-4 border border-paper-border bg-paper-surface/60 text-xs font-mono-archive text-charcoal-muted leading-relaxed">
              CHRONOLOGY POLICY: In strict adherence to academic verification standards, tenure
              duration and intermediate dates are not interpolated or calculated without primary
              documentary verification.
            </div>
          </div>

          {/* Right: Institutional Statutory Framework */}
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
                <p className="font-editorial-sans text-sm text-charcoal-muted mt-2 leading-relaxed font-light">
                  Responsible for computing curricula, instructional laboratories, and undergraduate
                  degree pathways in Computer Science within UIET.
                </p>
              </div>

              <div className="border-t border-paper-border pt-4">
                <span className="font-mono-archive text-[10px] text-telemetry-cerulean uppercase tracking-widest font-semibold block mb-1">
                  CONSTITUENT INSTITUTE
                </span>
                <h4 className="font-editorial-serif text-xl text-charcoal-ink font-normal">
                  {facultyData.constituentUnit}
                </h4>
                <p className="font-editorial-sans text-xs text-charcoal-muted mt-1 leading-relaxed font-light">
                  The engineering and technical institute of CSJM University, fostering computational
                  science and applied engineering instruction.
                </p>
              </div>

              <div className="border-t border-paper-border pt-4">
                <span className="font-mono-archive text-[10px] text-telemetry-cerulean uppercase tracking-widest font-semibold block mb-1">
                  UNIVERSITY STATUTE
                </span>
                <h4 className="font-editorial-serif text-xl text-charcoal-ink font-normal">
                  {facultyData.institution}
                </h4>
                <p className="font-editorial-sans text-xs text-charcoal-muted mt-1 leading-relaxed font-light">
                  State university located at {facultyData.campusLocation}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
