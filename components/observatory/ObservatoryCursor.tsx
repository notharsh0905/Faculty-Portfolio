'use client';

import React, { useEffect, useState, useRef } from 'react';

interface ObservatoryCursorProps {
  isHoveringNode: boolean;
  isFocused: boolean;
}

export const ObservatoryCursor: React.FC<ObservatoryCursorProps> = ({
  isHoveringNode,
  isFocused,
}) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const posRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Only show custom cursor on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
      if (!isVisible) setIsVisible(true);

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed top-0 left-0 z-50 -ml-4 -mt-4 w-8 h-8 flex items-center justify-center transition-[width,height,margin,opacity] duration-150 ease-out will-change-transform"
      style={{ transform: `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)` }}
      aria-hidden="true"
    >
      {/* Center reticle dot */}
      <span
        className={`w-1 h-1 rounded-full transition-transform duration-150 ${
          isHoveringNode
            ? 'bg-telemetry-highlight scale-150 shadow-[0_0_8px_#38bdf8]'
            : 'bg-telemetry-cyan/80'
        }`}
      />

      {/* Crosshair precision ticks */}
      <span
        className={`absolute w-3 h-[1px] bg-telemetry-cyan/60 transition-all duration-200 ${
          isHoveringNode ? 'w-5 scale-125 bg-telemetry-highlight' : ''
        }`}
      />
      <span
        className={`absolute h-3 w-[1px] bg-telemetry-cyan/60 transition-all duration-200 ${
          isHoveringNode ? 'h-5 scale-125 bg-telemetry-highlight' : ''
        }`}
      />

      {/* Hover measurement circle */}
      <span
        className={`absolute rounded-full border transition-all duration-300 ${
          isClicking
            ? 'w-7 h-7 border-telemetry-highlight/90 scale-90'
            : isHoveringNode
            ? 'w-6 h-6 border-telemetry-cyan/80 scale-110 animate-spin-slow'
            : 'w-4 h-4 border-telemetry-cyan/25 scale-75'
        }`}
        style={{ animationDuration: '8s' }}
      />
    </div>
  );
};
