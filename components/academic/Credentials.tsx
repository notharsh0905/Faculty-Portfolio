'use client';

import React, { useState } from 'react';
import { credentialsList } from '@/content/publications';
import { CredentialRecord } from '@/types/academic';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Modal } from '@/components/ui/Modal';

export const Credentials: React.FC = () => {
  const [selected, setSelected] = useState<CredentialRecord | null>(null);

  return (
    <section
      className="border-b border-paper-border py-20 sm:py-28 relative bg-paper-surface/30"
      id="credentials"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="Professional Development // Honors & Training"
          title="Awards, FDPs & Certifications"
          classification="VERIFIED CREDENTIALS // 03 RECORDS"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {credentialsList.map((cred) => {
            const isAward = cred.category === 'award';
            const isFdp = cred.category === 'fdp';

            return (
              <article
                key={cred.id}
                className="border border-paper-border bg-paper-base p-6 flex flex-col justify-between gap-6 coord-mark coord-tl hover:border-telemetry-cerulean/50 transition-colors"
              >
                <div className="space-y-4">
                  {/* Category Header */}
                  <div className="flex items-start justify-between gap-2 border-b border-paper-border pb-3">
                    <span
                      className={`font-mono-archive text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 border ${isAward
                        ? 'bg-amber-50 text-amber-900 border-amber-200'
                        : isFdp
                          ? 'bg-sky-50 text-sky-900 border-sky-200'
                          : 'bg-emerald-50 text-emerald-900 border-emerald-200'
                        }`}
                    >
                      {cred.categoryLabel}
                    </span>
                    <span className="font-mono-archive text-[10px] text-slate-500 whitespace-nowrap">
                      {cred.date}
                    </span>
                  </div>

                  {/* Certificate Thumbnail Preview */}
                  <button
                    type="button"
                    onClick={() => setSelected(cred)}
                    className="group w-full block border border-paper-border bg-paper-surface overflow-hidden focus:outline-none focus:ring-2 focus:ring-telemetry-cerulean"
                    aria-label={`Inspect certificate for ${cred.title}`}
                  >
                    <div className="aspect-[4/3] w-full flex items-center justify-center p-2 bg-slate-100/80">
                      <img
                        src={cred.certificateSrc}
                        alt={cred.certificateAlt}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                  </button>

                  {/* Title & Issuer */}
                  <div className="space-y-1.5">
                    <h3 className="font-editorial-serif text-2xl text-charcoal-ink font-normal leading-snug">
                      {cred.title}
                    </h3>
                    <p className="font-mono-archive text-[11px] text-telemetry-cerulean font-medium leading-relaxed">
                      {cred.issuer}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="font-editorial-sans text-xs sm:text-sm text-charcoal-muted leading-relaxed font-light">
                    {cred.summary}
                  </p>

                  {/* Structured Metadata */}
                  <dl className="divide-y divide-paper-border border-t border-paper-border font-mono-archive text-[11px]">
                    {cred.meta.map((item) => (
                      <div key={item.label} className="py-2 space-y-0.5">
                        <dt className="text-[10px] text-slate-500 uppercase tracking-wider">
                          {item.label}
                        </dt>
                        <dd className="text-charcoal-ink leading-snug break-words">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Card Actions */}
                <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-paper-border font-mono-archive text-[11px]">
                  <button
                    type="button"
                    onClick={() => setSelected(cred)}
                    className="px-3.5 py-2 bg-obsidian-base text-white hover:bg-telemetry-cerulean transition-colors uppercase tracking-wider font-medium"
                  >
                    Preview ↗
                  </button>
                  <a
                    href={cred.certificateSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 border border-paper-border text-charcoal-ink hover:border-telemetry-cerulean hover:text-telemetry-cerulean transition-colors uppercase tracking-wider"
                  >
                    Full Image ↗
                  </a>
                  {cred.verificationUrl && (
                    <a
                      href={cred.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center px-3.5 py-2 bg-emerald-700 text-white hover:bg-emerald-800 transition-colors uppercase tracking-wider font-semibold"
                    >
                      {cred.verificationLabel || 'Verify Credential ↗'}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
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
        footerLabel="VERIFIED AWARD / CERTIFICATION RECORD"
        externalUrl={selected?.verificationUrl}
        externalLabel={selected?.verificationLabel}
      />
    </section>
  );
};
