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
    <header
      className={cn(
        'flex flex-col md:flex-row md:items-end justify-between border-b pb-6 mb-12 gap-4',
        isDark ? 'border-immersive-border' : 'border-border-structural',
        className
      )}
    >
      <div className="space-y-2.5 max-w-3xl">
        <p
          className={cn(
            'font-editorial-sans text-meta font-medium tracking-[0.04em]',
            isDark ? 'text-scientific-highlight' : 'text-accent-primary'
          )}
        >
          {category}
        </p>
        <h2
          className={cn(
            'type-section-heading font-normal',
            isDark ? 'text-immersive-fg' : 'text-ink-primary'
          )}
        >
          {title}
        </h2>
      </div>
      {classification && (
        <p
          className={cn(
            'font-mono-archive text-meta tracking-[0.03em] shrink-0',
            isDark ? 'text-immersive-muted' : 'text-ink-muted'
          )}
        >
          {classification}
        </p>
      )}
    </header>
  );
};
