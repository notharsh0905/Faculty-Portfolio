'use client';

import React, { useState } from 'react';
import { publicationsList } from '@/content/publications';
import { PublicationRecord } from '@/types/academic';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Modal } from '@/components/ui/Modal';

export const Publications: React.FC = () => {
  const [selected, setSelected] = useState<PublicationRecord | null>(null);

  return (
    <section
      className="border-b border-paper-border py-20 sm:py-28 relative bg-paper-base"
      id="publications"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="Scholarly Output // Peer-Reviewed & Conference Records"
          title="Publications & Conference Presentations"
          classification="VERIFIED CERTIFICATES // 02 RECORDS"
        />

        <div className="space-y-8">
          {publicationsList.map((pub, index) => (
            <article
              key={pub.id}
              className="border border-paper-border bg-paper-surface/40 p-6 sm:p-8 coord-mark coord-tl hover:border-telemetry-cerulean/50 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Bibliographic Metadata */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-paper-border pb-3">
                    <div className="flex flex-wrap items-center gap-2 font-mono-archive text-[11px]">
                      <span className="text-telemetry-cerulean font-semibold tracking-wider">
                        0{index + 1} // {pub.badge}
                      </span>
                    </div>
                    <span className="font-mono-archive text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 font-semibold uppercase tracking-wider">
                      {pub.date}
                    </span>
                  </div>

                  <h3 className="font-editorial-serif text-2xl sm:text-3xl text-charcoal-ink font-normal leading-snug">
                    {pub.title}
                  </h3>

                  {pub.authors && (
                    <div className="font-editorial-sans text-sm text-charcoal-ink">
                      <span className="font-mono-archive text-[10px] uppercase tracking-widest text-slate-500 mr-2">
                        Authors:
                      </span>
                      <span className="font-medium">{pub.authors}</span>
                    </div>
                  )}

                  <div className="font-editorial-sans text-sm sm:text-base text-charcoal-muted leading-relaxed">
                    <span className="font-semibold text-charcoal-ink">{pub.venue}</span>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pt-2 border-t border-paper-border font-mono-archive text-[11px] text-charcoal-muted">
                    {pub.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <span className="text-telemetry-cerulean shrink-0">·</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {pub.indexing && pub.indexing.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      {pub.indexing.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-archive text-[10px] uppercase tracking-wider px-2.5 py-1 bg-paper-base border border-paper-border text-charcoal-ink font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {pub.affiliationNote && (
                    <div className="p-3 bg-amber-50/80 border border-amber-200 font-mono-archive text-[11px] text-amber-900">
                      <span className="font-semibold uppercase mr-1">Affiliation Note:</span>
                      {pub.affiliationNote}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2 font-mono-archive text-xs">
                    <button
                      type="button"
                      onClick={() => setSelected(pub)}
                      className="px-4 py-2 bg-obsidian-base text-white hover:bg-telemetry-cerulean transition-colors uppercase tracking-wider text-[11px] font-medium"
                    >
                      Inspect Certificate ↗
                    </button>
                    <a
                      href={pub.certificateSrc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 border border-paper-border bg-paper-base text-charcoal-ink hover:border-telemetry-cerulean hover:text-telemetry-cerulean transition-colors uppercase tracking-wider text-[11px]"
                    >
                      Open Image ↗
                    </a>
                  </div>
                </div>

                {/* Right Column: Upright Certificate Preview */}
                <div className="lg:col-span-4">
                  <button
                    type="button"
                    onClick={() => setSelected(pub)}
                    className="group w-full text-left block border border-paper-border bg-paper-base p-2 hover:border-telemetry-cerulean transition-colors focus:outline-none focus:ring-2 focus:ring-telemetry-cerulean"
                    aria-label={`Inspect ${pub.venueShort} certificate for ${pub.title}`}
                  >
                    <div className="relative overflow-hidden bg-slate-100 aspect-[4/3]">
                      <img
                        src={pub.certificateSrc}
                        alt={pub.certificateAlt}
                        className="w-full h-full object-contain p-1 transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <div className="pt-2 px-1 flex items-center justify-between font-mono-archive text-[10px] text-slate-500">
                      <span className="truncate">{pub.venueShort} CERTIFICATE</span>
                      <span className="text-telemetry-cerulean font-semibold shrink-0 group-hover:underline">
                        VIEW ↗
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Modal
        isOpen={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.title || ''}
        reference={selected?.certificateRef || ''}
        imageSrc={selected?.certificateSrc || ''}
        imageAlt={selected?.certificateAlt || ''}
        description={selected?.certificateDescription || ''}
        footerLabel="VERIFIED CERTIFICATE RECORD"
      />
    </section>
  );
};
