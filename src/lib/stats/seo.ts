import type { Metadata } from "next";

import { heroConfig } from "@/config/hero";
import { feedOrigin, siteConfig } from "@/config/meta";

// Use the same configured origin as RSS. Never infer canonical URLs from requests.
export function canonicalOrigin() {
    const configured = feedOrigin();
    if (!configured || process.env.NODE_ENV === "development")
        return configured;

    // Production metadata requires a public HTTPS domain, never a local preview.
    const { protocol, hostname } = new URL(configured);
    const host = hostname.replace(/\.$/, "");
    if (
        protocol !== "https:" ||
        !host.includes(".") ||
        /\.(localhost|local|test|example|invalid)$/.test(host) ||
        /^[0-9.]+$/.test(host) ||
        host.startsWith("[")
    )
        return null;

    return configured;
}

const origin = canonicalOrigin();
const profile = heroConfig.socialLinks.find(({ name }) => name === "X");
const handle =
    profile &&
    new URL(profile.href).pathname.match(/^\/([a-zA-Z0-9_]{1,15})\/?$/)?.[1];

type Preview = {
    path: string;
    title: string;
    description: string;
    image?: string;
    article?: { date: string; tags: string[] };
};

export function pageMetadata({
    path,
    title,
    description,
    image,
    article,
}: Preview) {
    const url = origin ? new URL(path, origin).href : undefined;
    const preview = origin
        ? new URL(image ?? "/meta/og-img.png", origin).href
        : undefined;
    const sharing = {
        title,
        description,
        ...(preview && {
            images: [
                {
                    url: preview,
                    alt: image
                        ? title
                        : siteConfig.name + " - Software Engineer",
                },
            ],
        }),
    };
    return {
        title,
        description,
        ...(url && { alternates: { canonical: url } }),
        ...(article && { authors: [{ name: siteConfig.name }] }),
        openGraph: {
            ...sharing,
            siteName: siteConfig.name,
            ...(url && { url }),
            ...(article
                ? {
                      type: "article" as const,
                      publishedTime: article.date,
                      tags: article.tags,
                  }
                : { type: "website" as const }),
        },
        twitter: {
            ...sharing,
            card: preview ? "summary_large_image" : "summary",
            ...(handle && { creator: "@" + handle }),
        },
    } satisfies Metadata;
}

export function personData(description: string) {
    const person = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: siteConfig.name,
        jobTitle: heroConfig.professions[0],
        description,
        ...(origin && { url: new URL("/", origin).href }),
        sameAs: heroConfig.socialLinks.map(({ href }) => href),
    };
    return JSON.stringify(person).replaceAll("<", "\\u003c");
}
