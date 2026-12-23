'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { publicationsList, credentialsList } from '@/content/publications';
import { archiveCategories } from '@/content/archive';
import { Modal } from '@/components/ui/Modal';

type ArchiveFilterCategory =
  | 'all'
  | 'publications'
  | 'conferences'
  | 'recognition'
  | 'fdp'
  | 'training';

interface UnifiedArchiveRecord {
  id: string;
  category: Exclude<ArchiveFilterCategory, 'all'>;
  categoryLabel: string;
  date: string;
  year: string;
  sortKey: number;
  title: string;
  authors?: string;
  venueOrIssuer: string;
  summary: string;
  reference: string;
  affiliationNote?: string;
  certificateSrc: string;
  certificateAlt: string;
  certificateDescription: string;
  verificationUrl?: string;
  verificationLabel?: string;
  searchText: string;
}

const ALL_RECORDS: UnifiedArchiveRecord[] = [
  ...publicationsList.map((pub): UnifiedArchiveRecord => {
    const isJournal = pub.type === 'journal';
    const yearMatch = pub.date.match(/\d{4}/);
    const year = yearMatch ? yearMatch[0] : '2026';
    const sortKey = pub.id === 'pub-ijddt-2026' ? 20261020 : 20261009;
    const summary = pub.details.join(' · ');

    return {
      id: pub.id,
      category: isJournal ? 'publications' : 'conferences',
      categoryLabel: isJournal ? 'Publication' : 'Conference presentation',
      date: pub.date,
      year,
      sortKey,
      title: pub.title,
      authors: pub.authors,
      venueOrIssuer: pub.venue,
      summary,
      reference: pub.certificateRef,
      affiliationNote: pub.affiliationNote,
      certificateSrc: pub.certificateSrc,
      certificateAlt: pub.certificateAlt,
      certificateDescription: pub.certificateDescription,
      searchText: [
        pub.title,
        pub.authors,
        pub.venue,
        pub.venueShort,
        pub.date,
        year,
        isJournal ? 'journal publication scopus q3' : 'conference presentation ieee',
        summary,
        pub.affiliationNote,
        pub.certificateRef,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase(),
    };
  }),
  ...credentialsList.map((cred): UnifiedArchiveRecord => {
    const mappedCat: Exclude<ArchiveFilterCategory, 'all'> =
      cred.category === 'award'
        ? 'recognition'
        : cred.category === 'fdp'
        ? 'fdp'
        : 'training';
    const catLabel =
      cred.category === 'award'
        ? 'Recognition'
        : cred.category === 'fdp'
        ? 'Faculty development'
        : 'Technical training';
    const yearMatch = cred.date.match(/\d{4}/);
    const year = yearMatch ? yearMatch[0] : cred.date;
    const sortKey =
      cred.id === 'cred-gi-ventures-aiml'
        ? 20260701
        : cred.id === 'cred-svnit-fdp-2026'
        ? 20260221
        : 20260204;

    return {
      id: cred.id,
      category: mappedCat,
      categoryLabel: catLabel,
      date: cred.date,
      year,
      sortKey,
      title: cred.title,
      venueOrIssuer: cred.issuer,
      summary: cred.summary,
      reference: cred.certificateRef,
      certificateSrc: cred.certificateSrc,
      certificateAlt: cred.certificateAlt,
      certificateDescription: cred.certificateDescription,
      verificationUrl: cred.verificationUrl,
      verificationLabel: cred.verificationLabel,
      searchText: [
        cred.title,
        cred.issuer,
        cred.date,
        year,
        catLabel,
        cred.summary,
        ...cred.meta.map((m) => `${m.label} ${m.value}`),
        cred.certificateRef,
      ]
        .join(' ')
        .toLowerCase(),
    };
  }),
].sort((a, b) => b.sortKey - a.sortKey);

const FILTER_OPTIONS: { key: ArchiveFilterCategory; label: string }[] = [
  { key: 'all', label: 'All records' },
  { key: 'publications', label: 'Publications' },
  { key: 'conferences', label: 'Conference presentations' },
  { key: 'recognition', label: 'Recognition' },
  { key: 'fdp', label: 'Faculty development' },
  { key: 'training', label: 'Technical training' },
];

const ARCHIVE_STATUS_DISPLAY: Record<string, string> = {
  '01 VERIFIED RECORD INTEGRATED': '1 certificate-supported record',
  '03 VERIFIED RECORDS INTEGRATED': '3 certificate-supported records',
  'PENDING INSTITUTIONAL RECORD': 'Pending institutional record',
  'VERIFIED REGISTRY ACTIVE': 'Active CSJMU registry',
};

function formatLedgerStatus(raw: string): string {
  return ARCHIVE_STATUS_DISPLAY[raw] || raw.charAt(0) + raw.slice(1).toLowerCase();
}

interface ScholarlyArchiveProps {
  mode?: 'overview' | 'full';
}

export const ScholarlyArchive: React.FC<ScholarlyArchiveProps> = ({ mode = 'full' }) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ArchiveFilterCategory>('all');
  const [selected, setSelected] = useState<UnifiedArchiveRecord | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredRecords = useMemo(() => {
    return ALL_RECORDS.filter((rec) => {
      const matchesCat = activeCategory === 'all' || rec.category === activeCategory;
      const matchesQuery = !normalizedQuery || rec.searchText.includes(normalizedQuery);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, normalizedQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ArchiveFilterCategory, number> = {
      all: ALL_RECORDS.length,
      publications: 0,
      conferences: 0,
      recognition: 0,
      fdp: 0,
      training: 0,
    };
    for (const rec of ALL_RECORDS) {
      counts[rec.category] += 1;
    }
    return counts;
  }, []);

  const resetFilters = () => {
    setQuery('');
    setActiveCategory('all');
  };

  if (mode === 'overview') {
    const supplementalCategories = archiveCategories.filter(
      (c) => c.categoryKey === 'academic-material' || c.categoryKey === 'institutional-records'
    );

    return (
      <section
        id="archive"
        aria-labelledby="archive-overview-heading"
        className="bg-bg-primary text-ink-primary border-b border-border-structural"
      >
        <div className="editorial-container band-compact">
          <div className="editorial-grid items-start gap-y-8 lg:gap-x-12 xl:gap-x-16">
            <header className="col-span-4 md:col-span-6 lg:col-span-4 space-y-4">
              <h2
                id="archive-overview-heading"
                className="type-section font-normal text-ink-primary"
              >
                Document archive
              </h2>
              <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.62] max-w-[34ch]">
                Search and filter all five certificate-supported scholarly and professional
                records alongside institutional ledger statuses.
              </p>
              <div className="pt-1">
                <Link
                  href="/archive"
                  className="motion-surface inline-flex items-center justify-center min-h-[44px] px-5 rounded-subtle bg-accent-primary hover:bg-accent-hover text-white font-editorial-sans text-[14px] font-medium"
                >
                  Search full archive
                </Link>
              </div>
            </header>

            <div className="col-span-4 md:col-span-6 lg:col-span-8">
              <dl className="divide-y divide-border-structural border-y border-border-structural">
                {FILTER_OPTIONS.filter((opt) => opt.key !== 'all').map((opt) => (
                  <div
                    key={opt.key}
                    className="py-4 flex items-baseline justify-between gap-4"
                  >
                    <dt className="font-editorial-serif text-[21px] sm:text-[23px] text-ink-primary font-normal">
                      {opt.label}
                    </dt>
                    <dd className="font-mono-archive text-[13px] text-ink-muted tabular-nums">
                      0{categoryCounts[opt.key]} {categoryCounts[opt.key] === 1 ? 'record' : 'records'}
                    </dd>
                  </div>
                ))}
                {supplementalCategories.map((cat) => (
                  <div
                    key={cat.categoryKey}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  >
                    <dt className="font-editorial-serif text-[21px] sm:text-[23px] text-ink-primary font-normal">
                      {cat.title}
                    </dt>
                    <dd className="font-editorial-sans text-[13px] text-ink-muted">
                      {cat.categoryKey === 'academic-material'
                        ? 'Pending institutional record'
                        : 'Active · CSJMU ID 15971'}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="archive"
      aria-label="Searchable Scholarly Archive"
      className="bg-bg-primary text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container band-editorial space-y-10">
        {/* Search & Category Filter Toolbar */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="w-full max-w-md space-y-1.5">
              <label
                htmlFor="archive-search"
                className="block font-editorial-sans text-[13px] font-medium text-ink-muted"
              >
                Search records
              </label>
              <div className="relative flex items-center border-b border-ink-muted focus-within:border-accent-primary transition-colors">
                <input
                  id="archive-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Title, author, venue, year, or certificate ID"
                  className="w-full min-h-[44px] bg-transparent py-2 pr-16 font-editorial-sans text-[15px] text-ink-primary placeholder:text-ink-muted focus:outline-none"
                />
                {query.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="motion-surface absolute right-0 min-h-[44px] px-2 font-editorial-sans text-[13px] font-medium text-accent-primary hover:text-accent-hover"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <p
              aria-live="polite"
              className="font-editorial-sans text-[13px] text-ink-muted tabular-nums"
            >
              Showing {filteredRecords.length} of {ALL_RECORDS.length} records
            </p>
          </div>

          {/* Horizontal Underline Category Tabs */}
          <nav
            aria-label="Archive Categories"
            className="flex flex-wrap items-center gap-x-6 gap-y-1 border-b border-border-structural"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isActive = activeCategory === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setActiveCategory(opt.key)}
                  aria-pressed={isActive}
                  className={`motion-surface min-h-[44px] pb-2.5 border-b-2 -mb-[1px] font-editorial-sans text-[14px] whitespace-nowrap ${
                    isActive
                      ? 'border-accent-primary text-ink-primary font-medium'
                      : 'border-transparent text-ink-muted hover:text-ink-primary'
                  }`}
                >
                  {opt.label}{' '}
                  <span className="font-mono-archive text-[12px] text-ink-muted tabular-nums ml-1">
                    {categoryCounts[opt.key]}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Filtered Archive Index */}
        {filteredRecords.length === 0 ? (
          <div className="py-12 border-b border-border-structural space-y-4">
            <h2 className="type-compact font-normal text-ink-primary">
              No matching records
            </h2>
            <p className="font-editorial-sans text-[15px] text-ink-secondary max-w-[52ch]">
              No archive entries match the current search query and category filter. Try a broader
              term or reset all filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="motion-surface inline-flex items-center justify-center min-h-[44px] px-5 rounded-subtle bg-accent-primary hover:bg-accent-hover text-white font-editorial-sans text-[14px] font-medium"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div>
            {/* Desktop Column Header */}
            <div
              aria-hidden="true"
              className="hidden md:grid md:grid-cols-12 gap-6 pb-3 border-b border-border-structural font-editorial-sans text-[13px] font-medium text-ink-muted"
            >
              <div className="md:col-span-2">Date</div>
              <div className="md:col-span-5">Record title &amp; provenance</div>
              <div className="md:col-span-2">Venue / issuer</div>
              <div className="md:col-span-2">Type</div>
              <div className="md:col-span-1 text-right">Document</div>
            </div>

            <ol className="divide-y divide-border-structural border-b border-border-structural">
              {filteredRecords.map((rec) => (
                <li
                  key={rec.id}
                  className="py-6 md:grid md:grid-cols-12 gap-y-2.5 md:gap-x-6 items-baseline"
                >
                  {/* Clean paired date + category on mobile; separated columns on desktop */}
                  <div className="flex flex-wrap items-baseline justify-between gap-2 md:block md:col-span-2">
                    <span className="font-mono-archive text-[13px] text-ink-primary tabular-nums">
                      {rec.date}
                    </span>
                    <span className="md:hidden font-editorial-sans text-[12px] text-ink-muted">
                      {rec.categoryLabel}
                    </span>
                  </div>

                  <div className="md:col-span-5 space-y-1.5 min-w-0">
                    <h3 className="font-editorial-serif text-[20px] sm:text-[22px] leading-[1.3] text-ink-primary font-normal">
                      {rec.title}
                    </h3>
                    {rec.authors && (
                      <p className="font-editorial-sans text-[14px] text-ink-primary">
                        {rec.authors}
                      </p>
                    )}
                    <p className="font-editorial-sans text-[14px] text-ink-secondary leading-[1.58]">
                      {rec.summary}
                    </p>
                    {rec.affiliationNote && (
                      <p className="font-editorial-sans text-[13px] text-ink-muted leading-[1.55] pl-3 border-l border-border-structural">
                        {rec.affiliationNote}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2 font-editorial-sans text-[14px] text-ink-secondary leading-[1.55]">
                    {rec.venueOrIssuer}
                  </div>

                  <div className="hidden md:block md:col-span-2 font-editorial-sans text-[13px] text-ink-muted">
                    {rec.categoryLabel}
                  </div>

                  <div className="md:col-span-1 flex md:flex-col md:items-end gap-x-5 gap-y-1 pt-1 md:pt-0">
                    <button
                      type="button"
                      onClick={() => setSelected(rec)}
                      className="motion-underline motion-surface min-h-[44px] md:min-h-[34px] font-editorial-sans text-[13px] font-medium text-accent-primary hover:text-accent-hover whitespace-nowrap"
                    >
                      Inspect
                    </button>
                    {rec.verificationUrl && (
                      <a
                        href={rec.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="motion-underline motion-surface min-h-[44px] md:min-h-[34px] inline-flex items-center font-editorial-sans text-[13px] text-ink-muted hover:text-ink-primary whitespace-nowrap"
                      >
                        Verify ↗
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Quiet Archive Scope Summary (Sentence-case statuses, no dashboard uppercase) */}
        <div className="pt-4 space-y-4">
          <h2 className="font-editorial-sans text-[13px] font-medium text-ink-muted">
            Archive scope
          </h2>
          <dl className="divide-y divide-border-structural border-y border-border-structural">
            {archiveCategories.map((cat) => (
              <div
                key={cat.categoryKey}
                className="py-4 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-6 items-baseline"
              >
                <dt className="md:col-span-4 font-editorial-serif text-[19px] text-ink-primary font-normal">
                  {cat.title}
                </dt>
                <dd className="md:col-span-5 font-editorial-sans text-[14px] text-ink-secondary leading-[1.58]">
                  {cat.description}
                </dd>
                <dd className="md:col-span-3 md:text-right font-editorial-sans text-[13px] text-ink-muted">
                  {formatLedgerStatus(cat.status)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Shared Phase 06 Accessible Document Viewer */}
      <Modal
        isOpen={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.title || ''}
        reference={selected?.reference || ''}
        imageSrc={selected?.certificateSrc || ''}
        imageAlt={selected?.certificateAlt || ''}
        description={selected?.certificateDescription || ''}
        footerLabel="Certificate-supported archive record"
        externalUrl={selected?.verificationUrl}
        externalLabel={selected?.verificationLabel}
      />
    </section>
  );
};
