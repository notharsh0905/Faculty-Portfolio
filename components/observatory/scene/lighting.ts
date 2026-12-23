import * as THREE from 'three';
import { EXHIBITION_PALETTE } from './config';

export interface ExhibitionLighting {
  lights: THREE.Light[];
  dispose: () => void;
}

/**
 * Physically coherent museum studio lighting rig tuned for #0A0E13.
 * Soft warm key, cool fill, crisp rim separation, zero harsh neon overload.
 */
export function createExhibitionLighting(scene: THREE.Scene): ExhibitionLighting {
  const ambient = new THREE.AmbientLight(EXHIBITION_PALETTE.ambient, 0.34);
  const key = new THREE.DirectionalLight(EXHIBITION_PALETTE.warmKey, 2.0);
  key.position.set(5.5, 7.0, 6.5);

  const fill = new THREE.DirectionalLight(EXHIBITION_PALETTE.coolFill, 0.95);
  fill.position.set(-6.0, 2.0, 4.2);

  const rim = new THREE.DirectionalLight(EXHIBITION_PALETTE.rimLight, 1.15);
  rim.position.set(-2.5, 4.8, -6.5);

  const lights: THREE.Light[] = [ambient, key, fill, rim];
  lights.forEach((l) => scene.add(l));

  return {
    lights,
    dispose: () => {
      lights.forEach((l) => {
        scene.remove(l);
        l.dispose?.();
      });
    },
  };
}
