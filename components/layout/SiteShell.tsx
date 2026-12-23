'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

interface SiteShellProps {
  children: React.ReactNode;
}

/**
 * Route-aware application shell.
 *
 * Isolates `/observatory` into its own dedicated immersive exhibition shell
 * (zero double navigation, zero trailing global footer) while preserving the
 * exact Header / main / Footer layout across `/`, `/research`, `/teaching`,
 * and `/archive`.
 */
export const SiteShell: React.FC<SiteShellProps> = ({ children }) => {
  const pathname = usePathname() || '/';
  const isObservatory = pathname.startsWith('/observatory');

  if (isObservatory) {
    return (
      <>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-subtle focus:bg-scientific-highlight focus:text-immersive-bg focus:font-editorial-sans focus:text-meta focus:font-semibold"
        >
          Skip to Research Observatory
        </a>
        <main id="main-content">{children}</main>
      </>
    );
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-subtle focus:bg-accent-primary focus:text-white focus:font-editorial-sans focus:text-meta focus:font-semibold focus:shadow-lg"
      >
        Skip to main academic content
      </a>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
};
