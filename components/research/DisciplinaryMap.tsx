import React from 'react';
import Link from 'next/link';
import { conceptualDisciplinaryMap } from '@/content/research';

const mapLinks = [
  { id: 'artificial-intelligence', label: 'Artificial Intelligence' },
  { id: 'machine-learning', label: 'Machine Learning' },
  { id: 'deep-learning', label: 'Deep Learning' },
  { id: 'computer-vision', label: 'Computer Vision' },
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
                  Conceptual disciplinary relationship map of AI, Machine Learning, Deep Learning, and Computer Vision
                </title>
                <desc id="disc-map-svg-desc">
                  Artificial Intelligence contains Machine Learning, which contains Deep Learning. Computer Vision intersects all three nested domains on the left while extending outside them on the right to represent classical image processing, projective geometry, and sequential state-tracking methods.
                </desc>

                {/* Nested Containment Planes: AI ⊃ ML ⊃ DL */}
                {/* Level 01: Artificial Intelligence */}
                <rect
                  x="20"
                  y="24"
                  width="500"
                  height="332"
                  fill="#F7F6F2"
                  stroke="#111820"
                  strokeWidth="1"
                  strokeOpacity="0.3"
                />
                <text
                  x="42"
                  y="56"
                  fill="#111820"
                  fontSize="21"
                  style={{ fontFamily: 'var(--font-editorial-serif)' }}
                >
                  Artificial Intelligence
                </text>
                <text
                  x="42"
                  y="78"
                  fill="#626B75"
                  fontSize="12.5"
                  style={{ fontFamily: 'var(--font-editorial-sans)' }}
                >
                  Perception, reasoning &amp; heuristic search
                </text>

                {/* Level 02: Machine Learning */}
                <rect
                  x="56"
                  y="102"
                  width="428"
                  height="226"
                  fill="#FFFFFF"
                  stroke="#111820"
                  strokeWidth="1"
                  strokeOpacity="0.36"
                />
                <text
                  x="78"
                  y="134"
                  fill="#111820"
                  fontSize="20"
                  style={{ fontFamily: 'var(--font-editorial-serif)' }}
                >
                  Machine Learning
                </text>
                <text
                  x="78"
                  y="154"
                  fill="#626B75"
                  fontSize="12.5"
                  style={{ fontFamily: 'var(--font-editorial-sans)' }}
                >
                  Statistical inference &amp; predictive modelling
                </text>

                {/* Level 03: Deep Learning */}
                <rect
                  x="94"
                  y="186"
                  width="352"
                  height="112"
                  fill="#111820"
                  fillOpacity="0.035"
                  stroke="#111820"
                  strokeWidth="1"
                  strokeOpacity="0.45"
                />
                <text
                  x="116"
                  y="222"
                  fill="#111820"
                  fontSize="19"
                  style={{ fontFamily: 'var(--font-editorial-serif)' }}
                >
                  Deep Learning
                </text>
                <text
                  x="116"
                  y="244"
                  fill="#4B5563"
                  fontSize="12.5"
                  style={{ fontFamily: 'var(--font-editorial-sans)' }}
                >
                  Hierarchical neural
                </text>
                <text
                  x="116"
                  y="262"
                  fill="#4B5563"
                  fontSize="12.5"
                  style={{ fontFamily: 'var(--font-editorial-sans)' }}
                >
                  representations
                </text>

                {/* Cross-Cutting Discipline: Computer Vision (intersects AI, ML & DL and extends outside) */}
                <rect
                  x="336"
                  y="118"
                  width="404"
                  height="224"
                  fill="#005B96"
                  fillOpacity="0.075"
                  stroke="#005B96"
                  strokeWidth="1.5"
                />

                {/* Dashed intersection emphasis guide */}
                <line
                  x1="520"
                  y1="118"
                  x2="520"
                  y2="342"
                  stroke="#005B96"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {/* Computer Vision Heading placed cleanly in outer non-overlapping region */}
                <text
                  x="542"
                  y="162"
                  fill="#005B96"
                  fontSize="21"
                  style={{ fontFamily: 'var(--font-editorial-serif)' }}
                >
                  Computer Vision
                </text>
                <text
                  x="542"
                  y="186"
                  fill="#374151"
                  fontSize="12.5"
                  style={{ fontFamily: 'var(--font-editorial-sans)' }}
                >
                  Classical image processing
                </text>
                <text
                  x="542"
                  y="204"
                  fill="#374151"
                  fontSize="12.5"
                  style={{ fontFamily: 'var(--font-editorial-sans)' }}
                >
                  &amp; geometric methods
                </text>
                <text
                  x="542"
                  y="234"
                  fill="#626B75"
                  fontSize="12"
                  style={{ fontFamily: 'var(--font-editorial-sans)' }}
                >
                  Projection, calibration,
                </text>
                <text
                  x="542"
                  y="251"
                  fill="#626B75"
                  fontSize="12"
                  style={{ fontFamily: 'var(--font-editorial-sans)' }}
                >
                  filtering &amp; target tracking
                </text>

                {/* Quiet label inside intersection zone */}
                <text
                  x="428"
                  y="320"
                  textAnchor="middle"
                  fill="#005B96"
                  fontSize="11.5"
                  style={{ fontFamily: 'var(--font-editorial-sans)' }}
                >
                  Intersection: AI / ML / DL vision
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
