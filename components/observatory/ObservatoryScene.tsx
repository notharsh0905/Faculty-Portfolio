'use client';

import React, { useEffect, useRef, useState } from 'react';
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

  // References for high-frequency animation state
  const stateRef = useRef({
    selectedDomainId,
    hoveredDomainId,
    targetCamPos: new THREE.Vector3(0, 0.9, 8.6),
    targetLookAt: new THREE.Vector3(0, 0, 0),
    currentCamPos: new THREE.Vector3(0, 0.9, 8.6),
    currentLookAt: new THREE.Vector3(0, 0, 0),
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
    mouseWorldPos: new THREE.Vector3(0, -2.8, 0),
    hasMouseIntersection: false,
    scrollDepthOffset: 0,
    targetScrollDepthOffset: 0,
    prefersReducedMotion: false,
    isMobile: false,
    transitionProgress: 1.0,
  });

  // Synchronize target camera values with selected domain
  useEffect(() => {
    stateRef.current.selectedDomainId = selectedDomainId;
    stateRef.current.hoveredDomainId = hoveredDomainId;

    if (selectedDomainId) {
      const node = observatoryDomains.find((d) => d.id === selectedDomainId);
      if (node) {
        stateRef.current.targetCamPos.set(
          node.position[0] * 0.65,
          node.position[1] * 0.65 + 0.35,
          node.position[2] + 3.9 + stateRef.current.scrollDepthOffset
        );
        stateRef.current.targetLookAt.set(
          node.position[0],
          node.position[1],
          node.position[2]
        );
        stateRef.current.transitionProgress = 0.0;
      }
    } else {
      stateRef.current.targetCamPos.set(
        0,
        0.9,
        8.6 + stateRef.current.scrollDepthOffset
      );
      stateRef.current.targetLookAt.set(0, 0, 0);
      stateRef.current.transitionProgress = 0.0;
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

    // --- SCENE & ATMOSPHERIC PERSPECTIVE ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0e13, 0.042);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0.9, 8.6);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    container.appendChild(renderer.domElement);

    // --- RESTRAINED ARCHITECTURAL LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.3);
    keyLight.position.set(6, 10, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x0284c7, 0.7);
    rimLight.position.set(-6, -4, -6);
    scene.add(rimLight);

    // Master Group and 4 Depth Layer Groups
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const backgroundGroup = new THREE.Group();
    const midgroundGroup = new THREE.Group();
    const fieldGroup = new THREE.Group();
    const foregroundGroup = new THREE.Group();

    masterGroup.add(backgroundGroup);
    masterGroup.add(midgroundGroup);
    masterGroup.add(fieldGroup);
    masterGroup.add(foregroundGroup);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    // =========================================================================
    // LAYER 1: BACKGROUND (ATMOSPHERIC DEPTH, FAINT STRUCTURES & DEEP SIGNALS)
    // =========================================================================
    const bgParticleCount = isMobile ? 30 : 90;
    const bgPartGeom = new THREE.BufferGeometry();
    const bgPartPos = new Float32Array(bgParticleCount * 3);
    for (let i = 0; i < bgParticleCount; i++) {
      bgPartPos[i * 3] = (Math.random() - 0.5) * 32;
      bgPartPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      bgPartPos[i * 3 + 2] = -10 - Math.random() * 12; // deep z
    }
    bgPartGeom.setAttribute('position', new THREE.BufferAttribute(bgPartPos, 3));
    geometriesToDispose.push(bgPartGeom);

    const bgPartMat = new THREE.PointsMaterial({
      color: 0x0284c7,
      size: 0.05,
      transparent: true,
      opacity: 0.35,
    });
    materialsToDispose.push(bgPartMat);
    backgroundGroup.add(new THREE.Points(bgPartGeom, bgPartMat));

    // Distant astronomical surveying horizon ring
    const horizonRingGeom = new THREE.BufferGeometry();
    const horizonPts: THREE.Vector3[] = [];
    const horizonSegs = 72;
    for (let r = 0; r <= horizonSegs; r++) {
      const angle = (r / horizonSegs) * Math.PI * 2;
      horizonPts.push(new THREE.Vector3(Math.cos(angle) * 32, -4.5, Math.sin(angle) * 32));
    }
    horizonRingGeom.setFromPoints(horizonPts);
    geometriesToDispose.push(horizonRingGeom);

    const horizonRingMat = new THREE.LineBasicMaterial({
      color: 0x1e293b,
      transparent: true,
      opacity: 0.4,
    });
    materialsToDispose.push(horizonRingMat);
    backgroundGroup.add(new THREE.Line(horizonRingGeom, horizonRingMat));

    // =========================================================================
    // LAYER 2 & 3: RESEARCH FIELD & TOPOGRAPHIC PHYSICAL TERRAIN
    // =========================================================================
    const terrainGroup = new THREE.Group();
    terrainGroup.position.set(0, -2.8, -0.4);
    terrainGroup.rotation.x = -Math.PI * 0.38;
    fieldGroup.add(terrainGroup);

    const gridX = isMobile ? 40 : 88;
    const gridY = isMobile ? 40 : 88;
    const terrainGeom = new THREE.PlaneGeometry(30, 30, gridX, gridY);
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
      opacity: 0.42,
    });
    materialsToDispose.push(terrainMat);
    const terrainMesh = new THREE.Mesh(terrainGeom, terrainMat);
    terrainGroup.add(terrainMesh);

    // Multi-tier Elevation Contour Lines
    const contourCount = isMobile ? 6 : 14;
    const contourLinesList: {
      line: THREE.Line;
      geom: THREE.BufferGeometry;
      yBase: number;
      tier: number;
      pulseOffset: number;
    }[] = [];

    for (let c = 0; c < contourCount; c++) {
      const cPoints: THREE.Vector3[] = [];
      const cSegments = isMobile ? 50 : 100;
      const cY = (c / contourCount - 0.5) * 25;
      for (let s = 0; s <= cSegments; s++) {
        const cX = (s / cSegments - 0.5) * 28;
        cPoints.push(new THREE.Vector3(cX, cY, 0.05));
      }
      const cGeom = new THREE.BufferGeometry().setFromPoints(cPoints);
      geometriesToDispose.push(cGeom);

      const isKeyContour = c % 4 === 0;
      const cMat = new THREE.LineBasicMaterial({
        color: isKeyContour ? 0x38bdf8 : 0x0284c7,
        transparent: true,
        opacity: isKeyContour ? 0.6 : 0.32,
      });
      materialsToDispose.push(cMat);

      const cLine = new THREE.Line(cGeom, cMat);
      terrainGroup.add(cLine);
      contourLinesList.push({
        line: cLine,
        geom: cGeom,
        yBase: cY,
        tier: c % 3,
        pulseOffset: c * 0.4,
      });
    }

    // Mathematical ground plane for cursor intersection
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 2.8);

    // =========================================================================
    // LAYER 3: RESEARCH DOMAIN NODES (BESPOKE SCIENTIFIC GEOMETRIES)
    // =========================================================================
    const nodeObjects: {
      id: string;
      group: THREE.Group;
      core: THREE.Mesh;
      innerRing: THREE.Line;
      outerRing: THREE.Line;
      hitSphere: THREE.Mesh;
      satellites: THREE.Points;
      signatureMesh: THREE.Object3D;
      pos: [number, number, number];
      baseRadius: number;
      targetScale: number;
      currentScale: number;
    }[] = [];

    observatoryDomains.forEach((domain) => {
      const nodeGrp = new THREE.Group();
      nodeGrp.position.set(domain.position[0], domain.position[1], domain.position[2]);
      fieldGroup.add(nodeGrp);

      const col = new THREE.Color(domain.color);

      // 1. Central Luminous Core
      const coreGeom = new THREE.SphereGeometry(domain.coreRadius * 0.75, 20, 20);
      geometriesToDispose.push(coreGeom);
      const coreMat = new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 1.1,
        roughness: 0.2,
      });
      materialsToDispose.push(coreMat);
      const core = new THREE.Mesh(coreGeom, coreMat);
      nodeGrp.add(core);

      // 2. Inner Rotating Measurement Ring
      const innerRingGeom = new THREE.BufferGeometry();
      const innerRingPts: THREE.Vector3[] = [];
      const innerRadius = domain.coreRadius * 1.6;
      for (let r = 0; r <= 48; r++) {
        const theta = (r / 48) * Math.PI * 2;
        innerRingPts.push(new THREE.Vector3(Math.cos(theta) * innerRadius, Math.sin(theta) * innerRadius, 0));
      }
      innerRingGeom.setFromPoints(innerRingPts);
      geometriesToDispose.push(innerRingGeom);

      const innerRingMat = new THREE.LineBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.7,
      });
      materialsToDispose.push(innerRingMat);
      const innerRing = new THREE.Line(innerRingGeom, innerRingMat);
      nodeGrp.add(innerRing);

      // 3. Outer Reticle Ring with Radial Ticks
      const outerRingGeom = new THREE.BufferGeometry();
      const outerRadius = domain.coreRadius * 2.3;
      const outerRingPts: THREE.Vector3[] = [];
      for (let r = 0; r <= 60; r++) {
        const theta = (r / 60) * Math.PI * 2;
        outerRingPts.push(new THREE.Vector3(Math.cos(theta) * outerRadius, Math.sin(theta) * outerRadius, 0));
      }
      outerRingGeom.setFromPoints(outerRingPts);
      geometriesToDispose.push(outerRingGeom);

      const outerRingMat = new THREE.LineBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.35,
      });
      materialsToDispose.push(outerRingMat);
      const outerRing = new THREE.Line(outerRingGeom, outerRingMat);
      nodeGrp.add(outerRing);

      // 4. Radial Survey Crosshairs
      const tickSize = domain.coreRadius * 2.8;
      const crossVerts = [
        -tickSize, 0, 0, tickSize, 0, 0,
        0, -tickSize, 0, 0, tickSize, 0,
      ];
      const crossGeom = new THREE.BufferGeometry();
      crossGeom.setAttribute('position', new THREE.Float32BufferAttribute(crossVerts, 3));
      geometriesToDispose.push(crossGeom);

      const crossMat = new THREE.LineBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.45,
      });
      materialsToDispose.push(crossMat);
      const crossLines = new THREE.LineSegments(crossGeom, crossMat);
      nodeGrp.add(crossLines);

      // 5. Bespoke Domain Visual Signature (Visual Metaphor)
      let signatureMesh: THREE.Object3D;

      if (domain.id === 'deep-learning') {
        // Multi-tier layered horizontal measurement discs (hierarchical representation)
        const dlGroup = new THREE.Group();
        const discLevels = [-0.18, 0, 0.18];
        discLevels.forEach((lvl) => {
          const discPts: THREE.Vector3[] = [];
          for (let d = 0; d <= 32; d++) {
            const th = (d / 32) * Math.PI * 2;
            discPts.push(new THREE.Vector3(Math.cos(th) * 0.35, lvl, Math.sin(th) * 0.35));
          }
          const dGeom = new THREE.BufferGeometry().setFromPoints(discPts);
          geometriesToDispose.push(dGeom);
          const dMat = new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.5 });
          materialsToDispose.push(dMat);
          dlGroup.add(new THREE.Line(dGeom, dMat));
        });
        signatureMesh = dlGroup;
      } else if (domain.id === 'machine-learning') {
        // Dual intersecting orbital ellipses (continuous statistical flow)
        const mlGroup = new THREE.Group();
        for (let e = 0; e < 2; e++) {
          const ellPts: THREE.Vector3[] = [];
          for (let p = 0; p <= 36; p++) {
            const a = (p / 36) * Math.PI * 2;
            ellPts.push(new THREE.Vector3(Math.cos(a) * 0.45, Math.sin(a) * 0.25, 0));
          }
          const eGeom = new THREE.BufferGeometry().setFromPoints(ellPts);
          geometriesToDispose.push(eGeom);
          const eMat = new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.5 });
          materialsToDispose.push(eMat);
          const ell = new THREE.Line(eGeom, eMat);
          ell.rotation.x = e === 0 ? 0.6 : -0.6;
          ell.rotation.y = e * 0.8;
          mlGroup.add(ell);
        }
        signatureMesh = mlGroup;
      } else if (domain.id === 'artificial-intelligence') {
        // Interconnected wireframe polyhedral cage (knowledge graph)
        const aiGeom = new THREE.OctahedronGeometry(0.38, 0);
        geometriesToDispose.push(aiGeom);
        const aiMat = new THREE.MeshBasicMaterial({
          color: col,
          wireframe: true,
          transparent: true,
          opacity: 0.55,
        });
        materialsToDispose.push(aiMat);
        signatureMesh = new THREE.Mesh(aiGeom, aiMat);
      } else {
        // Data Structures & Algorithms: Orthogonal coordinate lattice cage (structured memory)
        const dsaGroup = new THREE.Group();
        const boxGeom = new THREE.BoxGeometry(0.48, 0.48, 0.48);
        geometriesToDispose.push(boxGeom);
        const boxMat = new THREE.MeshBasicMaterial({
          color: col,
          wireframe: true,
          transparent: true,
          opacity: 0.45,
        });
        materialsToDispose.push(boxMat);
        dsaGroup.add(new THREE.Mesh(boxGeom, boxMat));
        signatureMesh = dsaGroup;
      }

      nodeGrp.add(signatureMesh);

      // 6. Orbiting Satellite Signal Particles
      const satCount = isMobile ? 4 : 8;
      const satGeom = new THREE.BufferGeometry();
      const satPos = new Float32Array(satCount * 3);
      for (let s = 0; s < satCount; s++) {
        const sAngle = (s / satCount) * Math.PI * 2;
        const sDist = domain.coreRadius * (1.6 + (s % 2) * 0.5);
        satPos[s * 3] = Math.cos(sAngle) * sDist;
        satPos[s * 3 + 1] = Math.sin(sAngle) * sDist;
        satPos[s * 3 + 2] = ((s % 3) - 1) * 0.12;
      }
      satGeom.setAttribute('position', new THREE.BufferAttribute(satPos, 3));
      geometriesToDispose.push(satGeom);

      const satMat = new THREE.PointsMaterial({
        color: col,
        size: 0.085,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
      });
      materialsToDispose.push(satMat);
      const satellites = new THREE.Points(satGeom, satMat);
      nodeGrp.add(satellites);

      // 7. Raycast Hit Sphere
      const hitGeom = new THREE.SphereGeometry(domain.coreRadius * 3.4, 12, 12);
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
        innerRing,
        outerRing,
        hitSphere,
        satellites,
        signatureMesh,
        pos: domain.position,
        baseRadius: domain.coreRadius,
        targetScale: 1.0,
        currentScale: 1.0,
      });
    });

    // =========================================================================
    // LAYER 3: INTERCONNECTING KNOWLEDGE LATTICE & TRAVELLING SIGNAL PULSES
    // =========================================================================
    const connectionsList: {
      from: (typeof nodeObjects)[0];
      to: (typeof nodeObjects)[0];
      line: THREE.Line;
      mat: THREE.LineBasicMaterial;
      startVec: THREE.Vector3;
      endVec: THREE.Vector3;
    }[] = [];

    const pulsePointsList: {
      mesh: THREE.Mesh;
      fromVec: THREE.Vector3;
      toVec: THREE.Vector3;
      speed: number;
      progress: number;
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
            const v1 = new THREE.Vector3(...fromNode.pos);
            const v2 = new THREE.Vector3(...toNode.pos);
            const linePts = [v1, v2];

            const connGeom = new THREE.BufferGeometry().setFromPoints(linePts);
            geometriesToDispose.push(connGeom);

            const connMat = new THREE.LineBasicMaterial({
              color: 0x0ea5e9,
              transparent: true,
              opacity: 0.35,
              linewidth: 1.5,
            });
            materialsToDispose.push(connMat);

            const connLine = new THREE.Line(connGeom, connMat);
            fieldGroup.add(connLine);

            connectionsList.push({
              from: fromNode,
              to: toNode,
              line: connLine,
              mat: connMat,
              startVec: v1,
              endVec: v2,
            });

            // Travelling signal pulse particle
            const pulseGeom = new THREE.SphereGeometry(0.045, 8, 8);
            geometriesToDispose.push(pulseGeom);
            const pulseMat = new THREE.MeshBasicMaterial({
              color: 0x38bdf8,
              transparent: true,
              opacity: 0.9,
            });
            materialsToDispose.push(pulseMat);
            const pulseMesh = new THREE.Mesh(pulseGeom, pulseMat);
            fieldGroup.add(pulseMesh);

            pulsePointsList.push({
              mesh: pulseMesh,
              fromVec: v1,
              toVec: v2,
              speed: 0.22 + Math.random() * 0.15,
              progress: Math.random(),
            });
          }
        }
      });
    });

    // Research Signal Particles (Field Layer)
    const fieldParticleCount = isMobile ? 40 : 100;
    const fieldPartGeom = new THREE.BufferGeometry();
    const fieldPartPos = new Float32Array(fieldParticleCount * 3);
    const fieldPartVels: { x: number; y: number; z: number }[] = [];

    for (let p = 0; p < fieldParticleCount; p++) {
      fieldPartPos[p * 3] = (Math.random() - 0.5) * 18;
      fieldPartPos[p * 3 + 1] = (Math.random() - 0.5) * 11;
      fieldPartPos[p * 3 + 2] = (Math.random() - 0.5) * 8;
      fieldPartVels.push({
        x: (Math.random() - 0.5) * 0.006,
        y: 0.003 + Math.random() * 0.006,
        z: (Math.random() - 0.5) * 0.006,
      });
    }
    fieldPartGeom.setAttribute('position', new THREE.BufferAttribute(fieldPartPos, 3));
    geometriesToDispose.push(fieldPartGeom);

    const fieldPartMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.07,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    materialsToDispose.push(fieldPartMat);
    const fieldParticles = new THREE.Points(fieldPartGeom, fieldPartMat);
    fieldGroup.add(fieldParticles);

    // =========================================================================
    // LAYER 4: FOREGROUND (NEAR-FIELD PARTICLES & SURVEYING DEPTH HAIRS)
    // =========================================================================
    const fgParticleCount = isMobile ? 8 : 16;
    const fgPartGeom = new THREE.BufferGeometry();
    const fgPartPos = new Float32Array(fgParticleCount * 3);
    for (let f = 0; f < fgParticleCount; f++) {
      fgPartPos[f * 3] = (Math.random() - 0.5) * 10;
      fgPartPos[f * 3 + 1] = (Math.random() - 0.5) * 6;
      fgPartPos[f * 3 + 2] = 5.0 + Math.random() * 2.5; // near camera
    }
    fgPartGeom.setAttribute('position', new THREE.BufferAttribute(fgPartPos, 3));
    geometriesToDispose.push(fgPartGeom);

    const fgPartMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.09,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    materialsToDispose.push(fgPartMat);
    foregroundGroup.add(new THREE.Points(fgPartGeom, fgPartMat));

    // Near-field survey hairlines
    const fgLineGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-4.5, -2.2, 5.8),
      new THREE.Vector3(4.5, -2.2, 5.8),
    ]);
    geometriesToDispose.push(fgLineGeom);
    const fgLineMat = new THREE.LineBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.22,
    });
    materialsToDispose.push(fgLineMat);
    foregroundGroup.add(new THREE.Line(fgLineGeom, fgLineMat));

    // =========================================================================
    // RAYCASTING & POINTER INTERACTION
    // =========================================================================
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

      // Project mouse onto ground plane to compute cursor-to-terrain deformation
      raycaster.setFromCamera(mouseNorm, camera);
      const intersectionPoint = new THREE.Vector3();
      const hitsPlane = raycaster.ray.intersectPlane(groundPlane, intersectionPoint);
      if (hitsPlane) {
        stateRef.current.mouseWorldPos.copy(intersectionPoint);
        stateRef.current.hasMouseIntersection = true;
      } else {
        stateRef.current.hasMouseIntersection = false;
      }
    };

    const onClick = () => {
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

    // =========================================================================
    // 60FPS ANIMATION LOOP (PHYSICAL TERRAIN + CURSOR INFLUENCE + SIGNALS)
    // =========================================================================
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

      // Raycast detection for hover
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

      // Smooth camera interpolation with easing
      const camLerpSpeed = stateRef.current.selectedDomainId ? 0.042 : 0.035;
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

      // --- CURSOR → TERRAIN PHYSICAL INFLUENCE DEFORMATION ---
      if (!reducedMotion) {
        // Transform mouse ground intersection into terrain local coordinates
        const terrainLocalMouse = stateRef.current.mouseWorldPos.clone();
        terrainGroup.worldToLocal(terrainLocalMouse);

        const posAttr = terrainGeom.attributes.position;
        const count = posAttr.count;

        for (let i = 0; i < count; i++) {
          const x = posAttr.getX(i);
          const y = posAttr.getY(i);
          const baseZ = origTerrainZ[i];

          // Multi-frequency low-harmonic undulating landscape
          let dynZ =
            baseZ +
            Math.sin(x * 0.28 + t * 0.15) * Math.cos(y * 0.32 + t * 0.12) * 0.45 +
            Math.sin(x * 0.55 - y * 0.38 + t * 0.08) * 0.25 +
            Math.cos(x * 0.12 + y * 0.18) * 0.35;

          // Smooth localized Gaussian influence from cursor
          if (stateRef.current.hasMouseIntersection) {
            const dx = x - terrainLocalMouse.x;
            const dy = y - terrainLocalMouse.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 16.0) {
              const mouseLift =
                Math.exp(-distSq / 7.0) * 0.45 * Math.cos(Math.sqrt(distSq) * 1.6 - t * 2.2);
              dynZ += mouseLift;
            }
          }

          posAttr.setZ(i, dynZ);
        }
        posAttr.needsUpdate = true;

        // Contour lines displacement following multi-frequency terrain
        contourLinesList.forEach((cItem) => {
          const cPos = cItem.geom.attributes.position;
          const cCount = cPos.count;
          for (let s = 0; s < cCount; s++) {
            const x = cPos.getX(s);
            const y = cItem.yBase;
            let z =
              Math.sin(x * 0.28 + t * 0.15) * Math.cos(y * 0.32 + t * 0.12) * 0.45 +
              Math.sin(x * 0.55 - y * 0.38 + t * 0.08) * 0.25 +
              Math.cos(x * 0.12 + y * 0.18) * 0.35 +
              0.05;

            if (stateRef.current.hasMouseIntersection) {
              const dx = x - terrainLocalMouse.x;
              const dy = y - terrainLocalMouse.y;
              const distSq = dx * dx + dy * dy;
              if (distSq < 16.0) {
                z += Math.exp(-distSq / 7.0) * 0.45 * Math.cos(Math.sqrt(distSq) * 1.6 - t * 2.2);
              }
            }

            cPos.setZ(s, z);
          }
          cPos.needsUpdate = true;
        });
      }

      // --- RESEARCH NODE ANIMATIONS & SCALING ---
      nodeObjects.forEach((nodeObj) => {
        const isSelected = stateRef.current.selectedDomainId === nodeObj.id;
        const isHovered =
          activeHoverId === nodeObj.id || stateRef.current.hoveredDomainId === nodeObj.id;

        if (isSelected) {
          nodeObj.targetScale = 1.38;
        } else if (isHovered) {
          nodeObj.targetScale = 1.22;
        } else if (stateRef.current.selectedDomainId) {
          nodeObj.targetScale = 0.85;
        } else {
          nodeObj.targetScale = 1.0;
        }

        nodeObj.currentScale += (nodeObj.targetScale - nodeObj.currentScale) * 0.08;
        nodeObj.group.scale.setScalar(nodeObj.currentScale);

        if (!reducedMotion) {
          nodeObj.innerRing.rotation.z += 0.012;
          nodeObj.outerRing.rotation.z -= 0.006;
          nodeObj.signatureMesh.rotation.y += 0.01;
          nodeObj.signatureMesh.rotation.x += 0.005;
          nodeObj.satellites.rotation.z -= 0.018;
          nodeObj.satellites.rotation.y += 0.012;
        }
      });

      // --- KNOWLEDGE LATTICE & TRAVELLING PULSES ---
      connectionsList.forEach((conn) => {
        const connectsToActive =
          conn.from.id === stateRef.current.selectedDomainId ||
          conn.to.id === stateRef.current.selectedDomainId ||
          conn.from.id === activeHoverId ||
          conn.to.id === activeHoverId;

        const targetOpacity = connectsToActive ? 0.88 : 0.28;
        conn.mat.opacity += (targetOpacity - conn.mat.opacity) * 0.1;
      });

      pulsePointsList.forEach((p) => {
        p.progress = (p.progress + delta * p.speed) % 1.0;
        p.mesh.position.lerpVectors(p.fromVec, p.toVec, p.progress);
        const scale = 0.8 + Math.sin(p.progress * Math.PI) * 0.5;
        p.mesh.scale.setScalar(scale);
      });

      // --- RESEARCH FIELD PARTICLES (GENTLE CURSOR DRIFT) ---
      const pAttr = fieldPartGeom.attributes.position;
      const pCount = pAttr.count;
      for (let p = 0; p < pCount; p++) {
        let py = pAttr.getY(p) + fieldPartVels[p].y;
        let px = pAttr.getX(p) + fieldPartVels[p].x;
        let pz = pAttr.getZ(p) + fieldPartVels[p].z;

        if (py > 7) py = -5.5;
        if (px > 10) px = -10;
        if (px < -10) px = 10;

        pAttr.setXYZ(p, px, py, pz);
      }
      pAttr.needsUpdate = true;

      // Project 3D node coordinates to 2D screen positions (throttled)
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
        className="w-full h-full bg-[#0a0e13] cursor-crosshair"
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
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-obsidian-base/90 border border-slate-700/80 backdrop-blur-md shadow-lg">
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
