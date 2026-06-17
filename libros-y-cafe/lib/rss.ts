import Parser from "rss-parser";
import { JSDOM } from "jsdom";
import slugify from "slugify";
import { createHash } from "crypto";
import type { Article } from "@/types";

const parser = new Parser({
  customFields: {
    item: [
      ["content:encoded", "contentEncoded"],
      ["dc:creator", "creator"],
    ],
  },
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://librosycafe.com";
const RSS_URL =
  process.env.SUBSTACK_RSS_URL ??
  "https://librosycafe1.substack.com/feed";

function stableId(guid: string): string {
  return createHash("sha256").update(guid).digest("hex").slice(0, 16);
}

function makeSlug(title: string, date: string): string {
  const base = slugify(title, { lower: true, strict: true, locale: "es" });
  const year = new Date(date).getFullYear();
  return `${year}-${base}`.slice(0, 80);
}

function extractSubstackSlug(link: string): string {
  try {
    const url = new URL(link);
    const parts = url.pathname.split("/").filter(Boolean);
    return parts[parts.length - 1] ?? link;
  } catch {
    return link;
  }
}

function sanitizeHtml(raw: string): string {
  const dom = new JSDOM(raw);
  const doc = dom.window.document;

  // Remove scripts, iframes, style tags
  doc.querySelectorAll("script, iframe, style, noscript").forEach((el) => el.remove());

  // Remove Substack subscribe widgets and footer boilerplate
  doc
    .querySelectorAll(
      '[class*="subscribe"], [class*="footer"], [class*="paywall"], .captioned-button-wrap'
    )
    .forEach((el) => el.remove());

  // Add loading="lazy" to images
  doc.querySelectorAll("img").forEach((img) => {
    img.setAttribute("loading", "lazy");
    img.removeAttribute("style");
    img.removeAttribute("width");
    img.removeAttribute("height");
  });

  // Clean anchor hrefs: keep only external links and relative links
  doc.querySelectorAll("a").forEach((a) => {
    a.removeAttribute("style");
  });

  return doc.body.innerHTML;
}

function extractExcerpt(html: string, maxChars = 200): string {
  const dom = new JSDOM(html);
  const text = dom.window.document.body.textContent ?? "";
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > maxChars ? clean.slice(0, maxChars).trimEnd() + "…" : clean;
}

function extractCoverImage(html: string): string | undefined {
  const dom = new JSDOM(html);
  const img = dom.window.document.querySelector("img");
  return img?.getAttribute("src") ?? undefined;
}

function calcReadingTime(html: string): number {
  const dom = new JSDOM(html);
  const text = dom.window.document.body.textContent ?? "";
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function extractTags(categories: string[] = []): string[] {
  return categories
    .map((c) => c.trim())
    .filter((c) => c.length > 0 && c.length < 50)
    .slice(0, 6);
}

export async function fetchArticles(): Promise<Article[]> {
  const feed = await parser.parseURL(RSS_URL);

  const articles: Article[] = (feed.items ?? [])
    .filter((item) => item.title && item.link)
    .map((item) => {
      const rawHtml: string =
        (item as Record<string, string>)["contentEncoded"] ??
        item.content ??
        item.summary ??
        "";
      const contentHtml = sanitizeHtml(rawHtml);
      const publishedAt = item.pubDate
        ? new Date(item.pubDate).toISOString()
        : new Date().toISOString();
      const slugWeb = makeSlug(item.title!, publishedAt);
      const slugSubstack = extractSubstackSlug(item.link!);
      const id = stableId(item.guid ?? item.link!);

      return {
        id,
        slugWeb,
        slugSubstack,
        title: item.title!,
        subtitle: undefined,
        excerpt: extractExcerpt(contentHtml),
        contentHtml,
        coverImage: extractCoverImage(rawHtml),
        authorName:
          (item as Record<string, string>)["creator"] ??
          item.author ??
          "Adriana Muela",
        publishedAt,
        updatedAt: undefined,
        readingTimeMin: calcReadingTime(contentHtml),
        tags: extractTags(item.categories),
        canonicalUrl: `${SITE_URL}/lecturas/${slugWeb}`,
        substackUrl: item.link!,
      };
    });

  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

// Cache in module scope for ISR (revalidated by Next.js)
let _cache: { articles: Article[]; fetchedAt: number } | null = null;
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 min

export async function getArticles(): Promise<Article[]> {
  if (_cache && Date.now() - _cache.fetchedAt < CACHE_TTL_MS) {
    return _cache.articles;
  }
  const articles = await fetchArticles();
  _cache = { articles, fetchedAt: Date.now() };
  return articles;
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  const articles = await getArticles();
  return articles.find((a) => a.slugWeb === slug);
}
