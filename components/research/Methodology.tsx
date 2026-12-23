import React from 'react';
import { methodologyStages, methodologyNotice } from '@/content/research';

export const Methodology: React.FC = () => {
  return (
    <section
      id="methodology"
      aria-labelledby="methodology-heading"
      className="bg-bg-primary text-ink-primary"
    >
      <div className="editorial-container editorial-section">
        <div className="editorial-grid items-start gap-y-10 lg:gap-x-12 xl:gap-x-16">
          {/* Header Column */}
          <header className="col-span-4 md:col-span-6 lg:col-span-4 space-y-4">
            <p className="font-editorial-sans text-meta font-medium text-accent-primary tracking-[0.04em]">
              General framework
            </p>
            <h2
              id="methodology-heading"
              className="type-section-heading font-normal text-ink-primary"
            >
              Computational methodology
            </h2>
            <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.65] max-w-[34ch]">
              {methodologyNotice.disclaimer}
            </p>
          </header>

          {/* Editorial Numbered Sequence (Clean hairline timeline, zero repetitive cards) */}
          <div className="col-span-4 md:col-span-6 lg:col-span-8">
            <ol className="relative divide-y divide-border-structural border-y border-border-structural">
              {methodologyStages.map((stage, idx) => (
                <li
                  key={stage.number}
                  className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-4">
                    <span className="font-mono-archive text-[13px] text-accent-primary tabular-nums shrink-0">
                      {stage.number}
                    </span>
                    <h3 className="font-editorial-serif text-[23px] sm:text-[26px] leading-tight text-ink-primary font-normal">
                      {stage.title}
                    </h3>
                  </div>

                  <div className="sm:col-span-8 space-y-2 pl-8 sm:pl-0">
                    <p className="font-editorial-sans text-[15px] sm:text-[16px] text-ink-secondary leading-[1.65] max-w-[58ch]">
                      {stage.description}
                    </p>
                    <p className="font-mono-archive text-[12px] text-ink-muted flex items-center gap-2">
                      <span>Output: {stage.input.toLowerCase()}</span>
                      {idx < methodologyStages.length - 1 && (
                        <span aria-hidden="true" className="text-border-structural">
                          → Stage 0{idx + 2}
                        </span>
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
