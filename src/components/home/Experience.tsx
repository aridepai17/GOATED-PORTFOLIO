import Link from "next/link";

import { BriefcaseBusiness, ChevronDown } from "lucide-react";

import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { type ExperienceEntry, experience } from "@/config/experience";
import { getStacks } from "@/config/technologies";

export function ExperienceDetails({ entry }: { entry: ExperienceEntry }) {
    const stacks = getStacks(entry.technologies);
    return (
        <>
            {stacks.length > 0 && (
                <div className="mt-5">
                    <h3 className="mb-3 text-sm font-semibold">
                        Technologies &amp; Tools
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                        {stacks.map(({ name, Icon }) => (
                            <li
                                key={name}
                                className="bg-muted/50 flex max-w-full items-center gap-1.5 rounded-md border border-dashed p-2 text-sm font-medium"
                            >
                                {Icon}
                                <span className="min-w-0">{name}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            {entry.points.length > 0 && (
                <div className="mt-4">
                    <h3 className="mb-2 text-sm font-semibold">What I did</h3>
                    <ul className="text-muted-foreground list-disc space-y-2 pl-5 text-sm leading-6">
                        {entry.points.map((point) => (
                            <li key={point}>{point}</li>
                        ))}
                    </ul>
                </div>
            )}
        </>
    );
}

function Role({ entry }: { entry: ExperienceEntry }) {
    const expandable = entry.technologies.length > 0 || entry.points.length > 0;
    const summary = (
        <>
            <span className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                <span className="flex min-w-0 items-center gap-2 font-bold">
                    {entry.post}
                    {expandable && (
                        <ChevronDown
                            aria-hidden="true"
                            className="text-muted-foreground size-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform"
                        />
                    )}
                </span>
                <span className="text-muted-foreground text-sm sm:max-w-60 sm:text-right">
                    {entry.duration}
                    {entry.previousDuration && (
                        <span className="block">{entry.previousDuration}</span>
                    )}
                </span>
            </span>
            <span className="mt-1 block text-sm font-medium">
                {entry.company}
                {entry.place && (
                    <span className="text-muted-foreground">
                        {" "}
                        · {entry.place}
                    </span>
                )}
            </span>
            <span className="text-muted-foreground mt-3 block text-sm leading-6">
                {entry.description}
            </span>
        </>
    );

    return (
        <li className="relative py-2 pl-8 wrap-anywhere">
            <span
                aria-hidden="true"
                className="ring-background absolute top-3.5 left-0 size-2.75 rounded-full bg-neutral-500 ring-4"
            />
            {expandable ? (
                <details className="group">
                    <summary className="focus-visible:outline-ring cursor-pointer list-none rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
                        {summary}
                    </summary>
                    <ExperienceDetails entry={entry} />
                </details>
            ) : (
                summary
            )}
        </li>
    );
}

export function Experience() {
    if (!experience.length) return null;
    return (
        <Reveal delay={0.1}>
            <section aria-labelledby="experience">
                <Heading
                    as="h2"
                    id="experience"
                    className="-ml-1.5"
                    Icon={
                        <BriefcaseBusiness
                            aria-hidden="true"
                            className="size-6"
                        />
                    }
                >
                    Experience
                </Heading>
                <ol className="before:bg-border relative mt-8 flex flex-col gap-8 before:absolute before:-top-5 before:bottom-0 before:left-1.25 before:w-px">
                    {experience.slice(0, 3).map((entry) => (
                        <Role key={entry.id} entry={entry} />
                    ))}
                </ol>
                <div className="mt-7 flex justify-center py-5">
                    <Link
                        href="/work"
                        className="border-border bg-background hover:bg-muted focus-visible:outline-ring dark:border-input dark:bg-input/30 dark:hover:bg-input/50 inline-flex min-h-10 items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                        View work experience
                    </Link>
                </div>
            </section>
        </Reveal>
    );
}
