"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  LayoutDashboard,
  Users,
  Kanban,
  MessageSquare,
  Maximize2,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/**
 * URL del CRM real (KOVA-repo — Vite + React, puerto 8080).
 * - Dev: "http://localhost:8080"
 * - Producción: cambiar a la URL deployada del CRM (ej: "https://app.kova.ai")
 *
 * Configurable via env var NEXT_PUBLIC_CRM_URL
 */
const CRM_BASE_URL =
  process.env.NEXT_PUBLIC_CRM_URL || "http://localhost:8080";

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

export default function InteractiveDemo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [activeView, setActiveView] = useState(0);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  // ScrollTrigger pin + scrub
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => {
          const idx = Math.min(
            views.length - 1,
            Math.floor(self.progress * views.length)
          );
          setActiveView(idx);
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Navigate iframe when view changes
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe || !iframeLoaded) return;

    try {
      // Try postMessage first (same origin or if CRM listens)
      iframe.contentWindow?.postMessage(
        { type: "KOVA_NAVIGATE", path: views[activeView].path },
        "*"
      );
    } catch {
      // Fallback: change iframe src
      const newSrc = CRM_BASE_URL + views[activeView].path;
      if (iframe.src !== newSrc) {
        iframe.src = newSrc;
      }
    }
  }, [activeView, iframeLoaded]);

  const handleViewClick = (i: number) => {
    setActiveView(i);
    // Direct src change for click navigation
    const iframe = iframeRef.current;
    if (iframe) {
      iframe.src = CRM_BASE_URL + views[i].path;
    }
  };

  return (
    <section id="demo" className="relative bg-[var(--bg-primary)]">
      <div ref={sectionRef} className="min-h-dvh flex items-center">
        <div className="container-kova">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
            {/* Left side — text (2 cols) */}
            <div className="lg:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-emerald)] mb-4">
                Demo Interactivo
              </p>
              <h2
                className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold tracking-tight mb-6"
                style={{ fontFamily: "var(--font-urbanist)" }}
              >
                Experimenta{" "}
                <span className="text-gradient">KOVA</span>
              </h2>

              {/* View content — transitions */}
              <div className="relative min-h-[120px] mb-8">
                {views.map((v, i) => (
                  <div
                    key={v.id}
                    className="absolute inset-0 transition-all duration-500"
                    style={{
                      opacity: activeView === i ? 1 : 0,
                      transform:
                        activeView === i ? "translateY(0)" : "translateY(12px)",
                      pointerEvents: activeView === i ? "auto" : "none",
                    }}
                  >
                    <h3
                      className="text-xl font-bold mb-3"
                      style={{ fontFamily: "var(--font-urbanist)" }}
                    >
                      {v.headline}
                    </h3>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Step indicators */}
              <div className="flex flex-wrap gap-2">
                {views.map((v, i) => (
                  <button
                    key={v.id}
                    className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium transition-all duration-300 ${
                      activeView === i
                        ? "bg-[var(--accent-emerald)] text-white"
                        : "bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                    }`}
                    onClick={() => handleViewClick(i)}
                  >
                    <v.icon size={14} />
                    <span className="hidden sm:inline">{v.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right side — REAL CRM iframe (3 cols) */}
            <div className="lg:col-span-3 relative">
              <div className="rounded-[var(--radius-xl)] border border-[var(--border-accent)] bg-[var(--bg-surface)] overflow-hidden shadow-[0_40px_80px_-20px_rgba(16,185,129,0.12)]">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="px-3 py-0.5 rounded-md bg-[var(--bg-primary)] text-[10px] text-[var(--text-muted)]">
                      app.kova.ai{views[activeView].path}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[8px] text-[var(--accent-emerald)] bg-[rgba(16,185,129,0.1)]">
                      Modo Demo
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

                {/* Iframe — real CRM */}
                <div className="relative h-[420px] lg:h-[480px] bg-[var(--bg-primary)]">
                  {/* Loading state */}
                  {!iframeLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-8 h-8 rounded-full border-2 border-[var(--accent-emerald)] border-t-transparent animate-spin" />
                        <p className="text-xs text-[var(--text-muted)]">
                          Cargando demo...
                        </p>
                      </div>
                    </div>
                  )}
                  <iframe
                    ref={iframeRef}
                    src={CRM_BASE_URL + views[0].path}
                    className="w-full h-full border-0"
                    title="KOVA CRM Demo"
                    loading="lazy"
                    allow="clipboard-write"
                    sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                    onLoad={() => setIframeLoaded(true)}
                    style={{
                      opacity: iframeLoaded ? 1 : 0,
                      transition: "opacity 0.5s ease",
                    }}
                  />
                </div>
              </div>

              {/* Glow under demo */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-12 bg-[var(--accent-emerald)] opacity-10 blur-[40px] rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
