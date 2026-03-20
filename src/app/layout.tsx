import type { Metadata } from "next";
import { Urbanist, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ShaderGradient from "@/components/ui/ShaderGradient";
import "./globals.css";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "KOVA — CRM con IA para Bienes Raíces en México",
    template: "%s | KOVA",
  },
  description:
    "El sistema operativo con inteligencia artificial para agentes inmobiliarios. Automatiza leads por WhatsApp, gestiona operaciones y cierra más ventas.",
  keywords: [
    "CRM inmobiliario",
    "CRM bienes raíces México",
    "CRM IA",
    "WhatsApp CRM",
    "agentes inmobiliarios",
    "pipeline inmobiliario",
    "KOVA",
    "proptech México",
    "automatización inmobiliaria",
  ],
  authors: [{ name: "KOVA" }],
  creator: "KOVA",
  metadataBase: new URL("https://kova.ai"),
  openGraph: {
    title: "KOVA — CRM con IA para Bienes Raíces",
    description:
      "Automatiza tu operación inmobiliaria con inteligencia artificial. WhatsApp-first, pipeline inteligente, docs automáticos.",
    type: "website",
    url: "https://kova.ai",
    siteName: "KOVA",
    locale: "es_MX",
  },
  twitter: {
    card: "summary_large_image",
    title: "KOVA — CRM con IA para Bienes Raíces",
    description:
      "Automatiza tu operación inmobiliaria con inteligencia artificial.",
    creator: "@kova_ai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/* JSON-LD Structured Data */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "KOVA",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "CRM con inteligencia artificial para agentes inmobiliarios en México. Automatiza leads por WhatsApp, gestiona pipeline y cierra más operaciones.",
  offers: [
    {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      name: "Free",
      description: "Plan gratuito para probar KOVA",
    },
    {
      "@type": "Offer",
      price: "29",
      priceCurrency: "USD",
      name: "Pro",
      description: "Para el agente independiente que quiere escalar",
    },
    {
      "@type": "Offer",
      price: "79",
      priceCurrency: "USD",
      name: "Team",
      description: "Para agencias de 2-10 personas",
    },
    {
      "@type": "Offer",
      price: "199",
      priceCurrency: "USD",
      name: "Business",
      description: "Para agencias medianas con poder completo",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    ratingCount: "50",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${urbanist.variable} ${jakarta.variable} ${jetbrains.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-dvh flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <ShaderGradient />
        <SmoothScroll />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
