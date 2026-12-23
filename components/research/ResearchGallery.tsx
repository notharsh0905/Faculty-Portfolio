import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { explorationsList, researchInterestsList } from '@/content/research';
import { ExplorationPlate, PLATE_ASSET_PATHS } from '@/components/research/ExplorationPlate';
import { Reveal } from '@/components/ui/Reveal';

interface ResearchGalleryProps {
  availablePlates?: Record<string, boolean>;
}

const SHORT_DESCRIPTIONS: Record<string, string> = {
  'chapter-01':
    'Non-destructive surface inspection concepts exploring how optical and thermographic features localize photovoltaic anomalies.',
  'chapter-02':
    'Aerial canopy perception study investigating how vision models isolate incipient smoke plumes against complex terrain.',
  'chapter-03':
    'Multi-perspective geometric alignment examining blind-spot reduction across structured institutional spaces.',
};

interface GalleryPlateProps {
  exploration: (typeof explorationsList)[0];
  isAvailable: boolean;
  sizes: string;
  featured?: boolean;
  delayMs: number;
}

const GalleryPlate: React.FC<GalleryPlateProps> = ({
  exploration,
  isAvailable,
  sizes,
  featured = false,
  delayMs,
}) => {
  const platePath = PLATE_ASSET_PATHS[exploration.id];
  const chapterHref = `/research#${exploration.id}`;

  return (
    <Reveal as="article" variant="image" delayMs={delayMs} className="group space-y-3">
      {/* Single stretched semantic link on <h3> keeps 1 Tab stop and covers the full plate */}
      <div className="relative space-y-3.5">
        {isAvailable && platePath ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-secondary">
            <Image
              src={platePath}
              alt={exploration.imageAlt}
              width={1600}
              height={1000}
              sizes={sizes}
              className="w-full h-full object-cover transition-transform duration-entrance ease-editorial group-hover:scale-[1.015]"
            />
          </div>
        ) : (
          <ExplorationPlate
            id={exploration.id}
            plateNumber={exploration.plateNumber}
            title={exploration.title}
            expectedPath={platePath || ''}
            alt={exploration.imageAlt}
            isAvailable={false}
            sizes={sizes}
          />
        )}

        {/* Editorial Caption Outside Imagery */}
        <div className="space-y-2 pt-0.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="font-editorial-sans text-[13px] text-ink-muted">
              <span className="font-mono-archive text-[12px] tabular-nums mr-1.5">
                {exploration.plateNumber}
              </span>
              Conceptual illustration
            </p>
            <span
              aria-hidden="true"
              className="inline-flex items-center min-h-[44px] sm:min-h-[34px] font-editorial-sans text-[13px] font-medium text-accent-primary group-hover:text-accent-hover transition-colors duration-micro ease-editorial"
            >
              Read chapter
            </span>
          </div>

          <h3
            className={
              featured
                ? 'type-compact font-normal text-ink-primary'
                : 'type-entry font-normal text-ink-primary'
            }
          >
            <Link
              href={chapterHref}
              className="motion-surface after:absolute after:inset-0 after:content-[''] hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"
            >
              {exploration.title}
            </Link>
          </h3>

          <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.6] max-w-[54ch]">
            {SHORT_DESCRIPTIONS[exploration.id] || exploration.whyItMatters}
          </p>
        </div>
      </div>

      {exploration.id === 'chapter-01' && (
        <p className="font-editorial-sans text-[13px] text-ink-muted leading-[1.55] max-w-[58ch] pt-2 border-t border-border-structural">
          Conceptual visual study distinct from Gayatri Rajpoot&apos;s certificate-supported
          ICICCC-2026 presentation on explainable solar fault monitoring (see{' '}
          <Link href="/#publications" className="text-accent-primary hover:underline underline-offset-4">
            Publications
          </Link>
          ).
        </p>
      )}
    </Reveal>
  );
};

export const ResearchGallery: React.FC<ResearchGalleryProps> = ({ availablePlates = {} }) => {
  const [solar, forest, surveillance] = explorationsList;

  return (
    <section
      id="research"
      aria-labelledby="research-gallery-heading"
      className="bg-surface-document text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container band-editorial space-y-10 sm:space-y-12">
        {/* Shared Editorial Header — First in DOM & visual order on both mobile and desktop */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-border-structural">
          <div className="space-y-2.5 max-w-[52ch]">
            <h2
              id="research-gallery-heading"
              className="type-section font-normal text-ink-primary"
            >
              Research &amp; visual studies
            </h2>
            <p className="font-editorial-sans text-[15px] sm:text-[16px] text-ink-secondary leading-[1.62]">
              Three conceptual visual studies paired with the four research domains documented on
              the CSJMU faculty register. Illustrations represent problem formulations rather than
              experimental photographs or completed institutional projects.
            </p>
          </div>

          <Link
            href="/research"
            className="motion-underline motion-surface inline-flex items-center min-h-[44px] lg:min-h-[36px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover self-start lg:self-auto shrink-0"
          >
            Open full research dossier
          </Link>
        </header>

        {/* Row 1: Featured Solar Plate FIRST in DOM (appears immediately after header on mobile) */}
        <div className="editorial-grid items-start gap-y-10 lg:gap-x-10 xl:gap-x-14">
          <div className="col-span-4 md:col-span-6 lg:col-span-7">
            {solar && (
              <GalleryPlate
                exploration={solar}
                isAvailable={Boolean(availablePlates[solar.id])}
                sizes="(max-width: 1023px) 92vw, (max-width: 1440px) 54vw, 760px"
                featured
                delayMs={0}
              />
            )}
          </div>

          <nav
            aria-label="Documented Research Domains"
            className="col-span-4 md:col-span-6 lg:col-span-5 space-y-3 lg:pl-2"
          >
            <h3 className="font-editorial-sans text-[13px] font-medium text-ink-muted">
              Documented research domains
            </h3>
            <ol className="divide-y divide-border-structural border-y border-border-structural">
              {researchInterestsList.map((domain) => (
                <li key={domain.id}>
                  <Link
                    href={`/observatory?domain=${domain.observatoryDomainId}`}
                    className="group motion-surface grid grid-cols-[2.25rem_1fr] items-baseline min-h-[48px] py-3"
                  >
                    <span className="font-mono-archive text-[12px] text-ink-muted tabular-nums">
                      {domain.number}
                    </span>
                    <span className="font-editorial-serif text-[20px] sm:text-[22px] leading-snug text-ink-primary group-hover:text-accent-primary transition-colors duration-micro ease-editorial">
                      <span className="motion-underline">{domain.title}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <p className="font-editorial-sans text-[13px] text-ink-muted leading-[1.55] pt-1">
              Each domain opens an interpretive exhibit inside the Research Observatory.
            </p>
          </nav>
        </div>

        {/* Row 2: Aligned Asymmetric Pair (Cols 1–5 & Cols 7–12; arbitrary offset removed) */}
        <div className="pt-8 sm:pt-10 border-t border-border-structural editorial-grid items-start gap-y-10 lg:gap-x-10 xl:gap-x-12">
          <div className="col-span-4 md:col-span-3 lg:col-span-5">
            {forest && (
              <GalleryPlate
                exploration={forest}
                isAvailable={Boolean(availablePlates[forest.id])}
                sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 540px"
                delayMs={80}
              />
            )}
          </div>

          <div className="col-span-4 md:col-span-3 lg:col-start-7 lg:col-span-6">
            {surveillance && (
              <GalleryPlate
                exploration={surveillance}
                isAvailable={Boolean(availablePlates[surveillance.id])}
                sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 640px"
                delayMs={160}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
