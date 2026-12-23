import React from 'react';
import { ObservatoryDomainId } from './scene/types';

interface ObservatorySvgFallbackProps {
  domainId: ObservatoryDomainId;
  title: string;
}

/**
 * Lightweight, bespoke architectural SVG fallback for each research discipline.
 * Matches the visual grammar of the corresponding Three.js exhibit so SSR,
 * no-JS, and non-WebGL visitors receive a complete, dignified experience.
 */
export const ObservatorySvgFallback: React.FC<ObservatorySvgFallbackProps> = ({
  domainId,
  title,
}) => {
  return (
    <div
      role="img"
      aria-label={`Conceptual architectural schematic representing ${title}`}
      className="w-full h-full flex items-center justify-center p-6 sm:p-10"
    >
      <svg
        viewBox="0 0 460 360"
        fill="none"
        className="w-full h-full max-w-[460px] max-h-[360px]"
      >
        <title>{title} — conceptual representation</title>

        {domainId === 'deep-learning' && (
          <g>
            {/* Central axis */}
            <line x1="70" y1="180" x2="390" y2="180" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 5" />
            {/* 5 tapered architectural representation planes */}
            {[
              { x: 105, h: 210, rows: 5 },
              { x: 170, h: 176, rows: 4 },
              { x: 235, h: 144, rows: 3 },
              { x: 298, h: 112, rows: 3 },
              { x: 355, h: 80, rows: 2 },
            ].map((layer, li, arr) => (
              <g key={layer.x}>
                {/* Layer plane frame */}
                <polygon
                  points={`${layer.x - 16},${180 - layer.h / 2 - 14} ${layer.x + 16},${180 - layer.h / 2 + 10} ${layer.x + 16},${180 + layer.h / 2 + 10} ${layer.x - 16},${180 + layer.h / 2 - 14}`}
                  fill="#16202C"
                  fillOpacity="0.55"
                  stroke={li === 2 ? '#38BDF8' : '#94A3B8'}
                  strokeOpacity={li === 2 ? 0.85 : 0.45}
                  strokeWidth={li === 2 ? 1.4 : 1}
                />
                {/* Sparse feedforward connectors to next layer */}
                {li < arr.length - 1 &&
                  Array.from({ length: layer.rows }).map((_, r) => {
                    const y1 = 180 + ((r / Math.max(layer.rows - 1, 1)) - 0.5) * (layer.h - 28);
                    const next = arr[li + 1];
                    const nr = Math.min(r, next.rows - 1);
                    const y2 = 180 + ((nr / Math.max(next.rows - 1, 1)) - 0.5) * (next.h - 24);
                    return (
                      <line
                        key={`c-${li}-${r}`}
                        x1={layer.x}
                        y1={y1}
                        x2={next.x}
                        y2={y2}
                        stroke="#475569"
                        strokeOpacity="0.65"
                        strokeWidth="0.9"
                      />
                    );
                  })}
                {/* Nodes */}
                {Array.from({ length: layer.rows }).map((_, r) => {
                  const cy = 180 + ((r / Math.max(layer.rows - 1, 1)) - 0.5) * (layer.h - 28);
                  return (
                    <circle
                      key={`n-${li}-${r}`}
                      cx={layer.x}
                      cy={cy}
                      r={li >= 3 ? 4.5 : 3.5}
                      fill={r === Math.floor(layer.rows / 2) ? '#38BDF8' : '#CBD5E1'}
                    />
                  );
                })}
              </g>
            ))}
          </g>
        )}

        {domainId === 'machine-learning' && (
          <g>
            {/* Datum reference frame */}
            <polygon
              points="76,264 236,304 388,248 228,214"
              stroke="#475569"
              strokeOpacity="0.9"
              strokeWidth="1"
            />
            {/* Curved parametric manifold wireframe */}
            <g stroke="#64748B" strokeOpacity="0.58" strokeWidth="1">
              <path d="M76,184 C140,118 220,238 388,162" />
              <path d="M108,168 C170,104 248,220 364,148" />
              <path d="M140,152 C202,94 274,200 340,134" />
              <path d="M174,136 C230,86 296,178 318,122" />
              <path d="M76,184 C128,168 182,148 228,126" />
              <path d="M156,178 C206,158 258,140 306,118" />
              <path d="M236,204 C284,184 338,166 388,162" />
            </g>
            {/* Decision boundary ridge */}
            <path
              d="M152,216 C188,162 248,176 286,112"
              stroke="#38BDF8"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Deterministic abstract sample points */}
            <circle cx="136" cy="146" r="4" fill="#38BDF8" />
            <circle cx="164" cy="118" r="3.5" fill="#38BDF8" />
            <circle cx="122" cy="176" r="3.5" fill="#38BDF8" />
            <circle cx="294" cy="166" r="4" fill="#E2E8F0" />
            <circle cx="322" cy="142" r="3.5" fill="#E2E8F0" />
            <circle cx="268" cy="186" r="3.5" fill="#E2E8F0" />
          </g>
        )}

        {domainId === 'artificial-intelligence' && (
          <g>
            {/* Outer interlocking orbital frames */}
            <ellipse
              cx="230"
              cy="180"
              rx="148"
              ry="62"
              transform="rotate(-24 230 180)"
              stroke="#94A3B8"
              strokeOpacity="0.5"
              strokeWidth="1.4"
            />
            <ellipse
              cx="230"
              cy="180"
              rx="118"
              ry="56"
              transform="rotate(32 230 180)"
              stroke="#64748B"
              strokeOpacity="0.65"
              strokeWidth="1.3"
            />
            {/* Central faceted polyhedral core */}
            <polygon
              points="230,122 278,150 278,210 230,238 182,210 182,150"
              fill="#1E293B"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <polyline points="182,150 230,180 278,150" stroke="#94A3B8" strokeWidth="1" />
            <line x1="230" y1="180" x2="230" y2="238" stroke="#94A3B8" strokeWidth="1" />
            {/* Selective heuristic pathway */}
            <polyline
              points="106,124 176,94 230,180 318,128 358,216"
              stroke="#38BDF8"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <circle cx="106" cy="124" r="4.5" fill="#38BDF8" />
            <circle cx="176" cy="94" r="4" fill="#38BDF8" />
            <circle cx="230" cy="180" r="5" fill="#38BDF8" />
            <circle cx="318" cy="128" r="4" fill="#38BDF8" />
            <circle cx="358" cy="216" r="4.5" fill="#38BDF8" />
            <circle cx="132" cy="242" r="3.5" fill="#CBD5E1" />
            <circle cx="288" cy="256" r="3.5" fill="#CBD5E1" />
          </g>
        )}

        {domainId === 'data-structures-algorithms' && (
          <g>
            {/* Horizontal depth strata (lifted to #475569 for legibility on dim displays) */}
            <ellipse cx="230" cy="146" rx="88" ry="18" stroke="#475569" strokeOpacity="0.9" strokeWidth="1" />
            <ellipse cx="230" cy="216" rx="142" ry="26" stroke="#475569" strokeOpacity="0.9" strokeWidth="1" />
            <ellipse cx="230" cy="282" rx="184" ry="30" stroke="#475569" strokeOpacity="0.9" strokeWidth="1" />
            {/* Balanced tree edges */}
            <g stroke="#64748B" strokeOpacity="0.65" strokeWidth="1.1">
              <line x1="230" y1="68" x2="152" y2="146" />
              <line x1="230" y1="68" x2="230" y2="146" />
              <line x1="230" y1="68" x2="308" y2="146" />
              <line x1="152" y1="146" x2="108" y2="216" />
              <line x1="152" y1="146" x2="162" y2="216" />
              <line x1="230" y1="146" x2="230" y2="216" />
              <line x1="308" y1="146" x2="298" y2="216" />
              <line x1="308" y1="146" x2="352" y2="216" />
              <line x1="108" y1="216" x2="76" y2="282" />
              <line x1="108" y1="216" x2="128" y2="282" />
              <line x1="162" y1="216" x2="180" y2="282" />
              <line x1="230" y1="216" x2="230" y2="282" />
              <line x1="298" y1="216" x2="282" y2="282" />
              <line x1="352" y1="216" x2="338" y2="282" />
              <line x1="352" y1="216" x2="386" y2="282" />
            </g>
            {/* Highlighted root-to-leaf traversal path */}
            <polyline
              points="230,68 152,146 162,216 180,282"
              stroke="#38BDF8"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Root & nodes */}
            <rect x="223" y="61" width="14" height="14" transform="rotate(45 230 68)" fill="#38BDF8" />
            <rect x="147" y="141" width="10" height="10" transform="rotate(45 152 146)" fill="#38BDF8" />
            <rect x="225" y="141" width="10" height="10" transform="rotate(45 230 146)" fill="#E2E8F0" />
            <rect x="303" y="141" width="10" height="10" transform="rotate(45 308 146)" fill="#E2E8F0" />
            <circle cx="108" cy="216" r="4" fill="#94A3B8" />
            <circle cx="162" cy="216" r="4.5" fill="#38BDF8" />
            <circle cx="230" cy="216" r="4" fill="#94A3B8" />
            <circle cx="298" cy="216" r="4" fill="#94A3B8" />
            <circle cx="352" cy="216" r="4" fill="#94A3B8" />
            {[76, 128, 230, 282, 338, 386].map((lx) => (
              <circle key={lx} cx={lx} cy={282} r="3" fill="#64748B" />
            ))}
            <circle cx="180" cy="282" r="4.5" fill="#38BDF8" />
          </g>
        )}
      </svg>
    </div>
  );
};
