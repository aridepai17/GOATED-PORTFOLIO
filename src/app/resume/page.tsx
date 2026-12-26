import { Download, ExternalLink } from "lucide-react";

import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/meta";
import { pageMetadata } from "@/lib/stats/seo";

const pdf = "/resume.pdf";
const action =
    "focus-visible:outline-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:transition-colors";

export const metadata = pageMetadata({
    path: "/resume",
    title: `Resume | ${siteConfig.name}`,
    description: `Explore ${siteConfig.name}’s experience, projects and technical skills, or download the résumé as a PDF.`,
});

export default function ResumePage() {
    return (
        <main>
            <Container className="mt-5 px-4 md:px-6 lg:px-0">
                <Reveal>
                    <Heading as="h1">Resume</Heading>
                    <SubHeading>
                        My research experience, software projects and technical
                        skills in one page.
                    </SubHeading>
                    <div className="mt-5 flex flex-wrap gap-3">
                        <a
                            href={pdf}
                            data-action="resume_download_clicked"
                            download
                            className={`${action} bg-foreground text-background hover:opacity-85`}
                        >
                            <Download aria-hidden="true" className="size-4" />
                            Download PDF
                        </a>
                        <a
                            href={pdf}
                            data-action="resume_open_clicked"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${action} hover:bg-muted`}
                        >
                            <ExternalLink
                                aria-hidden="true"
                                className="size-4"
                            />
                            Open PDF
                            <span className="sr-only"> in a new tab</span>
                        </a>
                    </div>
                    <Separator className="mt-10" />
                </Reveal>
                <Reveal delay={0.1}>
                    <div className="bg-muted/30 my-6 overflow-hidden rounded-lg border">
                        <iframe
                            src={pdf}
                            title={`${siteConfig.name}’s résumé (PDF)`}
                            className="block h-100 w-full md:min-h-200"
                        />
                    </div>
                </Reveal>
            </Container>
        </main>
    );
}
