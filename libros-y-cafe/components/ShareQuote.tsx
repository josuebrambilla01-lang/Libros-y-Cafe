"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Props = { title: string; url: string };

export function ShareQuote({ title, url }: Props) {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; text: string } | null>(null);
  const hideTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function onMouseUp() {
      const selection = window.getSelection();
      const text = selection?.toString().trim();
      if (!text || text.length < 10) {
        setTooltip(null);
        return;
      }

      const range = selection!.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      setTooltip({
        x: rect.left + rect.width / 2 + window.scrollX,
        y: rect.top + window.scrollY - 8,
        text,
      });
    }

    document.addEventListener("mouseup", onMouseUp);
    return () => document.removeEventListener("mouseup", onMouseUp);
  }, []);

  function shareTwitter() {
    if (!tooltip) return;
    const tweet = `"${tooltip.text}" — ${title}\n${url}`;
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweet)}`,
      "_blank",
      "noopener,noreferrer,width=550,height=420"
    );
    trackEvent("quote_shared", { method: "twitter", url });
    setTooltip(null);
  }

  async function copyQuote() {
    if (!tooltip) return;
    await navigator.clipboard.writeText(`"${tooltip.text}" — ${title}\n${url}`);
    trackEvent("quote_shared", { method: "copy", url });
    if (hideTimeout.current) clearTimeout(hideTimeout.current);
    hideTimeout.current = setTimeout(() => setTooltip(null), 1500);
  }

  if (!tooltip) return null;

  return (
    <div
      className="fixed z-50 -translate-x-1/2 -translate-y-full"
      style={{ left: tooltip.x, top: tooltip.y }}
    >
      <div className="flex items-center gap-1 bg-ink dark:bg-ink-dark text-bg dark:text-bg-dark rounded-lg shadow-lg px-2 py-1.5 text-xs font-sans whitespace-nowrap">
        <button
          onClick={shareTwitter}
          className="px-2 py-0.5 hover:text-accent dark:hover:text-accent transition-colors"
        >
          Compartir
        </button>
        <span className="text-muted/40">|</span>
        <button
          onClick={copyQuote}
          className="px-2 py-0.5 hover:text-accent dark:hover:text-accent transition-colors"
        >
          Copiar
        </button>
      </div>
      {/* Arrow */}
      <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-ink dark:border-t-ink-dark" />
    </div>
  );
}
