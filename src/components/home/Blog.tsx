import Link from "next/link";

import { BookOpen } from "lucide-react";

import { BlogCard } from "@/components/blogs/BlogCard";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SectionAnnotation } from "@/components/common/SectionAnnotation";
import { getBlogs } from "@/lib/blog";

export async function Blog() {
    const posts = await getBlogs();
    const recent = posts.slice(0, 3);
    if (!recent.length) return null;

    return (
        <section aria-labelledby="blog" className="relative flow-root">
            <Reveal delay={0.2}>
                <Heading
                    as="h2"
                    id="blog"
                    Icon={<BookOpen aria-hidden="true" className="size-6" />}
                >
                    Blog
                </Heading>
                <ul className="flex flex-col gap-10 md:gap-0">
                    {recent.map((blog) => (
                        <li key={blog.slug}>
                            <Reveal delay={0.08}>
                                <BlogCard blog={blog} />
                            </Reveal>
                        </li>
                    ))}
                </ul>
                {posts.length > recent.length && (
                    <div className="my-5 flex justify-center">
                        <Link
                            href="/blog"
                            className="hover:bg-muted focus-visible:outline-ring inline-flex min-h-10 items-center rounded-lg border px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4"
                        >
                            Show all blogs
                        </Link>
                    </div>
                )}
            </Reveal>
            <SectionAnnotation section="blogs" />
        </section>
    );
}
