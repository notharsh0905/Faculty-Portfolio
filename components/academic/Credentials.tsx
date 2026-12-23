'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { credentialsList } from '@/content/publications';
import { CredentialRecord } from '@/types/academic';
import { Modal } from '@/components/ui/Modal';

const CRED_DIMENSIONS: Record<string, { width: number; height: number; containerMax: string }> = {
  'cred-tcs-apex-2026': { width: 1110, height: 784, containerMax: 'max-w-[540px]' },
  'cred-svnit-fdp-2026': { width: 656, height: 924, containerMax: 'max-w-[290px]' },
  'cred-gi-ventures-aiml': { width: 1247, height: 888, containerMax: 'max-w-[420px]' },
};

const CATEGORY_COPY: Record<CredentialRecord['category'], string> = {
  award: 'Faculty recognition',
  fdp: 'Faculty development programme · Completion',
  certification: 'Technical training · Completion',
};

export const Credentials: React.FC = () => {
  const [selected, setSelected] = useState<CredentialRecord | null>(null);

  const featured = credentialsList.find((c) => c.id === 'cred-tcs-apex-2026') || credentialsList[0];
  const supporting = credentialsList.filter((c) => c.id !== featured.id);
  const featuredDims = CRED_DIMENSIONS[featured.id] || {
    width: 1110,
    height: 784,
    containerMax: 'max-w-[540px]',
  };

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="bg-surface-secondary text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container editorial-section">
        {/* Section Opening */}
        <header className="editorial-grid items-end gap-y-5 pb-12 sm:pb-16 border-b border-border-structural">
          <div className="col-span-4 md:col-span-6 lg:col-span-7 space-y-3">
            <p className="font-editorial-sans text-meta font-medium text-accent-primary tracking-[0.04em]">
              03 — Recognition &amp; development
            </p>
            <h2
              id="credentials-heading"
              className="type-section-heading font-normal text-ink-primary"
            >
              Academic distinctions
            </h2>
          </div>
          <p className="col-span-4 md:col-span-6 lg:col-span-5 font-editorial-sans text-[15px] text-ink-secondary leading-[1.65] max-w-[44ch] lg:justify-self-end">
            Documented faculty recognition, national faculty development programme completion, and
            technical training supported by primary certificates.
          </p>
        </header>

        {/* Featured Recognition — Asymmetric Editorial Exhibition (TCS APEX Faculty Forward) */}
        <article className="py-14 sm:py-16 lg:py-20 editorial-grid items-center gap-y-10 lg:gap-x-12 xl:gap-x-16">
          <figure className="col-span-4 md:col-span-6 lg:col-span-6 flex lg:justify-start">
            <div className={`w-full ${featuredDims.containerMax}`}>
              <button
                type="button"
                onClick={() => setSelected(featured)}
                aria-label={`Inspect certificate for ${featured.title}`}
                className="group block w-full bg-surface-document border border-border-structural p-3 sm:p-4 shadow-sm hover:border-accent-primary transition-colors duration-standard ease-editorial"
              >
                <Image
                  src={featured.certificateSrc}
                  alt={featured.certificateAlt}
                  width={featuredDims.width}
                  height={featuredDims.height}
                  sizes="(max-width: 1023px) 92vw, 540px"
                  className="w-full h-auto object-contain transition-opacity duration-standard ease-editorial group-hover:opacity-95"
                />
              </button>
              <figcaption className="flex items-baseline justify-between gap-2 pt-2.5 font-editorial-sans text-[12px] text-ink-muted">
                <span>Primary certificate document</span>
                <span>{featured.date}</span>
              </figcaption>
            </div>
          </figure>

          <div className="col-span-4 md:col-span-6 lg:col-span-6 space-y-6">
            <p className="font-editorial-sans text-meta font-medium text-ink-muted tracking-[0.03em]">
              {CATEGORY_COPY[featured.category]} · {featured.date}
            </p>

            <h3 className="font-editorial-serif text-[clamp(1.75rem,2vw+1rem,2.5rem)] leading-[1.16] tracking-[-0.015em] text-ink-primary font-normal">
              {featured.title}
            </h3>

            <p className="font-editorial-sans text-[15px] font-medium text-ink-secondary">
              {featured.issuer}
            </p>

            <p className="font-editorial-sans text-[16px] text-ink-secondary leading-[1.68] max-w-[58ch]">
              {featured.summary}
            </p>

            <dl className="divide-y divide-border-structural border-y border-border-structural">
              {featured.meta.map((item) => (
                <div
                  key={item.label}
                  className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                >
                  <dt className="sm:col-span-4 font-editorial-sans text-[13px] text-ink-muted">
                    {item.label}
                  </dt>
                  <dd className="sm:col-span-8 font-editorial-sans text-[14px] text-ink-primary leading-[1.5]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
              <button
                type="button"
                onClick={() => setSelected(featured)}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-subtle bg-accent-primary hover:bg-accent-hover text-white font-editorial-sans text-[14px] font-medium transition-colors duration-standard ease-editorial"
              >
                Inspect certificate ↗
              </button>
              <a
                href={featured.certificateSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] font-editorial-sans text-[14px] text-ink-secondary hover:text-accent-primary underline-offset-4 hover:underline transition-colors duration-micro ease-editorial"
              >
                <span>Open original</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>

        {/* Supporting Professional Development & Training (Alternating Editorial Composition) */}
        <div className="border-t border-border-structural divide-y divide-border-structural">
          {supporting.map((cred, idx) => {
            const dims = CRED_DIMENSIONS[cred.id] || {
              width: 1200,
              height: 850,
              containerMax: 'max-w-[400px]',
            };
            const isImageRight = idx === 0; // Portrait SVNIT cert right, Landscape GI cert left

            return (
              <article
                key={cred.id}
                className="py-12 sm:py-16 editorial-grid items-start gap-y-10 lg:gap-x-12 xl:gap-x-16"
              >
                {/* Text Content */}
                <div
                  className={`col-span-4 md:col-span-6 lg:col-span-7 space-y-5 ${
                    isImageRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="font-editorial-sans text-meta font-medium text-ink-muted tracking-[0.03em]">
                    {CATEGORY_COPY[cred.category]} · {cred.date}
                  </p>

                  <h3 className="font-editorial-serif text-[25px] sm:text-[32px] leading-[1.2] text-ink-primary font-normal">
                    {cred.title}
                  </h3>

                  <p className="font-editorial-sans text-[15px] font-medium text-ink-secondary">
                    {cred.issuer}
                  </p>

                  <p className="font-editorial-sans text-[15px] sm:text-[16px] text-ink-secondary leading-[1.66] max-w-[60ch]">
                    {cred.summary}
                  </p>

                  <dl className="divide-y divide-border-structural border-y border-border-structural">
                    {cred.meta.map((item) => {
                      const isId =
                        item.label.toLowerCase().includes('no.') ||
                        item.label.toLowerCase().includes('id');

                      return (
                        <div
                          key={item.label}
                          className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                        >
                          <dt className="sm:col-span-4 font-editorial-sans text-[13px] text-ink-muted">
                            {item.label}
                          </dt>
                          <dd
                            className={`sm:col-span-8 leading-[1.5] break-words ${
                              isId
                                ? 'font-mono-archive text-[13px] text-ink-primary'
                                : 'font-editorial-sans text-[14px] text-ink-primary'
                            }`}
                          >
                            {item.value}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelected(cred)}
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
                      href={cred.certificateSrc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 min-h-[40px] font-editorial-sans text-[14px] text-ink-muted hover:text-ink-primary underline-offset-4 hover:underline transition-colors duration-micro ease-editorial"
                    >
                      <span>Open original</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    {cred.verificationUrl && (
                      <a
                        href={cred.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 min-h-[40px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover underline-offset-4 hover:underline transition-colors duration-micro ease-editorial"
                      >
                        <span>{cred.verificationLabel || 'Verify online ↗'}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Uncropped Authentic Document Frame (Respects Portrait & Landscape Ratios) */}
                <figure
                  className={`col-span-4 md:col-span-6 lg:col-span-5 flex ${
                    isImageRight ? 'lg:order-2 lg:justify-end' : 'lg:order-1 lg:justify-start'
                  }`}
                >
                  <div className={`w-full ${dims.containerMax}`}>
                    <button
                      type="button"
                      onClick={() => setSelected(cred)}
                      aria-label={`Inspect certificate for ${cred.title}`}
                      className="group block w-full bg-surface-document border border-border-structural p-2.5 sm:p-3 shadow-sm hover:border-accent-primary transition-colors duration-standard ease-editorial"
                    >
                      <Image
                        src={cred.certificateSrc}
                        alt={cred.certificateAlt}
                        width={dims.width}
                        height={dims.height}
                        sizes={
                          cred.id === 'cred-svnit-fdp-2026'
                            ? '(max-width: 1023px) 75vw, 290px'
                            : '(max-width: 1023px) 90vw, 420px'
                        }
                        className="w-full h-auto object-contain transition-opacity duration-standard ease-editorial group-hover:opacity-95"
                      />
                    </button>
                    <figcaption className="flex items-baseline justify-between gap-2 pt-2 font-editorial-sans text-[12px] text-ink-muted">
                      <span>Completion certificate</span>
                      <span>{cred.date}</span>
                    </figcaption>
                  </div>
                </figure>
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
        footerLabel="Certificate-supported record"
        externalUrl={selected?.verificationUrl}
        externalLabel={selected?.verificationLabel}
      />
    </section>
  );
};
