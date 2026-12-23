import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  QUALITY_DESKTOP,
  QUALITY_MOBILE,
  SCULPTURE_CAMERA,
  SCULPTURE_MOTION,
  SCULPTURE_PALETTE,
  computeSculptureCameraZ,
} from './config';
import { createSculptureGeometries } from './geometry';
import { createSculptureMaterials } from './materials';

export interface SculptureControllerOptions {
  container: HTMLElement;
  initialReducedMotion: boolean;
  onContextLost?: () => void;
  onReady?: (metrics: {
    totalTriangles: number;
    drawCalls: number;
    filamentSegments: number;
    strutSegments: number;
  }) => void;
}

export interface SculptureController {
  setPaused: (paused: boolean) => void;
  resetView: () => void;
  dispose: () => void;
}

export function mountIntelligenceSculpture(
  options: SculptureControllerOptions
): SculptureController {
  const { container, initialReducedMotion, onContextLost, onReady } = options;

  const isMobile = container.clientWidth < 768;
  const preset = isMobile ? QUALITY_MOBILE : QUALITY_DESKTOP;

  let width = Math.max(container.clientWidth, 1);
  let height = Math.max(container.clientHeight, 1);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'default',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.maxDpr));
  renderer.setSize(width, height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // Local procedural studio environment for realistic metallic reflections (zero HDRI URLs)
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();
  const roomEnv = new RoomEnvironment();
  const envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envRenderTarget.texture;
  roomEnv.dispose();
  pmremGenerator.dispose();

  const aspect = width / height;
  const cameraZ = computeSculptureCameraZ(aspect);

  const camera = new THREE.PerspectiveCamera(
    SCULPTURE_CAMERA.fov,
    aspect,
    SCULPTURE_CAMERA.near,
    SCULPTURE_CAMERA.far
  );
  camera.position.set(0, SCULPTURE_CAMERA.yOffset, cameraZ);
  camera.lookAt(0, SCULPTURE_CAMERA.lookAtY, 0);

  // Studio Three-Point Lighting (tuned for #EFEEE9 archival gallery surface)
  const ambientLight = new THREE.AmbientLight(SCULPTURE_PALETTE.ambientHex, 0.42);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(SCULPTURE_PALETTE.keyLightHex, 2.25);
  keyLight.position.set(5.5, 7.2, 6.2);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(SCULPTURE_PALETTE.fillLightHex, 1.12);
  fillLight.position.set(-6.0, 2.4, 4.0);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(SCULPTURE_PALETTE.rimLightHex, 1.3);
  rimLight.position.set(-2.5, 5.5, -6.5);
  scene.add(rimLight);

  // Procedural Sculpture Assembly (5 total draw calls)
  const geometries = createSculptureGeometries(preset);
  const materials = createSculptureMaterials();

  const rootGroup = new THREE.Group();
  rootGroup.rotation.set(0.28, -0.35, 0.06);
  scene.add(rootGroup);

  const ribbonMesh = new THREE.Mesh(geometries.ribbonGeometry, materials.ribbonMaterial);
  const accentMesh = new THREE.Mesh(geometries.accentGeometry, materials.accentMaterial);
  const filamentLines = new THREE.LineSegments(
    geometries.filamentGeometry,
    materials.filamentMaterial
  );
  const strutLines = new THREE.LineSegments(
    geometries.strutGeometry,
    materials.strutMaterial
  );

  rootGroup.add(ribbonMesh, accentMesh, filamentLines, strutLines);

  const shadowMesh = new THREE.Mesh(geometries.shadowGeometry, materials.shadowMaterial);
  shadowMesh.position.set(0, -2.18, 0);
  scene.add(shadowMesh);

  // Interaction & Animation State (zero React state churn inside rAF)
  let disposed = false;
  let paused = initialReducedMotion;
  let inViewport = true;
  let documentVisible = !document.hidden;
  let isDragging = false;
  let activePointerId: number | null = null;
  let lastPointerX = 0;
  let lastPointerY = 0;

  let ambientYaw = 0;
  let targetDragYaw = 0;
  let currentDragYaw = 0;
  let targetDragPitch = 0;
  let currentDragPitch = 0;
  let targetParallaxX = 0;
  let currentParallaxX = 0;
  let targetParallaxY = 0;
  let currentParallaxY = 0;
  let elapsedSeconds = 0;
  let rafId: number | null = null;
  let lastTimestamp = 0;

  const renderFrame = () => {
    if (disposed) return;
    const baseYaw = -0.35 + ambientYaw + currentDragYaw + currentParallaxX;
    const basePitch =
      0.28 +
      (paused
        ? 0
        : Math.sin(elapsedSeconds * SCULPTURE_MOTION.ambientPitchFreq) *
          SCULPTURE_MOTION.ambientPitchAmp) +
      currentDragPitch +
      currentParallaxY;

    rootGroup.rotation.set(basePitch, baseYaw, 0.06);
    renderer.render(scene, camera);
  };

  const stopLoop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTimestamp = 0;
  };

  const needsContinuousMotion = () => {
    if (!inViewport || !documentVisible || disposed) return false;
    if (!paused) return true;
    const settling =
      Math.abs(targetDragYaw - currentDragYaw) > 0.0008 ||
      Math.abs(targetDragPitch - currentDragPitch) > 0.0008 ||
      Math.abs(targetParallaxX - currentParallaxX) > 0.0008 ||
      Math.abs(targetParallaxY - currentParallaxY) > 0.0008;
    return isDragging || settling;
  };

  const tick = (now: number) => {
    if (disposed) return;
    if (lastTimestamp === 0) lastTimestamp = now;
    const delta = Math.min(
      (now - lastTimestamp) / 1000,
      SCULPTURE_MOTION.maxDeltaSeconds
    );
    lastTimestamp = now;

    if (!paused && !isDragging) {
      elapsedSeconds += delta;
      ambientYaw += delta * SCULPTURE_MOTION.ambientYawRate;
    }

    const alpha = 1 - Math.exp(-SCULPTURE_MOTION.dampingLambda * delta);
    currentDragYaw += (targetDragYaw - currentDragYaw) * alpha;
    currentDragPitch += (targetDragPitch - currentDragPitch) * alpha;
    currentParallaxX += (targetParallaxX - currentParallaxX) * alpha;
    currentParallaxY += (targetParallaxY - currentParallaxY) * alpha;

    renderFrame();

    if (needsContinuousMotion()) {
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

  // Pointer & Drag Handlers (bounded, vertical touch scroll preserved via touch-action: pan-y)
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

      targetDragYaw += dx * SCULPTURE_MOTION.dragSensitivity;
      targetDragPitch = THREE.MathUtils.clamp(
        targetDragPitch + dy * SCULPTURE_MOTION.dragSensitivity,
        SCULPTURE_MOTION.dragPitchMin,
        SCULPTURE_MOTION.dragPitchMax
      );
      ensureLoop();
      return;
    }

    if (!paused && e.pointerType === 'mouse') {
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetParallaxX = nx * SCULPTURE_MOTION.parallaxMaxX;
      targetParallaxY = ny * SCULPTURE_MOTION.parallaxMaxY;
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

  canvasEl.style.cursor = 'grab';
  canvasEl.style.touchAction = 'pan-y';
  canvasEl.addEventListener('pointerdown', onPointerDown);
  canvasEl.addEventListener('pointermove', onPointerMove);
  canvasEl.addEventListener('pointerup', onPointerUp);
  canvasEl.addEventListener('pointercancel', onPointerUp);
  canvasEl.addEventListener('pointerleave', onPointerLeave);
  canvasEl.addEventListener('webglcontextlost', onContextLostEvent);
  canvasEl.addEventListener('webglcontextrestored', onContextRestoredEvent);

  // ResizeObserver scoped strictly to the bounded container
  const resizeObserver = new ResizeObserver((entries) => {
    const entry = entries[0];
    if (!entry || disposed) return;
    width = Math.max(entry.contentRect.width, 1);
    height = Math.max(entry.contentRect.height, 1);
    const nextAspect = width / height;
    camera.aspect = nextAspect;
    camera.position.z = computeSculptureCameraZ(nextAspect);
    camera.lookAt(0, SCULPTURE_CAMERA.lookAtY, 0);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.maxDpr));
    renderer.setSize(width, height, false);
    renderFrame();
  });
  resizeObserver.observe(container);

  // IntersectionObserver pauses animation whenever offscreen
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
    { threshold: 0.05 }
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

  // First static frame always renders immediately
  renderFrame();
  onReady?.({
    totalTriangles: geometries.metrics.totalTriangles,
    drawCalls: renderer.info.render.calls,
    filamentSegments: geometries.metrics.filamentSegments,
    strutSegments: geometries.metrics.strutSegments,
  });

  if (!paused) {
    ensureLoop();
  }

  return {
    setPaused: (nextPaused: boolean) => {
      paused = nextPaused;
      if (paused) {
        targetParallaxX = 0;
        targetParallaxY = 0;
        if (!needsContinuousMotion()) {
          stopLoop();
          renderFrame();
        }
      } else {
        ensureLoop();
      }
    },
    resetView: () => {
      ambientYaw = 0;
      targetDragYaw = 0;
      targetDragPitch = 0;
      targetParallaxX = 0;
      targetParallaxY = 0;
      ensureLoop();
      renderFrame();
    },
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

      geometries.ribbonGeometry.dispose();
      geometries.accentGeometry.dispose();
      geometries.filamentGeometry.dispose();
      geometries.strutGeometry.dispose();
      geometries.shadowGeometry.dispose();
      materials.dispose();
      envRenderTarget.dispose();
      renderer.dispose();

      if (container.contains(canvasEl)) {
        container.removeChild(canvasEl);
      }
    },
  };
}
