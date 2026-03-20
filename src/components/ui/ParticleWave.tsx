"use client";

import { useRef, useMemo, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 120;
const WAVE_SPEED = 0.8;
const WAVE_AMPLITUDE = 0.6;
const WAVE_FREQUENCY = 0.4;

function Particles() {
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const [positions, colors] = useMemo(() => {
    const count = PARTICLE_COUNT * PARTICLE_COUNT;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const emerald = new THREE.Color("#10B981");
    const cyan = new THREE.Color("#0EA5E9");

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      for (let j = 0; j < PARTICLE_COUNT; j++) {
        const idx = (i * PARTICLE_COUNT + j) * 3;
        pos[idx] = (i / PARTICLE_COUNT - 0.5) * 30;
        pos[idx + 1] = 0;
        pos[idx + 2] = (j / PARTICLE_COUNT - 0.5) * 20;

        const t = j / PARTICLE_COUNT;
        const color = emerald.clone().lerp(cyan, t);
        col[idx] = color.r;
        col[idx + 1] = color.g;
        col[idx + 2] = color.b;
      }
    }
    return [pos, col];
  }, []);

  const handlePointerMove = useCallback(
    (e: THREE.Event & { point: THREE.Vector3 }) => {
      mouseRef.current.x = (e.point.x / viewport.width) * 2;
      mouseRef.current.y = (e.point.z / viewport.height) * 2;
    },
    [viewport]
  );

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const geometry = meshRef.current.geometry;
    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const time = clock.getElapsedTime() * WAVE_SPEED;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      for (let j = 0; j < PARTICLE_COUNT; j++) {
        const idx = (i * PARTICLE_COUNT + j) * 3;
        const x = arr[idx];
        const z = arr[idx + 2];

        const distToMouse = Math.sqrt(
          (x / 15 - mx) ** 2 + (z / 10 - my) ** 2
        );
        const mouseInfluence = Math.max(0, 1 - distToMouse * 0.8) * 0.5;

        arr[idx + 1] =
          Math.sin(x * WAVE_FREQUENCY + time) *
            Math.cos(z * WAVE_FREQUENCY * 0.7 + time * 0.6) *
            WAVE_AMPLITUDE +
          mouseInfluence * Math.sin(time * 2 + distToMouse * 3) * 0.8;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={PARTICLE_COUNT * PARTICLE_COUNT}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={PARTICLE_COUNT * PARTICLE_COUNT}
        />
      </bufferGeometry>
      <pointsMaterial
        size={1.8}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <Particles />
    </>
  );
}

export default function ParticleWave() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 8, 12], fov: 55, near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
