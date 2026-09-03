import React from 'react';

export const IntegrityPolicy: React.FC = () => {
  return (
    <div className="border border-paper-border bg-paper-surface/60 p-6 sm:p-8 mb-16 coord-mark coord-tl coord-tr">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-paper-border pb-3 mb-6 gap-2">
        <span className="font-mono-archive text-xs text-telemetry-cerulean font-semibold uppercase tracking-[0.2em]">
          RESEARCH RECORD POLICY // ACADEMIC INTEGRITY
        </span>
        <span className="font-mono-archive text-[10px] text-slate-500 uppercase">
          STANDARD // TRANSPARENT RECORD CLASSIFICATION
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono-archive text-xs">
        <div className="p-4 bg-paper-base border border-paper-border space-y-2">
          <div className="flex items-center gap-1.5 text-emerald-800 font-semibold text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            VERIFIED
          </div>
          <p className="font-editorial-sans text-xs text-charcoal-muted leading-relaxed">
            Directly supported by an authoritative university source (CSJMU faculty portal).
          </p>
        </div>

        <div className="p-4 bg-paper-base border border-paper-border space-y-2">
          <div className="flex items-center gap-1.5 text-sky-800 font-semibold text-[11px]">
            <span className="w-2 h-2 rounded-full bg-sky-500"></span>
            DOMAIN CONTEXT
          </div>
          <p className="font-editorial-sans text-xs text-charcoal-muted leading-relaxed">
            General disciplinary explanations of academic computer science fields; not personal claims.
          </p>
        </div>

        <div className="p-4 bg-paper-base border border-paper-border space-y-2">
          <div className="flex items-center gap-1.5 text-amber-800 font-semibold text-[11px]">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            PORTFOLIO EXPLORATION
          </div>
          <p className="font-editorial-sans text-xs text-charcoal-muted leading-relaxed">
            Curated problem formulations and observation plates developed for this portfolio.
          </p>
        </div>

        <div className="p-4 bg-paper-base border border-paper-border space-y-2">
          <div className="flex items-center gap-1.5 text-slate-700 font-semibold text-[11px]">
            <span className="w-2 h-2 rounded-full bg-slate-400"></span>
            DOCUMENTATION PENDING
          </div>
          <p className="font-editorial-sans text-xs text-charcoal-muted leading-relaxed">
            Information requiring primary institutional records before public indexing.
          </p>
        </div>
      </div>
    </div>
  );
};
