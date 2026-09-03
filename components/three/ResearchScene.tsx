'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ResearchScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 1000);
    camera.position.set(0, 1.4, 8.5);

    const devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Architectural Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambient);

    const directional = new THREE.DirectionalLight(0x38bdf8, 1.8);
    directional.position.set(6, 8, 7);
    scene.add(directional);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // --- 1. SCIENTIFIC TOPOGRAPHIC MANIFOLD (HIGH CONTRAST) ---
    const contourGroup = new THREE.Group();
    contourGroup.position.set(2.0, -0.4, -0.5);
    masterGroup.add(contourGroup);

    const contourCount = 22;
    const contourLines: {
      line: THREE.Line;
      basePoints: THREE.Vector3[];
      geom: THREE.BufferGeometry;
      index: number;
    }[] = [];

    const materialsToDispose: THREE.Material[] = [];
    const geometriesToDispose: THREE.BufferGeometry[] = [];

    for (let i = 0; i < contourCount; i++) {
      const points: THREE.Vector3[] = [];
      const segments = 100;
      const zPos = (i - contourCount / 2) * 0.42;
      const widthSpan = 16;

      for (let s = 0; s <= segments; s++) {
        const x = (s / segments - 0.5) * widthSpan;
        const distFromCenter = Math.sqrt(x * x * 0.25 + zPos * zPos * 0.45);
        const y =
          Math.sin(x * 0.45 + i * 0.32) * 0.45 * Math.exp(-distFromCenter * 0.1) +
          Math.cos(zPos * 0.38 + x * 0.25) * 0.35;
        points.push(new THREE.Vector3(x, y, zPos));
      }

      const lineGeom = new THREE.BufferGeometry().setFromPoints(points);
      geometriesToDispose.push(lineGeom);

      // Enhanced contrast line material
      const lineMat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? 0x38bdf8 : 0x0284c7,
        transparent: true,
        opacity: 0.45 + (1.0 - Math.abs(i - contourCount / 2) / (contourCount / 2)) * 0.45,
        linewidth: 1.5,
      });
      materialsToDispose.push(lineMat);

      const line = new THREE.Line(lineGeom, lineMat);
      contourLines.push({ line, basePoints: points, geom: lineGeom, index: i });
      contourGroup.add(line);
    }

    // --- 2. FOUR OFFICIAL RESEARCH-INTEREST TOPOLOGY NODES (EXPANDED & LUMINOUS) ---
    const interestNodes = [
      { id: 'dl', label: '01 DEEP LEARNING', pos: [-2.4, 0.9, 0.5], color: 0x38bdf8 },
      { id: 'ml', label: '02 MACHINE LEARNING', pos: [0.2, 1.8, -0.6], color: 0x0ea5e9 },
      { id: 'ai', label: '03 ARTIFICIAL INTELLIGENCE', pos: [2.6, 0.6, 0.8], color: 0x7dd3fc },
      { id: 'dsa', label: '04 ALGORITHMS & DSA', pos: [0.4, -0.9, 1.2], color: 0x38bdf8 },
    ];

    const interestGroup = new THREE.Group();
    contourGroup.add(interestGroup);

    const nodeRings: THREE.Line[] = [];

    interestNodes.forEach((node) => {
      // Solid Luminous Sphere Core
      const sphereGeom = new THREE.SphereGeometry(0.12, 16, 16);
      geometriesToDispose.push(sphereGeom);
      const sphereMat = new THREE.MeshStandardMaterial({
        color: node.color,
        emissive: node.color,
        emissiveIntensity: 1.2,
      });
      materialsToDispose.push(sphereMat);
      const sphere = new THREE.Mesh(sphereGeom, sphereMat);
      sphere.position.set(node.pos[0], node.pos[1], node.pos[2]);
      interestGroup.add(sphere);

      // Rotating Targeting Reticle Ring
      const ringGeom = new THREE.BufferGeometry();
      const ringPts: THREE.Vector3[] = [];
      const ringRadius = 0.28;
      for (let r = 0; r <= 36; r++) {
        const theta = (r / 36) * Math.PI * 2;
        ringPts.push(new THREE.Vector3(Math.cos(theta) * ringRadius, Math.sin(theta) * ringRadius, 0));
      }
      ringGeom.setFromPoints(ringPts);
      geometriesToDispose.push(ringGeom);

      const ringMat = new THREE.LineBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.85,
      });
      materialsToDispose.push(ringMat);
      const ring = new THREE.Line(ringGeom, ringMat);
      ring.position.set(node.pos[0], node.pos[1], node.pos[2]);
      interestGroup.add(ring);
      nodeRings.push(ring);

      // Crosshairs
      const d = 0.38;
      const crossVerts = [
        node.pos[0] - d, node.pos[1], node.pos[2], node.pos[0] + d, node.pos[1], node.pos[2],
        node.pos[0], node.pos[1] - d, node.pos[2], node.pos[0], node.pos[1] + d, node.pos[2],
      ];
      const crossGeom = new THREE.BufferGeometry();
      crossGeom.setAttribute('position', new THREE.Float32BufferAttribute(crossVerts, 3));
      geometriesToDispose.push(crossGeom);

      const crossMat = new THREE.LineBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.75,
      });
      materialsToDispose.push(crossMat);
      interestGroup.add(new THREE.LineSegments(crossGeom, crossMat));
    });

    // Highly Visible Interconnecting Geodesic Lattice
    const latticeVerts = [
      interestNodes[0].pos[0], interestNodes[0].pos[1], interestNodes[0].pos[2],
      interestNodes[1].pos[0], interestNodes[1].pos[1], interestNodes[1].pos[2],

      interestNodes[1].pos[0], interestNodes[1].pos[1], interestNodes[1].pos[2],
      interestNodes[2].pos[0], interestNodes[2].pos[1], interestNodes[2].pos[2],

      interestNodes[2].pos[0], interestNodes[2].pos[1], interestNodes[2].pos[2],
      interestNodes[3].pos[0], interestNodes[3].pos[1], interestNodes[3].pos[2],

      interestNodes[3].pos[0], interestNodes[3].pos[1], interestNodes[3].pos[2],
      interestNodes[0].pos[0], interestNodes[0].pos[1], interestNodes[0].pos[2],

      interestNodes[0].pos[0], interestNodes[0].pos[1], interestNodes[0].pos[2],
      interestNodes[2].pos[0], interestNodes[2].pos[1], interestNodes[2].pos[2],

      interestNodes[1].pos[0], interestNodes[1].pos[1], interestNodes[1].pos[2],
      interestNodes[3].pos[0], interestNodes[3].pos[1], interestNodes[3].pos[2],
    ];
    const latticeGeom = new THREE.BufferGeometry();
    latticeGeom.setAttribute('position', new THREE.Float32BufferAttribute(latticeVerts, 3));
    geometriesToDispose.push(latticeGeom);

    const latticeMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.65,
      linewidth: 1.5,
    });
    materialsToDispose.push(latticeMat);
    const latticeLines = new THREE.LineSegments(latticeGeom, latticeMat);
    interestGroup.add(latticeLines);

    // --- 3. DENSE RESEARCH SIGNAL PARTICLES ---
    const particleCount = 80;
    const obsGeom = new THREE.BufferGeometry();
    const obsPos = new Float32Array(particleCount * 3);
    for (let p = 0; p < particleCount; p++) {
      obsPos[p * 3] = (Math.random() - 0.5) * 14;
      obsPos[p * 3 + 1] = (Math.random() - 0.5) * 6;
      obsPos[p * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    obsGeom.setAttribute('position', new THREE.BufferAttribute(obsPos, 3));
    geometriesToDispose.push(obsGeom);

    const obsMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.08,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
    });
    materialsToDispose.push(obsMat);
    const obsPoints = new THREE.Points(obsGeom, obsMat);
    contourGroup.add(obsPoints);

    // --- 4. PARALLAX & EVENT OBSERVERS ---
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollY = 0;
    let targetScrollY = 0;
    let isVisible = true;
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      targetScrollY = window.pageYOffset || document.documentElement.scrollTop;
    };

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      scrollY += (targetScrollY - scrollY) * 0.06;

      const scrollOffset = Math.min(1.4, scrollY / 700);
      camera.position.y = 1.4 + mouseY * 0.35 - scrollOffset * 1.4;
      camera.position.x = mouseX * 0.5;
      camera.position.z = 8.5 + scrollOffset * 2.2;
      camera.lookAt(1.0, -0.1 - scrollOffset * 0.7, 0);

      contourLines.forEach((item) => {
        const pos = item.geom.attributes.position;
        const count = pos.count;
        const base = item.basePoints;
        for (let j = 0; j < count; j++) {
          const orig = base[j];
          const dynY =
            orig.y +
            Math.sin(orig.x * 0.45 + t * 0.35 + item.index * 0.22) * 0.12 +
            Math.cos(orig.z * 0.5 + t * 0.25) * 0.08;
          pos.setXYZ(j, orig.x, dynY, orig.z);
        }
        pos.needsUpdate = true;
      });

      nodeRings.forEach((ring, idx) => {
        ring.rotation.z += 0.015 * (idx % 2 === 0 ? 1 : -1);
      });

      latticeMat.opacity = 0.5 + Math.sin(t * 1.8) * 0.2;
      contourGroup.rotation.y = t * 0.035 + mouseX * 0.18;
      contourGroup.rotation.x = Math.sin(t * 0.02) * 0.04 - mouseY * 0.12;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      materialsToDispose.forEach((m) => m.dispose());
      geometriesToDispose.forEach((g) => g.dispose());
      renderer.dispose();

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full bg-transparent pointer-events-none"
      style={{ display: 'block' }}
      aria-hidden="true"
    />
  );
};
