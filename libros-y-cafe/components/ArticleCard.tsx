import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/types";

type Props = {
  article: Article;
  featured?: boolean;
};

export function ArticleCard({ article, featured = false }: Props) {
  const date = new Date(article.publishedAt).toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  if (featured) {
    return (
      <Link href={`/lecturas/${article.slugWeb}`} className="group block">
        <article className="grid sm:grid-cols-2 gap-8 items-center">
          {article.coverImage && (
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-line dark:bg-line-dark">
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
          )}
          <div className="flex flex-col gap-3">
            {article.tags[0] && (
              <span className="text-xs font-medium uppercase tracking-widest text-accent">
                {article.tags[0]}
              </span>
            )}
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight group-hover:text-accent transition-colors dark:text-ink-dark">
              {article.title}
            </h2>
            {article.subtitle && (
              <p className="text-lg text-muted dark:text-ink-dark/60 font-serif italic">
                {article.subtitle}
              </p>
            )}
            <p className="text-muted dark:text-ink-dark/60 leading-relaxed line-clamp-3">
              {article.excerpt}
            </p>
            <div className="flex items-center gap-3 text-sm text-muted dark:text-ink-dark/50 mt-1">
              <span>{article.authorName}</span>
              <span>·</span>
              <time dateTime={article.publishedAt}>{date}</time>
              <span>·</span>
              <span>{article.readingTimeMin} min</span>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/lecturas/${article.slugWeb}`} className="group block">
      <article className="flex gap-4 py-6 border-b border-line dark:border-line-dark last:border-0">
        {article.coverImage && (
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-lg overflow-hidden bg-line dark:bg-line-dark">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="96px"
            />
          </div>
        )}
        <div className="flex flex-col gap-1.5 min-w-0">
          {article.tags[0] && (
            <span className="text-xs font-medium uppercase tracking-widest text-accent">
              {article.tags[0]}
            </span>
          )}
          <h3 className="font-serif text-lg sm:text-xl font-semibold leading-snug group-hover:text-accent transition-colors dark:text-ink-dark line-clamp-2">
            {article.title}
          </h3>
          <p className="text-sm text-muted dark:text-ink-dark/60 line-clamp-2 leading-relaxed">
            {article.excerpt}
          </p>
          <div className="flex items-center gap-2 text-xs text-muted dark:text-ink-dark/50 mt-0.5">
            <time dateTime={article.publishedAt}>{date}</time>
            <span>·</span>
            <span>{article.readingTimeMin} min de lectura</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
