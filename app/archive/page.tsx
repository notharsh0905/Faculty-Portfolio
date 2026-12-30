import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ScholarlyArchive } from '@/components/archive/ScholarlyArchive';
import { Experience } from '@/components/academic/Experience';
import { Timeline } from '@/components/academic/Timeline';

export const metadata: Metadata = {
  title: 'Scholarly Archive — Gayatri Rajpoot | CSJMU Kanpur',
  description:
    'Searchable archive of verified journal publication, conference presentation, TCS APEX recognition, SVNIT Generative & Agentic AI FDP, and GI Ventures AI & ML training certification.',
};

export default function ArchivePage() {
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
            <span className="text-ink-primary">Archive</span>
          </nav>

          <h1 className="type-page-heading font-normal text-ink-primary max-w-[16ch]">
            Scholarly archive
          </h1>

          <p className="font-editorial-sans text-lead font-light text-ink-secondary leading-[1.58] max-w-[60ch]">
            A searchable index of primary certificate-supported publications, conference
            presentations, recognition, faculty development programmes, and technical training
            records, followed by the documented academic chronology.
          </p>

          <nav aria-label="Archive Sections" className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-editorial-sans text-[14px]">
            <a href="#archive" className="motion-underline text-accent-primary hover:text-accent-hover">
              Document register ↓
            </a>
            <a href="#experience" className="motion-underline text-accent-primary hover:text-accent-hover">
              Academic Experience ↓
            </a>
            <a href="#chronology" className="motion-underline text-accent-primary hover:text-accent-hover">
              Academic chronology ↓
            </a>
          </nav>
        </div>
      </header>

      <ScholarlyArchive mode="full" />
      <Experience />
      <Timeline />
    </div>
  );
}
