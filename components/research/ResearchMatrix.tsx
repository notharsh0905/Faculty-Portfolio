import React from 'react';
import { analyticalMatrix } from '@/content/research';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const ResearchMatrix: React.FC = () => {
  return (
    <section className="border-b border-paper-border py-20 sm:py-28 relative" id="matrix">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          category="Methodological Continuum // Research Matrix"
          title="Analytical Domain Matrix"
          classification="SYNTHESIS: INTERESTS × EXPLORATORY THEMES"
        />

        {/* Matrix Table */}
        <div className="overflow-x-auto border border-paper-border bg-paper-base">
          <table className="w-full text-left font-mono-archive text-xs border-collapse">
            <thead>
              <tr className="bg-paper-surface border-b border-paper-border text-[11px] text-charcoal-muted uppercase tracking-wider">
                <th className="p-4 sm:px-6 font-semibold">Domain / Interest</th>
                <th className="p-4 sm:px-6 font-semibold">Core Method</th>
                <th className="p-4 sm:px-6 font-semibold">Observation Plane</th>
                <th className="p-4 sm:px-6 font-semibold">Target Application</th>
                <th className="p-4 sm:px-6 font-semibold">Record Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-paper-border font-editorial-sans text-xs">
              {analyticalMatrix.map((row, idx) => (
                <tr key={idx} className="hover:bg-paper-surface/40 transition-colors">
                  <td className="p-4 sm:px-6 font-mono-archive text-xs text-charcoal-ink font-semibold">
                    {row.domain}
                  </td>
                  <td className="p-4 sm:px-6 text-charcoal-muted">{row.method}</td>
                  <td className="p-4 sm:px-6 text-charcoal-muted">{row.observation}</td>
                  <td className="p-4 sm:px-6 text-charcoal-muted">{row.application}</td>
                  <td className="p-4 sm:px-6 font-mono-archive text-[10px]">
                    {row.statusType === 'verified' ? (
                      <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {row.statusTag}
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-sky-50 text-sky-700 border border-sky-200">
                        {row.statusTag}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-4 font-mono-archive text-[11px] text-slate-500">
          NOTE: &ldquo;Portfolio Exploration&rdquo; denotes conceptual research formulations developed for portfolio presentation. &ldquo;Verified Interest&rdquo; denotes formal taxonomy recorded on the CSJMU university faculty register.
        </div>
      </div>
    </section>
  );
};
