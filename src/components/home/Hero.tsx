import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { siteConfig } from "@/config/meta";

import { HeroAvatar } from "./HeroAvatar";

export function Hero() {
    return (
        <>
            <HeroAvatar />
            <Reveal delay={0.3} className="mt-5 md:mt-20">
                <Heading
                    as="h1"
                    className="mt-0 text-center text-3xl font-bold sm:text-3xl md:text-left"
                >
                    {siteConfig.name}
                </Heading>
            </Reveal>
        </>
    );
}
