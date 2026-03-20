"use client";

import { useStaggerReveal, useReveal } from "@/hooks/useScrollReveal";

/* ──────────────────────────────────────────────────────────────────── */
/*  SVG Logo Components (real brand representations)                   */
/* ──────────────────────────────────────────────────────────────────── */

function WhatsAppIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s} fill="#25D366">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function TelegramIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s} fill="#26A5E4">
      <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0 12 12 0 0011.944 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function GmailIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" fill="#EA4335" />
    </svg>
  );
}

function OutlookIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <path d="M24 7.387v10.478c0 .23-.08.424-.238.576a.806.806 0 01-.587.234h-8.55v-6.962l1.613 1.2a.38.38 0 00.462 0l7.05-5.168a.253.253 0 01.25.042V7.387zM23.175 5.8l-7.05 5.168-1.5-1.119V5.325h7.963c.23 0 .424.076.587.234zM10.463 8.2c0-.733-.212-1.332-.637-1.796-.425-.464-.983-.696-1.676-.696-.693 0-1.252.232-1.676.696-.425.464-.637 1.063-.637 1.796 0 .733.212 1.332.637 1.796.424.464.983.696 1.676.696.693 0 1.251-.232 1.676-.696.425-.464.637-1.063.637-1.796zM14.625 4.2v13.9l-14.25 2.4a.318.318 0 01-.262-.075A.312.312 0 010 20.175V2.125c0-.1.038-.183.113-.25a.318.318 0 01.262-.075l14.25 2.4z" fill="#0078D4" />
    </svg>
  );
}

function GoogleCalIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <path d="M18.316 5.684H24v12.632h-5.684V5.684zM5.684 24h12.632v-5.684H5.684V24zM18.316 5.684V0H5.684v5.684h12.632z" fill="#1967D2" />
      <path d="M5.684 18.316H0V5.684h5.684v12.632z" fill="#1967D2" />
      <path d="M18.316 5.684H24V0h-5.684v5.684zM5.684 5.684H0V0h5.684v5.684z" fill="#1967D2" opacity="0.5" />
      <path d="M18.316 24H24v-5.684h-5.684V24zM5.684 24H0v-5.684h5.684V24z" fill="#1967D2" opacity="0.5" />
    </svg>
  );
}

function AppleCalIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <rect width="24" height="24" rx="5" fill="#FF3B30" />
      <rect x="2" y="6" width="20" height="16" rx="3" fill="#fff" />
      <text x="12" y="19" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="10" fill="#333">31</text>
    </svg>
  );
}

function HubSpotIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s} fill="#FF7A59">
      <path d="M18.16 7.58V4.85a2.14 2.14 0 001.26-1.95 2.16 2.16 0 00-4.32 0c0 .85.5 1.58 1.21 1.93v2.75a5.59 5.59 0 00-2.8 1.16L6.16 3.72a2.45 2.45 0 00.08-.6A2.35 2.35 0 003.89.77a2.35 2.35 0 00-2.35 2.35 2.35 2.35 0 002.05 2.33v8.1A2.35 2.35 0 001.54 15.9a2.35 2.35 0 002.35 2.35 2.35 2.35 0 002.26-1.74l4.35 2.6a5.6 5.6 0 105.66-11.53zm.93 9.48a3.23 3.23 0 110-6.46 3.23 3.23 0 010 6.46z" />
    </svg>
  );
}

function ExcelIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <rect width="24" height="24" rx="4" fill="#217346" />
      <text x="12" y="17" textAnchor="middle" fontFamily="system-ui" fontWeight="900" fontSize="12" fill="#fff">X</text>
    </svg>
  );
}

function PipedriveIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <circle cx="12" cy="12" r="12" fill="#017737" />
      <text x="12" y="16" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="10" fill="#fff">PD</text>
    </svg>
  );
}

function SalesforceIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <path d="M10.006 5.17a4.162 4.162 0 013.039-1.32 4.19 4.19 0 013.903 2.715 3.53 3.53 0 011.186-.204c1.974 0 3.572 1.61 3.572 3.595 0 1.985-1.598 3.594-3.572 3.594-.265 0-.524-.029-.773-.084a3.378 3.378 0 01-3.063 1.975 3.36 3.36 0 01-1.514-.359A4.165 4.165 0 018.816 18a4.18 4.18 0 01-3.76-2.37 3.823 3.823 0 01-.66.057c-2.12 0-3.839-1.73-3.839-3.867 0-1.663 1.04-3.082 2.5-3.63a3.556 3.556 0 01-.15-1.027c0-1.974 1.598-3.573 3.568-3.573 1.255 0 2.36.651 2.993 1.636l.538-.05z" fill="#00A1E0" />
    </svg>
  );
}

function EasyBrokerIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <rect width="24" height="24" rx="5" fill="#00BFA5" />
      <text x="12" y="16" textAnchor="middle" fontFamily="system-ui" fontWeight="800" fontSize="9" fill="#fff">EB</text>
    </svg>
  );
}

function TokkoIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <rect width="24" height="24" rx="5" fill="#FF6B35" />
      <text x="12" y="16" textAnchor="middle" fontFamily="system-ui" fontWeight="800" fontSize="9" fill="#fff">TK</text>
    </svg>
  );
}

function I24Icon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <rect width="24" height="24" rx="5" fill="#F7B731" />
      <text x="12" y="16" textAnchor="middle" fontFamily="system-ui" fontWeight="800" fontSize="9" fill="#fff">i24</text>
    </svg>
  );
}

function MercadoLibreIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <rect width="24" height="24" rx="5" fill="#FFE600" />
      <text x="12" y="17" textAnchor="middle" fontFamily="system-ui" fontWeight="900" fontSize="11" fill="#333">ML</text>
    </svg>
  );
}

function VivanunciosIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <rect width="24" height="24" rx="5" fill="#6B21A8" />
      <text x="12" y="16" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="9" fill="#fff">VV</text>
    </svg>
  );
}

function LamudiIcon({ s = 22 }: { s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <rect width="24" height="24" rx="5" fill="#E91E63" />
      <text x="12" y="16" textAnchor="middle" fontFamily="system-ui" fontWeight="700" fontSize="9" fill="#fff">LM</text>
    </svg>
  );
}

/* ──────────────────────────────────────────────────────────────────── */
/*  Orbital Integration Diagram                                        */
/* ──────────────────────────────────────────────────────────────────── */

interface OrbitItem {
  icon: React.FC<{ s?: number }>;
  name: string;
  angle: number; // starting angle on the orbit in degrees
}

interface OrbitRing {
  radius: number; // px from center
  duration: number; // seconds for full rotation
  direction: "normal" | "reverse";
  items: OrbitItem[];
}

const orbits: OrbitRing[] = [
  {
    // Inner orbit — Messaging (most important)
    radius: 90,
    duration: 30,
    direction: "reverse",
    items: [
      { icon: WhatsAppIcon, name: "WhatsApp", angle: 0 },
      { icon: TelegramIcon, name: "Telegram", angle: 180 },
    ],
  },
  {
    // Middle orbit — Calendars & CRMs
    radius: 170,
    duration: 50,
    direction: "normal",
    items: [
      { icon: GoogleCalIcon, name: "Google Calendar", angle: 0 },
      { icon: OutlookIcon, name: "Outlook", angle: 72 },
      { icon: GmailIcon, name: "Gmail", angle: 144 },
      { icon: HubSpotIcon, name: "HubSpot", angle: 216 },
      { icon: SalesforceIcon, name: "Salesforce", angle: 288 },
    ],
  },
  {
    // Outer orbit — Portals
    radius: 260,
    duration: 80,
    direction: "reverse",
    items: [
      { icon: EasyBrokerIcon, name: "EasyBroker", angle: 0 },
      { icon: TokkoIcon, name: "Tokko", angle: 60 },
      { icon: I24Icon, name: "Inmuebles24", angle: 120 },
      { icon: MercadoLibreIcon, name: "MercadoLibre", angle: 180 },
      { icon: LamudiIcon, name: "Lamudi", angle: 240 },
      { icon: VivanunciosIcon, name: "Vivanuncios", angle: 300 },
    ],
  },
];

// All items flattened for mobile grid
const allItems = orbits.flatMap((o) => o.items);

/* ─── Orbital logo node ─── */
function OrbitNode({ item, radius, counterDuration, counterDirection }: {
  item: OrbitItem;
  radius: number;
  counterDuration: number;
  counterDirection: "normal" | "reverse";
}) {
  return (
    <div
      className="absolute top-1/2 left-1/2"
      style={{
        width: 0,
        height: 0,
        transform: `rotate(${item.angle}deg) translateX(${radius}px)`,
      }}
    >
      <div
        className="group/node relative -translate-x-1/2 -translate-y-1/2"
        style={{
          animation: `orbitCounter ${counterDuration}s linear infinite`,
          animationDirection: counterDirection,
        }}
      >
        <div className="w-10 h-10 rounded-full bg-[var(--bg-elevated)] border border-white/[0.08] flex items-center justify-center hover:border-[var(--accent-emerald)]/40 hover:shadow-[0_0_12px_-2px_rgba(16,185,129,0.3)] transition-all duration-300 cursor-default">
          <item.icon s={18} />
        </div>
        {/* Tooltip */}
        <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 opacity-0 group-hover/node:opacity-100 transition-opacity duration-200 text-[10px] text-[var(--text-muted)] whitespace-nowrap pointer-events-none bg-[var(--bg-elevated)] px-2 py-0.5 rounded-md border border-white/[0.06]">
          {item.name}
        </span>
      </div>
    </div>
  );
}

/* ─── Main component ─── */
export default function Integrations() {
  const headingRef = useReveal<HTMLDivElement>();
  const gridRef = useStaggerReveal<HTMLDivElement>(":scope > div");

  return (
    <section className="section overflow-hidden">
      <div className="container-kova">
        <div ref={headingRef} className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-emerald)] mb-4">
            Integraciones
          </p>
          <h2
            className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold tracking-tight mb-4"
            style={{ fontFamily: "var(--font-urbanist)" }}
          >
            Se conecta con tus{" "}
            <span className="text-gradient">herramientas favoritas</span>
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto">
            Conecta KOVA con los portales, canales y herramientas que ya usas.
            Sin código.
          </p>
        </div>

        {/* ─── Desktop: Orbital diagram ─── */}
        <div className="hidden md:flex justify-center mb-12">
          <div
            className="relative"
            style={{ width: 580, height: 580 }}
          >
            {/* Orbit ring borders */}
            {orbits.map((orbit, i) => (
              <div
                key={`ring-${i}`}
                className="absolute top-1/2 left-1/2 rounded-full border border-white/[0.06]"
                style={{
                  width: orbit.radius * 2,
                  height: orbit.radius * 2,
                  marginTop: -orbit.radius,
                  marginLeft: -orbit.radius,
                }}
              />
            ))}

            {/* Center hub: KOVA */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--accent-emerald)] to-[var(--accent-cyan)] flex items-center justify-center shadow-[0_0_60px_-10px_rgba(16,185,129,0.5)]">
                <span
                  className="text-lg font-extrabold text-white"
                  style={{ fontFamily: "var(--font-urbanist)" }}
                >
                  KOVA
                </span>
              </div>
              {/* Pulsing glow ring */}
              <div className="absolute inset-[-6px] rounded-full border-2 border-[var(--accent-emerald)] opacity-20 animate-ping" />
            </div>

            {/* Rotating orbit rings with logos */}
            {orbits.map((orbit, i) => {
              // The counter-rotation must match the ring's rotation but in reverse
              const counterDir = orbit.direction === "normal" ? "reverse" : "normal";
              return (
                <div
                  key={`orbit-${i}`}
                  className="absolute top-1/2 left-1/2"
                  style={{
                    width: 0,
                    height: 0,
                    animation: `orbitSlow ${orbit.duration}s linear infinite`,
                    animationDirection: orbit.direction,
                  }}
                >
                  {orbit.items.map((item) => (
                    <OrbitNode
                      key={item.name}
                      item={item}
                      radius={orbit.radius}
                      counterDuration={orbit.duration}
                      counterDirection={counterDir}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── Mobile: Simple grid layout ─── */}
        <div ref={gridRef} className="md:hidden mb-12">
          {/* KOVA hub */}
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--accent-emerald)] to-[var(--accent-cyan)] flex items-center justify-center shadow-[0_0_30px_-6px_rgba(16,185,129,0.4)]">
              <span
                className="text-base font-extrabold text-white"
                style={{ fontFamily: "var(--font-urbanist)" }}
              >
                KOVA
              </span>
            </div>
          </div>
          {/* Icon grid */}
          <div className="grid grid-cols-4 gap-4 max-w-xs mx-auto">
            {allItems.map((item) => (
              <div key={item.name} className="flex flex-col items-center gap-1.5">
                <div className="w-10 h-10 rounded-full bg-[var(--bg-elevated)] border border-white/[0.08] flex items-center justify-center">
                  <item.icon s={18} />
                </div>
                <span className="text-[9px] text-[var(--text-muted)] text-center leading-tight">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Description paragraph */}
        <p className="text-center text-sm text-[var(--text-secondary)] max-w-lg mx-auto">
          Mensajería, calendarios, gestión de leads, portales inmobiliarios y
          más — todo conectado a KOVA sin código.
        </p>
      </div>
    </section>
  );
}
