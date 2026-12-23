import React from 'react';
import Link from 'next/link';
import { facultyData } from '@/content/faculty';

export const Footer: React.FC = () => {
  return (
    <footer
      className="bg-obsidian-surface border-t border-grid-dark/80 text-slate-400 py-14 font-mono-archive text-xs"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="space-y-2">
          <div className="text-white font-editorial-serif text-xl tracking-normal">
            {facultyData.name}, {facultyData.qualification}
          </div>
          <div className="text-[11px] text-slate-400 leading-relaxed">
            {facultyData.designation} · Department of Computer Science
            <br />
            {facultyData.constituentUnit} · {facultyData.institution}
            <br />
            Official Email:{' '}
            <a
              className="text-telemetry-cyan hover:underline"
              href={`mailto:${facultyData.officialEmail}`}
            >
              {facultyData.officialEmail}
            </a>
          </div>
          <div className="text-[10px] text-slate-500 pt-1">
            Institutional Registry:{' '}
            <a
              className="text-slate-400 hover:underline"
              href={facultyData.officialProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              csjmu.ac.in/all-faculty/gayatri-rajpoot/ ↗
            </a>
          </div>
        </div>

        <div className="flex flex-col md:items-end gap-3 font-mono-archive text-[11px] uppercase tracking-wider text-slate-400">
          <div className="flex flex-wrap gap-5">
            <Link className="hover:text-white transition-colors" href="/#profile">
              Profile
            </Link>
            <Link className="hover:text-white transition-colors" href="/#publications">
              Publications
            </Link>
            <Link className="hover:text-white transition-colors" href="/#credentials">
              Awards
            </Link>
            <Link className="hover:text-white transition-colors" href="/research">
              Research
            </Link>
            <Link className="hover:text-white transition-colors" href="/teaching">
              Pedagogy
            </Link>
            <Link className="hover:text-white transition-colors" href="/archive">
              Archive
            </Link>
            <Link className="text-telemetry-cyan hover:underline transition-colors" href="/observatory">
              Research Observatory (3D) →
            </Link>
          </div>
          <div className="text-[10px] text-slate-600">
            CHHATRAPATI SHAHU JI MAHARAJ UNIVERSITY, KANPUR · ACADEMIC RECORD
          </div>
        </div>
      </div>
    </footer>
  );
};
