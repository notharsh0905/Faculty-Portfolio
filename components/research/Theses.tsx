import React from 'react';
import { thesesList } from '@/content/research';

export const Theses: React.FC = () => {
  return (
    <section
      id="theses"
      aria-labelledby="theses-heading"
      className="bg-surface-document text-ink-primary border-b border-border-structural scroll-mt-20"
    >
      <div className="editorial-container band-compact">
        <div className="editorial-grid items-start gap-y-8 lg:gap-x-10 xl:gap-x-14">
          <header className="col-span-4 md:col-span-6 lg:col-span-4 space-y-3">
            <h2
              id="theses-heading"
              className="type-section font-normal text-ink-primary"
            >
              Academic Research &amp; Theses
            </h2>
            <p className="font-editorial-sans text-[14px] sm:text-[15px] text-ink-secondary leading-[1.6] max-w-[34ch]">
              Faculty-supplied dissertation and thesis titles recorded as supplied. Awarding
              institutions, dates, supervisors, and abstracts are intentionally omitted until
              confirmed by primary records.
            </p>
          </header>

          <div className="col-span-4 md:col-span-6 lg:col-span-8">
            <ol className="divide-y divide-border-structural border-y border-border-structural">
              {thesesList.map((thesis, index) => (
                <li
                  key={thesis.id}
                  className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-3 flex items-baseline gap-3">
                    <span className="font-mono-archive text-[12px] text-ink-muted tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="font-editorial-sans text-[14px] font-medium text-accent-primary">
                      {thesis.degreeLabel}
                    </span>
                  </div>

                  <div className="sm:col-span-9">
                    <h3 className="font-editorial-serif text-[22px] sm:text-[26px] leading-[1.24] tracking-[-0.01em] font-normal text-ink-primary">
                      {thesis.title}
                    </h3>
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
