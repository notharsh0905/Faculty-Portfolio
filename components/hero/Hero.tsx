import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { facultyData } from '@/content/faculty';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      aria-labelledby="hero-display-name"
      className="bg-bg-primary text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container pt-6 pb-8 sm:pt-8 sm:pb-10 lg:pt-9 lg:pb-11">
        {/* Asymmetric Opening Spread — Compact enough that Figure 01 emerges near the fold */}
        <div className="editorial-grid items-end gap-y-8 md:gap-y-8 lg:gap-x-10 xl:gap-x-16">
          {/* Primary Typographic Column (Columns 1–7) */}
          <div className="col-span-4 md:col-span-6 lg:col-span-7 flex flex-col justify-end">
            <p className="hero-enter hero-enter-1 font-editorial-sans text-[13px] sm:text-[14px] font-medium text-accent-primary tracking-[0.02em] mb-3 sm:mb-4">
              {facultyData.designation} · {facultyData.qualification}
            </p>

            {/* Primary H1 renders immediately visible (no opacity:0 delay) */}
            <h1
              id="hero-display-name"
              className="type-monumental font-normal text-ink-primary mb-5 sm:mb-6"
            >
              Gayatri
              <br />
              Rajpoot
            </h1>

            <p className="hero-enter hero-enter-3 font-editorial-sans text-[15px] sm:text-[16px] text-ink-primary leading-[1.55] max-w-[46ch] mb-2">
              {facultyData.department}, {facultyData.constituentUnit}
            </p>
            <p className="hero-enter hero-enter-3 font-editorial-sans text-[15px] text-ink-secondary leading-[1.55] max-w-[46ch] mb-6 sm:mb-7">
              {facultyData.institution} — research interests in deep learning, machine learning,
              artificial intelligence, and data structures &amp; algorithms.
            </p>

            <div className="hero-enter hero-enter-4 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link
                href="/research"
                prefetch={false}
                className="group motion-surface inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-subtle bg-accent-primary hover:bg-accent-hover text-white font-editorial-sans text-[15px] font-medium"
              >
                <span>Explore research</span>
                <svg
                  className="w-4 h-4 transition-transform duration-standard ease-editorial group-hover:translate-x-1"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              <Link
                href="#contact"
                className="motion-underline motion-surface inline-flex items-center gap-1.5 min-h-[44px] py-2 font-editorial-sans text-[15px] font-medium text-ink-primary hover:text-accent-primary"
              >
                <span>Institutional contact</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Editorial Portrait Column — Immediately visible LCP image (no opacity:0 / clip delay) */}
          <div className="col-span-4 md:col-span-6 lg:col-span-5 flex lg:justify-end">
            <figure className="w-full max-w-[290px] sm:max-w-[330px] md:max-w-[340px] lg:max-w-[360px] xl:max-w-[380px]">
              <div className="relative overflow-hidden bg-surface-secondary aspect-square">
                <Image
                  src={facultyData.portraitSrc}
                  alt={facultyData.portraitAlt}
                  width={800}
                  height={800}
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 639px) 290px, (max-width: 1023px) 340px, 380px"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="flex items-baseline justify-between gap-4 border-t border-border-structural pt-2.5 mt-2.5">
                <span className="font-editorial-serif text-[14px] italic text-ink-primary">
                  {facultyData.name}
                </span>
                <span className="type-meta-supporting text-[12px] text-ink-muted shrink-0">
                  UIET, CSJMU
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
