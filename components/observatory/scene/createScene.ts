import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { computeExhibitCameraZ, createExhibitionCamera } from './camera';
import {
  EXHIBITION_MOTION,
  QUALITY_DESKTOP,
  QUALITY_MOBILE,
} from './config';
import { buildArtificialIntelligenceExhibit } from './geometry/artificialIntelligence';
import { buildDataStructuresExhibit } from './geometry/dataStructures';
import { buildDeepLearningExhibit } from './geometry/deepLearning';
import { buildMachineLearningExhibit } from './geometry/machineLearning';
import { createExhibitionLighting } from './lighting';
import { createBrushedMetalTexture } from './materials';
import {
  ExhibitBuild,
  ExhibitMetrics,
  ObservatoryController,
  ObservatoryControllerOptions,
  ObservatoryDomainId,
  ObservatoryQualityPreset,
} from './types';

function computeBuildMetrics(
  build: ExhibitBuild,
  drawCalls: number
): ExhibitMetrics {
  let totalTriangles = 0;
  let lineSegments = 0;
  let instancedNodes = 0;

  build.group.traverse((obj) => {
    if (obj instanceof THREE.InstancedMesh) {
      const idxCount = obj.geometry.index
        ? obj.geometry.index.count
        : obj.geometry.attributes.position.count;
      totalTriangles += (idxCount / 3) * obj.count;
      instancedNodes += obj.count;
    } else if (obj instanceof THREE.Mesh) {
      const idxCount = obj.geometry.index
        ? obj.geometry.index.count
        : obj.geometry.attributes.position.count;
      totalTriangles += idxCount / 3;
    } else if (obj instanceof THREE.LineSegments) {
      const posCount = obj.geometry.attributes.position?.count ?? 0;
      lineSegments += posCount / 2;
    }
  });

  return {
    activeDomain: build.id,
    totalTriangles: Math.round(totalTriangles),
    lineSegments: Math.round(lineSegments),
    drawCalls,
    instancedNodes,
  };
}

function buildExhibit(
  id: ObservatoryDomainId,
  brushedTexture: THREE.Texture,
  preset: ObservatoryQualityPreset
): ExhibitBuild {
  switch (id) {
    case 'deep-learning':
      return buildDeepLearningExhibit(brushedTexture, preset);
    case 'machine-learning':
      return buildMachineLearningExhibit(brushedTexture, preset);
    case 'artificial-intelligence':
      return buildArtificialIntelligenceExhibit(brushedTexture, preset);
    case 'data-structures-algorithms':
      return buildDataStructuresExhibit(brushedTexture, preset);
  }
}

export function createObservatoryScene(
  options: ObservatoryControllerOptions
): ObservatoryController {
  const {
    container,
    initialDomain,
    initialReducedMotion,
    onReady,
    onExhibitMetrics,
    onContextLost,
  } = options;

  let width = Math.max(container.clientWidth, 1);
  let height = Math.max(container.clientHeight, 1);
  const preset = width < 768 ? QUALITY_MOBILE : QUALITY_DESKTOP;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'default',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.maxDpr));
  renderer.setSize(width, height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.cursor = 'grab';
  renderer.domElement.style.touchAction = 'pan-y';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // Procedural studio environment for crisp brushed-titanium reflections (zero external HDRIs)
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();
  const roomEnv = new RoomEnvironment();
  const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envTarget.texture;
  roomEnv.dispose();
  pmremGenerator.dispose();

  const lighting = createExhibitionLighting(scene);
  const brushedTexture = createBrushedMetalTexture();
  const camera = createExhibitionCamera(width, height);

  // Build all 4 exhibits once and reuse them cleanly (zero rebuilds on tab switch)
  const exhibits: Record<ObservatoryDomainId, ExhibitBuild> = {
    'deep-learning': buildExhibit('deep-learning', brushedTexture, preset),
    'machine-learning': buildExhibit('machine-learning', brushedTexture, preset),
    'artificial-intelligence': buildExhibit('artificial-intelligence', brushedTexture, preset),
    'data-structures-algorithms': buildExhibit('data-structures-algorithms', brushedTexture, preset),
  };

  Object.values(exhibits).forEach((ex) => {
    ex.group.visible = false;
    ex.setOpacity(0);
    scene.add(ex.group);
  });

  // Scene & Interaction State (zero React state churn inside rAF)
  let disposed = false;
  let reducedMotion = initialReducedMotion;
  let paused = initialReducedMotion;
  let inViewport = true;
  let documentVisible = !document.hidden;

  let activeId: ObservatoryDomainId = initialDomain;
  let pendingId: ObservatoryDomainId | null = null;
  let transitionPhase: 'idle' | 'out' | 'in' = 'idle';
  let transitionElapsed = 0;

  let currentCamZ = computeExhibitCameraZ(exhibits[activeId].boundingRadius, width / height);
  let targetCamZ = currentCamZ;
  camera.position.set(0, 0.15, currentCamZ);
  camera.lookAt(0, 0, 0);

  let ambientYaw = 0;
  let elapsedSeconds = 0;
  let targetDragYaw = 0;
  let currentDragYaw = 0;
  let targetDragPitch = 0;
  let currentDragPitch = 0;
  let targetParallaxX = 0;
  let currentParallaxX = 0;
  let targetParallaxY = 0;
  let currentParallaxY = 0;

  let isDragging = false;
  let activePointerId: number | null = null;
  let lastPointerX = 0;
  let lastPointerY = 0;

  let rafId: number | null = null;
  let lastTimestamp = 0;
  let latestMetrics: ExhibitMetrics | null = null;

  // Show initial exhibit immediately
  exhibits[activeId].group.visible = true;
  exhibits[activeId].setOpacity(1);
  exhibits[activeId].group.scale.setScalar(1);

  const reportMetrics = (isInitial: boolean) => {
    const m = computeBuildMetrics(exhibits[activeId], renderer.info.render.calls);
    latestMetrics = m;
    if (isInitial) {
      onReady?.(m);
    } else {
      onExhibitMetrics?.(m);
    }
  };

  const applyPose = (ex: ExhibitBuild) => {
    const pitch =
      ex.restPitch +
      (paused || reducedMotion
        ? 0
        : Math.sin(elapsedSeconds * EXHIBITION_MOTION.ambientPitchFreq) *
          EXHIBITION_MOTION.ambientPitchAmp) +
      currentDragPitch +
      currentParallaxY;
    const yaw = ex.restYaw + ambientYaw + currentDragYaw + currentParallaxX;
    ex.group.rotation.set(pitch, yaw, 0);
  };

  const renderFrame = () => {
    if (disposed) return;
    const current = exhibits[activeId];
    applyPose(current);
    camera.position.z = currentCamZ;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  };

  const stopLoop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTimestamp = 0;
  };

  const needsLoop = () => {
    if (disposed || !inViewport || !documentVisible) return false;
    if (transitionPhase !== 'idle') return true;
    if (!paused && !reducedMotion) return true;
    const settling =
      Math.abs(targetDragYaw - currentDragYaw) > 0.0008 ||
      Math.abs(targetDragPitch - currentDragPitch) > 0.0008 ||
      Math.abs(targetParallaxX - currentParallaxX) > 0.0008 ||
      Math.abs(targetParallaxY - currentParallaxY) > 0.0008 ||
      Math.abs(targetCamZ - currentCamZ) > 0.002;
    return isDragging || settling;
  };

  const completeSwapImmediate = (nextId: ObservatoryDomainId) => {
    const prev = exhibits[activeId];
    prev.group.visible = false;
    prev.setOpacity(0);
    prev.group.scale.setScalar(1);

    activeId = nextId;
    pendingId = null;
    transitionPhase = 'idle';
    transitionElapsed = 0;

    ambientYaw = 0;
    targetDragYaw = 0;
    currentDragYaw = 0;
    targetDragPitch = 0;
    currentDragPitch = 0;

    const next = exhibits[activeId];
    next.group.visible = true;
    next.setOpacity(1);
    next.group.scale.setScalar(1);
    next.update?.(elapsedSeconds, reducedMotion);

    targetCamZ = computeExhibitCameraZ(next.boundingRadius, width / height);
    currentCamZ = targetCamZ;
    renderFrame();
    reportMetrics(false);
  };

  const halfTransitionSec = EXHIBITION_MOTION.transitionDurationMs / 2000;

  const tick = (now: number) => {
    if (disposed) return;
    if (lastTimestamp === 0) lastTimestamp = now;
    const delta = Math.min((now - lastTimestamp) / 1000, EXHIBITION_MOTION.maxDeltaSeconds);
    lastTimestamp = now;

    // Exhibit transition state machine (safe under rapid repeated selection)
    if (transitionPhase === 'out') {
      transitionElapsed += delta;
      const p = Math.min(transitionElapsed / halfTransitionSec, 1);
      const eased = 1 - Math.pow(1 - p, 2);
      const outgoing = exhibits[activeId];
      outgoing.setOpacity(1 - eased);
      outgoing.group.scale.setScalar(1 - eased * 0.055);

      if (p >= 1) {
        outgoing.group.visible = false;
        outgoing.setOpacity(0);
        outgoing.group.scale.setScalar(1);

        activeId = pendingId ?? activeId;
        pendingId = null;
        transitionPhase = 'in';
        transitionElapsed = 0;

        ambientYaw = 0;
        targetDragYaw = 0;
        currentDragYaw = 0;
        targetDragPitch = 0;
        currentDragPitch = 0;

        const incoming = exhibits[activeId];
        incoming.group.visible = true;
        incoming.setOpacity(0);
        incoming.group.scale.setScalar(0.95);
        incoming.update?.(elapsedSeconds, reducedMotion);
        targetCamZ = computeExhibitCameraZ(incoming.boundingRadius, width / height);
        reportMetrics(false);
      }
    } else if (transitionPhase === 'in') {
      transitionElapsed += delta;
      const p = Math.min(transitionElapsed / halfTransitionSec, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const incoming = exhibits[activeId];
      incoming.setOpacity(eased);
      incoming.group.scale.setScalar(0.95 + eased * 0.05);

      if (p >= 1) {
        incoming.setOpacity(1);
        incoming.group.scale.setScalar(1);
        transitionPhase = 'idle';
        transitionElapsed = 0;
      }
    }

    // Continuous ambient motion (disabled when paused, reduced-motion, or dragging)
    if (!paused && !reducedMotion && !isDragging) {
      elapsedSeconds += delta;
      ambientYaw += delta * EXHIBITION_MOTION.ambientYawRate;
      exhibits[activeId].update?.(elapsedSeconds, false);
    }

    const alpha = 1 - Math.exp(-EXHIBITION_MOTION.dampingLambda * delta);
    currentDragYaw += (targetDragYaw - currentDragYaw) * alpha;
    currentDragPitch += (targetDragPitch - currentDragPitch) * alpha;
    currentParallaxX += (targetParallaxX - currentParallaxX) * alpha;
    currentParallaxY += (targetParallaxY - currentParallaxY) * alpha;
    currentCamZ += (targetCamZ - currentCamZ) * alpha;

    renderFrame();

    if (needsLoop()) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
      lastTimestamp = 0;
    }
  };

  const ensureLoop = () => {
    if (disposed || !inViewport || !documentVisible) return;
    if (rafId === null) {
      lastTimestamp = 0;
      rafId = requestAnimationFrame(tick);
    }
  };

  // Canvas-scoped pointer interaction (never global window click/wheel hijacking)
  const canvasEl = renderer.domElement;

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isDragging = true;
    activePointerId = e.pointerId;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    canvasEl.style.cursor = 'grabbing';
    canvasEl.setPointerCapture?.(e.pointerId);
    ensureLoop();
  };

  const onPointerMove = (e: PointerEvent) => {
    const rect = canvasEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    if (isDragging && e.pointerId === activePointerId) {
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;

      targetDragYaw += dx * EXHIBITION_MOTION.dragSensitivity;
      targetDragPitch = THREE.MathUtils.clamp(
        targetDragPitch + dy * EXHIBITION_MOTION.dragSensitivity,
        EXHIBITION_MOTION.dragPitchMin,
        EXHIBITION_MOTION.dragPitchMax
      );
      ensureLoop();
      return;
    }

    if (!paused && !reducedMotion && e.pointerType === 'mouse') {
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetParallaxX = nx * EXHIBITION_MOTION.parallaxMaxX;
      targetParallaxY = ny * EXHIBITION_MOTION.parallaxMaxY;
      ensureLoop();
    }
  };

  const onPointerUp = (e: PointerEvent) => {
    if (e.pointerId === activePointerId) {
      isDragging = false;
      activePointerId = null;
      canvasEl.style.cursor = 'grab';
      canvasEl.releasePointerCapture?.(e.pointerId);
    }
  };

  const onPointerLeave = () => {
    if (!isDragging) {
      targetParallaxX = 0;
      targetParallaxY = 0;
      ensureLoop();
    }
  };

  const onContextLostEvent = (e: Event) => {
    e.preventDefault();
    stopLoop();
    onContextLost?.();
  };

  const onContextRestoredEvent = () => {
    renderFrame();
    ensureLoop();
  };

  canvasEl.addEventListener('pointerdown', onPointerDown);
  canvasEl.addEventListener('pointermove', onPointerMove);
  canvasEl.addEventListener('pointerup', onPointerUp);
  canvasEl.addEventListener('pointercancel', onPointerUp);
  canvasEl.addEventListener('pointerleave', onPointerLeave);
  canvasEl.addEventListener('webglcontextlost', onContextLostEvent);
  canvasEl.addEventListener('webglcontextrestored', onContextRestoredEvent);

  const resizeObserver = new ResizeObserver((entries) => {
    const entry = entries[0];
    if (!entry || disposed) return;
    width = Math.max(entry.contentRect.width, 1);
    height = Math.max(entry.contentRect.height, 1);
    camera.aspect = width / height;
    targetCamZ = computeExhibitCameraZ(exhibits[activeId].boundingRadius, width / height);
    currentCamZ = targetCamZ;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.maxDpr));
    renderer.setSize(width, height, false);
    renderFrame();
  });
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      inViewport = Boolean(entries[0]?.isIntersecting);
      if (inViewport) {
        renderFrame();
        ensureLoop();
      } else {
        stopLoop();
      }
    },
    { threshold: 0.04 }
  );
  intersectionObserver.observe(container);

  const onVisibilityChange = () => {
    documentVisible = !document.hidden;
    if (documentVisible && inViewport) {
      ensureLoop();
    } else {
      stopLoop();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  // Initial static frame
  exhibits[activeId].update?.(0, reducedMotion);
  renderFrame();
  reportMetrics(true);

  if (!paused && !reducedMotion) {
    ensureLoop();
  }

  return {
    setDomain: (nextId: ObservatoryDomainId) => {
      if (disposed) return;
      if (nextId === activeId && transitionPhase === 'idle') return;
      if (nextId === pendingId) return;

      if (reducedMotion || !inViewport || !documentVisible) {
        completeSwapImmediate(nextId);
        return;
      }

      // If switching back to current exhibit mid-fade-out, reverse cleanly
      if (nextId === activeId && transitionPhase === 'out') {
        pendingId = null;
        transitionPhase = 'in';
        transitionElapsed = 0;
        ensureLoop();
        return;
      }

      pendingId = nextId;
      if (transitionPhase !== 'out') {
        transitionPhase = 'out';
        transitionElapsed = 0;
      }
      ensureLoop();
    },
    setPaused: (nextPaused: boolean) => {
      paused = nextPaused;
      if (paused) {
        targetParallaxX = 0;
        targetParallaxY = 0;
        if (!needsLoop()) {
          stopLoop();
          renderFrame();
        }
      } else {
        ensureLoop();
      }
    },
    setReducedMotion: (nextReduced: boolean) => {
      reducedMotion = nextReduced;
      if (nextReduced) {
        paused = true;
        targetParallaxX = 0;
        targetParallaxY = 0;
        exhibits[activeId].update?.(elapsedSeconds, true);
        if (pendingId) {
          completeSwapImmediate(pendingId);
        } else {
          stopLoop();
          renderFrame();
        }
      }
    },
    resetView: () => {
      ambientYaw = 0;
      targetDragYaw = 0;
      targetDragPitch = 0;
      targetParallaxX = 0;
      targetParallaxY = 0;
      targetCamZ = computeExhibitCameraZ(exhibits[activeId].boundingRadius, width / height);
      if (reducedMotion) {
        currentDragYaw = 0;
        currentDragPitch = 0;
        currentParallaxX = 0;
        currentParallaxY = 0;
        currentCamZ = targetCamZ;
        renderFrame();
      } else {
        ensureLoop();
      }
    },
    getMetrics: () => latestMetrics,
    dispose: () => {
      disposed = true;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);

      canvasEl.removeEventListener('pointerdown', onPointerDown);
      canvasEl.removeEventListener('pointermove', onPointerMove);
      canvasEl.removeEventListener('pointerup', onPointerUp);
      canvasEl.removeEventListener('pointercancel', onPointerUp);
      canvasEl.removeEventListener('pointerleave', onPointerLeave);
      canvasEl.removeEventListener('webglcontextlost', onContextLostEvent);
      canvasEl.removeEventListener('webglcontextrestored', onContextRestoredEvent);

      Object.values(exhibits).forEach((ex) => {
        scene.remove(ex.group);
        ex.dispose();
      });

      lighting.dispose();
      brushedTexture.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (container.contains(canvasEl)) {
        container.removeChild(canvasEl);
      }
    },
  };
}
