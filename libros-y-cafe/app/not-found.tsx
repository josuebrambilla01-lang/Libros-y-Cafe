import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-24 text-center">
      <p className="text-6xl mb-6">📖</p>
      <h1 className="font-serif text-4xl font-semibold dark:text-ink-dark mb-4">
        Página no encontrada
      </h1>
      <p className="text-muted dark:text-ink-dark/60 mb-8">
        Esta página no existe o fue movida.
      </p>
      <div className="flex justify-center gap-4">
        <Link
          href="/"
          className="px-5 py-2.5 bg-accent text-white rounded-full text-sm font-medium hover:bg-accent/90 transition-colors"
        >
          Ir al inicio
        </Link>
        <Link
          href="/lecturas"
          className="px-5 py-2.5 border border-line dark:border-line-dark text-ink dark:text-ink-dark rounded-full text-sm font-medium hover:border-accent hover:text-accent transition-colors"
        >
          Ver el archivo
        </Link>
      </div>
    </div>
  );
}
