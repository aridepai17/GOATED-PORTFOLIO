"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { ArrowUpRight } from "lucide-react";

import { Heading } from "@/components/common/Heading";
import type { Project } from "@/types/projects";

function Preview({ project }: { project: Project }) {
    const router = useRouter();
    const { imgUrl, shortTitle, githubLink, live } = project;
    const handleClick = () => router.push(`/projects/${project.slug}`);
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleClick();
        }
    };
    return (
        <div
            className="relative aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none dark:border-neutral-800 dark:bg-neutral-900"
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            role="link"
            aria-label={`Open ${shortTitle} project details`}
            tabIndex={0}
        >
            <Image
                fill
                src={imgUrl}
                alt={`${shortTitle} project preview`}
                sizes="(min-width: 768px) 364px, (min-width: 452px) 420px, calc(100vw - 32px)"
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/card:scale-[1.03]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent"
            />
            {(live || githubLink) && (
                <div
                    className="absolute right-3 bottom-3 flex gap-2 transition duration-200 group-hover/card:translate-y-0 group-hover/card:opacity-100 focus-within:translate-y-0 focus-within:opacity-100 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:translate-y-1.5 [@media(hover:hover)_and_(pointer:fine)]:opacity-0"
                    onClick={(e) => e.stopPropagation()}
                >
                    {live && (
                        <a
                            href={live}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${shortTitle} live site in a new tab`}
                            className="grid size-10 place-items-center rounded-full bg-white text-black focus-visible:ring-2 focus-visible:ring-blue-500 motion-safe:hover:scale-105"
                        >
                            <ArrowUpRight
                                aria-hidden="true"
                                className="size-5"
                            />
                        </a>
                    )}
                    {githubLink && (
                        <a
                            href={githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${shortTitle} GitHub repository in a new tab`}
                            className="grid size-10 place-items-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md hover:bg-black focus-visible:ring-2 focus-visible:ring-blue-500"
                        >
                            <svg
                                aria-hidden="true"
                                className="size-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M8.7 21.5v-3c0-1 .3-1.7.9-2.1-3.5-.4-6.5-1.7-6.5-6a6 6 0 0 1 1.6-4.1C4.2 5 4.3 3.5 4.8 2.4c1.5.1 3 .8 4.2 1.6a15 15 0 0 1 6 0c1.4-.9 3-1.5 4.2-1.6.6 1.3.6 2.8.1 3.9a6 6 0 0 1 1.6 4.1c0 4.3-3 5.6-6.5 6 .7.6.9 1.3.9 2.4v2.7M8.7 19c-4 1.2-4.1-2.3-6.3-2.4" />
                            </svg>
                        </a>
                    )}
                </div>
            )}
        </div>
    );
}

function Stack({ project }: { project: Project }) {
    const { shortTitle, stacks } = project;
    if (!stacks.length) return null;
    return (
        <details className="max-w-full min-w-0">
            <summary className="flex w-fit max-w-full cursor-pointer list-none items-center rounded-full [&::-webkit-details-marker]:hidden">
                {stacks.slice(0, 3).map(({ name, Icon }) => (
                    <span
                        key={name}
                        aria-hidden="true"
                        className="group/badge bg-muted dark:bg-accent relative -ml-3 flex h-10 items-center rounded-full border first:ml-0 hover:z-10"
                    >
                        <span className="grid size-10 shrink-0 place-items-center text-xs font-medium [&>svg]:size-7">
                            {Icon ?? name.slice(0, 2).toUpperCase()}
                        </span>
                        <span className="max-w-0 truncate text-xs group-hover/badge:max-w-24 group-hover/badge:pr-3 motion-safe:transition-all motion-safe:duration-200">
                            {name}
                        </span>
                    </span>
                ))}
                {stacks.length > 3 && (
                    <span className="ml-2 text-xs font-medium">
                        +{stacks.length - 3} more
                    </span>
                )}
                <span className="sr-only">Technologies for {shortTitle}</span>
            </summary>
            <p className="mt-2 text-sm wrap-anywhere">
                {stacks.map((item) => item.name).join(", ")}
            </p>
        </details>
    );
}

export function ProjectCard({
    project,
    heading = "h3",
}: {
    project: Project;
    heading?: "h2" | "h3";
}) {
    const working = project.status === "Working";
    return (
        <article
            className="group/card mx-auto w-full max-w-[420px]"
            aria-labelledby={`project-${project.slug}`}
        >
            <Preview project={project} />
            <Heading
                as={heading}
                id={`project-${project.slug}`}
                className="text-2xl font-medium tracking-tight wrap-anywhere sm:text-2xl"
            >
                <Link
                    className="group/title flex items-start justify-between gap-3 underline-offset-4 hover:underline"
                    href={`/projects/${project.slug}`}
                >
                    <span className="min-w-0">{project.shortTitle}</span>
                    <ArrowUpRight
                        aria-hidden="true"
                        className="text-muted-foreground group-hover/title:text-foreground mt-1 size-6 shrink-0 motion-safe:transition-transform motion-safe:group-hover/title:translate-x-1 motion-safe:group-hover/title:-translate-y-1"
                    />
                </Link>
            </Heading>
            <p className="mt-3 line-clamp-2 max-w-sm text-sm leading-6 wrap-anywhere text-neutral-600 dark:text-neutral-400">
                {project.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <Stack project={project} />
                <span
                    className={`flex shrink-0 items-center gap-2 rounded-md border px-2 py-0.5 text-sm ${working ? "border-green-500 bg-green-300/20" : "border-red-500 bg-red-300/20"}`}
                >
                    <span
                        aria-hidden="true"
                        className={`size-2 rounded-full ${working ? "bg-green-500" : "bg-red-500"}`}
                    />
                    {project.status}
                </span>
            </div>
        </article>
    );
}
