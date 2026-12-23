'use client';

import React, { useEffect, useRef } from 'react';

export type RevealVariant = 'up' | 'image' | 'rule' | 'fade';

type RevealTag =
  | 'div'
  | 'section'
  | 'article'
  | 'aside'
  | 'figure'
  | 'header'
  | 'li'
  | 'span';

export interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  as?: RevealTag;
  variant?: RevealVariant;
  /** Optional bounded stagger delay in milliseconds (clamped to 0–240ms). */
  delayMs?: number;
  /** Play the entrance once (default) or replay when re-entering the viewport. */
  once?: boolean;
  /** Intersection threshold (0–1). Defaults to 0.08. */
  threshold?: number;
  /** Root margin passed to IntersectionObserver. */
  rootMargin?: string;
}

const MAX_STAGGER_MS = 240;

/**
 * Progressive-enhancement scroll reveal wrapper.
 *
 * - Renders visibly during SSR, when JS is disabled, or if hydration fails.
 * - Uses native IntersectionObserver with direct DOM attribute updates (no React state churn).
 * - Respects `prefers-reduced-motion: reduce`.
 * - Never hides elements already in/above the viewport or containing keyboard focus.
 * - Zero layout shift: transitions operate strictly on opacity, transform, and clip-path.
 */
export function Reveal({
  children,
  as = 'div',
  variant = 'up',
  delayMs = 0,
  once = true,
  threshold = 0.08,
  rootMargin = '0px 0px -24px 0px',
  className = '',
  style,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const clampedDelay = Math.min(MAX_STAGGER_MS, Math.max(0, Math.round(delayMs)));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Bail out immediately if reduced motion is preferred or IntersectionObserver is unavailable.
    const reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery?.matches || typeof IntersectionObserver === 'undefined') {
      el.removeAttribute('data-reveal');
      return;
    }

    // Never hide content that is already visible, scrolled past (e.g., anchor jump), or focused.
    const rect = el.getBoundingClientRect();
    const isBelowFold = rect.top > window.innerHeight * 0.98;
    const containsFocus =
      document.activeElement !== null && el.contains(document.activeElement);

    if (!isBelowFold || containsFocus) {
      el.setAttribute('data-reveal', 'visible');
      return;
    }

    // Arm hidden state strictly for below-the-fold elements after hydration.
    el.setAttribute('data-reveal', 'hidden');

    let revealed = false;

    const show = (immediate = false) => {
      if (immediate) {
        el.style.setProperty('--reveal-delay', '0ms');
      }
      el.setAttribute('data-reveal', 'visible');
      revealed = true;
    };

    const handleFocusIn = () => {
      if (!revealed) {
        show(true);
        if (once) {
          observer.disconnect();
        }
      }
    };

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        show(true);
        observer.disconnect();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const passedAbove = entry.boundingClientRect.top < window.innerHeight;
          if (entry.isIntersecting || passedAbove) {
            show(false);
            if (once) {
              observer.disconnect();
              el.removeEventListener('focusin', handleFocusIn);
            }
          } else if (!once && entry.boundingClientRect.top > window.innerHeight) {
            revealed = false;
            el.setAttribute('data-reveal', 'hidden');
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    el.addEventListener('focusin', handleFocusIn);
    reducedMotionQuery?.addEventListener?.('change', handleReducedMotionChange);

    return () => {
      observer.disconnect();
      el.removeEventListener('focusin', handleFocusIn);
      reducedMotionQuery?.removeEventListener?.('change', handleReducedMotionChange);
    };
  }, [once, threshold, rootMargin]);

  const combinedStyle = {
    ...(style ?? {}),
    '--reveal-delay': `${clampedDelay}ms`,
  } as React.CSSProperties;

  const mergedClassName = className ? `reveal-item ${className}` : 'reveal-item';

  const setRef = (node: HTMLElement | null) => {
    ref.current = node;
  };

  return React.createElement(
    as,
    {
      ...rest,
      ref: setRef,
      'data-reveal-variant': variant,
      className: mergedClassName,
      style: combinedStyle,
    },
    children
  );
}

export default Reveal;
