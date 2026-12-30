import type * as THREE from 'three';

export type ObservatoryDomainId =
  | 'deep-learning'
  | 'machine-learning'
  | 'artificial-intelligence'
  | 'computer-vision';

/** Preserved solely so retired geometry files remain type-compatible on disk. */
export type RetiredObservatoryDomainId = 'data-structures-algorithms';

export interface ObservatoryQualityPreset {
  isMobile: boolean;
  maxDpr: number;
  manifoldSegmentsU: number;
  manifoldSegmentsV: number;
  samplePointCount: number;
  ringTubularSegments: number;
  ringRadialSegments: number;
  accentTubeSegments: number;
}

export interface ExhibitBuild {
  id: ObservatoryDomainId | RetiredObservatoryDomainId;
  group: THREE.Group;
  /** Approximate bounding radius around origin used for aspect-aware camera framing. */
  boundingRadius: number;
  /** Base rest inclination (radians). */
  restPitch: number;
  restYaw: number;
  /** Optional subtle time-based animation hook (no allocations, no vertex rebuilds). */
  update?: (elapsedSeconds: number, reducedMotion: boolean) => void;
  /** Optional fade multiplier (0..1) applied cleanly to exhibit-owned materials. */
  setOpacity: (opacity: number) => void;
  /** Dispose all geometries and per-exhibit materials (leaves shared materials intact). */
  dispose: () => void;
}

export interface ExhibitMetrics {
  activeDomain: ObservatoryDomainId | RetiredObservatoryDomainId;
  totalTriangles: number;
  lineSegments: number;
  drawCalls: number;
  instancedNodes: number;
}

export interface ObservatoryControllerOptions {
  container: HTMLElement;
  initialDomain: ObservatoryDomainId;
  initialReducedMotion: boolean;
  onReady?: (metrics: ExhibitMetrics) => void;
  onExhibitMetrics?: (metrics: ExhibitMetrics) => void;
  onContextLost?: () => void;
}

export interface ObservatoryController {
  setDomain: (id: ObservatoryDomainId) => void;
  setPaused: (paused: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;
  resetView: () => void;
  getMetrics: () => ExhibitMetrics | null;
  dispose: () => void;
}
