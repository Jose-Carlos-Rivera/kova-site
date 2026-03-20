import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Términos de Servicio — KOVA",
  description:
    "Términos y condiciones de uso de KOVA CRM para agentes inmobiliarios.",
};

export default function TerminosPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container-kova max-w-3xl">
          <h1
            className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight mb-2"
            style={{ fontFamily: "var(--font-urbanist)" }}
          >
            Términos de Servicio
          </h1>
          <p className="text-sm text-[var(--text-muted)] mb-10">
            Última actualización: 19 de marzo de 2026
          </p>

          <div className="space-y-8 text-[var(--text-secondary)] text-sm leading-relaxed">
            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                1. Aceptación de los Términos
              </h2>
              <p>
                Al acceder o usar los servicios de KOVA, aceptas estos Términos de Servicio. Si no estás de acuerdo con alguno de los términos, no debes usar la plataforma.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                2. Descripción del Servicio
              </h2>
              <p>
                KOVA es un CRM (Customer Relationship Management) con inteligencia artificial diseñado para agentes y agencias inmobiliarias. El servicio incluye gestión de leads, pipeline de operaciones, comunicación unificada, gestión documental y reportes automatizados.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                3. Registro y Cuentas
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Debes proporcionar información veraz y actualizada al registrarte</li>
                <li>Eres responsable de mantener la seguridad de tu cuenta y contraseña</li>
                <li>Debes tener al menos 18 años de edad</li>
                <li>Una persona o entidad legal no puede tener más de una cuenta gratuita</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                4. Planes y Pagos
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Los precios están expresados en USD y no incluyen impuestos aplicables</li>
                <li>Las suscripciones se renuevan automáticamente</li>
                <li>Puedes cancelar en cualquier momento desde tu panel de configuración</li>
                <li>No ofrecemos reembolsos por períodos parciales</li>
                <li>Nos reservamos el derecho de modificar precios con 30 días de aviso previo</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                5. Uso Aceptable
              </h2>
              <p>Te comprometes a no:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Usar el servicio para enviar spam o comunicaciones no solicitadas</li>
                <li>Violar leyes aplicables o derechos de terceros</li>
                <li>Intentar acceder a cuentas de otros usuarios</li>
                <li>Realizar ingeniería inversa del software</li>
                <li>Usar el servicio para actividades ilegales o fraudulentas</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                6. Propiedad Intelectual
              </h2>
              <p>
                KOVA y todo su contenido, funcionalidades y tecnología son propiedad de KOVA y están protegidos por las leyes de propiedad intelectual de México y tratados internacionales. Tus datos siempre son tuyos — KOVA no reclama propiedad sobre los datos que almacenas en la plataforma.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                7. Limitación de Responsabilidad
              </h2>
              <p>
                KOVA se proporciona &ldquo;tal cual&rdquo;. No garantizamos que el servicio esté libre de errores o interrupciones. En ningún caso nuestra responsabilidad excederá el monto pagado por ti en los últimos 12 meses.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                8. Jurisdicción
              </h2>
              <p>
                Estos términos se rigen por las leyes de México. Cualquier disputa será resuelta en los tribunales competentes de la Ciudad de México.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                9. Contacto
              </h2>
              <p>
                Para preguntas sobre estos términos:{" "}
                <a href="mailto:legal@kova.ai" className="text-[var(--accent-emerald)] hover:underline">
                  legal@kova.ai
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
