import React from 'react';
import Image from 'next/image';

export const PLATE_ASSET_PATHS: Record<string, string> = {
  'chapter-01': '/images/plate-solar-pv-01.webp',
  'chapter-02': '/images/plate-forest-fire-02.webp',
  'chapter-03': '/images/plate-surveillance-03.webp',
};

interface ExplorationPlateProps {
  id: string;
  plateNumber: string;
  title: string;
  expectedPath: string;
  alt: string;
  isAvailable: boolean;
  priority?: boolean;
  sizes?: string;
}

const PlateSchematic: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'chapter-01') {
    // PV-01: Architectural photovoltaic cell array schematic
    return (
      <svg
        viewBox="0 0 800 500"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <g stroke="#DADBD6" strokeWidth="1">
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`v-${i}`} x1={120 + i * 93} y1={84} x2={120 + i * 93} y2={416} />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h-${i}`} x1={120} y1={84 + i * 83} x2={678} y2={84 + i * 83} />
          ))}
        </g>
        <rect x="120" y="84" width="558" height="332" stroke="#111820" strokeWidth="1" strokeOpacity="0.22" />
        {/* Highlighted conceptual inspection cell */}
        <rect
          x="399"
          y="167"
          width="93"
          height="83"
          fill="#005B96"
          fillOpacity="0.08"
          stroke="#005B96"
          strokeWidth="1.2"
        />
        <line x1="399" y1="167" x2="492" y2="250" stroke="#005B96" strokeWidth="0.8" strokeOpacity="0.45" />
        <circle cx="445.5" cy="208.5" r="22" stroke="#005B96" strokeWidth="0.9" strokeDasharray="3 4" />
        <circle cx="445.5" cy="208.5" r="4" fill="#005B96" />
        {/* Fine axis lines */}
        <line x1="72" y1="250" x2="728" y2="250" stroke="#DADBD6" strokeWidth="0.75" strokeDasharray="2 6" />
      </svg>
    );
  }

  if (id === 'chapter-02') {
    // EN-02: Topographic canopy contour & plume schematic
    return (
      <svg
        viewBox="0 0 800 500"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <g stroke="#111820" strokeOpacity="0.16" strokeWidth="1">
          <path d="M60 365 C180 300, 290 385, 420 315 C540 250, 650 325, 740 275" />
          <path d="M60 330 C175 268, 295 348, 425 278 C545 215, 655 292, 740 242" />
          <path d="M60 295 C170 235, 300 312, 430 242 C550 182, 660 256, 740 210" />
          <path d="M60 260 C165 205, 305 276, 435 208 C555 150, 665 222, 740 176" />
        </g>
        {/* Conceptual atmospheric boundary */}
        <ellipse cx="470" cy="186" rx="88" ry="44" fill="#005B96" fillOpacity="0.06" stroke="#005B96" strokeWidth="1.1" />
        <ellipse cx="515" cy="152" rx="126" ry="52" stroke="#005B96" strokeWidth="0.8" strokeDasharray="4 5" strokeOpacity="0.6" />
        <circle cx="430" cy="215" r="4" fill="#005B96" />
        <line x1="430" y1="215" x2="430" y2="375" stroke="#005B96" strokeWidth="0.8" strokeDasharray="2 4" strokeOpacity="0.55" />
        <rect x="60" y="76" width="680" height="348" stroke="#DADBD6" strokeWidth="1" />
      </svg>
    );
  }

  // SP-03: Multi-perspective geometric sightlines schematic
  return (
    <svg
      viewBox="0 0 800 500"
      fill="none"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect x="90" y="76" width="620" height="348" stroke="#DADBD6" strokeWidth="1" />
      <rect x="220" y="136" width="360" height="228" stroke="#111820" strokeOpacity="0.18" strokeWidth="1" />
      {/* Camera frustum cones */}
      <g stroke="#005B96" strokeWidth="1" strokeOpacity="0.6">
        <path d="M130 116 L425 225 L265 340 Z" fill="#005B96" fillOpacity="0.05" />
        <path d="M670 116 L365 215 L520 345 Z" fill="#005B96" fillOpacity="0.04" />
      </g>
      <g stroke="#111820" strokeOpacity="0.18" strokeWidth="0.8" strokeDasharray="3 5">
        <line x1="130" y1="384" x2="400" y2="250" />
        <line x1="670" y1="384" x2="400" y2="250" />
      </g>
      <circle cx="130" cy="116" r="4.5" fill="#005B96" />
      <circle cx="670" cy="116" r="4.5" fill="#005B96" />
      <circle cx="400" cy="250" r="3.5" fill="#111820" fillOpacity="0.45" />
    </svg>
  );
};

export const ExplorationPlate: React.FC<ExplorationPlateProps> = ({
  id,
  plateNumber,
  title,
  expectedPath,
  alt,
  isAvailable,
  priority = false,
  sizes = '(max-width: 1023px) 92vw, 58vw',
}) => {
  if (isAvailable) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-secondary border border-border-structural">
        <Image
          src={expectedPath}
          alt={alt}
          width={1600}
          height={1000}
          priority={priority}
          sizes={sizes}
          className="w-full h-full object-cover transition-transform duration-reveal ease-editorial group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  // Intentional local schematic fallback when custom WebP asset is not yet added
  return (
    <div
      role="img"
      aria-label={`Conceptual schematic placeholder for ${plateNumber}: ${title}. Custom illustration asset pending.`}
      className="relative aspect-[16/10] w-full overflow-hidden bg-surface-secondary border border-border-structural flex flex-col justify-between"
    >
      <div className="absolute inset-0">
        <PlateSchematic id={id} />
      </div>

      <div className="relative z-10 p-4 sm:p-6 flex items-start justify-between gap-4">
        <span className="font-mono-archive text-[12px] text-ink-secondary">
          {plateNumber}
        </span>
        <span className="font-editorial-sans text-[12px] text-ink-muted bg-bg-primary border border-border-structural px-2.5 py-1">
          Conceptual study · Illustration pending
        </span>
      </div>

      <div className="relative z-10 p-4 sm:p-6 flex flex-wrap items-end justify-between gap-2">
        <span className="font-editorial-serif text-[16px] sm:text-[18px] text-ink-primary bg-bg-primary px-2.5 py-1">
          {title}
        </span>
        <span className="font-mono-archive text-[12px] text-ink-muted bg-bg-primary px-2 py-0.5">
          16:10 · {expectedPath.replace('/images/', '')}
        </span>
      </div>
    </div>
  );
};
