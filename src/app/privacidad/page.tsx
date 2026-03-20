import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Política de Privacidad — KOVA",
  description:
    "Política de privacidad de KOVA CRM. Conoce cómo protegemos tus datos personales conforme a la LFPDPPP.",
};

export default function PrivacidadPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container-kova max-w-3xl">
          <h1
            className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight mb-2"
            style={{ fontFamily: "var(--font-urbanist)" }}
          >
            Política de Privacidad
          </h1>
          <p className="text-sm text-[var(--text-muted)] mb-10">
            Última actualización: 19 de marzo de 2026
          </p>

          <div className="prose-kova space-y-8 text-[var(--text-secondary)] text-sm leading-relaxed">
            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                1. Responsable del Tratamiento
              </h2>
              <p>
                KOVA (&ldquo;nosotros&rdquo;, &ldquo;nuestro&rdquo;) es responsable del tratamiento de los datos personales que recopilamos a través de nuestra plataforma, sitio web y servicios relacionados, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) de México.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                2. Datos que Recopilamos
              </h2>
              <p>Recopilamos los siguientes tipos de datos personales:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Datos de identificación: nombre, correo electrónico, teléfono</li>
                <li>Datos de uso: interacciones con la plataforma, logs, preferencias</li>
                <li>Datos de comunicación: mensajes enviados a través de KOVA (WhatsApp, email)</li>
                <li>Datos de facturación: información necesaria para procesar pagos</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                3. Finalidades del Tratamiento
              </h2>
              <p>Utilizamos tus datos para:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Proveer y mejorar nuestros servicios de CRM</li>
                <li>Procesar pagos y gestionar suscripciones</li>
                <li>Enviar comunicaciones relevantes sobre el servicio</li>
                <li>Cumplir con obligaciones legales</li>
                <li>Análisis agregados para mejorar la experiencia del usuario</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                4. Seguridad de los Datos
              </h2>
              <p>
                Implementamos medidas de seguridad administrativas, técnicas y físicas para proteger tus datos personales. Toda la información se transmite mediante cifrado TLS/SSL. Los datos se almacenan en servidores ubicados en México con acceso restringido.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                5. Derechos ARCO
              </h2>
              <p>
                Tienes derecho a Acceder, Rectificar, Cancelar u Oponerte al tratamiento de tus datos personales (derechos ARCO). Para ejercer estos derechos, envía un correo a{" "}
                <a href="mailto:privacidad@kova.ai" className="text-[var(--accent-emerald)] hover:underline">
                  privacidad@kova.ai
                </a>.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                6. Cookies y Tecnologías de Rastreo
              </h2>
              <p>
                Utilizamos cookies estrictamente necesarias para el funcionamiento del servicio y cookies analíticas para entender el uso de la plataforma. Puedes desactivar las cookies desde la configuración de tu navegador.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "var(--font-urbanist)" }}>
                7. Contacto
              </h2>
              <p>
                Si tienes preguntas sobre esta política, contáctanos en{" "}
                <a href="mailto:privacidad@kova.ai" className="text-[var(--accent-emerald)] hover:underline">
                  privacidad@kova.ai
                </a>.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
