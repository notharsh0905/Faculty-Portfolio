import React from 'react';
import Link from 'next/link';
import { conceptualDisciplinaryMap } from '@/content/research';

const mapLinks = [
  { id: 'artificial-intelligence', label: 'Artificial Intelligence' },
  { id: 'machine-learning', label: 'Machine Learning' },
  { id: 'deep-learning', label: 'Deep Learning' },
  { id: 'data-structures-algorithms', label: 'Data Structures & Algorithms' },
];

export const DisciplinaryMap: React.FC = () => {
  return (
    <section
      id="disciplinary-map"
      aria-labelledby="disciplinary-map-heading"
      className="bg-surface-secondary text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container band-editorial space-y-8 sm:space-y-10">
        {/* Centered / Wide Editorial Plate Opening */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-3 max-w-[54ch]">
            <h2
              id="disciplinary-map-heading"
              className="type-section font-normal text-ink-primary"
            >
              {conceptualDisciplinaryMap.title}
            </h2>
            <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.62]">
              {conceptualDisciplinaryMap.description}
            </p>
          </div>
          <p className="font-editorial-sans text-[13px] text-ink-muted leading-relaxed max-w-[38ch]">
            Illustrative relationship between computer science fields only — not quantified
            similarity, citations, or documented personal research collaborations.
          </p>
        </header>

        {/* Prominent Full-Width Scientific Plate (Preserves corrected local SVG font variables) */}
        <figure className="bg-surface-document border border-border-structural p-4 sm:p-8 lg:p-12">
              <svg
                viewBox="0 0 760 390"
                fill="none"
                role="img"
                aria-labelledby="disc-map-svg-title disc-map-svg-desc"
                className="w-full h-auto"
              >
                <title id="disc-map-svg-title">
                  Conceptual disciplinary containment map of AI, Machine Learning, Deep Learning, and Data Structures and Algorithms
                </title>
                <desc id="disc-map-svg-desc">
                  Artificial Intelligence forms the outermost domain containing Machine Learning, which in turn contains Deep Learning. All three rest above a horizontal foundational layer labelled Data Structures and Algorithms.
                </desc>

                {/* Nested Containment Planes */}
                {/* Level 01: Artificial Intelligence */}
                <rect
                  x="20"
                  y="20"
                  width="720"
                  height="252"
                  fill="#F7F6F2"
                  stroke="#111820"
                  strokeWidth="1"
                  strokeOpacity="0.28"
                />
                <text
                  x="44"
                  y="52"
                  fill="#111820"
                  fontSize="21"
                  style={{ fontFamily: 'var(--font-editorial-serif)' }}
                >
                  Artificial Intelligence
                </text>
                <text
                  x="44"
                  y="74"
                  fill="#626B75"
                  fontSize="13"
                  style={{ fontFamily: 'var(--font-editorial-sans)' }}
                >
                  Synthetic perception, heuristic search, and reasoning
                </text>

                {/* Level 02: Machine Learning */}
                <rect
                  x="110"
                  y="98"
                  width="540"
                  height="154"
                  fill="#FFFFFF"
                  stroke="#111820"
                  strokeWidth="1"
                  strokeOpacity="0.34"
                />
                <text
                  x="134"
                  y="128"
                  fill="#111820"
                  fontSize="20"
                  style={{ fontFamily: 'var(--font-editorial-serif)' }}
                >
                  Machine Learning
                </text>
                <text
                  x="134"
                  y="148"
                  fill="#626B75"
                  fontSize="13"
                  style={{ fontFamily: 'var(--font-editorial-sans)' }}
                >
                  Statistical inference and predictive modelling
                </text>

                {/* Level 03: Deep Learning */}
                <rect
                  x="230"
                  y="168"
                  width="300"
                  height="64"
                  fill="#005B96"
                  fillOpacity="0.06"
                  stroke="#005B96"
                  strokeWidth="1.25"
                />
                <text
                  x="380"
                  y="196"
                  textAnchor="middle"
                  fill="#005B96"
                  fontSize="19"
                  style={{ fontFamily: 'var(--font-editorial-serif)' }}
                >
                  Deep Learning
                </text>
                <text
                  x="380"
                  y="216"
                  textAnchor="middle"
                  fill="#4B5563"
                  fontSize="12.5"
                  style={{ fontFamily: 'var(--font-editorial-sans)' }}
                >
                  Hierarchical neural representations
                </text>

                {/* Vertical structural connectors to foundational substrate */}
                <g stroke="#DADBD6" strokeWidth="1" strokeDasharray="3 4">
                  <line x1="110" y1="272" x2="110" y2="306" />
                  <line x1="380" y1="272" x2="380" y2="306" />
                  <line x1="650" y1="272" x2="650" y2="306" />
                </g>

                {/* Foundational Substrate: Data Structures & Algorithms */}
                <rect
                  x="20"
                  y="306"
                  width="720"
                  height="66"
                  fill="#111820"
                />
                <text
                  x="44"
                  y="335"
                  fill="#F1F5F9"
                  fontSize="20"
                  style={{ fontFamily: 'var(--font-editorial-serif)' }}
                >
                  Data Structures &amp; Algorithms
                </text>
                <text
                  x="44"
                  y="356"
                  fill="#CBD5E1"
                  fontSize="13"
                  style={{ fontFamily: 'var(--font-editorial-sans)' }}
                >
                  Foundational substrate · Asymptotic bounds, indexing, and memory efficiency
                </text>
              </svg>

              <figcaption className="mt-6 pt-4 border-t border-border-structural flex flex-wrap items-center justify-between gap-4">
                <span className="font-editorial-sans text-[13px] text-ink-muted">
                  Open a domain inside the Research Observatory:
                </span>
                <div className="flex flex-wrap gap-x-6 gap-y-1">
                  {mapLinks.map((domain) => (
                    <Link
                      key={domain.id}
                      href={`/observatory?domain=${domain.id}`}
                      className="motion-underline motion-surface inline-flex items-center min-h-[44px] sm:min-h-[34px] font-editorial-sans text-[13px] font-medium text-accent-primary hover:text-accent-hover"
                    >
                      {domain.label}
                    </Link>
                  ))}
                </div>
              </figcaption>
            </figure>
      </div>
    </section>
  );
};
