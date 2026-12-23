'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { publicationsList } from '@/content/publications';
import { PublicationRecord } from '@/types/academic';
import { Modal } from '@/components/ui/Modal';

const CERT_DIMENSIONS: Record<string, { width: number; height: number; maxWidth: string }> = {
  'pub-ijddt-2026': { width: 616, height: 452, maxWidth: 'max-w-[230px]' },
  'conf-iciccc-2026': { width: 1209, height: 756, maxWidth: 'max-w-[250px]' },
};

export const Publications: React.FC = () => {
  const [selected, setSelected] = useState<PublicationRecord | null>(null);

  return (
    <section
      id="publications"
      aria-labelledby="publications-heading"
      className="bg-bg-primary text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container band-editorial">
        {/* Section Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 sm:pb-10">
          <h2
            id="publications-heading"
            className="type-section font-normal text-ink-primary"
          >
            Selected publications
          </h2>

          <Link
            href="/archive"
            className="motion-underline motion-surface inline-flex items-center min-h-[44px] md:min-h-[36px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover self-start md:self-auto"
          >
            Explore scholarly archive
          </Link>
        </header>

        {/* Compact Editorial Publication Index */}
        <div className="divide-y divide-border-structural border-y border-border-structural">
          {publicationsList.map((pub) => {
            const dims = CERT_DIMENSIONS[pub.id] || {
              width: 1200,
              height: 800,
              maxWidth: 'max-w-[240px]',
            };
            const isJournal = pub.type === 'journal';
            const yearMatch = pub.date.match(/\d{4}/);
            const year = yearMatch ? yearMatch[0] : pub.date;

            return (
              <article
                key={pub.id}
                className="py-8 sm:py-10 editorial-grid items-start gap-y-6 lg:gap-x-8 xl:gap-x-10"
              >
                {/* Narrow Year & Publication Type Column */}
                <div className="col-span-4 md:col-span-6 lg:col-span-2 flex lg:flex-col items-baseline gap-x-4 gap-y-1.5">
                  <span className="font-editorial-serif text-[26px] sm:text-[30px] leading-none text-ink-primary tabular-nums">
                    {year}
                  </span>
                  <span className="font-editorial-sans text-[13px] font-medium text-ink-muted">
                    {isJournal ? 'Journal publication' : 'Conference presentation'}
                  </span>
                </div>

                {/* Dominant Title, Authors & Bibliographic Metadata */}
                <div className="col-span-4 md:col-span-4 lg:col-span-7 space-y-2.5 min-w-0">
                  <h3 className="type-entry font-normal text-ink-primary">
                    {pub.title}
                  </h3>

                  {pub.authors && (
                    <p className="font-editorial-sans text-[15px] text-ink-primary">
                      {pub.authors}
                    </p>
                  )}

                  <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.55]">
                    <span className="italic">{pub.venue}</span> · {pub.date}
                  </p>

                  <p className="font-editorial-sans text-[13px] sm:text-[14px] text-ink-muted leading-[1.55]">
                    {pub.details.join(' · ')}
                  </p>

                  {pub.indexing && pub.indexing.length > 0 && (
                    <p className="font-mono-archive text-[12px] text-ink-muted">
                      Printed on certificate: {pub.indexing.join(' · ')}
                    </p>
                  )}

                  {pub.affiliationNote && (
                    <p className="font-editorial-sans text-[13px] text-ink-secondary leading-[1.55] pl-3.5 border-l border-border-structural max-w-[56ch]">
                      {pub.affiliationNote}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelected(pub)}
                      className="motion-underline motion-surface inline-flex items-center min-h-[44px] sm:min-h-[36px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover"
                    >
                      Inspect certificate
                    </button>

                    <a
                      href={pub.certificateSrc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="motion-underline motion-surface inline-flex items-center gap-1 min-h-[44px] sm:min-h-[36px] font-editorial-sans text-[13px] text-ink-muted hover:text-ink-primary"
                    >
                      <span>Open original</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>

                {/* Compact Authentic Document Thumbnail */}
                <figure
                  className={`col-span-4 md:col-span-2 lg:col-span-3 flex lg:justify-end ${dims.maxWidth} w-full md:max-w-full lg:max-w-none`}
                >
                  <div className={`w-full ${dims.maxWidth}`}>
                    <button
                      type="button"
                      onClick={() => setSelected(pub)}
                      aria-label={`Inspect ${pub.venueShort} certificate for ${pub.title}`}
                      className="motion-lift block w-full bg-surface-document border border-border-structural p-1.5 hover:border-accent-primary"
                    >
                      <Image
                        src={pub.certificateSrc}
                        alt={pub.certificateAlt}
                        width={dims.width}
                        height={dims.height}
                        sizes="(max-width: 767px) 230px, 250px"
                        className="w-full h-auto object-contain"
                      />
                    </button>
                    <figcaption className="flex items-baseline justify-between gap-2 pt-1.5 font-editorial-sans text-[12px] text-ink-muted">
                      <span>{pub.venueShort}</span>
                      <span>{isJournal ? 'Publication cert.' : 'Presentation cert.'}</span>
                    </figcaption>
                  </div>
                </figure>
              </article>
            );
          })}
        </div>

        <p className="font-editorial-sans text-[13px] text-ink-muted leading-[1.55] mt-5 max-w-[70ch]">
          Details above reflect information printed on the attached publication and presentation
          certificates. Certificates do not independently establish citation counts, acceptance
          rates, or journal rankings.
        </p>
      </div>

      <Modal
        isOpen={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.title || ''}
        reference={selected?.certificateRef || ''}
        imageSrc={selected?.certificateSrc || ''}
        imageAlt={selected?.certificateAlt || ''}
        description={selected?.certificateDescription || ''}
        footerLabel="Certificate-supported scholarly record"
      />
    </section>
  );
};
