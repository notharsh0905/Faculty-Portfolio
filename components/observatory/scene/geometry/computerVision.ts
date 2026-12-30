import * as THREE from 'three';
import { EXHIBITION_PALETTE } from '../config';
import { createOpacityController, FadingMaterialEntry } from '../materials';
import { ExhibitBuild, ObservatoryQualityPreset } from '../types';

/**
 * Exhibit 04 — Computer Vision
 * Concept: Pinhole camera projection frustum with a translucent sensor image
 * plane, deterministic 3D spatial feature points projected mathematically onto
 * exact 2D image-plane coordinates, correspondence rays, and a restrained
 * target-tracking trajectory with a live perspective-projected ROI reticle.
 * Strictly conceptual — not experimental footage or faculty system output.
 */
export function buildComputerVisionExhibit(
  brushedTexture: THREE.Texture,
  preset: ObservatoryQualityPreset
): ExhibitBuild {
  const group = new THREE.Group();

  // Pinhole geometry coordinates (all projection math derives from these exact planes)
  const zOrigin = -2.0;
  const zImage = -0.55;
  const zFar = 1.6;
  const imgHalfW = 0.72;
  const imgHalfH = 0.5;
  const dzImg = zImage - zOrigin; // 1.45
  const farScale = (zFar - zOrigin) / dzImg; // ~2.4828
  const farHalfW = imgHalfW * farScale;
  const farHalfH = imgHalfH * farScale;

  const projectToImage = (p: THREE.Vector3, out: THREE.Vector3) => {
    const t = dzImg / (p.z - zOrigin);
    return out.set(p.x * t, p.y * t, zImage);
  };

  // 1. Minimal Architectural Camera Housing & Aperture Bezel at optical center O
  const bodyGeo = new THREE.CylinderGeometry(0.14, 0.2, 0.34, 20);
  bodyGeo.rotateX(Math.PI / 2);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: EXHIBITION_PALETTE.graphite,
    metalness: 0.78,
    roughness: 0.52,
    roughnessMap: brushedTexture,
    clearcoat: 0.22,
    envMapIntensity: 1.25,
    transparent: true,
    opacity: 1,
  });
  const cameraBody = new THREE.Mesh(bodyGeo, bodyMat);
  cameraBody.position.set(0, 0, zOrigin - 0.17);
  group.add(cameraBody);

  const bezelGeo = new THREE.TorusGeometry(0.145, 0.016, 10, 32);
  const bezelMat = new THREE.MeshPhysicalMaterial({
    color: EXHIBITION_PALETTE.titanium,
    metalness: 0.85,
    roughness: 0.35,
    transparent: true,
    opacity: 1,
  });
  const bezel = new THREE.Mesh(bezelGeo, bezelMat);
  bezel.position.set(0, 0, zOrigin + 0.005);
  group.add(bezel);

  // 2. Optical Center Node
  const originGeo = new THREE.SphereGeometry(0.045, 14, 14);
  const originMat = new THREE.MeshBasicMaterial({
    color: EXHIBITION_PALETTE.scientificAccent,
    transparent: true,
    opacity: 0.95,
  });
  const originDot = new THREE.Mesh(originGeo, originMat);
  originDot.position.set(0, 0, zOrigin);
  group.add(originDot);

  // 3. Translucent Sensor Image Plane & Subtle Internal Calibration Grid
  const imgPlaneGeo = new THREE.PlaneGeometry(imgHalfW * 2, imgHalfH * 2);
  const imgPlaneMat = new THREE.MeshPhysicalMaterial({
    color: 0x16202c,
    metalness: 0.2,
    roughness: 0.4,
    transparent: true,
    opacity: 0.2,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const imgPlane = new THREE.Mesh(imgPlaneGeo, imgPlaneMat);
  imgPlane.position.set(0, 0, zImage);
  group.add(imgPlane);

  const imgGridVerts: number[] = [];
  // Image-plane outer border
  imgGridVerts.push(
    -imgHalfW, -imgHalfH, zImage, imgHalfW, -imgHalfH, zImage,
    imgHalfW, -imgHalfH, zImage, imgHalfW, imgHalfH, zImage,
    imgHalfW, imgHalfH, zImage, -imgHalfW, imgHalfH, zImage,
    -imgHalfW, imgHalfH, zImage, -imgHalfW, -imgHalfH, zImage
  );
  // 4x3 sensor subdivisions
  for (let i = 1; i <= 3; i++) {
    const x = -imgHalfW + (imgHalfW * 2 * i) / 4;
    imgGridVerts.push(x, -imgHalfH, zImage, x, imgHalfH, zImage);
  }
  for (let j = 1; j <= 2; j++) {
    const y = -imgHalfH + (imgHalfH * 2 * j) / 3;
    imgGridVerts.push(-imgHalfW, y, zImage, imgHalfW, y, zImage);
  }
  const imgGridGeo = new THREE.BufferGeometry();
  imgGridGeo.setAttribute('position', new THREE.Float32BufferAttribute(imgGridVerts, 3));
  const imgGridMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.silverLine,
    transparent: true,
    opacity: 0.45,
  });
  group.add(new THREE.LineSegments(imgGridGeo, imgGridMat));

  // 4. Exact Camera Projection Frustum & Optical Axis
  const frustumVerts: number[] = [
    // Four rays from O through image-plane corners to far viewing plane
    0, 0, zOrigin, -farHalfW, -farHalfH, zFar,
    0, 0, zOrigin, farHalfW, -farHalfH, zFar,
    0, 0, zOrigin, farHalfW, farHalfH, zFar,
    0, 0, zOrigin, -farHalfW, farHalfH, zFar,
    // Far plane perimeter
    -farHalfW, -farHalfH, zFar, farHalfW, -farHalfH, zFar,
    farHalfW, -farHalfH, zFar, farHalfW, farHalfH, zFar,
    farHalfW, farHalfH, zFar, -farHalfW, farHalfH, zFar,
    -farHalfW, farHalfH, zFar, -farHalfW, -farHalfH, zFar,
  ];
  const frustumGeo = new THREE.BufferGeometry();
  frustumGeo.setAttribute('position', new THREE.Float32BufferAttribute(frustumVerts, 3));
  const frustumMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.silverLine,
    transparent: true,
    opacity: 0.34,
  });
  group.add(new THREE.LineSegments(frustumGeo, frustumMat));

  const axisGeo = new THREE.BufferGeometry();
  axisGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([0, 0, zOrigin, 0, 0, zFar + 0.15], 3)
  );
  const axisMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.slateLine,
    transparent: true,
    opacity: 0.65,
  });
  group.add(new THREE.LineSegments(axisGeo, axisMat));

  // 5. Deterministic 3D Spatial Feature Points + Exact Projected 2D Image Points
  const rawFeatures: [number, number, number][] = [
    [-0.95, 0.56, 0.62],
    [-0.58, 0.72, 1.15],
    [-0.36, -0.44, 0.48],
    [-1.18, -0.28, 1.24],
    [-0.74, 0.08, 0.92],
    [-0.18, 0.42, 0.54],
    [0.24, 0.64, 1.08],
    [0.82, 0.48, 0.78],
    [1.14, 0.18, 1.32],
    [0.64, -0.26, 0.56],
    [0.98, -0.62, 1.18],
    [0.18, -0.68, 0.98],
    [-0.42, 0.24, 1.44],
    [0.44, 0.12, 1.42],
  ];

  const spatialPoints = rawFeatures.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const projectedPoints = spatialPoints.map((p) => projectToImage(p, new THREE.Vector3()));

  const feat3dGeo = new THREE.OctahedronGeometry(0.055, 0);
  const feat3dMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.7,
    roughness: 0.48,
    roughnessMap: brushedTexture,
    clearcoat: 0.2,
    transparent: true,
    opacity: 1,
  });
  const feat3dMesh = new THREE.InstancedMesh(feat3dGeo, feat3dMat, spatialPoints.length);

  const feat2dGeo = new THREE.CircleGeometry(0.026, 12);
  const feat2dMat = new THREE.MeshBasicMaterial({
    color: EXHIBITION_PALETTE.ivoryNode,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.88,
  });
  const feat2dMesh = new THREE.InstancedMesh(feat2dGeo, feat2dMat, projectedPoints.length);

  const dummy = new THREE.Object3D();
  const ivoryColor = new THREE.Color(EXHIBITION_PALETTE.ivoryNode);
  const slateColor = new THREE.Color(0x7c8ea3);

  spatialPoints.forEach((pt, i) => {
    dummy.position.copy(pt);
    dummy.rotation.set(0.3, i * 0.4, 0);
    dummy.scale.setScalar(i % 3 === 0 ? 1.18 : 0.92);
    dummy.updateMatrix();
    feat3dMesh.setMatrixAt(i, dummy.matrix);
    feat3dMesh.setColorAt(i, i % 3 === 0 ? ivoryColor : slateColor);

    dummy.position.copy(projectedPoints[i]);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    feat2dMesh.setMatrixAt(i, dummy.matrix);
  });
  feat3dMesh.instanceMatrix.needsUpdate = true;
  if (feat3dMesh.instanceColor) feat3dMesh.instanceColor.needsUpdate = true;
  feat2dMesh.instanceMatrix.needsUpdate = true;
  group.add(feat3dMesh);
  group.add(feat2dMesh);

  // Correspondence rays connecting 3D feature points to their exact 2D projections
  const corrVerts: number[] = [];
  for (let i = 0; i < spatialPoints.length; i++) {
    const p3 = spatialPoints[i];
    const p2 = projectedPoints[i];
    corrVerts.push(p3.x, p3.y, p3.z, p2.x, p2.y, p2.z);
  }
  const corrGeo = new THREE.BufferGeometry();
  corrGeo.setAttribute('position', new THREE.Float32BufferAttribute(corrVerts, 3));
  const corrMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.slateLine,
    transparent: true,
    opacity: 0.48,
  });
  group.add(new THREE.LineSegments(corrGeo, corrMat));

  // 6. Restrained Target-Tracking Trajectory (smooth curved path through frustum)
  const trackCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-0.92, -0.32, 1.12),
      new THREE.Vector3(-0.32, 0.22, 0.72),
      new THREE.Vector3(0.36, -0.08, 0.86),
      new THREE.Vector3(0.88, 0.34, 1.24),
    ],
    false,
    'catmullrom',
    0.45
  );
  const trackGeo = new THREE.TubeGeometry(
    trackCurve,
    preset.accentTubeSegments,
    0.015,
    8,
    false
  );
  const trackMat = new THREE.MeshPhysicalMaterial({
    color: EXHIBITION_PALETTE.researchBlue,
    metalness: 0.35,
    roughness: 0.35,
    emissive: 0x0b4f78,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0.9,
  });
  group.add(new THREE.Mesh(trackGeo, trackMat));

  // Highlighted moving target (3D bounding cube edges + inner core)
  const targetGroup = new THREE.Group();
  const tempBox = new THREE.BoxGeometry(0.28, 0.28, 0.28);
  const targetBoxGeo = new THREE.EdgesGeometry(tempBox);
  tempBox.dispose();
  const targetBoxMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.scientificAccent,
    transparent: true,
    opacity: 0.92,
  });
  targetGroup.add(new THREE.LineSegments(targetBoxGeo, targetBoxMat));

  const targetCoreGeo = new THREE.SphereGeometry(0.055, 14, 14);
  const targetCoreMat = new THREE.MeshBasicMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.98,
  });
  targetGroup.add(new THREE.Mesh(targetCoreGeo, targetCoreMat));
  group.add(targetGroup);

  // Projected 2D Region-of-Interest (ROI) corner brackets on the sensor image plane
  const r = 1;
  const k = 0.42;
  const roiVerts = [
    // Top-left
    -r, r, 0, -r + k, r, 0,
    -r, r, 0, -r, r - k, 0,
    // Top-right
    r, r, 0, r - k, r, 0,
    r, r, 0, r, r - k, 0,
    // Bottom-right
    r, -r, 0, r - k, -r, 0,
    r, -r, 0, r, -r + k, 0,
    // Bottom-left
    -r, -r, 0, -r + k, -r, 0,
    -r, -r, 0, -r, -r + k, 0,
  ];
  const roiGeo = new THREE.BufferGeometry();
  roiGeo.setAttribute('position', new THREE.Float32BufferAttribute(roiVerts, 3));
  const roiMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.scientificAccent,
    transparent: true,
    opacity: 0.96,
  });
  const roiFrame = new THREE.LineSegments(roiGeo, roiMat);
  group.add(roiFrame);

  // Live optical projection ray: optical center O -> projected ROI -> 3D target
  const activeRayPositions = new Float32Array(6);
  const activeRayGeo = new THREE.BufferGeometry();
  const activeRayAttr = new THREE.BufferAttribute(activeRayPositions, 3);
  activeRayAttr.setUsage(THREE.DynamicDrawUsage);
  activeRayGeo.setAttribute('position', activeRayAttr);
  const activeRayMat = new THREE.LineBasicMaterial({
    color: EXHIBITION_PALETTE.scientificAccent,
    transparent: true,
    opacity: 0.78,
  });
  group.add(new THREE.LineSegments(activeRayGeo, activeRayMat));

  // Pre-allocated temporaries for zero-allocation rAF updates
  const targetPos = new THREE.Vector3();
  const targetProj = new THREE.Vector3();

  const update = (elapsedSeconds: number, reducedMotion: boolean) => {
    // Gentle back-and-forth tracking pass (static balanced mid-frame under reduced motion)
    const u = reducedMotion
      ? 0.56
      : 0.5 + 0.44 * Math.sin(elapsedSeconds * 0.48);

    trackCurve.getPoint(u, targetPos);
    projectToImage(targetPos, targetProj);

    targetGroup.position.copy(targetPos);

    // Exact perspective-scaled ROI bracket on image plane
    const perspScale = dzImg / (targetPos.z - zOrigin);
    roiFrame.position.set(targetProj.x, targetProj.y, zImage + 0.004);
    roiFrame.scale.setScalar(Math.max(0.08, 0.165 * perspScale));

    // Update live ray from optical center through projected ROI to 3D target
    activeRayPositions[0] = 0;
    activeRayPositions[1] = 0;
    activeRayPositions[2] = zOrigin;
    activeRayPositions[3] = targetPos.x;
    activeRayPositions[4] = targetPos.y;
    activeRayPositions[5] = targetPos.z;
    activeRayAttr.needsUpdate = true;
  };
  update(0, false);

  const fadingEntries: FadingMaterialEntry[] = [
    { material: bodyMat, baseOpacity: 1 },
    { material: bezelMat, baseOpacity: 1 },
    { material: originMat, baseOpacity: 0.95 },
    { material: imgPlaneMat, baseOpacity: 0.2 },
    { material: imgGridMat, baseOpacity: 0.45 },
    { material: frustumMat, baseOpacity: 0.34 },
    { material: axisMat, baseOpacity: 0.65 },
    { material: feat3dMat, baseOpacity: 1 },
    { material: feat2dMat, baseOpacity: 0.88 },
    { material: corrMat, baseOpacity: 0.48 },
    { material: trackMat, baseOpacity: 0.9 },
    { material: targetBoxMat, baseOpacity: 0.92 },
    { material: targetCoreMat, baseOpacity: 0.98 },
    { material: roiMat, baseOpacity: 0.96 },
    { material: activeRayMat, baseOpacity: 0.78 },
  ];
  const setOpacity = createOpacityController(fadingEntries);

  return {
    id: 'computer-vision',
    group,
    boundingRadius: 2.95,
    restPitch: 0.19,
    restYaw: -0.68,
    update,
    setOpacity,
    dispose: () => {
      bodyGeo.dispose();
      bezelGeo.dispose();
      originGeo.dispose();
      imgPlaneGeo.dispose();
      imgGridGeo.dispose();
      frustumGeo.dispose();
      axisGeo.dispose();
      feat3dGeo.dispose();
      feat2dGeo.dispose();
      corrGeo.dispose();
      trackGeo.dispose();
      targetBoxGeo.dispose();
      targetCoreGeo.dispose();
      roiGeo.dispose();
      activeRayGeo.dispose();
      bodyMat.dispose();
      bezelMat.dispose();
      originMat.dispose();
      imgPlaneMat.dispose();
      imgGridMat.dispose();
      frustumMat.dispose();
      axisMat.dispose();
      feat3dMat.dispose();
      feat2dMat.dispose();
      corrMat.dispose();
      trackMat.dispose();
      targetBoxMat.dispose();
      targetCoreMat.dispose();
      roiMat.dispose();
      activeRayMat.dispose();
    },
  };
}
