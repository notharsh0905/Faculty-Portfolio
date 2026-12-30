import { ObservatoryDomainId, ObservatoryQualityPreset } from './types';

export const DEFAULT_DOMAIN_ID: ObservatoryDomainId = 'deep-learning';

export const CANONICAL_DOMAIN_IDS: readonly ObservatoryDomainId[] = [
  'deep-learning',
  'machine-learning',
  'artificial-intelligence',
  'computer-vision',
] as const;

/**
 * Backward compatibility mapping for legacy URLs shared before the fourth
 * research domain was corrected to Computer Vision.
 */
const LEGACY_DOMAIN_ALIASES: Record<string, ObservatoryDomainId> = {
  'data-structures-algorithms': 'computer-vision',
};

export function resolveDomainId(raw: string | null | undefined): ObservatoryDomainId {
  if (!raw) return DEFAULT_DOMAIN_ID;
  if (raw in LEGACY_DOMAIN_ALIASES) {
    return LEGACY_DOMAIN_ALIASES[raw];
  }
  return (CANONICAL_DOMAIN_IDS as readonly string[]).includes(raw)
    ? (raw as ObservatoryDomainId)
    : DEFAULT_DOMAIN_ID;
}

export const EXHIBITION_PALETTE = {
  background: 0x0a0e13,
  graphite: 0x2a3441,
  titanium: 0x5c6876,
  silverLine: 0x94a3b8,
  slateLine: 0x334155,
  ivoryNode: 0xe2e8f0,
  researchBlue: 0x005b96,
  scientificAccent: 0x38bdf8,
  warmKey: 0xfff8ee,
  coolFill: 0xaad4f5,
  rimLight: 0xffffff,
  ambient: 0xdce6f2,
} as const;

export const EXHIBITION_CAMERA = {
  fov: 36,
  near: 0.1,
  far: 80,
  minDistance: 4.5,
  maxDistance: 16.0,
} as const;

export const EXHIBITION_MOTION = {
  ambientYawRate: 0.12,      // ~52s full revolution
  ambientPitchAmp: 0.055,
  ambientPitchFreq: 0.24,
  parallaxMaxX: 0.18,
  parallaxMaxY: 0.11,
  dragSensitivity: 0.0068,
  dragPitchMin: -0.68,
  dragPitchMax: 0.68,
  dampingLambda: 6.2,
  transitionDurationMs: 520, // restrained 400–700ms exhibit cross-transition
  maxDeltaSeconds: 0.05,
} as const;

export const QUALITY_DESKTOP: ObservatoryQualityPreset = {
  isMobile: false,
  maxDpr: 1.5,
  manifoldSegmentsU: 44,
  manifoldSegmentsV: 32,
  samplePointCount: 44,
  ringTubularSegments: 72,
  ringRadialSegments: 10,
  accentTubeSegments: 64,
};

export const QUALITY_MOBILE: ObservatoryQualityPreset = {
  isMobile: true,
  maxDpr: 1.25,
  manifoldSegmentsU: 28,
  manifoldSegmentsV: 20,
  samplePointCount: 28,
  ringTubularSegments: 48,
  ringRadialSegments: 8,
  accentTubeSegments: 44,
};
