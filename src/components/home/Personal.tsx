import { Signature } from "lucide-react";

import { Heading } from "@/components/common/Heading";
import { NavigationCard } from "@/components/common/NavigationCard";
import { Reveal } from "@/components/common/Reveal";
import { personalConfig } from "@/config/common";

export function Personal() {
    return (
        <Reveal delay={0.1}>
            <section aria-labelledby="personal">
                <Heading
                    as="h2"
                    id="personal"
                    Icon={<Signature aria-hidden="true" />}
                >
                    Personal
                </Heading>
                <div className="my-5 space-y-3">
                    {personalConfig.map((item, index) => (
                        <Reveal key={item.href} delay={index * 0.1}>
                            <NavigationCard {...item} />
                        </Reveal>
                    ))}
                </div>
            </section>
        </Reveal>
    );
}
