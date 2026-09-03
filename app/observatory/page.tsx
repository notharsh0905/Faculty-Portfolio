import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Research Observatory [Phase 2 Reserved] — Gayatri Rajpoot',
  description:
    'Reserved architectural space for the upcoming interactive Research Observatory environment.',
};

export default function ObservatoryPage() {
  return (
    <div className="bg-[#0a0e13] text-white min-h-[85vh] flex items-center justify-center py-20 px-6 sm:px-10 relative overflow-hidden">
      {/* Background Architectural Grid Lines */}
      <div
        className="absolute inset-0 pointer-events-none max-w-7xl mx-auto px-6 sm:px-10"
        aria-hidden="true"
      >
        <div className="h-full w-full border-x border-slate-800/40 relative">
          <span className="absolute top-8 left-4 font-mono-archive text-[10px] tracking-widest text-slate-500 uppercase">
            RESERVED MODULE // RESEARCH OBSERVATORY V2
          </span>
          <span className="absolute bottom-8 right-4 font-mono-archive text-[10px] tracking-widest text-slate-500 uppercase">
            ARCHITECTURAL TARGET // NEXT-GEN COMPUTATIONAL LAB
          </span>
        </div>
      </div>

      <div className="relative z-10 max-w-2xl text-center space-y-8 border border-grid-dark bg-obsidian-surface/90 p-8 sm:p-12 coord-mark coord-tl coord-tr coord-bl coord-br shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 font-mono-archive text-xs uppercase tracking-widest text-sky-400 bg-sky-950/40 border border-sky-800/60">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>
          PHASE 2 ARCHITECTURAL ENCLAVE
        </div>

        <h1 className="font-editorial-serif text-4xl sm:text-5xl font-normal tracking-tight text-white">
          Interactive Research Observatory
        </h1>

        <div className="space-y-4 font-editorial-sans text-slate-300 text-sm sm:text-base leading-relaxed font-light">
          <p>
            This route is reserved for the upcoming interactive 3D research visualization
            environment. In subsequent development phases, this workspace will house direct
            computational simulations and spatial telemetry exploration interfaces.
          </p>
          <p className="font-mono-archive text-xs text-slate-400 border-t border-grid-dark pt-4">
            STATUS: RESERVED SPECIFICATION · NO FABRICATED METRICS OR SIMULATED ASSETS IN ADVANCE OF PHASE 2
          </p>
        </div>

        <div className="pt-4 flex flex-wrap justify-center gap-4 font-mono-archive text-xs uppercase tracking-wider">
          <Link
            href="/"
            className="px-5 py-3 bg-telemetry-cerulean text-white hover:bg-sky-600 transition-colors font-medium"
          >
            ← Return to Faculty Overview
          </Link>
          <Link
            href="/research"
            className="px-5 py-3 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
          >
            Examine Research Continuum
          </Link>
        </div>
      </div>
    </div>
  );
}
