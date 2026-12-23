'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
  match?: string;
}

const primaryNav: NavItem[] = [
  { label: 'Profile', href: '/#profile' },
  { label: 'Research', href: '/research', match: '/research' },
  { label: 'Teaching', href: '/teaching', match: '/teaching' },
  { label: 'Archive', href: '/archive', match: '/archive' },
  { label: 'Observatory', href: '/observatory', match: '/observatory' },
  { label: 'Contact', href: '/#contact' },
];

const mobileArchiveAnchors = [
  { label: 'Publications & Presentations', href: '/#publications' },
  { label: 'Awards, FDPs & Certifications', href: '/#credentials' },
];

export const Header: React.FC = () => {
  const pathname = usePathname() || '/';
  const isObservatory = pathname.startsWith('/observatory');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  // Close menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Escape-to-close, focus management, focus trap, and body scroll lock
  useEffect(() => {
    if (!mobileMenuOpen) {
      if (wasOpenRef.current) {
        toggleBtnRef.current?.focus();
        wasOpenRef.current = false;
      }
      return;
    }

    wasOpenRef.current = true;
    document.body.style.overflow = 'hidden';
    firstMenuLinkRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenuOpen(false);
        return;
      }

      if (e.key === 'Tab' && menuPanelRef.current) {
        const focusables = [
          toggleBtnRef.current,
          ...Array.from(
            menuPanelRef.current.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled])'
            )
          ),
        ].filter((el): el is HTMLElement => Boolean(el));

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
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      role="banner"
      data-surface={isObservatory ? 'immersive' : 'editorial'}
      className={cn(
        'sticky top-0 z-50 w-full border-b backdrop-blur-sm transition-colors duration-standard ease-editorial',
        isObservatory
          ? 'header-surface-immersive border-immersive-border text-immersive-fg'
          : 'header-surface-editorial border-border-structural text-ink-primary'
      )}
    >
      <div className="editorial-container h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Left-Aligned Typographic Wordmark */}
        <Link
          href="/"
          className={cn(
            'font-editorial-serif text-[20px] sm:text-[22px] leading-none tracking-[-0.015em] font-normal shrink-0 py-2 transition-colors duration-micro ease-editorial',
            isObservatory
              ? 'text-immersive-fg hover:text-scientific-highlight'
              : 'text-ink-primary hover:text-accent-primary'
          )}
        >
          Gayatri Rajpoot
        </Link>

        {/* Desktop Primary Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 xl:gap-9"
        >
          {primaryNav.map((item) => {
            const isActive = item.match ? pathname.startsWith(item.match) : false;

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'editorial-nav-link font-editorial-sans text-[14px] lg:text-[15px] py-2 whitespace-nowrap transition-colors duration-micro ease-editorial',
                  isObservatory
                    ? isActive
                      ? 'text-scientific-highlight font-medium is-active'
                      : 'text-immersive-muted hover:text-immersive-fg'
                    : isActive
                    ? 'text-ink-primary font-medium is-active'
                    : 'text-ink-secondary hover:text-ink-primary'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle (44x44px touch target) */}
        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-controls="editorial-mobile-nav"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={cn(
            'md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-subtle transition-colors duration-micro ease-editorial',
            isObservatory
              ? 'text-immersive-fg hover:bg-immersive-surface'
              : 'text-ink-primary hover:bg-surface-secondary'
          )}
        >
          {mobileMenuOpen ? (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 8.5h16M4 15.5h16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="editorial-mobile-nav"
          ref={menuPanelRef}
          role="dialog"
          aria-label="Mobile Navigation"
          className={cn(
            'md:hidden border-b animate-fade-in max-h-[calc(100svh-4rem)] overflow-y-auto',
            isObservatory
              ? 'bg-immersive-bg border-immersive-border text-immersive-fg'
              : 'bg-bg-primary border-border-structural text-ink-primary'
          )}
        >
          <div className="editorial-container py-6 space-y-6">
            <nav aria-label="Mobile Primary Links" className="flex flex-col">
              {primaryNav.map((item, idx) => {
                const isActive = item.match ? pathname.startsWith(item.match) : false;

                return (
                  <Link
                    key={item.label}
                    ref={idx === 0 ? firstMenuLinkRef : undefined}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'flex items-center justify-between min-h-[52px] py-3 border-b font-editorial-serif text-[26px] leading-tight transition-colors duration-micro ease-editorial',
                      isObservatory
                        ? cn(
                            'border-immersive-border',
                            isActive
                              ? 'text-scientific-highlight'
                              : 'text-immersive-fg hover:text-scientific-highlight'
                          )
                        : cn(
                            'border-border-structural',
                            isActive
                              ? 'text-accent-primary'
                              : 'text-ink-primary hover:text-accent-primary'
                          )
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className={cn(
                          'font-editorial-sans text-meta tracking-[0.03em]',
                          isObservatory ? 'text-scientific-highlight' : 'text-accent-primary'
                        )}
                      >
                        Current
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Direct Homepage Scholarly Anchors */}
            <div className="space-y-2 pt-1">
              <p
                className={cn(
                  'font-editorial-sans text-meta tracking-[0.03em]',
                  isObservatory ? 'text-immersive-muted' : 'text-ink-muted'
                )}
              >
                Scholarly Records
              </p>
              <div className="flex flex-col">
                {mobileArchiveAnchors.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'min-h-[44px] flex items-center font-editorial-sans text-[15px] transition-colors duration-micro ease-editorial',
                      isObservatory
                        ? 'text-immersive-muted hover:text-immersive-fg'
                        : 'text-ink-secondary hover:text-accent-primary'
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
