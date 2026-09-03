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
    camera.position.set(0, 1.6, 9.0);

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
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const directional = new THREE.DirectionalLight(0x38bdf8, 1.35);
    directional.position.set(6, 8, 7);
    scene.add(directional);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // --- 1. SCIENTIFIC TOPOGRAPHIC MANIFOLD ---
    const contourGroup = new THREE.Group();
    contourGroup.position.set(2.2, -0.6, -0.8);
    masterGroup.add(contourGroup);

    const contourCount = 20;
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
      const segments = 90;
      const zPos = (i - contourCount / 2) * 0.44;
      const widthSpan = 15;

      for (let s = 0; s <= segments; s++) {
        const x = (s / segments - 0.5) * widthSpan;
        const distFromCenter = Math.sqrt(x * x * 0.3 + zPos * zPos * 0.5);
        const y =
          Math.sin(x * 0.45 + i * 0.3) * 0.3 * Math.exp(-distFromCenter * 0.11) +
          Math.cos(zPos * 0.4 + x * 0.2) * 0.22;
        points.push(new THREE.Vector3(x, y, zPos));
      }

      const lineGeom = new THREE.BufferGeometry().setFromPoints(points);
      geometriesToDispose.push(lineGeom);

      const lineMat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? 0x38bdf8 : 0x0284c7,
        transparent: true,
        opacity: 0.22 + (1.0 - Math.abs(i - contourCount / 2) / (contourCount / 2)) * 0.3,
        linewidth: 1,
      });
      materialsToDispose.push(lineMat);

      const line = new THREE.Line(lineGeom, lineMat);
      contourLines.push({ line, basePoints: points, geom: lineGeom, index: i });
      contourGroup.add(line);
    }

    // --- 2. FOUR OFFICIAL RESEARCH-INTEREST TOPOLOGY NODES ---
    const interestNodes = [
      { id: 'dl', pos: [-2.2, 0.6, 0.5], color: 0x38bdf8 },
      { id: 'ml', pos: [0.0, 1.4, -0.6], color: 0x0ea5e9 },
      { id: 'ai', pos: [2.2, 0.4, 0.8], color: 0x7dd3fc },
      { id: 'dsa', pos: [0.2, -0.8, 1.2], color: 0x38bdf8 },
    ];

    const interestGroup = new THREE.Group();
    contourGroup.add(interestGroup);

    interestNodes.forEach((node) => {
      const ptGeom = new THREE.BufferGeometry();
      ptGeom.setAttribute('position', new THREE.Float32BufferAttribute(node.pos, 3));
      geometriesToDispose.push(ptGeom);

      const ptMat = new THREE.PointsMaterial({
        color: node.color,
        size: 0.14,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
      });
      materialsToDispose.push(ptMat);
      interestGroup.add(new THREE.Points(ptGeom, ptMat));

      const d = 0.25;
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
        opacity: 0.65,
      });
      materialsToDispose.push(crossMat);
      interestGroup.add(new THREE.LineSegments(crossGeom, crossMat));
    });

    // Interconnecting Geodesic Lattice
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
      opacity: 0.35,
      linewidth: 1,
    });
    materialsToDispose.push(latticeMat);
    const latticeLines = new THREE.LineSegments(latticeGeom, latticeMat);
    interestGroup.add(latticeLines);

    // --- 3. SPARSE OBSERVATION POINTS ---
    const pointCoords = [
      [-3.8, 0.4, 0.5], [-1.2, 0.9, -1.0], [1.5, 0.2, 1.2], [3.2, 1.1, -0.6],
      [4.5, -0.3, 0.2], [-2.5, -0.5, 1.8], [0.8, -0.8, -1.5], [2.8, -0.2, 2.0],
      [-4.2, -0.2, -1.2], [3.9, 0.6, 1.5], [-0.4, 1.4, 0.2], [2.0, 1.3, -1.8],
    ];

    const obsGeom = new THREE.BufferGeometry();
    const obsPos = new Float32Array(pointCoords.length * 3);
    pointCoords.forEach((pt, i) => {
      obsPos[i * 3] = pt[0];
      obsPos[i * 3 + 1] = pt[1];
      obsPos[i * 3 + 2] = pt[2];
    });
    obsGeom.setAttribute('position', new THREE.BufferAttribute(obsPos, 3));
    geometriesToDispose.push(obsGeom);

    const obsMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.06,
      transparent: true,
      opacity: 0.9,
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

      mouseX += (targetMouseX - mouseX) * 0.035;
      mouseY += (targetMouseY - mouseY) * 0.035;
      scrollY += (targetScrollY - scrollY) * 0.06;

      const scrollOffset = Math.min(1.4, scrollY / 700);
      camera.position.y = 1.6 + mouseY * 0.2 - scrollOffset * 1.4;
      camera.position.x = mouseX * 0.28;
      camera.position.z = 9.0 + scrollOffset * 2.2;
      camera.lookAt(1.2, -0.2 - scrollOffset * 0.7, 0);

      contourLines.forEach((item) => {
        const pos = item.geom.attributes.position;
        const count = pos.count;
        const base = item.basePoints;
        for (let j = 0; j < count; j++) {
          const orig = base[j];
          const dynY =
            orig.y +
            Math.sin(orig.x * 0.4 + t * 0.25 + item.index * 0.2) * 0.08 +
            Math.cos(orig.z * 0.5 + t * 0.18) * 0.05;
          pos.setXYZ(j, orig.x, dynY, orig.z);
        }
        pos.needsUpdate = true;
      });

      latticeMat.opacity = 0.25 + Math.sin(t * 1.4) * 0.12;
      contourGroup.rotation.y = t * 0.02 + mouseX * 0.12;
      contourGroup.rotation.x = Math.sin(t * 0.018) * 0.03 - mouseY * 0.08;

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
