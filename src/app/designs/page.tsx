import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/meta";
import { pageMetadata } from "@/lib/stats/seo";

export const metadata = pageMetadata({
    path: "/designs",
    title: `Designs | ${siteConfig.name}`,
    description:
        "A preview of my upcoming interface studies and design experiments.",
});

export default function DesignsPage() {
    return (
        <main>
            <Container className="mt-5 px-4 md:px-6 lg:px-0">
                <Reveal>
                    <Heading as="h1">Designs</Heading>
                    <SubHeading>
                        A space for my interface sketches and experiments with
                        type and layout.
                    </SubHeading>
                    <Separator className="mt-10 mb-5" />
                </Reveal>
                <Reveal delay={0.15}>
                    <div className="grid min-h-[30vh] place-items-center">
                        <p className="designs-notice px-2 text-center font-serif text-[min(14vw,6rem)] leading-tight italic">
                            Coming soon…
                        </p>
                    </div>
                </Reveal>
            </Container>
        </main>
    );
}
