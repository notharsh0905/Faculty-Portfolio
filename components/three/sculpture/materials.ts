import * as THREE from 'three';
import { SCULPTURE_PALETTE } from './config';

export interface SculptureMaterials {
  ribbonMaterial: THREE.MeshPhysicalMaterial;
  accentMaterial: THREE.MeshPhysicalMaterial;
  filamentMaterial: THREE.LineBasicMaterial;
  strutMaterial: THREE.LineBasicMaterial;
  shadowMaterial: THREE.MeshBasicMaterial;
  textures: THREE.Texture[];
  dispose: () => void;
}

/**
 * Generates a lightweight 256x256 procedural brushed-titanium grain roughness
 * map so metallic surfaces catch natural micro-anisotropic highlights with zero
 * external texture dependencies.
 */
function createBrushedGrainTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#5c5c5c'; // baseline roughness ~0.36
    ctx.fillRect(0, 0, size, size);

    // Deterministic LCG PRNG for reproducible fine brushed lines
    let seed = 42197;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (let y = 0; y < size; y++) {
      const tone = 72 + Math.floor(rand() * 44);
      ctx.fillStyle = `rgba(${tone},${tone},${tone},0.35)`;
      ctx.fillRect(0, y, size, 1);
    }

    for (let i = 0; i < 420; i++) {
      const x = Math.floor(rand() * size);
      const y = Math.floor(rand() * size);
      const len = 18 + Math.floor(rand() * 72);
      const tone = rand() > 0.5 ? 115 : 54;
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
 * Generates a soft elliptical radial contact shadow so the sculpture feels
 * physically grounded over the archival ivory surface without real-time shadows.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      4,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(17, 24, 32, 0.16)');
    grad.addColorStop(0.5, 'rgba(17, 24, 32, 0.06)');
    grad.addColorStop(1, 'rgba(17, 24, 32, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createSculptureMaterials(): SculptureMaterials {
  const brushedTexture = createBrushedGrainTexture();
  const shadowTexture = createContactShadowTexture();

  const ribbonMaterial = new THREE.MeshPhysicalMaterial({
    color: SCULPTURE_PALETTE.ribbonBase,
    metalness: 0.74,
    roughness: 0.85, // Multiplied by brushedTexture (~0.28-0.44 effective roughness)
    roughnessMap: brushedTexture,
    bumpMap: brushedTexture,
    bumpScale: 0.008,
    clearcoat: 0.24,
    clearcoatRoughness: 0.28,
    envMapIntensity: 1.28,
  });

  const accentMaterial = new THREE.MeshPhysicalMaterial({
    color: SCULPTURE_PALETTE.accentBlue,
    metalness: 0.62,
    roughness: 0.34,
    clearcoat: 0.32,
    clearcoatRoughness: 0.26,
    envMapIntensity: 1.0,
  });

  const filamentMaterial = new THREE.LineBasicMaterial({
    color: SCULPTURE_PALETTE.filamentHex,
    transparent: true,
    opacity: 0.42,
  });

  const strutMaterial = new THREE.LineBasicMaterial({
    color: SCULPTURE_PALETTE.strutHex,
    transparent: true,
    opacity: 0.24,
  });

  const shadowMaterial = new THREE.MeshBasicMaterial({
    map: shadowTexture,
    transparent: true,
    depthWrite: false,
  });

  const textures = [brushedTexture, shadowTexture];

  return {
    ribbonMaterial,
    accentMaterial,
    filamentMaterial,
    strutMaterial,
    shadowMaterial,
    textures,
    dispose: () => {
      ribbonMaterial.dispose();
      accentMaterial.dispose();
      filamentMaterial.dispose();
      strutMaterial.dispose();
      shadowMaterial.dispose();
      textures.forEach((t) => t.dispose());
    },
  };
}
