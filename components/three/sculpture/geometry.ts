import * as THREE from 'three';
import { QualityPreset } from './config';

export interface SculptureGeometries {
  ribbonGeometry: THREE.BufferGeometry;
  accentGeometry: THREE.BufferGeometry;
  filamentGeometry: THREE.BufferGeometry;
  strutGeometry: THREE.BufferGeometry;
  shadowGeometry: THREE.BufferGeometry;
  metrics: {
    ribbonTriangles: number;
    accentTriangles: number;
    totalTriangles: number;
    filamentSegments: number;
    strutSegments: number;
  };
}

/**
 * Evaluates the primary closed mathematical manifold curve C(u), u in [0, 2*PI).
 *
 * Foundation: Asymmetric harmonic (p=2, q=3) trefoil embedding with gentle
 * sculptural eccentricity so every viewing angle preserves open negative space
 * and an unmistakable, balanced architectural silhouette.
 */
export function sampleManifoldPoint(u: number, target: THREE.Vector3): THREE.Vector3 {
  const R = 1.92;
  const a = 0.72;
  const radialMod = 0.14 * Math.sin(2 * u + 0.4);
  const r = R + a * Math.cos(3 * u) + radialMod;

  const x = r * Math.cos(2 * u) + 0.18 * Math.cos(u);
  const y = 0.96 * Math.sin(3 * u) + 0.18 * Math.cos(2 * u - 0.35);
  const z = r * Math.sin(2 * u) - 0.12 * Math.sin(u);

  return target.set(x, y, z);
}

/**
 * Evaluates the slender inner Research Blue harmonic spine offset cleanly
 * inside the primary curve to create architectural layering without z-fighting.
 */
function sampleAccentPoint(u: number, target: THREE.Vector3): THREE.Vector3 {
  const R = 1.38;
  const a = 0.44;
  const r = R + a * Math.cos(3 * u + Math.PI * 0.33);

  const x = r * Math.cos(2 * u + 0.12);
  const y = 0.56 * Math.sin(3 * u + Math.PI * 0.33) + 0.12 * Math.sin(2 * u);
  const z = r * Math.sin(2 * u + 0.12);

  return target.set(x, y, z);
}

interface ClosedFrame {
  position: THREE.Vector3;
  tangent: THREE.Vector3;
  normal: THREE.Vector3;
  binormal: THREE.Vector3;
}

/**
 * Builds twist-free, seam-closed Parallel Transport (Bishop) frames along any
 * closed parametric curve. Unlike Frenet-Serret frames, Bishop frames do not
 * flip at inflection points; residual holonomy angle is distributed linearly
 * around the loop so start and end frames join smoothly with zero seam.
 */
function buildClosedBishopFrames(
  sampler: (u: number, out: THREE.Vector3) => THREE.Vector3,
  segments: number
): ClosedFrame[] {
  const pts: THREE.Vector3[] = [];
  const tangents: THREE.Vector3[] = [];
  const eps = 1e-4;
  const prev = new THREE.Vector3();
  const next = new THREE.Vector3();

  for (let i = 0; i < segments; i++) {
    const u = (i / segments) * Math.PI * 2;
    const p = sampler(u, new THREE.Vector3());
    pts.push(p);

    sampler(u - eps, prev);
    sampler(u + eps, next);
    tangents.push(next.clone().sub(prev).normalize());
  }

  // Seed initial orthonormal normal perpendicular to T[0]
  const ref = Math.abs(tangents[0].y) < 0.85 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const n0 = new THREE.Vector3().crossVectors(tangents[0], ref).normalize();

  const normals: THREE.Vector3[] = [n0];
  const rotAxis = new THREE.Vector3();
  const q = new THREE.Quaternion();

  for (let i = 1; i <= segments; i++) {
    const tPrev = tangents[i - 1];
    const tCurr = tangents[i % segments];
    rotAxis.crossVectors(tPrev, tCurr);
    const axisLen = rotAxis.length();

    const nNext = normals[i - 1].clone();
    if (axisLen > 1e-6) {
      rotAxis.divideScalar(axisLen);
      const angle = Math.acos(THREE.MathUtils.clamp(tPrev.dot(tCurr), -1, 1));
      q.setFromAxisAngle(rotAxis, angle);
      nNext.applyQuaternion(q).normalize();
    }
    normals.push(nNext);
  }

  // Compute closed-loop holonomy mismatch and linearly remove it for zero seam
  const nStart = normals[0];
  const nEnd = normals[segments];
  const cosAngle = THREE.MathUtils.clamp(nStart.dot(nEnd), -1, 1);
  const sign = new THREE.Vector3().crossVectors(nEnd, nStart).dot(tangents[0]) >= 0 ? 1 : -1;
  const totalTwistFix = sign * Math.acos(cosAngle);

  const frames: ClosedFrame[] = [];
  for (let i = 0; i < segments; i++) {
    const frac = i / segments;
    const t = tangents[i];
    const n = normals[i].clone();
    q.setFromAxisAngle(t, totalTwistFix * frac);
    n.applyQuaternion(q).normalize();
    const b = new THREE.Vector3().crossVectors(t, n).normalize();

    frames.push({
      position: pts[i],
      tangent: t,
      normal: n,
      binormal: b,
    });
  }

  return frames;
}

/**
 * Generates a custom closed, indexed sculptural ribbon BufferGeometry with a
 * modulated chamfered-elliptic airfoil cross-section and exact smooth closure.
 */
function buildSculpturalRibbon(
  frames: ClosedFrame[],
  vSegments: number
): THREE.BufferGeometry {
  const uSegments = frames.length;
  const uStride = uSegments + 1;
  const vStride = vSegments + 1;

  const positions = new Float32Array(uStride * vStride * 3);
  const uvs = new Float32Array(uStride * vStride * 2);
  const indices: number[] = [];

  const nVec = new THREE.Vector3();
  const bVec = new THREE.Vector3();
  const pt = new THREE.Vector3();

  for (let iu = 0; iu <= uSegments; iu++) {
    const frame = frames[iu % uSegments];
    const uParam = (iu / uSegments) * Math.PI * 2;

    // Deliberate 1-full-revolution torsional twist (exact closure at 2*PI)
    const twist = uParam + 0.35 * Math.sin(3 * uParam);
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);

    // Sculptural breath: wide flat ribbons alternating with slender waists
    const halfWidth = 0.255 * (1 + 0.28 * Math.cos(3 * uParam));
    const halfThick = 0.052 * (1 + 0.14 * Math.sin(3 * uParam));

    nVec.copy(frame.normal).multiplyScalar(cosT).addScaledVector(frame.binormal, sinT);
    bVec.copy(frame.normal).multiplyScalar(-sinT).addScaledVector(frame.binormal, cosT);

    for (let iv = 0; iv <= vSegments; iv++) {
      const vFrac = iv / vSegments;
      const vAngle = vFrac * Math.PI * 2;

      // Squircle-like airfoil cross-section for crisp specular light ridges
      const c = Math.cos(vAngle);
      const s = Math.sin(vAngle);
      const localW = halfWidth * Math.sign(c) * Math.pow(Math.abs(c), 0.78);
      const localH = halfThick * Math.sign(s) * Math.pow(Math.abs(s), 0.85);

      pt.copy(frame.position)
        .addScaledVector(nVec, localW)
        .addScaledVector(bVec, localH);

      const idx = iu * vStride + iv;
      positions[idx * 3] = pt.x;
      positions[idx * 3 + 1] = pt.y;
      positions[idx * 3 + 2] = pt.z;

      uvs[idx * 2] = (iu / uSegments) * 6.0;
      uvs[idx * 2 + 1] = vFrac;
    }
  }

  for (let iu = 0; iu < uSegments; iu++) {
    for (let iv = 0; iv < vSegments; iv++) {
      const a = iu * vStride + iv;
      const b = (iu + 1) * vStride + iv;
      const c = (iu + 1) * vStride + (iv + 1);
      const d = iu * vStride + (iv + 1);

      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();

  // Weld exact seam normals between iu=0 and iu=uSegments
  const normAttr = geom.attributes.normal;
  const seamA = new THREE.Vector3();
  const seamB = new THREE.Vector3();
  for (let iv = 0; iv <= vSegments; iv++) {
    const i0 = iv;
    const iEnd = uSegments * vStride + iv;
    seamA.fromBufferAttribute(normAttr, i0);
    seamB.fromBufferAttribute(normAttr, iEnd);
    seamA.add(seamB).normalize();
    normAttr.setXYZ(i0, seamA.x, seamA.y, seamA.z);
    normAttr.setXYZ(iEnd, seamA.x, seamA.y, seamA.z);
  }
  normAttr.needsUpdate = true;

  return geom;
}

/**
 * Generates the slender anodized Research Blue inner spine along the companion manifold.
 */
function buildAccentSpine(frames: ClosedFrame[], vSegments: number): THREE.BufferGeometry {
  const uSegments = frames.length;
  const uStride = uSegments + 1;
  const vStride = vSegments + 1;

  const positions = new Float32Array(uStride * vStride * 3);
  const uvs = new Float32Array(uStride * vStride * 2);
  const indices: number[] = [];
  const pt = new THREE.Vector3();

  for (let iu = 0; iu <= uSegments; iu++) {
    const frame = frames[iu % uSegments];
    const uParam = (iu / uSegments) * Math.PI * 2;
    const radius = 0.036 * (1 + 0.16 * Math.cos(3 * uParam));

    for (let iv = 0; iv <= vSegments; iv++) {
      const vFrac = iv / vSegments;
      const vAngle = vFrac * Math.PI * 2;
      pt.copy(frame.position)
        .addScaledVector(frame.normal, Math.cos(vAngle) * radius)
        .addScaledVector(frame.binormal, Math.sin(vAngle) * radius);

      const idx = iu * vStride + iv;
      positions[idx * 3] = pt.x;
      positions[idx * 3 + 1] = pt.y;
      positions[idx * 3 + 2] = pt.z;

      uvs[idx * 2] = (iu / uSegments) * 4.0;
      uvs[idx * 2 + 1] = vFrac;
    }
  }

  for (let iu = 0; iu < uSegments; iu++) {
    for (let iv = 0; iv < vSegments; iv++) {
      const a = iu * vStride + iv;
      const b = (iu + 1) * vStride + iv;
      const c = (iu + 1) * vStride + (iv + 1);
      const d = iu * vStride + (iv + 1);

      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Merges secondary helical mathematical filaments around the primary ribbon
 * into a single LineSegments BufferGeometry (1 draw call total).
 */
function buildFilamentNetwork(
  frames: ClosedFrame[],
  filamentCount: number,
  segments: number
): THREE.BufferGeometry {
  const verts: number[] = [];
  const pA = new THREE.Vector3();
  const pB = new THREE.Vector3();
  const uLen = frames.length;

  const evalFilament = (idx: number, phaseOffset: number, out: THREE.Vector3) => {
    const uFrac = (idx % segments) / segments;
    const fIdx = Math.floor(uFrac * uLen) % uLen;
    const f = frames[fIdx];
    const u = uFrac * Math.PI * 2;
    const angle = u * 2.0 + phaseOffset;
    const offsetRadius = 0.44 + 0.08 * Math.sin(3 * u);

    return out
      .copy(f.position)
      .addScaledVector(f.normal, Math.cos(angle) * offsetRadius)
      .addScaledVector(f.binormal, Math.sin(angle) * offsetRadius);
  };

  for (let k = 0; k < filamentCount; k++) {
    const phase = (k / filamentCount) * Math.PI * 2;
    for (let i = 0; i < segments; i++) {
      evalFilament(i, phase, pA);
      evalFilament(i + 1, phase, pB);
      verts.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  return geom;
}

/**
 * Merges sparse architectural radial meridian struts tying the primary ribbon
 * frame to the outer filament trajectory into a single draw call.
 */
function buildMeridianStruts(frames: ClosedFrame[], strutCount: number): THREE.BufferGeometry {
  const verts: number[] = [];
  const pOuter = new THREE.Vector3();
  const uLen = frames.length;

  for (let s = 0; s < strutCount; s++) {
    const uFrac = s / strutCount;
    const f = frames[Math.floor(uFrac * uLen) % uLen];
    const u = uFrac * Math.PI * 2;
    const angle = u * 2.0;
    const outerRadius = 0.44 + 0.08 * Math.sin(3 * u);

    pOuter
      .copy(f.position)
      .addScaledVector(f.normal, Math.cos(angle) * outerRadius)
      .addScaledVector(f.binormal, Math.sin(angle) * outerRadius);

    verts.push(
      f.position.x,
      f.position.y,
      f.position.z,
      pOuter.x,
      pOuter.y,
      pOuter.z
    );
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  return geom;
}

export function createSculptureGeometries(preset: QualityPreset): SculptureGeometries {
  const primaryFrames = buildClosedBishopFrames(sampleManifoldPoint, preset.uSegments);
  const accentFrames = buildClosedBishopFrames(sampleAccentPoint, preset.accentUSegments);

  const ribbonGeometry = buildSculpturalRibbon(primaryFrames, preset.vSegments);
  const accentGeometry = buildAccentSpine(accentFrames, preset.accentVSegments);
  const filamentGeometry = buildFilamentNetwork(
    primaryFrames,
    preset.filamentCount,
    preset.filamentSegments
  );
  const strutGeometry = buildMeridianStruts(primaryFrames, preset.strutCount);
  const shadowGeometry = new THREE.PlaneGeometry(7.6, 7.6);
  shadowGeometry.rotateX(-Math.PI / 2);

  const ribbonTriangles = (ribbonGeometry.index?.count ?? 0) / 3;
  const accentTriangles = (accentGeometry.index?.count ?? 0) / 3;

  return {
    ribbonGeometry,
    accentGeometry,
    filamentGeometry,
    strutGeometry,
    shadowGeometry,
    metrics: {
      ribbonTriangles,
      accentTriangles,
      totalTriangles: ribbonTriangles + accentTriangles,
      filamentSegments: filamentGeometry.attributes.position.count / 2,
      strutSegments: strutGeometry.attributes.position.count / 2,
    },
  };
}
