import Link from "next/link";
import { getArticles } from "@/lib/rss";
import { ArticleCard } from "@/components/ArticleCard";
import { EmailCapture } from "@/components/EmailCapture";

export const revalidate = 1800; // 30 min ISR

export default async function HomePage() {
  let articles = await getArticles().catch(() => []);
  const featured = articles[0];
  const rest = articles.slice(1, 7);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-20">
      {/* Hero */}
      <section className="text-center space-y-4 max-w-2xl mx-auto">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">
          Revista literaria
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-semibold leading-tight dark:text-ink-dark">
          Libros y Café
        </h1>
        <p className="text-lg text-muted dark:text-ink-dark/60 leading-relaxed">
          Una mirada a la lectura, el arte y la vida cotidiana.<br />
          Por <span className="text-ink dark:text-ink-dark font-medium">Adriana Muela</span>.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            href="/suscribirse"
            className="px-6 py-3 bg-accent text-white rounded-full font-medium text-sm hover:bg-accent/90 transition-colors"
          >
            Suscribirse gratis
          </Link>
          <Link
            href="/lecturas"
            className="px-6 py-3 border border-line dark:border-line-dark text-ink dark:text-ink-dark rounded-full font-medium text-sm hover:border-accent hover:text-accent transition-colors"
          >
            Ver el archivo
          </Link>
        </div>
      </section>

      {/* Featured article */}
      {featured && (
        <section>
          <div className="flex items-center gap-4 mb-8">
            <span className="text-xs font-medium uppercase tracking-widest text-muted dark:text-ink-dark/50">
              Última edición
            </span>
            <div className="flex-1 h-px bg-line dark:bg-line-dark" />
          </div>
          <ArticleCard article={featured} featured />
        </section>
      )}

      {/* Recent articles */}
      {rest.length > 0 && (
        <section>
          <div className="flex items-center gap-4 mb-2">
            <span className="text-xs font-medium uppercase tracking-widest text-muted dark:text-ink-dark/50">
              Lecturas recientes
            </span>
            <div className="flex-1 h-px bg-line dark:bg-line-dark" />
          </div>
          <div className="divide-y divide-line dark:divide-line-dark">
            {rest.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/lecturas"
              className="text-sm font-medium text-accent hover:underline underline-offset-4"
            >
              Ver todo el archivo →
            </Link>
          </div>
        </section>
      )}

      {/* Email capture */}
      <section>
        <EmailCapture
          variant="hero"
          heading="Una revista para lectores curiosos"
          subheading="Cada mes: reseñas, reflexiones y descubrimientos. Directamente en tu correo."
        />
      </section>
    </div>
  );
}
