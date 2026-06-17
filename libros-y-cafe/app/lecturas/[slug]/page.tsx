import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getArticles, getArticleBySlug } from "@/lib/rss";
import { ReadingProgress } from "@/components/ReadingProgress";
import { ShareQuote } from "@/components/ShareQuote";
import { EmailCapture } from "@/components/EmailCapture";

export const revalidate = 1800;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://librosycafe.com";

export async function generateStaticParams() {
  const articles = await getArticles().catch(() => []);
  return articles.map((a) => ({ slug: a.slugWeb }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: article.canonicalUrl },
    openGraph: {
      type: "article",
      url: article.canonicalUrl,
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
      authors: [article.authorName],
      images: article.coverImage
        ? [{ url: article.coverImage, width: 1200, height: 630 }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: article.coverImage ? [article.coverImage] : [],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const publishedDate = new Date(article.publishedAt).toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // JSON-LD schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: article.coverImage,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: {
      "@type": "Person",
      name: article.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "Libros y Café",
      url: SITE_URL,
    },
    url: article.canonicalUrl,
    mainEntityOfPage: article.canonicalUrl,
    wordCount: article.contentHtml.replace(/<[^>]+>/g, " ").split(/\s+/).length,
    keywords: article.tags.join(", "),
    inLanguage: "es",
  };

  return (
    <>
      <ReadingProgress articleId={article.id} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        {/* Breadcrumb */}
        <nav className="text-xs text-muted dark:text-ink-dark/50 mb-8 flex items-center gap-2">
          <a href="/" className="hover:text-accent transition-colors">Inicio</a>
          <span>›</span>
          <a href="/lecturas" className="hover:text-accent transition-colors">Archivo</a>
          <span>›</span>
          <span className="text-ink dark:text-ink-dark truncate max-w-[200px]">{article.title}</span>
        </nav>

        {/* Header */}
        <header className="max-w-reading mx-auto mb-10 space-y-4">
          {article.tags[0] && (
            <p className="text-xs font-medium uppercase tracking-widest text-accent">
              {article.tags[0]}
            </p>
          )}
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight dark:text-ink-dark">
            {article.title}
          </h1>
          {article.subtitle && (
            <p className="font-serif text-xl italic text-muted dark:text-ink-dark/60">
              {article.subtitle}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted dark:text-ink-dark/50 pt-1">
            <span>{article.authorName}</span>
            <span>·</span>
            <time dateTime={article.publishedAt}>{publishedDate}</time>
            <span>·</span>
            <span>{article.readingTimeMin} min de lectura</span>
          </div>
        </header>

        {/* Cover image */}
        {article.coverImage && (
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-12 bg-line dark:bg-line-dark">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
        )}

        {/* Body */}
        <div
          id="article-body"
          className="article-content max-w-reading mx-auto dark:text-ink-dark"
          dangerouslySetInnerHTML={{ __html: article.contentHtml }}
        />

        {/* Tags */}
        {article.tags.length > 0 && (
          <div className="max-w-reading mx-auto mt-12 pt-8 border-t border-line dark:border-line-dark">
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <a
                  key={tag}
                  href={`/lecturas?tag=${encodeURIComponent(tag)}`}
                  className="px-3 py-1 text-xs font-medium border border-line dark:border-line-dark text-muted dark:text-ink-dark/60 rounded-full hover:border-accent hover:text-accent transition-colors"
                >
                  {tag}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Source link */}
        <div className="max-w-reading mx-auto mt-6 text-sm text-muted dark:text-ink-dark/50">
          <a
            href={article.substackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            Ver en Substack ↗
          </a>
        </div>

        {/* Email capture */}
        <div className="max-w-reading mx-auto mt-12">
          <EmailCapture />
        </div>
      </article>

      <ShareQuote title={article.title} url={article.canonicalUrl} />
    </>
  );
}
