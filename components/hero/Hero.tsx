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

      {/* Editorial Title & Verified Faculty Persona */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 py-24 sm:py-32">
        <div className="max-w-2xl">
          {/* Institutional Metadata Overline */}
          <div className="font-mono-archive text-[11px] uppercase tracking-[0.25em] text-telemetry-cyan mb-8 flex items-center gap-3">
            <span className="w-6 h-[1px] bg-telemetry-cyan"></span>
            <span>Academic Faculty Portfolio · Verified University Record</span>
          </div>

          {/* Monumental Serif Faculty Identity */}
          <h1 className="font-editorial-serif text-5xl sm:text-7xl lg:text-8xl text-white font-light tracking-tight leading-[1.05] mb-6">
            {facultyData.name}
          </h1>

          {/* Authoritative Appointment Details */}
          <div className="space-y-3 border-l-2 border-telemetry-cerulean pl-6 mb-8 bg-obsidian-surface/40 backdrop-blur-[2px] py-4 border-r border-y border-grid-dark/60 pr-6">
            <div className="flex items-center gap-3">
              <p className="font-editorial-serif text-2xl sm:text-3xl text-slate-200 font-light italic">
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
              <span className="text-slate-600">·</span>
              <span>EMAIL: {facultyData.officialEmail}</span>
            </div>
          </div>

          {/* Prominent Observatory CTA Banner */}
          <div className="mb-10">
            <Link
              href="/observatory"
              className="inline-flex items-center gap-3 px-6 py-3.5 bg-telemetry-cerulean/20 hover:bg-telemetry-cerulean/30 border border-telemetry-cerulean text-white hover:text-telemetry-highlight font-mono-archive text-xs uppercase tracking-[0.2em] font-semibold transition-all group shadow-lg shadow-sky-950/40"
            >
              <span className="w-2 h-2 rounded-full bg-telemetry-cyan animate-ping"></span>
              <span>EXPLORE RESEARCH OBSERVATORY</span>
              <span className="text-telemetry-cyan group-hover:translate-x-1.5 transition-transform">
                →
              </span>
            </Link>
          </div>

          {/* Official Research Interests Badges */}
          <div className="space-y-2 mb-10">
            <div className="font-mono-archive text-[10px] text-slate-400 uppercase tracking-widest">
              Official Research Interests (University Record):
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono-archive text-[11px]">
              {facultyData.researchInterests.map((interest, idx) => (
                <span
                  key={interest}
                  className="px-2.5 py-1 bg-obsidian-elevated/80 border border-slate-700 text-slate-200"
                >
                  0{idx + 1} {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Action Anchors */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              className="inline-flex items-center gap-3 text-white hover:text-telemetry-cyan font-mono-archive text-xs uppercase tracking-[0.2em] group transition-colors px-5 py-3 border border-slate-800 hover:border-telemetry-cerulean/60 bg-obsidian-surface/80"
              href="#profile"
            >
              <span>Examine Academic Profile</span>
              <span className="text-telemetry-cyan group-hover:translate-y-1 transition-transform">
                ↓
              </span>
            </Link>
            <Link
              className="inline-flex items-center gap-3 text-slate-300 hover:text-white font-mono-archive text-xs uppercase tracking-[0.2em] group transition-colors px-5 py-3 border border-slate-800/80 hover:border-slate-700 bg-obsidian-surface/40"
              href="#interests"
            >
              <span>Research Interests</span>
              <span className="text-telemetry-cyan group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
            <a
              className="inline-flex items-center gap-2 text-slate-400 hover:text-sky-300 font-mono-archive text-xs tracking-wider transition-colors px-3 py-3"
              href={facultyData.officialProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>CSJMU Official Profile ↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
