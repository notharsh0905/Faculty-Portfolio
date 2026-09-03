import React from 'react';
import { methodologyStages, methodologyNotice } from '@/content/research';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const Methodology: React.FC = () => {
  return (
    <section
      className="py-20 sm:py-28 border-b border-paper-border relative bg-paper-surface/30"
      id="methodology"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="Methodological Framework // Computational Progression"
          title={methodologyNotice.title}
          classification={methodologyNotice.subtitle}
        />

        {/* Methodology Integrity Disclaimer Banner */}
        <div className="p-4 bg-paper-base border border-paper-border font-mono-archive text-xs text-charcoal-muted mb-8 flex items-start gap-3">
          <span className="text-telemetry-cerulean font-bold">ℹ</span>
          <p>
            <span className="font-semibold text-charcoal-ink uppercase">METHODOLOGY SPECIFICATION:</span>{' '}
            {methodologyNotice.disclaimer}
          </p>
        </div>

        {/* 6-Stage Illustrative Analytical Workflow Sequence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 relative">
          {methodologyStages.map((stage) => (
            <div
              key={stage.number}
              className="border border-paper-border p-5 bg-paper-base space-y-3 coord-mark coord-tl"
            >
              <div className="flex items-center justify-between font-mono-archive text-xs text-telemetry-cerulean font-semibold">
                <span>STAGE {stage.number}</span>
                <span className="text-slate-400 font-normal uppercase text-[10px]">PHASE</span>
              </div>
              <h3 className="font-editorial-serif text-lg text-charcoal-ink font-medium">
                {stage.title}
              </h3>
              <p className="font-editorial-sans text-xs text-charcoal-muted leading-relaxed font-light">
                {stage.description}
              </p>
              <div className="pt-2 border-t border-paper-border font-mono-archive text-[10px] text-slate-400 truncate">
                SPEC: {stage.input}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
