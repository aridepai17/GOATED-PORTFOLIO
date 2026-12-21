import { ProjectsView } from "@/components/projects/ProjectsView";
import { getProjects } from "@/lib/projects";

const featuredSlugs = ["selectra", "servd", "signalist", "roomify"] as const;

export async function Projects() {
    const projects = await getProjects();
    const bySlug = new Map(projects.map((project) => [project.slug, project]));
    const featured = featuredSlugs.flatMap((slug) => {
        const project = bySlug.get(slug);
        return project ? [project] : [];
    });
    if (!featured.length) return null;
    return (
        <ProjectsView
            projects={featured}
            featured
            showAll={projects.length > featured.length}
        />
    );
}
