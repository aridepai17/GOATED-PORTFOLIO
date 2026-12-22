import { heroConfig } from "@/config/hero";

const siteUrl = process.env.SITE_URL?.trim().replace(/\/+$/, "");

export const siteConfig = {
    name: heroConfig.name,
    description: heroConfig.description,
    url: siteUrl || undefined,
};

export function feedOrigin(requestOrigin?: string) {
    const base = requestOrigin ?? siteConfig.url;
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
