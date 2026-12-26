import type { MetadataRoute } from "next";

import { canonicalOrigin } from "@/lib/stats/seo";

export default function robots(): MetadataRoute.Robots {
    const origin = canonicalOrigin();
    return {
        rules: { userAgent: "*", allow: "/", disallow: "/api/" },
        ...(origin && { sitemap: new URL("/sitemap.xml", origin).href }),
    };
}
