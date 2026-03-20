"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Floating 3D icosahedron with vertex noise, gradient colour,        */
/*  wireframe overlay, and mouse-tracking rotation.                    */
/* ------------------------------------------------------------------ */

const VERT = /* glsl */ `
uniform float u_time;
varying vec3  v_pos;
varying vec3  v_normal;
varying float v_noise;

/* simple 3-D hash noise */
vec3 mod289(vec3 x){return x-floor(x/289.0)*289.0;}
vec4 mod289(vec4 x){return x-floor(x/289.0)*289.0;}
vec4 perm(vec4 x){return mod289(((x*34.0)+1.0)*x);}
float noise3(vec3 p){
  vec3 a=floor(p);vec3 d=p-a;d=d*d*(3.0-2.0*d);
  vec4 b=a.xxyy+vec4(0,1,0,1);
  vec4 k1=perm(b.xyxy);vec4 k2=perm(k1.xyxy+b.zzww);
  vec4 c=k2+a.zzzz;vec4 k3=perm(c);vec4 k4=perm(c+1.0);
  vec4 o1=fract(k3/41.0);vec4 o2=fract(k4/41.0);
  vec4 o3=o2*d.z+o1*(1.0-d.z);
  vec2 o4=o3.yw*d.x+o3.xz*(1.0-d.x);
  return o4.y*d.y+o4.x*(1.0-d.y);
}

void main(){
  float t = u_time * 0.4;
  float n = noise3(position * 0.8 + t) * 0.45;
  v_noise = n;

  vec3 displaced = position + normal * n;
  v_pos    = displaced;
  v_normal = normalMatrix * normal;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}
`;

const FRAG = /* glsl */ `
uniform float u_time;
varying vec3  v_pos;
varying vec3  v_normal;
varying float v_noise;

void main(){
  /* gradient emerald → cyan based on y position + noise */
  vec3 emerald = vec3(0.063, 0.725, 0.506);
  vec3 cyan    = vec3(0.055, 0.647, 0.914);
  float t = smoothstep(-1.8, 1.8, v_pos.y + v_noise * 2.0);
  vec3 col = mix(emerald, cyan, t);

  /* fresnel rim glow */
  vec3 viewDir = normalize(cameraPosition - v_pos);
  float fresnel = pow(1.0 - max(dot(normalize(v_normal), viewDir), 0.0), 3.0);
  col += fresnel * 0.6;

  /* subtle pulsing alpha */
  float alpha = 0.12 + fresnel * 0.35 + v_noise * 0.08;

  gl_FragColor = vec4(col, alpha);
}
`;

function MorphingSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);

  const shaderMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: { u_time: { value: 0 } },
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  const wireMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: new THREE.Color("#10B981"),
        transparent: true,
        opacity: 0.08,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  const geo = useMemo(() => new THREE.IcosahedronGeometry(2.2, 4), []);
  const wireGeo = useMemo(() => new THREE.WireframeGeometry(geo), [geo]);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    shaderMat.uniforms.u_time.value = t;

    if (meshRef.current) {
      /* smooth mouse-follow rotation */
      meshRef.current.rotation.y +=
        (pointer.x * 0.4 - meshRef.current.rotation.y) * 0.02;
      meshRef.current.rotation.x +=
        (-pointer.y * 0.3 - meshRef.current.rotation.x) * 0.02;
      /* slow auto-rotation */
      meshRef.current.rotation.z += 0.001;
    }
    if (wireRef.current) {
      wireRef.current.rotation.copy(meshRef.current!.rotation);
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
      <mesh ref={meshRef} material={shaderMat} geometry={geo} />
      <lineSegments ref={wireRef} geometry={wireGeo} material={wireMat} />
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 3, 5]} intensity={0.6} color="#10B981" />
      <pointLight position={[-5, -2, 3]} intensity={0.4} color="#0EA5E9" />
      <MorphingSphere />
    </>
  );
}

export default function HeroMesh() {
  return (
    <div className="absolute inset-0 z-0 opacity-40">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
