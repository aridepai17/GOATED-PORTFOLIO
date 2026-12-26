import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { AnalyticsPill } from "@/components/analytics/AnalyticsPill";
import { Container } from "@/components/common/Container";
import { DitherGlobe } from "@/components/common/DitherGlobe";
import { FooterSocialLinks } from "@/components/home/SocialLiquidPreview";
import { CurrentYear } from "@/config/CurrentYear";
import { footerLinks } from "@/config/common";
import { heroConfig } from "@/config/hero";

const linkStyle =
    "inline-flex min-h-8 items-center text-sm font-medium text-neutral-600 hover:text-neutral-950 motion-safe:transition-colors dark:text-neutral-400 dark:hover:text-white";

export function Footer() {
    return (
        <footer className="border-t bg-neutral-50/50 dark:bg-neutral-950">
            <div className="border-b">
                <Container className="flex flex-col items-center justify-between gap-2 px-5 py-4 text-center font-mono text-[11px] tracking-[0.2em] text-neutral-600 uppercase sm:flex-row dark:text-neutral-400">
                    <span>
                        © <CurrentYear /> {heroConfig.name}
                    </span>
                    {heroConfig.availability && (
                        <span className="flex items-center gap-2">
                            <span
                                aria-hidden="true"
                                className="size-1.5 rounded-full bg-emerald-500"
                            />
                            {heroConfig.availability}
                        </span>
                    )}
                </Container>
            </div>
            <Container className="px-5 pt-16 text-center sm:pt-24">
                <p className="text-muted-foreground font-mono text-xs tracking-[0.25em] uppercase">
                    Have an idea to share?
                </p>
                <Link
                    href="/contact"
                    className="group mt-4 inline-flex items-center gap-3 text-[clamp(3rem,15vw,8rem)] leading-none font-medium tracking-tight"
                >
                    <span>
                        Let’s{" "}
                        <span className="font-serif font-normal italic">
                            talk
                        </span>
                    </span>
                    <ArrowUpRight
                        aria-hidden="true"
                        className="text-muted-foreground group-hover:text-foreground size-[clamp(2.25rem,8vw,3.5rem)] motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:translate-x-1.5 motion-safe:group-hover:-translate-y-1.5"
                    />
                </Link>
                <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400">
                    I’d love to hear about your project, a role on your team, or
                    a question about my work.
                </p>
                <div className="mt-14 flex flex-col items-center gap-8 border-t pt-10 sm:mt-16">
                    <nav
                        aria-label="Footer"
                        className="flex flex-wrap justify-center gap-x-8 gap-y-2"
                    >
                        {footerLinks.map(({ name, href }) => (
                            <Link className={linkStyle} key={href} href={href}>
                                {name}
                            </Link>
                        ))}
                        <a
                            className={linkStyle}
                            href="/blog/feed.xml"
                            type="application/rss+xml"
                        >
                            RSS Feed
                        </a>
                    </nav>
                    <FooterSocialLinks />
                </div>
            </Container>
            <div className="relative mt-14">
                <div className="absolute inset-x-0 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-10 flex justify-center px-4 md:bottom-[calc(6.5rem+env(safe-area-inset-bottom))]">
                    <AnalyticsPill />
                </div>
                <DitherGlobe />
            </div>
        </footer>
    );
}
