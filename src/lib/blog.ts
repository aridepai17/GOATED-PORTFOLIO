import matter from "gray-matter";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import "server-only";
import { z } from "zod";

import type { Blog } from "@/types/blog";

const directory = path.join(process.cwd(), "src/data/blog");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const text = z.string().trim().min(1);
const metadata = z.object({
    title: text,
    desc: text,
    image: z
        .string()
        .trim()
        .regex(
            /^\/blog\/[\w-]+(?:\/[\w-]+)*\.(?:avif|jpe?g|png|webp|gif)$/,
            "Use a local /blog/ cover path"
        )
        .optional(),
    tags: z.array(text).default([]),
    date: z.iso.date(),
    isPublished: z.literal(true),
});

async function filenames() {
    const entries = await readdir(directory, { withFileTypes: true });
    return entries
        .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
        .map((entry) => entry.name);
}

async function readPost(file: string) {
    const source = await readFile(path.join(directory, file), "utf8");
    try {
        if (!/^---\r?\n/.test(source)) return null;
        const { data, content } = matter(source);
        if (data.isPublished !== true) return null;

        const slug = file.slice(0, -4);
        if (!slugPattern.test(slug))
            throw new Error("Use a lowercase kebab-case filename");
        if (!content.trim())
            throw new Error("Published posts need an MDX body");
        const blog: Blog = { slug, ...metadata.parse(data) };
        return { blog, content: content.trim() };
    } catch (error) {
        throw new Error(
            `${file}: ${error instanceof Error ? error.message : String(error)}`
        );
    }
}

export async function getBlogs(): Promise<Blog[]> {
    const posts: Blog[] = [];
    for (const file of await filenames()) {
        const post = await readPost(file);
        if (post) posts.push(post.blog);
    }
    return posts.sort(
        (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
    );
}

export async function getBlogBySlug(slug: string) {
    if (!slugPattern.test(slug)) return null;
    const file = `${slug}.mdx`;
    // Match the exact directory entry even on case-insensitive filesystems.
    if (!(await filenames()).includes(file)) return null;
    return readPost(file);
}
