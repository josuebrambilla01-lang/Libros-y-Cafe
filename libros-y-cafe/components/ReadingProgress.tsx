"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Props = { articleId: string };

export function ReadingProgress({ articleId }: Props) {
  const [progress, setProgress] = useState(0);
  const [reported50, setReported50] = useState(false);
  const [reported90, setReported90] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("article-body");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height;
      const scrolled = Math.max(0, window.innerHeight - rect.top);
      const pct = Math.min(100, Math.round((scrolled / total) * 100));
      setProgress(pct);

      if (pct >= 50 && !reported50) {
        trackEvent("read_progress_50", { article_id: articleId });
        setReported50(true);
      }
      if (pct >= 90 && !reported90) {
        trackEvent("read_progress_90", { article_id: articleId });
        setReported90(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [articleId, reported50, reported90]);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-line dark:bg-line-dark"
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full bg-accent transition-all duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
