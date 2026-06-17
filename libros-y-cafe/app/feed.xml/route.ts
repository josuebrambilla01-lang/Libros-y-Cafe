import { getArticles } from "@/lib/rss";
import { NextResponse } from "next/server";

export const revalidate = 1800;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://librosycafe.com";

export async function GET() {
  const articles = await getArticles().catch(() => []);

  const items = articles
    .slice(0, 20)
    .map(
      (a) => `
    <item>
      <title><![CDATA[${a.title}]]></title>
      <link>${a.canonicalUrl}</link>
      <guid isPermaLink="true">${a.canonicalUrl}</guid>
      <pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>
      <description><![CDATA[${a.excerpt}]]></description>
      <author>${a.authorName}</author>
      ${a.tags.map((t) => `<category>${t}</category>`).join("\n      ")}
    </item>`
    )
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Libros y Café</title>
    <link>${SITE_URL}</link>
    <description>Una revista digital mensual sobre libros, columnas, entrevistas, música, arte y reflexiones. Por Adriana Muela.</description>
    <language>es-mx</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${items}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "s-maxage=1800, stale-while-revalidate",
    },
  });
}
