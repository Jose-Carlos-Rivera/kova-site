import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getPostBySlug, getAllSlugs } from "@/data/blog-posts";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      url: `https://kovamx.io/blog/${post.slug}`,
      siteName: "KOVA",
      locale: "es_MX",
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
    },
  };
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Find previous and next posts for navigation
  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-20">
        <article className="container-kova">
          <div className="max-w-3xl mx-auto">
            {/* Breadcrumb */}
            <nav className="mb-8 flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <Link
                href="/"
                className="hover:text-[var(--text-primary)] transition-colors"
              >
                Inicio
              </Link>
              <span>/</span>
              <Link
                href="/blog"
                className="hover:text-[var(--text-primary)] transition-colors"
              >
                Blog
              </Link>
              <span>/</span>
              <span className="text-[var(--text-secondary)] truncate max-w-[200px]">
                {post.title}
              </span>
            </nav>

            {/* Header */}
            <header className="mb-12">
              <time
                dateTime={post.date}
                className="text-sm font-medium uppercase tracking-wider text-[var(--accent-emerald)] mb-4 block"
              >
                {formatDate(post.date)}
              </time>
              <h1
                className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-6"
                style={{ fontFamily: "var(--font-urbanist)" }}
              >
                {post.title}
              </h1>
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                {post.excerpt}
              </p>
            </header>

            {/* Divider */}
            <div className="w-full h-px bg-[var(--border-subtle)] mb-12" />

            {/* Content */}
            <div
              className="prose-kova"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Divider */}
            <div className="w-full h-px bg-[var(--border-subtle)] my-16" />

            {/* CTA */}
            <section className="rounded-[var(--radius-xl)] border border-[var(--border-accent)] bg-[var(--bg-surface)] p-8 md:p-12 text-center">
              <h2
                className="text-2xl md:text-3xl font-bold mb-4"
                style={{ fontFamily: "var(--font-urbanist)" }}
              >
                Lleva tu inmobiliaria al siguiente nivel
              </h2>
              <p className="text-[var(--text-secondary)] mb-8 max-w-xl mx-auto">
                KOVA es el CRM con IA diseñado para asesores inmobiliarios y
                agencias en México. Automatiza el seguimiento de leads, gestiona
                tu pipeline y cierra más operaciones.
              </p>
              <a
                href="https://kovamx.io"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-spring btn-glow inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[var(--accent-emerald)] text-white font-semibold hover:bg-[var(--accent-emerald-hover)] transition-colors"
              >
                Prueba KOVA Gratis
                <svg
                  className="w-5 h-5"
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
              </a>
              <p className="text-xs text-[var(--text-muted)] mt-4">
                Sin tarjeta de crédito. Sin contratos. Configúralo en 2 minutos.
              </p>
            </section>

            {/* Post Navigation */}
            <nav className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
              {prevPost && (
                <Link
                  href={`/blog/${prevPost.slug}`}
                  className="group rounded-[var(--radius-md)] border border-[var(--border-subtle)] p-5 hover:border-[var(--border-accent)] transition-colors"
                >
                  <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
                    Anterior
                  </span>
                  <p
                    className="text-sm font-semibold mt-1 text-[var(--text-primary)] group-hover:text-[var(--accent-emerald)] transition-colors line-clamp-2"
                    style={{ fontFamily: "var(--font-urbanist)" }}
                  >
                    {prevPost.title}
                  </p>
                </Link>
              )}
              {nextPost && (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className="group rounded-[var(--radius-md)] border border-[var(--border-subtle)] p-5 hover:border-[var(--border-accent)] transition-colors md:text-right md:col-start-2"
                >
                  <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
                    Siguiente
                  </span>
                  <p
                    className="text-sm font-semibold mt-1 text-[var(--text-primary)] group-hover:text-[var(--accent-emerald)] transition-colors line-clamp-2"
                    style={{ fontFamily: "var(--font-urbanist)" }}
                  >
                    {nextPost.title}
                  </p>
                </Link>
              )}
            </nav>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
