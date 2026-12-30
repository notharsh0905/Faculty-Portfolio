import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ResearchInterests } from '@/components/research/ResearchInterests';
import { Theses } from '@/components/research/Theses';
import { DisciplinaryMap } from '@/components/research/DisciplinaryMap';
import { ResearchMatrix } from '@/components/research/ResearchMatrix';
import { ResearchChapters } from '@/components/research/ResearchChapters';
import { PLATE_ASSET_PATHS } from '@/components/research/ExplorationPlate';
import { Methodology } from '@/components/research/Methodology';
import { ObservatoryInvitation } from '@/components/research/ObservatoryInvitation';

export const metadata: Metadata = {
  title: 'Research — Gayatri Rajpoot | CSJMU Kanpur',
  description:
    'Documented faculty research domains in Deep Learning, Machine Learning, Artificial Intelligence, and Computer Vision, alongside PhD and M.Tech thesis titles, conceptual study themes, and computational methodology.',
};

function getAvailablePlates(): Record<string, boolean> {
  const result: Record<string, boolean> = {};
  for (const [id, relPath] of Object.entries(PLATE_ASSET_PATHS)) {
    const absPath = path.join(process.cwd(), 'public', relPath.replace(/^\//, ''));
    result[id] = fs.existsSync(absPath);
  }
  return result;
}

export default function ResearchPage() {
  const availablePlates = getAvailablePlates();

  return (
    <div className="bg-bg-primary text-ink-primary min-h-screen">
      {/* Editorial Route Opening */}
      <header className="bg-bg-primary border-b border-border-structural">
        <div className="editorial-container pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20 space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-editorial-sans text-[13px] text-ink-muted"
          >
            <Link href="/" className="hover:text-accent-primary transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink-primary">Research</span>
          </nav>

          <h1 className="type-page-heading font-normal text-ink-primary max-w-[18ch]">
            Research domains &amp; conceptual study
          </h1>

          <p className="font-editorial-sans text-lead font-light text-ink-secondary leading-[1.58] max-w-[58ch]">
            A structured monograph of the four computer science research domains, dissertation
            records, conceptual applied themes, and a general computational workflow.
          </p>

          <nav
            aria-label="Research Sections"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-editorial-sans text-[14px]"
          >
            <a href="#interests" className="motion-underline text-accent-primary hover:text-accent-hover">
              Research domains ↓
            </a>
            <a href="#theses" className="motion-underline text-accent-primary hover:text-accent-hover">
              Academic Research &amp; Theses ↓
            </a>
            <a href="#research" className="motion-underline text-accent-primary hover:text-accent-hover">
              Visual studies ↓
            </a>
          </nav>
        </div>
      </header>

      <ResearchInterests mode="full" />
      <Theses />
      <DisciplinaryMap />
      <ResearchMatrix />
      <ResearchChapters availablePlates={availablePlates} showIndex />
      <Methodology />
      <ObservatoryInvitation />
    </div>
  );
}
