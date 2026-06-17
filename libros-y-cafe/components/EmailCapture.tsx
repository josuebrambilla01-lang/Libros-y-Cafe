"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Props = {
  variant?: "inline" | "hero";
  heading?: string;
  subheading?: string;
};

export function EmailCapture({
  variant = "inline",
  heading = "Recibe cada edición en tu correo",
  subheading = "Una vez al mes. Sin spam. Solo lecturas que importan.",
}: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    trackEvent("subscribe_click", { variant });

    try {
      // POST to Substack embed endpoint
      const res = await fetch(`https://librosycafe1.substack.com/api/v1/free?nojs=true`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
        mode: "no-cors",
      });
      // no-cors: we can't read the response, but Substack processes it
      void res;
      setStatus("success");
      trackEvent("subscribe_success", { variant });
    } catch {
      setStatus("error");
    }
  }

  if (variant === "hero") {
    return (
      <div className="bg-accent/8 dark:bg-accent/10 border border-accent/20 rounded-2xl p-8 sm:p-10 text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
          Boletín mensual
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-2 dark:text-ink-dark">
          {heading}
        </h2>
        <p className="text-muted dark:text-ink-dark/60 mb-6">{subheading}</p>
        <SubscribeForm
          email={email}
          setEmail={setEmail}
          status={status}
          onSubmit={handleSubmit}
        />
      </div>
    );
  }

  return (
    <div className="border-t border-b border-line dark:border-line-dark py-8 my-8">
      <div className="max-w-reading mx-auto">
        <p className="font-serif text-lg font-semibold mb-1 dark:text-ink-dark">{heading}</p>
        <p className="text-sm text-muted dark:text-ink-dark/60 mb-4">{subheading}</p>
        <SubscribeForm
          email={email}
          setEmail={setEmail}
          status={status}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}

function SubscribeForm({
  email,
  setEmail,
  status,
  onSubmit,
}: {
  email: string;
  setEmail: (v: string) => void;
  status: "idle" | "loading" | "success" | "error";
  onSubmit: (e: React.FormEvent) => void;
}) {
  if (status === "success") {
    return (
      <p className="text-accent font-medium">
        ¡Listo! Revisa tu correo para confirmar la suscripción.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto sm:mx-0">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="tu@correo.com"
        className="flex-1 px-4 py-2.5 rounded-lg border border-line dark:border-line-dark bg-bg dark:bg-bg-dark text-ink dark:text-ink-dark placeholder-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/40 text-sm transition-all"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="px-6 py-2.5 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 disabled:opacity-60 transition-colors whitespace-nowrap"
      >
        {status === "loading" ? "Enviando…" : "Suscribirme"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-500 mt-1 w-full">
          Algo salió mal.{" "}
          <a href="https://librosycafe1.substack.com" className="underline">
            Suscríbete directamente en Substack.
          </a>
        </p>
      )}
    </form>
  );
}
