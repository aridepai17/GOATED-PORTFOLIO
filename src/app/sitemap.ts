import type { MetadataRoute } from "next";

import { getBlogs } from "@/lib/blog";
import { getProjects } from "@/lib/projects";
import { canonicalOrigin } from "@/lib/stats/seo";

const pages = [
    "/",
    "/projects",
    "/work",
    "/blog",
    "/resume",
    "/contact",
    "/side-quests",
    "/books",
    "/movies",
    "/designs",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const origin = canonicalOrigin();
    if (!origin) return [];

    const [projects, articles] = await Promise.all([getProjects(), getBlogs()]);
    const paths = new Set([
        ...pages,
        ...projects.map(({ slug }) => `/projects/${slug}`),
        ...articles.map(({ slug }) => `/blog/${slug}`),
    ]);

    return Array.from(paths, (path) => ({ url: new URL(path, origin).href }));
}
