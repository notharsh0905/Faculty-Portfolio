'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { observatoryDomains, ObservatoryDomainNode } from '@/content/observatory';

interface NodeScreenPos {
  id: string;
  x: number;
  y: number;
  visible: boolean;
}

interface ObservatorySceneProps {
  selectedDomainId: string | null;
  hoveredDomainId: string | null;
  onNodeSelect: (id: string) => void;
  onNodeHover: (id: string | null) => void;
  onWebGLError?: () => void;
}

export const ObservatoryScene: React.FC<ObservatorySceneProps> = ({
  selectedDomainId,
  hoveredDomainId,
  onNodeSelect,
  onNodeHover,
  onWebGLError,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [screenPositions, setScreenPositions] = useState<NodeScreenPos[]>([]);
  const [hoveredNodeInfo, setHoveredNodeInfo] = useState<ObservatoryDomainNode | null>(null);

  // References for non-react 60fps animation state
  const stateRef = useRef({
    selectedDomainId,
    hoveredDomainId,
    targetCamPos: new THREE.Vector3(0, 0.8, 8.8),
    targetLookAt: new THREE.Vector3(0, 0, 0),
    currentCamPos: new THREE.Vector3(0, 0.8, 8.8),
    currentLookAt: new THREE.Vector3(0, 0, 0),
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
    scrollDepthOffset: 0,
    targetScrollDepthOffset: 0,
    prefersReducedMotion: false,
    isMobile: false,
  });

  // Synchronize stateRef with props
  useEffect(() => {
    stateRef.current.selectedDomainId = selectedDomainId;
    stateRef.current.hoveredDomainId = hoveredDomainId;

    if (selectedDomainId) {
      const node = observatoryDomains.find((d) => d.id === selectedDomainId);
      if (node) {
        stateRef.current.targetCamPos.set(
          node.position[0] * 0.65,
          node.position[1] * 0.65 + 0.3,
          node.position[2] + 4.2 + stateRef.current.scrollDepthOffset
        );
        stateRef.current.targetLookAt.set(
          node.position[0],
          node.position[1],
          node.position[2]
        );
      }
    } else {
      stateRef.current.targetCamPos.set(
        0,
        0.8,
        8.8 + stateRef.current.scrollDepthOffset
      );
      stateRef.current.targetLookAt.set(0, 0, 0);
    }
  }, [selectedDomainId, hoveredDomainId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        onWebGLError?.();
        return;
      }
    } catch {
      onWebGLError?.();
      return;
    }

    const isMobile = window.innerWidth < 768;
    stateRef.current.isMobile = isMobile;
    stateRef.current.prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // Scene & Camera setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0e13, 0.055);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0.8, 8.8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    container.appendChild(renderer.domElement);

    // Architectural Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const primaryLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
    primaryLight.position.set(5, 8, 7);
    scene.add(primaryLight);

    const rimLight = new THREE.DirectionalLight(0x0284c7, 0.9);
    rimLight.position.set(-6, -4, -4);
    scene.add(rimLight);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    // --- 1. PROCEDURAL TOPOGRAPHIC RESEARCH TERRAIN ---
    const terrainGroup = new THREE.Group();
    terrainGroup.position.set(0, -3.2, 0);
    terrainGroup.rotation.x = -Math.PI * 0.38;
    masterGroup.add(terrainGroup);

    const gridX = isMobile ? 40 : 80;
    const gridY = isMobile ? 40 : 80;
    const terrainGeom = new THREE.PlaneGeometry(28, 28, gridX, gridY);
    geometriesToDispose.push(terrainGeom);

    const terrainPos = terrainGeom.attributes.position;
    const origTerrainZ = new Float32Array(terrainPos.count);
    for (let i = 0; i < terrainPos.count; i++) {
      origTerrainZ[i] = terrainPos.getZ(i);
    }

    const terrainMat = new THREE.MeshBasicMaterial({
      color: 0x1e293b,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    materialsToDispose.push(terrainMat);
    const terrainMesh = new THREE.Mesh(terrainGeom, terrainMat);
    terrainGroup.add(terrainMesh);

    // Elevation contour lines
    const contourCount = isMobile ? 6 : 12;
    const contourLinesList: { line: THREE.Line; geom: THREE.BufferGeometry; yBase: number }[] = [];
    for (let c = 0; c < contourCount; c++) {
      const cPoints: THREE.Vector3[] = [];
      const cSegments = isMobile ? 50 : 90;
      const cY = (c / contourCount - 0.5) * 22;
      for (let s = 0; s <= cSegments; s++) {
        const cX = (s / cSegments - 0.5) * 26;
        cPoints.push(new THREE.Vector3(cX, cY, 0.05));
      }
      const cGeom = new THREE.BufferGeometry().setFromPoints(cPoints);
      geometriesToDispose.push(cGeom);

      const cMat = new THREE.LineBasicMaterial({
        color: c % 2 === 0 ? 0x0ea5e9 : 0x0284c7,
        transparent: true,
        opacity: 0.35 + (1 - Math.abs(c - contourCount / 2) / (contourCount / 2)) * 0.3,
      });
      materialsToDispose.push(cMat);

      const cLine = new THREE.Line(cGeom, cMat);
      terrainGroup.add(cLine);
      contourLinesList.push({ line: cLine, geom: cGeom, yBase: cY });
    }

    // --- 2. INTERACTIVE RESEARCH NODES ---
    const nodeObjects: {
      id: string;
      group: THREE.Group;
      core: THREE.Mesh;
      ring: THREE.Line;
      hitSphere: THREE.Mesh;
      satellites: THREE.Points;
      pos: [number, number, number];
      baseRadius: number;
      targetScale: number;
      currentScale: number;
    }[] = [];

    const nodesMasterGroup = new THREE.Group();
    masterGroup.add(nodesMasterGroup);

    observatoryDomains.forEach((domain) => {
      const nodeGrp = new THREE.Group();
      nodeGrp.position.set(domain.position[0], domain.position[1], domain.position[2]);
      nodesMasterGroup.add(nodeGrp);

      // Core emissive sphere
      const coreGeom = new THREE.SphereGeometry(domain.coreRadius, 24, 24);
      geometriesToDispose.push(coreGeom);
      const coreMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(domain.color),
        emissive: new THREE.Color(domain.color),
        emissiveIntensity: 0.9,
        roughness: 0.2,
        metalness: 0.8,
      });
      materialsToDispose.push(coreMat);
      const core = new THREE.Mesh(coreGeom, coreMat);
      nodeGrp.add(core);

      // Concentric targeting datum ring
      const ringGeom = new THREE.BufferGeometry();
      const ringPts: THREE.Vector3[] = [];
      const ringSegs = 48;
      const ringRadius = domain.coreRadius * 1.9;
      for (let r = 0; r <= ringSegs; r++) {
        const theta = (r / ringSegs) * Math.PI * 2;
        ringPts.push(new THREE.Vector3(Math.cos(theta) * ringRadius, Math.sin(theta) * ringRadius, 0));
      }
      ringGeom.setFromPoints(ringPts);
      geometriesToDispose.push(ringGeom);

      const ringMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(domain.color),
        transparent: true,
        opacity: 0.65,
      });
      materialsToDispose.push(ringMat);
      const ring = new THREE.Line(ringGeom, ringMat);
      nodeGrp.add(ring);

      // Crosshairs
      const crossSize = domain.coreRadius * 2.5;
      const crossVerts = [
        -crossSize, 0, 0, crossSize, 0, 0,
        0, -crossSize, 0, 0, crossSize, 0,
      ];
      const crossGeom = new THREE.BufferGeometry();
      crossGeom.setAttribute('position', new THREE.Float32BufferAttribute(crossVerts, 3));
      geometriesToDispose.push(crossGeom);
      const crossMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(domain.color),
        transparent: true,
        opacity: 0.4,
      });
      materialsToDispose.push(crossMat);
      const crossLines = new THREE.LineSegments(crossGeom, crossMat);
      nodeGrp.add(crossLines);

      // Orbiting satellite signal particles
      const satCount = isMobile ? 4 : 8;
      const satGeom = new THREE.BufferGeometry();
      const satPos = new Float32Array(satCount * 3);
      for (let s = 0; s < satCount; s++) {
        const sAngle = (s / satCount) * Math.PI * 2;
        const sDist = domain.coreRadius * (1.5 + (s % 2) * 0.6);
        satPos[s * 3] = Math.cos(sAngle) * sDist;
        satPos[s * 3 + 1] = Math.sin(sAngle) * sDist;
        satPos[s * 3 + 2] = ((s % 3) - 1) * 0.15;
      }
      satGeom.setAttribute('position', new THREE.BufferAttribute(satPos, 3));
      geometriesToDispose.push(satGeom);

      const satMat = new THREE.PointsMaterial({
        color: new THREE.Color(domain.color),
        size: 0.08,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
      });
      materialsToDispose.push(satMat);
      const satellites = new THREE.Points(satGeom, satMat);
      nodeGrp.add(satellites);

      // Invisible Raycast Hit Sphere for seamless interaction
      const hitGeom = new THREE.SphereGeometry(domain.coreRadius * 3.2, 12, 12);
      geometriesToDispose.push(hitGeom);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      materialsToDispose.push(hitMat);
      const hitSphere = new THREE.Mesh(hitGeom, hitMat);
      hitSphere.userData = { domainId: domain.id };
      nodeGrp.add(hitSphere);

      nodeObjects.push({
        id: domain.id,
        group: nodeGrp,
        core,
        ring,
        hitSphere,
        satellites,
        pos: domain.position,
        baseRadius: domain.coreRadius,
        targetScale: 1.0,
        currentScale: 1.0,
      });
    });

    // --- 3. INTERCONNECTING SCIENTIFIC NETWORK LINES ---
    const connectionsList: {
      from: (typeof nodeObjects)[0];
      to: (typeof nodeObjects)[0];
      line: THREE.Line;
      mat: THREE.LineBasicMaterial;
    }[] = [];

    const processedPairs = new Set<string>();
    observatoryDomains.forEach((dom) => {
      const fromNode = nodeObjects.find((n) => n.id === dom.id)!;
      dom.connections.forEach((targetId) => {
        const pairKey = [dom.id, targetId].sort().join('-');
        if (!processedPairs.has(pairKey)) {
          processedPairs.add(pairKey);
          const toNode = nodeObjects.find((n) => n.id === targetId);
          if (toNode) {
            const linePts = [
              new THREE.Vector3(...fromNode.pos),
              new THREE.Vector3(...toNode.pos),
            ];
            const connGeom = new THREE.BufferGeometry().setFromPoints(linePts);
            geometriesToDispose.push(connGeom);

            const connMat = new THREE.LineBasicMaterial({
              color: 0x0ea5e9,
              transparent: true,
              opacity: 0.35,
              linewidth: 1,
            });
            materialsToDispose.push(connMat);

            const connLine = new THREE.Line(connGeom, connMat);
            masterGroup.add(connLine);
            connectionsList.push({ from: fromNode, to: toNode, line: connLine, mat: connMat });
          }
        }
      });
    });

    // --- 4. RESTRAINED PARTICLES (RESEARCH SIGNALS) ---
    const particleCount = isMobile ? 40 : 120;
    const partGeom = new THREE.BufferGeometry();
    const partPos = new Float32Array(particleCount * 3);
    const partVels: { x: number; y: number; z: number }[] = [];

    for (let p = 0; p < particleCount; p++) {
      partPos[p * 3] = (Math.random() - 0.5) * 16;
      partPos[p * 3 + 1] = (Math.random() - 0.5) * 10;
      partPos[p * 3 + 2] = (Math.random() - 0.5) * 10;
      partVels.push({
        x: (Math.random() - 0.5) * 0.005,
        y: 0.003 + Math.random() * 0.005,
        z: (Math.random() - 0.5) * 0.005,
      });
    }
    partGeom.setAttribute('position', new THREE.BufferAttribute(partPos, 3));
    geometriesToDispose.push(partGeom);

    const partMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.065,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    materialsToDispose.push(partMat);
    const particleCloud = new THREE.Points(partGeom, partMat);
    masterGroup.add(particleCloud);

    // --- 5. RAYCASTER & POINTER INTERACTION ---
    const raycaster = new THREE.Raycaster();
    const mouseNorm = new THREE.Vector2(-9999, -9999);
    const hitSpheres = nodeObjects.map((n) => n.hitSphere);

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      let clientX = 0;
      let clientY = 0;
      if ('touches' in e && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if ('clientX' in e) {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      stateRef.current.targetMouseX = (clientX / window.innerWidth - 0.5) * 2;
      stateRef.current.targetMouseY = (clientY / window.innerHeight - 0.5) * 2;

      mouseNorm.x = (clientX / window.innerWidth) * 2 - 1;
      mouseNorm.y = -(clientY / window.innerHeight) * 2 + 1;
    };

    const onClick = (e: MouseEvent | TouchEvent) => {
      raycaster.setFromCamera(mouseNorm, camera);
      const intersects = raycaster.intersectObjects(hitSpheres);
      if (intersects.length > 0) {
        const hit = intersects[0].object;
        const domId = hit.userData.domainId;
        if (domId) {
          onNodeSelect(domId);
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      // Subtle depth translation clamped between -2.5 and +3.5
      stateRef.current.targetScrollDepthOffset = Math.max(
        -2.5,
        Math.min(3.5, stateRef.current.targetScrollDepthOffset + e.deltaY * 0.003)
      );
    };

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('click', onClick);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('resize', onResize);

    // --- 6. ANIMATION LOOP ---
    const clock = new THREE.Clock();
    let animationFrameId: number;
    let lastHoveredId: string | null = null;
    let screenPosThrottleCounter = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const t = clock.getElapsedTime();
      const reducedMotion = stateRef.current.prefersReducedMotion;

      // Mouse smoothing
      stateRef.current.mouseX +=
        (stateRef.current.targetMouseX - stateRef.current.mouseX) * 0.045;
      stateRef.current.mouseY +=
        (stateRef.current.targetMouseY - stateRef.current.mouseY) * 0.045;

      // Scroll depth smoothing
      stateRef.current.scrollDepthOffset +=
        (stateRef.current.targetScrollDepthOffset - stateRef.current.scrollDepthOffset) *
        0.08;

      // Raycast detection
      raycaster.setFromCamera(mouseNorm, camera);
      const intersects = raycaster.intersectObjects(hitSpheres);
      let activeHoverId: string | null = null;

      if (intersects.length > 0) {
        activeHoverId = intersects[0].object.userData.domainId;
        container.style.cursor = 'pointer';
      } else {
        container.style.cursor = 'default';
      }

      if (activeHoverId !== lastHoveredId) {
        lastHoveredId = activeHoverId;
        onNodeHover(activeHoverId);
        const hoveredDomain = observatoryDomains.find((d) => d.id === activeHoverId) || null;
        setHoveredNodeInfo(hoveredDomain);
      }

      // Camera lerping to target
      const camLerpSpeed = stateRef.current.selectedDomainId ? 0.05 : 0.035;
      stateRef.current.currentCamPos.lerp(stateRef.current.targetCamPos, camLerpSpeed);
      stateRef.current.currentLookAt.lerp(stateRef.current.targetLookAt, camLerpSpeed);

      const parallaxFactorX = stateRef.current.selectedDomainId ? 0.12 : 0.45;
      const parallaxFactorY = stateRef.current.selectedDomainId ? 0.08 : 0.28;

      camera.position.x =
        stateRef.current.currentCamPos.x + stateRef.current.mouseX * parallaxFactorX;
      camera.position.y =
        stateRef.current.currentCamPos.y + stateRef.current.mouseY * parallaxFactorY;
      camera.position.z = stateRef.current.currentCamPos.z;

      camera.lookAt(stateRef.current.currentLookAt);

      // --- Terrain displacement update ---
      if (!reducedMotion) {
        const posAttr = terrainGeom.attributes.position;
        const count = posAttr.count;
        for (let i = 0; i < count; i++) {
          const x = posAttr.getX(i);
          const y = posAttr.getY(i);
          const baseZ = origTerrainZ[i];
          const dynZ =
            baseZ +
            Math.sin(x * 0.35 + t * 0.2) * Math.cos(y * 0.4 + t * 0.15) * 0.35 +
            Math.cos(x * 0.18 - y * 0.22 + t * 0.1) * 0.22;
          posAttr.setZ(i, dynZ);
        }
        posAttr.needsUpdate = true;

        // Contour lines displacement
        contourLinesList.forEach((cItem, cIdx) => {
          const cPos = cItem.geom.attributes.position;
          const cCount = cPos.count;
          for (let s = 0; s < cCount; s++) {
            const x = cPos.getX(s);
            const y = cItem.yBase;
            const z =
              Math.sin(x * 0.35 + t * 0.2) * Math.cos(y * 0.4 + t * 0.15) * 0.35 +
              Math.cos(x * 0.18 - y * 0.22 + t * 0.1) * 0.22 +
              0.05;
            cPos.setZ(s, z);
          }
          cPos.needsUpdate = true;
        });
      }

      // --- Node updates ---
      nodeObjects.forEach((nodeObj) => {
        const isSelected = stateRef.current.selectedDomainId === nodeObj.id;
        const isHovered =
          activeHoverId === nodeObj.id || stateRef.current.hoveredDomainId === nodeObj.id;

        if (isSelected) {
          nodeObj.targetScale = 1.35;
        } else if (isHovered) {
          nodeObj.targetScale = 1.2;
        } else if (stateRef.current.selectedDomainId) {
          nodeObj.targetScale = 0.85;
        } else {
          nodeObj.targetScale = 1.0;
        }

        nodeObj.currentScale += (nodeObj.targetScale - nodeObj.currentScale) * 0.08;
        nodeObj.group.scale.setScalar(nodeObj.currentScale);

        if (!reducedMotion) {
          nodeObj.ring.rotation.z += 0.008;
          nodeObj.satellites.rotation.z -= 0.015;
          nodeObj.satellites.rotation.y += 0.01;
        }
      });

      // --- Connection highlights ---
      connectionsList.forEach((conn) => {
        const connectsToActive =
          conn.from.id === stateRef.current.selectedDomainId ||
          conn.to.id === stateRef.current.selectedDomainId ||
          conn.from.id === activeHoverId ||
          conn.to.id === activeHoverId;

        const targetOpacity = connectsToActive ? 0.85 : 0.25;
        conn.mat.opacity += (targetOpacity - conn.mat.opacity) * 0.1;
      });

      // --- Research Signal Particles ---
      const pAttr = partGeom.attributes.position;
      const pCount = pAttr.count;
      for (let p = 0; p < pCount; p++) {
        let py = pAttr.getY(p) + partVels[p].y;
        let px = pAttr.getX(p) + partVels[p].x;
        let pz = pAttr.getZ(p) + partVels[p].z;

        if (py > 6) py = -5;
        if (px > 9) px = -9;
        if (px < -9) px = 9;

        pAttr.setXYZ(p, px, py, pz);
      }
      pAttr.needsUpdate = true;

      // Project 3D node coordinates to 2D screen positions (throttled every 3 frames)
      screenPosThrottleCounter++;
      if (screenPosThrottleCounter % 3 === 0) {
        const positions: NodeScreenPos[] = [];
        nodeObjects.forEach((n) => {
          const v = new THREE.Vector3(...n.pos);
          v.project(camera);
          const screenX = ((v.x + 1) * width) / 2;
          const screenY = ((-v.y + 1) * height) / 2;
          positions.push({
            id: n.id,
            x: screenX,
            y: screenY,
            visible: v.z < 1.0,
          });
        });
        setScreenPositions(positions);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      renderer.dispose();

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onNodeHover, onNodeSelect, onWebGLError]);

  return (
    <div className="relative w-full h-full">
      {/* Three.js canvas container */}
      <div
        ref={containerRef}
        className="w-full h-full bg-[#0a0e13] cursor-default"
        aria-hidden="true"
      />

      {/* Screen-space projected node labels */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        {screenPositions.map((pos) => {
          const domain = observatoryDomains.find((d) => d.id === pos.id);
          if (!domain || !pos.visible) return null;

          const isSelected = selectedDomainId === pos.id;
          const isHovered = hoveredDomainId === pos.id;

          return (
            <div
              key={pos.id}
              style={{
                transform: `translate(${pos.x}px, ${pos.y}px) translate(-50%, -150%)`,
                transition: 'opacity 0.2s ease-out, transform 0.2s ease-out',
              }}
              className={`absolute flex flex-col items-center gap-0.5 ${
                isSelected
                  ? 'opacity-100 scale-110 z-30'
                  : isHovered
                  ? 'opacity-100 scale-105 z-20'
                  : 'opacity-75 z-10'
              }`}
            >
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-obsidian-base/85 border border-slate-700/80 backdrop-blur-sm shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-telemetry-cyan"></span>
                <span className="font-mono-archive text-[10px] sm:text-[11px] text-white font-medium uppercase tracking-wider whitespace-nowrap">
                  {domain.number} // {domain.shortLabel}
                </span>
              </div>
              <div className="w-[1px] h-3 bg-telemetry-cyan/60"></div>
            </div>
          );
        })}
      </div>

      {/* Dynamic Hover Compact Information Panel */}
      {hoveredNodeInfo && !selectedDomainId && (
        <div className="pointer-events-none absolute left-6 bottom-24 z-20 max-w-sm bg-obsidian-surface/95 border border-grid-dark p-4 coord-mark coord-tl coord-br shadow-2xl backdrop-blur-md animate-fade-in">
          <div className="flex items-center justify-between border-b border-grid-dark pb-2 mb-2">
            <span className="font-mono-archive text-[10px] text-telemetry-cyan font-semibold uppercase tracking-wider">
              RESEARCH INTEREST // DOMAIN {hoveredNodeInfo.number}
            </span>
            <span className="font-mono-archive text-[9px] text-emerald-400 bg-emerald-950/40 border border-emerald-800/60 px-1.5 py-0.5">
              VERIFIED SOURCE
            </span>
          </div>
          <h3 className="font-editorial-serif text-lg text-white font-normal mb-1">
            {hoveredNodeInfo.title}
          </h3>
          <p className="font-editorial-sans text-xs text-slate-300 leading-relaxed font-light mb-3">
            {hoveredNodeInfo.tagline}
          </p>
          <div className="font-mono-archive text-[10px] text-telemetry-highlight flex items-center gap-1">
            <span>[ CLICK NODE TO ENTER FOCUSED REPOSITORY ]</span>
            <span>→</span>
          </div>
        </div>
      )}
    </div>
  );
};
