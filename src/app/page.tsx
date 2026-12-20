import { Container } from "@/components/common/Container";
import { Hero } from "@/components/home/Hero";
import { siteConfig } from "@/config/meta";

export const metadata = { title: siteConfig.name };

export default function Home() {
    return (
        <main>
            <Container className="mt-5 px-4 md:px-6 lg:px-0">
                <Hero />
            </Container>
        </main>
    );
}
