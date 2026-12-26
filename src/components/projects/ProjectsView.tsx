"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";

import {
    ArrowUpRight,
    FolderOpen,
    LayoutGrid,
    TextAlignStart,
} from "lucide-react";

import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SectionAnnotation } from "@/components/common/SectionAnnotation";
import { SubHeading } from "@/components/common/SubHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Project } from "@/types/projects";

const layouts = [
    { value: "list", label: "List view", Icon: TextAlignStart },
    { value: "grid", label: "Grid view", Icon: LayoutGrid },
] as const;
type Layout = (typeof layouts)[number]["value"];

function ProjectRow({
    project,
    featured,
}: {
    project: Project;
    featured: boolean;
}) {
    const { slug, imgUrl, shortTitle, description, tool, githubLink, live } =
        project;
    return (
        <article
            aria-labelledby={`row-${slug}`}
            className="group hover:bg-muted/30 flex min-w-0 flex-col gap-3 rounded-xl transition-colors sm:flex-row sm:items-center sm:p-4 md:gap-4 md:p-3"
        >
            <Link
                className="bg-muted relative hidden aspect-video w-40 shrink-0 cursor-pointer overflow-hidden rounded-lg focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none sm:block"
                href={`/projects/${slug}`}
                aria-label={`Open ${shortTitle} project details`}
            >
                <Image
                    src={imgUrl}
                    alt={`${shortTitle} project preview`}
                    fill
                    sizes="160px"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                />
            </Link>
            <div className="min-w-0 flex-1 wrap-anywhere">
                <Heading
                    id={`row-${slug}`}
                    as={featured ? "h3" : "h2"}
                    className="mt-0 text-2xl font-medium sm:text-2xl"
                >
                    <Link
                        className="group/title flex items-start justify-between gap-3 underline-offset-4 hover:underline"
                        href={`/projects/${slug}`}
                    >
                        <span className="min-w-0">{shortTitle}</span>
                        <ArrowUpRight
                            aria-hidden="true"
                            className="text-muted-foreground group-hover/title:text-foreground mt-1 size-6 shrink-0 motion-safe:transition-transform motion-safe:group-hover/title:translate-x-1 motion-safe:group-hover/title:-translate-y-1"
                        />
                    </Link>
                </Heading>
                <p className="text-muted-foreground mt-1 line-clamp-2 max-w-sm text-sm leading-6">
                    {description}
                </p>
                <p className="text-muted-foreground mt-2 text-xs">{tool}</p>
            </div>
            {(githubLink || live) && (
                <div
                    className="flex shrink-0 gap-2 sm:ml-auto"
                    onClick={(e) => e.stopPropagation()}
                >
                    {(
                        [
                            ["GitHub", githubLink],
                            ["Live", live],
                        ] as const
                    ).map(
                        ([label, href]) =>
                            href && (
                                <a
                                    key={label}
                                    href={href}
                                    data-action={
                                        label === "GitHub"
                                            ? "project_github_clicked"
                                            : "project_live_clicked"
                                    }
                                    data-detail={slug}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${label} for ${shortTitle} (opens in a new tab)`}
                                    className="inline-flex min-h-10 items-center gap-1 rounded-md px-1 text-sm hover:underline"
                                >
                                    {label}
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="size-4"
                                    />
                                </a>
                            )
                    )}
                </div>
            )}
        </article>
    );
}

type Props = { projects: Project[]; featured?: boolean; showAll?: boolean };
export function ProjectsView({
    projects,
    featured = false,
    showAll = false,
}: Props) {
    const [layout, setLayout] = useState<Layout>("grid");
    const grid = layout === "grid";
    return (
        <section aria-labelledby="projects" className="relative">
            <Reveal delay={featured ? 0.3 : 0}>
                <div className="flex items-center justify-between gap-2">
                    <Heading
                        id="projects"
                        as={featured ? "h2" : "h1"}
                        Icon={
                            featured ? (
                                <FolderOpen
                                    aria-hidden="true"
                                    className="size-6"
                                />
                            ) : undefined
                        }
                        className={featured ? "mt-2" : "mt-0"}
                    >
                        Projects
                    </Heading>
                    {projects.length > 0 && (
                        <div
                            role="group"
                            aria-label="Project layout"
                            className="flex gap-1"
                        >
                            {layouts.map(({ value, label, Icon }) => (
                                <button
                                    key={value}
                                    type="button"
                                    aria-label={label}
                                    title={label}
                                    aria-pressed={layout === value}
                                    onClick={() => setLayout(value)}
                                    className="text-muted-foreground hover:text-foreground aria-pressed:bg-muted aria-pressed:text-foreground grid size-10 cursor-pointer place-items-center rounded-lg"
                                >
                                    <Icon
                                        aria-hidden="true"
                                        className="size-6"
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                {!featured && (
                    <>
                        <SubHeading>
                            What I’ve built and the technologies behind each
                            project.
                        </SubHeading>
                        <Separator className="mt-10 mb-5" />
                    </>
                )}
            </Reveal>
            {featured && projects.length > 0 && (
                <SectionAnnotation section="projects" />
            )}
            {!projects.length ? (
                <p className="text-muted-foreground">
                    No projects have been published yet.
                </p>
            ) : (
                <div
                    className={
                        grid
                            ? "mt-5 grid grid-cols-1 gap-10 md:grid-cols-2"
                            : "mt-5 flex flex-col gap-5"
                    }
                >
                    {projects.map((project, index) => (
                        <Reveal
                            className="min-w-0"
                            key={project.slug}
                            delay={index * (featured && grid ? 0.2 : 0.1)}
                        >
                            {grid ? (
                                <ProjectCard
                                    project={project}
                                    heading={featured ? "h3" : "h2"}
                                />
                            ) : (
                                <ProjectRow
                                    project={project}
                                    featured={featured}
                                />
                            )}
                        </Reveal>
                    ))}
                </div>
            )}
            {featured && showAll && (
                <div className="mt-7 flex justify-center py-5">
                    <Link
                        href="/projects"
                        className={buttonVariants({ variant: "outline" })}
                    >
                        Show all projects
                    </Link>
                </div>
            )}
        </section>
    );
}
