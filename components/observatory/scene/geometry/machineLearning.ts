import * as THREE from 'three';
import { EXHIBITION_PALETTE } from '../config';
import { createOpacityController, FadingMaterialEntry } from '../materials';
import { ExhibitBuild, ObservatoryQualityPreset } from '../types';

/**
 * Analytic smooth double-saddle manifold z = f(x, z) representing conceptual
 * statistical loss / decision topography. Zero per-frame CPU vertex updates.
 */
function evalManifoldY(x: number, z: number): number {
  const gaussA = 0.92 * Math.exp(-((x + 0.85) * (x + 0.85) + (z - 0.55) * (z - 0.55)) * 0.55);
  const gaussB = -0.82 * Math.exp(-((x - 0.9) * (x - 0.9) + (z + 0.5) * (z + 0.5)) * 0.52);
  const saddle = 0.12 * (x * x - z * z) * Math.exp(-(x * x + z * z) * 0.08);
  return gaussA + gaussB + saddle;
}

/**
 * Exhibit 02 — Machine Learning
 * Concept: Smooth curved parametric decision manifold, structured isoparametric
 * grid, contrasting Research-Cyan conceptual boundary curve, and deterministic
 * abstract sample markers. Not real training data.
 */
export function buildMachineLearningExhibit(
  brushedTexture: THREE.Texture,
  preset: ObservatoryQualityPreset
): ExhibitBuild {
  const group = new THREE.Group();

  const uSeg = preset.manifoldSegmentsU;
  const vSeg = preset.manifoldSegmentsV;
  const spanX = 4.5;
  const spanZ = 3.8;

  // 1. Primary Indexed Parametric Surface
  const positions = new Float32Array((uSeg + 1) * (vSeg + 1) * 3);
  const uvs = new Float32Array((uSeg + 1) * (vSeg + 1) * 2);
  const indices: number[] = [];

  for (let iu = 0; iu <= uSeg; iu++) {
    const fu = iu / uSeg;
    const x = (fu - 0.5) * spanX;
    for (let iv = 0; iv <= vSeg; iv++) {
      const fv = iv / vSeg;
      const z = (fv - 0.5) * spanZ;
      const y = evalManifoldY(x, z);

      const idx = iu * (vSeg + 1) + iv;
      positions[idx * 3] = x;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z;
      uvs[idx * 2] = fu * 2;
      uvs[idx * 2 + 1] = fv * 2;
    }
  }

  for (let iu = 0; iu < uSeg; iu++) {
    for (let iv = 0; iv < vSeg; iv++) {
      const a = iu * (vSeg + 1) + iv;
      const b = (iu + 1) * (vSeg + 1) + iv;
      const c = (iu + 1) * (vSeg + 1) + (iv + 1);
      const d = iu * (vSeg + 1) + (iv + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const surfaceGeo = new THREE.BufferGeometry();
  surfaceGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  surfaceGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  surfaceGeo.setIndex(indices);
  surfaceGeo.computeVertexNormals();

  const surfaceMat = new THREE.MeshPhysicalMaterial({
    color: EXHIBITION_PALETTE.graphite,
    metalness: 0.62,
    roughness: 0.72,
    roughnessMap: brushedTexture,
    clearcoat: 0.25,
    clearcoatRoughness: 0.35,
    transparent: true,
    opacity: 0.86,
    side: THREE.DoubleSide,
    envMapIntensity: 1.15,
  });
  const surfaceMesh = new THREE.Mesh(surfaceGeo, surfaceMat);
  group.add(surfaceMesh);

  // 2. Crisp Structured Isoparametric Grid (offset +0.012 to eliminate z-fighting)
  const gridVerts: number[] = [];
  const stepLinesX = 12;
  const stepLinesZ = 10;
  const yBias = 0.012;

  for (let i = 0; i <= stepLinesX; i++) {
    const x = (i / stepLinesX - 0.5) * spanX;
    for (let j = 0; j < vSeg; j++) {
      const z0 = (j / vSeg - 0.5) * spanZ;
      const z1 = ((j + 1) / vSeg - 0.5) * spanZ;
      gridVerts.push(x, evalManifoldY(x, z0) + yBias, z0, x, evalManifoldY(x, z1) + yBias, z1);
    }
  }

  for (let j = 0; j <= stepLinesZ; j++) {
    const z = (j / stepLinesZ - 0.5) * spanZ;
    for (let i = 0; i < uSeg; i++) {
      const x0 = (i / uSeg - 0.5) * spanX;
      const x1 = ((i + 1) / uSeg - 0.5) * spanX;
      gridVerts.push(x0, evalManifoldY(x0, z) + yBias, z, x1, evalManifoldY(x1, z) + yBias, z);
    }
  }

  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridVerts, 3));
  const gridMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.silverLine,
    transparent: true,
    opacity: 0.38,
  });
  group.add(new THREE.LineSegments(gridGeo, gridMat));

  // 3. Contrasting Research-Cyan Conceptual Decision Boundary Curve
  const boundaryPoints: THREE.Vector3[] = [];
  const samples = 48;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples - 0.5;
    const z = t * (spanZ * 0.96);
    const x = 0.85 * Math.sin(t * Math.PI * 1.45);
    const y = evalManifoldY(x, z) + 0.04;
    boundaryPoints.push(new THREE.Vector3(x, y, z));
  }
  const boundaryCurve = new THREE.CatmullRomCurve3(boundaryPoints);
  const boundaryGeo = new THREE.TubeGeometry(
    boundaryCurve,
    preset.accentTubeSegments,
    0.032,
    8,
    false
  );
  const boundaryMat = new THREE.MeshPhysicalMaterial({
    color: EXHIBITION_PALETTE.scientificAccent,
    metalness: 0.35,
    roughness: 0.25,
    emissive: 0x0b4f78,
    emissiveIntensity: 0.55,
    transparent: true,
    opacity: 1,
  });
  group.add(new THREE.Mesh(boundaryGeo, boundaryMat));

  // 4. Secondary Architectural Reference Datum Plane Below Manifold
  const basePlaneY = -1.25;
  const datumVerts: number[] = [
    -spanX * 0.5, basePlaneY, -spanZ * 0.5, spanX * 0.5, basePlaneY, -spanZ * 0.5,
    spanX * 0.5, basePlaneY, -spanZ * 0.5, spanX * 0.5, basePlaneY, spanZ * 0.5,
    spanX * 0.5, basePlaneY, spanZ * 0.5, -spanX * 0.5, basePlaneY, spanZ * 0.5,
    -spanX * 0.5, basePlaneY, spanZ * 0.5, -spanX * 0.5, basePlaneY, -spanZ * 0.5,
    // Four quiet vertical corner plumb lines
    -spanX * 0.5, basePlaneY, -spanZ * 0.5, -spanX * 0.5, evalManifoldY(-spanX * 0.5, -spanZ * 0.5), -spanZ * 0.5,
    spanX * 0.5, basePlaneY, -spanZ * 0.5, spanX * 0.5, evalManifoldY(spanX * 0.5, -spanZ * 0.5), -spanZ * 0.5,
    spanX * 0.5, basePlaneY, spanZ * 0.5, spanX * 0.5, evalManifoldY(spanX * 0.5, spanZ * 0.5), spanZ * 0.5,
    -spanX * 0.5, basePlaneY, spanZ * 0.5, -spanX * 0.5, evalManifoldY(-spanX * 0.5, spanZ * 0.5), spanZ * 0.5,
  ];
  const datumGeo = new THREE.BufferGeometry();
  datumGeo.setAttribute('position', new THREE.Float32BufferAttribute(datumVerts, 3));
  const datumMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.slateLine,
    transparent: true,
    opacity: 0.65,
  });
  group.add(new THREE.LineSegments(datumGeo, datumMat));

  // 5. Deterministic Abstract Sample Points (InstancedMesh, 1 draw call)
  const ptGeo = new THREE.SphereGeometry(0.052, 10, 10);
  const ptMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.3,
    roughness: 0.35,
    transparent: true,
    opacity: 1,
  });

  const count = preset.samplePointCount;
  const ptsMesh = new THREE.InstancedMesh(ptGeo, ptMat, count);
  const stemVerts: number[] = [];
  const dummy = new THREE.Object3D();
  const classAColor = new THREE.Color(EXHIBITION_PALETTE.scientificAccent);
  const classBColor = new THREE.Color(EXHIBITION_PALETTE.ivoryNode);

  let seed = 73319;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const x = (rand() - 0.5) * spanX * 0.84;
    const z = (rand() - 0.5) * spanZ * 0.84;
    const surfY = evalManifoldY(x, z);
    const heightOff = 0.22 + rand() * 0.42;
    const y = surfY + heightOff;

    dummy.position.set(x, y, z);
    dummy.scale.setScalar(0.85 + rand() * 0.35);
    dummy.updateMatrix();
    ptsMesh.setMatrixAt(i, dummy.matrix);

    const side = x - 0.85 * Math.sin((z / spanZ) * Math.PI * 1.45) < 0;
    ptsMesh.setColorAt(i, side ? classAColor : classBColor);

    stemVerts.push(x, surfY + 0.01, z, x, y - 0.04, z);
  }
  ptsMesh.instanceMatrix.needsUpdate = true;
  if (ptsMesh.instanceColor) ptsMesh.instanceColor.needsUpdate = true;
  group.add(ptsMesh);

  const stemGeo = new THREE.BufferGeometry();
  stemGeo.setAttribute('position', new THREE.Float32BufferAttribute(stemVerts, 3));
  const stemMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.silverLine,
    transparent: true,
    opacity: 0.26,
  });
  group.add(new THREE.LineSegments(stemGeo, stemMat));

  const fadingEntries: FadingMaterialEntry[] = [
    { material: surfaceMat, baseOpacity: 0.86 },
    { material: gridMat, baseOpacity: 0.38 },
    { material: boundaryMat, baseOpacity: 1 },
    { material: datumMat, baseOpacity: 0.65 },
    { material: ptMat, baseOpacity: 1 },
    { material: stemMat, baseOpacity: 0.26 },
  ];
  const setOpacity = createOpacityController(fadingEntries);

  return {
    id: 'machine-learning',
    group,
    boundingRadius: 3.0,
    restPitch: 0.34,
    restYaw: -0.52,
    setOpacity,
    dispose: () => {
      surfaceGeo.dispose();
      gridGeo.dispose();
      boundaryGeo.dispose();
      datumGeo.dispose();
      ptGeo.dispose();
      stemGeo.dispose();
      surfaceMat.dispose();
      gridMat.dispose();
      boundaryMat.dispose();
      datumMat.dispose();
      ptMat.dispose();
      stemMat.dispose();
    },
  };
}
