import React from 'react';
import Link from 'next/link';
import { facultyData } from '@/content/faculty';
import { ResearchScene } from '@/components/three/ResearchScene';

export const Hero: React.FC = () => {
  return (
    <section
      className="relative min-h-[94vh] flex items-center bg-[#0a0e13] border-b border-grid-dark/80 overflow-hidden"
      id="hero"
    >
      {/* Background Three.js Research Field (Enhanced High-Visibility Scene) */}
      <ResearchScene />

      {/* Editorial Datum & Institutional Metadata Lines */}
      <div
        className="absolute inset-0 pointer-events-none max-w-7xl mx-auto px-6 sm:px-10"
        aria-hidden="true"
      >
        <div className="h-full w-full border-x border-slate-800/40 relative">
          <span className="absolute top-8 left-4 font-mono-archive text-[10px] tracking-widest text-slate-500 uppercase">
            INSTITUTION // CSJM UNIVERSITY · KANPUR, UTTAR PRADESH, INDIA
          </span>
          <span className="absolute top-8 right-4 font-mono-archive text-[10px] tracking-widest text-slate-500 uppercase hidden sm:inline-block">
            PORTAL // csjmu.ac.in/all-faculty/gayatri-rajpoot
          </span>
          <span className="absolute bottom-8 left-4 font-mono-archive text-[10px] tracking-widest text-slate-500 uppercase hidden sm:inline-block">
            DISCIPLINE // COMPUTER SCIENCE &amp; ENGINEERING
          </span>
          <span className="absolute bottom-8 right-4 font-mono-archive text-[10px] tracking-widest text-telemetry-cyan uppercase">
            SPATIAL ENVIRONMENT // 04 DOCUMENTED RESEARCH DOMAINS
          </span>
        </div>
      </div>

      {/* Editorial Title, Portrait & Verified Faculty Persona */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Academic Identity & Research Focus */}
          <div className="lg:col-span-8">
            {/* Institutional Metadata Overline */}
            <div className="font-mono-archive text-[11px] uppercase tracking-[0.25em] text-telemetry-cyan mb-6 flex items-center gap-3">
              <span className="w-6 h-[1px] bg-telemetry-cyan shrink-0"></span>
              <span>Academic Faculty Portfolio · Verified University Record</span>
            </div>

            {/* Monumental Serif Faculty Identity */}
            <h1 className="font-editorial-serif text-5xl sm:text-7xl lg:text-[5.25rem] text-white font-light tracking-tight leading-[1.04] mb-6">
              {facultyData.name}
            </h1>

            {/* Authoritative Appointment Details */}
            <div className="space-y-3 border-l-2 border-telemetry-cerulean pl-6 mb-8 bg-obsidian-surface/55 backdrop-blur-sm py-4 border-r border-y border-grid-dark/70 pr-6 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-editorial-serif text-2xl sm:text-3xl text-slate-100 font-light italic">
                  {facultyData.designation}
                </p>
                <span className="px-2 py-0.5 bg-telemetry-cerulean/20 border border-telemetry-cerulean/60 text-telemetry-highlight font-mono-archive text-xs font-semibold">
                  {facultyData.qualification}
                </span>
              </div>
              <p className="font-editorial-sans text-base sm:text-lg text-slate-300 font-light leading-relaxed">
                {facultyData.department}
                <br />
                {facultyData.constituentUnit}
                <br />
                {facultyData.institution}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-archive text-[11px] text-sky-400 tracking-wider pt-2 border-t border-grid-dark/60">
                <span className="text-emerald-400 font-medium">● VERIFIED CSJMU FACULTY RECORD</span>
                <span className="text-slate-600 hidden sm:inline">·</span>
                <span className="break-all">EMAIL: {facultyData.officialEmail}</span>
              </div>
            </div>

            {/* Primary Focus Areas (Publications & Certifications Aligned) */}
            <div className="space-y-2.5 mb-8 max-w-2xl">
              <div className="font-mono-archive text-[10px] text-telemetry-cyan uppercase tracking-[0.2em]">
                Core Research &amp; Technical Focus Areas
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono-archive text-[11px]">
                {facultyData.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1.5 bg-telemetry-cerulean/15 border border-telemetry-cerulean/50 text-sky-100 tracking-wide"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Official CSJMU Research Interests */}
            <div className="space-y-2 mb-9 max-w-2xl">
              <div className="font-mono-archive text-[10px] text-slate-400 uppercase tracking-widest">
                Official Research Interests (CSJMU Portal Record):
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono-archive text-[11px]">
                {facultyData.researchInterests.map((interest, idx) => (
                  <span
                    key={interest}
                    className="px-2.5 py-1 bg-obsidian-elevated/80 border border-slate-700/80 text-slate-300"
                  >
                    0{idx + 1} {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Anchors */}
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                className="inline-flex items-center gap-3 px-5 py-3 bg-telemetry-cerulean/20 hover:bg-telemetry-cerulean/35 border border-telemetry-cerulean text-white hover:text-telemetry-highlight font-mono-archive text-xs uppercase tracking-[0.18em] font-semibold transition-all group shadow-lg shadow-sky-950/40"
                href="#publications"
              >
                <span>Publications &amp; Awards</span>
                <span className="text-telemetry-cyan group-hover:translate-y-0.5 transition-transform">
                  ↓
                </span>
              </Link>
              <Link
                href="/observatory"
                className="inline-flex items-center gap-2.5 px-5 py-3 border border-slate-700 hover:border-telemetry-cerulean/70 bg-obsidian-surface/80 text-slate-200 hover:text-white font-mono-archive text-xs uppercase tracking-[0.18em] transition-colors group"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-telemetry-cyan animate-ping"></span>
                <span>3D Observatory</span>
                <span className="text-telemetry-cyan group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Link>
              <a
                className="inline-flex items-center gap-2 text-slate-400 hover:text-sky-300 font-mono-archive text-xs tracking-wider transition-colors px-2 py-3"
                href={facultyData.officialProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>CSJMU Portal ↗</span>
              </a>
            </div>
          </div>

          {/* Right Column: Dignified Faculty Portrait Frame */}
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <figure className="relative w-full max-w-[300px] sm:max-w-[320px] bg-obsidian-surface/90 border border-slate-700/80 p-3 shadow-2xl shadow-black/50 coord-mark coord-tl coord-tr coord-bl coord-br">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-grid-dark bg-obsidian-base">
                <img
                  src={facultyData.portraitSrc}
                  alt={facultyData.portraitAlt}
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-obsidian-base/80 via-obsidian-base/20 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>
              <figcaption className="pt-3 px-1 flex items-start justify-between gap-2 font-mono-archive">
                <div>
                  <div className="text-xs text-white font-medium">
                    {facultyData.name}
                  </div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
                    UIET · CSJMU Kanpur
                  </div>
                </div>
                <span className="text-[9px] text-emerald-400 bg-emerald-950/60 border border-emerald-500/40 px-1.5 py-0.5 uppercase tracking-wider shrink-0">
                  ID 15971
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
