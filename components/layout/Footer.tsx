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
      <div className="editorial-container py-16 sm:py-20 lg:py-24">
        {/* Monograph Colophon Top Band */}
        <div className="editorial-grid items-start gap-y-12 lg:gap-x-12">
          {/* Identity Wordmark & Institutional Attribution */}
          <div className="col-span-4 md:col-span-6 lg:col-span-7 space-y-5">
            <Link
              href="/"
              className="inline-block font-editorial-serif text-[clamp(2.25rem,3.6vw+1rem,3.75rem)] leading-[1.02] tracking-[-0.025em] font-normal text-immersive-fg hover:text-scientific-highlight transition-colors duration-micro ease-editorial"
            >
              {facultyData.name}
            </Link>

            <div className="space-y-1 font-editorial-sans text-[15px] text-immersive-muted leading-[1.6] max-w-[52ch]">
              <p>
                {facultyData.designation} · {facultyData.qualification} · {facultyData.department}
              </p>
              <p>
                {facultyData.constituentUnit}, {facultyData.institution}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 font-editorial-sans text-[14px]">
              <a
                href={`mailto:${facultyData.officialEmail}`}
                className="text-scientific-highlight hover:underline underline-offset-4 break-all"
              >
                {facultyData.officialEmail}
              </a>
              <a
                href={facultyData.officialProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-immersive-muted hover:text-immersive-fg underline-offset-4 hover:underline transition-colors"
              >
                Official CSJMU profile ↗
              </a>
            </div>
          </div>

          {/* Restrained Navigation Index */}
          <nav
            aria-label="Footer Navigation"
            className="col-span-4 md:col-span-6 lg:col-span-5 lg:justify-self-end w-full lg:w-auto"
          >
            <p className="font-editorial-sans text-[12px] font-medium text-immersive-muted tracking-[0.04em] mb-4">
              Monograph index
            </p>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-1">
              {footerLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center min-h-[40px] font-editorial-sans text-[15px] text-immersive-fg hover:text-scientific-highlight transition-colors duration-micro ease-editorial"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Colophon Attribution & Back-to-Top */}
        <div className="mt-14 pt-6 border-t border-immersive-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-editorial-sans text-[13px] text-immersive-muted">
          <p>
            © {currentYear} {facultyData.name} · Academic portfolio (not an official
            university-operated website)
          </p>
          <a
            href="#main-content"
            className="group inline-flex items-center gap-1.5 min-h-[40px] text-immersive-fg hover:text-scientific-highlight transition-colors duration-micro ease-editorial self-start sm:self-auto"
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
