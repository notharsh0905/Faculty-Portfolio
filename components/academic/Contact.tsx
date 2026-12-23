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
      <div className="editorial-container band-compact">
        <div className="editorial-grid items-start gap-y-8 lg:gap-x-12 xl:gap-x-16">
          {/* Primary Correspondence Column */}
          <div className="col-span-4 md:col-span-6 lg:col-span-7 space-y-5 min-w-0">
            <h2
              id="contact-heading"
              className="type-section font-normal text-ink-primary"
            >
              Academic correspondence
            </h2>

            {/* Primary Email Action */}
            <div className="space-y-3 pt-1 min-w-0">
              <a
                href={`mailto:${facultyData.officialEmail}`}
                className="motion-underline inline-block max-w-full font-editorial-serif text-[clamp(1.2rem,1.4vw+0.88rem,1.875rem)] leading-snug text-ink-primary hover:text-accent-primary break-all select-all"
              >
                {facultyData.officialEmail}
              </a>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
                <a
                  href={`mailto:${facultyData.officialEmail}`}
                  className="motion-surface inline-flex items-center justify-center min-h-[44px] px-5 rounded-subtle bg-accent-primary hover:bg-accent-hover text-white font-editorial-sans text-[14px] font-medium"
                >
                  Write directly
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="motion-surface inline-flex items-center justify-center min-h-[44px] px-4 rounded-subtle border border-border-structural bg-surface-document text-ink-primary hover:border-accent-primary hover:text-accent-primary font-editorial-sans text-[14px] font-medium"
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

            {/* Restrained Disclosure for Functional Mailto Draft Composer */}
            <details className="group border-t border-border-structural pt-3 max-w-[58ch]">
              <summary className="cursor-pointer list-none inline-flex items-center gap-2 min-h-[44px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover select-none [&::-webkit-details-marker]:hidden">
                <span>Prepare an email draft</span>
                <svg
                  className="w-4 h-4 transition-transform duration-standard ease-editorial group-open:rotate-180"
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

              <p className="font-editorial-sans text-[13px] text-ink-secondary leading-[1.6] mt-1 mb-5">
                Opens a pre-filled draft in your own email application. You send the message
                directly — this site does not transmit or store correspondence.
              </p>

              <form onSubmit={handleOpenDraft} noValidate className="space-y-5 pb-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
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

                  <div className="space-y-1.5">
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

                <div className="space-y-1.5">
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

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block font-editorial-sans text-[13px] font-medium text-ink-primary"
                  >
                    Message <span className="text-ink-muted font-normal">(required)</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-surface-document border border-border-structural focus:border-accent-primary p-3 font-editorial-sans text-[15px] text-ink-primary leading-[1.55] focus:outline-none transition-colors resize-y"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="font-editorial-sans text-[14px] text-ink-primary pl-3.5 border-l-2 border-accent-primary py-1"
                  >
                    {formError}
                  </p>
                )}

                {draftNotice && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="font-editorial-sans text-[13px] text-ink-secondary pl-3.5 border-l-2 border-accent-primary py-1 leading-[1.55]"
                  >
                    {draftNotice}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                  <button
                    type="submit"
                    className="motion-surface inline-flex items-center justify-center min-h-[44px] px-5 rounded-subtle bg-ink-primary hover:bg-accent-primary text-white font-editorial-sans text-[14px] font-medium"
                  >
                    Open email draft
                  </button>
                  <a
                    href={`mailto:${facultyData.officialEmail}`}
                    className="motion-underline font-editorial-sans text-[13px] text-ink-muted hover:text-accent-primary"
                  >
                    Open blank email
                  </a>
                </div>
              </form>
            </details>
          </div>

          {/* Right Quiet Institutional Details */}
          <dl className="col-span-4 md:col-span-6 lg:col-span-5 lg:border-l lg:border-border-structural lg:pl-10 divide-y divide-border-structural border-y border-border-structural min-w-0">
            <div className="py-3.5 space-y-0.5">
              <dt className="font-editorial-sans text-[12px] text-ink-muted">Affiliation</dt>
              <dd className="font-editorial-sans text-[14px] text-ink-primary leading-[1.55]">
                {facultyData.department}, {facultyData.constituentUnit}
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
              <dd className="font-editorial-sans text-[14px] min-w-0">
                <a
                  href={facultyData.officialProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="motion-underline text-accent-primary hover:text-accent-hover break-words"
                >
                  csjmu.ac.in/all-faculty/gayatri-rajpoot/ ↗
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};
