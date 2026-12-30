import React from 'react';
import Link from 'next/link';
import { facultyData } from '@/content/faculty';
import { researchInterestsList } from '@/content/research';
import { IntegrityPolicy } from '@/components/academic/IntegrityPolicy';

export const FacultyProfile: React.FC = () => {
  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="bg-bg-primary text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container editorial-section">
        {/* Asymmetric 12-Column Editorial Profile Composition */}
        <div className="editorial-grid items-start gap-y-10 lg:gap-x-12 xl:gap-x-16">
          {/* Columns 1–4: Section Identity */}
          <header className="col-span-4 md:col-span-6 lg:col-span-4 space-y-4">
            <p className="font-editorial-sans text-meta font-medium text-accent-primary tracking-[0.04em]">
              01 — Academic profile
            </p>
            <h2
              id="profile-heading"
              className="type-section-heading font-normal text-ink-primary"
            >
              Academic profile
            </h2>
            <p className="font-editorial-sans text-[14px] text-ink-muted leading-relaxed max-w-[30ch]">
              Chhatrapati Shahu Ji Maharaj University, Kanpur · Faculty reference{' '}
              <span className="font-mono-archive text-[13px] text-ink-secondary">15971</span>
            </p>
          </header>

          {/* Columns 5–12: Academic Narrative, Register & Interests Index */}
          <div className="col-span-4 md:col-span-6 lg:col-span-8 space-y-14 sm:space-y-16">
            {/* Academic Narrative */}
            <div className="space-y-6">
              <p className="font-editorial-serif text-[clamp(1.375rem,1.25vw+0.95rem,1.875rem)] font-normal leading-[1.38] tracking-[-0.01em] text-ink-primary max-w-[38ch]">
                {facultyData.name} is an {facultyData.designation} in the{' '}
                {facultyData.department} at the University Institute of Engineering and Technology,
                {` `}{facultyData.institution}.
              </p>

              <p className="editorial-prose">
                Her highest qualification is {facultyData.qualification}
                {facultyData.previousQualification ? `, with ${facultyData.previousQualification} retained as a previous academic qualification` : ''}
                . Alongside her four active research domains (Deep Learning, Machine Learning,
                Artificial Intelligence, and Computer Vision), her certificate-supported
                publication, conference presentation, and professional development records reflect
                work in Explainable AI (XAI), CNN-Transformer and MobileNetV3 architectures,
                healthcare and solar fault diagnostics, AI agents, and generative AI.
              </p>
            </div>

            {/* Institutional Register (Semantic Definition List) */}
            <div>
              <h3 className="font-editorial-sans text-meta font-medium text-ink-muted tracking-[0.04em] pb-3 border-b border-border-structural">
                Institutional register
              </h3>

              <dl className="divide-y divide-border-structural border-b border-border-structural">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline">
                  <dt className="sm:col-span-4 font-editorial-sans text-[14px] text-ink-muted">
                    Designation
                  </dt>
                  <dd className="sm:col-span-8 font-editorial-sans text-[16px] font-medium text-ink-primary">
                    {facultyData.designation}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline">
                  <dt className="sm:col-span-4 font-editorial-sans text-[14px] text-ink-muted">
                    Qualification
                  </dt>
                  <dd className="sm:col-span-8 font-editorial-sans text-[16px] font-medium text-ink-primary">
                    {facultyData.qualification}
                    {facultyData.previousQualification && (
                      <span className="font-normal text-ink-secondary">
                        {' '}
                        (previous qualification: {facultyData.previousQualification})
                      </span>
                    )}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline">
                  <dt className="sm:col-span-4 font-editorial-sans text-[14px] text-ink-muted">
                    Department
                  </dt>
                  <dd className="sm:col-span-8 font-editorial-sans text-[16px] text-ink-primary">
                    {facultyData.department}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline">
                  <dt className="sm:col-span-4 font-editorial-sans text-[14px] text-ink-muted">
                    Institution
                  </dt>
                  <dd className="sm:col-span-8 font-editorial-sans text-[16px] text-ink-primary space-y-1">
                    <div>{facultyData.constituentUnit}</div>
                    <div className="text-ink-secondary">{facultyData.institution}</div>
                    <div className="text-[14px] text-ink-muted">{facultyData.campusLocation}</div>
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline">
                  <dt className="sm:col-span-4 font-editorial-sans text-[14px] text-ink-muted">
                    Faculty reference
                  </dt>
                  <dd className="sm:col-span-8 font-mono-archive text-[14px] text-ink-primary">
                    CSJMU ID 15971
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline">
                  <dt className="sm:col-span-4 font-editorial-sans text-[14px] text-ink-muted">
                    Official profile
                  </dt>
                  <dd className="sm:col-span-8 font-editorial-sans text-[15px] min-w-0">
                    <a
                      href={facultyData.officialProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-primary hover:text-accent-hover underline-offset-4 hover:underline break-words transition-colors duration-micro ease-editorial"
                    >
                      csjmu.ac.in/all-faculty/gayatri-rajpoot/ ↗
                    </a>
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline">
                  <dt className="sm:col-span-4 font-editorial-sans text-[14px] text-ink-muted">
                    Institutional email
                  </dt>
                  <dd className="sm:col-span-8 font-editorial-sans text-[15px] min-w-0">
                    <a
                      href={`mailto:${facultyData.officialEmail}`}
                      className="text-accent-primary hover:text-accent-hover underline-offset-4 hover:underline break-all transition-colors duration-micro ease-editorial"
                    >
                      {facultyData.officialEmail}
                    </a>
                  </dd>
                </div>
              </dl>

              <p className="font-editorial-sans text-[13px] text-ink-muted leading-relaxed mt-4 max-w-[62ch]">
                Affiliation note: NIT Jalandhar appears exclusively as the presenter affiliation on
                the ICICCC-2026 conference presentation certificate and is annotated separately in
                the publications record.
              </p>
            </div>

            {/* Documented Research Interests Index */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-3 border-b border-border-structural">
                <h3 className="font-editorial-sans text-meta font-medium text-ink-muted tracking-[0.04em]">
                  Documented research interests
                </h3>
                <Link
                  href="/research"
                  className="group inline-flex items-center gap-1.5 font-editorial-sans text-[13px] font-medium text-accent-primary hover:text-accent-hover transition-colors duration-micro ease-editorial"
                >
                  <span>View research overview</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-micro ease-editorial group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              </div>

              <ol className="divide-y divide-border-structural border-b border-border-structural">
                {researchInterestsList.map((interest) => (
                  <li key={interest.id}>
                    <Link
                      href={`/observatory?domain=${interest.observatoryDomainId}`}
                      className="group flex items-baseline justify-between gap-4 py-4 sm:py-5 min-h-[48px] transition-colors duration-micro ease-editorial"
                    >
                      <span className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                        <span className="font-mono-archive text-[13px] text-ink-muted tabular-nums shrink-0">
                          {interest.number}
                        </span>
                        <span className="font-editorial-serif text-[21px] sm:text-[25px] leading-snug text-ink-primary group-hover:text-accent-primary transition-colors duration-micro ease-editorial">
                          {interest.title}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-editorial-sans text-[13px] text-ink-muted group-hover:text-accent-primary shrink-0 transition-colors duration-micro ease-editorial">
                        <span className="hidden sm:inline">Observatory</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-micro ease-editorial group-hover:translate-x-0.5"
                        >
                          →
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>

              <p className="font-editorial-sans text-[13px] text-ink-muted leading-relaxed mt-4 max-w-[62ch]">
                Listed areas correspond to the official CSJMU faculty portal record. Observatory
                links provide general disciplinary context rather than claims of completed personal
                projects.
              </p>
            </div>
          </div>
        </div>

        {/* Restrained Editorial Source Notes */}
        <IntegrityPolicy />
      </div>
    </section>
  );
};
