import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line dark:border-line-dark mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-muted dark:text-ink-dark/50">
        <div className="flex flex-col items-center sm:items-start gap-1">
          <span className="font-serif text-ink dark:text-ink-dark font-semibold">Libros y Café</span>
          <span>© {year} Adriana Muela. Todos los derechos reservados.</span>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link href="/lecturas" className="hover:text-ink dark:hover:text-ink-dark transition-colors">Archivo</Link>
          <Link href="/buscar" className="hover:text-ink dark:hover:text-ink-dark transition-colors">Buscar</Link>
          <Link href="/sobre" className="hover:text-ink dark:hover:text-ink-dark transition-colors">Sobre</Link>
          <Link href="/suscribirse" className="hover:text-ink dark:hover:text-ink-dark transition-colors">Suscribirse</Link>
          <a
            href="https://librosycafe1.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink dark:hover:text-ink-dark transition-colors"
          >
            Substack ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}
