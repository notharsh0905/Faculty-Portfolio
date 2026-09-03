import React from 'react';
import { cn } from '@/lib/utils';

interface SectionLabelProps {
  category: string;
  title: string;
  classification?: string;
  className?: string;
  isDark?: boolean;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  category,
  title,
  classification,
  className,
  isDark = false,
}) => {
  return (
    <div
      className={cn(
        'flex flex-col md:flex-row md:items-baseline justify-between border-b pb-6 mb-12 gap-4',
        isDark ? 'border-grid-dark' : 'border-paper-border',
        className
      )}
    >
      <div>
        <span
          className={cn(
            'font-mono-archive text-xs uppercase tracking-[0.2em] block mb-2 font-semibold',
            isDark ? 'text-telemetry-cyan' : 'text-telemetry-cerulean'
          )}
        >
          {category}
        </span>
        <h2
          className={cn(
            'font-editorial-serif text-3xl sm:text-5xl font-normal tracking-tight',
            isDark ? 'text-white' : 'text-charcoal-ink'
          )}
        >
          {title}
        </h2>
      </div>
      {classification && (
        <div
          className={cn(
            'font-mono-archive text-xs uppercase tracking-wider',
            isDark ? 'text-slate-400' : 'text-charcoal-muted'
          )}
        >
          {classification}
        </div>
      )}
    </div>
  );
};
