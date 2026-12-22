import { BookOpen } from "lucide-react";

import { BlogCard } from "@/components/blogs/BlogCard";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { getBlogs } from "@/lib/blog";

export async function Blog() {
    const recent = (await getBlogs()).slice(0, 3);
    if (!recent.length) return null;

    return (
        <Reveal delay={0.2}>
            <section aria-labelledby="blog">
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
            </section>
        </Reveal>
    );
}
