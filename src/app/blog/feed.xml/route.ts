import { siteConfig } from "@/config/meta";
import { getBlogs } from "@/lib/blog";

function feedOrigin() {
    const base = siteConfig.url;
    if (!base) {
        return process.env.NODE_ENV === "development"
            ? "http://localhost:3000"
            : null;
    }
    try {
        const url = new URL(base);
        if (
            !["https:", "http:"].includes(url.protocol) ||
            url.username ||
            url.password ||
            url.pathname !== "/" ||
            url.search ||
            url.hash
        )
            return null;
        return url.origin;
    } catch {
        return null;
    }
}

function xml(value: string) {
    // XML 1.0 excludes most control characters and unpaired surrogates.
    return value
        .replace(
            /[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu,
            ""
        )
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&apos;");
}

export async function GET() {
    const origin = feedOrigin();
    if (!origin) {
        return new Response("RSS feed unavailable. Check SITE_URL.", {
            status: 503,
            headers: { "Cache-Control": "no-store" },
        });
    }

    const posts = await getBlogs();
    const entries = posts.map(({ title, slug, desc, date }) => {
        const link = xml(new URL(`/blog/${slug}`, origin).href);
        return [
            "<item>",
            `<title>${xml(title)}</title>`,
            `<link>${link}</link>`,
            `<guid isPermaLink="true">${link}</guid>`,
            `<description>${xml(desc)}</description>`,
            `<pubDate>${new Date(date).toUTCString()}</pubDate>`,
            "</item>",
        ].join("\n");
    });

    const feed = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
        "<channel>",
        `<title>${xml(siteConfig.name)} | Blog</title>`,
        `<link>${xml(origin)}/blog</link>`,
        `<description>Latest articles by ${xml(siteConfig.name)}</description>`,
        "<language>en</language>",
        `<atom:link href="${xml(origin)}/blog/feed.xml" rel="self" type="application/rss+xml" />`,
        ...entries,
        "</channel>",
        "</rss>",
    ].join("\n");

    return new Response(feed, {
        headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
        },
    });
}
