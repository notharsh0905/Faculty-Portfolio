'use client';

import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { observatoryDomains } from '@/content/observatory';
import { DEFAULT_DOMAIN_ID, resolveDomainId } from './scene/config';
import type { ObservatoryController, ObservatoryDomainId } from './scene/types';
import { ObservatorySvgFallback } from './ObservatorySvgFallback';

/**
 * Tiny Suspense-wrapped URL reader so the main Observatory shell, all four
 * documented domains, navigation, and SVG fallback render immediately in SSR
 * without blocking behind a "Loading..." screen.
 */
const DomainParamSync: React.FC<{
  onResolve: (id: ObservatoryDomainId) => void;
}> = ({ onResolve }) => {
  const searchParams = useSearchParams();
  const rawDomain = searchParams.get('domain');

  useEffect(() => {
    onResolve(resolveDomainId(rawDomain));
  }, [rawDomain, onResolve]);

  return null;
};

const EXHIBIT_CAPTIONS: Record<ObservatoryDomainId, string> = {
  'deep-learning':
    'Conceptual five-layer representation architecture with tapered feature planes and sparse feedforward filaments.',
  'machine-learning':
    'Conceptual smooth parametric manifold with structured isoparametric grid, decision ridge, and abstract sample coordinates.',
  'artificial-intelligence':
    'Conceptual interlocking polyhedral core with angled architectural rings and a selective heuristic pathway.',
  'computer-vision':
    'Conceptual pinhole camera projection frustum with a sensor image plane, 3D feature correspondences, a smooth tracking trajectory, and a perspective-projected region-of-interest reticle.',
};

export const Observatory: React.FC = () => {
  const router = useRouter();
  const [activeDomainId, setActiveDomainId] = useState<ObservatoryDomainId>(DEFAULT_DOMAIN_ID);
  const activeDomain =
    observatoryDomains.find((d) => d.id === activeDomainId) || observatoryDomains[0];

  const containerRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<ObservatoryController | null>(null);
  const initialDomainRef = useRef<ObservatoryDomainId>(activeDomainId);

  const [webglReady, setWebglReady] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const lastAnnouncedRef = useRef<ObservatoryDomainId>(activeDomainId);

  // Mount single vanilla Three.js exhibition controller once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersReduced = motionQuery.matches;
    setReducedMotion(prefersReduced);
    setIsPaused(prefersReduced);

    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) {
        setUseFallback(true);
        return;
      }
    } catch {
      setUseFallback(true);
      return;
    }

    let cancelled = false;

    import('./scene/createScene')
      .then(({ createObservatoryScene }) => {
        if (cancelled || !containerRef.current) return;
        const controller = createObservatoryScene({
          container: containerRef.current,
          initialDomain: initialDomainRef.current,
          initialReducedMotion: prefersReduced,
          onReady: () => {
            if (!cancelled) {
              setWebglReady(true);
            }
          },
          onContextLost: () => {
            if (!cancelled) {
              setWebglReady(false);
              setUseFallback(true);
            }
          },
        });
        controllerRef.current = controller;
        // Sync if URL changed before dynamic import finished resolving
        controller.setDomain(initialDomainRef.current);
      })
      .catch(() => {
        if (!cancelled) {
          setUseFallback(true);
        }
      });

    const onMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) {
        setIsPaused(true);
      }
      controllerRef.current?.setReducedMotion(e.matches);
    };
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      cancelled = true;
      motionQuery.removeEventListener('change', onMotionChange);
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
  }, []);

  // Keep 3D scene & screen-reader announcement synchronized with URL domain state
  useEffect(() => {
    initialDomainRef.current = activeDomainId;
    controllerRef.current?.setDomain(activeDomainId);

    if (lastAnnouncedRef.current !== activeDomainId) {
      lastAnnouncedRef.current = activeDomainId;
      setAnnouncement(`Viewing exhibit ${activeDomain.number}: ${activeDomain.title}`);
    }
  }, [activeDomainId, activeDomain.number, activeDomain.title]);

  const handleUrlResolve = useCallback((id: ObservatoryDomainId) => {
    setActiveDomainId(id);
  }, []);

  // Push history entry so Browser Back / Forward restore previously selected exhibits
  const handleSelectDomain = useCallback(
    (id: ObservatoryDomainId) => {
      if (id === activeDomainId) return;
      setActiveDomainId(id);
      router.push(`/observatory?domain=${id}`, { scroll: false });
    },
    [activeDomainId, router]
  );

  const handleTogglePause = useCallback(() => {
    setIsPaused((prev) => {
      const next = !prev;
      controllerRef.current?.setPaused(next);
      return next;
    });
  }, []);

  const handleResetView = useCallback(() => {
    controllerRef.current?.resetView();
  }, []);

  return (
    <div
      data-surface="immersive"
      className="min-h-[100dvh] lg:h-[100dvh] lg:overflow-hidden bg-immersive-bg text-immersive-fg flex flex-col"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {/* Non-blocking URL query sync for direct deep links, refresh, and Back/Forward */}
      <Suspense fallback={null}>
        <DomainParamSync onResolve={handleUrlResolve} />
      </Suspense>

      {/* Screen-reader announcement for meaningful exhibit changes only */}
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>

      {/* Dedicated Exhibition Top Bar */}
      <header className="h-14 sm:h-16 shrink-0 border-b border-immersive-border px-5 sm:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <Link
            href="/"
            className="motion-underline motion-surface inline-flex items-center gap-1.5 min-h-[44px] font-editorial-sans text-[14px] text-immersive-muted hover:text-immersive-fg shrink-0"
          >
            <span aria-hidden="true">←</span>
            <span>Monograph</span>
          </Link>
          <span aria-hidden="true" className="text-immersive-border hidden sm:inline">
            /
          </span>
          <span className="font-editorial-serif text-[17px] sm:text-[18px] text-immersive-fg truncate hidden sm:inline">
            Research Observatory
          </span>
        </div>

        <nav aria-label="Secondary Observatory Links" className="flex items-center gap-5 shrink-0">
          <Link
            href="/research"
            className="motion-underline motion-surface hidden sm:inline-flex items-center min-h-[44px] font-editorial-sans text-[13px] text-immersive-muted hover:text-scientific-highlight"
          >
            Research dossier
          </Link>
          <span className="font-mono-archive text-[12px] text-immersive-muted tabular-nums">
            04 exhibits
          </span>
        </nav>
      </header>

      {/* Compact Desktop (1024–1439px): Horizontal Discipline Selector Bar */}
      <nav
        aria-label="Research Domain Exhibits (Compact Desktop)"
        className="hidden lg:flex min-[1440px]:hidden h-14 shrink-0 border-b border-immersive-border px-6 xl:px-8 items-center justify-between gap-6"
      >
        <h1 className="sr-only">Research Observatory — Four Research Domains</h1>
        <ul className="flex items-center gap-2 xl:gap-3 min-w-0">
          {observatoryDomains.map((domain) => {
            const isSelected = domain.id === activeDomainId;
            return (
              <li key={domain.id}>
                <button
                  type="button"
                  onClick={() => handleSelectDomain(domain.id as ObservatoryDomainId)}
                  aria-pressed={isSelected}
                  className={`motion-surface inline-flex items-baseline gap-2.5 min-h-[40px] px-3.5 py-2 border-b-2 whitespace-nowrap ${
                    isSelected
                      ? 'border-scientific-highlight bg-immersive-surface text-immersive-fg'
                      : 'border-transparent text-immersive-muted hover:bg-immersive-surface hover:text-immersive-fg'
                  }`}
                >
                  <span
                    className={`font-mono-archive text-[12px] tabular-nums ${
                      isSelected ? 'text-scientific-highlight' : 'text-immersive-muted'
                    }`}
                  >
                    {domain.number}
                  </span>
                  <span className="font-editorial-sans text-[14px] font-medium">
                    {domain.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <span className="font-editorial-sans text-[12px] text-immersive-muted shrink-0 hidden xl:inline">
          CSJMU documented domains
        </span>
      </nav>

      {/* Adaptive Exhibition Body:
          - Mobile (<768px): stacked vertical flow with natural scroll
          - Tablet (768–1023px): wrapped selector + generous 500px stage + editorial panel
          - Compact Desktop (1024–1439px): 2-region stage + comfortable right reading rail
          - Wide Desktop (>=1440px): 3-region museum spread (264px / 1fr / 316px) */}
      <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_312px] xl:grid-cols-[minmax(0,1fr)_336px] min-[1440px]:grid-cols-[264px_minmax(0,1fr)_316px]">
        {/* Mobile/Tablet Header + Discipline Selector (<1024px) AND Wide Desktop Left Rail (>=1440px) */}
        <aside className="lg:hidden min-[1440px]:flex min-[1440px]:flex-col min-[1440px]:justify-between min-[1440px]:border-r border-immersive-border px-5 py-6 sm:px-8 min-[1440px]:px-6 min-[1440px]:py-8 min-[1440px]:overflow-y-auto gap-6 order-1">
          <div className="space-y-5">
            <div className="space-y-2">
              <h1 className="font-editorial-serif text-[clamp(1.7rem,1.8vw+0.8rem,2.2rem)] leading-[1.1] tracking-[-0.02em] font-normal text-immersive-fg">
                Four research domains
              </h1>
              <p className="font-editorial-sans text-[14px] text-immersive-muted leading-[1.6] max-w-[46ch]">
                Interpretive computational sculptures corresponding to the domains documented on
                the CSJMU faculty register.
              </p>
            </div>

            <nav aria-label="Research Domain Exhibits">
              <ul className="grid grid-cols-1 md:grid-cols-2 min-[1440px]:grid-cols-1 border-y border-immersive-border divide-y md:divide-y-0 min-[1440px]:divide-y divide-immersive-border">
                {observatoryDomains.map((domain, idx) => {
                  const isSelected = domain.id === activeDomainId;
                  return (
                    <li
                      key={domain.id}
                      className={
                        idx >= 2 ? 'md:border-t md:border-immersive-border min-[1440px]:border-t-0' : ''
                      }
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectDomain(domain.id as ObservatoryDomainId)}
                        aria-pressed={isSelected}
                        className={`motion-surface w-full text-left flex items-baseline gap-3 min-h-[48px] py-3 px-3 border-l-2 ${
                          isSelected
                            ? 'border-scientific-highlight bg-immersive-surface text-immersive-fg'
                            : 'border-transparent text-immersive-muted hover:bg-immersive-surface hover:text-immersive-fg'
                        }`}
                      >
                        <span
                          className={`font-mono-archive text-[12px] tabular-nums shrink-0 ${
                            isSelected ? 'text-scientific-highlight' : 'text-immersive-muted'
                          }`}
                        >
                          {domain.number}
                        </span>
                        <span className="font-editorial-serif text-[18px] leading-snug font-normal">
                          {domain.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <p className="hidden min-[1440px]:block font-editorial-sans text-[12px] text-immersive-muted leading-[1.55]">
            Conceptual mathematical artwork, not experimental outputs or deployed faculty systems.
          </p>
        </aside>

        {/* Dominant Computational Sculpture Stage */}
        <section
          aria-label={`Interactive visual exhibit for ${activeDomain.title}`}
          className="relative bg-immersive-bg flex flex-col order-2 min-h-0 border-y lg:border-y-0 border-immersive-border"
        >
          <div className="relative w-full h-[300px] sm:h-[360px] md:h-[500px] lg:h-auto lg:flex-1 min-h-0 overflow-hidden">
            {!useFallback && (
              <div
                ref={containerRef}
                role="img"
                aria-label={`Interactive 3D exhibit for ${activeDomain.title}. ${EXHIBIT_CAPTIONS[activeDomainId]} Drag horizontally to rotate.`}
                className="absolute inset-0 w-full h-full"
                style={{
                  opacity: webglReady ? 1 : 0,
                  transition: reducedMotion
                    ? 'none'
                    : 'opacity 360ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            )}

            {/* Instant SSR / no-JS / non-WebGL bespoke SVG fallback */}
            {(!webglReady || useFallback) && (
              <div
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden={webglReady && !useFallback}
              >
                <ObservatorySvgFallback
                  domainId={activeDomainId}
                  title={activeDomain.title}
                />
              </div>
            )}
          </div>

          {/* Mobile & Tablet Inline Exhibition Controls (Visually coupled to stage) */}
          <div className="lg:hidden px-5 py-3 border-t border-immersive-border flex flex-wrap items-center justify-between gap-3">
            {!useFallback ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTogglePause}
                  aria-pressed={isPaused}
                  disabled={!webglReady}
                  className="motion-surface inline-flex items-center justify-center min-h-[44px] px-4 rounded-subtle border border-immersive-border bg-immersive-surface text-immersive-fg hover:border-scientific-highlight disabled:opacity-50 font-editorial-sans text-[13px] font-medium"
                >
                  {isPaused ? 'Resume motion' : 'Pause motion'}
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  disabled={!webglReady}
                  className="motion-surface inline-flex items-center justify-center min-h-[44px] px-3 font-editorial-sans text-[13px] text-immersive-muted hover:text-immersive-fg disabled:opacity-50"
                >
                  Reset view
                </button>
              </div>
            ) : (
              <span className="font-editorial-sans text-[12px] text-immersive-muted">
                Static schematic view
              </span>
            )}
            <span className="font-editorial-sans text-[12px] text-immersive-muted">
              {useFallback ? 'WebGL unavailable' : 'Drag to inspect'}
            </span>
          </div>
        </section>

        {/* Interpretive Editorial Reading Panel (Quieter monograph rhythm) */}
        <article
          aria-labelledby="exhibit-title"
          className="lg:border-l border-immersive-border px-5 py-7 sm:px-8 lg:px-6 xl:px-7 lg:py-8 lg:overflow-y-auto space-y-6 order-3"
        >
          <div className="max-w-[68ch] lg:max-w-none space-y-6">
            <header className="space-y-2.5 pb-5 border-b border-immersive-border">
              <p className="font-editorial-sans text-[13px] text-scientific-highlight">
                <span className="font-mono-archive tabular-nums mr-1.5">{activeDomain.number}</span>
                Exhibit
              </p>
              <h2
                id="exhibit-title"
                className="font-editorial-serif text-[30px] sm:text-[34px] leading-[1.1] tracking-[-0.015em] font-normal text-immersive-fg"
              >
                {activeDomain.title}
              </h2>
              <p className="font-editorial-sans text-[15px] text-immersive-muted leading-[1.5]">
                {activeDomain.tagline}
              </p>
            </header>

            <div className="space-y-4 font-editorial-sans text-[15px] leading-[1.66]">
              <p className="text-immersive-fg">{activeDomain.domainContext}</p>
              <p className="text-immersive-muted text-[14px] leading-[1.62]">
                {activeDomain.theoreticalCore}
              </p>
            </div>

            <div className="pt-5 border-t border-immersive-border space-y-2.5">
              <h3 className="font-editorial-sans text-[13px] font-medium text-immersive-muted">
                Core concepts
              </h3>
              <ul className="space-y-1.5 font-editorial-sans text-[14px] text-immersive-fg">
                {activeDomain.methods.map((method) => (
                  <li key={method} className="leading-[1.5]">
                    {method}
                  </li>
                ))}
              </ul>
            </div>

            <footer className="pt-5 border-t border-immersive-border space-y-3.5">
              <p className="font-editorial-sans text-[12px] text-immersive-muted leading-[1.58]">
                {EXHIBIT_CAPTIONS[activeDomainId]} General academic context — not a faculty
                research output or experimental dataset.
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <Link
                  href="/research"
                  className="motion-underline motion-surface inline-flex items-center min-h-[44px] lg:min-h-[34px] font-editorial-sans text-[13px] font-medium text-scientific-highlight"
                >
                  Research dossier
                </Link>
                <Link
                  href="/research#matrix"
                  className="motion-underline motion-surface inline-flex items-center min-h-[44px] lg:min-h-[34px] font-editorial-sans text-[13px] text-immersive-muted hover:text-immersive-fg"
                >
                  Analytical index
                </Link>
              </div>
            </footer>
          </div>
        </article>
      </div>

      {/* Desktop Lower Exhibition Rail (Controls & quiet attribution only) */}
      <footer className="hidden lg:flex h-14 shrink-0 border-t border-immersive-border px-6 xl:px-8 items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          {!useFallback ? (
            <>
              <button
                type="button"
                onClick={handleTogglePause}
                aria-pressed={isPaused}
                disabled={!webglReady}
                className="motion-surface inline-flex items-center justify-center min-h-[36px] px-3.5 rounded-subtle border border-immersive-border bg-immersive-surface text-immersive-fg hover:border-scientific-highlight disabled:opacity-50 font-editorial-sans text-[13px] font-medium"
              >
                {isPaused ? 'Resume motion' : 'Pause motion'}
              </button>
              <button
                type="button"
                onClick={handleResetView}
                disabled={!webglReady}
                className="motion-surface inline-flex items-center justify-center min-h-[36px] px-2.5 font-editorial-sans text-[13px] text-immersive-muted hover:text-immersive-fg disabled:opacity-50 underline-offset-4 hover:underline"
              >
                Reset view
              </button>
              <span className="font-editorial-sans text-[12px] text-immersive-muted pl-3 border-l border-immersive-border">
                {reducedMotion
                  ? 'Reduced motion active · drag to inspect'
                  : 'Drag to inspect · subtle pointer parallax'}
              </span>
            </>
          ) : (
            <span className="font-editorial-sans text-[12px] text-immersive-muted">
              WebGL unavailable · displaying architectural SVG schematics
            </span>
          )}
        </div>

        <p className="font-editorial-sans text-[12px] text-immersive-muted">
          Conceptual mathematical visualizations · UIET, CSJMU Kanpur
        </p>
      </footer>
    </div>
  );
};
