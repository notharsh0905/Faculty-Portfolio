import React from 'react';
import { archiveCategories, archiveStatusNotice } from '@/content/archive';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const ScholarlyArchive: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 border-b border-paper-border relative" id="publications">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="Scholarly Ledger // Bibliographic Archive"
          title="Publications &amp; Scholarly Record"
          classification="LEDGER // INSTITUTIONAL VERIFICATION PENDING"
        />

        {/* Archival Status Banner */}
        <div className="border border-paper-border bg-paper-surface/60 p-6 sm:p-8 mb-12 coord-mark coord-tl coord-tr space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-paper-border pb-3">
            <span className="font-mono-archive text-xs uppercase tracking-widest text-charcoal-ink font-semibold">
              {archiveStatusNotice.header}
            </span>
            <span className="font-mono-archive text-[11px] text-slate-400">
              {archiveStatusNotice.schemaNote}
            </span>
          </div>
          <p className="font-editorial-serif text-xl sm:text-2xl text-charcoal-ink font-light italic leading-snug">
            {archiveStatusNotice.leadQuote}
          </p>
          <p className="font-editorial-sans text-xs sm:text-sm text-charcoal-muted leading-relaxed">
            {archiveStatusNotice.complianceStatement}
          </p>
        </div>

        {/* Archival Categories Ledger */}
        <div className="space-y-4 font-mono-archive text-xs">
          {archiveCategories.map((cat) => (
            <div
              key={cat.categoryNumber}
              className="border border-paper-border bg-paper-base p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <span className="text-[10px] text-telemetry-cerulean font-semibold tracking-wider">
                  {cat.categoryNumber}
                </span>
                <h4 className="font-editorial-serif text-xl text-charcoal-ink font-normal">
                  {cat.title}
                </h4>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-medium shrink-0 self-start md:self-auto">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                {cat.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
