import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { hasCover } from "@/components/blogs/BlogCard";
import type { Blog } from "@/types/blog";

function topics(post: Blog) {
    return new Set(post.tags.map((tag) => tag.toLowerCase()));
}

export function RelatedBlogs({
    current,
    posts,
}: {
    current: Blog;
    posts: Blog[];
}) {
    const tags = topics(current);
    if (!tags.size) return null;
    // Stable sorting preserves the loader's newest-first order for ties.
    const matches = posts
        .filter((post) => post.slug !== current.slug)
        .map((post) => ({
            post,
            score: [...topics(post)].filter((tag) => tags.has(tag)).length,
        }))
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 2);
    if (!matches.length) return null;
    return (
        <section aria-labelledby="related" className="mt-16 border-t pt-10">
            <p className="text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase">
                Keep reading
            </p>
            <h2
                id="related"
                className="mt-2 mb-6 text-2xl font-semibold tracking-tight"
            >
                Related articles
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
                {matches.map(({ post }) => (
                    <Suggestion key={post.slug} post={post} />
                ))}
            </div>
        </section>
    );
}

async function Suggestion({ post }: { post: Blog }) {
    const { slug, title, desc, image, tags } = post;
    return (
        <Link
            href={`/blog/${slug}`}
            className="group hover:bg-muted/30 focus-visible:outline-ring min-w-0 rounded-xl border p-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
        >
            {image && (await hasCover(image)) && (
                <div className="relative mb-4 aspect-video overflow-hidden rounded-lg">
                    <Image
                        src={image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, 380px"
                        className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105"
                    />
                </div>
            )}
            <h3 className="flex justify-between gap-3 leading-6 font-medium">
                {title}
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </h3>
            <p className="text-muted-foreground mt-2 line-clamp-2 text-sm leading-6">
                {desc}
            </p>
            <div className="text-muted-foreground mt-4 flex flex-wrap gap-2 text-xs">
                {[...new Set(tags)].slice(0, 3).map((tag) => (
                    <span key={tag} className="rounded-md border px-2 py-1">
                        {tag}
                    </span>
                ))}
            </div>
        </Link>
    );
}
