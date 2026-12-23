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
      <div className="editorial-container editorial-section">
        <header className="editorial-grid items-end gap-y-4 mb-12">
          <div className="col-span-4 md:col-span-6 lg:col-span-7 space-y-3">
            <p className="font-editorial-sans text-meta font-medium text-accent-primary tracking-[0.04em]">
              Research index
            </p>
            <h2
              id="research-matrix-heading"
              className="type-section-heading font-normal text-ink-primary"
            >
              Domains &amp; exploration alignment
            </h2>
          </div>
          <p className="col-span-4 md:col-span-6 lg:col-span-5 font-editorial-sans text-[14px] text-ink-muted leading-relaxed lg:text-right">
            Cross-reference of university-documented research domains with conceptual study themes.
            Select any domain button to read additional notes.
          </p>
        </header>

        {/* Semantic Table (Native table semantics preserved — no role="button" on <tr>) */}
        <div className="overflow-x-auto border-y border-border-structural">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="border-b border-border-structural text-[13px] font-editorial-sans font-medium text-ink-muted">
                <th scope="col" className="py-4 pr-6 font-medium">
                  Research domain
                </th>
                <th scope="col" className="py-4 pr-6 font-medium">
                  Disciplinary context
                </th>
                <th scope="col" className="py-4 pr-6 font-medium">
                  Related exploration theme
                </th>
                <th scope="col" className="py-4 text-right font-medium">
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
                        className="py-5 pr-6 font-editorial-serif text-[19px] font-normal text-ink-primary align-top"
                      >
                        {row.domain}
                      </th>
                      <td className="py-5 pr-6 font-editorial-sans text-[14px] text-ink-secondary leading-[1.6] align-top max-w-[30ch]">
                        {row.domainContext}
                      </td>
                      <td className="py-5 pr-6 font-editorial-sans text-[14px] text-ink-secondary leading-[1.6] align-top max-w-[28ch]">
                        {row.portfolioExploration}
                      </td>
                      <td className="py-5 text-right align-top whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => toggleRow(row.id)}
                          aria-expanded={isExpanded}
                          aria-controls={detailsId}
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-2 font-editorial-sans text-[13px] font-medium text-accent-primary hover:text-accent-hover transition-colors duration-micro ease-editorial"
                        >
                          <span>{isExpanded ? 'Hide' : 'Details'}</span>
                          <span aria-hidden="true">{isExpanded ? '−' : '+'}</span>
                        </button>
                      </td>
                    </tr>

                    {isExpanded && (
                      <tr id={detailsId} className="bg-surface-secondary">
                        <td colSpan={4} className="py-5 px-4 sm:px-6">
                          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                            <div className="space-y-1.5 max-w-[68ch]">
                              <p className="font-editorial-sans text-[12px] font-medium text-ink-muted tracking-[0.03em]">
                                Record basis: CSJMU faculty portal (ID 15971)
                              </p>
                              <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.65]">
                                {row.extendedDetails}
                              </p>
                            </div>
                            <Link
                              href={`/observatory?domain=${row.observatoryDomainId}`}
                              className="inline-flex items-center gap-1.5 shrink-0 font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover underline-offset-4 hover:underline"
                            >
                              <span>Open in Observatory</span>
                              <span aria-hidden="true">→</span>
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
