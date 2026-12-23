import * as THREE from 'three';

/**
 * Generates a lightweight 256x256 brushed-titanium roughness/bump grain texture
 * locally on a canvas so metallic sculptures catch believable softbox sheen
 * with zero external texture or HDRI URLs.
 */
export function createBrushedMetalTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#5c5c5c';
    ctx.fillRect(0, 0, size, size);

    let seed = 918273;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (let y = 0; y < size; y++) {
      const tone = 74 + Math.floor(rand() * 38);
      ctx.fillStyle = `rgba(${tone},${tone},${tone},0.35)`;
      ctx.fillRect(0, y, size, 1);
    }

    for (let i = 0; i < 360; i++) {
      const x = Math.floor(rand() * size);
      const y = Math.floor(rand() * size);
      const len = 18 + Math.floor(rand() * 64);
      const tone = rand() > 0.5 ? 118 : 52;
      ctx.fillStyle = `rgba(${tone},${tone},${tone},0.22)`;
      ctx.fillRect(x, y, len, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.NoColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Helper to apply an opacity factor safely across a list of material entries,
 * preserving each material's authored base opacity so cross-fades never drift.
 */
export interface FadingMaterialEntry {
  material: THREE.Material;
  baseOpacity: number;
}

export function createOpacityController(entries: FadingMaterialEntry[]) {
  return (factor: number) => {
    const clamped = THREE.MathUtils.clamp(factor, 0, 1);
    for (const entry of entries) {
      const targetOpacity = entry.baseOpacity * clamped;
      entry.material.transparent = targetOpacity < 0.999 || entry.baseOpacity < 0.999;
      entry.material.opacity = targetOpacity;
    }
  };
}
