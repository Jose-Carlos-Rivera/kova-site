"use client";

import {
  MessageCircle,
  Clock,
  BarChart3,
  Kanban,
  FileText,
  Users,
} from "lucide-react";
import { useStaggerReveal, useReveal } from "@/hooks/useScrollReveal";

const cards = [
  {
    icon: MessageCircle,
    emoji: "\u{1F4AC}",
    animation: "kova-shake",
    problem: "Leads llegan por WhatsApp y se pierden en el chat",
    solution: "IA que responde, cualifica y agenda citas 24/7",
  },
  {
    icon: Clock,
    emoji: "\u26A1",
    animation: "kova-pulse-icon",
    problem: "78% de compradores eligen al agente que responde primero",
    solution: "Respuesta autom\u00E1tica en <1 min por WhatsApp",
  },
  {
    icon: BarChart3,
    emoji: "\u{1F4CA}",
    animation: "kova-bounce",
    problem: "Datos dispersos en Excel, WhatsApp, email y libreta",
    solution: "Dashboard unificado con vista 360\u00B0 de cada operaci\u00F3n",
  },
  {
    icon: Kanban,
    emoji: "\u{1F4CB}",
    animation: "kova-wobble",
    problem: "Pipeline en papel o en la cabeza del agente",
    solution: "Pipeline inteligente con alertas de SLA y auto-avance",
  },
  {
    icon: FileText,
    emoji: "\u{1F4C1}",
    animation: "kova-float",
    problem: "Documentos perdidos entre emails y carpetas",
    solution: "Docs OS: repositorio con checklists y alertas de riesgo",
  },
  {
    icon: Users,
    emoji: "\u{1F440}",
    animation: "kova-peek",
    problem: "El director no sabe qu\u00E9 hace su equipo",
    solution: "M\u00E9tricas en tiempo real, reportes autom\u00E1ticos, IA insights",
  },
];

const animationStyles = `
@keyframes kova-shake {
  0%, 100% { transform: translateX(0); }
  15% { transform: translateX(-4px) rotate(-5deg); }
  30% { transform: translateX(4px) rotate(5deg); }
  45% { transform: translateX(-3px) rotate(-3deg); }
  60% { transform: translateX(3px) rotate(3deg); }
  75% { transform: translateX(-1px) rotate(-1deg); }
}
@keyframes kova-pulse-icon {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.3); }
}
@keyframes kova-bounce {
  0%, 100% { transform: translateY(0); }
  25% { transform: translateY(-6px); }
  50% { transform: translateY(0); }
  75% { transform: translateY(-3px); }
}
@keyframes kova-wobble {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-8deg); }
  50% { transform: rotate(8deg); }
  75% { transform: rotate(-4deg); }
}
@keyframes kova-float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  33% { transform: translateY(-5px) rotate(2deg); }
  66% { transform: translateY(-2px) rotate(-1deg); }
}
@keyframes kova-peek {
  0%, 100% { transform: scale(1) translateY(0); }
  20% { transform: scale(1.1) translateY(-3px); }
  40% { transform: scale(1) translateY(0); }
  60% { transform: scale(0.95) translateY(1px); }
  80% { transform: scale(1) translateY(0); }
}
.kova-animated-emoji {
  display: inline-block;
  animation-duration: 2.5s;
  animation-iteration-count: infinite;
  animation-timing-function: ease-in-out;
}
.group:hover .kova-animated-emoji {
  animation-duration: 1s;
}
`;

export default function ProblemSolution() {
  const headingRef = useReveal<HTMLDivElement>();
  const gridRef = useStaggerReveal<HTMLDivElement>(":scope > div", {
    stagger: 0.08,
    y: 40,
  });

  return (
    <section id="problems" className="section relative">
      <style dangerouslySetInnerHTML={{ __html: animationStyles }} />
      <div className="absolute inset-0 bg-dot-pattern opacity-50" />
      <div className="container-kova relative z-10">
        <div ref={headingRef} className="text-center mb-16">
          <h2
            className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold tracking-tight mb-4"
            style={{ fontFamily: "var(--font-urbanist)" }}
          >
            Deja de perder leads.{" "}
            <span className="text-gradient">Empieza a cerrar.</span>
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto">
            Los agentes inmobiliarios pierden hasta el 40% de sus leads por
            falta de velocidad y organizaci&oacute;n. KOVA lo resuelve.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {cards.map((card, i) => (
            <div
              key={i}
              className="group card-hover rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 hover:border-[var(--border-accent)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(16,185,129,0.12)]"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="icon-pulse w-10 h-10 rounded-[var(--radius-sm)] bg-[rgba(16,185,129,0.1)] flex items-center justify-center group-hover:bg-[rgba(16,185,129,0.15)] transition-colors">
                  <card.icon size={20} className="text-[var(--accent-emerald)]" />
                </div>
                <span
                  className="kova-animated-emoji text-2xl"
                  style={{ animationName: card.animation }}
                >
                  {card.emoji}
                </span>
              </div>
              <p
                className="text-sm text-[var(--text-muted)] mb-3"
                style={{
                  textDecoration: "line-through",
                  textDecorationColor: "#EF4444",
                  textDecorationThickness: "3px",
                  opacity: 0.5,
                }}
              >
                {card.problem}
              </p>
              <p className="text-base text-[var(--text-primary)] font-medium">
                {card.solution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
