'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { publicationsList } from '@/content/publications';
import { PublicationRecord } from '@/types/academic';
import { Modal } from '@/components/ui/Modal';

const CERT_DIMENSIONS: Record<string, { width: number; height: number; maxWidth: string }> = {
  'pub-ijddt-2026': { width: 616, height: 452, maxWidth: 'max-w-[360px]' },
  'conf-iciccc-2026': { width: 1209, height: 756, maxWidth: 'max-w-[420px]' },
};

export const Publications: React.FC = () => {
  const [selected, setSelected] = useState<PublicationRecord | null>(null);

  return (
    <section
      id="publications"
      aria-labelledby="publications-heading"
      className="bg-bg-primary text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container editorial-section">
        {/* Section Editorial Opening */}
        <header className="editorial-grid items-end gap-y-5 pb-12 sm:pb-14">
          <div className="col-span-4 md:col-span-6 lg:col-span-7 space-y-3">
            <p className="font-editorial-sans text-meta font-medium text-accent-primary tracking-[0.04em]">
              02 — Scholarly record
            </p>
            <h2
              id="publications-heading"
              className="type-section-heading font-normal text-ink-primary"
            >
              Selected publications
            </h2>
          </div>
          <p className="col-span-4 md:col-span-6 lg:col-span-5 font-editorial-sans text-[15px] text-ink-secondary leading-[1.65] max-w-[44ch] lg:justify-self-end">
            Journal publication and conference presentation documented through primary certificates.
            Each entry distinguishes publication type, authorship, venue, and printed provenance.
          </p>
        </header>

        {/* Scholarly Publication Index */}
        <div className="divide-y divide-border-structural border-y border-border-structural">
          {publicationsList.map((pub) => {
            const dims = CERT_DIMENSIONS[pub.id] || {
              width: 1200,
              height: 800,
              maxWidth: 'max-w-[400px]',
            };
            const isJournal = pub.type === 'journal';
            const yearMatch = pub.date.match(/\d{4}/);
            const year = yearMatch ? yearMatch[0] : pub.date;

            return (
              <article
                key={pub.id}
                className="py-12 sm:py-16 editorial-grid items-start gap-y-8 lg:gap-x-10 xl:gap-x-12"
              >
                {/* Narrow Year & Publication Type Column */}
                <div className="col-span-4 md:col-span-6 lg:col-span-2 flex lg:flex-col items-baseline gap-x-4 gap-y-2">
                  <span className="font-editorial-serif text-[28px] sm:text-[32px] leading-none text-ink-primary tabular-nums">
                    {year}
                  </span>
                  <span className="font-editorial-sans text-[13px] font-medium text-ink-muted">
                    {isJournal ? 'Journal publication' : 'Conference presentation'}
                  </span>
                </div>

                {/* Title & Full Bibliographic Citation Column */}
                <div className="col-span-4 md:col-span-6 lg:col-span-6 space-y-4 min-w-0">
                  <h3 className="font-editorial-serif text-[23px] sm:text-[28px] leading-[1.28] text-ink-primary font-normal">
                    {pub.title}
                  </h3>

                  {pub.authors && (
                    <p className="font-editorial-sans text-[15px] text-ink-primary">
                      {pub.authors}
                    </p>
                  )}

                  <p className="font-editorial-sans text-[15px] sm:text-[16px] text-ink-secondary leading-[1.6]">
                    <span className="italic">{pub.venue}</span> · {pub.date}
                  </p>

                  <p className="font-editorial-sans text-[14px] text-ink-muted leading-[1.65]">
                    {pub.details.join(' · ')}
                  </p>

                  {pub.indexing && pub.indexing.length > 0 && (
                    <p className="font-mono-archive text-[12px] text-ink-muted pt-1">
                      Certificate notes: {pub.indexing.join(' · ')}
                    </p>
                  )}

                  {pub.affiliationNote && (
                    <p className="font-editorial-sans text-[13px] text-ink-secondary leading-[1.6] pl-4 border-l border-border-structural max-w-[58ch]">
                      {pub.affiliationNote}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelected(pub)}
                      className="group inline-flex items-center gap-1.5 min-h-[40px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover transition-colors duration-micro ease-editorial"
                    >
                      <span>Inspect certificate</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-micro ease-editorial group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    </button>

                    <a
                      href={pub.certificateSrc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 min-h-[40px] font-editorial-sans text-[14px] text-ink-muted hover:text-ink-primary underline-offset-4 hover:underline transition-colors duration-micro ease-editorial"
                    >
                      <span>Open original</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>

                {/* Supporting Authentic Certificate Document */}
                <div className="col-span-4 md:col-span-6 lg:col-span-4 flex lg:justify-end">
                  <figure className={`w-full ${dims.maxWidth}`}>
                    <button
                      type="button"
                      onClick={() => setSelected(pub)}
                      aria-label={`Inspect ${pub.venueShort} certificate for ${pub.title}`}
                      className="group block w-full bg-surface-document border border-border-structural p-2.5 shadow-sm hover:border-accent-primary transition-colors duration-standard ease-editorial focus-visible:outline-accent-primary"
                    >
                      <Image
                        src={pub.certificateSrc}
                        alt={pub.certificateAlt}
                        width={dims.width}
                        height={dims.height}
                        sizes="(max-width: 1023px) 90vw, 380px"
                        className="w-full h-auto object-contain transition-opacity duration-standard ease-editorial group-hover:opacity-95"
                      />
                    </button>
                    <figcaption className="flex items-baseline justify-between gap-2 pt-2 font-editorial-sans text-[12px] text-ink-muted">
                      <span>{pub.venueShort} certificate</span>
                      <span>
                        {isJournal ? 'Certificate of publication' : 'Certificate of presentation'}
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </article>
            );
          })}
        </div>

        <p className="font-editorial-sans text-[13px] text-ink-muted leading-relaxed mt-6 max-w-[70ch]">
          Provenance note: Entries above reflect details printed on the attached publication and
          presentation certificates. Certificates confirm publication or presentation as stated and
          do not independently establish citation counts, acceptance rates, or journal metrics.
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
