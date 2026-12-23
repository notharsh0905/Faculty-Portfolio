import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { Hero } from '@/components/hero/Hero';
import { FacultyProfile } from '@/components/academic/FacultyProfile';
import { Publications } from '@/components/academic/Publications';
import { Credentials } from '@/components/academic/Credentials';
import { ResearchInterests } from '@/components/research/ResearchInterests';
import { ResearchChapters } from '@/components/research/ResearchChapters';
import { PLATE_ASSET_PATHS } from '@/components/research/ExplorationPlate';
import { ObservatoryInvitation } from '@/components/research/ObservatoryInvitation';
import { Pedagogy } from '@/components/academic/Pedagogy';
import { Timeline } from '@/components/academic/Timeline';
import { ScholarlyArchive } from '@/components/archive/ScholarlyArchive';
import { Contact } from '@/components/academic/Contact';

function getAvailablePlates(): Record<string, boolean> {
  const result: Record<string, boolean> = {};
  for (const [id, relPath] of Object.entries(PLATE_ASSET_PATHS)) {
    const absPath = path.join(process.cwd(), 'public', relPath.replace(/^\//, ''));
    result[id] = fs.existsSync(absPath);
  }
  return result;
}

export default function HomePage() {
  const availablePlates = getAvailablePlates();

  return (
    <>
      {/* 01. Editorial Monograph Hero */}
      <Hero />

      {/* Editorial Paper Architecture */}
      <div className="bg-paper-base text-charcoal-ink transition-colors">
        {/* 02. Institutional Profile & Source Notes */}
        <FacultyProfile />

        {/* 03. Publications & Conference Presentations */}
        <Publications />

        {/* 04. Awards, FDPs & Certifications */}
        <Credentials />

        {/* 05. Curated Research Overview (Full matrix, disciplinary map & methodology live on /research) */}
        <ResearchInterests mode="overview" />

        {/* 06. Conceptual Research Explorations (Alternating Editorial Plates) */}
        <ResearchChapters availablePlates={availablePlates} />

        {/* 07. Interactive Research Observatory Invitation */}
        <ObservatoryInvitation />

        {/* 08. Curated Teaching & Curriculum Overview (Full syllabus lives on /teaching) */}
        <Pedagogy mode="overview" />

        {/* 09. Service Timeline & Academic Appointment Chronicle */}
        <Timeline />

        {/* 10. Scholarly Archive Summary (Search & filter lives on /archive) */}
        <ScholarlyArchive mode="overview" />
      </div>

      {/* 11. Institutional Contact & Correspondence */}
      <Contact />
    </>
  );
}
