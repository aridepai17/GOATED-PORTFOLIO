import { Container } from "@/components/common/Container";
import { ProjectsView } from "@/components/projects/ProjectsView";
import { siteConfig } from "@/config/meta";
import { getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/stats/seo";

export const metadata = pageMetadata({
    path: "/projects",
    title: `Projects | ${siteConfig.name}`,
    description:
        "Browse my software projects, the problems they solve and the technologies behind them.",
});

export default async function ProjectsPage() {
    const projects = await getProjects();
    return (
        <main>
            <Container className="mt-5 px-4 md:px-6 lg:px-0">
                <ProjectsView projects={projects} />
            </Container>
        </main>
    );
}
