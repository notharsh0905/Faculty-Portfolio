import React from 'react';

const sourceClassifications = [
  {
    term: 'University-documented & confirmed',
    detail:
      'Faculty designation, department, institutional email (CSJMU ID 15971), highest qualification (PhD; previous qualification M.Tech), and active research domains (Deep Learning, Machine Learning, Artificial Intelligence, and Computer Vision).',
  },
  {
    term: 'Certificate-supported',
    detail:
      'Journal publication, conference presentation, TCS recognition, national FDP, and AI/ML training entries documented by primary certificates held in this monograph.',
  },
  {
    term: 'General disciplinary context',
    detail:
      'Foundational explanations of computer science fields included for scholarly orientation. They do not represent personal methodology claims or project outcomes.',
  },
  {
    term: 'Conceptual research explorations',
    detail:
      'Curated problem formulations and visual study themes presented for portfolio context and maintained separately from verified institutional publications.',
  },
  {
    term: 'Requiring further verification',
    detail:
      'Items awaiting primary documentary confirmation, including the legacy service entry date (11 August 2015), from which no years of tenure are inferred.',
  },
];

export const IntegrityPolicy: React.FC = () => {
  return (
    <aside
      aria-label="Source and verification notes"
      className="mt-16 sm:mt-20 pt-10 border-t border-border-structural"
    >
      <div className="editorial-grid items-start gap-y-4 lg:gap-x-12 xl:gap-x-16">
        <div className="col-span-4 md:col-span-6 lg:col-span-4">
          <h3 className="font-editorial-sans text-meta font-medium text-ink-muted tracking-[0.04em]">
            Source &amp; verification notes
          </h3>
        </div>

        <div className="col-span-4 md:col-span-6 lg:col-span-8 space-y-4">
          <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.65] max-w-[66ch]">
            Information in this monograph is separated by provenance: official CSJMU directory
            entries, certificate-supported academic records, general disciplinary context, and
            conceptual study themes. Unverified dates are noted explicitly and never extrapolated.
          </p>

          <details className="group">
            <summary className="cursor-pointer list-none inline-flex items-center gap-2 min-h-[44px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover transition-colors duration-micro ease-editorial select-none [&::-webkit-details-marker]:hidden">
              <span>Classification methodology</span>
              <svg
                className="w-4 h-4 transition-transform duration-standard ease-editorial group-open:rotate-180"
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
            </summary>

            <dl className="mt-2 divide-y divide-border-structural border-y border-border-structural max-w-[68ch]">
              {sourceClassifications.map((item) => (
                <div
                  key={item.term}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline"
                >
                  <dt className="sm:col-span-4 font-editorial-sans text-[14px] font-medium text-ink-primary">
                    {item.term}
                  </dt>
                  <dd className="sm:col-span-8 font-editorial-sans text-[14px] text-ink-secondary leading-[1.6]">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
      </div>
    </aside>
  );
};
