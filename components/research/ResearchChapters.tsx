'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { explorationsList } from '@/content/research';
import { ExplorationPlate, PLATE_ASSET_PATHS } from '@/components/research/ExplorationPlate';
import { Modal } from '@/components/ui/Modal';

interface ResearchChaptersProps {
  availablePlates?: Record<string, boolean>;
  showIndex?: boolean;
}

export const ResearchChapters: React.FC<ResearchChaptersProps> = ({
  availablePlates = {},
  showIndex = false,
}) => {
  const [activeChapter, setActiveChapter] = useState<string>('chapter-01');
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    reference: string;
    imageSrc: string;
    imageAlt: string;
    description: string;
  }>({
    isOpen: false,
    title: '',
    reference: '',
    imageSrc: '',
    imageAlt: '',
    description: '',
  });

  useEffect(() => {
    if (!showIndex) return;
    const chapters = document.querySelectorAll('.research-chapter');
    if (!chapters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: '-25% 0px -50% 0px', threshold: 0.1 }
    );

    chapters.forEach((ch) => observer.observe(ch));
    return () => observer.disconnect();
  }, [showIndex]);

  const openInspectionModal = (exp: (typeof explorationsList)[0]) => {
    const localSrc = PLATE_ASSET_PATHS[exp.id];
    if (!localSrc || !availablePlates[exp.id]) return;

    setModalState({
      isOpen: true,
      title: `${exp.plateNumber}: ${exp.title}`,
      reference: exp.plateNumber,
      imageSrc: localSrc,
      imageAlt: exp.imageAlt,
      description: `${exp.imageDesc} Conceptual scientific illustration — not an experimental photograph, dataset, or verified research result.`,
    });
  };

  return (
    <section
      id="research"
      aria-labelledby="explorations-heading"
      className="bg-surface-document text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container band-editorial">
        {/* Section Editorial Opening */}
        <header className="editorial-grid items-end gap-y-5 pb-10 sm:pb-12 border-b border-border-structural">
          <div className="col-span-4 md:col-span-6 lg:col-span-7">
            <h2
              id="explorations-heading"
              className="type-section font-normal text-ink-primary"
            >
              Applied study themes
            </h2>
          </div>
          <p className="col-span-4 md:col-span-6 lg:col-span-5 font-editorial-sans text-[15px] text-ink-secondary leading-[1.62] max-w-[44ch] lg:justify-self-end">
            Three problem formulations developed as conceptual context for this portfolio. Any
            accompanying visuals are illustrative and do not represent experimental photographs,
            measured datasets, or published results.
          </p>
        </header>

        {/* Desktop-only Chapter Index Strip (No mobile sticky collision) */}
        {showIndex && (
          <nav
            aria-label="Exploration Chapters"
            className="hidden lg:flex items-center gap-10 py-3.5 border-b border-border-structural sticky top-[72px] z-20 bg-surface-document"
          >
            {explorationsList.map((exp) => {
              const isActive = activeChapter === exp.id;
              return (
                <a
                  key={exp.id}
                  href={`#${exp.id}`}
                  className={`motion-underline motion-surface inline-flex items-baseline gap-2.5 font-editorial-sans text-[14px] py-1 ${
                    isActive
                      ? 'text-accent-primary font-medium'
                      : 'text-ink-muted hover:text-ink-primary'
                  }`}
                >
                  <span className="font-mono-archive text-[12px] tabular-nums">
                    {exp.chapterNumber}
                  </span>
                  <span>{exp.title}</span>
                </a>
              );
            })}
          </nav>
        )}

        {/* Alternating Asymmetric Chapters */}
        <div className="divide-y divide-border-structural">
          {explorationsList.map((exp, idx) => {
            const expectedPath = PLATE_ASSET_PATHS[exp.id];
            const isAvailable = Boolean(availablePlates[exp.id]);
            const isWideChapter = idx === 2;
            const isImageRight = idx === 1;

            return (
              <article
                key={exp.id}
                id={exp.id}
                className="research-chapter scroll-mt-28 py-12 sm:py-16 lg:py-20"
              >
                {isWideChapter ? (
                  /* Chapter 03: Wide plate above composed supporting text */
                  <div className="space-y-10 sm:space-y-12">
                    <figure className="group space-y-3">
                      <ExplorationPlate
                        id={exp.id}
                        plateNumber={exp.plateNumber}
                        title={exp.title}
                        expectedPath={expectedPath}
                        alt={exp.imageAlt}
                        isAvailable={isAvailable}
                        sizes="(max-width: 1023px) 92vw, (max-width: 1440px) 92vw, 1320px"
                      />
                      <figcaption className="flex flex-wrap items-baseline justify-between gap-4 pt-1">
                        <span className="font-editorial-sans text-[13px] text-ink-muted">
                          {exp.plateNumber} · Conceptual scientific illustration (not surveillance footage)
                        </span>
                        {isAvailable && (
                          <button
                            type="button"
                            onClick={() => openInspectionModal(exp)}
                            className="motion-underline motion-surface min-h-[44px] sm:min-h-[34px] font-editorial-sans text-[13px] font-medium text-accent-primary hover:text-accent-hover"
                          >
                            Enlarge plate
                          </button>
                        )}
                      </figcaption>
                    </figure>

                    <div className="editorial-grid items-start gap-y-6 lg:gap-x-12">
                      <div className="col-span-4 md:col-span-6 lg:col-span-5 space-y-2.5">
                        <p className="font-editorial-sans text-[13px] text-accent-primary">
                          <span className="font-mono-archive tabular-nums mr-1.5">
                            {exp.chapterNumber}
                          </span>
                          Conceptual theme
                        </p>
                        <h3 className="type-compact font-normal text-ink-primary">
                          {exp.title}
                        </h3>
                      </div>

                      <div className="col-span-4 md:col-span-6 lg:col-span-7 space-y-6">
                        <p className="font-editorial-serif text-[clamp(1.25rem,0.9vw+0.95rem,1.625rem)] leading-[1.4] text-ink-primary max-w-[44ch]">
                          {exp.researchQuestion}
                        </p>
                        <p className="editorial-prose">{exp.whyItMatters}</p>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-border-structural">
                          <div className="space-y-1">
                            <dt className="font-editorial-sans text-[13px] text-ink-muted">
                              Observation domain
                            </dt>
                            <dd className="font-editorial-sans text-[15px] text-ink-primary leading-[1.55]">
                              {exp.observationDomain}
                            </dd>
                          </div>
                          <div className="space-y-1">
                            <dt className="font-editorial-sans text-[13px] text-ink-muted">
                              Computational direction
                            </dt>
                            <dd className="font-editorial-sans text-[15px] text-ink-primary leading-[1.55]">
                              {exp.computationalDirection}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Chapter 01 (image left) & Chapter 02 (image right) */
                  <div className="editorial-grid items-start gap-y-8 lg:gap-x-12 xl:gap-x-16">
                    <figure
                      className={`group col-span-4 md:col-span-6 lg:col-span-7 space-y-3 ${
                        isImageRight ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <ExplorationPlate
                        id={exp.id}
                        plateNumber={exp.plateNumber}
                        title={exp.title}
                        expectedPath={expectedPath}
                        alt={exp.imageAlt}
                        isAvailable={isAvailable}
                      />
                      <figcaption className="flex flex-wrap items-baseline justify-between gap-4 pt-1">
                        <span className="font-editorial-sans text-[13px] text-ink-muted">
                          {exp.plateNumber} · Conceptual illustration (not experimental data)
                        </span>
                        {isAvailable && (
                          <button
                            type="button"
                            onClick={() => openInspectionModal(exp)}
                            className="motion-underline motion-surface min-h-[44px] sm:min-h-[34px] font-editorial-sans text-[13px] font-medium text-accent-primary hover:text-accent-hover"
                          >
                            Enlarge plate
                          </button>
                        )}
                      </figcaption>
                    </figure>

                    <div
                      className={`col-span-4 md:col-span-6 lg:col-span-5 space-y-5 ${
                        isImageRight ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <p className="font-editorial-sans text-[13px] text-accent-primary">
                          <span className="font-mono-archive tabular-nums mr-1.5">
                            {exp.chapterNumber}
                          </span>
                          Conceptual theme
                        </p>
                        <h3 className="type-compact font-normal text-ink-primary">
                          {exp.title}
                        </h3>
                      </div>

                      <p className="font-editorial-serif text-[clamp(1.2rem,0.7vw+0.95rem,1.5rem)] leading-[1.42] text-ink-primary">
                        {exp.researchQuestion}
                      </p>

                      <p className="font-editorial-sans text-[16px] text-ink-secondary leading-[1.66]">
                        {exp.whyItMatters}
                      </p>

                      <dl className="divide-y divide-border-structural border-t border-border-structural">
                        <div className="py-3.5 space-y-1">
                          <dt className="font-editorial-sans text-[13px] text-ink-muted">
                            Observation domain
                          </dt>
                          <dd className="font-editorial-sans text-[14px] text-ink-primary leading-[1.55]">
                            {exp.observationDomain}
                          </dd>
                        </div>
                        <div className="py-3.5 space-y-1">
                          <dt className="font-editorial-sans text-[13px] text-ink-muted">
                            Computational direction
                          </dt>
                          <dd className="font-editorial-sans text-[14px] text-ink-primary leading-[1.55]">
                            {exp.computationalDirection}
                          </dd>
                        </div>
                      </dl>

                      {/* Explicit provenance note distinguishing ICICCC-2026 presentation */}
                      {exp.id === 'chapter-01' && (
                        <p className="font-editorial-sans text-[13px] text-ink-muted leading-relaxed pt-3 border-t border-border-structural">
                          Distinct from the conceptual theme above, Gayatri Rajpoot presented a
                          certificate-supported paper on explainable solar panel fault monitoring
                          at ICICCC-2026 (see{' '}
                          <Link
                            href="/#publications"
                            className="text-accent-primary hover:underline underline-offset-4"
                          >
                            Publications
                          </Link>
                          ). This conceptual illustration does not depict that paper&apos;s
                          methodology or experimental results.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Modal only opens when a local high-resolution asset exists */}
      <Modal
        isOpen={modalState.isOpen}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
        title={modalState.title}
        reference={modalState.reference}
        imageSrc={modalState.imageSrc}
        imageAlt={modalState.imageAlt}
        description={modalState.description}
        footerLabel="CONCEPTUAL SCIENTIFIC ILLUSTRATION"
      />
    </section>
  );
};
