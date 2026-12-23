import React from 'react';
import { methodologyStages, methodologyNotice } from '@/content/research';

export const Methodology: React.FC = () => {
  return (
    <section
      id="methodology"
      aria-labelledby="methodology-heading"
      className="bg-bg-primary text-ink-primary"
    >
      <div className="editorial-container band-compact space-y-10">
        {/* Horizontal Intro (Distinct from vertical lists above) */}
        <header className="space-y-3 max-w-[60ch]">
          <h2
            id="methodology-heading"
            className="type-section font-normal text-ink-primary"
          >
            Computational methodology
          </h2>
          <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.62]">
            {methodologyNotice.disclaimer}
          </p>
        </header>

        {/* 2×3 Editorial Workflow Grid (Hairline top rules — zero boxed cards or pipeline arrows) */}
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {methodologyStages.map((stage) => (
            <li
              key={stage.number}
              className="pt-5 border-t border-border-structural space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="type-entry font-normal text-ink-primary">
                    {stage.title}
                  </h3>
                  <span className="font-mono-archive text-[13px] text-accent-primary tabular-nums shrink-0">
                    {stage.number}
                  </span>
                </div>

                <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.62]">
                  {stage.description}
                </p>
              </div>

              <p className="font-editorial-sans text-[13px] text-ink-muted pt-1">
                Yields {stage.input.toLowerCase()}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
