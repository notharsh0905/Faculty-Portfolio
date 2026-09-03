import React from 'react';
import Link from 'next/link';
import { conceptualDisciplinaryMap } from '@/content/research';

export const DisciplinaryMap: React.FC = () => {
  return (
    <div className="border border-paper-border bg-paper-surface/50 p-6 sm:p-10 mb-16 coord-mark coord-tl coord-tr">
      {/* Editorial Classification */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-paper-border pb-4 mb-8 gap-2">
        <div>
          <span className="font-mono-archive text-[10px] text-telemetry-cerulean uppercase tracking-[0.2em] font-semibold block mb-1">
            {conceptualDisciplinaryMap.label}
          </span>
          <h3 className="font-editorial-serif text-2xl sm:text-3xl text-charcoal-ink font-normal">
            {conceptualDisciplinaryMap.title}
          </h3>
        </div>
        <span className="font-mono-archive text-[10px] text-slate-500 uppercase tracking-wider">
          ACADEMIC TAXONOMY SCHEMA
        </span>
      </div>

      <p className="font-editorial-sans text-xs sm:text-sm text-charcoal-muted leading-relaxed max-w-3xl mb-8">
        {conceptualDisciplinaryMap.description}
      </p>

      {/* Visual Containment Flow & Algorithmic Substrate Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left 3 Containment Layers (AI -> ML -> DL) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="border border-paper-border bg-paper-base p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono-archive text-[10px] text-slate-500 uppercase tracking-widest">
                LEVEL 01 // OVERARCHING PARADIGM
              </span>
              <Link
                href="/observatory?domain=artificial-intelligence"
                className="font-mono-archive text-[10px] text-telemetry-cerulean hover:underline uppercase tracking-wider"
              >
                Explore Spatial Domain →
              </Link>
            </div>
            <div className="font-editorial-serif text-xl sm:text-2xl text-charcoal-ink font-medium">
              Artificial Intelligence
            </div>
            <p className="font-editorial-sans text-xs text-charcoal-muted">
              Broader computational discipline governing synthetic perception, heuristic state-space
              search, and autonomous agent coordination.
            </p>
          </div>

          <div className="ml-4 sm:ml-8 border-l-2 border-telemetry-cerulean/60 pl-4 sm:pl-6 space-y-4">
            <div className="border border-paper-border bg-paper-base p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono-archive text-[10px] text-slate-500 uppercase tracking-widest">
                  LEVEL 02 // INDUCTIVE LEARNING ENGINE
                </span>
                <Link
                  href="/observatory?domain=machine-learning"
                  className="font-mono-archive text-[10px] text-telemetry-cerulean hover:underline uppercase tracking-wider"
                >
                  Explore Spatial Domain →
                </Link>
              </div>
              <div className="font-editorial-serif text-xl sm:text-2xl text-charcoal-ink font-medium">
                Machine Learning
              </div>
              <p className="font-editorial-sans text-xs text-charcoal-muted">
                Mathematical learning theory, statistical inference, empirical risk minimization, and
                automated predictive classification under uncertainty.
              </p>
            </div>

            <div className="ml-4 sm:ml-8 border-l-2 border-sky-400 pl-4 sm:pl-6">
              <div className="border border-paper-border bg-paper-base p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-archive text-[10px] text-slate-500 uppercase tracking-widest">
                    LEVEL 03 // REPRESENTATIONAL CORE
                  </span>
                  <Link
                    href="/observatory?domain=deep-learning"
                    className="font-mono-archive text-[10px] text-telemetry-cerulean hover:underline uppercase tracking-wider"
                  >
                    Explore Spatial Domain →
                  </Link>
                </div>
                <div className="font-editorial-serif text-xl sm:text-2xl text-charcoal-ink font-medium">
                  Deep Learning
                </div>
                <p className="font-editorial-sans text-xs text-charcoal-muted">
                  Multi-layer artificial neural architectures learning non-linear hierarchical
                  representations directly from raw high-dimensional sensory tensors.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Pillar: Foundational Substrate (Data Structures & Algorithms) */}
        <div className="lg:col-span-4 border border-paper-border bg-paper-base p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <span className="font-mono-archive text-[10px] text-telemetry-cerulean uppercase tracking-widest font-semibold block">
              FOUNDATIONAL COMPUTATIONAL SUBSTRATE
            </span>
            <div className="font-editorial-serif text-2xl text-charcoal-ink font-normal">
              Data Structures &amp; Algorithms
            </div>
            <p className="font-editorial-sans text-xs text-charcoal-muted leading-relaxed font-light">
              Underlying theoretical core providing asymptotic complexity bounds, spatial indexing,
              tree hierarchies, and memory layout optimization supporting all artificial intelligence
              and statistical learning pipelines.
            </p>
          </div>

          <div className="pt-4 border-t border-paper-border space-y-3">
            <div className="font-mono-archive text-[10px] text-slate-500 uppercase">
              STATUS: UNIVERSITY-DOCUMENTED INTEREST
            </div>
            <Link
              href="/observatory?domain=data-structures-algorithms"
              className="inline-flex items-center gap-1.5 font-mono-archive text-xs text-telemetry-cerulean hover:underline uppercase tracking-wider font-semibold"
            >
              <span>View In Observatory</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
