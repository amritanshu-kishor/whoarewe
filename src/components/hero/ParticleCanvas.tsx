"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildParticleBuffers } from "./particleSampler";
import { particleFragmentShader, particleVertexShader } from "./particleShaders";

interface ParticleFieldProps {
  word: string;
  morphProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number; active: number }>;
  particleCount: number;
  isCompactViewport: boolean;
  reducedMotion: boolean;
  isLightTheme: boolean;
}

function ParticleField({
  word,
  morphProgressRef,
  pointerRef,
  particleCount,
  isCompactViewport,
  reducedMotion,
  isLightTheme,
}: ParticleFieldProps) {
  const { gl, scene, viewport } = useThree();
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const appearProgressRef = useRef(reducedMotion ? 1.0 : 0.0);
  const smoothedPointer = useRef(new THREE.Vector3(0, 0, 0));
  const smoothedActive = useRef(0);

  const buffers = useMemo(
    () => buildParticleBuffers(particleCount, word, isCompactViewport),
    [particleCount, word, isCompactViewport]
  );

  const [geometry, setGeometry] = useState<THREE.BufferGeometry | null>(null);

  useEffect(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(buffers.sourcePositions, 3));
    geo.setAttribute("aTarget", new THREE.BufferAttribute(buffers.targetPositions, 3));
    geo.setAttribute("aRandom", new THREE.BufferAttribute(buffers.randoms, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(buffers.sizes, 1));
    geo.setAttribute("aNormal", new THREE.BufferAttribute(buffers.normals, 3));
    setGeometry(geo);

    return () => {
      geo.dispose();
    };
  }, [buffers]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAppear: { value: reducedMotion ? 1.0 : 0.0 },
      uMorph: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uPointScale: { value: isCompactViewport ? 4.8 : 5.6 },
      uPointer: { value: new THREE.Vector3(0, 0, 0) },
      uPointerActive: { value: 0 },
      uLightMode: { value: isLightTheme ? 1.0 : 0.0 },
      uSphereCenter: {
        value: new THREE.Vector3(isCompactViewport ? 0 : 1.65, isCompactViewport ? -0.25 : 0, 0),
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    scene.background = new THREE.Color(isLightTheme ? "#fafafa" : "#030305");
    const mat = materialRef.current;
    if (!mat) return;
    mat.uniforms.uPixelRatio.value = Math.min(gl.getPixelRatio(), 2);
    mat.uniforms.uPointScale.value = isCompactViewport ? 4.8 : 5.6;
    mat.uniforms.uLightMode.value = isLightTheme ? 1.0 : 0.0;
    mat.blending = isLightTheme ? THREE.NormalBlending : THREE.AdditiveBlending;
    mat.needsUpdate = true;
    mat.uniforms.uSphereCenter.value.set(
      isCompactViewport ? 0 : 1.65,
      isCompactViewport ? -0.25 : 0,
      0
    );
  }, [gl, scene, isCompactViewport, isLightTheme, geometry]);

  useFrame((_, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    const clampedDelta = Math.min(delta, 0.05);

    if (!reducedMotion) {
      mat.uniforms.uTime.value += clampedDelta;
    }

    // State 1: Smooth appearance on initial load
    if (appearProgressRef.current < 1.0) {
      appearProgressRef.current = Math.min(1.0, appearProgressRef.current + clampedDelta * 0.85);
    }
    mat.uniforms.uAppear.value = appearProgressRef.current;

    // State 4 & 5: Scroll-driven morph uniform
    mat.uniforms.uMorph.value = THREE.MathUtils.lerp(
      mat.uniforms.uMorph.value,
      morphProgressRef.current,
      0.14
    );

    // State 3: Smooth pointer projection into 3D world space
    const targetX = (pointerRef.current.x * viewport.width) / 2;
    const targetY = (pointerRef.current.y * viewport.height) / 2;
    smoothedPointer.current.lerp(new THREE.Vector3(targetX, targetY, 0.5), 0.12);
    smoothedActive.current = THREE.MathUtils.lerp(
      smoothedActive.current,
      reducedMotion ? 0 : pointerRef.current.active,
      0.1
    );

    mat.uniforms.uPointer.value.copy(smoothedPointer.current);
    mat.uniforms.uPointerActive.value = smoothedActive.current;
  });

  if (!geometry) return null;

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={particleVertexShader}
        fragmentShader={particleFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

interface ParticleCanvasProps {
  word: string;
  morphProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number; active: number }>;
  particleCount: number;
  isCompactViewport: boolean;
  reducedMotion: boolean;
  isLightTheme: boolean;
  onContextError: () => void;
}

export function ParticleCanvas({
  word,
  morphProgressRef,
  pointerRef,
  particleCount,
  isCompactViewport,
  reducedMotion,
  isLightTheme,
  onContextError,
}: ParticleCanvasProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, isCompactViewport ? 7.6 : 6.4], fov: 45, near: 0.1, far: 50 }}
      gl={{
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl, scene }) => {
        scene.background = new THREE.Color(isLightTheme ? "#fafafa" : "#030305");
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onContextError();
        });
      }}
      className="h-full w-full"
    >
      <ParticleField
        word={word}
        morphProgressRef={morphProgressRef}
        pointerRef={pointerRef}
        particleCount={particleCount}
        isCompactViewport={isCompactViewport}
        reducedMotion={reducedMotion}
        isLightTheme={isLightTheme}
      />
    </Canvas>
  );
}
