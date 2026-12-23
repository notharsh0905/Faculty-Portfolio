import React from 'react';
import Link from 'next/link';
import { coursesList, teachingContextNotice } from '@/content/teaching';

interface PedagogyProps {
  mode?: 'overview' | 'full';
}

export const Pedagogy: React.FC<PedagogyProps> = ({ mode = 'full' }) => {
  const isOverview = mode === 'overview';

  return (
    <section
      id="pedagogy"
      aria-labelledby="pedagogy-heading"
      className="bg-bg-primary text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container editorial-section">
        <div className="editorial-grid items-start gap-y-10 lg:gap-x-12 xl:gap-x-16">
          {/* Left Column: Section Identity & Provenance Caveat */}
          <header className="col-span-4 md:col-span-6 lg:col-span-4 space-y-5">
            <p className="font-editorial-sans text-meta font-medium text-accent-primary tracking-[0.04em]">
              {isOverview ? '05 — Teaching & curriculum' : 'Departmental curriculum'}
            </p>
            <h2
              id="pedagogy-heading"
              className="type-section-heading font-normal text-ink-primary"
            >
              Teaching &amp; learning
            </h2>
            <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.65] max-w-[36ch]">
              {teachingContextNotice.disclaimer}
            </p>
            {isOverview && (
              <div className="pt-1">
                <Link
                  href="/teaching"
                  className="group inline-flex items-center gap-2 min-h-[44px] font-editorial-sans text-[15px] font-medium text-accent-primary hover:text-accent-hover transition-colors duration-micro ease-editorial"
                >
                  <span>View curriculum overview</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-micro ease-editorial group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </div>
            )}
          </header>

          {/* Right Column: Editorial Numbered Subject Index */}
          <div className="col-span-4 md:col-span-6 lg:col-span-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-border-structural">
              <p className="font-editorial-sans text-meta font-medium text-ink-muted tracking-[0.03em]">
                Undergraduate syllabus subjects · UIET, CSJMU Kanpur
              </p>
              <span className="font-mono-archive text-[12px] text-ink-muted">
                0{coursesList.length} subjects
              </span>
            </div>

            <ol className="divide-y divide-border-structural border-b border-border-structural">
              {coursesList.map((course) => {
                const discipline = course.area
                  .toLowerCase()
                  .replace(/\b\w/g, (ch) => ch.toUpperCase());

                return (
                  <li key={course.number} className="py-5 sm:py-6">
                    {isOverview ? (
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                        <div className="sm:col-span-6 flex items-baseline gap-4">
                          <span className="font-mono-archive text-[13px] text-ink-muted tabular-nums shrink-0">
                            {course.number}
                          </span>
                          <h3 className="font-editorial-serif text-[22px] sm:text-[24px] leading-snug text-ink-primary font-normal">
                            {course.title}
                          </h3>
                        </div>
                        <div className="sm:col-span-6 pl-8 sm:pl-0 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <span className="font-editorial-sans text-[14px] text-ink-secondary">
                            {discipline}
                          </span>
                          {course.isHighlighted && (
                            <span className="font-editorial-sans text-[12px] text-accent-primary font-medium">
                              Aligned with research interest
                            </span>
                          )}
                        </div>
                      </div>
                    ) : (
                      <details className="group">
                        <summary className="cursor-pointer list-none grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline [&::-webkit-details-marker]:hidden">
                          <div className="md:col-span-6 flex items-baseline gap-4">
                            <span className="font-mono-archive text-[13px] text-ink-muted tabular-nums shrink-0">
                              {course.number}
                            </span>
                            <h3 className="font-editorial-serif text-[24px] sm:text-[28px] leading-tight text-ink-primary font-normal group-hover:text-accent-primary transition-colors duration-micro ease-editorial">
                              {course.title}
                            </h3>
                          </div>
                          <div className="md:col-span-6 pl-8 md:pl-0 flex items-baseline justify-between gap-4">
                            <span className="font-editorial-sans text-[14px] text-ink-muted">
                              {discipline}
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-editorial-sans text-[13px] font-medium text-accent-primary shrink-0">
                              <span className="group-open:hidden">Read</span>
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

                        <div className="mt-4 pl-0 md:pl-10 space-y-4 max-w-[64ch]">
                          <p className="font-editorial-sans text-[16px] text-ink-secondary leading-[1.68]">
                            {course.description}
                          </p>
                          <dl className="flex flex-wrap gap-x-8 gap-y-2 pt-3 border-t border-border-structural font-editorial-sans text-[13px]">
                            <div className="flex gap-2">
                              <dt className="text-ink-muted">Level:</dt>
                              <dd className="text-ink-primary">Undergraduate syllabus</dd>
                            </div>
                            <div className="flex gap-2">
                              <dt className="text-ink-muted">Classification:</dt>
                              <dd className="text-ink-primary">
                                {course.isHighlighted
                                  ? 'Curriculum subject · Aligned with documented research interest'
                                  : 'General curriculum context'}
                              </dd>
                            </div>
                          </dl>
                          {course.isHighlighted && (
                            <p className="font-editorial-sans text-[14px]">
                              <Link
                                href="/observatory?domain=data-structures-algorithms"
                                className="text-accent-primary hover:text-accent-hover underline-offset-4 hover:underline"
                              >
                                Explore Data Structures &amp; Algorithms in Observatory →
                              </Link>
                            </p>
                          )}
                        </div>
                      </details>
                    )}
                  </li>
                );
              })}
            </ol>

            <p className="font-editorial-sans text-[13px] text-ink-muted leading-relaxed mt-5 max-w-[64ch]">
              Source note: Listed subjects document departmental curriculum scope at UIET, CSJMU
              Kanpur. They do not represent confirmed personal teaching allocations or semester
              assignments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
