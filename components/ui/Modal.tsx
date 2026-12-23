'use client';

import React, { useEffect, useId, useRef, useState } from 'react';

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
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  // Reset image error state whenever a new document opens
  useEffect(() => {
    setImgFailed(false);
  }, [imageSrc, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    triggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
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
      className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-8"
      style={{
        backgroundColor: 'rgba(10, 14, 19, 0.78)',
        paddingTop: 'max(0.75rem, env(safe-area-inset-top))',
        paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))',
        paddingLeft: 'max(0.75rem, env(safe-area-inset-left))',
        paddingRight: 'max(0.75rem, env(safe-area-inset-right))',
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="modal-dialog-enter relative w-full max-w-5xl max-h-[92dvh] bg-surface-document text-ink-primary border border-border-structural flex flex-col overflow-hidden"
      >
        {/* Compact Archival Viewer Header */}
        <div className="px-4 py-3.5 sm:px-6 bg-bg-primary border-b border-border-structural flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-0.5 min-w-0">
            <p className="type-meta-supporting text-[12px] text-ink-muted tracking-[0.02em]">
              {reference}
            </p>
            <h3
              id={titleId}
              className="font-editorial-serif text-[18px] sm:text-[22px] leading-snug text-ink-primary font-normal"
            >
              {title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close document viewer"
            className="motion-surface shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 rounded-subtle border border-border-structural bg-surface-document text-ink-primary hover:border-accent-primary hover:text-accent-primary font-editorial-sans text-[13px] font-medium"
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

        {/* Dominant Uncropped Document Stage */}
        <div className="flex-1 min-h-0 overflow-auto bg-surface-secondary p-4 sm:p-6 lg:p-8 flex items-center justify-center">
          {imageSrc && !imgFailed ? (
            <img
              src={imageSrc}
              alt={imageAlt}
              onError={() => setImgFailed(true)}
              className="block max-h-[68dvh] max-w-full w-auto h-auto object-contain bg-surface-document border border-border-structural"
            />
          ) : (
            <div className="text-center py-12 space-y-3 max-w-md">
              <p className="font-editorial-sans text-[15px] text-ink-primary">
                Document preview could not be loaded in this viewer.
              </p>
              {imageSrc && (
                <a
                  href={imageSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="motion-underline inline-flex items-center gap-1 min-h-[44px] font-editorial-sans text-[14px] font-medium text-accent-primary hover:text-accent-hover"
                >
                  Open original document ↗
                </a>
              )}
            </div>
          )}
        </div>

        {/* Compact Caption & Actions Footer */}
        <div className="px-4 py-3.5 sm:px-6 bg-bg-primary border-t border-border-structural flex flex-col sm:flex-row sm:items-end justify-between gap-4 shrink-0">
          <div className="space-y-1 max-w-[66ch] min-w-0">
            <p className="font-editorial-sans text-[12px] font-medium text-ink-muted tracking-[0.03em]">
              {footerLabel}
            </p>
            <p
              id={descId}
              className="font-editorial-sans text-[13px] text-ink-secondary leading-[1.55]"
            >
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {imageSrc && (
              <a
                href={imageSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="motion-surface inline-flex items-center justify-center min-h-[44px] sm:min-h-[40px] px-4 rounded-subtle border border-border-structural bg-surface-document text-ink-primary hover:border-accent-primary hover:text-accent-primary font-editorial-sans text-[13px] font-medium"
              >
                Open original ↗
              </a>
            )}
            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="motion-surface inline-flex items-center justify-center min-h-[44px] sm:min-h-[40px] px-4 rounded-subtle bg-accent-primary hover:bg-accent-hover text-white font-editorial-sans text-[13px] font-medium"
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
