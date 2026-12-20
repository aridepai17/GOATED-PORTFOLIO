import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SoundButton } from "@/components/home/HeroAvatar";
import { siteConfig } from "@/config/meta";

export const metadata = { title: siteConfig.name };

export default function Home() {
    return (
        <main>
            <Container className="mt-5 px-4 md:px-6 lg:px-0">
                <Reveal delay={0.3}>
                    <Heading
                        as="h1"
                        className="mt-0 text-3xl font-bold sm:text-3xl"
                    >
                        {siteConfig.name}
                    </Heading>
                </Reveal>

                <div className="mt-4">
                    <SoundButton />
                </div>
            </Container>
        </main>
    );
}
