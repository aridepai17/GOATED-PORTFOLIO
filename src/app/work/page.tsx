import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { ExperienceDetails } from "@/components/home/Experience";
import { Separator } from "@/components/ui/separator";
import { experience } from "@/config/experience";
import { siteConfig } from "@/config/meta";

const description =
    "My research and engineering work, the tools I used and what I built.";

export const metadata: Metadata = {
    title: `Work Experience | ${siteConfig.name}`,
    description,
    ...(siteConfig.url && {
        alternates: { canonical: `${siteConfig.url}/work` },
    }),
};

export default function WorkPage() {
    const hasRoles = experience.length > 0;
    return (
        <main>
            <Container className="mt-5 px-4 md:px-6 lg:px-0">
                <Reveal>
                    <Heading as="h1">Work Experience</Heading>
                    <SubHeading>
                        {hasRoles
                            ? description
                            : "No work experience published yet."}
                    </SubHeading>
                    <Separator className="mt-10" />
                </Reveal>
                {hasRoles && (
                    <div className="mt-10 flex flex-col gap-8">
                        {experience.map((entry, index) => (
                            <Reveal
                                key={entry.id}
                                delay={0.1 + Math.min(index, 3) * 0.08}
                            >
                                <article
                                    className="py-2 wrap-anywhere"
                                    aria-labelledby={entry.id}
                                >
                                    <header className="flex flex-col justify-between gap-2 sm:flex-row sm:gap-4">
                                        <div className="min-w-0">
                                            <h2
                                                className="font-bold"
                                                id={entry.id}
                                            >
                                                {entry.company}
                                            </h2>
                                            <p className="text-muted-foreground mt-1 text-sm font-medium">
                                                {entry.post}
                                            </p>
                                        </div>
                                        <div className="text-muted-foreground text-sm sm:w-64 sm:shrink-0 sm:text-right">
                                            <p>{entry.duration}</p>
                                            {entry.previousDuration && (
                                                <p>{entry.previousDuration}</p>
                                            )}
                                            {entry.place && (
                                                <p className="mt-1">
                                                    {entry.place}
                                                </p>
                                            )}
                                        </div>
                                    </header>
                                    <Separator className="my-2" />
                                    <p className="text-muted-foreground mt-3 text-sm leading-6">
                                        {entry.description}
                                    </p>
                                    <ExperienceDetails entry={entry} />
                                </article>
                            </Reveal>
                        ))}
                    </div>
                )}
                <Link
                    href={hasRoles ? "/#experience" : "/"}
                    className="focus-visible:outline-ring mt-8 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                    <ArrowLeft aria-hidden="true" className="size-4" />
                    Back to home
                </Link>
            </Container>
        </main>
    );
}
