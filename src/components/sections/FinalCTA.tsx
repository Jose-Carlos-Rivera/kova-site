"use client";

import { lazy, Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { useStaggerReveal } from "@/hooks/useScrollReveal";

const AuroraBackground = lazy(() => import("@/components/ui/AuroraBackground"));

export default function FinalCTA() {
  const contentRef = useStaggerReveal<HTMLDivElement>(":scope > *", {
    stagger: 0.12,
    y: 25,
    duration: 0.7,
  });

  return (
    <section id="cta" className="section relative overflow-hidden">
      {/* Aurora animated background */}
      <Suspense fallback={null}>
        <AuroraBackground />
      </Suspense>
      {/* Static gradient fallback (behind aurora) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-20 blur-[120px] rounded-full bg-gradient-to-br from-[var(--accent-emerald)] via-[var(--accent-cyan)] to-[var(--accent-violet)]" />
      </div>

      <div ref={contentRef} className="container-kova relative z-10 text-center">
        <h2
          className="text-[clamp(2rem,5vw,4rem)] font-extrabold tracking-tight mb-6"
          style={{ fontFamily: "var(--font-urbanist)" }}
        >
          Empieza a cerrar más
          <br />
          <span className="text-gradient">operaciones hoy</span>
        </h2>

        <p className="text-lg text-[var(--text-secondary)] max-w-md mx-auto mb-10">
          Únete a los agentes inmobiliarios que ya usan IA para vender más y
          trabajar menos.
        </p>

        <form
          className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto mb-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="tu@email.com"
            required
            className="input-focus flex-1 w-full sm:w-auto px-5 py-3.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-default)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm focus:outline-none focus:border-[var(--accent-emerald)] transition-colors"
          />
          <button
            type="submit"
            className="btn-spring btn-glow group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[var(--accent-emerald)] text-white font-semibold text-sm hover:bg-[var(--accent-emerald-hover)]"
          >
            Empezar
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </form>

        <p className="text-sm text-[var(--text-muted)]">
          Sin tarjeta de crédito · 14 días gratis · Cancela cuando quieras
        </p>
      </div>
    </section>
  );
}
