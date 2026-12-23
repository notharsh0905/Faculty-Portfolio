import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Publications } from '@/components/academic/Publications';
import { Credentials } from '@/components/academic/Credentials';
import { ScholarlyArchive } from '@/components/archive/ScholarlyArchive';

export const metadata: Metadata = {
  title: 'Publications, Awards & Archive — Gayatri Rajpoot',
  description:
    'Verified journal publication (IJDDT, Scopus Q3), ICICCC-2026 conference presentation, TCS APEX Faculty Forward recognition, SVNIT Generative & Agentic AI FDP, and GI Ventures/NVIDIA Partner AI & ML certification.',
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
            <span>Publications &amp; Archive</span>
          </div>
          <h1 className="font-editorial-serif text-4xl sm:text-6xl font-light tracking-tight">
            Publications, Credentials &amp; Scholarly Archive
          </h1>
          <p className="font-editorial-sans text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-light">
            Verified journal publication, conference presentation, faculty awards, FDPs, and
            technical certifications with inspectable primary certificate records.
          </p>
        </div>
      </div>

      <Publications />
      <Credentials />
      <ScholarlyArchive />
    </div>
  );
}
