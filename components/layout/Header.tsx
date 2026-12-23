'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full bg-obsidian-base/95 backdrop-blur-md border-b border-grid-dark/80 transition-colors"
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand / Academic Monograph Persona */}
        <Link
          href="/"
          className="group flex items-baseline gap-3 focus:outline-none"
        >
          <span className="font-editorial-serif text-xl sm:text-2xl tracking-tight text-white font-normal group-hover:text-telemetry-cyan transition-colors">
            Gayatri Rajpoot
          </span>
          <span className="font-mono-archive text-[11px] text-sky-400 font-medium">
            M.Tech
          </span>
          <span className="hidden md:inline-block font-mono-archive text-[11px] tracking-widest text-slate-400 uppercase">
            UIET · CSJM University, Kanpur
          </span>
        </Link>

        {/* Academic Monograph Index Links */}
        <nav
          className="hidden lg:flex items-center gap-5 xl:gap-6 font-mono-archive text-[11px] uppercase tracking-widest text-slate-400"
          aria-label="Monograph Index Navigation"
        >
          <Link className="hover:text-telemetry-cyan transition-colors" href="/#profile">
            Profile
          </Link>
          <Link className="hover:text-telemetry-cyan transition-colors" href="/#publications">
            Publications
          </Link>
          <Link className="hover:text-telemetry-cyan transition-colors" href="/#credentials">
            Awards
          </Link>
          <Link className="hover:text-telemetry-cyan transition-colors" href="/research">
            Research
          </Link>
          <Link className="hover:text-telemetry-cyan transition-colors" href="/teaching">
            Pedagogy
          </Link>
          <Link className="hover:text-telemetry-cyan transition-colors" href="/archive">
            Archive
          </Link>
          <Link
            className="hover:text-white text-telemetry-cyan font-medium transition-colors"
            href="/observatory"
          >
            Observatory
          </Link>
          <Link
            className="text-white hover:text-telemetry-cyan border-b border-telemetry-cerulean pb-0.5 transition-colors"
            href="/#contact"
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-400 hover:text-white focus:outline-none focus:ring-1 focus:ring-telemetry-cyan"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Editorial Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-b border-grid-dark bg-obsidian-surface/98 backdrop-blur-xl px-6 py-8"
        >
          <div className="font-mono-archive text-[10px] uppercase tracking-[0.25em] text-telemetry-cyan mb-4">
            Academic Monograph Index
          </div>
          <nav className="flex flex-col space-y-3 font-mono-archive text-xs uppercase tracking-widest text-slate-300">
            <Link
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 border-b border-grid-dark/60 hover:text-telemetry-cyan transition-colors"
              href="/"
            >
              01 // Monograph Index
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 border-b border-grid-dark/60 hover:text-telemetry-cyan transition-colors"
              href="/#profile"
            >
              02 // Faculty Profile
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 border-b border-grid-dark/60 hover:text-telemetry-cyan transition-colors"
              href="/#publications"
            >
              03 // Publications &amp; Conferences
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 border-b border-grid-dark/60 hover:text-telemetry-cyan transition-colors"
              href="/#credentials"
            >
              04 // Awards, FDPs &amp; Certifications
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 border-b border-grid-dark/60 hover:text-telemetry-cyan transition-colors"
              href="/research"
            >
              05 // Research Continuum
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 border-b border-grid-dark/60 hover:text-telemetry-cyan transition-colors"
              href="/teaching"
            >
              06 // Pedagogy &amp; Syllabus
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 border-b border-grid-dark/60 hover:text-telemetry-cyan transition-colors"
              href="/archive"
            >
              07 // Scholarly Archive
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 border-b border-grid-dark/60 text-telemetry-cyan font-semibold hover:text-white transition-colors"
              href="/observatory"
            >
              08 // Research Observatory (3D) →
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-telemetry-cyan font-semibold hover:text-white transition-colors"
              href="/#contact"
            >
              09 // Institutional Correspondence →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
