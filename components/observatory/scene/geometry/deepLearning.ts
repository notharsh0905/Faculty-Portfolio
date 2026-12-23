import * as THREE from 'three';
import { EXHIBITION_PALETTE } from '../config';
import { createOpacityController, FadingMaterialEntry } from '../materials';
import { ExhibitBuild, ObservatoryQualityPreset } from '../types';

interface LayerSpec {
  z: number;
  cols: number;
  rows: number;
  width: number;
  height: number;
}

/**
 * Exhibit 01 — Deep Learning
 * Concept: Ordered hierarchical representation layers transitioning from broad
 * input structure to compact abstract features, linked by sparse local-receptive-
 * field filaments. Strictly conceptual — not a trained neural network.
 */
export function buildDeepLearningExhibit(
  brushedTexture: THREE.Texture,
  _preset: ObservatoryQualityPreset
): ExhibitBuild {
  const group = new THREE.Group();

  const layers: LayerSpec[] = [
    { z: -2.0, cols: 6, rows: 4, width: 3.1, height: 2.05 },
    { z: -1.0, cols: 5, rows: 4, width: 2.6, height: 1.8 },
    { z: 0.0, cols: 4, rows: 3, width: 2.1, height: 1.5 },
    { z: 1.0, cols: 3, rows: 3, width: 1.55, height: 1.25 },
    { z: 2.0, cols: 3, rows: 2, width: 1.15, height: 0.8 },
  ];

  // Collect deterministic node coordinates per layer
  const layerPositions: THREE.Vector3[][] = layers.map((layer) => {
    const pts: THREE.Vector3[] = [];
    for (let r = 0; r < layer.rows; r++) {
      for (let c = 0; c < layer.cols; c++) {
        const x =
          layer.cols === 1
            ? 0
            : (c / (layer.cols - 1) - 0.5) * layer.width;
        const y =
          layer.rows === 1
            ? 0
            : (r / (layer.rows - 1) - 0.5) * layer.height;
        pts.push(new THREE.Vector3(x, y, layer.z));
      }
    }
    return pts;
  });

  const allNodes = layerPositions.flat();
  const nodeGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.042, 12);
  nodeGeo.rotateX(Math.PI / 2);

  const nodeMat = new THREE.MeshPhysicalMaterial({
    color: EXHIBITION_PALETTE.titanium,
    metalness: 0.78,
    roughness: 0.78,
    roughnessMap: brushedTexture,
    clearcoat: 0.2,
    envMapIntensity: 1.2,
    transparent: true,
    opacity: 1,
  });

  const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, allNodes.length);
  const dummy = new THREE.Object3D();
  const accentColor = new THREE.Color(EXHIBITION_PALETTE.scientificAccent);
  const baseColor = new THREE.Color(0x64748b);
  const ivoryColor = new THREE.Color(0xdbe4ee);

  allNodes.forEach((pt, i) => {
    dummy.position.copy(pt);
    dummy.rotation.set(0, 0, 0);
    // Slightly larger nodes in deeper bottleneck layers for visual hierarchy
    const scale = 0.82 + ((pt.z + 2.0) / 4.0) * 0.45;
    dummy.scale.set(scale, scale, 1);
    dummy.updateMatrix();
    nodesMesh.setMatrixAt(i, dummy.matrix);

    const isCoreAxis = Math.abs(pt.x) < 0.35 && Math.abs(pt.y) < 0.35;
    nodesMesh.setColorAt(i, isCoreAxis ? accentColor : pt.z > 0.5 ? ivoryColor : baseColor);
  });
  nodesMesh.instanceMatrix.needsUpdate = true;
  if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;
  group.add(nodesMesh);

  // Subtle architectural glass planes framing each layer aperture
  const frameVerts: number[] = [];
  const planeMeshes: THREE.Mesh[] = [];
  const planeGeos: THREE.BufferGeometry[] = [];
  const planeMat = new THREE.MeshPhysicalMaterial({
    color: 0x16202c,
    metalness: 0.25,
    roughness: 0.45,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  for (const layer of layers) {
    const hw = layer.width * 0.5 + 0.24;
    const hh = layer.height * 0.5 + 0.24;
    const z = layer.z;

    // Frame outline segments
    frameVerts.push(
      -hw, -hh, z, hw, -hh, z,
      hw, -hh, z, hw, hh, z,
      hw, hh, z, -hw, hh, z,
      -hw, hh, z, -hw, -hh, z
    );

    const pGeo = new THREE.PlaneGeometry(hw * 2, hh * 2);
    planeGeos.push(pGeo);
    const pMesh = new THREE.Mesh(pGeo, planeMat);
    pMesh.position.z = z;
    planeMeshes.push(pMesh);
    group.add(pMesh);
  }

  const frameGeo = new THREE.BufferGeometry();
  frameGeo.setAttribute('position', new THREE.Float32BufferAttribute(frameVerts, 3));
  const frameMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.silverLine,
    transparent: true,
    opacity: 0.42,
  });
  const frameLines = new THREE.LineSegments(frameGeo, frameMat);
  group.add(frameLines);

  // Controlled sparse feedforward filaments (nearest 2–3 spatial neighbors per node)
  const filamentVerts: number[] = [];
  for (let l = 0; l < layers.length - 1; l++) {
    const currPts = layerPositions[l];
    const nextPts = layerPositions[l + 1];

    for (const a of currPts) {
      const ranked = nextPts
        .map((b) => ({
          b,
          distSq: (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y),
        }))
        .sort((p, q) => p.distSq - q.distSq)
        .slice(0, 2);

      for (const hit of ranked) {
        filamentVerts.push(a.x, a.y, a.z, hit.b.x, hit.b.y, hit.b.z);
      }
    }
  }

  const filamentGeo = new THREE.BufferGeometry();
  filamentGeo.setAttribute('position', new THREE.Float32BufferAttribute(filamentVerts, 3));
  const filamentMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.slateLine,
    transparent: true,
    opacity: 0.58,
  });
  const filamentLines = new THREE.LineSegments(filamentGeo, filamentMat);
  group.add(filamentLines);

  // Selective Research-Cyan central axis backbone + animated travelling frame ring
  const tempPulsePlane = new THREE.PlaneGeometry(1, 1);
  const pulseGeo = new THREE.EdgesGeometry(tempPulsePlane);
  tempPulsePlane.dispose();
  const pulseMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.scientificAccent,
    transparent: true,
    opacity: 0.85,
  });
  const pulseFrame = new THREE.LineSegments(pulseGeo, pulseMat);
  group.add(pulseFrame);

  // Fine horizontal datum axis linking layer centers
  const axisGeo = new THREE.BufferGeometry();
  axisGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([0, 0, -2.35, 0, 0, 2.35], 3)
  );
  const axisMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.scientificAccent,
    transparent: true,
    opacity: 0.45,
  });
  group.add(new THREE.LineSegments(axisGeo, axisMat));

  const fadingEntries: FadingMaterialEntry[] = [
    { material: nodeMat, baseOpacity: 1 },
    { material: planeMat, baseOpacity: 0.16 },
    { material: frameMat, baseOpacity: 0.42 },
    { material: filamentMat, baseOpacity: 0.58 },
    { material: pulseMat, baseOpacity: 0.85 },
    { material: axisMat, baseOpacity: 0.45 },
  ];
  const setOpacity = createOpacityController(fadingEntries);

  // Sequential propagation indicator slides smoothly along the 5 architectural layers
  const update = (elapsedSeconds: number, reducedMotion: boolean) => {
    const t = reducedMotion ? 0.5 : (elapsedSeconds * 0.22) % 1;
    const zPos = -2.0 + t * 4.0;
    const w = THREE.MathUtils.lerp(3.58, 1.63, t);
    const h = THREE.MathUtils.lerp(2.53, 1.28, t);
    pulseFrame.position.z = zPos;
    pulseFrame.scale.set(w, h, 1);
  };
  update(0, false);

  return {
    id: 'deep-learning',
    group,
    boundingRadius: 2.95,
    restPitch: 0.22,
    restYaw: -0.62,
    update,
    setOpacity,
    dispose: () => {
      nodeGeo.dispose();
      frameGeo.dispose();
      filamentGeo.dispose();
      pulseGeo.dispose();
      axisGeo.dispose();
      planeGeos.forEach((g) => g.dispose());
      nodeMat.dispose();
      planeMat.dispose();
      frameMat.dispose();
      filamentMat.dispose();
      pulseMat.dispose();
      axisMat.dispose();
    },
  };
}
