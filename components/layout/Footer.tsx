import React from 'react';
import Link from 'next/link';
import { facultyData } from '@/content/faculty';

export const Footer: React.FC = () => {
  return (
    <footer
      className="bg-obsidian-surface border-t border-grid-dark/80 text-slate-400 py-12 font-mono-archive text-xs"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="space-y-1.5">
          <div className="text-white font-editorial-serif text-lg tracking-normal">
            {facultyData.name}, {facultyData.qualification}
          </div>
          <div className="text-[11px] text-slate-500 leading-relaxed">
            {facultyData.designation} · {facultyData.department} · {facultyData.constituentUnit}
            <br />
            Official University Profile:{' '}
            <a
              className="text-slate-400 hover:underline"
              href={facultyData.officialProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              csjmu.ac.in/all-faculty/gayatri-rajpoot/
            </a>
          </div>
        </div>
        <div className="flex flex-wrap gap-6 text-[11px] uppercase tracking-wider text-slate-400">
          <Link className="hover:text-white transition-colors" href="/#hero">
            Top
          </Link>
          <Link className="hover:text-white transition-colors" href="/#profile">
            Profile
          </Link>
          <Link className="hover:text-white transition-colors" href="/#interests">
            Interests
          </Link>
          <Link className="hover:text-white transition-colors" href="/#matrix">
            Matrix
          </Link>
          <Link className="hover:text-white transition-colors" href="/research">
            Research
          </Link>
          <Link className="hover:text-white transition-colors" href="/teaching">
            Teaching
          </Link>
          <Link className="hover:text-white transition-colors" href="/archive">
            Archive
          </Link>
          <Link className="hover:text-white transition-colors" href="/observatory">
            Observatory
          </Link>
          <a
            className="text-telemetry-cyan hover:underline"
            href={`mailto:${facultyData.officialEmail}`}
          >
            Correspondence
          </a>
        </div>
      </div>
    </footer>
  );
};
