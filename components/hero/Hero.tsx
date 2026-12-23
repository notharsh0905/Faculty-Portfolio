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
      <div className="editorial-container pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-16 lg:pb-12">
        {/* Quiet Monograph Running Head */}
        <div className="hero-enter hero-enter-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-border-structural pb-4 mb-10 sm:mb-12 lg:mb-16">
          <p className="font-editorial-sans text-meta text-ink-muted tracking-[0.03em]">
            Academic Faculty Monograph
          </p>
          <p className="font-editorial-sans text-meta text-ink-muted tracking-[0.02em]">
            UIET · Chhatrapati Shahu Ji Maharaj University, Kanpur
          </p>
        </div>

        {/* Asymmetric 12-Column Editorial Composition (7 Typography / 5 Portrait) */}
        <div className="editorial-grid items-center gap-y-12 md:gap-y-10 lg:gap-x-12 xl:gap-x-16">
          {/* Primary Typographic Column */}
          <div className="col-span-4 md:col-span-6 lg:col-span-7 flex flex-col justify-center">
            {/* Restrained Academic Identifier */}
            <p className="hero-enter hero-enter-1 font-editorial-sans text-[13px] sm:text-[14px] font-medium text-accent-primary tracking-[0.02em] mb-4 sm:mb-5">
              {facultyData.designation} · {facultyData.qualification}
            </p>

            {/* Monumental Display Name (Newsreader) */}
            <h1
              id="hero-display-name"
              className="hero-enter hero-enter-2 font-editorial-serif font-normal text-ink-primary text-[clamp(3.15rem,7.2vw+0.85rem,6.5rem)] leading-[0.94] tracking-[-0.03em] mb-7 sm:mb-9"
            >
              Gayatri
              <br />
              Rajpoot
            </h1>

            {/* Verified Institutional Affiliation */}
            <div className="hero-enter hero-enter-3 border-l border-border-structural pl-5 sm:pl-6 mb-7 sm:mb-8 space-y-1 max-w-[46ch]">
              <p className="font-editorial-sans text-ui font-medium text-ink-primary">
                {facultyData.department}
              </p>
              <p className="font-editorial-sans text-ui text-ink-secondary">
                {facultyData.constituentUnit}
              </p>
              <p className="font-editorial-sans text-ui text-ink-secondary">
                {facultyData.institution}
              </p>
            </div>

            {/* Concise Editorial Introduction (Derived strictly from verified records) */}
            <p className="hero-enter hero-enter-3 font-editorial-sans text-lead font-light text-ink-secondary leading-[1.58] max-w-[50ch] mb-9 sm:mb-10">
              Faculty member in Computer Science with university-documented research interests in
              deep learning, machine learning, artificial intelligence, and data structures &amp;
              algorithms.
            </p>

            {/* Primary & Secondary Navigation Actions */}
            <div className="hero-enter hero-enter-4 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href="/research"
                className="group inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-subtle bg-accent-primary hover:bg-accent-hover text-white font-editorial-sans text-[15px] font-medium transition-colors duration-standard ease-editorial"
              >
                <span>Explore Research</span>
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
                className="group inline-flex items-center gap-1.5 min-h-[44px] py-2 font-editorial-sans text-[15px] font-medium text-ink-primary hover:text-accent-primary border-b border-ink-muted hover:border-accent-primary transition-colors duration-standard ease-editorial"
              >
                <span>Institutional Contact</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-standard ease-editorial group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Editorial Portrait Column (Respects 800x800 intrinsic 1:1 resolution) */}
          <div className="col-span-4 md:col-span-6 lg:col-span-5 flex lg:justify-end">
            <figure className="hero-portrait-enter w-full max-w-[340px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-[440px]">
              <div className="relative overflow-hidden bg-surface-secondary aspect-square">
                <Image
                  src={facultyData.portraitSrc}
                  alt={facultyData.portraitAlt}
                  width={800}
                  height={800}
                  priority
                  sizes="(max-width: 639px) 90vw, (max-width: 1023px) 420px, 440px"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="flex items-baseline justify-between gap-4 border-t border-border-structural pt-3 mt-3">
                <span className="font-editorial-serif text-[15px] italic text-ink-primary">
                  {facultyData.name}
                </span>
                <span className="font-editorial-sans text-[12px] text-ink-muted shrink-0">
                  UIET, CSJMU Kanpur
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Restrained Hero-to-Content Editorial Index & Scroll Cue */}
        <div className="hero-enter hero-enter-5 mt-12 sm:mt-16 lg:mt-20 pt-5 border-t border-border-structural flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <nav
            aria-label="Quick Academic Sections"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 font-editorial-sans text-[13px] text-ink-secondary"
          >
            <Link
              href="#publications"
              className="hover:text-accent-primary transition-colors duration-micro ease-editorial"
            >
              Publications
            </Link>
            <Link
              href="#credentials"
              className="hover:text-accent-primary transition-colors duration-micro ease-editorial"
            >
              Awards &amp; Certifications
            </Link>
            <a
              href={facultyData.officialProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-primary transition-colors duration-micro ease-editorial"
            >
              CSJMU Official Registry ↗
            </a>
          </nav>

          <Link
            href="#profile"
            className="group inline-flex items-center gap-2 font-editorial-sans text-[13px] text-ink-muted hover:text-ink-primary transition-colors duration-micro ease-editorial self-start sm:self-auto"
          >
            <span>Continue to Profile</span>
            <svg
              className="w-3.5 h-3.5 transition-transform duration-standard ease-editorial group-hover:translate-y-0.5"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 3v10M4 9l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};
