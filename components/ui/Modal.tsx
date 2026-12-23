'use client';

import React, { useEffect, useRef } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  reference: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
  footerLabel?: string;
  externalUrl?: string;
  externalLabel?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  reference,
  imageSrc,
  imageAlt,
  description,
  footerLabel = 'Document record',
  externalUrl,
  externalLabel,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (triggerRef.current && document.body.contains(triggerRef.current)) {
        triggerRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 animate-fade-in"
      style={{ backgroundColor: 'rgba(17, 24, 32, 0.72)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-5xl max-h-[92vh] bg-surface-document text-ink-primary border border-border-structural flex flex-col overflow-hidden shadow-xl"
      >
        {/* Archival Viewer Header */}
        <div className="px-5 py-4 sm:px-7 bg-bg-primary border-b border-border-structural flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <p className="font-mono-archive text-[12px] text-ink-muted tracking-[0.02em]">
              {reference}
            </p>
            <h3
              id="modal-title"
              className="font-editorial-serif text-[20px] sm:text-[24px] leading-snug text-ink-primary font-normal"
            >
              {title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close document viewer"
            className="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 rounded-subtle border border-border-structural bg-surface-document text-ink-primary hover:border-accent-primary hover:text-accent-primary font-editorial-sans text-[13px] font-medium transition-colors duration-micro ease-editorial"
          >
            <span className="hidden sm:inline">Close</span>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Complete Uncropped Document Framing */}
        <div className="flex-1 overflow-auto bg-surface-secondary p-4 sm:p-8 flex items-center justify-center">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={imageAlt}
              className="block max-h-[66vh] max-w-full w-auto h-auto object-contain bg-surface-document border border-border-structural shadow-sm"
            />
          ) : (
            <p className="font-editorial-sans text-[14px] text-ink-muted py-12">
              Document preview unavailable.
            </p>
          )}
        </div>

        {/* Caption & Document Actions Footer */}
        <div className="px-5 py-4 sm:px-7 bg-bg-primary border-t border-border-structural flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1 max-w-[66ch]">
            <p className="font-editorial-sans text-[12px] font-medium text-ink-muted tracking-[0.03em]">
              {footerLabel}
            </p>
            <p
              id="modal-description"
              className="font-editorial-sans text-[13px] sm:text-[14px] text-ink-secondary leading-[1.6]"
            >
              {description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {imageSrc && (
              <a
                href={imageSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-subtle border border-border-structural bg-surface-document text-ink-primary hover:border-accent-primary hover:text-accent-primary font-editorial-sans text-[13px] font-medium transition-colors duration-micro ease-editorial"
              >
                Open original ↗
              </a>
            )}
            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-subtle bg-accent-primary hover:bg-accent-hover text-white font-editorial-sans text-[13px] font-medium transition-colors duration-micro ease-editorial"
              >
                {externalLabel || 'Verify online ↗'}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
