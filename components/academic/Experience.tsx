import React from 'react';
import { experienceRecords } from '@/content/faculty';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-bg-primary text-ink-primary border-b border-border-structural scroll-mt-20"
    >
      <div className="editorial-container band-compact">
        <div className="editorial-grid items-start gap-y-8 lg:gap-x-10 xl:gap-x-14">
          <header className="col-span-4 md:col-span-6 lg:col-span-4 space-y-3">
            <h2
              id="experience-heading"
              className="type-section font-normal text-ink-primary"
            >
              Academic Experience
            </h2>
            <p className="font-editorial-sans text-[14px] sm:text-[15px] text-ink-secondary leading-[1.6] max-w-[34ch]">
              Verified current institutional appointment documented in the CSJMU faculty register.
              Prior employment history and confirmed joining dates are awaiting faculty submission.
            </p>
          </header>

          <div className="col-span-4 md:col-span-6 lg:col-span-8">
            <ol className="divide-y divide-border-structural border-y border-border-structural">
              {experienceRecords.map((record) => (
                <li
                  key={record.id}
                  className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4 space-y-1">
                    <p className="font-editorial-sans text-[13px] font-medium text-ink-primary">
                      Current appointment
                    </p>
                    {record.referenceId && (
                      <p className="font-mono-archive text-[12px] text-ink-muted">
                        {record.referenceId}
                      </p>
                    )}
                    <p className="font-editorial-sans text-[12px] text-ink-muted">
                      {record.source}
                    </p>
                  </div>

                  <div className="sm:col-span-8 space-y-2.5">
                    <h3 className="font-editorial-serif text-[23px] sm:text-[26px] leading-[1.2] font-normal text-ink-primary">
                      {record.role}
                    </h3>
                    <p className="font-editorial-sans text-[15px] text-ink-primary leading-[1.58]">
                      {record.department}, {record.constituentUnit}
                      <br />
                      <span className="text-ink-secondary">{record.institution}</span>
                    </p>
                    <p className="font-editorial-sans text-[13px] text-ink-muted">
                      {record.campusLocation}
                    </p>

                    {record.dateCaveat && (
                      <p className="pt-2 border-t border-border-structural font-editorial-sans text-[13px] text-ink-secondary leading-[1.58] max-w-[60ch]">
                        {record.dateCaveat}
                      </p>
                    )}

                    {record.officialProfileUrl && (
                      <p className="pt-0.5 font-editorial-sans text-[13px]">
                        <a
                          href={record.officialProfileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="motion-underline font-medium text-accent-primary hover:text-accent-hover"
                        >
                          Official CSJMU faculty listing ↗
                        </a>
                      </p>
                    )}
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
