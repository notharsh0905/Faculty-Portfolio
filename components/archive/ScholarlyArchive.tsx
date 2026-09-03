import React from 'react';
import { archiveCategories, archiveStatusNotice } from '@/content/archive';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const ScholarlyArchive: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 border-b border-paper-border relative" id="publications">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="Scholarly Ledger // Bibliographic Archive"
          title="Scholarly Archive &amp; Documentation Ledger"
          classification="LEDGER // PRIMARY RECORD REPOSITORY"
        />

        {/* Archival Status & Source Policy Banner */}
        <div className="border border-paper-border bg-paper-surface/60 p-6 sm:p-8 mb-12 coord-mark coord-tl coord-tr space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-paper-border pb-3">
            <span className="font-mono-archive text-xs uppercase tracking-widest text-charcoal-ink font-semibold">
              {archiveStatusNotice.header}
            </span>
            <span className="font-mono-archive text-[11px] text-slate-500">
              {archiveStatusNotice.schemaNote}
            </span>
          </div>

          <p className="font-editorial-serif text-xl sm:text-2xl text-charcoal-ink font-light italic leading-snug">
            {archiveStatusNotice.leadQuote}
          </p>

          <p className="font-editorial-sans text-xs sm:text-sm text-charcoal-muted leading-relaxed font-light">
            {archiveStatusNotice.explanation}
          </p>

          <div className="pt-2 border-t border-paper-border font-mono-archive text-[11px] text-slate-600">
            {archiveStatusNotice.sourcePolicy}
          </div>
        </div>

        {/* Archival Categories Ledger (5 Categories with Deliberate Empty-State Design) */}
        <div className="space-y-4 font-mono-archive text-xs">
          {archiveCategories.map((cat) => {
            const isVerifiedActive = cat.status.includes('VERIFIED');
            const isPending = cat.status.includes('PENDING');

            return (
              <div
                key={cat.categoryKey}
                className="border border-paper-border bg-paper-base p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-telemetry-cerulean/40 transition-colors"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-telemetry-cerulean font-semibold tracking-wider">
                      {cat.categoryNumber}
                    </span>
                    <span className="text-slate-400">·</span>
                    <h4 className="font-editorial-serif text-xl text-charcoal-ink font-normal">
                      {cat.title}
                    </h4>
                  </div>
                  <p className="font-editorial-sans text-xs text-charcoal-muted leading-relaxed font-light">
                    {cat.description}
                  </p>
                </div>

                <div className="shrink-0 self-start md:self-auto">
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-medium tracking-wider border ${
                      isVerifiedActive
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : isPending
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-paper-surface text-charcoal-muted border-paper-border'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isVerifiedActive
                          ? 'bg-emerald-600'
                          : isPending
                          ? 'bg-amber-500 animate-pulse'
                          : 'bg-slate-400'
                      }`}
                    ></span>
                    <span>{cat.status}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
