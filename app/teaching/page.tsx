import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Pedagogy } from '@/components/academic/Pedagogy';
import { facultyData } from '@/content/faculty';

export const metadata: Metadata = {
  title: 'Teaching — Gayatri Rajpoot | CSJMU Kanpur',
  description:
    'Faculty-confirmed teaching subjects including Data Structures, Design and Analysis of Algorithms, Software Engineering, Software Testing, and Operating Systems at UIET, CSJMU Kanpur.',
};

export default function TeachingPage() {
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
            <span className="text-ink-primary">Teaching</span>
          </nav>

          <h1 className="type-page-heading font-normal text-ink-primary max-w-[18ch]">
            Teaching subjects &amp; curriculum
          </h1>

          <p className="font-editorial-sans text-lead font-light text-ink-secondary leading-[1.58] max-w-[58ch]">
            Faculty-confirmed teaching subjects in the {facultyData.department} at{' '}
            {facultyData.constituentUnit}, {facultyData.institution}, distinguished separately from
            general departmental syllabus context.
          </p>
        </div>
      </header>

      <Pedagogy mode="full" />

      {/* Quiet Related Links Band */}
      <section className="bg-surface-secondary border-b border-border-structural">
        <div className="editorial-container py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <p className="font-editorial-sans text-meta text-ink-muted">Related research</p>
            <Link
              href="/research"
              className="group inline-flex items-center gap-2 font-editorial-serif text-[24px] text-ink-primary hover:text-accent-primary transition-colors"
            >
              <span>Research domains &amp; methodology</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
          <div className="space-y-2">
            <p className="font-editorial-sans text-meta text-ink-muted">Professional development</p>
            <Link
              href="/archive"
              className="group inline-flex items-center gap-2 font-editorial-serif text-[24px] text-ink-primary hover:text-accent-primary transition-colors"
            >
              <span>FDPs, training &amp; scholarly archive</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
