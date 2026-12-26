import { cache } from "react";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";

import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/meta";
import {
    getProjectBySlug,
    getProjects,
    getRelatedProjects,
} from "@/lib/projects";
import { pageMetadata } from "@/lib/stats/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export async function generateStaticParams() {
    return (await getProjects()).map(({ slug }) => ({ slug }));
}

const load = cache(async (slug: string) => {
    const entry = await getProjectBySlug(slug);
    if (!entry) notFound();
    return entry;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const { project } = await load(slug);
    const { title, description, image } = project;
    return pageMetadata({
        path: `/projects/${slug}`,
        title: `${title} | ${siteConfig.name}`,
        description,
        image,
    });
}

export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;
    const { project, content } = await load(slug);
    const related = await getRelatedProjects(slug, project.stack, 2);
    return (
        <main data-project={slug}>
            <Container className="mt-5 px-4 wrap-anywhere md:px-6 lg:px-0">
                <Link
                    className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm"
                    href="/projects"
                >
                    <ArrowLeft aria-hidden="true" className="size-4" />
                    All projects
                </Link>
                <header className="mt-8">
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                        <p className="text-muted-foreground">
                            {[
                                project.timeline,
                                project.role,
                                project.team,
                            ].join(" · ")}
                        </p>
                        <span className="inline-flex items-center gap-2 rounded-md border px-2 py-0.5">
                            <span
                                aria-hidden="true"
                                className={`size-2 rounded-full ${project.status === "Working" ? "bg-green-500" : "bg-red-500"}`}
                            />
                            {project.status}
                        </span>
                    </div>
                    <Heading
                        as="h1"
                        className="mt-3 text-3xl tracking-tight sm:text-5xl"
                    >
                        {project.title}
                    </Heading>
                    <p className="text-muted-foreground mt-4 max-w-2xl">
                        {project.description}
                    </p>
                    <ul
                        aria-label="Technology stack"
                        className="mt-5 flex flex-wrap gap-2"
                    >
                        {project.stack.map((name) => (
                            <li
                                key={name}
                                className="rounded-md border px-2.5 py-1 text-xs"
                            >
                                {name}
                            </li>
                        ))}
                    </ul>
                    {(project.live || project.github) && (
                        <div className="mt-5 flex flex-wrap gap-4 text-sm">
                            {(
                                [
                                    ["Live website", project.live],
                                    ["Source code", project.github],
                                ] as const
                            ).map(
                                ([label, href]) =>
                                    href && (
                                        <a
                                            key={label}
                                            href={href}
                                            data-action={
                                                label === "Source code"
                                                    ? "project_github_clicked"
                                                    : "project_live_clicked"
                                            }
                                            data-detail={slug}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 underline underline-offset-4"
                                        >
                                            {label}
                                            <span className="sr-only">
                                                {" "}
                                                (opens in a new tab)
                                            </span>
                                            <ArrowUpRight
                                                aria-hidden="true"
                                                className="size-4"
                                            />
                                        </a>
                                    )
                            )}
                        </div>
                    )}
                </header>
                <div className="bg-muted relative mt-8 aspect-video overflow-hidden rounded-xl">
                    <Image
                        fill
                        preload
                        src={project.image}
                        alt={`${project.title} preview`}
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="object-cover"
                    />
                </div>
                <Separator className="my-10" />
                <article className="project-content">
                    <MDXRemote
                        components={{
                            pre: (props) => <pre {...props} tabIndex={0} />,
                        }}
                        source={content}
                    />
                </article>
                {related.length > 0 && (
                    <section
                        aria-labelledby="related"
                        className="mt-16 border-t pt-8"
                    >
                        <Heading id="related" as="h2" className="mt-0 mb-5">
                            Related Projects
                        </Heading>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {related.map((item) => (
                                <Link
                                    key={item.slug}
                                    href={`/projects/${item.slug}`}
                                    className="hover:bg-muted/50 min-w-0 rounded-xl border p-4 transition-colors"
                                >
                                    <h3 className="flex items-center gap-2 font-medium">
                                        {item.shortTitle}
                                        <ArrowUpRight
                                            className="size-4 shrink-0"
                                            aria-hidden="true"
                                        />
                                    </h3>
                                    <p className="text-muted-foreground mt-2 line-clamp-2 text-sm leading-6">
                                        {item.description}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </Container>
        </main>
    );
}
