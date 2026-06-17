import type { Metadata } from "next";
import { getArticles } from "@/lib/rss";
import { ArticleCard } from "@/components/ArticleCard";

export const revalidate = 1800;

const PER_PAGE = 12;

export const metadata: Metadata = {
  title: "Archivo",
  description: "Todas las ediciones y artículos de Libros y Café, la revista literaria de Adriana Muela.",
  robots: { index: true, follow: true },
};

export default async function ArchivePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; tag?: string }>;
}) {
  const { page: pageParam, tag } = await searchParams;
  const page = Math.max(1, parseInt(pageParam ?? "1", 10));
  const articles = await getArticles().catch(() => []);

  const filtered = tag
    ? articles.filter((a) => a.tags.some((t) => t.toLowerCase() === tag.toLowerCase()))
    : articles;

  const total = filtered.length;
  const totalPages = Math.ceil(total / PER_PAGE);
  const slice = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // Collect all tags for filter UI
  const allTags = Array.from(new Set(articles.flatMap((a) => a.tags))).sort();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <header className="mb-10">
        <h1 className="font-serif text-4xl font-semibold dark:text-ink-dark mb-2">Archivo</h1>
        <p className="text-muted dark:text-ink-dark/60">
          {total} {total === 1 ? "lectura" : "lecturas"} publicadas
        </p>
      </header>

      {/* Tag filters */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10">
          <a
            href="/lecturas"
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
              !tag
                ? "bg-accent text-white border-accent"
                : "border-line dark:border-line-dark text-muted dark:text-ink-dark/60 hover:border-accent hover:text-accent"
            }`}
          >
            Todas
          </a>
          {allTags.map((t) => (
            <a
              key={t}
              href={`/lecturas?tag=${encodeURIComponent(t)}`}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                tag === t
                  ? "bg-accent text-white border-accent"
                  : "border-line dark:border-line-dark text-muted dark:text-ink-dark/60 hover:border-accent hover:text-accent"
              }`}
            >
              {t}
            </a>
          ))}
        </div>
      )}

      {/* Articles list */}
      {slice.length === 0 ? (
        <p className="text-muted dark:text-ink-dark/60 py-20 text-center">
          No se encontraron artículos.
        </p>
      ) : (
        <div className="divide-y divide-line dark:divide-line-dark">
          {slice.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="flex justify-center items-center gap-2 mt-12">
          {page > 1 && (
            <a
              href={`/lecturas?page=${page - 1}${tag ? `&tag=${encodeURIComponent(tag)}` : ""}`}
              className="px-4 py-2 rounded-lg border border-line dark:border-line-dark text-sm text-muted dark:text-ink-dark/60 hover:border-accent hover:text-accent transition-colors"
            >
              ← Anterior
            </a>
          )}
          <span className="text-sm text-muted dark:text-ink-dark/50 px-3">
            {page} / {totalPages}
          </span>
          {page < totalPages && (
            <a
              href={`/lecturas?page=${page + 1}${tag ? `&tag=${encodeURIComponent(tag)}` : ""}`}
              className="px-4 py-2 rounded-lg border border-line dark:border-line-dark text-sm text-muted dark:text-ink-dark/60 hover:border-accent hover:text-accent transition-colors"
            >
              Siguiente →
            </a>
          )}
        </nav>
      )}
    </div>
  );
}
