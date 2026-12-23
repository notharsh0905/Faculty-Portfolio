'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface RailItem {
  id: string;
  label: string;
}

const railItems: RailItem[] = [
  { id: 'hero', label: '01 // OVERVIEW' },
  { id: 'profile', label: '02 // PROFILE' },
  { id: 'publications', label: '03 // PUBLICATIONS' },
  { id: 'credentials', label: '04 // AWARDS & FDPs' },
  { id: 'interests', label: '05 // INTERESTS' },
  { id: 'matrix', label: '06 // MATRIX' },
  { id: 'research', label: '07 // EXPLORATIONS' },
  { id: 'methodology', label: '08 // METHODOLOGY' },
  { id: 'pedagogy', label: '09 // COURSES' },
  { id: 'timeline', label: '10 // TIMELINE' },
  { id: 'archive', label: '11 // ARCHIVE' },
  { id: 'contact', label: '12 // CORRESPONDENCE' },
];

export const ScrollTracker: React.FC = () => {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    if (pathname !== '/') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: '-25% 0px -45% 0px', threshold: 0.1 }
    );

    railItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  // Prevent rendering on routes where homepage section anchors do not exist
  if (pathname !== '/') {
    return null;
  }

  return (
    <aside
      id="scroll-tracker"
      className="hidden 2xl:flex fixed right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3 pointer-events-auto select-none"
      aria-label="Register Index Navigation"
    >
      <div className="font-mono-archive text-[9px] uppercase tracking-[0.25em] text-slate-500 mb-1 pr-1">
        REGISTER INDEX
      </div>
      <nav className="flex flex-col items-end gap-2.5 font-mono-archive text-[10px] tracking-wider text-slate-400">
        {railItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <Link
              key={item.id}
              href={`#${item.id}`}
              className={`scroll-rail-node flex items-center gap-2 group hover:text-white transition-colors ${isActive ? 'active-rail' : ''
                }`}
            >
              <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[9px] tracking-widest text-slate-300">
                {item.label}
              </span>
              <span className="rail-dot w-1.5 h-1.5 rounded-full bg-slate-600 transition-transform"></span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
