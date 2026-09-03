import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ScholarlyArchive } from '@/components/archive/ScholarlyArchive';

export const metadata: Metadata = {
  title: 'Scholarly Archive & Publications Ledger — Gayatri Rajpoot',
  description:
    'Archival ledger and institutional publication verification registry for Gayatri Rajpoot at CSJM University, Kanpur.',
};

export default function ArchivePage() {
  return (
    <div className="bg-paper-base text-charcoal-ink min-h-screen">
      {/* Route Header Banner */}
      <div className="bg-[#0a0e13] text-white border-b border-grid-dark py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-4">
          <div className="flex items-center gap-2 font-mono-archive text-xs text-telemetry-cyan uppercase tracking-widest">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Scholarly Archive</span>
          </div>
          <h1 className="font-editorial-serif text-4xl sm:text-6xl font-light tracking-tight">
            Bibliographic Archive &amp; Publications Ledger
          </h1>
          <p className="font-editorial-sans text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-light">
            Formal institutional catalog schema. Individual publication metadata records are maintained
            in compliance with university verification protocols.
          </p>
        </div>
      </div>

      <ScholarlyArchive />
    </div>
  );
}
