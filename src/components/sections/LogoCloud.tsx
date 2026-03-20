"use client";

import { useReveal } from "@/hooks/useScrollReveal";

/* ─── Real-estate brokerage & agency logos (clean text-mark style) ─── */

function Century21({ h = 42 }: { h?: number }) {
  return (
    <svg viewBox="0 0 180 48" height={h} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Seal circle */}
      <circle cx="22" cy="24" r="20" fill="#C5A647" />
      <text x="22" y="30" textAnchor="middle" fontFamily="Georgia,serif" fontWeight="900" fontSize="18" fill="#1A1A2E">21</text>
      {/* Brand text */}
      <text x="52" y="21" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="12" fill="#C5A647" letterSpacing="0.12em">CENTURY</text>
      <text x="52" y="38" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="16" fill="#C5A647">21</text>
    </svg>
  );
}

function Remax({ h = 42 }: { h?: number }) {
  return (
    <svg viewBox="0 0 150 48" height={h} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Balloon shape */}
      <ellipse cx="20" cy="19" rx="16" ry="18" fill="#DC1C2E" />
      <polygon points="11,35 20,46 29,35" fill="#003DA5" />
      <text x="20" y="17" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="7" fill="#fff" letterSpacing="0.05em">RE/MAX</text>
      {/* Brand text */}
      <text x="44" y="22" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="16" fill="#DC1C2E" letterSpacing="0.02em">RE/MAX</text>
      <text x="44" y="38" fontFamily="system-ui,sans-serif" fontWeight="600" fontSize="10" fill="#003DA5" letterSpacing="0.08em">MEXICO</text>
    </svg>
  );
}

function ColdwellBanker({ h = 42 }: { h?: number }) {
  return (
    <svg viewBox="0 0 190 48" height={h} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Star mark */}
      <polygon points="18,2 22,15 36,15 25,24 29,37 18,28 7,37 11,24 0,15 14,15" fill="#003366" />
      {/* Brand text */}
      <text x="44" y="21" fontFamily="system-ui,sans-serif" fontWeight="700" fontSize="12" fill="#003366" letterSpacing="0.08em">COLDWELL</text>
      <text x="44" y="38" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="15" fill="#003366" letterSpacing="0.04em">BANKER</text>
    </svg>
  );
}

function Ampi({ h = 42 }: { h?: number }) {
  return (
    <svg viewBox="0 0 120 48" height={h} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shield shape */}
      <path d="M20,4 L38,4 L38,30 L29,40 L20,30 Z" fill="#1B365D" rx="3" />
      <path d="M2,4 L20,4 L20,30 L11,40 L2,30 Z" fill="#1B365D" rx="3" />
      <text x="20" y="26" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="10" fill="#fff" letterSpacing="0.05em">AMPI</text>
      {/* Brand text */}
      <text x="48" y="30" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="20" fill="#1B365D" letterSpacing="0.06em">AMPI</text>
    </svg>
  );
}

function KellerWilliams({ h = 42 }: { h?: number }) {
  return (
    <svg viewBox="0 0 130 48" height={h} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* KW circle mark */}
      <circle cx="22" cy="24" r="20" fill="#B4173D" />
      <text x="22" y="30" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="16" fill="#fff">KW</text>
      {/* Brand text */}
      <text x="50" y="20" fontFamily="system-ui,sans-serif" fontWeight="700" fontSize="11" fill="#B4173D" letterSpacing="0.06em">KELLER</text>
      <text x="50" y="37" fontFamily="system-ui,sans-serif" fontWeight="700" fontSize="11" fill="#B4173D" letterSpacing="0.06em">WILLIAMS</text>
    </svg>
  );
}

function QualityRE({ h = 42 }: { h?: number }) {
  return (
    <svg viewBox="0 0 130 48" height={h} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Q mark */}
      <circle cx="20" cy="24" r="18" fill="none" stroke="#8B0000" strokeWidth="3" />
      <text x="20" y="31" textAnchor="middle" fontFamily="Georgia,serif" fontWeight="700" fontSize="22" fill="#8B0000">Q</text>
      {/* Brand text */}
      <text x="46" y="30" fontFamily="system-ui,sans-serif" fontWeight="700" fontSize="18" fill="#8B0000">Quality</text>
    </svg>
  );
}

function RayoVende({ h = 42 }: { h?: number }) {
  return (
    <svg viewBox="0 0 160 48" height={h} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Lightning bolt */}
      <polygon points="20,2 12,22 20,20 16,46 30,18 22,20" fill="#FF6B00" />
      {/* Brand text */}
      <text x="40" y="22" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="13" fill="#FF6B00" letterSpacing="0.04em">RAYO</text>
      <text x="40" y="40" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="15" fill="#FF6B00" letterSpacing="0.02em">VENDE</text>
    </svg>
  );
}

function Catano({ h = 42 }: { h?: number }) {
  return (
    <svg viewBox="0 0 140 48" height={h} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Elegant C mark */}
      <rect x="2" y="6" width="36" height="36" rx="6" fill="#2C3E50" />
      <text x="20" y="31" textAnchor="middle" fontFamily="Georgia,serif" fontWeight="700" fontSize="22" fill="#E8D5B7">C</text>
      {/* Brand text */}
      <text x="46" y="31" fontFamily="system-ui,sans-serif" fontWeight="700" fontSize="18" fill="#2C3E50" letterSpacing="0.02em">Cata&#xF1;o</text>
    </svg>
  );
}

function Inmobilia({ h = 42 }: { h?: number }) {
  return (
    <svg viewBox="0 0 150 48" height={h} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Modern square mark */}
      <rect x="2" y="10" width="28" height="28" rx="6" fill="#1A73E8" />
      <text x="16" y="30" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="16" fill="#fff">i</text>
      {/* Brand text */}
      <text x="38" y="31" fontFamily="system-ui,sans-serif" fontWeight="700" fontSize="17" fill="#1A73E8">Inmobilia</text>
    </svg>
  );
}

function GrupoCumbres({ h = 42 }: { h?: number }) {
  return (
    <svg viewBox="0 0 180 48" height={h} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Mountain/triangle mark */}
      <polygon points="4,40 20,8 36,40" fill="#2E7D32" />
      <polygon points="14,40 24,18 34,40" fill="#43A047" opacity="0.6" />
      {/* Brand text */}
      <text x="44" y="22" fontFamily="system-ui,sans-serif" fontWeight="700" fontSize="11" fill="#2E7D32" letterSpacing="0.06em">GRUPO</text>
      <text x="44" y="39" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="15" fill="#2E7D32" letterSpacing="0.04em">CUMBRES</text>
    </svg>
  );
}

const logos = [
  { Component: Century21, name: "Century 21" },
  { Component: Remax, name: "RE/MAX" },
  { Component: ColdwellBanker, name: "Coldwell Banker" },
  { Component: Ampi, name: "AMPI" },
  { Component: KellerWilliams, name: "Keller Williams" },
  { Component: QualityRE, name: "Quality" },
  { Component: RayoVende, name: "Rayo Vende" },
  { Component: Catano, name: "Cataño" },
  { Component: Inmobilia, name: "Inmobilia" },
  { Component: GrupoCumbres, name: "Grupo Cumbres" },
];

export default function LogoCloud() {
  const headingRef = useReveal<HTMLParagraphElement>({ y: 15, duration: 0.5 });

  return (
    <section className="py-16 border-y border-[var(--border-subtle)]">
      <div className="container-kova">
        <p
          ref={headingRef}
          className="text-center text-sm text-[var(--text-muted)] mb-8"
        >
          Creado para equipos inmobiliarios de alto rendimiento
        </p>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10" />

        <div className="flex animate-marquee">
          {[...logos, ...logos].map(({ Component, name }, i) => (
            <div
              key={`${name}-${i}`}
              className="flex-shrink-0 mx-8 flex items-center justify-center opacity-50 hover:opacity-90 transition-opacity duration-300"
              title={name}
            >
              <Component h={42} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
