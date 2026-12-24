import { cache } from "react";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeft, CalendarDays } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { hasCover, publishedDate } from "@/components/blogs/BlogCard";
import { BlogTableOfContents } from "@/components/blogs/BlogTableOfContents";
import { ReadingProgress } from "@/components/blogs/ReadingProgress";
import { RelatedBlogs } from "@/components/blogs/RelatedBlogs";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { SubHeading } from "@/components/common/SubHeading";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/meta";
import { getBlogBySlug, getBlogs } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
    return (await getBlogs()).map(({ slug }) => ({ slug }));
}

const load = cache(async (slug: string) => {
    const post = await getBlogBySlug(slug);
    if (!post) notFound();
    const { image } = post.blog;
    const cover = image && (await hasCover(image)) ? image : undefined;
    return { ...post, cover };
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const { blog, cover } = await load(slug);
    const base = siteConfig.url;
    const articleUrl = base ? new URL(`/blog/${slug}`, base) : undefined;
    return {
        title: `${blog.title} | ${siteConfig.name}`,
        description: blog.desc,
        authors: [{ name: siteConfig.name }],
        ...(articleUrl && { alternates: { canonical: articleUrl } }),
        openGraph: {
            ...(articleUrl && { url: articleUrl }),
            type: "article",
            title: blog.title,
            description: blog.desc,
            publishedTime: blog.date,
            tags: blog.tags,
            ...(base && cover && { images: [new URL(cover, base)] }),
        },
    };
}

export default async function ArticlePage({ params }: Props) {
    const { slug } = await params;
    const { blog, content, cover } = await load(slug);
    return (
        <main>
            <Container className="mt-5 px-4 wrap-anywhere md:px-6 lg:px-0">
                <Link
                    href="/blog"
                    className="text-muted-foreground hover:text-foreground focus-visible:outline-ring inline-flex items-center gap-2 rounded text-sm focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                    <ArrowLeft aria-hidden="true" className="size-4" /> All
                    blogs
                </Link>
                <article id="blog-article" className="mt-8">
                    <header>
                        {blog.tags.length > 0 && (
                            <ul
                                aria-label="Tags"
                                className="text-muted-foreground flex flex-wrap gap-2 text-xs"
                            >
                                {[...new Set(blog.tags)].map((tag) => (
                                    <li
                                        key={tag}
                                        className="rounded-full border px-3 py-1"
                                    >
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                        )}
                        <Heading
                            as="h1"
                            className="text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl"
                        >
                            {blog.title}
                        </Heading>
                        <SubHeading className="mt-5 max-w-2xl leading-7">
                            {blog.desc}
                        </SubHeading>
                        <div className="text-muted-foreground mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                            <span>By {siteConfig.name}</span>
                            <time
                                dateTime={blog.date}
                                className="inline-flex items-center gap-2"
                            >
                                <CalendarDays
                                    aria-hidden="true"
                                    className="size-4"
                                />
                                {publishedDate.format(new Date(blog.date))}
                            </time>
                        </div>
                        <BlogTableOfContents key={slug} />
                    </header>
                    {cover && (
                        <div className="bg-muted relative mt-9 aspect-video overflow-hidden rounded-2xl border">
                            <Image
                                src={cover}
                                alt=""
                                fill
                                sizes="(max-width: 768px) 100vw, 768px"
                                className="object-cover"
                            />
                        </div>
                    )}
                    <Separator className="my-10" />
                    <div id="blog-content" className="project-content">
                        <MDXRemote
                            source={content}
                            options={{
                                mdxOptions: {
                                    remarkPlugins: [remarkGfm],
                                    rehypePlugins: [
                                        [rehypeSlug, { prefix: "section-" }],
                                    ],
                                },
                            }}
                        />
                    </div>
                </article>
                <ReadingProgress key={slug} />
                <RelatedBlogs current={blog} posts={await getBlogs()} />
            </Container>
        </main>
    );
}
