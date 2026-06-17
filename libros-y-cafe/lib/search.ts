import type { Article } from "@/types";
import { JSDOM } from "jsdom";

export type SearchResult = {
  article: Article;
  score: number;
  matchedIn: ("title" | "excerpt" | "content" | "tags")[];
};

function stripHtml(html: string): string {
  try {
    const dom = new JSDOM(html);
    return dom.window.document.body.textContent ?? "";
  } catch {
    return html.replace(/<[^>]+>/g, " ");
  }
}

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .trim();
}

export function searchArticles(articles: Article[], query: string): SearchResult[] {
  if (!query.trim()) return [];

  const terms = normalize(query).split(/\s+/).filter((t) => t.length > 1);
  if (terms.length === 0) return [];

  const results: SearchResult[] = [];

  for (const article of articles) {
    const normTitle = normalize(article.title);
    const normExcerpt = normalize(article.excerpt);
    const normContent = normalize(stripHtml(article.contentHtml));
    const normTags = article.tags.map(normalize).join(" ");

    let score = 0;
    const matchedIn: SearchResult["matchedIn"] = [];

    for (const term of terms) {
      if (normTitle.includes(term)) {
        score += 10;
        if (!matchedIn.includes("title")) matchedIn.push("title");
      }
      if (normTags.includes(term)) {
        score += 5;
        if (!matchedIn.includes("tags")) matchedIn.push("tags");
      }
      if (normExcerpt.includes(term)) {
        score += 3;
        if (!matchedIn.includes("excerpt")) matchedIn.push("excerpt");
      }
      if (normContent.includes(term)) {
        score += 1;
        if (!matchedIn.includes("content")) matchedIn.push("content");
      }
    }

    if (score > 0) results.push({ article, score, matchedIn });
  }

  return results.sort((a, b) => b.score - a.score);
}

export function highlightQuery(text: string, query: string): string {
  const terms = normalize(query)
    .split(/\s+/)
    .filter((t) => t.length > 1);
  if (terms.length === 0) return text;

  const pattern = terms
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  const re = new RegExp(`(${pattern})`, "gi");
  return text.replace(re, "<mark>$1</mark>");
}
