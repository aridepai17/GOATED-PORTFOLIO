import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/common/Container";
import { siteConfig } from "@/config/meta";

export const metadata: Metadata = {
    title: `404 — Page not found | ${siteConfig.name}`,
};

const action =
    "inline-flex min-h-11 items-center justify-center rounded-lg px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground";

export default function NotFound() {
    return (
        <main>
            <Container className="mt-5 px-4 md:px-6 lg:px-0">
                <div className="grid justify-items-center px-5 py-12 text-center sm:py-30">
                    <h1 className="text-foreground text-lg font-semibold sm:text-xl">
                        <span className="mb-2 block text-[clamp(4.5rem,12vw,6rem)] leading-none font-bold tracking-tight">
                            404
                        </span>{" "}
                        Page not found
                    </h1>
                    <p className="text-muted-foreground mt-3 max-w-md text-sm leading-6 sm:text-base">
                        I couldn’t find that page. You can explore my work on
                        the homepage or read my blog.
                    </p>
                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                        <Link
                            href="/"
                            className={`${action} bg-primary text-primary-foreground hover:bg-primary/80`}
                        >
                            Home
                        </Link>
                        <Link
                            href="/blog"
                            className={`${action} bg-secondary text-secondary-foreground hover:bg-secondary/80`}
                        >
                            Blog
                        </Link>
                    </div>
                </div>
            </Container>
        </main>
    );
}
