import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ResearchInterests } from '@/components/research/ResearchInterests';
import { ResearchMatrix } from '@/components/research/ResearchMatrix';
import { ResearchChapters } from '@/components/research/ResearchChapters';
import { Methodology } from '@/components/research/Methodology';

export const metadata: Metadata = {
  title: 'Research Continuum & Explorations — Gayatri Rajpoot',
  description:
    'Documented faculty research interests in Deep Learning, Machine Learning, AI, Data Structures & Algorithms, alongside portfolio research explorations at CSJM University, Kanpur.',
};

export default function ResearchPage() {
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
            <span>Research Continuum</span>
          </div>
          <h1 className="font-editorial-serif text-4xl sm:text-6xl font-light tracking-tight">
            Research Interests &amp; Conceptual Explorations
          </h1>
          <p className="font-editorial-sans text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-light">
            Comprehensive presentation of verified faculty research domains under CSJM University,
            complemented by structured portfolio problem formulations.
          </p>
        </div>
      </div>

      <ResearchInterests />
      <ResearchMatrix />
      <ResearchChapters />
      <Methodology />
    </div>
  );
}
