import React from 'react';
import { researchInterestsList } from '@/content/research';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const ResearchInterests: React.FC = () => {
  return (
    <section
      className="border-b border-paper-border py-20 sm:py-28 relative bg-paper-surface/30"
      id="interests"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="University Registry // Documented Academic Areas"
          title="Faculty Research Interests"
          classification="OFFICIAL TAXONOMY: CSJMU FACULTY RECORD"
        />

        {/* 4 Core Research Interests Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {researchInterestsList.map((item) => (
            <article
              key={item.id}
              className="border border-paper-border bg-paper-base p-8 space-y-4 coord-mark coord-tl"
            >
              <div className="flex items-center justify-between border-b border-paper-border pb-3">
                <span className="font-mono-archive text-xs text-telemetry-cerulean font-semibold">
                  {item.number} // {item.category}
                </span>
                <span className="font-mono-archive text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-200">
                  VERIFIED INTEREST
                </span>
              </div>
              <h3 className="font-editorial-serif text-3xl text-charcoal-ink font-normal">
                {item.title}
              </h3>
              <p className="font-editorial-sans text-sm text-charcoal-muted leading-relaxed font-normal">
                {item.description}
              </p>
              <div className="pt-3 border-t border-paper-border text-xs font-mono-archive text-slate-500 space-y-1">
                <div>CORE TOPICS: {item.topics.join(' · ')}</div>
                <div className="text-slate-400">STATUS: {item.status}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
