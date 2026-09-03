import React from 'react';
import Link from 'next/link';
import { researchInterestsList } from '@/content/research';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { DisciplinaryMap } from '@/components/research/DisciplinaryMap';

export const ResearchInterests: React.FC = () => {
  return (
    <section
      className="border-b border-paper-border py-20 sm:py-28 relative bg-paper-surface/30"
      id="interests"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="University Registry // Documented Academic Areas"
          title="Documented Research Interests"
          classification="OFFICIAL TAXONOMY // CSJMU REGISTER"
        />

        {/* Four Substantial Editorial Research Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {researchInterestsList.map((item) => (
            <article
              key={item.id}
              className="border border-paper-border bg-paper-base p-8 space-y-6 coord-mark coord-tl flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Official Status Header */}
                <div className="flex items-center justify-between border-b border-paper-border pb-3">
                  <span className="font-mono-archive text-xs text-telemetry-cerulean font-semibold tracking-wider">
                    {item.number} // {item.category}
                  </span>
                  <span className="font-mono-archive text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 border border-emerald-200 font-medium">
                    {item.status}
                  </span>
                </div>

                {/* Monumental Domain Title */}
                <h3 className="font-editorial-serif text-3xl sm:text-4xl text-charcoal-ink font-normal leading-snug">
                  {item.title}
                </h3>

                {/* Domain Context (General Academic Prose) */}
                <div className="space-y-1.5">
                  <div className="font-mono-archive text-[10px] text-telemetry-cerulean uppercase tracking-widest font-semibold">
                    DOMAIN CONTEXT (ACADEMIC DISCIPLINE)
                  </div>
                  <p className="font-editorial-sans text-sm text-charcoal-muted leading-relaxed font-light">
                    {item.domainContext}
                  </p>
                </div>

                {/* Key Conceptual Vocabulary */}
                <div className="space-y-2 pt-3 border-t border-paper-border">
                  <div className="font-mono-archive text-[10px] text-slate-500 uppercase tracking-widest">
                    CONCEPTUAL VOCABULARY
                  </div>
                  <div className="flex flex-wrap gap-1.5 font-mono-archive text-xs">
                    {item.conceptualVocabulary.map((vocab) => (
                      <span
                        key={vocab}
                        className="px-2 py-0.5 bg-paper-surface border border-paper-border text-charcoal-ink"
                      >
                        {vocab}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Relationship to Adjacent Domains */}
                <div className="space-y-1 pt-3 border-t border-paper-border">
                  <div className="font-mono-archive text-[10px] text-slate-500 uppercase tracking-widest">
                    RELATIONSHIP TO ADJACENT DOMAINS
                  </div>
                  <p className="font-editorial-sans text-xs text-charcoal-muted leading-relaxed font-light">
                    {item.adjacentRelationships}
                  </p>
                </div>
              </div>

              {/* Module Footer: Observatory Link & Disclaimer */}
              <div className="pt-4 border-t border-paper-border space-y-3">
                <div className="flex items-center justify-between">
                  <Link
                    href={`/observatory?domain=${item.observatoryDomainId}`}
                    className="inline-flex items-center gap-2 font-mono-archive text-xs text-telemetry-cerulean hover:underline uppercase tracking-wider font-semibold group"
                  >
                    <span>[ EXPLORE IN OBSERVATORY ]</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                  <span className="font-mono-archive text-[10px] text-slate-400">
                    SPATIAL NODE: {item.number}
                  </span>
                </div>

                <p className="font-mono-archive text-[10px] text-slate-400 leading-tight">
                  {item.disclaimer}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Visual Editorial Explanation: Conceptual Disciplinary Map */}
        <DisciplinaryMap />
      </div>
    </section>
  );
};
