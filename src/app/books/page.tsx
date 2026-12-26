import Image from "next/image";

import { BookOpen } from "lucide-react";
import { readdir } from "node:fs/promises";
import path from "node:path";

import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/meta";
import { books } from "@/lib/personal";
import { pageMetadata } from "@/lib/stats/seo";

const description = "A shelf of books I keep coming back to.";

export const metadata = pageMetadata({
    path: "/books",
    title: `Books | ${siteConfig.name}`,
    description,
});

async function availableCovers() {
    const covers = new Map<string, `/books/${string}`>();
    try {
        const files = await readdir(
            path.join(process.cwd(), "public", "books"),
            {
                withFileTypes: true,
            }
        );
        for (const file of files) {
            if (
                file.isFile() &&
                /\.(?:avif|webp|png|jpe?g)$/i.test(file.name)
            ) {
                covers.set(
                    `/books/${file.name}`,
                    `/books/${encodeURIComponent(file.name)}`
                );
            }
        }
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
    return covers;
}

function groupBooks(covers: Map<string, `/books/${string}`>) {
    const shelves = new Map<string, { label: string; items: typeof books }>();
    for (const book of books) {
        const name = book.name.trim();
        const label = book.category.trim();
        if (!name || !label) continue;
        const key = label.toLowerCase();
        const shelf = shelves.get(key);
        const item = {
            ...book,
            name,
            imageUrl: book.imageUrl && covers.get(book.imageUrl),
        };
        if (shelf) shelf.items.push(item);
        else shelves.set(key, { label, items: [item] });
    }
    return Array.from(shelves.values());
}

export default async function BooksPage() {
    const shelves = groupBooks(await availableCovers());

    return (
        <main>
            <Container className="mt-5 px-4 md:px-6 lg:px-0">
                <Reveal>
                    <Heading as="h1">Books</Heading>
                    <SubHeading>{description}</SubHeading>
                    <Separator className="mt-10 mb-5" />
                </Reveal>
                {shelves.length === 0 && (
                    <p className="text-muted-foreground py-12 text-center text-sm">
                        No books on the shelf yet.
                    </p>
                )}
                <div className="space-y-10">
                    {shelves.map(({ label, items }, index) => (
                        <Reveal
                            key={label}
                            delay={0.1 + Math.min(index, 5) * 0.08}
                        >
                            <section aria-labelledby={`shelf-${index}`}>
                                <Heading
                                    as="h2"
                                    id={`shelf-${index}`}
                                    className="wrap-anywhere"
                                >
                                    {label}
                                </Heading>
                                <ul className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                                    {items.map(
                                        ({ name, imageUrl }, position) => (
                                            <li
                                                key={`${name}-${position}`}
                                                className="group min-w-0"
                                            >
                                                <div className="bg-muted relative grid aspect-[2/3] place-items-center overflow-hidden rounded-lg">
                                                    {imageUrl ? (
                                                        <Image
                                                            src={imageUrl}
                                                            loading={
                                                                index === 0 &&
                                                                position === 0
                                                                    ? "eager"
                                                                    : "lazy"
                                                            }
                                                            alt=""
                                                            fill
                                                            sizes="(min-width: 1024px) 138px, (min-width: 768px) 165px, (min-width: 640px) 33vw, 50vw"
                                                            className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                                                        />
                                                    ) : (
                                                        <BookOpen
                                                            aria-hidden="true"
                                                            className="text-muted-foreground size-7"
                                                        />
                                                    )}
                                                </div>
                                                <h3 className="mt-3 text-sm leading-snug font-medium wrap-anywhere">
                                                    {name}
                                                </h3>
                                            </li>
                                        )
                                    )}
                                </ul>
                            </section>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </main>
    );
}
