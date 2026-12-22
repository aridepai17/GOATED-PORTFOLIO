import Link from "next/link";

import { ArrowRight } from "lucide-react";

type NavigationCardProps = {
    title: string;
    description: string;
    href: string;
};

export function NavigationCard({
    title,
    description,
    href,
}: NavigationCardProps) {
    return (
        <Link
            href={href}
            className="group flex items-center gap-4 rounded-xl bg-neutral-100 px-5 py-3 ring ring-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-4 dark:bg-neutral-900 dark:ring-neutral-700"
        >
            <div className="min-w-0 flex-1 wrap-anywhere">
                <h3 className="font-semibold">{title}</h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                    {description}
                </p>
            </div>
            <ArrowRight
                aria-hidden="true"
                className="text-muted-foreground shrink-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity motion-safe:duration-200 [@media(hover:none)]:opacity-100"
            />
        </Link>
    );
}
