import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Pedagogy } from '@/components/academic/Pedagogy';
import { facultyData } from '@/content/faculty';

export const metadata: Metadata = {
  title: 'Instructional Pedagogy & Curriculum — Gayatri Rajpoot',
  description:
    'Documented undergraduate curriculum subjects and instructional syllabus in Computer Science at UIET, CSJM University, Kanpur.',
};

export default function TeachingPage() {
  return (
    <div className="bg-paper-base text-charcoal-ink min-h-screen">
      {/* Route Header Banner */}
      <div className="bg-[#0a0e13] text-white border-b border-grid-dark py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-4">
          <div className="flex items-center gap-2 font-mono-archive text-xs text-telemetry-cyan uppercase tracking-widest">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Instructional Pedagogy</span>
          </div>
          <h1 className="font-editorial-serif text-4xl sm:text-6xl font-light tracking-tight">
            Curriculum &amp; Pedagogical Instruction
          </h1>
          <p className="font-editorial-sans text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-light">
            Departmental subjects within the undergraduate computer science curriculum at {facultyData.constituentUnit}, {facultyData.institution}.
          </p>
        </div>
      </div>

      <Pedagogy />
    </div>
  );
}
