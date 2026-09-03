'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { analyticalMatrix } from '@/content/research';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const ResearchMatrix: React.FC = () => {
  const [expandedRowId, setExpandedRowId] = useState<string | null>(null);

  const toggleRow = (id: string) => {
    setExpandedRowId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="border-b border-paper-border py-20 sm:py-28 relative" id="matrix">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="Methodological Index // Research Matrix"
          title="Academic Research Index"
          classification="STRUCTURED TAXONOMY // EXPANDABLE LEDGER"
        />

        {/* Academic Research Index Table */}
        <div className="border border-paper-border bg-paper-base overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono-archive text-xs border-collapse">
              <thead>
                <tr className="bg-paper-surface border-b border-paper-border text-[11px] text-charcoal-muted uppercase tracking-wider">
                  <th className="p-4 sm:px-6 font-semibold">Domain</th>
                  <th className="p-4 sm:px-6 font-semibold">Classification</th>
                  <th className="p-4 sm:px-6 font-semibold">Domain Context</th>
                  <th className="p-4 sm:px-6 font-semibold">Portfolio Exploration</th>
                  <th className="p-4 sm:px-6 font-semibold text-right">Status / Expand</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-border font-editorial-sans text-xs">
                {analyticalMatrix.map((row) => {
                  const isExpanded = expandedRowId === row.id;

                  return (
                    <React.Fragment key={row.id}>
                      <tr
                        onClick={() => toggleRow(row.id)}
                        className={`cursor-pointer transition-colors ${
                          isExpanded
                            ? 'bg-paper-surface/60'
                            : 'hover:bg-paper-surface/40'
                        }`}
                        role="button"
                        aria-expanded={isExpanded}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleRow(row.id);
                          }
                        }}
                      >
                        <td className="p-4 sm:px-6 font-mono-archive text-xs text-charcoal-ink font-semibold whitespace-nowrap">
                          {row.domain}
                        </td>
                        <td className="p-4 sm:px-6 font-mono-archive text-[10px] text-slate-500 uppercase">
                          {row.classification}
                        </td>
                        <td className="p-4 sm:px-6 text-charcoal-muted max-w-xs truncate font-light">
                          {row.domainContext}
                        </td>
                        <td className="p-4 sm:px-6 text-charcoal-muted max-w-xs truncate font-light">
                          {row.portfolioExploration}
                        </td>
                        <td className="p-4 sm:px-6 font-mono-archive text-[10px] text-right whitespace-nowrap">
                          <span className="inline-flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200">
                              {row.statusTag}
                            </span>
                            <span className="text-telemetry-cerulean font-bold">
                              {isExpanded ? '−' : '+'}
                            </span>
                          </span>
                        </td>
                      </tr>

                      {/* Expandable Ledger Row */}
                      {isExpanded && (
                        <tr className="bg-paper-surface/30">
                          <td colSpan={5} className="p-6 sm:px-10 border-b border-paper-border space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono-archive text-xs">
                              <div className="space-y-1">
                                <div className="text-[10px] text-telemetry-cerulean uppercase tracking-widest font-semibold">
                                  DISCIPLINARY CONTEXT
                                </div>
                                <p className="font-editorial-sans text-xs text-charcoal-ink leading-relaxed">
                                  {row.domainContext}
                                </p>
                              </div>

                              <div className="space-y-1">
                                <div className="text-[10px] text-telemetry-cerulean uppercase tracking-widest font-semibold">
                                  PORTFOLIO INQUIRY THEME
                                </div>
                                <p className="font-editorial-sans text-xs text-charcoal-ink leading-relaxed">
                                  {row.portfolioExploration}
                                </p>
                              </div>

                              <div className="space-y-2 flex flex-col justify-between">
                                <div>
                                  <div className="text-[10px] text-telemetry-cerulean uppercase tracking-widest font-semibold mb-1">
                                    SPATIAL REPOSITORY LINK
                                  </div>
                                  <Link
                                    href={`/observatory?domain=${row.observatoryDomainId}`}
                                    className="inline-flex items-center gap-1.5 text-xs text-telemetry-cerulean hover:underline uppercase tracking-wider font-semibold"
                                  >
                                    <span>Open In Observatory</span>
                                    <span>→</span>
                                  </Link>
                                </div>
                                <div className="text-[10px] text-slate-500">
                                  STATUS: VERIFIED ON UNIVERSITY REGISTER
                                </div>
                              </div>
                            </div>

                            <div className="pt-2 text-xs font-editorial-sans text-charcoal-muted leading-relaxed border-t border-paper-border/60">
                              {row.extendedDetails}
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

        <div className="pt-4 font-mono-archive text-[11px] text-slate-500 flex items-center justify-between">
          <span>INTERACTION // CLICK ROW TO EXPAND ACADEMIC SPECIFICATION LEDGER</span>
          <span className="hidden sm:inline-block">SOURCE // CSJMU REGISTER ID: 15971</span>
        </div>
      </div>
    </section>
  );
};
