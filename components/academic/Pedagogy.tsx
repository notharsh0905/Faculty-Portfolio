import React from 'react';
import Link from 'next/link';
import {
  coursesList,
  departmentalCurriculumContext,
  teachingContextNotice,
} from '@/content/teaching';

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
      <div className="editorial-container band-editorial space-y-10">
        {/* Prospectus Header */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-[58ch]">
            <h2
              id="pedagogy-heading"
              className="type-section font-normal text-ink-primary"
            >
              Teaching &amp; learning
            </h2>
            <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.65]">
              {teachingContextNotice.disclaimer}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 shrink-0">
            <span className="font-editorial-sans text-[13px] text-ink-muted tabular-nums">
              {coursesList.length} confirmed teaching subjects · UIET, CSJMU
            </span>
            {isOverview && (
              <Link
                href="/teaching"
                className="motion-underline motion-surface inline-flex items-center min-h-[44px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover"
              >
                View teaching subjects
              </Link>
            )}
          </div>
        </header>

        {/* Disciplined Editorial Subject Prospectus (Subtle editorial prominence for favourite subjects) */}
        <ol className="divide-y divide-border-structural border-y border-border-structural">
          {coursesList.map((course) => {
            const discipline = course.area
              .toLowerCase()
              .replace(/\b\w/g, (ch) => ch.toUpperCase());
            const isFavourite = Boolean(course.isFavourite);

            return (
              <li
                key={course.number}
                className={`py-5 sm:py-6 ${
                  isFavourite ? 'border-l-2 border-accent-primary pl-4 sm:pl-5 -ml-px' : ''
                }`}
              >
                {isOverview ? (
                  <div className="grid grid-cols-[2.75rem_1fr] md:grid-cols-[2.75rem_minmax(0,1fr)_auto] gap-y-1.5 md:gap-x-6 items-baseline">
                    <span className="font-mono-archive text-[13px] text-ink-muted tabular-nums">
                      {course.number}
                    </span>
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 min-w-0">
                      <h3 className="type-entry font-normal text-ink-primary">
                        {course.title}
                      </h3>
                      <span className="font-editorial-sans text-[14px] text-ink-secondary">
                        {discipline}
                      </span>
                    </div>
                    {isFavourite && (
                      <span className="col-start-2 md:col-start-3 font-editorial-serif italic text-[14px] text-accent-primary">
                        Favourite subject
                      </span>
                    )}
                  </div>
                ) : (
                  <details className="group">
                    <summary className="cursor-pointer list-none grid grid-cols-[2.75rem_1fr] md:grid-cols-[2.75rem_minmax(0,1fr)_auto] gap-y-1.5 md:gap-x-6 items-baseline min-h-[44px] [&::-webkit-details-marker]:hidden">
                      <span className="font-mono-archive text-[13px] text-ink-muted tabular-nums">
                        {course.number}
                      </span>
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6 min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-0.5">
                          <h3 className="motion-surface font-editorial-serif text-[23px] sm:text-[27px] leading-tight text-ink-primary font-normal group-hover:text-accent-primary">
                            {course.title}
                          </h3>
                          {isFavourite && (
                            <span className="font-editorial-serif italic text-[14px] text-accent-primary">
                              Favourite subject
                            </span>
                          )}
                        </div>
                        <span className="font-editorial-sans text-[14px] text-ink-muted shrink-0">
                          {discipline}
                        </span>
                      </div>
                      <span className="col-start-2 md:col-start-3 inline-flex items-center gap-1.5 min-h-[36px] font-editorial-sans text-[13px] font-medium text-accent-primary shrink-0">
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
                    </summary>

                    {/* Exact alignment with subject title column (2.75rem = pl-11) across all breakpoints */}
                    <div className="mt-4 pl-11 space-y-4 max-w-[66ch]">
                      <p className="font-editorial-sans text-[16px] text-ink-secondary leading-[1.68]">
                        {course.description}
                      </p>
                      <dl className="flex flex-wrap gap-x-8 gap-y-2 pt-3 border-t border-border-structural font-editorial-sans text-[13px]">
                        <div className="flex gap-2">
                          <dt className="text-ink-muted">Status</dt>
                          <dd className="text-ink-primary">
                            {isFavourite
                              ? 'Confirmed teaching subject · Favourite subject'
                              : 'Confirmed teaching subject'}
                          </dd>
                        </div>
                        <div className="flex gap-2">
                          <dt className="text-ink-muted">Area</dt>
                          <dd className="text-ink-primary">{discipline}</dd>
                        </div>
                      </dl>
                    </div>
                  </details>
                )}
              </li>
            );
          })}
        </ol>

        {/* Clearly Distinguished General Departmental Syllabus Context */}
        {!isOverview && (
          <aside
            aria-labelledby="departmental-context-heading"
            className="pt-8 border-t border-border-structural grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-baseline"
          >
            <h3
              id="departmental-context-heading"
              className="lg:col-span-4 font-editorial-sans text-[13px] font-medium text-ink-muted"
            >
              {departmentalCurriculumContext.heading}
            </h3>
            <div className="lg:col-span-8 space-y-2">
              <p className="font-editorial-sans text-[14px] text-ink-secondary leading-[1.6] max-w-[62ch]">
                {departmentalCurriculumContext.note}
              </p>
              <p className="font-editorial-serif text-[18px] text-ink-muted">
                {departmentalCurriculumContext.subjects.join(' · ')}
              </p>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
};
