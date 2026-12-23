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
      <div className="editorial-container editorial-section">
        <div className="editorial-grid items-start gap-y-10 lg:gap-x-12 xl:gap-x-16">
          {/* Editorial Context */}
          <header className="col-span-4 md:col-span-6 lg:col-span-4 space-y-4">
            <p className="font-editorial-sans text-meta font-medium text-accent-primary tracking-[0.04em]">
              Conceptual taxonomy
            </p>
            <h2
              id="disciplinary-map-heading"
              className="type-section-heading font-normal text-ink-primary"
            >
              {conceptualDisciplinaryMap.title}
            </h2>
            <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.65] max-w-[36ch]">
              {conceptualDisciplinaryMap.description}
            </p>
            <p className="font-editorial-sans text-[13px] text-ink-muted leading-relaxed pt-2 border-t border-border-structural max-w-[34ch]">
              Illustrative relationship between computer science fields only. Does not indicate
              quantified similarity, citations, or documented personal research collaborations.
            </p>
          </header>

          {/* Bespoke Restrained SVG Containment Diagram */}
          <div className="col-span-4 md:col-span-6 lg:col-span-8 space-y-6">
            <figure className="bg-surface-document border border-border-structural p-6 sm:p-10">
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
                  fontSize="20"
                  fontFamily="Newsreader, Georgia, serif"
                >
                  Artificial Intelligence
                </text>
                <text
                  x="44"
                  y="74"
                  fill="#626B75"
                  fontSize="12"
                  fontFamily="Hanken Grotesk, sans-serif"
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
                  fontSize="19"
                  fontFamily="Newsreader, Georgia, serif"
                >
                  Machine Learning
                </text>
                <text
                  x="134"
                  y="148"
                  fill="#626B75"
                  fontSize="12"
                  fontFamily="Hanken Grotesk, sans-serif"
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
                  fontSize="18"
                  fontFamily="Newsreader, Georgia, serif"
                >
                  Deep Learning
                </text>
                <text
                  x="380"
                  y="216"
                  textAnchor="middle"
                  fill="#4B5563"
                  fontSize="11.5"
                  fontFamily="Hanken Grotesk, sans-serif"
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
                  y="336"
                  fill="#F1F5F9"
                  fontSize="19"
                  fontFamily="Newsreader, Georgia, serif"
                >
                  Data Structures &amp; Algorithms
                </text>
                <text
                  x="44"
                  y="356"
                  fill="#CBD5E1"
                  fontSize="12"
                  fontFamily="Hanken Grotesk, sans-serif"
                >
                  Foundational substrate · Asymptotic bounds, indexing, and memory efficiency
                </text>
              </svg>

              <figcaption className="mt-6 pt-4 border-t border-border-structural flex flex-wrap items-center justify-between gap-4">
                <span className="font-editorial-sans text-[13px] text-ink-muted">
                  Select a domain to open in the interactive Research Observatory:
                </span>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {mapLinks.map((domain) => (
                    <Link
                      key={domain.id}
                      href={`/observatory?domain=${domain.id}`}
                      className="font-editorial-sans text-[13px] font-medium text-accent-primary hover:text-accent-hover underline-offset-4 hover:underline transition-colors duration-micro ease-editorial"
                    >
                      {domain.label} →
                    </Link>
                  ))}
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
