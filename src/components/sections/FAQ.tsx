"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useReveal } from "@/hooks/useScrollReveal";

const faqs = [
  {
    q: "¿Qué es KOVA?",
    a: "KOVA es un CRM con inteligencia artificial diseñado específicamente para agentes y agencias inmobiliarias en México. Integra WhatsApp, pipeline de operaciones, gestión de documentos y reportes automáticos en una sola plataforma.",
  },
  {
    q: "¿Funciona con WhatsApp?",
    a: "Sí. KOVA se integra nativamente con WhatsApp Business API. Puedes recibir, responder y automatizar conversaciones con tus leads directamente desde la plataforma.",
  },
  {
    q: "¿Necesito conocimientos técnicos?",
    a: "No. KOVA se configura en menos de 2 minutos. Solo vincula tu número de WhatsApp y comienza a recibir leads. No necesitas código ni configuraciones complicadas.",
  },
  {
    q: "¿Puedo migrar mis datos de otro CRM?",
    a: "Sí. Soportamos importación desde Excel, CSV, EasyBroker y Tokko. Nuestro equipo te ayuda con la migración sin costo adicional en los planes Team y Business.",
  },
  {
    q: "¿La IA responde por mí?",
    a: "Sí, pero tú defines las reglas. La IA nunca inventa información ni hace promesas que no pueda cumplir. Tú controlas qué puede decir, cuándo escalar a un humano y qué información compartir.",
  },
  {
    q: "¿Es seguro?",
    a: "Absolutamente. Datos cifrados end-to-end, servidores en México, cumplimos con la LFPDPPP. Tu información y la de tus clientes están protegidas.",
  },
  {
    q: "¿Puedo cancelar cuando quiera?",
    a: "Sí. Sin contratos, sin letra chica. Cancela en 1 clic desde tu panel de configuración. Tu data siempre es tuya.",
  },
  {
    q: "¿Tienen soporte en español?",
    a: "Sí. Soporte 100% en español, por chat y email. Los planes Team y Business incluyen un ejecutivo de cuenta dedicado.",
  },
];

function FAQItem({ faq, isOpen, toggle }: { faq: typeof faqs[0]; isOpen: boolean; toggle: () => void }) {
  return (
    <div className="border-b border-[var(--border-subtle)]">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-base font-medium pr-4 group-hover:text-[var(--accent-emerald)] transition-colors">
          {faq.q}
        </span>
        <ChevronDown
          size={20}
          className={`flex-shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-[var(--text-secondary)] leading-relaxed">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const headingRef = useReveal<HTMLDivElement>();
  const listRef = useReveal<HTMLDivElement>({ y: 20, duration: 0.6 });

  return (
    <section id="faq" className="section">
      <div className="container-kova max-w-3xl">
        <div ref={headingRef} className="text-center mb-12">
          <h2
            className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold tracking-tight mb-4"
            style={{ fontFamily: "var(--font-urbanist)" }}
          >
            Preguntas frecuentes
          </h2>
        </div>

        <div ref={listRef}>
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIdx === i}
              toggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
