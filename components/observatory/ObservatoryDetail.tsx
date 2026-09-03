import React, { useEffect, useRef } from 'react';
import { ObservatoryDomainNode } from '@/content/observatory';

interface ObservatoryDetailProps {
  domain: ObservatoryDomainNode;
  onClose: () => void;
}

export const ObservatoryDetail: React.FC<ObservatoryDetailProps> = ({
  domain,
  onClose,
}) => {
  const returnBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    returnBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="absolute right-4 sm:right-8 top-20 bottom-20 z-30 w-full max-w-md bg-obsidian-surface/95 backdrop-blur-xl border border-grid-dark coord-mark coord-tl coord-tr coord-bl coord-br p-6 sm:p-8 flex flex-col justify-between shadow-2xl overflow-y-auto animate-fade-in"
      role="region"
      aria-label={`${domain.title} detailed information`}
    >
      <div className="space-y-6">
        {/* Header Classification */}
        <div className="flex items-center justify-between border-b border-grid-dark pb-3">
          <span className="font-mono-archive text-xs text-telemetry-cyan font-semibold">
            DOMAIN // {domain.number}
          </span>
          <span className="font-mono-archive text-[10px] text-emerald-400 bg-emerald-950/50 border border-emerald-800/60 px-2 py-0.5 font-medium">
            {domain.status}
          </span>
        </div>

        {/* Monumental Domain Title */}
        <div className="space-y-2">
          <h2 className="font-editorial-serif text-3xl sm:text-4xl text-white font-normal leading-tight">
            {domain.title}
          </h2>
          <div className="font-mono-archive text-[11px] text-slate-400 uppercase tracking-wider">
            UNIVERSITY-DOCUMENTED RESEARCH INTEREST
          </div>
        </div>

        {/* Academic Disciplinary Context */}
        <div className="space-y-2">
          <div className="font-mono-archive text-[10px] text-telemetry-cyan uppercase tracking-widest font-semibold">
            DISCIPLINARY CONTEXT
          </div>
          <p className="font-editorial-sans text-sm text-slate-200 leading-relaxed font-light">
            {domain.domainContext}
          </p>
        </div>

        {/* Theoretical Core Foundations */}
        <div className="space-y-2 pt-3 border-t border-grid-dark">
          <div className="font-mono-archive text-[10px] text-telemetry-cyan uppercase tracking-widest font-semibold">
            THEORETICAL FOUNDATIONS
          </div>
          <p className="font-editorial-sans text-xs text-slate-300 leading-relaxed font-light">
            {domain.theoreticalCore}
          </p>
        </div>

        {/* Core Methodology Tags */}
        <div className="space-y-2 pt-3 border-t border-grid-dark">
          <div className="font-mono-archive text-[10px] text-telemetry-cyan uppercase tracking-widest font-semibold">
            PRIMARY INVESTIGATION VECTORS
          </div>
          <div className="flex flex-wrap gap-1.5 font-mono-archive text-[11px]">
            {domain.methods.map((method) => (
              <span
                key={method}
                className="px-2 py-1 bg-obsidian-elevated border border-slate-700/80 text-slate-300"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        {/* Transparent Compliance Ledger Note */}
        <div className="p-3 border border-slate-800 bg-obsidian-base/60 text-[10px] font-mono-archive text-slate-500 leading-relaxed">
          ACADEMIC INTEGRITY NOTICE: Visualized attributes represent foundational knowledge models.
          No specific grants, patents, or publications are inferred without university registry verification.
        </div>
      </div>

      {/* Return Control */}
      <div className="pt-6 border-t border-grid-dark">
        <button
          ref={returnBtnRef}
          type="button"
          onClick={onClose}
          className="w-full py-3 bg-telemetry-cerulean text-white hover:bg-sky-600 font-mono-archive text-xs uppercase tracking-widest font-semibold transition-colors flex items-center justify-center gap-2"
        >
          <span>[ RETURN TO OBSERVATORY ]</span>
          <span className="text-[10px] opacity-75">(ESC)</span>
        </button>
      </div>
    </div>
  );
};
