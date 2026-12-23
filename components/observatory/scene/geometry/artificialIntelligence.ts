import * as THREE from 'three';
import { EXHIBITION_PALETTE } from '../config';
import { createOpacityController, FadingMaterialEntry } from '../materials';
import { ExhibitBuild, ObservatoryQualityPreset } from '../types';

/**
 * Exhibit 03 — Artificial Intelligence
 * Concept: Interlocking polyhedral reasoning architecture linking a central
 * geometric core, faceted orbital frames, Fibonacci-distributed peripheral
 * nodes, and a selective Research-Cyan traversal pathway. Conceptual artwork.
 */
export function buildArtificialIntelligenceExhibit(
  brushedTexture: THREE.Texture,
  preset: ObservatoryQualityPreset
): ExhibitBuild {
  const group = new THREE.Group();

  // 1. Sculpted Faceted Central Core
  const coreGeo = new THREE.IcosahedronGeometry(0.76, 0);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: EXHIBITION_PALETTE.graphite,
    metalness: 0.78,
    roughness: 0.62,
    roughnessMap: brushedTexture,
    flatShading: true,
    clearcoat: 0.25,
    envMapIntensity: 1.25,
    transparent: true,
    opacity: 1,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  group.add(coreMesh);

  // Fine wireframe edge cage hugging the central polyhedron
  const coreEdgesGeo = new THREE.EdgesGeometry(coreGeo);
  const coreEdgesMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.silverLine,
    transparent: true,
    opacity: 0.55,
  });
  coreMesh.add(new THREE.LineSegments(coreEdgesGeo, coreEdgesMat));

  // 2. Two Angled Interlocking Architectural Rings
  const ringOuterGeo = new THREE.TorusGeometry(
    1.72,
    0.032,
    preset.ringRadialSegments,
    preset.ringTubularSegments
  );
  const ringInnerGeo = new THREE.TorusGeometry(
    1.34,
    0.026,
    preset.ringRadialSegments,
    preset.ringTubularSegments
  );

  const ringMat = new THREE.MeshPhysicalMaterial({
    color: EXHIBITION_PALETTE.titanium,
    metalness: 0.82,
    roughness: 0.4,
    clearcoat: 0.22,
    transparent: true,
    opacity: 0.92,
    envMapIntensity: 1.2,
  });

  const outerRing = new THREE.Mesh(ringOuterGeo, ringMat);
  outerRing.rotation.set(0.72, 0.35, 0.18);
  group.add(outerRing);

  const innerRing = new THREE.Mesh(ringInnerGeo, ringMat);
  innerRing.rotation.set(-0.58, 0.85, -0.32);
  group.add(innerRing);

  // 3. Deterministic Fibonacci-Sphere Peripheral Nodes (18 nodes, 1 draw call)
  const nodeCount = 18;
  const peripheralPts: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < nodeCount; i++) {
    const y = 1 - (i / (nodeCount - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const shellR = i % 3 === 0 ? 2.38 : 2.02;

    peripheralPts.push(
      new THREE.Vector3(
        Math.cos(theta) * radiusAtY * shellR,
        y * shellR * 0.88,
        Math.sin(theta) * radiusAtY * shellR
      )
    );
  }

  const satGeo = new THREE.OctahedronGeometry(0.088, 0);
  const satMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.6,
    roughness: 0.32,
    transparent: true,
    opacity: 1,
  });
  const satMesh = new THREE.InstancedMesh(satGeo, satMat, nodeCount);
  const dummy = new THREE.Object3D();
  const cyanCol = new THREE.Color(EXHIBITION_PALETTE.scientificAccent);
  const ivoryCol = new THREE.Color(EXHIBITION_PALETTE.ivoryNode);
  const slateCol = new THREE.Color(0x64748b);

  const highlightIndices = [1, 5, 9, 13, 16];
  peripheralPts.forEach((pt, i) => {
    dummy.position.copy(pt);
    dummy.rotation.set(i * 0.4, i * 0.7, 0);
    const s = highlightIndices.includes(i) ? 1.25 : i % 3 === 0 ? 1.05 : 0.82;
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    satMesh.setMatrixAt(i, dummy.matrix);
    satMesh.setColorAt(
      i,
      highlightIndices.includes(i) ? cyanCol : i % 2 === 0 ? ivoryCol : slateCol
    );
  });
  satMesh.instanceMatrix.needsUpdate = true;
  if (satMesh.instanceColor) satMesh.instanceColor.needsUpdate = true;
  group.add(satMesh);

  // 4. Hierarchical Relationship Network (core spokes + nearest neighbor chords)
  const netVerts: number[] = [];
  peripheralPts.forEach((pt, i) => {
    // Structural spokes for every 3rd node to the central reasoning core
    if (i % 3 === 0) {
      netVerts.push(0, 0, 0, pt.x, pt.y, pt.z);
    }

    // Two nearest neighbor links per node (avoid duplicate pairs via index > i)
    const neighbors = peripheralPts
      .map((other, idx) => ({ idx, other, d2: pt.distanceToSquared(other) }))
      .filter((item) => item.idx > i)
      .sort((a, b) => a.d2 - b.d2)
      .slice(0, 2);

    for (const nb of neighbors) {
      netVerts.push(pt.x, pt.y, pt.z, nb.other.x, nb.other.y, nb.other.z);
    }
  });

  const netGeo = new THREE.BufferGeometry();
  netGeo.setAttribute('position', new THREE.Float32BufferAttribute(netVerts, 3));
  const netMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.silverLine,
    transparent: true,
    opacity: 0.32,
  });
  group.add(new THREE.LineSegments(netGeo, netMat));

  // 5. Selective Research-Cyan Heuristic Pathway Connecting Highlight Nodes
  const pathPts = [
    peripheralPts[highlightIndices[0]],
    peripheralPts[highlightIndices[1]],
    new THREE.Vector3(0, 0, 0),
    peripheralPts[highlightIndices[2]],
    peripheralPts[highlightIndices[3]],
    peripheralPts[highlightIndices[4]],
  ];
  const pathwayCurve = new THREE.CatmullRomCurve3(pathPts);
  const pathwayGeo = new THREE.TubeGeometry(
    pathwayCurve,
    preset.accentTubeSegments,
    0.024,
    8,
    false
  );
  const pathwayMat = new THREE.MeshPhysicalMaterial({
    color: EXHIBITION_PALETTE.scientificAccent,
    metalness: 0.35,
    roughness: 0.25,
    emissive: 0x0b4f78,
    emissiveIntensity: 0.5,
    transparent: true,
    opacity: 0.96,
  });
  group.add(new THREE.Mesh(pathwayGeo, pathwayMat));

  const fadingEntries: FadingMaterialEntry[] = [
    { material: coreMat, baseOpacity: 1 },
    { material: coreEdgesMat, baseOpacity: 0.55 },
    { material: ringMat, baseOpacity: 0.92 },
    { material: satMat, baseOpacity: 1 },
    { material: netMat, baseOpacity: 0.32 },
    { material: pathwayMat, baseOpacity: 0.96 },
  ];
  const setOpacity = createOpacityController(fadingEntries);

  // Subtle counter-rotation of interlocking rings (zero allocations)
  const update = (elapsedSeconds: number, reducedMotion: boolean) => {
    if (reducedMotion) return;
    outerRing.rotation.z = 0.18 + elapsedSeconds * 0.08;
    innerRing.rotation.z = -0.32 - elapsedSeconds * 0.11;
    coreMesh.rotation.y = elapsedSeconds * 0.09;
  };

  return {
    id: 'artificial-intelligence',
    group,
    boundingRadius: 2.7,
    restPitch: 0.18,
    restYaw: -0.35,
    update,
    setOpacity,
    dispose: () => {
      coreGeo.dispose();
      coreEdgesGeo.dispose();
      ringOuterGeo.dispose();
      ringInnerGeo.dispose();
      satGeo.dispose();
      netGeo.dispose();
      pathwayGeo.dispose();
      coreMat.dispose();
      coreEdgesMat.dispose();
      ringMat.dispose();
      satMat.dispose();
      netMat.dispose();
      pathwayMat.dispose();
    },
  };
}
