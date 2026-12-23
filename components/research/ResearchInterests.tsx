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
      <div className="editorial-container editorial-section">
        <div className="editorial-grid items-start gap-y-10 lg:gap-x-12 xl:gap-x-16">
          {/* Columns 1–4: Editorial Introduction */}
          <header className="col-span-4 md:col-span-6 lg:col-span-4 space-y-5">
            <p className="font-editorial-sans text-meta font-medium text-accent-primary tracking-[0.04em]">
              {isOverview ? '04 — Research overview' : 'University-documented areas'}
            </p>
            <h2
              id="research-interests-heading"
              className="type-section-heading font-normal text-ink-primary"
            >
              Research domains
            </h2>
            <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.65] max-w-[34ch]">
              Four computer science domains documented on the official CSJMU faculty portal,
              presented here alongside conceptual context rather than personal methodology claims.
            </p>
            {isOverview && (
              <div className="pt-2 flex flex-col items-start gap-2.5">
                <Link
                  href="/research"
                  className="group inline-flex items-center gap-2 min-h-[44px] font-editorial-sans text-[15px] font-medium text-accent-primary hover:text-accent-hover transition-colors duration-micro ease-editorial"
                >
                  <span>Read full research dossier</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-micro ease-editorial group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 font-editorial-sans text-[13px] text-ink-muted">
                  <Link href="/research#matrix" className="hover:text-ink-primary transition-colors">
                    Research index
                  </Link>
                  <Link href="/research#methodology" className="hover:text-ink-primary transition-colors">
                    Methodology
                  </Link>
                </div>
              </div>
            )}
          </header>

          {/* Columns 5–12: Refined Editorial Index */}
          <div className="col-span-4 md:col-span-6 lg:col-span-8">
            <ol className="divide-y divide-border-structural border-y border-border-structural">
              {researchInterestsList.map((item) => (
                <li key={item.id} className="py-6 sm:py-7">
                  {isOverview ? (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
                      <div className="md:col-span-5 flex items-baseline gap-4">
                        <span className="font-mono-archive text-[13px] text-ink-muted tabular-nums shrink-0">
                          {item.number}
                        </span>
                        <h3 className="font-editorial-serif text-[24px] sm:text-[28px] leading-tight text-ink-primary font-normal">
                          {item.title}
                        </h3>
                      </div>
                      <div className="md:col-span-7 space-y-3">
                        <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.62]">
                          {item.adjacentRelationships}
                        </p>
                        <Link
                          href={`/observatory?domain=${item.observatoryDomainId}`}
                          className="group inline-flex items-center gap-1.5 font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover transition-colors duration-micro ease-editorial"
                        >
                          <span>Explore in Observatory</span>
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-micro ease-editorial group-hover:translate-x-0.5"
                          >
                            →
                          </span>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <details className="group">
                      <summary className="cursor-pointer list-none grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline [&::-webkit-details-marker]:hidden">
                        <div className="md:col-span-6 flex items-baseline gap-4">
                          <span className="font-mono-archive text-[13px] text-ink-muted tabular-nums shrink-0">
                            {item.number}
                          </span>
                          <h3 className="font-editorial-serif text-[26px] sm:text-[32px] leading-tight text-ink-primary font-normal group-hover:text-accent-primary transition-colors duration-micro ease-editorial">
                            {item.title}
                          </h3>
                        </div>
                        <div className="md:col-span-6 flex items-baseline justify-between gap-4 pl-8 md:pl-0">
                          <span className="font-editorial-sans text-[14px] text-ink-muted">
                            General disciplinary context
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-editorial-sans text-[13px] font-medium text-accent-primary shrink-0">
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
                        </div>
                      </summary>

                      <div className="mt-5 pl-0 md:pl-10 space-y-5 max-w-[66ch]">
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
                            className="group inline-flex items-center gap-1.5 min-h-[40px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover transition-colors duration-micro ease-editorial"
                          >
                            <span>Open in Research Observatory</span>
                            <span
                              aria-hidden="true"
                              className="transition-transform duration-micro ease-editorial group-hover:translate-x-0.5"
                            >
                              →
                            </span>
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
        </div>
      </div>
    </section>
  );
};
