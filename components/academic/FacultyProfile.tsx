import React from 'react';
import { facultyData } from '@/content/faculty';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { IntegrityPolicy } from '@/components/academic/IntegrityPolicy';

export const FacultyProfile: React.FC = () => {
  return (
    <section className="border-b border-paper-border py-20 sm:py-28 relative" id="profile">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="Institutional Register // Academic Dossier"
          title="Faculty Profile &amp; Governance"
          classification="SOURCE // CSJMU FACULTY ID: 15971"
        />

        {/* Academic Integrity Classification Policy */}
        <IntegrityPolicy />

        {/* Editorial Academic Dossier (2-Column Architectural Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Monumental Faculty Record */}
          <div className="lg:col-span-6 space-y-6">
            <div className="border border-paper-border bg-paper-base p-8 space-y-6 coord-mark coord-tl">
              <div className="flex items-center justify-between border-b border-paper-border pb-3">
                <span className="font-mono-archive text-xs text-telemetry-cerulean font-semibold uppercase tracking-widest">
                  FACULTY RECORD // AUTHENTICATED ENTRY
                </span>
                <span className="font-mono-archive text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 border border-emerald-200">
                  VERIFIED RECORD
                </span>
              </div>

              <div className="flex items-start gap-5">
                <img
                  src={facultyData.portraitSrc}
                  alt={facultyData.portraitAlt}
                  className="w-20 h-20 sm:w-24 sm:h-24 object-cover object-top border border-paper-border shrink-0 bg-paper-surface"
                />
                <div className="min-w-0">
                  <h3 className="font-editorial-serif text-3xl sm:text-5xl text-charcoal-ink font-normal tracking-tight">
                    {facultyData.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 mt-2">
                    <span className="font-editorial-serif text-xl sm:text-2xl text-charcoal-muted italic">
                      {facultyData.designation}
                    </span>
                    <span className="px-2 py-0.5 bg-paper-surface border border-paper-border text-charcoal-ink font-mono-archive text-xs font-semibold">
                      {facultyData.qualification}
                    </span>
                  </div>
                </div>
              </div>

              <div className="font-editorial-sans text-sm text-charcoal-muted leading-relaxed pt-2 border-t border-paper-border space-y-1">
                <div className="text-charcoal-ink font-medium">{facultyData.department}</div>
                <div>{facultyData.constituentUnit}</div>
                <div>{facultyData.institution}</div>
                <div className="text-xs text-slate-500 pt-1">{facultyData.campusLocation}</div>
              </div>

              {/* Structured Metadata Register Column */}
              <div className="border-t border-paper-border pt-4 divide-y divide-paper-border font-mono-archive text-xs">
                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-charcoal-muted uppercase text-[11px]">Qualification</span>
                  <span className="font-semibold text-charcoal-ink flex items-center gap-1.5">
                    {facultyData.qualification}
                    <span className="text-[9px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 border border-emerald-200">
                      VERIFIED
                    </span>
                  </span>
                </div>

                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-charcoal-muted uppercase text-[11px]">Designation</span>
                  <span className="font-semibold text-charcoal-ink flex items-center gap-1.5">
                    {facultyData.designation}
                    <span className="text-[9px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 border border-emerald-200">
                      VERIFIED
                    </span>
                  </span>
                </div>

                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-charcoal-muted uppercase text-[11px]">Research Interests</span>
                  <span className="text-charcoal-ink flex items-center gap-1.5">
                    04 Documented Domains
                    <span className="text-[9px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 border border-emerald-200">
                      VERIFIED
                    </span>
                  </span>
                </div>

                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-charcoal-muted uppercase text-[11px]">Institution</span>
                  <span className="text-charcoal-ink flex items-center gap-1.5">
                    CSJM University
                    <span className="text-[9px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 border border-emerald-200">
                      VERIFIED
                    </span>
                  </span>
                </div>

                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-charcoal-muted uppercase text-[11px]">Official Email</span>
                  <a
                    className="text-telemetry-cerulean hover:underline flex items-center gap-1.5"
                    href={`mailto:${facultyData.officialEmail}`}
                  >
                    {facultyData.officialEmail}
                    <span className="text-[9px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 border border-emerald-200">
                      VERIFIED
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Academic Practice & Institutional Alignment */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-editorial-serif text-2xl sm:text-3xl text-charcoal-ink font-normal border-b border-paper-border pb-3">
              Academic Practice &amp; Orientation
            </h3>

            <p className="font-editorial-serif text-xl sm:text-2xl text-charcoal-ink font-light leading-snug italic">
              &ldquo;Operating within the Department of Computer Science at UIET CSJMU Kanpur, with
              instructional and analytical practice structured around computational intelligence, machine
              learning, and fundamental algorithms.&rdquo;
            </p>

            <div className="space-y-4 font-editorial-sans text-sm sm:text-base text-charcoal-muted font-light leading-relaxed">
              <p>
                Gayatri Rajpoot serves as an Assistant Professor in Computer Science at the University
                Institute of Engineering and Technology (UIET), Chhatrapati Shahu Ji Maharaj University,
                Kanpur. Her authenticated academic qualification is M.Tech.
              </p>
              <p>
                Her documented university research interests encompass Deep Learning, Machine Learning,
                Artificial Intelligence, and Data Structures &amp; Algorithms. Recent scholarly
                publications, conference presentations, and certifications emphasize Explainable AI
                (XAI), CNN-Transformer and MobileNetV3 architectures, healthcare and solar fault
                diagnostics, AI Agents, and Generative AI.
              </p>
            </div>

            {/* Active Technical & Research Focus Tags */}
            <div className="border border-paper-border bg-paper-surface/50 p-5 space-y-3">
              <div className="font-mono-archive text-[10px] text-telemetry-cerulean uppercase tracking-widest font-semibold">
                CORE RESEARCH &amp; TECHNICAL FOCUS AREAS
              </div>
              <div className="flex flex-wrap gap-2 font-mono-archive text-[11px]">
                {facultyData.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-2.5 py-1 bg-paper-base border border-paper-border text-charcoal-ink font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 bg-paper-surface border border-paper-border font-mono-archive text-xs text-charcoal-muted flex items-start gap-3">
              <span className="text-telemetry-cerulean font-bold">●</span>
              <div className="space-y-1">
                <span className="font-semibold text-charcoal-ink uppercase tracking-wider block">
                  OFFICIAL INSTITUTIONAL DOSSIER &amp; AFFILIATION CLARIFICATION
                </span>
                <span className="block">
                  Primary university record:{' '}
                  <a
                    href={facultyData.officialProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-telemetry-cerulean hover:underline"
                  >
                    csjmu.ac.in/all-faculty/gayatri-rajpoot/ ↗
                  </a>
                </span>
                <span className="block text-[11px] text-slate-600">
                  Note: NIT Jalandhar appears exclusively as the presenter affiliation on the
                  ICICCC-2026 conference presentation certificate and is annotated there accordingly.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
