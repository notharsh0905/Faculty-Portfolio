import React from 'react';
import Link from 'next/link';
import { facultyData } from '@/content/faculty';

interface ChronologyEntry {
  id: string;
  dateLabel: string;
  statusNote: string;
  isUnverified?: boolean;
  title: string;
  description: string;
  source: string;
  linkHref?: string;
  linkLabel?: string;
  external?: boolean;
}

const chronologyEntries: ChronologyEntry[] = [
  {
    id: 'entry-service-2015',
    dateLabel: '11 Aug 2015',
    statusNote: 'Requires primary verification',
    isUnverified: true,
    title: 'Recorded Assistant Professor service entry reference',
    description: `${facultyData.department}, ${facultyData.constituentUnit}, ${facultyData.institution}. Retained with explicit verification caveat; no years of tenure are inferred or calculated from this date.`,
    source: 'Legacy record metadata',
  },
  {
    id: 'entry-tcs-2026',
    dateLabel: '04 Feb 2026',
    statusNote: 'Certificate-supported',
    title: 'Appreciation for Excellence — Faculty Forward',
    description:
      'Capstone project "AI Agent – Manufacturing Equipment Maintenance Query" recognized as Best Project under the TCS APEX Faculty Development Program (signed by Dr. KM Suceendran).',
    source: 'TCS certificate',
    linkHref: '/#credentials',
    linkLabel: 'View record →',
  },
  {
    id: 'entry-svnit-2026',
    dateLabel: '16–21 Feb 2026',
    statusNote: 'Certificate-supported',
    title: '6-Day National Level FDP on Generative & Agentic AI',
    description:
      'Completed national-level Faculty Development Program organized by Dept. of CSE, SVNIT, co-sponsored by IEEE – Gujarat Section and Pantech Solutions (India) Pvt., Ltd. (Cert No: PSSVNIT02_26_3551).',
    source: 'SVNIT completion certificate',
    linkHref: '/#credentials',
    linkLabel: 'View record →',
  },
  {
    id: 'entry-iciccc-2026',
    dateLabel: '08–09 Oct 2026',
    statusNote: 'Certificate-supported',
    title: 'ICICCC-2026 conference presentation',
    description:
      'Presented "Sustainable Solar Panel Monitoring Using Explainable MobileNetV3: Multiclass Fault Diagnosis and HI Estimation" at Galgotias College of Engineering and Technology (IEEE UP Section). Certificate prints presenter affiliation as NIT Jalandhar.',
    source: 'ICICCC-2026 certificate',
    linkHref: '/#publications',
    linkLabel: 'View record →',
  },
  {
    id: 'entry-ijddt-2026',
    dateLabel: 'Oct 2026',
    statusNote: 'Certificate-supported',
    title: 'Journal publication in IJDDT',
    description:
      'Co-authored "Towards Interpretable Early Oral Cancer Detection: A Hybrid CNNTransformer Architecture with Explainable AI" with Pragya Tripathi and Gargi Gupta (Vol. 16, No. 88s, DYR Labs Pvt. Ltd.).',
    source: 'IJDDT publication certificate',
    linkHref: '/#publications',
    linkLabel: 'View record →',
  },
  {
    id: 'entry-gi-2026-27',
    dateLabel: 'Session 2026–27',
    statusNote: 'Certificate-supported',
    title: '40-Hour Training in Artificial Intelligence and Machine Learning',
    description:
      'Completed under GI Ventures (NVIDIA Partner, GRIL Programme) for the Department of Computer Science and Engineering, CSJMU Kanpur (Certificate ID: 2627021).',
    source: 'GI Ventures certificate',
    linkHref: 'https://verifygi.com/cer/mc.htm?id=2627021',
    linkLabel: 'Verify online ↗',
    external: true,
  },
  {
    id: 'entry-current',
    dateLabel: 'Current',
    statusNote: 'University-documented',
    title: 'Active Assistant Professor, CSJMU Kanpur',
    description: `Listed on the active institutional faculty register of ${facultyData.institution} (Faculty ID 15971), ${facultyData.department}.`,
    source: 'CSJMU faculty portal',
    linkHref: facultyData.officialProfileUrl,
    linkLabel: 'Official portal ↗',
    external: true,
  },
];

export const Timeline: React.FC = () => {
  return (
    <section
      id="timeline"
      aria-labelledby="chronology-heading"
      className="bg-surface-secondary text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container editorial-section">
        <div className="editorial-grid items-start gap-y-10 lg:gap-x-12 xl:gap-x-16">
          {/* Header Column */}
          <header className="col-span-4 md:col-span-6 lg:col-span-4 space-y-5">
            <p className="font-editorial-sans text-meta font-medium text-accent-primary tracking-[0.04em]">
              06 — Institutional record
            </p>
            <h2
              id="chronology-heading"
              className="type-section-heading font-normal text-ink-primary"
            >
              Academic chronology
            </h2>
            <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.65] max-w-[34ch]">
              Documented dates compiled strictly from the official CSJMU portal and primary
              certificates. Unverified entries are marked clearly; intermediate milestones and
              tenure duration are never inferred.
            </p>
          </header>

          {/* Typeset Chronological Register */}
          <div className="col-span-4 md:col-span-6 lg:col-span-8">
            <ol className="divide-y divide-border-structural border-y border-border-structural">
              {chronologyEntries.map((entry) => (
                <li
                  key={entry.id}
                  className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  {/* Narrow Date Column */}
                  <div className="sm:col-span-3 space-y-1">
                    <div className="font-mono-archive text-[13px] text-ink-primary tabular-nums">
                      {entry.dateLabel}
                    </div>
                    <div
                      className={`font-editorial-sans text-[12px] ${
                        entry.isUnverified ? 'text-ink-primary font-medium' : 'text-ink-muted'
                      }`}
                    >
                      {entry.statusNote}
                    </div>
                  </div>

                  {/* Event Title, Description & Source */}
                  <div className="sm:col-span-9 space-y-2">
                    <h3 className="font-editorial-serif text-[21px] sm:text-[24px] leading-snug text-ink-primary font-normal">
                      {entry.title}
                    </h3>
                    <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.65] max-w-[60ch]">
                      {entry.description}
                    </p>
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 pt-1 font-editorial-sans text-[13px]">
                      <span className="text-ink-muted">Source: {entry.source}</span>
                      {entry.linkHref &&
                        (entry.external ? (
                          <a
                            href={entry.linkHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-accent-primary hover:text-accent-hover underline-offset-4 hover:underline"
                          >
                            {entry.linkLabel}
                          </a>
                        ) : (
                          <Link
                            href={entry.linkHref}
                            className="font-medium text-accent-primary hover:text-accent-hover underline-offset-4 hover:underline"
                          >
                            {entry.linkLabel}
                          </Link>
                        ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Institutional Structure Footnote Band */}
        <div className="mt-14 pt-10 border-t border-border-structural grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-1.5">
            <p className="font-editorial-sans text-[12px] font-medium text-ink-muted tracking-[0.03em]">
              Academic department
            </p>
            <p className="font-editorial-serif text-[20px] text-ink-primary">
              {facultyData.department}
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-editorial-sans text-[12px] font-medium text-ink-muted tracking-[0.03em]">
              Constituent institute
            </p>
            <p className="font-editorial-serif text-[20px] text-ink-primary">
              {facultyData.constituentUnit}
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-editorial-sans text-[12px] font-medium text-ink-muted tracking-[0.03em]">
              University
            </p>
            <p className="font-editorial-serif text-[20px] text-ink-primary">
              {facultyData.institution}
            </p>
            <p className="font-editorial-sans text-[13px] text-ink-muted">
              {facultyData.campusLocation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
