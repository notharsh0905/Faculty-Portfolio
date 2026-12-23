import React from 'react';

function buildProjectedPath(
  samples: number,
  R: number,
  a: number,
  yAmp: number,
  phase: number,
  scale: number
): string {
  const parts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const u = (i / samples) * Math.PI * 2;
    const r = R + a * Math.cos(3 * u + phase);
    const x3 = r * Math.cos(2 * u);
    const y3 = yAmp * Math.sin(3 * u + phase);
    const z3 = r * Math.sin(2 * u);

    // Subtle fixed 3/4 architectural projection matching initial Three.js pose
    const px = 260 + (x3 * 0.92 + z3 * 0.36) * scale;
    const py = 188 + (y3 * 0.88 - z3 * 0.24 + x3 * 0.08) * scale;
    parts.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  return `${parts.join(' ')} Z`;
}

const primaryPath = buildProjectedPath(180, 1.92, 0.72, 0.96, 0, 74);
const innerAccentPath = buildProjectedPath(140, 1.38, 0.44, 0.56, Math.PI * 0.33, 74);
const outerFilamentPath = buildProjectedPath(180, 2.22, 0.78, 1.12, 0.16, 74);

export const SculptureFallback: React.FC = () => {
  return (
    <div
      role="img"
      aria-label="Conceptual mathematical sculpture: an interwoven parametric trefoil ribbon in graphite-titanium with a slender Research Blue inner harmonic curve"
      className="w-full h-full flex items-center justify-center p-4 sm:p-8"
    >
      <svg
        viewBox="0 0 520 390"
        fill="none"
        className="w-full h-full max-h-[420px]"
      >
        <title>The geometry of intelligence — static mathematical projection</title>
        {/* Subtle radial contact shadow */}
        <ellipse cx="260" cy="342" rx="148" ry="18" fill="#111820" fillOpacity="0.06" />

        {/* Outer titanium filament */}
        <path
          d={outerFilamentPath}
          stroke="#626B75"
          strokeWidth="1"
          strokeOpacity="0.38"
          strokeDasharray="3 5"
        />

        {/* Primary continuous ribbon silhouette */}
        <path
          d={primaryPath}
          stroke="#26303C"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.92"
        />
        <path
          d={primaryPath}
          stroke="#6B7785"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.55"
        />

        {/* Inner Research Blue harmonic spine */}
        <path
          d={innerAccentPath}
          stroke="#005B96"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
