"use client";

import { useRef, useEffect, useCallback } from "react";

export default function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const animRef = useRef<number>(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current.x = (e.clientX - rect.left) / rect.width;
    mouseRef.current.y = (e.clientY - rect.top) / rect.height;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * 0.5;
      canvas.height = canvas.offsetHeight * 0.5;
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);

    function draw() {
      if (!ctx || !canvas) return;
      const w = canvas.width;
      const h = canvas.height;
      const time = Date.now() * 0.001;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      ctx.clearRect(0, 0, w, h);

      const blobs = [
        {
          x: w * (0.3 + Math.sin(time * 0.3) * 0.1 + mx * 0.15),
          y: h * (0.4 + Math.cos(time * 0.4) * 0.1 + my * 0.1),
          r: w * 0.35,
          color: "rgba(16, 185, 129, 0.12)",
        },
        {
          x: w * (0.7 + Math.cos(time * 0.5) * 0.1 - mx * 0.1),
          y: h * (0.5 + Math.sin(time * 0.3) * 0.15),
          r: w * 0.3,
          color: "rgba(14, 165, 233, 0.1)",
        },
        {
          x: w * (0.5 + Math.sin(time * 0.7) * 0.15),
          y: h * (0.6 + Math.cos(time * 0.6) * 0.1 - my * 0.1),
          r: w * 0.25,
          color: "rgba(139, 92, 246, 0.08)",
        },
      ];

      for (const blob of blobs) {
        const gradient = ctx.createRadialGradient(
          blob.x,
          blob.y,
          0,
          blob.x,
          blob.y,
          blob.r
        );
        gradient.addColorStop(0, blob.color);
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      }

      animRef.current = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [handleMouseMove]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ filter: "blur(40px)" }}
    />
  );
}
