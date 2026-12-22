import type { Metadata } from "next";

import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/meta";
import { movies } from "@/lib/personal";

const description = "Films and shows I keep recommending to friends.";

export const metadata: Metadata = {
    title: `Movies | ${siteConfig.name}`,
    description,
};

export default function MoviesPage() {
    const picks = movies.filter(({ title }) => title.trim().length > 0);

    return (
        <main>
            <Container className="mt-5 px-4 md:px-6 lg:px-0">
                <Reveal>
                    <Heading as="h1">Movies</Heading>
                    <SubHeading>{description}</SubHeading>
                    <Separator className="mt-10 mb-5" />
                </Reveal>
                {picks.length === 0 ? (
                    <p className="text-muted-foreground py-12 text-center text-sm">
                        No recommendations yet.
                    </p>
                ) : (
                    <ul className="my-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {picks.map(({ title, year }, index) => (
                            <li
                                key={`${title}-${year}-${index}`}
                                className="min-w-0"
                            >
                                <Reveal
                                    delay={Math.min(index, 7) * 0.08}
                                    className="rounded-xl bg-neutral-100 px-5 py-3 ring ring-neutral-300 dark:bg-neutral-900 dark:ring-neutral-700"
                                >
                                    <h2 className="font-semibold wrap-anywhere">
                                        {title.trim()}
                                    </h2>
                                    {year !== undefined &&
                                        Number.isInteger(year) &&
                                        year >= 1000 &&
                                        year <= 9999 && (
                                            <SubHeading className="mt-1">
                                                {year}
                                            </SubHeading>
                                        )}
                                </Reveal>
                            </li>
                        ))}
                    </ul>
                )}
            </Container>
        </main>
    );
}
