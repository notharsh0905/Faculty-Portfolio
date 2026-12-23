import React from 'react';
import Link from 'next/link';
import { observatoryDomains } from '@/content/observatory';

export const ObservatoryInvitation: React.FC = () => {
  return (
    <section
      data-surface="immersive"
      aria-labelledby="observatory-invitation-heading"
      className="observatory-threshold relative bg-immersive-bg text-immersive-fg overflow-hidden border-y border-immersive-border"
    >
      <div className="editorial-container band-feature">
        <div className="editorial-grid items-center gap-y-8 lg:gap-x-12 xl:gap-x-16">
          {/* Left Editorial Threshold */}
          <div className="col-span-4 md:col-span-6 lg:col-span-6 space-y-5">
            <h2
              id="observatory-invitation-heading"
              className="type-feature font-normal text-immersive-fg max-w-[14ch]"
            >
              Explore the Research Observatory
            </h2>

            <p className="font-editorial-sans text-[16px] sm:text-[17px] font-light text-immersive-muted leading-[1.6] max-w-[46ch]">
              An interactive spatial map of the four computer science domains documented on the
              CSJMU register, with keyboard navigation, conceptual context, and direct domain
              links. Conceptual visualization — not a scientific simulation output.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
              <Link
                href="/observatory"
                className="group motion-surface inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 rounded-subtle bg-immersive-fg text-immersive-bg hover:bg-scientific-highlight font-editorial-sans text-[15px] font-medium"
              >
                <span>Enter the Observatory</span>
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
              <span className="type-meta-supporting text-[12px] text-immersive-muted">
                04 domains · WebGL + accessible fallback
              </span>
            </div>
          </div>

          {/* Right Computational Harmonic Linework (Echoes IntelligenceSculpture; static decorative SVG) */}
          <div className="col-span-4 md:col-span-6 lg:col-span-6 flex lg:justify-end">
            <svg
              viewBox="0 0 520 340"
              fill="none"
              aria-hidden="true"
              className="w-full max-w-[460px] lg:max-w-[520px] h-auto"
            >
              {/* Quiet architectural datum lines */}
              <g stroke="#1E293B" strokeWidth="1">
                <line x1="20" y1="170" x2="500" y2="170" />
                <line x1="260" y1="24" x2="260" y2="316" strokeDasharray="2 6" />
              </g>

              {/* Primary tilted harmonic ellipses echoing ribbon topology */}
              <g
                className="observatory-artwork-layer observatory-artwork-layer--primary"
                stroke="#94A3B8"
                strokeOpacity="0.45"
                strokeWidth="1"
              >
                <ellipse cx="260" cy="170" rx="196" ry="74" transform="rotate(-14 260 170)" />
                <ellipse cx="260" cy="170" rx="166" ry="96" transform="rotate(18 260 170)" strokeOpacity="0.32" />
                <ellipse cx="260" cy="170" rx="112" ry="52" transform="rotate(-14 260 170)" strokeOpacity="0.55" />
                <path
                  d="M78 214 C142 84, 294 262, 444 126"
                  stroke="#CBD5E1"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
              </g>

              {/* Restrained Research-Cyan focal trajectory */}
              <g
                className="observatory-artwork-layer observatory-artwork-layer--accent"
                opacity="0.88"
              >
                <path
                  d="M116 146 C190 54, 336 274, 410 184"
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                />
                <circle cx="260" cy="170" r="148" stroke="#38BDF8" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="4 8" />

                {/* Four quiet nodal coordinates */}
                <circle cx="152" cy="126" r="4" fill="#38BDF8" />
                <circle cx="152" cy="126" r="10" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1" />

                <circle cx="222" cy="212" r="3.5" fill="#F1F5F9" />
                <circle cx="312" cy="118" r="3.5" fill="#F1F5F9" />

                <circle cx="378" cy="196" r="4" fill="#38BDF8" />
                <circle cx="378" cy="196" r="10" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1" />
              </g>
            </svg>
          </div>
        </div>

        {/* Bottom Domain Deep-Link Index */}
        <nav
          aria-label="Observatory Domain Links"
          className="mt-8 pt-4 border-t border-immersive-border flex flex-wrap items-center gap-x-7 gap-y-1.5"
        >
          <span className="font-editorial-sans text-[12px] text-immersive-muted">
            Direct exhibits
          </span>
          {observatoryDomains.map((domain) => (
            <Link
              key={domain.id}
              href={`/observatory?domain=${domain.id}`}
              className="motion-underline motion-surface inline-flex items-center min-h-[44px] sm:min-h-[34px] font-editorial-sans text-[14px] text-immersive-muted hover:text-scientific-highlight"
            >
              {domain.title}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
};
