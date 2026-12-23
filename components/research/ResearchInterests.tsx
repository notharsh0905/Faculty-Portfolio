import React from 'react';
import Link from 'next/link';
import { researchInterestsList } from '@/content/research';

interface ResearchInterestsProps {
  mode?: 'overview' | 'full';
}

export const ResearchInterests: React.FC<ResearchInterestsProps> = ({ mode = 'full' }) => {
  const isOverview = mode === 'overview';

  return (
    <section
      id="interests"
      aria-labelledby="research-interests-heading"
      className="bg-bg-primary text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container band-editorial space-y-10 sm:space-y-12">
        {/* Horizontal Editorial Opening (Breaks away from repeated 4/8 split) */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-[52ch]">
            <h2
              id="research-interests-heading"
              className="type-section font-normal text-ink-primary"
            >
              Research domains
            </h2>
            <p className="font-editorial-sans text-[15px] sm:text-[16px] text-ink-secondary leading-[1.65]">
              Four computer science domains documented on the official CSJMU faculty portal,
              presented with general disciplinary context rather than personal methodology claims.
            </p>
          </div>

          {isOverview && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 shrink-0">
              <Link
                href="/research"
                className="motion-underline motion-surface inline-flex items-center min-h-[44px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover"
              >
                Read full research dossier
              </Link>
              <Link
                href="/research#matrix"
                className="motion-underline motion-surface inline-flex items-center min-h-[44px] font-editorial-sans text-[14px] text-ink-muted hover:text-ink-primary"
              >
                Research index
              </Link>
              <Link
                href="/research#methodology"
                className="motion-underline motion-surface inline-flex items-center min-h-[44px] font-editorial-sans text-[14px] text-ink-muted hover:text-ink-primary"
              >
                Methodology
              </Link>
            </div>
          )}
        </header>

        {/* Full-Width Structured Academic Index */}
        <ol className="divide-y divide-border-structural border-y border-border-structural">
          {researchInterestsList.map((item) => (
            <li key={item.id} className="py-5 sm:py-6">
              {isOverview ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
                  <div className="md:col-span-5 grid grid-cols-[2.5rem_1fr] items-baseline">
                    <span className="font-mono-archive text-[13px] text-ink-muted tabular-nums">
                      {item.number}
                    </span>
                    <h3 className="type-entry font-normal text-ink-primary">
                      {item.title}
                    </h3>
                  </div>
                  <div className="md:col-span-7 pl-10 md:pl-0 space-y-2">
                    <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.6]">
                      {item.adjacentRelationships}
                    </p>
                    <Link
                      href={`/observatory?domain=${item.observatoryDomainId}`}
                      className="motion-underline motion-surface inline-flex items-center min-h-[40px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover"
                    >
                      Explore in Observatory
                    </Link>
                  </div>
                </div>
              ) : (
                <details className="group">
                  <summary className="cursor-pointer list-none grid grid-cols-[2.5rem_1fr] md:grid-cols-[3rem_minmax(0,1fr)_auto] gap-y-1.5 md:gap-x-6 items-baseline min-h-[44px] [&::-webkit-details-marker]:hidden">
                    <span className="font-mono-archive text-[13px] text-ink-muted tabular-nums">
                      {item.number}
                    </span>
                    <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 md:gap-6 min-w-0">
                      <h3 className="motion-surface font-editorial-serif text-[25px] sm:text-[30px] leading-tight text-ink-primary font-normal group-hover:text-accent-primary">
                        {item.title}
                      </h3>
                      <span className="font-editorial-sans text-[13px] text-ink-muted shrink-0">
                        General disciplinary context
                      </span>
                    </div>
                    <span className="col-start-2 md:col-start-3 inline-flex items-center gap-1.5 min-h-[36px] font-editorial-sans text-[13px] font-medium text-accent-primary shrink-0">
                      <span className="group-open:hidden">Expand</span>
                      <span className="hidden group-open:inline">Close</span>
                      <svg
                        className="w-3.5 h-3.5 transition-transform duration-standard ease-editorial group-open:rotate-180"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 6l4 4 4-4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </summary>

                  <div className="mt-4 pl-10 md:pl-12 space-y-5 max-w-[68ch]">
                    <p className="font-editorial-sans text-[16px] text-ink-secondary leading-[1.68]">
                      {item.domainContext}
                    </p>

                    <dl className="divide-y divide-border-structural border-t border-border-structural">
                      <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                        <dt className="sm:col-span-4 font-editorial-sans text-[13px] text-ink-muted">
                          Key vocabulary
                        </dt>
                        <dd className="sm:col-span-8 font-editorial-sans text-[14px] text-ink-primary">
                          {item.conceptualVocabulary.join(' · ')}
                        </dd>
                      </div>
                      <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                        <dt className="sm:col-span-4 font-editorial-sans text-[13px] text-ink-muted">
                          Disciplinary relation
                        </dt>
                        <dd className="sm:col-span-8 font-editorial-sans text-[14px] text-ink-secondary leading-[1.6]">
                          {item.adjacentRelationships}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <Link
                        href={`/observatory?domain=${item.observatoryDomainId}`}
                        className="motion-underline motion-surface inline-flex items-center min-h-[44px] sm:min-h-[36px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover"
                      >
                        Open in Research Observatory
                      </Link>
                      <p className="font-editorial-sans text-[12px] text-ink-muted">
                        {item.disclaimer}
                      </p>
                    </div>
                  </div>
                </details>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
