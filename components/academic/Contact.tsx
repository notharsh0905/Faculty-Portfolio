'use client';

import React, { useState } from 'react';
import { facultyData } from '@/content/faculty';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const Contact: React.FC = () => {
  const [copySuccess, setCopySuccess] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    affiliation: '',
    email: '',
    topic: 'Academic Inquiry / Collaboration',
    message: '',
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(facultyData.officialEmail);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section className="py-20 sm:py-28 bg-[#0a0e13] text-white relative" id="contact">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionLabel
          isDark
          category="Academic Correspondence // Institutional Channel"
          title="Institutional Contact &amp; Inquiry"
          classification="CHANNEL: OFFICIAL UNIVERSITY CORRESPONDENCE"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Official Contact Card */}
          <div className="lg:col-span-6 space-y-8">
            <p className="font-editorial-serif text-xl sm:text-2xl text-slate-300 font-light leading-relaxed">
              For academic inquiries, departmental matters, student thesis advisement, and scholarly
              collaboration, please direct correspondence to the verified institutional email address.
            </p>

            <div className="border border-grid-dark bg-obsidian-surface p-6 sm:p-8 space-y-6 coord-mark coord-tl coord-tr">
              <div className="space-y-1">
                <span className="font-mono-archive text-[10px] uppercase tracking-widest text-telemetry-cyan font-semibold">
                  OFFICIAL INSTITUTIONAL EMAIL
                </span>
                <div className="font-mono-archive text-lg sm:text-xl text-white font-medium break-all">
                  {facultyData.officialEmail}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-4 py-2.5 bg-telemetry-cerulean text-white font-mono-archive text-xs uppercase tracking-wider hover:bg-sky-600 transition-colors font-medium"
                >
                  {copySuccess ? 'COPIED TO CLIPBOARD!' : 'Copy Institutional Address'}
                </button>
                <a
                  className="px-4 py-2.5 border border-slate-700 text-slate-300 font-mono-archive text-xs uppercase tracking-wider hover:text-white hover:border-slate-500 transition-colors"
                  href={`mailto:${facultyData.officialEmail}`}
                >
                  Open Mail Client ↗
                </a>
              </div>
            </div>

            {/* Official Departmental Coordinates */}
            <div className="border border-grid-dark bg-obsidian-surface/60 p-6 font-mono-archive text-xs space-y-2 text-slate-400">
              <div className="text-[10px] text-telemetry-cyan uppercase tracking-widest font-semibold">
                DEPARTMENTAL COORDINATES
              </div>
              <div className="text-white font-editorial-serif text-base">
                Department of Computer Science
              </div>
              <div>University Institute of Engineering &amp; Technology (UIET)</div>
              <div>Chhatrapati Shahu Ji Maharaj University</div>
              <div>{facultyData.campusLocation}</div>
              <div className="pt-2 text-slate-500">
                Official Faculty ID: 15971 · State University of Uttar Pradesh
              </div>
            </div>
          </div>

          {/* Right Column: Academic Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="border border-grid-dark bg-obsidian-surface p-6 sm:p-8 space-y-6">
              <div className="border-b border-grid-dark pb-4">
                <span className="font-mono-archive text-[10px] text-telemetry-cyan uppercase tracking-widest font-semibold block mb-1">
                  CORRESPONDENCE DISPATCH
                </span>
                <h3 className="font-editorial-serif text-2xl text-white font-normal">
                  Academic Inquiry Transmission
                </h3>
              </div>

              {formSubmitted ? (
                <div className="p-6 border border-emerald-500/40 bg-emerald-950/20 text-emerald-300 font-mono-archive text-xs space-y-2">
                  <div className="font-semibold text-emerald-400">
                    TRANSMISSION RECORDED FOR CLIENT DISPATCH
                  </div>
                  <p className="font-editorial-sans text-slate-300 text-sm">
                    Thank you. Your message draft has been prepared. Please confirm via direct email to{' '}
                    <a className="text-emerald-400 underline" href={`mailto:${facultyData.officialEmail}`}>
                      {facultyData.officialEmail}
                    </a>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono-archive text-xs">
                  <div>
                    <label htmlFor="form-name" className="block text-slate-400 mb-1.5 uppercase text-[11px]">
                      Sender Name
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Dr. A. Sharma / Scholar"
                      className="w-full bg-obsidian-base border border-slate-700 px-3.5 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-telemetry-cyan font-editorial-sans text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="form-affiliation" className="block text-slate-400 mb-1.5 uppercase text-[11px]">
                      Academic / Institutional Affiliation
                    </label>
                    <input
                      id="form-affiliation"
                      type="text"
                      value={formData.affiliation}
                      onChange={(e) => setFormData({ ...formData, affiliation: e.target.value })}
                      placeholder="University / Institute / Organization"
                      className="w-full bg-obsidian-base border border-slate-700 px-3.5 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-telemetry-cyan font-editorial-sans text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="form-email" className="block text-slate-400 mb-1.5 uppercase text-[11px]">
                      Institutional Email Address
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@institution.edu"
                      className="w-full bg-obsidian-base border border-slate-700 px-3.5 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-telemetry-cyan font-editorial-sans text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="form-topic" className="block text-slate-400 mb-1.5 uppercase text-[11px]">
                      Inquiry Classification
                    </label>
                    <select
                      id="form-topic"
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full bg-obsidian-base border border-slate-700 px-3.5 py-2.5 text-white focus:outline-none focus:border-telemetry-cyan font-editorial-sans text-sm"
                    >
                      <option>Academic Inquiry / Collaboration</option>
                      <option>Undergraduate Pedagogy / Coursework</option>
                      <option>Research Methodology Exploration</option>
                      <option>Departmental Administrative Query</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="form-msg" className="block text-slate-400 mb-1.5 uppercase text-[11px]">
                      Message Dossier
                    </label>
                    <textarea
                      id="form-msg"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Enter academic inquiry or research correspondence details..."
                      className="w-full bg-obsidian-base border border-slate-700 px-3.5 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-telemetry-cyan font-editorial-sans text-sm"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-telemetry-cerulean text-white font-mono-archive text-xs uppercase tracking-widest hover:bg-sky-600 transition-colors font-semibold"
                  >
                    Transmit Inquiry Dossier →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
