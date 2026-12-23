import React from 'react';
import Link from 'next/link';
import { observatoryDomains } from '@/content/observatory';

export const ObservatoryInvitation: React.FC = () => {
  return (
    <section
      data-surface="immersive"
      aria-labelledby="observatory-invitation-heading"
      className="relative bg-immersive-bg text-immersive-fg overflow-hidden border-y border-immersive-border"
    >
      <div className="editorial-container editorial-section">
        <div className="editorial-grid items-center gap-y-12 lg:gap-x-12 xl:gap-x-16">
          {/* Left Editorial Invitation */}
          <div className="col-span-4 md:col-span-6 lg:col-span-7 space-y-7">
            <p className="font-editorial-sans text-meta font-medium text-scientific-highlight tracking-[0.04em]">
              Interactive environment
            </p>

            <h2
              id="observatory-invitation-heading"
              className="type-page-heading font-normal text-immersive-fg max-w-[16ch]"
            >
              Enter the Research Observatory
            </h2>

            <p className="font-editorial-sans text-lead font-light text-immersive-muted leading-[1.6] max-w-[52ch]">
              An interactive spatial representation of Gayatri Rajpoot&apos;s four
              university-documented research domains, with keyboard navigation, domain-level
              summaries, and direct deep links.
            </p>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
              <Link
                href="/observatory"
                className="group inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-subtle bg-immersive-fg text-immersive-bg hover:bg-scientific-highlight font-editorial-sans text-[15px] font-medium transition-colors duration-standard ease-editorial"
              >
                <span>Open Observatory</span>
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
              <span className="font-mono-archive text-[12px] text-immersive-muted">
                04 documented domains · WebGL + fallback view
              </span>
            </div>

            {/* Quiet Deep-Link Index */}
            <nav
              aria-label="Observatory Domain Links"
              className="pt-6 border-t border-immersive-border flex flex-wrap gap-x-6 gap-y-2.5"
            >
              {observatoryDomains.map((domain) => (
                <Link
                  key={domain.id}
                  href={`/observatory?domain=${domain.id}`}
                  className="font-editorial-sans text-[14px] text-immersive-muted hover:text-scientific-highlight transition-colors duration-micro ease-editorial"
                >
                  {domain.title}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Restrained Procedural SVG Domain Lattice (Static, zero WebGL overhead) */}
          <div className="col-span-4 md:col-span-6 lg:col-span-5 flex lg:justify-end">
            <svg
              viewBox="0 0 420 340"
              fill="none"
              role="img"
              aria-label="Abstract spatial lattice representing the four interconnected research domains inside the Research Observatory"
              className="w-full max-w-[380px] lg:max-w-[420px] h-auto"
            >
              {/* Concentric measurement rings */}
              <circle cx="210" cy="170" r="142" stroke="#1E293B" strokeWidth="1" />
              <circle cx="210" cy="170" r="96" stroke="#1E293B" strokeWidth="1" strokeDasharray="3 6" />
              <line x1="36" y1="170" x2="384" y2="170" stroke="#1E293B" strokeWidth="0.75" />
              <line x1="210" y1="22" x2="210" y2="318" stroke="#1E293B" strokeWidth="0.75" />

              {/* Domain interconnections */}
              <g stroke="#38BDF8" strokeOpacity="0.42" strokeWidth="1">
                <line x1="210" y1="74" x2="108" y2="172" />
                <line x1="210" y1="74" x2="314" y2="160" />
                <line x1="108" y1="172" x2="216" y2="262" />
                <line x1="314" y1="160" x2="216" y2="262" />
                <line x1="108" y1="172" x2="314" y2="160" strokeOpacity="0.22" />
                <line x1="210" y1="74" x2="216" y2="262" strokeOpacity="0.22" />
              </g>

              {/* 4 Domain nodes */}
              <circle cx="210" cy="74" r="6" fill="#38BDF8" />
              <circle cx="210" cy="74" r="14" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1" />
              <text x="232" y="78" fill="#F1F5F9" fontSize="12" fontFamily="Hanken Grotesk, sans-serif">
                Deep Learning
              </text>

              <circle cx="108" cy="172" r="5" fill="#F1F5F9" />
              <circle cx="108" cy="172" r="12" stroke="#94A3B8" strokeOpacity="0.45" strokeWidth="1" />
              <text x="24" y="200" fill="#CBD5E1" fontSize="12" fontFamily="Hanken Grotesk, sans-serif">
                Machine Learning
              </text>

              <circle cx="314" cy="160" r="5" fill="#F1F5F9" />
              <circle cx="314" cy="160" r="12" stroke="#94A3B8" strokeOpacity="0.45" strokeWidth="1" />
              <text x="278" y="136" fill="#CBD5E1" fontSize="12" fontFamily="Hanken Grotesk, sans-serif">
                Artificial Intelligence
              </text>

              <circle cx="216" cy="262" r="5" fill="#38BDF8" />
              <circle cx="216" cy="262" r="12" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1" />
              <text x="128" y="294" fill="#CBD5E1" fontSize="12" fontFamily="Hanken Grotesk, sans-serif">
                Data Structures &amp; Algorithms
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
