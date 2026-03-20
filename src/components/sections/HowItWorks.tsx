"use client";

import { useRef, useEffect, useState } from "react";
import { Smartphone, Bot, TrendingUp } from "lucide-react";
import { useStaggerReveal, useReveal } from "@/hooks/useScrollReveal";

const steps = [
  {
    num: "01",
    icon: Smartphone,
    title: "Conecta tu WhatsApp",
    desc: "Vincula tu n\u00FAmero de WhatsApp Business en 2 minutos. Sin c\u00F3digo, sin complicaciones.",
  },
  {
    num: "02",
    icon: Bot,
    title: "La IA trabaja por ti",
    desc: "KOVA responde a tus leads, los cualifica con preguntas inteligentes y agenda citas autom\u00E1ticamente.",
  },
  {
    num: "03",
    icon: TrendingUp,
    title: "Cierra m\u00E1s operaciones",
    desc: "Visualiza tu pipeline, recibe alertas de seguimiento y cierra deals m\u00E1s r\u00E1pido que nunca.",
  },
];

const howStyles = `
@keyframes kova-ring-pulse {
  0% { transform: scale(1); opacity: 0.6; }
  50% { transform: scale(1.5); opacity: 0; }
  100% { transform: scale(1); opacity: 0; }
}
@keyframes kova-ring-pulse-delay {
  0%, 33% { transform: scale(1); opacity: 0; }
  34% { transform: scale(1); opacity: 0.4; }
  67% { transform: scale(1.5); opacity: 0; }
  100% { transform: scale(1); opacity: 0; }
}
@keyframes kova-particle-float-1 {
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
  25% { transform: translate(12px, -18px) scale(1.2); opacity: 0.6; }
  50% { transform: translate(-8px, -28px) scale(0.8); opacity: 0.4; }
  75% { transform: translate(15px, -12px) scale(1.1); opacity: 0.5; }
}
@keyframes kova-particle-float-2 {
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.2; }
  25% { transform: translate(-15px, -10px) scale(0.9); opacity: 0.5; }
  50% { transform: translate(10px, -22px) scale(1.3); opacity: 0.3; }
  75% { transform: translate(-12px, -16px) scale(0.7); opacity: 0.6; }
}
@keyframes kova-particle-float-3 {
  0%, 100% { transform: translate(0, 0) scale(0.8); opacity: 0.4; }
  33% { transform: translate(18px, -14px) scale(1.1); opacity: 0.2; }
  66% { transform: translate(-6px, -24px) scale(0.9); opacity: 0.5; }
}
@keyframes kova-step-in {
  from { opacity: 0; transform: translateY(30px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes kova-path-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
.kova-step-reveal {
  opacity: 0;
}
.kova-step-reveal.kova-visible {
  animation: kova-step-in 0.7s ease-out forwards;
}
.kova-step-reveal.kova-visible:nth-child(1) { animation-delay: 0s; }
.kova-step-reveal.kova-visible:nth-child(2) { animation-delay: 0.25s; }
.kova-step-reveal.kova-visible:nth-child(3) { animation-delay: 0.5s; }
`;

function FloatingParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div
        className="absolute w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)]"
        style={{
          top: "10%",
          left: "20%",
          animation: "kova-particle-float-1 4s ease-in-out infinite",
        }}
      />
      <div
        className="absolute w-1 h-1 rounded-full bg-[var(--accent-emerald)]"
        style={{
          top: "25%",
          right: "15%",
          animation: "kova-particle-float-2 5s ease-in-out infinite 0.5s",
        }}
      />
      <div
        className="absolute w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)]"
        style={{
          bottom: "20%",
          left: "30%",
          animation: "kova-particle-float-3 3.5s ease-in-out infinite 1s",
        }}
      />
      <div
        className="absolute w-1 h-1 rounded-full bg-[var(--accent-cyan,var(--accent-emerald))]"
        style={{
          top: "15%",
          right: "30%",
          animation: "kova-particle-float-1 4.5s ease-in-out infinite 1.5s",
        }}
      />
      <div
        className="absolute w-[3px] h-[3px] rounded-full bg-[var(--accent-emerald)]"
        style={{
          bottom: "30%",
          right: "25%",
          animation: "kova-particle-float-2 3.8s ease-in-out infinite 0.8s",
        }}
      />
    </div>
  );
}

export default function HowItWorks() {
  const headingRef = useReveal<HTMLDivElement>();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section">
      <style dangerouslySetInnerHTML={{ __html: howStyles }} />
      <div className="container-kova">
        <div ref={headingRef} className="text-center mb-16">
          <h2
            className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold tracking-tight mb-4"
            style={{ fontFamily: "var(--font-urbanist)" }}
          >
            Empieza en{" "}
            <span className="text-gradient">3 pasos</span>
          </h2>
        </div>

        <div
          ref={sectionRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
        >
          {/* Animated connecting path (desktop) */}
          <svg
            className="hidden md:block absolute top-16 left-0 w-full h-2 z-0 overflow-visible"
            viewBox="0 0 1200 20"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="kova-path-gradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent-emerald)" stopOpacity="0" />
                <stop offset="20%" stopColor="var(--accent-emerald)" stopOpacity="0.5" />
                <stop offset="50%" stopColor="var(--accent-emerald)" stopOpacity="0.8" />
                <stop offset="80%" stopColor="var(--accent-emerald)" stopOpacity="0.5" />
                <stop offset="100%" stopColor="var(--accent-emerald)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line
              x1="200"
              y1="10"
              x2="1000"
              y2="10"
              stroke="url(#kova-path-gradient)"
              strokeWidth="2"
              strokeDasharray="8 4"
              style={{
                opacity: visible ? 1 : 0,
                transition: "opacity 1s ease-out 0.3s",
              }}
            />
            {/* Animated dots along the path */}
            {visible && (
              <>
                <circle cx="400" cy="10" r="3" fill="var(--accent-emerald)" opacity="0.6">
                  <animate attributeName="opacity" values="0.2;0.8;0.2" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="600" cy="10" r="3" fill="var(--accent-emerald)" opacity="0.6">
                  <animate attributeName="opacity" values="0.2;0.8;0.2" dur="2s" begin="0.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="800" cy="10" r="3" fill="var(--accent-emerald)" opacity="0.6">
                  <animate attributeName="opacity" values="0.2;0.8;0.2" dur="2s" begin="1s" repeatCount="indefinite" />
                </circle>
              </>
            )}
          </svg>

          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`kova-step-reveal text-center relative ${visible ? "kova-visible" : ""}`}
            >
              <FloatingParticles />
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border-2 border-[var(--accent-emerald)] bg-[rgba(16,185,129,0.08)] mb-6 relative z-10">
                <step.icon size={24} className="text-[var(--accent-emerald)]" />
                {/* Pulsing ring 1 */}
                <span
                  className="absolute inset-0 rounded-full border-2 border-[var(--accent-emerald)]"
                  style={{
                    animation: "kova-ring-pulse 2.5s ease-out infinite",
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
                {/* Pulsing ring 2 */}
                <span
                  className="absolute inset-0 rounded-full border border-[var(--accent-emerald)]"
                  style={{
                    animation: "kova-ring-pulse 2.5s ease-out infinite",
                    animationDelay: `${i * 0.3 + 0.8}s`,
                  }}
                />
              </div>
              <p
                className="text-5xl font-extrabold text-[var(--text-muted)] opacity-20 mb-3"
                style={{ fontFamily: "var(--font-urbanist)" }}
              >
                {step.num}
              </p>
              <h3
                className="text-xl font-bold mb-3"
                style={{ fontFamily: "var(--font-urbanist)" }}
              >
                {step.title}
              </h3>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-xs mx-auto">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
