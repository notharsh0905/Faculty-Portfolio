'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { analyticalMatrix } from '@/content/research';

export const ResearchMatrix: React.FC = () => {
  const [expandedRowId, setExpandedRowId] = useState<string | null>(null);

  const toggleRow = (id: string) => {
    setExpandedRowId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="matrix"
      aria-labelledby="research-matrix-heading"
      className="bg-bg-primary text-ink-primary border-b border-border-structural"
    >
      <div className="editorial-container band-compact space-y-8">
        <header className="space-y-2.5 max-w-[60ch]">
          <h2
            id="research-matrix-heading"
            className="type-compact font-normal text-ink-primary"
          >
            Domains &amp; exploration alignment
          </h2>
          <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.6]">
            Cross-reference of university-documented research domains with conceptual study themes.
            Select any row&apos;s notes button for provenance context.
          </p>
        </header>

        {/* Semantic Table (Native table semantics preserved — no role="button" on <tr>) */}
        <div className="overflow-x-auto border-y border-border-structural">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="border-b border-border-structural text-[13px] font-editorial-sans text-ink-muted">
                <th scope="col" className="py-3.5 pr-6 font-medium">
                  Research domain
                </th>
                <th scope="col" className="py-3.5 pr-6 font-medium">
                  Disciplinary context
                </th>
                <th scope="col" className="py-3.5 pr-6 font-medium">
                  Related exploration theme
                </th>
                <th scope="col" className="py-3.5 text-right font-medium">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-structural">
              {analyticalMatrix.map((row) => {
                const isExpanded = expandedRowId === row.id;
                const detailsId = `matrix-details-${row.id}`;

                return (
                  <React.Fragment key={row.id}>
                    <tr className={isExpanded ? 'bg-surface-secondary' : ''}>
                      <th
                        scope="row"
                        className="py-4 pr-6 font-editorial-serif text-[19px] font-normal text-ink-primary align-top"
                      >
                        {row.domain}
                      </th>
                      <td className="py-4 pr-6 font-editorial-sans text-[14px] text-ink-secondary leading-[1.58] align-top max-w-[32ch]">
                        {row.domainContext}
                      </td>
                      <td className="py-4 pr-6 font-editorial-sans text-[14px] text-ink-secondary leading-[1.58] align-top max-w-[30ch]">
                        {row.portfolioExploration}
                      </td>
                      <td className="py-4 text-right align-top whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => toggleRow(row.id)}
                          aria-expanded={isExpanded}
                          aria-controls={detailsId}
                          className="motion-surface inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-2 font-editorial-sans text-[13px] font-medium text-accent-primary hover:text-accent-hover"
                        >
                          <span>{isExpanded ? 'Hide' : 'Details'}</span>
                          <span aria-hidden="true">{isExpanded ? '−' : '+'}</span>
                        </button>
                      </td>
                    </tr>

                    {isExpanded && (
                      <tr id={detailsId} className="bg-surface-secondary">
                        <td colSpan={4} className="py-4 px-4 sm:px-6">
                          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                            <div className="space-y-1 max-w-[68ch]">
                              <p className="font-editorial-sans text-[12px] font-medium text-ink-muted">
                                Record basis: CSJMU faculty portal (ID 15971)
                              </p>
                              <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.6]">
                                {row.extendedDetails}
                              </p>
                            </div>
                            <Link
                              href={`/observatory?domain=${row.observatoryDomainId}`}
                              className="motion-underline motion-surface inline-flex items-center min-h-[44px] sm:min-h-[34px] shrink-0 font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover"
                            >
                              Open in Observatory
                            </Link>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
