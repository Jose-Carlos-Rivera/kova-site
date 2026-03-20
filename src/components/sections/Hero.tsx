"use client";

import { lazy, Suspense, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Play,
  LayoutDashboard,
  Users,
  Kanban,
  MessageSquare,
  Maximize2,
} from "lucide-react";

const ParticleField = lazy(() => import("@/components/ui/ParticleField"));

const CRM_BASE_URL =
  process.env.NEXT_PUBLIC_CRM_URL || "http://localhost:8080";

/* ─── Only 3 rotating words (user request) ─── */
const rotatingWords = ["bienes raíces", "inmobiliarias", "México"];

/* ─── CRM demo views (merged from InteractiveDemo) ─── */
const views = [
  {
    id: "dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
    path: "/",
    headline: "Todo tu negocio en un vistazo",
    desc: "KPIs en tiempo real, propiedades activas, citas del día y rendimiento de tu equipo — todo en un solo dashboard.",
  },
  {
    id: "leads",
    icon: Users,
    label: "Leads",
    path: "/leads",
    headline: "Leads cualificados por IA",
    desc: "Cada lead recibe un score automático. La IA detecta intención de compra, presupuesto y urgencia desde WhatsApp.",
  },
  {
    id: "pipeline",
    icon: Kanban,
    label: "Pipeline",
    path: "/operaciones",
    headline: "Pipeline que se mueve solo",
    desc: "Visualiza cada operación en su etapa. Alertas de SLA, auto-avance y coordinación automática con notarios y bancos.",
  },
  {
    id: "inbox",
    icon: MessageSquare,
    label: "Inbox",
    path: "/inbox",
    headline: "Inbox unificado e inteligente",
    desc: "WhatsApp, email y SMS en un solo lugar. Respuestas sugeridas por IA, priorización automática y cadencias.",
  },
];

/* ─── Hooks ─── */
function useRotatingWord(words: string[], intervalMs = 3000) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      intervalMs,
    );
    return () => clearInterval(id);
  }, [words.length, intervalMs]);
  return { word: words[index], index };
}

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const check = () => setDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return desktop;
}

/* ─── Hero ─── */
export default function Hero() {
  const { word } = useRotatingWord(rotatingWords);
  const isDesktop = useIsDesktop();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [activeView, setActiveView] = useState(0);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeError, setIframeError] = useState(false);

  /* Fallback: if the iframe hasn't loaded after 8s, show error state */
  useEffect(() => {
    if (iframeLoaded) return;
    const timer = setTimeout(() => {
      if (!iframeLoaded) setIframeError(true);
    }, 8000);
    return () => clearTimeout(timer);
  }, [iframeLoaded]);

  const handleViewClick = (i: number) => {
    setActiveView(i);
    const iframe = iframeRef.current;
    if (iframe) {
      iframe.src = CRM_BASE_URL + views[i].path;
    }
  };

  return (
    <section className="relative min-h-dvh flex flex-col items-center overflow-hidden pt-24 pb-16">
      {/* Particle wave background (desktop only) */}
      {isDesktop && (
        <Suspense fallback={null}>
          <ParticleField />
        </Suspense>
      )}

      {/* Subtle dot pattern (mobile fallback) */}
      <div className="absolute inset-0 z-0 bg-dot-pattern opacity-40" />

      <div className="relative z-10 container-kova text-center">
        {/* ─── Headline with FIXED rotating word ─── */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] font-extrabold tracking-tight mb-6"
          style={{ fontFamily: "var(--font-urbanist)" }}
        >
          El sistema operativo con IA
          <br />
          {/*
            "para" + rotating word on same line.
            inline-flex keeps "para" anchored.
            inline-grid with all words in grid-area:1/1 ensures the
            container width always equals the widest word, so "para"
            never shifts horizontally.
          */}
          <span className="inline-flex items-baseline justify-center gap-[0.25em]">
            <span className="text-gradient">para</span>
            <span
              className="inline-grid overflow-hidden text-left"
              style={{ height: "1.15em" }}
            >
              {/* Invisible spacers — the widest one sets container width */}
              {rotatingWords.map((w) => (
                <span
                  key={w}
                  className="invisible whitespace-nowrap"
                  aria-hidden="true"
                  style={{ gridArea: "1/1" }}
                >
                  {w}
                </span>
              ))}
              {/* Visible animated word */}
              <AnimatePresence mode="wait">
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  exit={{ opacity: 0, y: "-100%" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="whitespace-nowrap"
                  style={{
                    gridArea: "1/1",
                    background:
                      "linear-gradient(135deg, var(--accent-emerald), var(--accent-cyan))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {word}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Automatiza la captación de leads, acelera tus cierres y haz crecer tu
          agencia inmobiliaria con inteligencia artificial.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6"
        >
          <a
            href="#cta"
            className="btn-spring btn-glow group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--accent-emerald)] text-white font-semibold text-base hover:bg-[var(--accent-emerald-hover)]"
          >
            Empieza Gratis
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a
            href="#demo"
            className="btn-spring group inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[var(--border-default)] text-[var(--text-primary)] font-medium text-base hover:border-[var(--text-secondary)]"
          >
            <Play size={16} className="text-[var(--accent-emerald)]" />
            Ver Demo
          </a>
        </motion.div>

        {/* Trust note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-sm text-[var(--text-muted)] mb-16"
        >
          Sin tarjeta de crédito · Configuración en 2 minutos
        </motion.p>

        {/* ═══════════════════════════════════════════════════ */}
        {/*  REAL CRM DEMO (merged from InteractiveDemo)       */}
        {/* ═══════════════════════════════════════════════════ */}
        <motion.div
          id="demo"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative mx-auto max-w-5xl"
        >
          <div className="rounded-[var(--radius-xl)] border border-[var(--border-accent)] bg-[var(--bg-surface)] overflow-hidden shadow-[0_40px_80px_-20px_rgba(16,185,129,0.12)]">
            {/* Browser chrome bar */}
            <div className="flex items-center justify-between px-4 py-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[8px] text-[var(--accent-emerald)] bg-[rgba(16,185,129,0.1)]">
                  Demo
                </span>
                <a
                  href={CRM_BASE_URL + views[activeView].path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                  title="Abrir en pantalla completa"
                >
                  <Maximize2 size={12} />
                </a>
              </div>
            </div>

            {/* iframe — real CRM */}
            <div className="relative h-[320px] sm:h-[400px] md:h-[480px] lg:h-[520px] bg-[var(--bg-primary)]">
              {!iframeLoaded && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="flex flex-col items-center gap-3">
                    {iframeError ? (
                      <>
                        <p className="text-sm text-[var(--text-secondary)]">
                          No se pudo cargar la demo en este momento.
                        </p>
                        <a
                          href={CRM_BASE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[var(--accent-emerald)] hover:underline"
                        >
                          Abrir demo en nueva pestaña &rarr;
                        </a>
                      </>
                    ) : (
                      <>
                        <div className="w-8 h-8 rounded-full border-2 border-[var(--accent-emerald)] border-t-transparent animate-spin" />
                        <p className="text-xs text-[var(--text-muted)]">
                          Cargando demo...
                        </p>
                      </>
                    )}
                  </div>
                </div>
              )}
              <iframe
                ref={iframeRef}
                src={CRM_BASE_URL + views[0].path}
                className="w-full h-full border-0"
                title="KOVA CRM Demo"
                loading="eager"
                allow="clipboard-write; storage-access"
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-top-navigation-by-user-activation allow-storage-access-by-user-activation"
                onLoad={() => setIframeLoaded(true)}
                style={{
                  opacity: iframeLoaded ? 1 : 0,
                  transition: "opacity 0.5s ease",
                }}
              />
            </div>
          </div>

          {/* Glow under demo */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-[var(--accent-emerald)] opacity-10 blur-[60px] rounded-full" />
        </motion.div>

        {/* ─── Feature tabs below demo ─── */}
        <div className="mt-10 max-w-5xl mx-auto">
          {/* Tab buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {views.map((v, i) => (
              <button
                key={v.id}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                  activeView === i
                    ? "bg-[var(--accent-emerald)] text-white shadow-[0_0_20px_-4px_rgba(16,185,129,0.4)]"
                    : "bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:border-[var(--border-default)]"
                }`}
                onClick={() => handleViewClick(i)}
              >
                <v.icon size={16} />
                {v.label}
              </button>
            ))}
          </div>

          {/* Active view description */}
          <div className="relative min-h-[80px]">
            {views.map((v, i) => (
              <div
                key={v.id}
                className="absolute inset-0 text-center transition-all duration-400"
                style={{
                  opacity: activeView === i ? 1 : 0,
                  transform:
                    activeView === i ? "translateY(0)" : "translateY(8px)",
                  pointerEvents: activeView === i ? "auto" : "none",
                }}
              >
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ fontFamily: "var(--font-urbanist)" }}
                >
                  {v.headline}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] max-w-lg mx-auto">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
