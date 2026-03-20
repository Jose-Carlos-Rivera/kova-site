"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useStaggerReveal, useReveal } from "@/hooks/useScrollReveal";

const plans = [
  {
    name: "Free",
    price: { monthly: 0, yearly: 0 },
    desc: "Para probar KOVA sin compromiso",
    features: [
      "1 usuario",
      "10 propiedades",
      "50 leads",
      "Dashboard básico",
      "Soporte por email",
    ],
    cta: "Empieza Gratis",
    highlighted: false,
  },
  {
    name: "Pro",
    price: { monthly: 29, yearly: 23 },
    desc: "Para el agente independiente que quiere escalar",
    features: [
      "1-2 usuarios",
      "Propiedades ilimitadas",
      "Leads ilimitados",
      "WhatsApp integrado",
      "500 mensajes IA/mes",
      "Pipeline completo",
      "Reportes avanzados",
    ],
    cta: "Empezar Prueba",
    highlighted: true,
    badge: "Más Popular",
  },
  {
    name: "Team",
    price: { monthly: 79, yearly: 63 },
    desc: "Para agencias de 2-10 personas",
    features: [
      "5 usuarios",
      "Todo lo de Pro",
      "2,000 mensajes IA/mes",
      "Reportes por agente",
      "Roles y permisos",
      "Soporte prioritario",
    ],
    cta: "Empezar Prueba",
    highlighted: false,
  },
  {
    name: "Business",
    price: { monthly: 199, yearly: 159 },
    desc: "Para agencias medianas que necesitan el poder completo",
    features: [
      "15 usuarios",
      "Todo lo de Team",
      "10,000 mensajes IA/mes",
      "Multi-agent AI workflows",
      "Docs OS completo",
      "API access",
      "Onboarding dedicado",
    ],
    cta: "Contactar Ventas",
    highlighted: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const headingRef = useReveal<HTMLDivElement>();
  const gridRef = useStaggerReveal<HTMLDivElement>(":scope > div", {
    stagger: 0.1,
    y: 40,
    duration: 0.7,
  });

  return (
    <section id="pricing" className="section">
      <div className="container-kova">
        <div ref={headingRef} className="text-center mb-12">
          <h2
            className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold tracking-tight mb-4"
            style={{ fontFamily: "var(--font-urbanist)" }}
          >
            Planes para cada{" "}
            <span className="text-gradient">etapa de tu negocio</span>
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto mb-8">
            Empieza gratis. Escala cuando lo necesites.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <button
              onClick={() => setYearly(false)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !yearly
                  ? "bg-[var(--accent-emerald)] text-white"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              Mensual
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                yearly
                  ? "bg-[var(--accent-emerald)] text-white"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              Anual
              <span className="ml-1.5 text-xs opacity-80">-20%</span>
            </button>
          </div>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`card-hover rounded-[var(--radius-xl)] p-6 flex flex-col ${
                plan.highlighted
                  ? "border-2 border-[var(--accent-emerald)] bg-[var(--bg-surface)] relative shadow-[0_0_40px_-10px_rgba(16,185,129,0.15)]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[var(--accent-emerald)] text-white text-xs font-semibold">
                  {plan.badge}
                </span>
              )}

              <h3
                className="text-lg font-bold mb-1"
                style={{ fontFamily: "var(--font-urbanist)" }}
              >
                {plan.name}
              </h3>
              <p className="text-sm text-[var(--text-muted)] mb-4">
                {plan.desc}
              </p>

              <div className="mb-6">
                <span
                  className="text-4xl font-extrabold"
                  style={{ fontFamily: "var(--font-urbanist)" }}
                >
                  ${yearly ? plan.price.yearly : plan.price.monthly}
                </span>
                {plan.price.monthly > 0 && (
                  <span className="text-sm text-[var(--text-muted)] ml-1">
                    USD/mes
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <Check
                      size={16}
                      className="text-[var(--accent-emerald)] mt-0.5 flex-shrink-0"
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={`btn-spring w-full py-3 rounded-full text-sm font-semibold ${
                  plan.highlighted
                    ? "bg-[var(--accent-emerald)] text-white hover:bg-[var(--accent-emerald-hover)]"
                    : "border border-[var(--border-default)] text-[var(--text-primary)] hover:border-[var(--text-secondary)]"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
