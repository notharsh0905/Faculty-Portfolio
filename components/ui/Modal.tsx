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
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  reference,
  imageSrc,
  imageAlt,
  description,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl bg-obsidian-surface border border-slate-700 coord-mark coord-tl coord-tr coord-bl coord-br flex flex-col max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="p-4 sm:px-6 bg-obsidian-base border-b border-slate-800 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="font-mono-archive text-[11px] text-telemetry-cyan font-semibold uppercase tracking-widest">
              {reference}
            </span>
            <h3 id="modal-title" className="font-editorial-serif text-lg sm:text-xl text-white font-normal">
              {title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 font-mono-archive text-sm focus:outline-none focus:ring-1 focus:ring-telemetry-cyan"
            aria-label="Close plate inspection dialog"
          >
            ✕ ESC
          </button>
        </div>

        {/* Modal Body */}
        <div className="relative flex-1 overflow-auto bg-black flex items-center justify-center p-4">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="max-h-[60vh] w-auto object-contain border border-slate-800"
          />
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:px-6 bg-obsidian-base border-t border-slate-800 space-y-1">
          <div className="font-mono-archive text-[10px] text-slate-500 uppercase tracking-wider">
            PORTFOLIO EXPLORATION SPECIFICATION
          </div>
          <p className="font-editorial-sans text-xs text-slate-300 leading-relaxed font-light">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};
