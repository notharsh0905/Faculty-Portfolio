import React from 'react';
import Link from 'next/link';

interface ObservatoryHUDProps {
  activeDomainTitle?: string;
  isFocused: boolean;
  onResetFocus?: () => void;
}

export const ObservatoryHUD: React.FC<ObservatoryHUDProps> = ({
  activeDomainTitle,
  isFocused,
  onResetFocus,
}) => {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-8 font-mono-archive text-[11px] text-slate-400 select-none"
      aria-label="Observatory Telemetry Display"
    >
      {/* Top Header Rail */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 pointer-events-auto">
            <Link
              href="/"
              className="text-white hover:text-telemetry-cyan font-semibold flex items-center gap-1.5 transition-colors"
            >
              <span className="text-telemetry-cyan">←</span>
              <span>PORTFOLIO OVERVIEW</span>
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-telemetry-highlight uppercase tracking-widest font-medium">
              RESEARCH OBSERVATORY
            </span>
          </div>
          <div className="text-[10px] text-slate-500 uppercase tracking-widest hidden sm:block">
            SPATIAL INFORMATION SYSTEM // 3D KNOWLEDGE REPOSITORY
          </div>
        </div>

        <div className="text-right space-y-1">
          <div className="text-white font-semibold tracking-wider">
            04 OFFICIAL DOMAINS
          </div>
          <div className="text-[10px] text-emerald-400 uppercase tracking-widest flex items-center justify-end gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>CSJMU REGISTER // VERIFIED</span>
          </div>
        </div>
      </div>

      {/* Middle Floating Context Indicator */}
      {isFocused && (
        <div className="self-center text-center space-y-1 bg-obsidian-base/70 backdrop-blur-sm px-4 py-2 border border-telemetry-cerulean/40">
          <div className="text-[10px] text-telemetry-cyan uppercase tracking-widest font-semibold">
            FOCUS MODE ACTIVE: {activeDomainTitle}
          </div>
          {onResetFocus && (
            <button
              type="button"
              onClick={onResetFocus}
              className="pointer-events-auto text-[10px] text-white hover:text-sky-300 underline uppercase tracking-wider"
            >
              [ RETURN TO GLOBAL FIELD (ESC) ]
            </button>
          )}
        </div>
      )}

      {/* Bottom Footer Rail */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-2 border-t border-slate-800/80 pt-3">
        <div className="space-y-0.5">
          <div className="text-slate-300 font-medium">
            INTERACTION // MOVE: PARALLAX · SCROLL: DEPTH · HOVER: SPEC · CLICK: FOCUS
          </div>
          <div className="text-[10px] text-slate-500">
            KEYBOARD: TAB / SHIFT+TAB / ENTER / ESC
          </div>
        </div>

        <div className="text-left sm:text-right space-y-0.5">
          <div className="text-slate-300 font-medium">
            UIET · CSJM UNIVERSITY, KANPUR
          </div>
          <div className="text-[10px] text-slate-500">
            DEPARTMENT OF COMPUTER SCIENCE
          </div>
        </div>
      </div>
    </div>
  );
};
