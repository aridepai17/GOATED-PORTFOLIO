import Image from "next/image";
import Link from "next/link";

import { ArrowRight, CalendarDays } from "lucide-react";
import { stat } from "node:fs/promises";
import path from "node:path";

import { Heading } from "@/components/common/Heading";
import type { Blog } from "@/types/blog";

export const publishedDate = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
});

export async function hasCover(image: string) {
    try {
        return (await stat(path.join(process.cwd(), "public", image))).isFile();
    } catch {
        return false;
    }
}

export async function BlogCard({
    blog,
    indexPage = false,
}: {
    blog: Blog;
    indexPage?: boolean;
}) {
    const { title, desc, date, image } = blog;
    return (
        <article className={indexPage ? undefined : "mt-7"}>
            <Link
                href={`/blog/${blog.slug}`}
                aria-label={`Read ${title}`}
                className="group focus-visible:outline-ring flex flex-col gap-4 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 sm:flex-row sm:items-center sm:gap-8"
            >
                <div className="min-w-0 flex-1 space-y-2 wrap-anywhere">
                    <Heading
                        as={indexPage ? "h2" : "h3"}
                        className="group-hover:text-muted-foreground mt-0 text-lg transition-colors sm:text-lg"
                    >
                        {title}
                    </Heading>
                    <p className="text-muted-foreground line-clamp-1 max-w-xl text-xs sm:text-sm">
                        {desc}
                    </p>
                    <time
                        dateTime={date}
                        className="text-muted-foreground flex items-center gap-1.5 text-xs sm:text-sm"
                    >
                        <CalendarDays
                            aria-hidden="true"
                            className="size-3.5 shrink-0 sm:size-4"
                        />
                        {publishedDate.format(new Date(date))}
                    </time>
                    {indexPage && blog.tags.length > 0 && (
                        <ul aria-label="Tags" className="flex flex-wrap gap-2">
                            {blog.tags.map((tag) => (
                                <li
                                    key={tag}
                                    className="text-muted-foreground rounded-md border px-2 py-0.5 text-xs"
                                >
                                    {tag}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                {!indexPage && image && (await hasCover(image)) && (
                    <Image
                        src={image}
                        alt=""
                        width={128}
                        height={80}
                        className="h-12 w-16 shrink-0 rounded-lg object-cover sm:h-20 sm:w-32"
                    />
                )}
                <span
                    aria-hidden="true"
                    className="text-muted-foreground group-hover:text-foreground flex shrink-0 items-center gap-1 text-xs sm:text-sm"
                >
                    Read more{" "}
                    <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </span>
            </Link>
        </article>
    );
}
