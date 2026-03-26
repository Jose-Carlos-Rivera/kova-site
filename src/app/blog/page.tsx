import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/blog-posts";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Blog | KOVA — CRM con IA para Bienes Raíces",
  description:
    "Artículos, guías y recursos sobre CRM inmobiliario, inteligencia artificial, seguimiento de leads y ventas inmobiliarias en México.",
  openGraph: {
    title: "Blog | KOVA — CRM con IA para Bienes Raíces",
    description:
      "Artículos, guías y recursos sobre CRM inmobiliario, inteligencia artificial, seguimiento de leads y ventas inmobiliarias en México.",
    type: "website",
    url: "https://kovamx.io/blog",
    siteName: "KOVA",
    locale: "es_MX",
  },
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-20">
        {/* Header */}
        <section className="container-kova mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6"
              style={{ fontFamily: "var(--font-urbanist)" }}
            >
              <span className="text-gradient">Blog</span> KOVA
            </h1>
            <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed">
              Guías, estrategias y recursos para asesores inmobiliarios y
              agencias que quieren vender más con tecnología.
            </p>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="container-kova">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group card-hover block rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 lg:p-8 transition-all duration-300 hover:border-[var(--border-accent)]"
              >
                {/* Date */}
                <time
                  dateTime={post.date}
                  className="text-xs font-medium uppercase tracking-wider text-[var(--accent-emerald)] mb-4 block"
                >
                  {formatDate(post.date)}
                </time>

                {/* Title */}
                <h2
                  className="text-xl font-bold tracking-tight mb-3 text-[var(--text-primary)] group-hover:text-[var(--accent-emerald)] transition-colors duration-200 line-clamp-3"
                  style={{ fontFamily: "var(--font-urbanist)" }}
                >
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3 mb-6">
                  {post.excerpt}
                </p>

                {/* Read more */}
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-emerald)] group-hover:gap-3 transition-all duration-200">
                  Leer artículo
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
