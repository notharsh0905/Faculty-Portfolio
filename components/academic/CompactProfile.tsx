import React from 'react';
import Link from 'next/link';
import { facultyData } from '@/content/faculty';
import { credentialsList, publicationsList } from '@/content/publications';
import { Reveal } from '@/components/ui/Reveal';

const documentedRecordCount = publicationsList.length + credentialsList.length;

const provenanceNotes = [
  {
    term: 'Academic qualification',
    detail:
      'Highest qualification listed as PhD per faculty confirmation, with M.Tech retained as a previous qualification and thesis record. No unconfirmed PhD awarding institution, date, supervisor, or Dr. honorific is assumed.',
  },
  {
    term: 'University-documented & faculty-confirmed',
    detail:
      'Assistant Professor designation, department, institutional email (ID 15971), and active research domains (Deep Learning, Machine Learning, Artificial Intelligence, and Computer Vision).',
  },
  {
    term: 'Certificate-supported',
    detail:
      'Journal publication, conference presentation, TCS recognition, SVNIT FDP, and GI Ventures training entries verified from primary certificates.',
  },
  {
    term: 'Conceptual study material',
    detail:
      'Applied problem formulations, visual plates, and the mathematical sculpture are illustrative portfolio context — not experimental outputs or faculty projects.',
  },
  {
    term: 'Legacy chronology caveat',
    detail: `A legacy service entry reference dated ${facultyData.serviceRecordDate} requires primary verification. No years of tenure are inferred or calculated from that date.`,
  },
];

// Focused on destinations not already duplicated by adjacent homepage sections
const directoryLinks = [
  { label: 'Research dossier', href: '/research' },
  { label: 'Academic Research & Theses', href: '/research#theses' },
  { label: 'Teaching subjects', href: '/teaching' },
  { label: 'Scholarly archive', href: '/archive' },
  { label: 'Academic Experience', href: '/archive#experience' },
];

export const CompactProfile: React.FC = () => {
  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="bg-bg-primary text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container band-compact">
        <Reveal as="div" variant="up">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-8 md:gap-x-10 lg:gap-x-10 xl:gap-x-12 items-start">
            {/* Column 1: Concise Focus & Portfolio Record Summary */}
            <div className="md:col-span-2 lg:col-span-5 space-y-3.5 min-w-0">
              <h2 id="profile-heading" className="type-compact font-normal text-ink-primary">
                Academic snapshot
              </h2>
              <p className="font-editorial-sans text-[15px] sm:text-[16px] text-ink-secondary leading-[1.65] max-w-[46ch]">
                Certificate-supported publications, presentations, and professional development
                spanning Explainable AI (XAI), CNN-Transformer and MobileNetV3 architectures,
                healthcare and solar fault diagnostics, AI agents, and generative AI.
              </p>
              <p className="font-editorial-sans text-[13px] text-ink-muted tabular-nums pt-0.5">
                {documentedRecordCount} documented portfolio records ({publicationsList.length}{' '}
                scholarly, {credentialsList.length} recognition &amp; training)
              </p>
            </div>

            {/* Column 2: Essential Institutional Record & Preserved Caveats */}
            <div className="lg:col-span-4 space-y-3.5 lg:border-l lg:border-border-structural lg:pl-8 min-w-0">
              <dl className="space-y-2 font-editorial-sans text-[14px] leading-[1.55]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <dt className="text-ink-muted">Qualifications</dt>
                  <dd className="text-ink-primary">
                    {facultyData.qualification}
                    {facultyData.previousQualification ? ` (prev. ${facultyData.previousQualification})` : ''}
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <dt className="text-ink-muted">Faculty reference</dt>
                  <dd className="font-mono-archive text-[13px] text-ink-primary">CSJMU ID 15971</dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <dt className="text-ink-muted">Campus</dt>
                  <dd className="text-ink-primary text-right">Kalyanpur, Kanpur · 208024</dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <dt className="text-ink-muted">Official directory</dt>
                  <dd>
                    <a
                      href={facultyData.officialProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="motion-underline text-accent-primary hover:text-accent-hover"
                    >
                      csjmu.ac.in ↗
                    </a>
                  </dd>
                </div>
              </dl>

              <p className="font-editorial-sans text-[13px] text-ink-muted leading-[1.55]">
                NIT Jalandhar appears solely as the presenter affiliation printed on the
                ICICCC-2026 certificate and is annotated separately in the publications record.
              </p>

              {/* Accessible disclosure preserving full provenance notes & unverified 2015 date */}
              <details className="group pt-0.5">
                <summary className="cursor-pointer list-none inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-[36px] font-editorial-sans text-[13px] font-medium text-accent-primary hover:text-accent-hover select-none [&::-webkit-details-marker]:hidden">
                  <span>Provenance &amp; chronology notes</span>
                  <svg
                    className="w-3.5 h-3.5 transition-transform duration-standard ease-editorial group-open:rotate-180"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 6l4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </summary>
                <dl className="mt-2 pt-3 border-t border-border-structural space-y-3">
                  {provenanceNotes.map((note) => (
                    <div key={note.term} className="space-y-0.5">
                      <dt className="font-editorial-sans text-[13px] font-medium text-ink-primary">
                        {note.term}
                      </dt>
                      <dd className="font-editorial-sans text-[13px] text-ink-secondary leading-[1.55]">
                        {note.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </details>
            </div>

            {/* Column 3: Concise Companion Routes Register */}
            <nav
              aria-label="Monograph Sections"
              className="lg:col-span-3 space-y-2 lg:border-l lg:border-border-structural lg:pl-8 min-w-0"
            >
              <h3 className="font-editorial-sans text-[13px] font-medium text-ink-muted">
                Further reading
              </h3>
              <ul className="divide-y divide-border-structural border-y border-border-structural">
                {directoryLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="motion-surface flex items-center min-h-[44px] py-2 font-editorial-sans text-[14px] text-ink-primary hover:text-accent-primary"
                    >
                      <span className="motion-underline">{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
