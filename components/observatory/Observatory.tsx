'use client';

import React, { useState, useCallback, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { observatoryDomains } from '@/content/observatory';
import { ObservatoryScene } from '@/components/observatory/ObservatoryScene';
import { ObservatoryHUD } from '@/components/observatory/ObservatoryHUD';
import { ObservatoryIntro } from '@/components/observatory/ObservatoryIntro';
import { ObservatoryDetail } from '@/components/observatory/ObservatoryDetail';
import { ObservatoryControls } from '@/components/observatory/ObservatoryControls';
import { ObservatoryFallback } from '@/components/observatory/ObservatoryFallback';
import { ObservatoryCursor } from '@/components/observatory/ObservatoryCursor';

function ObservatoryInner() {
  const searchParams = useSearchParams();
  const domainQuery = searchParams.get('domain');

  const [selectedDomainId, setSelectedDomainId] = useState<string | null>(domainQuery || null);
  const [hoveredDomainId, setHoveredDomainId] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(!domainQuery);
  const [webglError, setWebglError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  // Update selected domain if query param changes dynamically
  useEffect(() => {
    if (domainQuery) {
      const match = observatoryDomains.find((d) => d.id === domainQuery);
      if (match) {
        setSelectedDomainId(domainQuery);
        setShowIntro(false);
      }
    }
  }, [domainQuery]);

  const handleSelectDomain = useCallback((id: string) => {
    setSelectedDomainId((prev) => (prev === id ? null : id));
  }, []);

  const handleHoverDomain = useCallback((id: string | null) => {
    setHoveredDomainId(id);
  }, []);

  const handleResetFocus = useCallback(() => {
    setSelectedDomainId(null);
  }, []);

  const selectedDomain = observatoryDomains.find((d) => d.id === selectedDomainId);

  if (webglError) {
    return <ObservatoryFallback />;
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0a0e13] select-none cursor-crosshair">
      {/* Minimal Observation Cursor */}
      <ObservatoryCursor
        isHoveringNode={!!hoveredDomainId}
        isFocused={!!selectedDomainId}
      />

      {/* Fast Loading State */}
      {isLoading && (
        <div className="absolute inset-0 z-50 bg-[#0a0e13] flex flex-col items-center justify-center space-y-3 font-mono-archive text-xs text-telemetry-cyan">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-telemetry-cyan animate-ping"></span>
            <span className="tracking-widest uppercase">INITIALIZING SPATIAL RESEARCH FIELD</span>
          </div>
          <div className="w-48 h-1 bg-slate-800 overflow-hidden">
            <div className="w-full h-full bg-telemetry-cyan animate-pulse"></div>
          </div>
        </div>
      )}

      {/* Cinematic 3D Spatial Field */}
      <div className="absolute inset-0 w-full h-full">
        <ObservatoryScene
          selectedDomainId={selectedDomainId}
          hoveredDomainId={hoveredDomainId}
          onNodeSelect={handleSelectDomain}
          onNodeHover={handleHoverDomain}
          onWebGLError={() => setWebglError(true)}
        />
      </div>

      {/* Editorial HUD Overlay */}
      <ObservatoryHUD
        activeDomainTitle={selectedDomain?.title}
        isFocused={!!selectedDomainId}
        onResetFocus={handleResetFocus}
      />

      {/* Accessible Domain Spatial Navigation Controls */}
      <ObservatoryControls
        selectedDomainId={selectedDomainId}
        hoveredDomainId={hoveredDomainId}
        onSelectDomain={handleSelectDomain}
        onHoverDomain={handleHoverDomain}
        onReset={handleResetFocus}
      />

      {/* Focused Domain Detail Specification Panel */}
      {selectedDomain && (
        <ObservatoryDetail domain={selectedDomain} onClose={handleResetFocus} />
      )}

      {/* Editorial Introduction Dialogue */}
      {showIntro && <ObservatoryIntro onEnter={() => setShowIntro(false)} />}
    </div>
  );
}

export const Observatory: React.FC = () => {
  return (
    <Suspense
      fallback={
        <div className="w-screen h-screen bg-[#0a0e13] flex items-center justify-center font-mono-archive text-xs text-telemetry-cyan">
          CONNECTING TO OBSERVATORY...
        </div>
      }
    >
      <ObservatoryInner />
    </Suspense>
  );
};
