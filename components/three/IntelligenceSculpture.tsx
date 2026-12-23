'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SculptureFallback } from './SculptureFallback';
import type { SculptureController } from './sculpture/scene';

type IdleCallbackHandle = number;
type WindowWithIdle = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout?: number }
  ) => IdleCallbackHandle;
  cancelIdleCallback?: (handle: IdleCallbackHandle) => void;
};

const STAGE_VISIBILITY_THRESHOLD = 0.1;

function isStageSufficientlyVisible(el: HTMLElement | null): boolean {
  if (!el) return false;
  const rect = el.getBoundingClientRect();
  if (rect.height <= 0 || rect.width <= 0) return false;
  const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
  if (visibleHeight <= 0) return false;
  return visibleHeight / rect.height >= STAGE_VISIBILITY_THRESHOLD;
}

/**
 * Deferred initialization state machine (Pass 2E.2C Rank 1):
 *  A. Renders static SVG SculptureFallback immediately (zero blank frame / spinner).
 *  B. IntersectionObserver (rootMargin '0px', threshold 0.1) detects genuine visibility
 *     on the actual sculpture stage — never its heading or an offscreen pre-fetch band.
 *  C. Schedules dynamic Three.js import during idle time (1200ms bound, 450ms fallback),
 *     re-checking visibility immediately before importing.
 *  D. Deliberate stage interaction (pointerdown / touchstart / control focus) bypasses
 *     automatic visibility scheduling.
 *  E. Keeps SVG fallback visible until WebGL reports its first rendered frame.
 */
export const IntelligenceSculpture: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SculptureController | null>(null);
  const initStartedRef = useRef(false);
  const disposedRef = useRef(false);
  const idleHandleRef = useRef<IdleCallbackHandle | null>(null);
  const timeoutHandleRef = useRef<number | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const reducedMotionRef = useRef(false);
  const fallbackRef = useRef(false);
  const generationRef = useRef(0);

  const [webglReady, setWebglReady] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const clearScheduledInit = useCallback(() => {
    const win = window as WindowWithIdle;
    if (idleHandleRef.current !== null) {
      win.cancelIdleCallback?.(idleHandleRef.current);
      idleHandleRef.current = null;
    }
    if (timeoutHandleRef.current !== null) {
      window.clearTimeout(timeoutHandleRef.current);
      timeoutHandleRef.current = null;
    }
  }, []);

  const startInitialization = useCallback(() => {
    if (initStartedRef.current || disposedRef.current || fallbackRef.current) return;
    if (controllerRef.current || !containerRef.current) return;

    initStartedRef.current = true;
    clearScheduledInit();
    observerRef.current?.disconnect();
    observerRef.current = null;

    const mountGeneration = generationRef.current;

    // Lightweight WebGL probe before downloading Three.js chunks
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) {
        fallbackRef.current = true;
        if (!disposedRef.current && mountGeneration === generationRef.current) {
          setUseFallback(true);
        }
        return;
      }
    } catch {
      fallbackRef.current = true;
      if (!disposedRef.current && mountGeneration === generationRef.current) {
        setUseFallback(true);
      }
      return;
    }

    import('./sculpture/scene')
      .then(({ mountIntelligenceSculpture }) => {
        // Strict Mode & rapid-navigation guard: ignore stale imports from earlier lifecycles
        if (
          disposedRef.current ||
          mountGeneration !== generationRef.current ||
          controllerRef.current ||
          !containerRef.current
        ) {
          return;
        }
        const controller = mountIntelligenceSculpture({
          container: containerRef.current,
          initialReducedMotion: reducedMotionRef.current,
          onContextLost: () => {
            if (!disposedRef.current && mountGeneration === generationRef.current) {
              fallbackRef.current = true;
              setWebglReady(false);
              setUseFallback(true);
            }
          },
          onReady: () => {
            if (!disposedRef.current && mountGeneration === generationRef.current) {
              setWebglReady(true);
            }
          },
        });
        controllerRef.current = controller;
      })
      .catch(() => {
        if (!disposedRef.current && mountGeneration === generationRef.current) {
          fallbackRef.current = true;
          setUseFallback(true);
        }
      });
  }, [clearScheduledInit]);

  const scheduleInitialization = useCallback(() => {
    if (initStartedRef.current || disposedRef.current) return;
    if (idleHandleRef.current !== null || timeoutHandleRef.current !== null) return;

    const runIfStillVisible = () => {
      if (initStartedRef.current || disposedRef.current) return;
      if (!isStageSufficientlyVisible(stageRef.current)) return;
      startInitialization();
    };

    const win = window as WindowWithIdle;
    if (typeof win.requestIdleCallback === 'function') {
      idleHandleRef.current = win.requestIdleCallback(
        () => {
          idleHandleRef.current = null;
          runIfStillVisible();
        },
        { timeout: 1200 }
      );
    } else {
      timeoutHandleRef.current = window.setTimeout(() => {
        timeoutHandleRef.current = null;
        runIfStillVisible();
      }, 450);
    }
  }, [startInitialization]);

  useEffect(() => {
    generationRef.current += 1;
    disposedRef.current = false;
    initStartedRef.current = false;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersReduced = motionQuery.matches;
    reducedMotionRef.current = prefersReduced;
    setReducedMotion(prefersReduced);
    setIsPaused(prefersReduced);

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      setReducedMotion(e.matches);
      if (e.matches) {
        setIsPaused(true);
        controllerRef.current?.setPaused(true);
      }
    };
    motionQuery.addEventListener('change', onMotionChange);

    const stageEl = stageRef.current;
    if (stageEl) {
      if (typeof IntersectionObserver !== 'undefined') {
        const observer = new IntersectionObserver(
          (entries) => {
            const meetsVisibility = entries.some(
              (entry) =>
                entry.isIntersecting &&
                entry.intersectionRatio >= STAGE_VISIBILITY_THRESHOLD
            );
            if (meetsVisibility) {
              scheduleInitialization();
            } else if (!initStartedRef.current) {
              // Cancel pending idle/timeout work if stage leaves the viewport before loading
              clearScheduledInit();
            }
          },
          { root: null, rootMargin: '0px', threshold: STAGE_VISIBILITY_THRESHOLD }
        );
        observer.observe(stageEl);
        observerRef.current = observer;
      } else {
        scheduleInitialization();
      }
    }

    return () => {
      generationRef.current += 1;
      disposedRef.current = true;
      clearScheduledInit();
      observerRef.current?.disconnect();
      observerRef.current = null;
      motionQuery.removeEventListener('change', onMotionChange);
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
  }, [clearScheduledInit, scheduleInitialization]);

  const handleTogglePause = () => {
    const next = !isPaused;
    setIsPaused(next);
    controllerRef.current?.setPaused(next);
  };

  const handleResetView = () => {
    controllerRef.current?.resetView();
  };

  return (
    <section
      id="geometry"
      aria-labelledby="sculpture-heading"
      className="bg-surface-secondary text-ink-primary border-b border-border-structural overflow-x-clip"
    >
      {/* Top Exhibition Marginalia (Non-overlapping) */}
      <div className="editorial-container pt-6 sm:pt-7 lg:pt-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="type-meta-supporting text-accent-primary tracking-[0.04em]">
              Figure 01 — Conceptual study
            </p>
            <h2
              id="sculpture-heading"
              className="type-compact font-normal text-ink-primary"
            >
              The geometry of intelligence
            </h2>
          </div>

          {!useFallback && (
            <div
              className="flex flex-wrap items-center gap-2 sm:gap-3"
              onFocus={startInitialization}
            >
              <button
                type="button"
                onClick={handleTogglePause}
                aria-pressed={isPaused}
                disabled={!webglReady}
                className="motion-surface inline-flex items-center justify-center min-h-[44px] px-4 rounded-subtle border border-border-structural bg-bg-primary text-ink-primary hover:border-accent-primary hover:text-accent-primary disabled:opacity-50 font-editorial-sans text-[13px] font-medium"
              >
                {isPaused ? 'Resume motion' : 'Pause motion'}
              </button>
              <button
                type="button"
                onClick={handleResetView}
                disabled={!webglReady}
                className="motion-surface inline-flex items-center justify-center min-h-[44px] px-3 font-editorial-sans text-[13px] text-ink-muted hover:text-ink-primary disabled:opacity-50 underline-offset-4 hover:underline"
              >
                Reset view
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Panoramic Full-Width Integrated Gallery Stage (Zero border, never fixed) */}
      <div
        ref={stageRef}
        onPointerDown={startInitialization}
        onTouchStart={startInitialization}
        className="relative w-full h-[290px] sm:h-[340px] md:h-[390px] lg:h-[460px] xl:h-[500px] overflow-hidden bg-surface-secondary"
      >
        {!useFallback && (
          <div
            ref={containerRef}
            role="img"
            aria-label="Interactive 3D mathematical sculpture composed of a continuous twisted graphite-titanium ribbon, fine outer helical filaments, and an inner Research Blue harmonic spine. Drag horizontally to rotate."
            className="absolute inset-0 w-full h-full"
            style={{
              opacity: webglReady ? 1 : 0,
              transition: reducedMotion
                ? 'none'
                : 'opacity 320ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        )}

        {/* Instant static SVG mathematical fallback (SSR, no-JS, no-WebGL, or before first frame) */}
        {(!webglReady || useFallback) && (
          <div
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden={webglReady && !useFallback}
          >
            <SculptureFallback />
          </div>
        )}
      </div>

      {/* Bottom Exhibition Marginalia & Provenance Note */}
      <div className="editorial-container pb-6 sm:pb-7 lg:pb-8">
        <div className="pt-4 border-t border-border-structural flex flex-col lg:flex-row lg:items-baseline justify-between gap-4">
          <p className="font-editorial-sans text-[13px] sm:text-[14px] text-ink-secondary leading-[1.6] max-w-[66ch]">
            A procedural harmonic ribbon swept along parallel-transport frames with an anodized
            inner spine. Conceptual mathematical artwork created for this monograph — it does not
            represent a trained model, experimental output, or faculty research finding.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 shrink-0">
            {!useFallback && (
              <span className="font-editorial-sans text-[12px] text-ink-muted">
                {reducedMotion
                  ? 'Reduced motion · drag to inspect'
                  : 'Drag to inspect · pointer parallax'}
              </span>
            )}
            <Link
              href="/observatory"
              className="motion-underline motion-surface inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-0 font-editorial-sans text-[13px] font-medium text-accent-primary hover:text-accent-hover"
            >
              <span>Open Observatory</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
