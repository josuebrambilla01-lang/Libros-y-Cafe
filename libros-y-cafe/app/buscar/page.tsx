import type { Metadata } from "next";
import { getArticles } from "@/lib/rss";
import { SearchInterface } from "@/components/SearchInterface";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "Buscar",
  description: "Busca en el archivo de Libros y Café: artículos, reseñas, columnas y reflexiones.",
  robots: { index: true, follow: true },
};

export default async function SearchPage() {
  const articles = await getArticles().catch(() => []);
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <header className="mb-10">
        <h1 className="font-serif text-4xl font-semibold dark:text-ink-dark mb-2">Buscar</h1>
        <p className="text-muted dark:text-ink-dark/60">
          Explora {articles.length} lecturas del archivo.
        </p>
      </header>
      <SearchInterface articles={articles} />
    </div>
  );
}
