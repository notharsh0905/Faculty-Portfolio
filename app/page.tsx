import React from 'react';
import { Hero } from '@/components/hero/Hero';
import { FacultyProfile } from '@/components/academic/FacultyProfile';
import { Publications } from '@/components/academic/Publications';
import { Credentials } from '@/components/academic/Credentials';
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
      {/* 01. Hero with 3D Research Field, Portrait & Verified Identity */}
      <Hero />

      {/* Editorial Paper Architecture (Warm Archival Canvas #FCFBF9) */}
      <div className="bg-paper-base text-charcoal-ink transition-colors">
        {/* 02. Institutional Profile & Credentials */}
        <FacultyProfile />

        {/* 03. Publications & Conference Presentations */}
        <Publications />

        {/* 04. Awards, FDPs & Certifications */}
        <Credentials />

        {/* 05. Documented Faculty Research Interests */}
        <ResearchInterests />

        {/* 06. Methodological Analytical Matrix */}
        <ResearchMatrix />

        {/* 07. Portfolio Research Explorations (Chapters 01, 02, 03) */}
        <ResearchChapters />

        {/* 08. 6-Stage Analytical Pipeline Framework */}
        <Methodology />

        {/* 09. Instructional Pedagogy & Syllabus Subjects */}
        <Pedagogy />

        {/* 10. Service Timeline & Academic Appointment Chronicle */}
        <Timeline />

        {/* 11. Scholarly Archive Ledger & Integrity Notice */}
        <ScholarlyArchive />
      </div>

      {/* 12. Institutional Contact & Correspondence (Obsidian Dark) */}
      <Contact />
    </>
  );
}
