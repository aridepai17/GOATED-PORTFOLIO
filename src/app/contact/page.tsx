import type { Metadata } from "next";

import { ContactForm } from "@/components/common/ContactForm";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { Separator } from "@/components/ui/separator";
import { heroConfig } from "@/config/hero";
import { siteConfig } from "@/config/meta";
import { getContactSettings } from "@/lib/contact";

export const dynamic = "force-dynamic";

const description = "Have a role in mind or a project you’d like to discuss?";

export const metadata: Metadata = {
    title: `Contact | ${siteConfig.name}`,
    description,
    ...(siteConfig.url && {
        alternates: { canonical: `${siteConfig.url}/contact` },
    }),
};

export default function ContactPage() {
    return (
        <main>
            <Container className="mt-5 px-4 md:px-6 lg:px-0">
                <Reveal>
                    <Heading as="h1">Contact</Heading>
                    <SubHeading>{description}</SubHeading>
                    <Separator className="mt-10 mb-5" />
                </Reveal>
                <Reveal delay={0.1}>
                    <ContactForm
                        email={heroConfig.email}
                        enabled={Boolean(getContactSettings())}
                    />
                </Reveal>
            </Container>
        </main>
    );
}
