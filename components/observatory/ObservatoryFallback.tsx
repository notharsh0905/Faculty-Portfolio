import React from 'react';
import Link from 'next/link';
import { observatoryDomains } from '@/content/observatory';
import { facultyData } from '@/content/faculty';

export const ObservatoryFallback: React.FC = () => {
  return (
    <div className="min-h-screen bg-obsidian-base text-white py-16 px-6 sm:px-10 flex flex-col justify-between">
      <div className="max-w-5xl mx-auto w-full space-y-10">
        {/* Header Notice */}
        <div className="border-b border-grid-dark pb-6 space-y-2">
          <div className="font-mono-archive text-xs text-amber-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            WEBGL VISUALIZATION COMPATIBILITY FALLBACK
          </div>
          <h1 className="font-editorial-serif text-4xl sm:text-5xl text-white font-normal">
            Research Observatory — Academic Domain Registry
          </h1>
          <p className="font-editorial-sans text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Interactive WebGL 3D visualization is unavailable on this device or display context.
            Displaying full documented academic research interests from the official university
            register for {facultyData.name}, {facultyData.qualification}, {facultyData.designation},{' '}
            {facultyData.institution}.
          </p>
        </div>

        {/* 4 Accessible Domain Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {observatoryDomains.map((domain) => (
            <article
              key={domain.id}
              className="border border-grid-dark bg-obsidian-surface p-6 space-y-4 coord-mark coord-tl"
            >
              <div className="flex items-center justify-between border-b border-grid-dark pb-3">
                <span className="font-mono-archive text-xs text-telemetry-cyan font-semibold">
                  DOMAIN {domain.number}
                </span>
                <span className="font-mono-archive text-[10px] text-emerald-400 bg-emerald-950/40 border border-emerald-800/60 px-2 py-0.5">
                  {domain.status}
                </span>
              </div>
              <h2 className="font-editorial-serif text-2xl text-white font-normal">
                {domain.title}
              </h2>
              <p className="font-editorial-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
                {domain.domainContext}
              </p>
              <div className="pt-3 border-t border-grid-dark font-mono-archive text-xs text-slate-400 space-y-1">
                <div className="text-[10px] text-telemetry-cyan uppercase tracking-wider">
                  THEORETICAL FOUNDATIONS
                </div>
                <div className="text-slate-300">{domain.theoreticalCore}</div>
              </div>
              <div className="pt-2 font-mono-archive text-[11px] text-slate-400">
                METHODS: {domain.methods.join(' · ')}
              </div>
            </article>
          ))}
        </div>

        <div className="pt-6 border-t border-grid-dark flex flex-wrap items-center justify-between gap-4 font-mono-archive text-xs">
          <Link
            href="/"
            className="px-5 py-2.5 bg-telemetry-cerulean text-white hover:bg-sky-600 transition-colors uppercase tracking-wider font-semibold"
          >
            ← Return to Faculty Overview
          </Link>
          <a
            href={facultyData.officialProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white transition-colors"
          >
            CSJMU Official Faculty Profile ↗
          </a>
        </div>
      </div>
    </div>
  );
};
