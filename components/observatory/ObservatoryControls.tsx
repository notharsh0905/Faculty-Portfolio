import React from 'react';
import { observatoryDomains } from '@/content/observatory';

interface ObservatoryControlsProps {
  selectedDomainId: string | null;
  hoveredDomainId: string | null;
  onSelectDomain: (id: string) => void;
  onHoverDomain: (id: string | null) => void;
  onReset: () => void;
}

export const ObservatoryControls: React.FC<ObservatoryControlsProps> = ({
  selectedDomainId,
  hoveredDomainId,
  onSelectDomain,
  onHoverDomain,
  onReset,
}) => {
  return (
    <nav
      className="absolute left-1/2 -translate-x-1/2 bottom-8 z-30 flex items-center gap-1.5 sm:gap-2 p-1.5 bg-obsidian-surface/90 backdrop-blur-md border border-grid-dark shadow-2xl max-w-[95vw] overflow-x-auto"
      aria-label="Research Domain Spatial Navigation"
    >
      {observatoryDomains.map((domain) => {
        const isSelected = selectedDomainId === domain.id;
        const isHovered = hoveredDomainId === domain.id;

        return (
          <button
            key={domain.id}
            type="button"
            onClick={() => onSelectDomain(domain.id)}
            onMouseEnter={() => onHoverDomain(domain.id)}
            onMouseLeave={() => onHoverDomain(null)}
            onFocus={() => onHoverDomain(domain.id)}
            onBlur={() => onHoverDomain(null)}
            className={`px-3 sm:px-4 py-2 font-mono-archive text-[10px] sm:text-xs uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2 ${
              isSelected
                ? 'bg-telemetry-cerulean text-white font-semibold shadow-md ring-1 ring-sky-300/40'
                : isHovered
                ? 'bg-obsidian-elevated text-telemetry-cyan border border-slate-700'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent'
            }`}
            aria-pressed={isSelected}
            aria-label={`Select domain ${domain.number}: ${domain.title}`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isSelected ? 'bg-white' : 'bg-telemetry-cyan'
              }`}
            ></span>
            <span>
              {domain.number} // {domain.shortLabel}
            </span>
          </button>
        );
      })}

      {selectedDomainId && (
        <button
          type="button"
          onClick={onReset}
          className="px-2.5 sm:px-3 py-2 text-slate-400 hover:text-white font-mono-archive text-[10px] sm:text-xs uppercase tracking-wider border-l border-slate-700 transition-colors whitespace-nowrap"
          aria-label="Reset 3D camera to global perspective"
          title="Reset to global view (Escape)"
        >
          ✕ RESET
        </button>
      )}
    </nav>
  );
};
