import React from 'react';
import { RecordStatusType } from '@/types/academic';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  type: RecordStatusType;
  label?: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  type,
  label,
  className,
}) => {
  switch (type) {
    case 'verified':
      return (
        <span
          className={cn(
            'inline-flex items-center gap-1.5 px-2 py-0.5 font-mono-archive text-[10px] font-semibold tracking-wider uppercase bg-emerald-50 text-emerald-700 border border-emerald-200',
            className
          )}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
          {label || 'VERIFIED // UNIVERSITY SOURCE'}
        </span>
      );
    case 'exploration':
      return (
        <span
          className={cn(
            'inline-flex items-center gap-1.5 px-2.5 py-1 font-mono-archive text-[11px] font-semibold tracking-wider uppercase bg-amber-50 text-amber-800 border border-amber-200',
            className
          )}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
          {label || 'RESEARCH EXPLORATION — METHODOLOGY PENDING VERIFICATION'}
        </span>
      );
    case 'pending':
      return (
        <span
          className={cn(
            'inline-flex items-center gap-1.5 px-2.5 py-1 font-mono-archive text-[11px] font-medium tracking-wider uppercase bg-amber-50 text-amber-700 border border-amber-200',
            className
          )}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
          {label || 'RECORD PENDING VERIFICATION'}
        </span>
      );
    case 'institutional':
      return (
        <span
          className={cn(
            'inline-flex items-center gap-1.5 px-2 py-0.5 font-mono-archive text-[10px] font-medium tracking-wider uppercase bg-paper-surface text-charcoal-muted border border-paper-border',
            className
          )}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-telemetry-cerulean"></span>
          {label || 'INSTITUTIONAL RECORD'}
        </span>
      );
  }
};
