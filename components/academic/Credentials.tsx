'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { credentialsList } from '@/content/publications';
import { CredentialRecord } from '@/types/academic';
import { Modal } from '@/components/ui/Modal';
import { Reveal } from '@/components/ui/Reveal';

const CRED_DIMENSIONS: Record<string, { width: number; height: number; maxWidth: string }> = {
  'cred-tcs-apex-2026': { width: 1110, height: 784, maxWidth: 'max-w-[440px]' },
  // Optically balanced supporting heights (~206px portrait vs ~185px landscape on desktop)
  'cred-svnit-fdp-2026': { width: 656, height: 924, maxWidth: 'max-w-[146px]' },
  'cred-gi-ventures-aiml': { width: 1247, height: 888, maxWidth: 'max-w-[260px]' },
};

const CATEGORY_COPY: Record<CredentialRecord['category'], string> = {
  award: 'Faculty recognition',
  fdp: 'Faculty development programme · Completion',
  certification: 'Technical training · Completion',
};

export const Credentials: React.FC = () => {
  const [selected, setSelected] = useState<CredentialRecord | null>(null);

  const featured =
    credentialsList.find((c) => c.id === 'cred-tcs-apex-2026') || credentialsList[0];
  const supporting = credentialsList.filter((c) => c.id !== featured.id);
  const featuredDims = CRED_DIMENSIONS[featured.id] || {
    width: 1110,
    height: 784,
    maxWidth: 'max-w-[440px]',
  };

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="bg-surface-secondary text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container band-compact">
        {/* Compact Section Opening */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-7 border-b border-border-structural">
          <h2
            id="credentials-heading"
            className="type-compact font-normal text-ink-primary"
          >
            Awards &amp; credentials
          </h2>
          <p className="font-editorial-sans text-[14px] text-ink-secondary leading-[1.55] max-w-[44ch]">
            Primary recognition, national FDP completion, and technical training documented through
            authentic certificates.
          </p>
        </header>

        {/* Featured Primary Recognition (TCS APEX Faculty Forward) */}
        <article className="py-8 sm:py-10 editorial-grid items-center gap-y-8 lg:gap-x-10 xl:gap-x-12">
          <figure className="col-span-4 md:col-span-6 lg:col-span-5 flex lg:justify-start">
            <div className={`w-full ${featuredDims.maxWidth}`}>
              <button
                type="button"
                onClick={() => setSelected(featured)}
                aria-label={`Inspect certificate for ${featured.title}`}
                className="motion-lift block w-full bg-surface-document border border-border-structural p-2 hover:border-accent-primary"
              >
                <Image
                  src={featured.certificateSrc}
                  alt={featured.certificateAlt}
                  width={featuredDims.width}
                  height={featuredDims.height}
                  sizes="(max-width: 1023px) 90vw, 440px"
                  className="w-full h-auto object-contain"
                />
              </button>
              <figcaption className="flex items-baseline justify-between gap-2 pt-2 font-editorial-sans text-[12px] text-ink-muted">
                <span>TCS APEX certificate</span>
                <span>{featured.date}</span>
              </figcaption>
            </div>
          </figure>

          <div className="col-span-4 md:col-span-6 lg:col-span-7 space-y-4">
            <p className="font-editorial-sans text-[13px] font-medium text-ink-muted">
              {CATEGORY_COPY[featured.category]} · {featured.date}
            </p>

            <h3 className="type-compact font-normal text-ink-primary">
              {featured.title}
            </h3>

            <p className="font-editorial-sans text-[14px] font-medium text-ink-secondary">
              {featured.issuer}
            </p>

            <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.6] max-w-[58ch]">
              {featured.summary}
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-3 border-t border-border-structural">
              {featured.meta.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <dt className="font-editorial-sans text-[12px] text-ink-muted">
                    {item.label}
                  </dt>
                  <dd className="font-editorial-sans text-[14px] text-ink-primary leading-[1.45]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
              <button
                type="button"
                onClick={() => setSelected(featured)}
                className="motion-underline motion-surface inline-flex items-center min-h-[44px] sm:min-h-[38px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover"
              >
                Inspect certificate
              </button>
              <a
                href={featured.certificateSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="motion-underline motion-surface inline-flex items-center gap-1 min-h-[44px] sm:min-h-[38px] font-editorial-sans text-[13px] text-ink-muted hover:text-ink-primary"
              >
                <span>Open original</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>

        {/* Supporting Credentials — Asymmetric Compact Exhibition Row */}
        <Reveal as="div" variant="up" className="pt-8 border-t border-border-structural">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-10 items-start">
            {supporting.map((cred, idx) => {
              const dims = CRED_DIMENSIONS[cred.id] || {
                width: 1200,
                height: 850,
                maxWidth: 'max-w-[220px]',
              };
              const isPortrait = cred.id === 'cred-svnit-fdp-2026';

              return (
                <article
                  key={cred.id}
                  className={
                    idx === 0
                      ? 'lg:col-span-6 lg:pr-8 lg:border-r lg:border-border-structural flex flex-col sm:flex-row gap-6 items-start'
                      : 'lg:col-span-6 flex flex-col sm:flex-row gap-6 items-start'
                  }
                >
                  {/* Uncropped Document Frame (Intrinsic Portrait or Landscape) */}
                  <figure className={`shrink-0 w-full ${dims.maxWidth}`}>
                    <button
                      type="button"
                      onClick={() => setSelected(cred)}
                      aria-label={`Inspect certificate for ${cred.title}`}
                      className="motion-lift block w-full bg-surface-document border border-border-structural p-1.5 hover:border-accent-primary"
                    >
                      <Image
                        src={cred.certificateSrc}
                        alt={cred.certificateAlt}
                        width={dims.width}
                        height={dims.height}
                        sizes={isPortrait ? '146px' : '260px'}
                        className="w-full h-auto object-contain"
                      />
                    </button>
                    <figcaption className="pt-1.5 font-editorial-sans text-[12px] text-ink-muted">
                      {cred.date}
                    </figcaption>
                  </figure>

                  {/* Supporting Copy & Verification */}
                  <div className="space-y-2.5 min-w-0">
                    <p className="font-editorial-sans text-[12px] font-medium text-ink-muted">
                      {CATEGORY_COPY[cred.category]}
                    </p>

                    <h3 className="font-editorial-serif text-[20px] sm:text-[22px] leading-[1.28] text-ink-primary font-normal">
                      {cred.title}
                    </h3>

                    <p className="font-editorial-sans text-[13px] text-ink-secondary leading-[1.5]">
                      {cred.issuer}
                    </p>

                    <dl className="space-y-1 pt-1 font-editorial-sans text-[13px]">
                      {cred.meta
                        .filter(
                          (m) =>
                            m.label.toLowerCase().includes('no.') ||
                            m.label.toLowerCase().includes('id')
                        )
                        .map((item) => (
                          <div key={item.label} className="flex flex-wrap items-baseline gap-x-2 min-w-0">
                            <dt className="text-ink-muted">{item.label}:</dt>
                            <dd className="font-mono-archive text-[12px] text-ink-primary break-all">
                              {item.value}
                            </dd>
                          </div>
                        ))}
                    </dl>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelected(cred)}
                        className="motion-underline motion-surface inline-flex items-center min-h-[44px] sm:min-h-[34px] font-editorial-sans text-[13px] font-medium text-accent-primary hover:text-accent-hover"
                      >
                        Inspect certificate
                      </button>

                      {cred.verificationUrl && (
                        <a
                          href={cred.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="motion-underline motion-surface inline-flex items-center gap-1 min-h-[44px] sm:min-h-[34px] font-editorial-sans text-[13px] font-medium text-accent-primary hover:text-accent-hover"
                        >
                          <span>Verify online ↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>

      <Modal
        isOpen={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.title || ''}
        reference={selected?.certificateRef || ''}
        imageSrc={selected?.certificateSrc || ''}
        imageAlt={selected?.certificateAlt || ''}
        description={selected?.certificateDescription || ''}
        footerLabel="Certificate-supported record"
        externalUrl={selected?.verificationUrl}
        externalLabel={selected?.verificationLabel}
      />
    </section>
  );
};
