import React from 'react';
import { facultyData } from '@/content/faculty';

interface ObservatoryIntroProps {
  onEnter: () => void;
}

export const ObservatoryIntro: React.FC<ObservatoryIntroProps> = ({ onEnter }) => {
  return (
    <div
      className="absolute inset-0 z-40 bg-obsidian-base/90 backdrop-blur-md flex items-center justify-center p-6 sm:p-10 transition-opacity duration-700"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to the Research Observatory"
    >
      <div className="max-w-xl w-full border border-grid-dark bg-obsidian-surface/95 p-8 sm:p-12 coord-mark coord-tl coord-tr coord-bl coord-br shadow-2xl space-y-8 text-center">
        {/* Institutional Monospace Label */}
        <div className="inline-flex items-center gap-2 px-3 py-1 font-mono-archive text-[10px] sm:text-xs uppercase tracking-[0.25em] text-telemetry-cyan bg-sky-950/40 border border-sky-800/60">
          <span className="w-1.5 h-1.5 rounded-full bg-telemetry-cyan animate-pulse"></span>
          SPATIAL KNOWLEDGE ENVIRONMENT
        </div>

        {/* Monumental Academic Title */}
        <div className="space-y-3">
          <h1 className="font-editorial-serif text-4xl sm:text-5xl text-white font-normal tracking-tight">
            Research Observatory
          </h1>
          <p className="font-editorial-sans text-sm sm:text-base text-slate-300 font-light leading-relaxed">
            A spatial index and interactive 3D representation of documented university research
            interests for {facultyData.name}, {facultyData.qualification}, {facultyData.designation},{' '}
            {facultyData.constituentUnit}.
          </p>
        </div>

        {/* Interface Metadata Tally */}
        <div className="grid grid-cols-3 gap-3 border-y border-grid-dark py-4 font-mono-archive text-xs">
          <div className="space-y-1">
            <div className="text-xl sm:text-2xl text-white font-editorial-serif">04</div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">DOMAINS</div>
          </div>
          <div className="space-y-1 border-x border-grid-dark">
            <div className="text-xl sm:text-2xl text-white font-editorial-serif">01</div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">FACULTY</div>
          </div>
          <div className="space-y-1">
            <div className="text-xl sm:text-2xl text-white font-editorial-serif">01</div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">SOURCE</div>
          </div>
        </div>

        {/* Disciplinary Integrity Statement */}
        <p className="font-mono-archive text-[11px] text-slate-500 leading-relaxed">
          TAXONOMY NOTE: Visualized nodes correspond strictly to documented research interests in
          the official university register. They do not denote publication counts, grants, or measured
          accuracy results.
        </p>

        {/* Enter Action Button */}
        <div>
          <button
            type="button"
            onClick={onEnter}
            className="w-full sm:w-auto px-8 py-3.5 bg-telemetry-cerulean text-white hover:bg-sky-600 font-mono-archive text-xs uppercase tracking-[0.2em] font-semibold transition-all transform hover:scale-[1.02] shadow-lg shadow-sky-950/50"
            autoFocus
          >
            [ ENTER OBSERVATORY ]
          </button>
        </div>
      </div>
    </div>
  );
};
