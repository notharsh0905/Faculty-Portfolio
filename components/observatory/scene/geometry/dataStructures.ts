import * as THREE from 'three';
import { EXHIBITION_PALETTE } from '../config';
import { createOpacityController, FadingMaterialEntry } from '../materials';
import { ExhibitBuild, ObservatoryQualityPreset } from '../types';

interface TreeNode {
  id: number;
  level: number;
  pos: THREE.Vector3;
  parentId: number | null;
}

/**
 * Exhibit 04 — Data Structures & Algorithms
 * Concept: Deterministic balanced spatial hierarchy tree (1 → 3 → 9 → 18 = 31
 * nodes) organized across four descending depth strata, with a selective
 * root-to-leaf traversal path highlight. Conceptual educational structure.
 */
export function buildDataStructuresExhibit(
  brushedTexture: THREE.Texture,
  preset: ObservatoryQualityPreset
): ExhibitBuild {
  const group = new THREE.Group();

  const levelY = [1.85, 0.72, -0.52, -1.68];
  const levelRadius = [0.0, 1.08, 1.88, 2.52];
  const nodes: TreeNode[] = [];
  let nextId = 0;

  // Root (Level 0)
  const root: TreeNode = {
    id: nextId++,
    level: 0,
    pos: new THREE.Vector3(0, levelY[0], 0),
    parentId: null,
  };
  nodes.push(root);

  // Level 1: 3 primary branches
  const lvl1: TreeNode[] = [];
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const node: TreeNode = {
      id: nextId++,
      level: 1,
      pos: new THREE.Vector3(
        Math.cos(angle) * levelRadius[1],
        levelY[1],
        Math.sin(angle) * levelRadius[1]
      ),
      parentId: root.id,
    };
    nodes.push(node);
    lvl1.push(node);
  }

  // Level 2: 3 children per branch (9 internal nodes)
  const lvl2: TreeNode[] = [];
  lvl1.forEach((parent, pi) => {
    const baseAngle = (pi / 3) * Math.PI * 2 + Math.PI / 6;
    for (let c = -1; c <= 1; c++) {
      const angle = baseAngle + c * 0.42;
      const node: TreeNode = {
        id: nextId++,
        level: 2,
        pos: new THREE.Vector3(
          Math.cos(angle) * levelRadius[2],
          levelY[2],
          Math.sin(angle) * levelRadius[2]
        ),
        parentId: parent.id,
      };
      nodes.push(node);
      lvl2.push(node);
    }
  });

  // Level 3: 2 children per Level-2 node (18 leaves)
  lvl2.forEach((parent) => {
    const baseAngle = Math.atan2(parent.pos.z, parent.pos.x);
    for (const offset of [-0.14, 0.14]) {
      const angle = baseAngle + offset;
      nodes.push({
        id: nextId++,
        level: 3,
        pos: new THREE.Vector3(
          Math.cos(angle) * levelRadius[3],
          levelY[3],
          Math.sin(angle) * levelRadius[3]
        ),
        parentId: parent.id,
      });
    }
  });

  // Highlighted deterministic traversal path: root -> branch 0 -> middle child -> leaf
  const traversalIds = [0, 1, 5, 16];
  const traversalSet = new Set(traversalIds);

  // 1. Crisp Instanced Architectural Nodes (1 draw call)
  const nodeGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
  const nodeMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.72,
    roughness: 0.56,
    roughnessMap: brushedTexture,
    clearcoat: 0.24,
    transparent: true,
    opacity: 1,
    envMapIntensity: 1.2,
  });

  const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodes.length);
  const dummy = new THREE.Object3D();
  const cyanCol = new THREE.Color(EXHIBITION_PALETTE.scientificAccent);
  const ivoryCol = new THREE.Color(EXHIBITION_PALETTE.ivoryNode);
  const titanCol = new THREE.Color(0x64748b);

  nodes.forEach((node, i) => {
    dummy.position.copy(node.pos);
    const scale =
      node.level === 0 ? 1.75 : node.level === 1 ? 1.28 : node.level === 2 ? 0.96 : 0.72;
    dummy.scale.setScalar(scale);
    dummy.rotation.set(node.level === 3 ? 0 : Math.PI / 4, Math.PI / 4, 0);
    dummy.updateMatrix();
    nodesMesh.setMatrixAt(i, dummy.matrix);

    nodesMesh.setColorAt(
      i,
      traversalSet.has(node.id)
        ? cyanCol
        : node.level <= 1
        ? ivoryCol
        : titanCol
    );
  });
  nodesMesh.instanceMatrix.needsUpdate = true;
  if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;
  group.add(nodesMesh);

  // 2. Balanced Tree Edges (1 draw call)
  const edgeVerts: number[] = [];
  nodes.forEach((node) => {
    if (node.parentId === null) return;
    const parent = nodes[node.parentId];
    edgeVerts.push(
      parent.pos.x, parent.pos.y, parent.pos.z,
      node.pos.x, node.pos.y, node.pos.z
    );
  });
  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgeVerts, 3));
  const edgeMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.silverLine,
    transparent: true,
    opacity: 0.5,
  });
  group.add(new THREE.LineSegments(edgeGeo, edgeMat));

  // 3. Horizontal Depth Stratum Rings (marking the 4 tree tiers cleanly)
  const ringVerts: number[] = [];
  const segs = 64;
  for (let l = 1; l < levelRadius.length; l++) {
    const r = levelRadius[l];
    const y = levelY[l];
    for (let s = 0; s < segs; s++) {
      const a0 = (s / segs) * Math.PI * 2;
      const a1 = ((s + 1) / segs) * Math.PI * 2;
      ringVerts.push(
        Math.cos(a0) * r, y, Math.sin(a0) * r,
        Math.cos(a1) * r, y, Math.sin(a1) * r
      );
    }
  }
  const ringGeo = new THREE.BufferGeometry();
  ringGeo.setAttribute('position', new THREE.Float32BufferAttribute(ringVerts, 3));
  const ringMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.slateLine,
    transparent: true,
    opacity: 0.65,
  });
  group.add(new THREE.LineSegments(ringGeo, ringMat));

  // 4. Selective Root-to-Leaf Traversal Highlight Tube
  const pathPoints = traversalIds.map((id) => nodes[id].pos.clone());
  const pathCurve = new THREE.CatmullRomCurve3(pathPoints, false, 'catmullrom', 0.12);
  const pathGeo = new THREE.TubeGeometry(
    pathCurve,
    preset.accentTubeSegments,
    0.028,
    8,
    false
  );
  const pathMat = new THREE.MeshPhysicalMaterial({
    color: EXHIBITION_PALETTE.scientificAccent,
    metalness: 0.35,
    roughness: 0.25,
    emissive: 0x0b4f78,
    emissiveIntensity: 0.52,
    transparent: true,
    opacity: 0.96,
  });
  group.add(new THREE.Mesh(pathGeo, pathMat));

  // 5. Small Travelling Traversal Marker Along the Exact Highlighted Path
  const markerGeo = new THREE.SphereGeometry(0.085, 12, 12);
  const markerMat = new THREE.MeshBasicMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.95,
  });
  const marker = new THREE.Mesh(markerGeo, markerMat);
  group.add(marker);

  const markerTarget = new THREE.Vector3();
  const update = (elapsedSeconds: number, reducedMotion: boolean) => {
    const u = reducedMotion ? 0.5 : (elapsedSeconds * 0.26) % 1;
    pathCurve.getPoint(u, markerTarget);
    marker.position.copy(markerTarget);
  };
  update(0, false);

  const fadingEntries: FadingMaterialEntry[] = [
    { material: nodeMat, baseOpacity: 1 },
    { material: edgeMat, baseOpacity: 0.5 },
    { material: ringMat, baseOpacity: 0.65 },
    { material: pathMat, baseOpacity: 0.96 },
    { material: markerMat, baseOpacity: 0.95 },
  ];
  const setOpacity = createOpacityController(fadingEntries);

  return {
    id: 'data-structures-algorithms',
    group,
    boundingRadius: 2.85,
    restPitch: 0.24,
    restYaw: -0.45,
    update,
    setOpacity,
    dispose: () => {
      nodeGeo.dispose();
      edgeGeo.dispose();
      ringGeo.dispose();
      pathGeo.dispose();
      markerGeo.dispose();
      nodeMat.dispose();
      edgeMat.dispose();
      ringMat.dispose();
      pathMat.dispose();
      markerMat.dispose();
    },
  };
}
