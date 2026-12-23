import React from 'react';
import Link from 'next/link';
import { facultyData } from '@/content/faculty';

const footerLinks = [
  { label: 'Profile', href: '/#profile' },
  { label: 'Research', href: '/research' },
  { label: 'Teaching', href: '/teaching' },
  { label: 'Archive', href: '/archive' },
  { label: 'Observatory', href: '/observatory' },
  { label: 'Contact', href: '/#contact' },
];

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      data-surface="immersive"
      className="bg-ink-primary text-immersive-fg border-t border-immersive-border"
    >
      <div className="editorial-container py-10 sm:py-12 lg:py-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Identity Wordmark & Concise Institutional Attribution */}
          <div className="space-y-2.5">
            <Link
              href="/"
              className="motion-surface inline-block font-editorial-serif text-[clamp(1.75rem,2.6vw+0.8rem,2.75rem)] leading-[1.05] tracking-[-0.02em] font-normal text-immersive-fg hover:text-scientific-highlight"
            >
              {facultyData.name}
            </Link>
            <p className="font-editorial-sans text-[14px] text-immersive-muted leading-[1.55] max-w-[54ch]">
              {facultyData.designation}, {facultyData.department} · {facultyData.constituentUnit},{' '}
              {facultyData.institution}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 font-editorial-sans text-[13px]">
              <a
                href={`mailto:${facultyData.officialEmail}`}
                className="motion-underline text-scientific-highlight break-all"
              >
                {facultyData.officialEmail}
              </a>
              <a
                href={facultyData.officialProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="motion-underline text-immersive-muted hover:text-immersive-fg"
              >
                Official CSJMU profile ↗
              </a>
            </div>
          </div>

          {/* Restrained Route Index */}
          <nav aria-label="Footer Navigation" className="shrink-0">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
              {footerLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="motion-underline motion-surface inline-flex items-center min-h-[44px] sm:min-h-[36px] font-editorial-sans text-[14px] text-immersive-fg hover:text-scientific-highlight"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Colophon Attribution & Back-to-Top */}
        <div className="mt-8 pt-5 border-t border-immersive-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-editorial-sans text-[13px] text-immersive-muted">
          <p>
            © {currentYear} {facultyData.name} · Academic portfolio (not an official
            university-operated website)
          </p>
          <a
            href="#main-content"
            className="group motion-surface inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[32px] text-immersive-fg hover:text-scientific-highlight self-start sm:self-auto"
          >
            <span>Back to top</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-micro ease-editorial group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};
