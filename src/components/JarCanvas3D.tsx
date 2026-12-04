"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface JarCanvas3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  className?: string;
  onLoaded?: () => void;
  reveal?: boolean;
}

// Base Y rotation orienting the Cherry Jam front artwork + cherry bowl toward the viewer
const BASE_YAW = 2.25;
const HERO_TILT_Z = -0.22; // Clockwise lean (~12.6deg) matching reference hero pose
const HERO_PITCH_X = 0.08; // Slight forward pitch to catch studio highlight on red cap

export function JarCanvas3D({
  scrollProgressRef,
  className = "",
  onLoaded,
  reveal = true,
}: JarCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const onLoadedRef = useRef(onLoaded);
  const revealRef = useRef(reveal);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    onLoadedRef.current = onLoaded;
  }, [onLoaded]);

  useEffect(() => {
    revealRef.current = reveal;
  }, [reveal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let hasWebGL = false;
    try {
      const probeCanvas = document.createElement("canvas");
      hasWebGL = Boolean(
        probeCanvas.getContext("webgl2", { powerPreference: "high-performance" }) ||
          probeCanvas.getContext("webgl", { powerPreference: "high-performance" })
      );
    } catch {
      hasWebGL = false;
    }

    if (!hasWebGL) {
      queueMicrotask(() => {
        setError("WebGL is unavailable in this browser.");
      });
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => {
        setError("WebGL is unavailable in this browser.");
      });
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.setAttribute("aria-label", "Interactive 3D red product jar");
    canvas.setAttribute("role", "img");
    container.appendChild(canvas);

    const scene = new THREE.Scene();

    // Procedural studio environment reflections (no external network HDRI needed)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = 0.52;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0.04, 8.05);
    camera.lookAt(0, 0, 0);

    // Three-point commercial studio lighting tailored for glossy red cap + printed label
    const hemiLight = new THREE.HemisphereLight(0xfff7f8, 0x8f2835, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8f6, 1.85);
    keyLight.position.set(3.5, 5.2, 5.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffe0e4, 0.85);
    fillLight.position.set(-4.5, 1.4, 3.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.15);
    rimLight.position.set(-2.5, 4.0, -4.5);
    scene.add(rimLight);

    const rigGroup = new THREE.Group();
    const spinGroup = new THREE.Group();
    rigGroup.add(spinGroup);
    scene.add(rigGroup);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Pointer parallax & drag-to-spin state
    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    let isDragging = false;
    let dragStartX = 0;
    let dragYawOffset = 0;
    let targetDragYaw = 0;
    let entranceStartTime: number | null = null;
    let isDisposed = false;

    const loader = new GLTFLoader();
    loader.load(
      "/models/ddt.glb",
      (gltf) => {
        if (isDisposed) return;

        const model = gltf.scene;
        model.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            const mats = Array.isArray(obj.material)
              ? obj.material
              : [obj.material];
            mats.forEach((mat) => {
              if (mat instanceof THREE.MeshStandardMaterial) {
                if (mat.map) {
                  mat.map.anisotropy = maxAnisotropy;
                  mat.map.colorSpace = THREE.SRGBColorSpace;
                }
                if (mat.roughnessMap) {
                  mat.roughnessMap.anisotropy = maxAnisotropy;
                }
                mat.envMapIntensity = 0.75;
                mat.needsUpdate = true;
              }
            });
          }
        });

        // Normalize scale first, then auto-center in parent space
        const rawBox = new THREE.Box3().setFromObject(model);
        const rawSize = new THREE.Vector3();
        rawBox.getSize(rawSize);

        const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z) || 1;
        const normalizedScale = 3.2 / maxDim;
        model.scale.setScalar(normalizedScale);
        model.updateMatrixWorld(true);

        const scaledBox = new THREE.Box3().setFromObject(model);
        const scaledCenter = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);
        model.position.sub(scaledCenter);

        spinGroup.add(model);
        setLoaded(true);
        onLoadedRef.current?.();
      },
      undefined,
      () => {
        if (!isDisposed) {
          setError("Could not load 3D jar model.");
          onLoadedRef.current?.();
        }
      }
    );

    // Responsive sizing via ResizeObserver
    const handleResize = () => {
      const width = container.clientWidth || 360;
      const height = container.clientHeight || 420;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Subtle global pointer parallax
    const handleWindowPointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    };

    // Interactive horizontal drag-to-spin on canvas
    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };

    const handleCanvasPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      dragStartX = e.clientX;
      targetDragYaw += dx * 0.012;
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    window.addEventListener("pointermove", handleWindowPointerMove, {
      passive: true,
    });
    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handleCanvasPointerMove);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerUp);

    let rafId = 0;
    const startTime = performance.now();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = (performance.now() - startTime) * 0.001;

      // Smooth pointer parallax interpolation
      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.06;
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.06;

      // Gently spring back drag offset when released
      if (!isDragging) {
        targetDragYaw *= 0.965;
      }
      dragYawOffset += (targetDragYaw - dragYawOffset) * 0.1;

      // Trigger smooth entrance spin-in once preloader unveils the hero
      if (revealRef.current && entranceStartTime === null && spinGroup.children.length > 0) {
        entranceStartTime = performance.now();
      }

      let entrance = prefersReducedMotion ? 1 : 0;
      if (entranceStartTime !== null && !prefersReducedMotion) {
        const dt = (performance.now() - entranceStartTime) / 1150;
        const clamped = Math.min(Math.max(dt, 0), 1);
        entrance = 1 - Math.pow(1 - clamped, 3);
      }

      const scrollProgress = scrollProgressRef.current || 0;
      const idleFloatY = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.4) * 0.075;
      const idleSwayZ = prefersReducedMotion ? 0 : Math.cos(elapsed * 1.05) * 0.022;
      const idleYaw = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.65) * 0.07;

      const entranceY = (1 - entrance) * -0.55;
      const entranceScale = 0.86 + entrance * 0.14;
      const entranceSpin = (1 - entrance) * -0.95;

      rigGroup.position.y = idleFloatY + entranceY;
      rigGroup.scale.setScalar(entranceScale);

      rigGroup.rotation.z =
        HERO_TILT_Z + idleSwayZ - pointer.currentX * 0.045 + scrollProgress * 0.09;
      rigGroup.rotation.x =
        HERO_PITCH_X + pointer.currentY * 0.09 - scrollProgress * 0.06;

      spinGroup.rotation.y =
        BASE_YAW +
        entranceSpin +
        idleYaw +
        pointer.currentX * 0.18 +
        dragYawOffset +
        scrollProgress * 0.95;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handleWindowPointerMove);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointermove", handleCanvasPointerMove);
      canvas.removeEventListener("pointerup", handlePointerUp);
      canvas.removeEventListener("pointercancel", handlePointerUp);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          const mats = Array.isArray(obj.material)
            ? obj.material
            : [obj.material];
          mats.forEach((mat) => {
            if (mat) {
              Object.values(mat).forEach((val) => {
                if (val instanceof THREE.Texture) val.dispose();
              });
              mat.dispose();
            }
          });
        }
      });

      envTexture.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={containerRef}
      className={`relative cursor-grab active:cursor-grabbing select-none ${className}`}
    >
      {/* Loading placeholder */}
      {!loaded && !error && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-28 w-28 animate-pulse rounded-full border-4 border-white/60 bg-[var(--color-crimson)]/15" />
        </div>
      )}

      {/* Graceful fallback if WebGL fails */}
      {error && (
        <div className="flex h-full w-full items-center justify-center rounded-3xl bg-white/30 p-6 text-center text-lg font-medium text-[var(--color-crimson)]">
          {error}
        </div>
      )}
    </div>
  );
}
