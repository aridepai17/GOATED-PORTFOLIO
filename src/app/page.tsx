import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Blog } from "@/components/home/Blog";
import { Experience } from "@/components/home/Experience";
import { Github } from "@/components/home/Github";
import { Hero } from "@/components/home/Hero";
import { InsightCard } from "@/components/home/InsightCard";
import { Personal } from "@/components/home/Personal";
import { Projects } from "@/components/home/Projects";
import { SkillsCarousel } from "@/components/home/SkillsCarousel";
import { siteConfig } from "@/config/meta";
import { pageMetadata, personData } from "@/lib/stats/seo";

export const metadata = pageMetadata({
    path: "/",
    title: `${siteConfig.name} - Software Engineer`,
    description: `Explore ${siteConfig.name}’s full-stack projects, applied machine learning research and notes on building software.`,
});

export default function Home() {
    return (
        <main>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: personData(metadata.description),
                }}
            />
            <Container className="mt-5 px-4 md:px-6 lg:px-0">
                <Hero />
                <Reveal delay={0.6}>
                    <SkillsCarousel />
                </Reveal>
                <Projects />
                <Experience />
                <Github />
                <InsightCard />
                <Blog />
                <Personal />
            </Container>
        </main>
    );
}
