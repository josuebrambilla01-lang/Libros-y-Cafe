import type { Metadata } from "next";
import { EmailCapture } from "@/components/EmailCapture";

export const metadata: Metadata = {
  title: "Suscribirse",
  description: "Recibe Libros y Café en tu correo cada mes. Gratis.",
  robots: { index: true, follow: true },
};

export default function SuscribirsePage() {
  return (
    <div className="max-w-reading mx-auto px-4 sm:px-6 py-10 sm:py-24 text-center">
      <p className="text-xs font-medium uppercase tracking-widest text-accent mb-4">Boletín mensual</p>
      <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight dark:text-ink-dark mb-4">
        Una revista para lectores
      </h1>
      <p className="text-lg text-muted dark:text-ink-dark/60 mb-10 leading-relaxed">
        Cada mes: reseñas, reflexiones, entrevistas y los libros que importan.
        Sin spam. Puedes darte de baja cuando quieras.
      </p>

      <div className="max-w-sm mx-auto">
        <EmailCapture
          variant="inline"
          heading=""
          subheading=""
        />
      </div>

      <p className="text-xs text-muted dark:text-ink-dark/40 mt-8">
        O suscríbete directamente en{" "}
        <a
          href="https://librosycafe1.substack.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-accent transition-colors"
        >
          Substack
        </a>
        .
      </p>
    </div>
  );
}
