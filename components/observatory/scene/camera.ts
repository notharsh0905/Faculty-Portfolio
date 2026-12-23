import * as THREE from 'three';
import { EXHIBITION_CAMERA } from './config';

/**
 * Aspect-aware camera distance computed from each sculpture's bounding radius
 * so wide desktop canvases, square-ish tablets, and narrow 320px viewports all
 * frame the exhibit with generous museum negative space and zero clipping.
 */
export function computeExhibitCameraZ(
  boundingRadius: number,
  aspect: number
): number {
  const halfFovRad = (EXHIBITION_CAMERA.fov * 0.5 * Math.PI) / 180;
  const tanV = Math.tan(halfFovRad);
  const tanH = tanV * Math.max(aspect, 0.55);

  const fillFactor = 0.72; // leave ~28% total breathing room across frame
  const distV = boundingRadius / (fillFactor * tanV);
  const distH = boundingRadius / (fillFactor * tanH);

  return THREE.MathUtils.clamp(
    Math.max(distV, distH),
    EXHIBITION_CAMERA.minDistance,
    EXHIBITION_CAMERA.maxDistance
  );
}

export function createExhibitionCamera(width: number, height: number): THREE.PerspectiveCamera {
  const aspect = Math.max(width, 1) / Math.max(height, 1);
  return new THREE.PerspectiveCamera(
    EXHIBITION_CAMERA.fov,
    aspect,
    EXHIBITION_CAMERA.near,
    EXHIBITION_CAMERA.far
  );
}
