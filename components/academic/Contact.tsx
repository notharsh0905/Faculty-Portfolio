'use client';

import React, { useEffect, useRef, useState } from 'react';
import { facultyData } from '@/content/faculty';

export const Contact: React.FC = () => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [draftNotice, setDraftNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(facultyData.officialEmail);
      setCopyStatus('copied');
      timerRef.current = window.setTimeout(() => setCopyStatus('idle'), 3000);
    } catch {
      setCopyStatus('error');
      timerRef.current = window.setTimeout(() => setCopyStatus('idle'), 4500);
    }
  };

  const handleOpenDraft = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setDraftNotice(null);

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      setFormError('Please complete your name, email address, subject, and message.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    const bodyText = `${message}\n\n—\n${name}\n${email}`;
    const params = new URLSearchParams({
      subject,
      body: bodyText,
    });
    const encodedQuery = params.toString().replace(/\+/g, '%20');
    const mailtoUrl = `mailto:${facultyData.officialEmail}?${encodedQuery}`;

    setDraftNotice(
      'Your email application should open with this draft addressed to the institutional email. Review and send it there — this website does not transmit or store messages.'
    );
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-bg-primary text-ink-primary"
    >
      <div className="editorial-container editorial-section">
        <div className="editorial-grid items-start gap-y-12 lg:gap-x-12 xl:gap-x-16">
          {/* Left Column: Primary Institutional Contact & Address */}
          <div className="col-span-4 md:col-span-6 lg:col-span-5 space-y-10">
            <header className="space-y-4">
              <p className="font-editorial-sans text-meta font-medium text-accent-primary tracking-[0.04em]">
                08 — Correspondence
              </p>
              <h2
                id="contact-heading"
                className="type-section-heading font-normal text-ink-primary"
              >
                Academic correspondence
              </h2>
              <p className="font-editorial-sans text-[15px] text-ink-secondary leading-[1.65] max-w-[40ch]">
                For scholarly inquiries, academic collaboration, or departmental matters, please
                write directly to the official institutional email address below.
              </p>
            </header>

            {/* Primary Email Block */}
            <div className="space-y-4 pt-6 border-t border-border-structural">
              <p className="font-editorial-sans text-[12px] font-medium text-ink-muted tracking-[0.03em]">
                Official institutional email
              </p>
              <p className="font-editorial-serif text-[clamp(1.25rem,1.2vw+0.9rem,1.7rem)] leading-snug text-ink-primary break-all select-all">
                {facultyData.officialEmail}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
                <a
                  href={`mailto:${facultyData.officialEmail}`}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-subtle bg-accent-primary hover:bg-accent-hover text-white font-editorial-sans text-[14px] font-medium transition-colors duration-standard ease-editorial"
                >
                  Write directly ↗
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-subtle border border-border-structural bg-surface-document text-ink-primary hover:border-accent-primary hover:text-accent-primary font-editorial-sans text-[14px] font-medium transition-colors duration-micro ease-editorial"
                >
                  {copyStatus === 'copied' ? 'Copied' : 'Copy address'}
                </button>
              </div>

              <p
                role="status"
                aria-live="polite"
                className="font-editorial-sans text-[13px] text-ink-muted min-h-[1.25rem]"
              >
                {copyStatus === 'copied'
                  ? 'Institutional email address copied to clipboard.'
                  : copyStatus === 'error'
                  ? 'Copy unavailable in this browser context. Please select the address above.'
                  : ''}
              </p>
            </div>

            {/* Documented Institutional Details */}
            <dl className="divide-y divide-border-structural border-y border-border-structural">
              <div className="py-3.5 space-y-0.5">
                <dt className="font-editorial-sans text-[12px] text-ink-muted">Faculty</dt>
                <dd className="font-editorial-sans text-[15px] text-ink-primary">
                  {facultyData.name} · {facultyData.designation}, {facultyData.qualification}
                </dd>
              </div>
              <div className="py-3.5 space-y-0.5">
                <dt className="font-editorial-sans text-[12px] text-ink-muted">Affiliation</dt>
                <dd className="font-editorial-sans text-[14px] text-ink-primary leading-[1.6]">
                  {facultyData.department}
                  <br />
                  {facultyData.constituentUnit}
                  <br />
                  {facultyData.institution}
                </dd>
              </div>
              <div className="py-3.5 space-y-0.5">
                <dt className="font-editorial-sans text-[12px] text-ink-muted">Campus address</dt>
                <dd className="font-editorial-sans text-[14px] text-ink-secondary">
                  {facultyData.campusLocation}
                </dd>
              </div>
              <div className="py-3.5 space-y-0.5">
                <dt className="font-editorial-sans text-[12px] text-ink-muted">
                  Official university profile
                </dt>
                <dd className="font-editorial-sans text-[14px]">
                  <a
                    href={facultyData.officialProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-primary hover:text-accent-hover underline-offset-4 hover:underline break-words"
                  >
                    csjmu.ac.in/all-faculty/gayatri-rajpoot/ ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Honest Mailto Email Draft Composer */}
          <div className="col-span-4 md:col-span-6 lg:col-span-7 lg:pl-8 xl:pl-14">
            <div className="space-y-2 pb-6 border-b border-border-structural">
              <h3 className="font-editorial-serif text-[26px] sm:text-[30px] leading-tight text-ink-primary font-normal">
                Prepare an email draft
              </h3>
              <p className="font-editorial-sans text-[14px] text-ink-secondary leading-[1.6] max-w-[54ch]">
                This helper opens a pre-filled draft in your email client. You send the message
                directly from your own inbox — nothing is submitted to a server.
              </p>
            </div>

            <form
              onSubmit={handleOpenDraft}
              noValidate
              className="pt-8 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block font-editorial-sans text-[13px] font-medium text-ink-primary"
                  >
                    Your name <span className="text-ink-muted font-normal">(required)</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full min-h-[44px] bg-transparent border-b border-ink-muted focus:border-accent-primary py-2 font-editorial-sans text-[15px] text-ink-primary focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block font-editorial-sans text-[13px] font-medium text-ink-primary"
                  >
                    Your email <span className="text-ink-muted font-normal">(required)</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full min-h-[44px] bg-transparent border-b border-ink-muted focus:border-accent-primary py-2 font-editorial-sans text-[15px] text-ink-primary focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-subject"
                  className="block font-editorial-sans text-[13px] font-medium text-ink-primary"
                >
                  Subject <span className="text-ink-muted font-normal">(required)</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full min-h-[44px] bg-transparent border-b border-ink-muted focus:border-accent-primary py-2 font-editorial-sans text-[15px] text-ink-primary focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block font-editorial-sans text-[13px] font-medium text-ink-primary"
                >
                  Message <span className="text-ink-muted font-normal">(required)</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-surface-document border border-border-structural focus:border-accent-primary p-3.5 font-editorial-sans text-[15px] text-ink-primary leading-[1.6] focus:outline-none transition-colors resize-y"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="font-editorial-sans text-[14px] text-ink-primary pl-4 border-l-2 border-accent-primary py-1"
                >
                  {formError}
                </p>
              )}

              {draftNotice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="font-editorial-sans text-[14px] text-ink-secondary pl-4 border-l-2 border-accent-primary py-1 leading-[1.6]"
                >
                  {draftNotice}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-subtle bg-ink-primary hover:bg-accent-primary text-white font-editorial-sans text-[15px] font-medium transition-colors duration-standard ease-editorial"
                >
                  Open email draft
                </button>
                <a
                  href={`mailto:${facultyData.officialEmail}`}
                  className="font-editorial-sans text-[14px] text-ink-muted hover:text-accent-primary underline-offset-4 hover:underline transition-colors"
                >
                  Open blank email instead
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
