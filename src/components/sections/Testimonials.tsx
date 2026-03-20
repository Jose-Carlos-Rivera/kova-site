"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useStaggerReveal, useReveal } from "@/hooks/useScrollReveal";

/* ─── Animated counter hook ─── */
function useCountUp(
  target: number,
  suffix: string,
  duration = 2000,
  startOnView = true,
) {
  const [display, setDisplay] = useState(`0${suffix}`);
  const ref = useRef<HTMLParagraphElement>(null);
  const started = useRef(false);

  const animate = useCallback(() => {
    if (started.current) return;
    started.current = true;
    const t0 = performance.now();
    function step() {
      const elapsed = performance.now() - t0;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setDisplay(`${current}${suffix}`);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [target, suffix, duration]);

  useEffect(() => {
    if (!startOnView || !ref.current) return;
    const el = ref.current;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate();
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [animate, startOnView]);

  return { display, ref };
}

/* ─── Metrics data ─── */
const metrics = [
  {
    numericValue: 78,
    suffix: "%",
    label: "más ventas",
    desc: "Los agentes que responden en menos de 1 minuto cierran 78% más operaciones.",
    source: "Harvard Business Review",
  },
  {
    numericValue: 3,
    suffix: "x",
    label: "más rápido",
    desc: "Tiempo promedio de respuesta a leads con KOVA vs. respuesta manual.",
    source: "Benchmark interno",
  },
  {
    numericValue: 40,
    suffix: "%",
    label: "leads recuperados",
    desc: "Porcentaje de leads que se pierden sin un CRM dedicado con automatización.",
    source: "NAR Research",
  },
  {
    numericValue: 2,
    suffix: " min",
    label: "configuración",
    desc: "Tiempo promedio para conectar WhatsApp Business y empezar a recibir leads.",
    source: "KOVA onboarding",
  },
];

const testimonials = [
  {
    quote:
      "Desde que uso la IA de KOVA, respondo 3x más rápido y ningún lead se me escapa. Mi pipeline nunca estuvo tan ordenado.",
    name: "María González",
    title: "Agente Independiente, CDMX",
    initials: "MG",
  },
  {
    quote:
      "Por fin tengo visibilidad de lo que hace cada agente de mi equipo. Los reportes automáticos me ahorran horas cada semana.",
    name: "Carlos Ramírez",
    title: "Director Comercial, RE/MAX Polanco",
    initials: "CR",
  },
  {
    quote:
      "La integración con WhatsApp fue lo que me convenció. Todo llega a un solo lugar y la IA ya tiene las respuestas listas.",
    name: "Ana Lara",
    title: "Broker, Century 21 Condesa",
    initials: "AL",
  },
  {
    quote:
      "KOVA me ayudó a organizar todas mis propiedades y leads en un solo lugar. Ya no pierdo tiempo buscando información.",
    name: "Roberto Méndez",
    title: "Agente Senior, Coldwell Banker Reforma",
    initials: "RM",
  },
  {
    quote:
      "El dashboard es increíble. Veo exactamente cuántas operaciones tiene cada agente y dónde están los cuellos de botella.",
    name: "Patricia Vega",
    title: "Directora, Quality Inmobiliaria CDMX",
    initials: "PV",
  },
  {
    quote:
      "Antes perdía leads por no responder a tiempo. Con la IA de KOVA, los leads se atienden en segundos.",
    name: "Fernando Torres",
    title: "Broker, KW México",
    initials: "FT",
  },
  {
    quote:
      "La automatización de citas me ahorra al menos 2 horas al día. KOVA entiende el negocio inmobiliario.",
    name: "Lucía Martínez",
    title: "Agente, Century 21 Santa Fe",
    initials: "LM",
  },
  {
    quote:
      "Migrar desde EasyBroker fue facilísimo. En 15 minutos ya tenía todo funcionando.",
    name: "Diego Herrera",
    title: "Co-Founder, Rayo Vende",
    initials: "DH",
  },
];

/* ─── Individual metric card with animated number ─── */
function MetricCard({
  m,
}: {
  m: (typeof metrics)[0];
}) {
  const { display, ref } = useCountUp(m.numericValue, m.suffix, 2000);

  return (
    <div className="card-hover text-center rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
      <p
        ref={ref}
        className="text-4xl lg:text-5xl font-extrabold text-gradient mb-2"
        style={{ fontFamily: "var(--font-urbanist)" }}
      >
        {display}
      </p>
      <p className="text-sm font-semibold mb-2">{m.label}</p>
      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
        {m.desc}
      </p>
    </div>
  );
}

/* ─── Main component ─── */
export default function Testimonials() {
  const headingRef = useReveal<HTMLDivElement>();
  const metricsRef = useStaggerReveal<HTMLDivElement>(":scope > div", {
    stagger: 0.1,
    y: 30,
  });
  return (
    <section className="section">
      <div className="container-kova">
        <div ref={headingRef} className="text-center mb-16">
          <h2
            className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold tracking-tight mb-4"
            style={{ fontFamily: "var(--font-urbanist)" }}
          >
            Los números{" "}
            <span className="text-gradient">hablan solos</span>
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto">
            Impacto real en agentes que adoptan respuesta automática e
            inteligencia artificial.
          </p>
        </div>

        {/* Metrics grid — animated counters */}
        <div
          ref={metricsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-20"
        >
          {metrics.map((m) => (
            <MetricCard key={m.label} m={m} />
          ))}
        </div>

        {/* Testimonials header */}
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-emerald)] mb-2">
            Beta testers
          </p>
          <h3
            className="text-2xl font-bold"
            style={{ fontFamily: "var(--font-urbanist)" }}
          >
            Lo que dicen nuestros primeros usuarios
          </h3>
        </div>
      </div>

      {/* Testimonials marquee — full width */}
      <div className="relative overflow-hidden">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10" />

        <div className="flex animate-marquee" style={{ animationDuration: "60s" }}>
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={`${t.initials}-${i}`}
              className="flex-shrink-0 w-[320px] mx-3 rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4 italic line-clamp-4">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--accent-emerald)] to-[var(--accent-cyan)] flex items-center justify-center text-[10px] font-bold text-white">
                  {t.initials}
                </div>
                <div>
                  <p className="text-xs font-medium">{t.name}</p>
                  <p className="text-[10px] text-[var(--text-muted)]">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
