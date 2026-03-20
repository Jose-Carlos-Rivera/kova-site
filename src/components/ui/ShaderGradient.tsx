"use client";

import { useEffect, useRef } from "react";

/* ------------------------------------------------------------------ */
/*  Full-page animated gradient (WebGL)                                */
/*  Two colours: emerald (#10B981) ↔ cyan (#0EA5E9)                    */
/*  – Organic noise flow (time-based)                                  */
/*  – Mouse "paint" influence                                          */
/*  – Very subtle against dark bg (#0D0D12)                            */
/* ------------------------------------------------------------------ */

const VERT = /* glsl */ `
attribute vec2 a_position;
void main(){ gl_Position = vec4(a_position,0.0,1.0); }
`;

const FRAG = /* glsl */ `
precision highp float;

uniform vec2  u_res;
uniform float u_time;
uniform vec2  u_mouse;      // px, bottom-left origin
uniform float u_mouseIn;    // 0→1 strength
uniform float u_light;      // 0 = dark, 1 = light

/* ---- simplex 2-D noise (Ashima Arts) ---- */
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec2 mod289(vec2 x){return x-floor(x*(1.0/289.0))*289.0;}
vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}

float snoise(vec2 v){
  const vec4 C=vec4(0.211324865405187,0.366025403784439,
                    -0.577350269189626,0.024390243902439);
  vec2 i=floor(v+dot(v,C.yy));
  vec2 x0=v-i+dot(i,C.xx);
  vec2 i1=(x0.x>x0.y)?vec2(1.0,0.0):vec2(0.0,1.0);
  vec4 x12=x0.xyxy+C.xxzz; x12.xy-=i1;
  i=mod289(i);
  vec3 p=permute(permute(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));
  vec3 m=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);
  m=m*m; m=m*m;
  vec3 x=2.0*fract(p*C.www)-1.0;
  vec3 h=abs(x)-0.5;
  vec3 ox=floor(x+0.5);
  vec3 a0=x-ox;
  m*=1.79284291400159-0.85373472095314*(a0*a0+h*h);
  vec3 g; g.x=a0.x*x0.x+h.x*x0.y; g.yz=a0.yz*x12.xz+h.yz*x12.yw;
  return 130.0*dot(m,g);
}

float fbm(vec2 p){
  float v=0.0, a=0.5;
  for(int i=0;i<5;i++){ v+=a*snoise(p); p*=2.0; a*=0.5; }
  return v;
}

void main(){
  vec2 uv=gl_FragCoord.xy/u_res;
  float asp=u_res.x/u_res.y;
  vec2 p=vec2(uv.x*asp, uv.y);

  float t=u_time*0.12;

  /* multi-octave noise for organic flow */
  float n1=fbm(p*1.4 + vec2(t, t*0.7));
  float n2=fbm(p*2.2 + vec2(-t*0.6, t*0.35)+100.0);
  float n3=fbm(p*0.7 + vec2(t*0.25,-t*0.45)+200.0);

  float blend=(n1 + n2*0.5 + n3*0.3)*0.55 + 0.5;
  blend=smoothstep(0.15,0.85,blend);

  /* mouse influence — brighter "spotlight" */
  vec2 mUV=u_mouse/u_res;
  mUV.y=1.0-mUV.y;
  float mDist=distance(uv,mUV);
  float mFx=smoothstep(0.45,0.0,mDist)*u_mouseIn;
  blend=mix(blend, 1.0-blend, mFx*0.6);

  /* colours */
  vec3 emerald=vec3(0.063,0.725,0.506);
  vec3 cyan   =vec3(0.055,0.647,0.914);
  vec3 deepDark =vec3(0.051,0.051,0.071);
  vec3 deepLight=vec3(1.0,1.0,1.0);
  vec3 deep=mix(deepDark,deepLight,u_light);

  vec3 col=mix(emerald,cyan,blend);

  /* keep very subtle */
  float intensity=mix(0.10, 0.08, u_light) + mFx*0.12;
  col=mix(deep,col,intensity);

  /* vignette */
  float vig=1.0-smoothstep(0.25,1.3,length(uv-0.5)*1.6);
  col*=0.85+0.15*vig;

  gl_FragColor=vec4(col,1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn("Shader compile:", gl.getShaderInfoLog(s));
  }
  return s;
}

export default function ShaderGradient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0, strength: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;

    const gl = cvs.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    /* fullscreen quad */
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    /* uniforms */
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uMouseIn = gl.getUniformLocation(prog, "u_mouseIn");
    const uLight = gl.getUniformLocation(prog, "u_light");

    /* resize */
    function resize() {
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      cvs!.width = window.innerWidth * dpr;
      cvs!.height = window.innerHeight * dpr;
      gl!.viewport(0, 0, cvs!.width, cvs!.height);
    }
    resize();
    window.addEventListener("resize", resize);

    /* mouse */
    function onMove(e: MouseEvent) {
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      mouse.current.x = e.clientX * dpr;
      mouse.current.y = e.clientY * dpr;
      mouse.current.strength = 1;
    }
    window.addEventListener("mousemove", onMove);

    /* render */
    const t0 = performance.now();
    function frame() {
      const t = (performance.now() - t0) / 1000;
      mouse.current.strength *= 0.993;

      const isLight = document.documentElement.classList.contains("light") ? 1.0 : 0.0;
      gl!.uniform2f(uRes, cvs!.width, cvs!.height);
      gl!.uniform1f(uTime, t);
      gl!.uniform2f(uMouse, mouse.current.x, mouse.current.y);
      gl!.uniform1f(uMouseIn, mouse.current.strength);
      gl!.uniform1f(uLight, isLight);

      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
      raf.current = requestAnimationFrame(frame);
    }
    frame();

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      aria-hidden
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}
