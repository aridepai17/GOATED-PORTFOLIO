import Image from "next/image";

import { readdir } from "node:fs/promises";
import path from "node:path";

import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/meta";
import { Movie, movies } from "@/lib/personal";
import { pageMetadata } from "@/lib/stats/seo";

const description = "Films and shows I keep recommending to friends.";

export const metadata = pageMetadata({
    path: "/movies",
    title: `Movies | ${siteConfig.name}`,
    description,
});

async function availableCovers() {
    const covers = new Map<string, `/movies/${string}`>();
    try {
        const files = await readdir(
            path.join(process.cwd(), "public", "movies"),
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
                    `/movies/${file.name}`,
                    `/movies/${encodeURIComponent(file.name)}`
                );
            }
        }
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
    return covers;
}

function groupMovies(covers: Map<string, `/movies/${string}`>) {
    const shelves = new Map<string, { label: string; items: Movie[] }>();
    for (const movie of movies) {
        const title = movie.title.trim();
        if (!title) continue;
        const label = movie.category?.trim() || "Uncategorized";
        const key = label.toLowerCase();
        const shelf = shelves.get(key);
        const item: Movie = {
            ...movie,
            title,
            imageUrl: movie.imageUrl && covers.get(movie.imageUrl),
        };
        if (shelf) shelf.items.push(item);
        else shelves.set(key, { label, items: [item] });
    }
    return Array.from(shelves.values());
}

export default async function MoviesPage() {
    const shelves = groupMovies(await availableCovers());

    return (
        <main>
            <Container className="mt-5 px-4 md:px-6 lg:px-0">
                <Reveal>
                    <Heading as="h1">Movies</Heading>
                    <SubHeading>{description}</SubHeading>
                    <Separator className="mt-10 mb-5" />
                </Reveal>
                {shelves.length === 0 && (
                    <p className="text-muted-foreground py-12 text-center text-sm">
                        No recommendations yet.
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
                                        ({ title, imageUrl }, position) => (
                                            <li
                                                key={`${title}-${position}`}
                                                className="group min-w-0"
                                            >
                                                <div className="bg-muted relative mb-3 grid aspect-[2/3] place-items-center overflow-hidden rounded-lg">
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
                                                        <div className="text-muted-foreground size-7">
                                                            🎬
                                                        </div>
                                                    )}
                                                </div>
                                                <h3 className="mt-3 font-semibold wrap-anywhere">
                                                    {title}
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
