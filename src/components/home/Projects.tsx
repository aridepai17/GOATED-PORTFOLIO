import { FolderOpen } from "lucide-react";

import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getProjects } from "@/lib/projects";

const featuredSlugs = ["selectra", "servd", "signalist", "roomify"] as const;

export async function Projects() {
    const projects = await getProjects();

    const projectsBySlug = new Map(
        projects.map((project) => [project.slug, project])
    );

    const featured = featuredSlugs.flatMap((slug) => {
        const project = projectsBySlug.get(slug);

        return project ? [project] : [];
    });

    if (!featured.length) return null;

    return (
        <section aria-labelledby="projects">
            <Reveal delay={0.3}>
                <Heading
                    as="h2"
                    id="projects"
                    Icon={<FolderOpen aria-hidden="true" className="size-6" />}
                    className="mt-2"
                >
                    Projects
                </Heading>
            </Reveal>

            <div className="mt-5 grid grid-cols-1 gap-10 md:grid-cols-2">
                {featured.map((project, index) => (
                    <Reveal
                        key={project.slug}
                        className="min-w-0"
                        delay={index * 0.2}
                    >
                        <ProjectCard project={project} />
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
