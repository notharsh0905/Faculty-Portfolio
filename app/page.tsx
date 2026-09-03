import React from 'react';
import { Hero } from '@/components/hero/Hero';
import { FacultyProfile } from '@/components/academic/FacultyProfile';
import { ResearchInterests } from '@/components/research/ResearchInterests';
import { ResearchMatrix } from '@/components/research/ResearchMatrix';
import { ResearchChapters } from '@/components/research/ResearchChapters';
import { Methodology } from '@/components/research/Methodology';
import { Pedagogy } from '@/components/academic/Pedagogy';
import { Timeline } from '@/components/academic/Timeline';
import { ScholarlyArchive } from '@/components/archive/ScholarlyArchive';
import { Contact } from '@/components/academic/Contact';

export default function HomePage() {
  return (
    <>
      {/* 01. Hero with 3D Research Field & Verified Identity */}
      <Hero />

      {/* Editorial Paper Architecture (Warm Archival Canvas #FCFBF9) */}
      <div className="bg-paper-base text-charcoal-ink transition-colors">
        {/* 02. Institutional Profile & Credentials */}
        <FacultyProfile />

        {/* 03. Documented Faculty Research Interests */}
        <ResearchInterests />

        {/* 04. Methodological Analytical Matrix */}
        <ResearchMatrix />

        {/* 05. Portfolio Research Explorations (Chapters 01, 02, 03) */}
        <ResearchChapters />

        {/* 06. 6-Stage Analytical Pipeline Framework */}
        <Methodology />

        {/* 07. Instructional Pedagogy & Syllabus Subjects */}
        <Pedagogy />

        {/* 08. Service Timeline & Academic Appointment Chronicle */}
        <Timeline />

        {/* 09. Scholarly Publications Ledger & Integrity Notice */}
        <ScholarlyArchive />
      </div>

      {/* 10. Institutional Contact & Correspondence (Obsidian Dark) */}
      <Contact />
    </>
  );
}
