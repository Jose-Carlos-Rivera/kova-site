"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Particle wave field (Skal Ventures-style)                          */
/*  262 144 white dots on XZ plane, displaced by periodic noise.       */
/*  Reveal-from-centre animation + sparkle modulation.                 */
/* ------------------------------------------------------------------ */

const SIZE = 512;
const COUNT = SIZE * SIZE;
const PLANE_SCALE = 10;

/* ---- shared GLSL helpers ---- */
const NOISE_GLSL = /* glsl */ `
float periodicNoise(vec3 p, float t){
  float n=0.0;
  n+=sin(p.x*2.0+t)*cos(p.z*1.5+t);
  n+=sin(p.x*3.2+t*2.0)*cos(p.z*2.1+t)*0.6;
  n+=sin(p.x*1.7+t)*cos(p.z*2.8+t*3.0)*0.4;
  n+=sin(p.x*p.z*0.5+t*2.0)*0.3;
  return n*0.3;
}
float sparkleNoise(vec3 seed, float t){
  float hash=fract(sin(seed.x*127.1+seed.y*311.7+seed.z*74.7)*43758.5453);
  float sparkle=sin(t+hash*6.28318)*0.5
               +sin(t*1.7+hash*12.56636)*0.3
               +sin(t*0.8+hash*18.84954)*0.2;
  float hash2=fract(sin(seed.x*113.5+seed.y*271.9+seed.z*97.3)*37849.3241);
  float mask=sin(hash2*6.28318)*0.7+sin(hash2*12.56636)*0.3;
  if(mask<0.3) sparkle*=0.05;
  float ns=(sparkle+1.0)*0.5;
  float sc=pow(ns,4.0);
  float bf=ns*ns;
  return 0.7+mix(ns,sc,bf)*1.3;
}
`;

const VERT = /* glsl */ `
${NOISE_GLSL}
uniform float uTime;
uniform float uNoiseScale;
uniform float uNoiseIntensity;
uniform float uTimeScale;
uniform float uLoopPeriod;
uniform float uFocus;
uniform float uBlur;
uniform float uPointSize;

varying float vDistance;
varying float vPosY;
varying vec3  vWorldPos;
varying vec3  vInitPos;

void main(){
  float ct=uTime*uTimeScale*(6.28318/uLoopPeriod);
  vec3 ni=position*uNoiseScale;

  float dx=periodicNoise(ni,ct);
  float dy=periodicNoise(ni+vec3(50.0,0.0,0.0),ct+2.094);
  float dz=periodicNoise(ni+vec3(0.0,50.0,0.0),ct+4.188);

  vec3 finalPos=position+vec3(dx,dy,dz)*uNoiseIntensity;
  vec4 mvPos=modelViewMatrix*vec4(finalPos,1.0);
  gl_Position=projectionMatrix*mvPos;

  vDistance=abs(uFocus-(-mvPos.z));
  vPosY=finalPos.y;
  vWorldPos=finalPos;
  vInitPos=position;

  gl_PointSize=max(vDistance*uBlur*uPointSize,1.5);
}
`;

const FRAG = /* glsl */ `
${NOISE_GLSL}
uniform float uOpacity;
uniform float uRevealFactor;
uniform float uRevealProgress;
uniform float uTime;

varying float vDistance;
varying float vPosY;
varying vec3  vWorldPos;
varying vec3  vInitPos;

void main(){
  vec2 cxy=2.0*gl_PointCoord-1.0;
  if(length(cxy)>0.5) discard;

  float dfc=length(vWorldPos.xz);
  float nv=periodicNoise(vInitPos*4.0,0.0);
  float rt=uRevealFactor+nv*0.3;
  float rm=1.0-smoothstep(rt-0.2,rt+0.1,dfc);

  float sb=sparkleNoise(vInitPos,uTime);

  float alpha=(1.04-clamp(vDistance,0.0,1.0))
    *clamp(smoothstep(-0.5,0.25,vPosY),0.0,1.0)
    *uOpacity*rm*uRevealProgress*sb;

  gl_FragColor=vec4(vec3(1.0),alpha);
}
`;

/* ─── Particles mesh ─── */
function Particles() {
  const startTime = useRef(-1);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(COUNT * 3);
    for (let i = 0; i < SIZE; i++) {
      for (let j = 0; j < SIZE; j++) {
        const idx = (i * SIZE + j) * 3;
        pos[idx] = ((j / (SIZE - 1)) - 0.5) * 2 * PLANE_SCALE;
        pos[idx + 1] = 0;
        pos[idx + 2] = ((i / (SIZE - 1)) - 0.5) * 2 * PLANE_SCALE;
      }
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uNoiseScale: { value: 0.6 },
          uNoiseIntensity: { value: 0.52 },
          uTimeScale: { value: 1.0 },
          uLoopPeriod: { value: 24.0 },
          uFocus: { value: 5.1 },
          uBlur: { value: 1.2 },
          uPointSize: { value: 1.0 },
          uOpacity: { value: 1.5 },
          uRevealFactor: { value: 0 },
          uRevealProgress: { value: 0 },
        },
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
      }),
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (startTime.current < 0) startTime.current = t;
    const elapsed = t - startTime.current;

    /* reveal: 3.5 s cubic ease-out expanding circle */
    const dur = 3.5;
    const raw = Math.min(elapsed / dur, 1);
    const eased = 1 - Math.pow(1 - raw, 3);
    const maxR = PLANE_SCALE * Math.SQRT2 + 1;

    material.uniforms.uTime.value = t;
    material.uniforms.uRevealFactor.value = eased * maxR;
    material.uniforms.uRevealProgress.value = Math.min(elapsed / 0.5, 1);
  });

  return <points geometry={geometry} material={material} />;
}

/* ─── Camera positioned identically to Skal reference ─── */
function CameraSetup() {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(1.263, 2.665, -1.818);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera]);
  return null;
}

/* ─── Exported wrapper ─── */
export default function ParticleField() {
  return (
    <div className="absolute inset-0 z-0 particle-field">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
        camera={{ fov: 50, near: 0.1, far: 100 }}
      >
        <CameraSetup />
        <Particles />
      </Canvas>

      {/* CSS vignette (replaces post-processing pass) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(13,13,18,0.6) 100%)",
        }}
      />
    </div>
  );
}
