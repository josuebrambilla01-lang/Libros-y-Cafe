import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre Libros y Café",
  description:
    "Conoce la historia detrás de Libros y Café, la revista literaria digital de Adriana Muela.",
  robots: { index: true, follow: true },
};

export default function SobrePage() {
  return (
    <div className="max-w-reading mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <header className="mb-10">
        <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">Sobre</p>
        <h1 className="font-serif text-4xl font-semibold leading-tight dark:text-ink-dark">
          Libros y Café
        </h1>
      </header>

      <div className="article-content dark:text-ink-dark space-y-6 font-serif text-reading leading-relaxed">
        <p>
          <em>Libros y Café</em> es una revista digital mensual fundada por{" "}
          <strong>Adriana Muela</strong>. Aquí se escriben sobre libros, columnas personales,
          entrevistas, música, arte y las reflexiones que la vida cotidiana provoca.
        </p>

        <p>
          No es una guía de lectura ni un club de libro. Es una conversación lenta, del tipo que
          se tiene frente a una taza y con tiempo de sobra. Cada edición sale una vez al mes,
          sin prisa.
        </p>

        <h2>¿Qué vas a encontrar aquí?</h2>

        <ul>
          <li>Reseñas de libros que merece la pena leer — y algunos que no.</li>
          <li>Columnas sobre la lectura y la vida que la rodea.</li>
          <li>Entrevistas con escritoras y escritores.</li>
          <li>Música y arte que conectan con los libros de cada mes.</li>
          <li>Reflexiones sin categoría que no caben en ningún otro lugar.</li>
        </ul>

        <h2>El archivo</h2>

        <p>
          Llevamos más de nueve meses escribiendo. Todas las ediciones están disponibles aquí,
          ordenadas y buscables. Puedes{" "}
          <Link href="/lecturas" className="text-accent underline underline-offset-2">
            explorar el archivo completo
          </Link>{" "}
          o usar el{" "}
          <Link href="/buscar" className="text-accent underline underline-offset-2">
            buscador
          </Link>{" "}
          para encontrar algo específico.
        </p>

        <h2>Suscripción</h2>

        <p>
          La revista llega por correo, gratis, una vez al mes. Puedes{" "}
          <Link href="/suscribirse" className="text-accent underline underline-offset-2">
            suscribirte aquí
          </Link>{" "}
          y también seguir la publicación directamente en{" "}
          <a
            href="https://librosycafe1.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-2"
          >
            Substack ↗
          </a>
          .
        </p>
      </div>
    </div>
  );
}
