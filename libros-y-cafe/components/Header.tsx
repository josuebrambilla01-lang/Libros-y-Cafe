"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/ThemeProvider";

const NAV = [
  { href: "/lecturas", label: "Archivo" },
  { href: "/buscar", label: "Buscar" },
  { href: "/sobre", label: "Sobre" },
  { href: "/suscribirse", label: "Suscribirse" },
];

export function Header() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-50 bg-bg/90 dark:bg-bg-dark/90 backdrop-blur-sm border-b border-line dark:border-line-dark transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Wordmark */}
        <Link
          href="/"
          className="font-serif text-lg font-semibold tracking-tight text-ink dark:text-ink-dark hover:text-accent dark:hover:text-accent transition-colors shrink-0"
        >
          Libros y Café
        </Link>

        {/* Nav */}
        <nav className="hidden sm:flex items-center gap-6">
          {NAV.map(({ href, label }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`text-sm transition-colors ${
                  active
                    ? "text-accent font-medium"
                    : "text-muted dark:text-ink-dark/60 hover:text-ink dark:hover:text-ink-dark"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            className="w-8 h-8 flex items-center justify-center rounded-full text-muted dark:text-ink-dark/60 hover:text-ink dark:hover:text-ink-dark hover:bg-line dark:hover:bg-line-dark transition-all"
          >
            {theme === "dark" ? (
              <SunIcon />
            ) : (
              <MoonIcon />
            )}
          </button>

          {/* Mobile suscribirse CTA */}
          <Link
            href="/suscribirse"
            className="sm:hidden text-xs font-medium bg-accent text-white px-3 py-1.5 rounded-full hover:bg-accent/90 transition-colors"
          >
            Suscribirse
          </Link>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="sm:hidden border-t border-line dark:border-line-dark px-4 py-2 flex gap-4 overflow-x-auto">
        {NAV.slice(0, 3).map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`text-sm whitespace-nowrap transition-colors ${
              pathname.startsWith(href)
                ? "text-accent font-medium"
                : "text-muted dark:text-ink-dark/60"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>
    </header>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}
