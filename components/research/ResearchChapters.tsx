'use client';

import React, { useState, useEffect } from 'react';
import { explorationsList } from '@/content/research';
import { Modal } from '@/components/ui/Modal';

export const ResearchChapters: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState<string>('chapter-01');
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    reference: string;
    imageSrc: string;
    imageAlt: string;
    description: string;
  }>({
    isOpen: false,
    title: '',
    reference: '',
    imageSrc: '',
    imageAlt: '',
    description: '',
  });

  useEffect(() => {
    const chapters = document.querySelectorAll('.research-chapter');
    if (!chapters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: '-20% 0px -50% 0px', threshold: 0.1 }
    );

    chapters.forEach((ch) => observer.observe(ch));

    return () => observer.disconnect();
  }, []);

  const openInspectionModal = (exp: (typeof explorationsList)[0]) => {
    setModalState({
      isOpen: true,
      title: `${exp.plateNumber}: ${exp.title}`,
      reference: exp.plateNumber,
      imageSrc: exp.imageSrc,
      imageAlt: exp.imageAlt,
      description: `${exp.imageDesc} — ${exp.sourceStatus}.`,
    });
  };

  return (
    <section className="border-b border-paper-border relative" id="research">
      {/* Section Foreword / Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-20 sm:pt-24 pb-12 border-b border-paper-border">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-editorial-sans text-xs uppercase tracking-[0.25em] text-telemetry-cerulean font-semibold block mb-3">
              Portfolio Research Explorations
            </span>
            <h2 className="font-editorial-serif text-4xl sm:text-6xl font-light text-charcoal-ink tracking-tight">
              Conceptual Investigation Themes
            </h2>
          </div>
          <p className="font-editorial-sans text-sm sm:text-base text-charcoal-muted max-w-md font-light leading-relaxed">
            These are conceptual research themes developed for the presentation of the portfolio and
            should not be interpreted as verified publications, funded projects, datasets, or
            institutional research outputs.
          </p>
        </div>

        {/* Transparency Notice */}
        <div className="mt-8 p-4 bg-paper-surface border border-paper-border font-mono-archive text-xs text-charcoal-muted flex items-start gap-3">
          <span className="text-amber-700 font-bold">ℹ</span>
          <p>
            <span className="font-semibold text-charcoal-ink uppercase">PORTFOLIO INTEGRITY NOTICE:</span>{' '}
            The three investigation themes below present problem formulations and observation plates
            compiled for portfolio study. They illustrate theoretical intersections of computational
            vision and physical domains without asserting completed university grants or peer-reviewed
            publications.
          </p>
        </div>
      </div>

      {/* Main Sticky Layout Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Column: Continuous Exploration Index */}
          <aside
            className="lg:col-span-4 sticky top-24 pt-10 pb-8 z-20 border-b lg:border-b-0 lg:border-r border-paper-border bg-paper-base/95 backdrop-blur-sm lg:pr-8"
            aria-label="Research Explorations Index"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-paper-border">
                <span className="font-mono-archive text-[11px] uppercase tracking-[0.2em] text-charcoal-muted font-medium">
                  Index // Conceptual Themes
                </span>
                <span className="font-mono-archive text-[10px] text-telemetry-cerulean font-semibold">
                  03 PLATES
                </span>
              </div>

              <div className="font-mono-archive text-[10px] tracking-widest text-slate-500 uppercase flex items-center gap-1.5 py-1.5 px-2.5 border border-paper-border bg-paper-surface/60">
                <span className="text-telemetry-cerulean font-semibold">TAXONOMY:</span>
                <span>Surface</span>
                <span className="text-slate-400">→</span>
                <span>Environment</span>
                <span className="text-slate-400">→</span>
                <span>Space</span>
              </div>

              <nav className="space-y-4" id="research-nav">
                {explorationsList.map((exp) => {
                  const isActive = activeChapter === exp.id;
                  return (
                    <a
                      key={exp.id}
                      href={`#${exp.id}`}
                      className={`index-nav-item block border-l-2 py-2 text-left group ${
                        isActive
                          ? 'active border-telemetry-cerulean pl-4'
                          : 'inactive border-transparent pl-3'
                      }`}
                    >
                      <div
                        className={`font-mono-archive text-[11px] uppercase tracking-widest mb-1 font-semibold ${
                          isActive ? 'text-telemetry-cerulean' : 'text-slate-400'
                        }`}
                      >
                        {exp.plateNumber} // {exp.themeLabel}
                      </div>
                      <div className="font-editorial-serif text-base sm:text-lg text-charcoal-ink font-normal leading-snug group-hover:text-telemetry-cerulean transition-colors">
                        {exp.title}
                      </div>
                    </a>
                  );
                })}
              </nav>

              <div className="pt-6 border-t border-paper-border hidden lg:block text-[11px] font-mono-archive text-slate-400 space-y-1.5">
                <div>FRAMEWORK: PROBLEM → DOMAIN → METHODOLOGY</div>
                <div className="text-slate-500">CLASSIFICATION: PORTFOLIO EXPLORATION</div>
                <div className="text-slate-500">METHODOLOGY NOT INSTITUTIONALLY VERIFIED</div>
              </div>
            </div>
          </aside>

          {/* Right Column: Scrollable Research Chapters & Archival Observation Plates */}
          <div className="lg:col-span-8 pt-8 lg:pt-10 pb-20 space-y-24 sm:space-y-32">
            {explorationsList.map((exp, index) => (
              <article
                key={exp.id}
                id={exp.id}
                className={`research-chapter scroll-mt-24 space-y-8 ${
                  index > 0 ? 'border-t border-paper-border pt-16 sm:pt-20' : ''
                }`}
              >
                <div className="flex items-baseline justify-between border-b border-paper-border pb-3">
                  <div className="flex items-baseline gap-4">
                    <span className="font-editorial-serif text-5xl sm:text-6xl text-slate-300 font-light select-none">
                      {exp.chapterNumber}
                    </span>
                    <span className="font-mono-archive text-xs uppercase tracking-[0.2em] text-telemetry-cerulean font-semibold">
                      {exp.plateNumber} · {exp.themeLabel}
                    </span>
                  </div>
                  <span className="font-mono-archive text-[11px] text-slate-400 uppercase tracking-widest">
                    THEME 0{index + 1}.0
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-editorial-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal-ink font-normal leading-tight tracking-tight">
                    {exp.title}
                  </h3>
                  <div>
                    <span className="inline-flex items-center gap-2 font-mono-archive text-[11px] tracking-wider uppercase text-amber-800 bg-amber-50 px-3 py-1 border border-amber-200 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                      <span>{exp.statusNotice}</span>
                    </span>
                  </div>
                </div>

                {/* Archival Specification Matrix */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border border-paper-border p-6 bg-paper-surface/40 font-mono-archive text-xs">
                  <div className="space-y-1 sm:border-r sm:border-paper-border sm:pr-4">
                    <div className="text-[10px] text-telemetry-cerulean font-semibold uppercase tracking-wider">
                      RESEARCH QUESTION
                    </div>
                    <p className="font-editorial-sans text-sm text-charcoal-ink font-normal leading-relaxed">
                      {exp.researchQuestion}
                    </p>
                  </div>
                  <div className="space-y-1 sm:pl-2">
                    <div className="text-[10px] text-telemetry-cerulean font-semibold uppercase tracking-wider">
                      WHY IT MATTERS
                    </div>
                    <p className="font-editorial-sans text-sm text-charcoal-ink font-normal leading-relaxed">
                      {exp.whyItMatters}
                    </p>
                  </div>
                  <div className="space-y-1 sm:border-r sm:border-paper-border sm:pr-4 pt-3 border-t border-paper-border sm:border-t">
                    <div className="text-[10px] text-telemetry-cerulean font-semibold uppercase tracking-wider">
                      OBSERVATION DOMAIN
                    </div>
                    <p className="font-editorial-sans text-sm text-charcoal-ink font-normal leading-relaxed">
                      {exp.observationDomain}
                    </p>
                  </div>
                  <div className="space-y-1 sm:pl-2 pt-3 border-t border-paper-border sm:border-t">
                    <div className="text-[10px] text-telemetry-cerulean font-semibold uppercase tracking-wider">
                      COMPUTATIONAL DIRECTION
                    </div>
                    <p className="font-editorial-sans text-sm text-charcoal-ink font-normal leading-relaxed">
                      {exp.computationalDirection}
                    </p>
                  </div>
                </div>

                {/* Archival Observation Plate Frame */}
                <div className="relative coord-mark coord-tl coord-tr coord-bl coord-br pt-2">
                  <figure className="relative overflow-hidden border border-paper-border bg-paper-surface group">
                    <div className="relative">
                      <img
                        alt={exp.imageAlt}
                        src={exp.imageSrc}
                        className="w-full h-auto aspect-[16/10] object-cover filter contrast-[1.03] transition-transform duration-500 group-hover:scale-[1.01]"
                      />

                      <button
                        type="button"
                        onClick={() => openInspectionModal(exp)}
                        className="open-modal-btn absolute bottom-3 right-3 bg-obsidian-base/85 hover:bg-obsidian-base text-white text-[10px] font-mono-archive tracking-widest uppercase px-3 py-1.5 border border-slate-700/80 backdrop-blur-sm transition-colors"
                        aria-label={`Inspect ${exp.plateNumber}`}
                      >
                        Inspect Plate ↗
                      </button>
                    </div>

                    {/* Archival Metadata Figcaption */}
                    <figcaption className="p-4 text-[11px] font-mono-archive text-charcoal-muted border-t border-paper-border bg-paper-base flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="space-x-2">
                        <span className="font-semibold text-charcoal-ink">{exp.plateNumber}</span>
                        <span className="text-slate-400">·</span>
                        <span>{exp.imageCaption}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-telemetry-cerulean font-medium shrink-0">
                          {exp.sourceStatus}
                        </span>
                      </div>
                    </figcaption>
                  </figure>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Observation Plate Inspection Modal */}
      <Modal
        isOpen={modalState.isOpen}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
        title={modalState.title}
        reference={modalState.reference}
        imageSrc={modalState.imageSrc}
        imageAlt={modalState.imageAlt}
        description={modalState.description}
      />
    </section>
  );
};
