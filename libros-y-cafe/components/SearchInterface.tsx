"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { searchArticles, highlightQuery } from "@/lib/search";
import type { Article } from "@/types";
import { trackEvent } from "@/lib/analytics";

export function SearchInterface({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ReturnType<typeof searchArticles>>([]);
  const [searched, setSearched] = useState(false);

  const onSearch = useCallback(
    (q: string) => {
      setQuery(q);
      if (q.trim().length < 2) {
        setResults([]);
        setSearched(false);
        return;
      }
      const r = searchArticles(articles, q);
      setResults(r);
      setSearched(true);
      if (q.trim().length > 2) {
        trackEvent("search_performed", { query: q, result_count: r.length });
      }
    },
    [articles]
  );

  return (
    <div>
      {/* Search input */}
      <div className="relative mb-8">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted dark:text-ink-dark/40 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Busca un tema, libro, autor…"
          autoFocus
          className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-line dark:border-line-dark bg-bg dark:bg-bg-dark text-ink dark:text-ink-dark placeholder-muted/60 dark:placeholder-ink-dark/40 focus:outline-none focus:ring-2 focus:ring-accent/40 text-base transition-all"
        />
      </div>

      {/* Results */}
      {searched && results.length === 0 && (
        <p className="text-center text-muted dark:text-ink-dark/60 py-16">
          Sin resultados para &ldquo;{query}&rdquo;. Prueba con otras palabras.
        </p>
      )}

      {results.length > 0 && (
        <>
          <p className="text-xs text-muted dark:text-ink-dark/50 mb-4">
            {results.length} resultado{results.length !== 1 ? "s" : ""} para &ldquo;{query}&rdquo;
          </p>
          <div className="divide-y divide-line dark:divide-line-dark">
            {results.map(({ article }) => {
              const date = new Date(article.publishedAt).toLocaleDateString("es-MX", {
                year: "numeric",
                month: "short",
                day: "numeric",
              });
              const excerpt = highlightQuery(article.excerpt, query);
              const title = highlightQuery(article.title, query);

              return (
                <Link
                  key={article.id}
                  href={`/lecturas/${article.slugWeb}`}
                  className="group flex gap-4 py-5 items-start"
                >
                  {article.coverImage && (
                    <div className="relative w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-line dark:bg-line-dark">
                      <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3
                      className="font-serif text-lg font-semibold leading-snug group-hover:text-accent transition-colors dark:text-ink-dark mb-1"
                      dangerouslySetInnerHTML={{ __html: title }}
                    />
                    <p
                      className="text-sm text-muted dark:text-ink-dark/60 line-clamp-2 leading-relaxed [&_mark]:bg-accent/20 [&_mark]:rounded-sm [&_mark]:px-0.5"
                      dangerouslySetInnerHTML={{ __html: excerpt }}
                    />
                    <p className="text-xs text-muted/60 dark:text-ink-dark/40 mt-1.5">{date}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}

      {!searched && (
        <div className="text-center text-muted dark:text-ink-dark/50 py-16 space-y-2">
          <p className="text-4xl">☕</p>
          <p>Escribe algo para comenzar a buscar.</p>
        </div>
      )}
    </div>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
