import React from 'react';
import { facultyData } from '@/content/faculty';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const FacultyProfile: React.FC = () => {
  return (
    <section className="border-b border-paper-border py-20 sm:py-28 relative" id="profile">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="Institutional Registry // Academic Standing"
          title="Faculty Profile & Credentials"
          classification="SOURCE: CSJMU OFFICIAL FACULTY REGISTER"
        />

        {/* Research Record Status System Legend */}
        <div className="border border-paper-border bg-paper-surface/60 p-5 mb-12 coord-mark coord-tl coord-tr">
          <div className="font-mono-archive text-[10px] uppercase tracking-[0.2em] text-charcoal-muted font-semibold mb-3">
            PORTFOLIO INFORMATION ARCHITECTURE // RECORD STATUS CLASSIFICATION
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono-archive text-xs">
            <div className="p-3 bg-paper-base border border-paper-border space-y-1">
              <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold text-[11px]">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                VERIFIED
              </span>
              <p className="font-editorial-sans text-xs text-charcoal-muted">
                Supported directly by the official university faculty register.
              </p>
            </div>
            <div className="p-3 bg-paper-base border border-paper-border space-y-1">
              <span className="inline-flex items-center gap-1.5 text-sky-700 font-semibold text-[11px]">
                <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                PORTFOLIO EXPLORATION
              </span>
              <p className="font-editorial-sans text-xs text-charcoal-muted">
                Curated conceptual inquiry and visual research theme.
              </p>
            </div>
            <div className="p-3 bg-paper-base border border-paper-border space-y-1">
              <span className="inline-flex items-center gap-1.5 text-amber-700 font-semibold text-[11px]">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                DOCUMENTATION PENDING
              </span>
              <p className="font-editorial-sans text-xs text-charcoal-muted">
                Information awaiting primary institutional records/linkage.
              </p>
            </div>
            <div className="p-3 bg-paper-base border border-paper-border space-y-1">
              <span className="inline-flex items-center gap-1.5 text-slate-600 font-semibold text-[11px]">
                <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                INSTITUTIONAL RECORD
              </span>
              <p className="font-editorial-sans text-xs text-charcoal-muted">
                Departmental curriculum and administrative taxonomy.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Profile Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Verified Academic Dossier Table */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-editorial-serif text-2xl text-charcoal-ink font-normal border-b border-paper-border pb-3">
              Authenticated Faculty Dossier
            </h3>

            <div className="border border-paper-border divide-y divide-paper-border font-mono-archive text-xs bg-paper-base">
              <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-charcoal-muted uppercase">Faculty Member</span>
                <span className="font-editorial-serif text-base text-charcoal-ink font-medium">
                  {facultyData.name}
                </span>
              </div>
              <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-charcoal-muted uppercase">Academic Qualification</span>
                <span className="text-charcoal-ink font-semibold">
                  {facultyData.qualification}{' '}
                  <span className="text-[10px] text-emerald-700 font-normal">[VERIFIED]</span>
                </span>
              </div>
              <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-charcoal-muted uppercase">Designation</span>
                <span className="text-charcoal-ink font-semibold">
                  {facultyData.designation}{' '}
                  <span className="text-[10px] text-emerald-700 font-normal">[VERIFIED]</span>
                </span>
              </div>
              <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-charcoal-muted uppercase">Department</span>
                <span className="text-charcoal-ink">
                  {facultyData.department}{' '}
                  <span className="text-[10px] text-emerald-700 font-normal">[VERIFIED]</span>
                </span>
              </div>
              <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-charcoal-muted uppercase">Constituent Unit</span>
                <span className="text-charcoal-ink">{facultyData.constituentUnit}</span>
              </div>
              <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-charcoal-muted uppercase">Institutional Email</span>
                <a
                  className="text-telemetry-cerulean hover:underline"
                  href={`mailto:${facultyData.officialEmail}`}
                >
                  {facultyData.officialEmail}
                </a>
              </div>
              <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-charcoal-muted uppercase">Official Profile URL</span>
                <a
                  className="text-telemetry-cerulean hover:underline text-[11px] truncate max-w-xs"
                  href={facultyData.officialProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  csjmu.ac.in/all-faculty/gayatri-rajpoot/ ↗
                </a>
              </div>
            </div>
          </div>

          {/* Academic Profile Summary & Orientation */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-editorial-serif text-2xl text-charcoal-ink font-normal border-b border-paper-border pb-3">
              Academic Scope &amp; Orientation
            </h3>
            <p className="font-editorial-serif text-2xl text-charcoal-ink font-light leading-snug italic">
              &ldquo;Operating within the Department of Computer Science at UIET CSJMU Kanpur, with
              instructional and analytical focus centered on machine intelligence, deep learning
              architectures, and algorithmic structures.&rdquo;
            </p>
            <div className="space-y-4 font-editorial-sans text-base text-charcoal-muted font-normal leading-relaxed">
              <p>
                Gayatri Rajpoot serves as an Assistant Professor in Computer Science at the
                University Institute of Engineering and Technology (UIET), Chhatrapati Shahu Ji
                Maharaj University, Kanpur. Her formal academic qualification is M.Tech.
              </p>
              <p>
                Her documented university research interests encompass Deep Learning, Machine
                Learning, Artificial Intelligence, and Data Structures &amp; Algorithms. This web
                portfolio presents both verified institutional information and structured
                exploratory research formulations addressing visual analytics, environmental anomaly
                detection, and spatial systems management.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
