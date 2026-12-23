export interface QualityPreset {
  uSegments: number;
  vSegments: number;
  accentUSegments: number;
  accentVSegments: number;
  filamentCount: number;
  filamentSegments: number;
  strutCount: number;
  maxDpr: number;
}

export const SCULPTURE_PALETTE = {
  backgroundHex: '#efeee9',
  ribbonBase: 0x2d3a49,       // Architectural brushed graphite-titanium tuned for #EFEEE9
  accentBlue: 0x005b96,       // Restrained Research Blue anodized spine
  filamentHex: 0x4b5563,      // Fine titanium secondary filaments
  strutHex: 0x626b75,         // Subtle structural meridian hairlines
  keyLightHex: 0xfffaf2,      // Broad warm studio softbox
  fillLightHex: 0xd6e6f5,     // Cool daylight fill
  rimLightHex: 0xffffff,      // Crisp back-edge separation
  ambientHex: 0xf7f6f2,       // Soft archival ivory bounce
} as const;

export const SCULPTURE_CAMERA = {
  fov: 34,
  near: 0.1,
  far: 60,
  desktopMinZ: 9.9,           // Ensures front lobe + contact shadow clear panoramic height
  lookAtY: -0.14,
  yOffset: -0.04,
} as const;

/**
 * Computes aspect-aware camera distance from the sculpture's actual rotated
 * manifold bounds (half-width ~3.33 units + envelope) so panoramic desktop and
 * narrow mobile stages both frame the entire sculpture without clipping.
 */
export function computeSculptureCameraZ(aspect: number): number {
  const halfFovRad = (SCULPTURE_CAMERA.fov * 0.5 * Math.PI) / 180;
  const tanHalfFov = Math.tan(halfFovRad);
  const safeAspect = Math.max(aspect, 0.5);
  const zForWidth = 2.35 + 3.45 / (0.86 * tanHalfFov * safeAspect);
  return Math.max(SCULPTURE_CAMERA.desktopMinZ, zForWidth);
}

export const SCULPTURE_MOTION = {
  ambientYawRate: 0.14,       // rad/s (~45s per revolution)
  ambientPitchAmp: 0.08,      // subtle vertical breathing inclination
  ambientPitchFreq: 0.22,
  parallaxMaxX: 0.22,         // bounded radians
  parallaxMaxY: 0.14,
  dragSensitivity: 0.0065,
  dragPitchMin: -0.58,
  dragPitchMax: 0.58,
  dampingLambda: 5.5,         // frame-rate independent exp damping
  maxDeltaSeconds: 0.05,      // clamp large tab-switch deltas
} as const;

export const QUALITY_DESKTOP: QualityPreset = {
  uSegments: 220,
  vSegments: 24,
  accentUSegments: 180,
  accentVSegments: 14,
  filamentCount: 3,
  filamentSegments: 220,
  strutCount: 36,
  maxDpr: 1.5,
};

export const QUALITY_MOBILE: QualityPreset = {
  uSegments: 144,
  vSegments: 16,
  accentUSegments: 120,
  accentVSegments: 10,
  filamentCount: 2,
  filamentSegments: 144,
  strutCount: 24,
  maxDpr: 1.25,
};
