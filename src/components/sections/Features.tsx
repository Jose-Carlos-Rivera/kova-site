"use client";

import { useRef, useEffect, useState } from "react";
import {
  Target,
  MessageSquare,
  GitBranch,
  FileCheck,
  TrendingUp,
  Mic,
} from "lucide-react";
import { useStaggerReveal, useReveal } from "@/hooks/useScrollReveal";

const modules = [
  {
    icon: Target,
    title: "Lead OS",
    headline: "Captura, cualifica y agenda sin mover un dedo",
    features: [
      "AI lead scoring autom\u00E1tico",
      "Auto-respuesta WhatsApp 24/7",
      "Routing inteligente por zona",
      "Agenda autom\u00E1tica de citas",
    ],
    color: "var(--accent-emerald)",
  },
  {
    icon: MessageSquare,
    title: "Unified Comms",
    headline: "Todas tus conversaciones en un solo lugar",
    features: [
      "Inbox unificado: WhatsApp + Email + SMS",
      "Respuestas sugeridas por IA",
      "Cadencias autom\u00E1ticas",
      "Detecci\u00F3n de emociones",
    ],
    color: "var(--accent-cyan)",
  },
  {
    icon: GitBranch,
    title: "Deal OS",
    headline: "Pipeline visual que se mueve solo",
    features: [
      "Kanban drag-and-drop",
      "Auto-avance de etapas",
      "Alertas de SLA",
      "Coordinaci\u00F3n con terceros",
    ],
    color: "var(--accent-violet)",
  },
  {
    icon: FileCheck,
    title: "Docs OS",
    headline: "Nunca m\u00E1s pierdas un documento",
    features: [
      "Repositorio centralizado",
      "Checklists por tipo de operaci\u00F3n",
      "Alertas de docs faltantes",
      "Lectura autom\u00E1tica con IA",
    ],
    color: "var(--accent-gold)",
  },
  {
    icon: TrendingUp,
    title: "Management OS",
    headline: "M\u00E9tricas que tu equipo no puede esconder",
    features: [
      "Dashboard ejecutivo en tiempo real",
      "Insights generados por IA",
      "Reportes autom\u00E1ticos semanales",
      "Performance por agente",
    ],
    color: "var(--accent-emerald)",
  },
  {
    icon: Mic,
    title: "Voice AI",
    headline: "Tu asistente que habla por ti",
    features: [
      "Llamadas con voz IA",
      "Transcripci\u00F3n autom\u00E1tica",
      "An\u00E1lisis de sentimiento",
      "Follow-up autom\u00E1tico post-llamada",
    ],
    color: "var(--accent-cyan)",
  },
];

const featureStyles = `
@keyframes kova-icon-spring {
  0% { transform: scale(1) rotate(0deg); }
  20% { transform: scale(1.3) rotate(-5deg); }
  40% { transform: scale(0.9) rotate(3deg); }
  60% { transform: scale(1.1) rotate(-2deg); }
  80% { transform: scale(0.97) rotate(1deg); }
  100% { transform: scale(1) rotate(0deg); }
}
@keyframes kova-shimmer {
  0% { transform: translateX(-100%) skewX(-15deg); }
  100% { transform: translateX(200%) skewX(-15deg); }
}
@keyframes kova-live-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.7); }
}
@keyframes kova-bullet-in {
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
}
.kova-feature-card:hover .kova-feature-icon {
  animation: kova-icon-spring 0.6s ease-out forwards;
}
.kova-feature-card::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent);
  transform: translateX(-100%) skewX(-15deg);
  transition: none;
  pointer-events: none;
}
.kova-feature-card:hover::after {
  animation: kova-shimmer 0.8s ease-out forwards;
}
.kova-live-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  animation: kova-live-pulse 1.5s ease-in-out infinite;
  margin-left: 6px;
  vertical-align: middle;
}
.kova-feature-card.kova-in-view .kova-bullet-item {
  animation: kova-bullet-in 0.4s ease-out forwards;
  opacity: 0;
}
.kova-feature-card.kova-in-view .kova-bullet-item:nth-child(1) { animation-delay: 0.1s; }
.kova-feature-card.kova-in-view .kova-bullet-item:nth-child(2) { animation-delay: 0.2s; }
.kova-feature-card.kova-in-view .kova-bullet-item:nth-child(3) { animation-delay: 0.3s; }
.kova-feature-card.kova-in-view .kova-bullet-item:nth-child(4) { animation-delay: 0.4s; }
`;

function FeatureCard({ mod }: { mod: (typeof modules)[number] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`kova-feature-card group card-hover rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 hover:border-[var(--border-default)] relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(16,185,129,0.08)] ${inView ? "kova-in-view" : ""}`}
    >
      <div
        className="kova-feature-icon w-11 h-11 rounded-[var(--radius-md)] flex items-center justify-center mb-5"
        style={{ background: `${mod.color}15` }}
      >
        <mod.icon size={22} style={{ color: mod.color }} />
      </div>
      <p
        className="text-xs font-semibold uppercase tracking-wider mb-2 flex items-center"
        style={{ color: mod.color }}
      >
        {mod.title}
        <span className="kova-live-dot" style={{ background: mod.color }} />
      </p>
      <h3
        className="text-lg font-bold mb-4"
        style={{ fontFamily: "var(--font-urbanist)" }}
      >
        {mod.headline}
      </h3>
      <ul className="space-y-2.5">
        {mod.features.map((f) => (
          <li
            key={f}
            className="kova-bullet-item flex items-start gap-2 text-sm text-[var(--text-secondary)]"
          >
            <span
              className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: mod.color }}
            />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Features() {
  const headingRef = useReveal<HTMLDivElement>();
  const gridRef = useStaggerReveal<HTMLDivElement>(":scope > div", {
    stagger: 0.1,
    y: 50,
    duration: 0.8,
  });

  return (
    <section id="features" className="section">
      <style dangerouslySetInnerHTML={{ __html: featureStyles }} />
      <div className="container-kova">
        <div ref={headingRef} className="text-center mb-16">
          <h2
            className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold tracking-tight mb-4"
            style={{ fontFamily: "var(--font-urbanist)" }}
          >
            6 m&oacute;dulos.{" "}
            <span className="text-gradient">Una sola plataforma.</span>
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto">
            Todo lo que tu agencia necesita para operar, automatizar y escalar.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {modules.map((mod) => (
            <FeatureCard key={mod.title} mod={mod} />
          ))}
        </div>
      </div>
    </section>
  );
}
