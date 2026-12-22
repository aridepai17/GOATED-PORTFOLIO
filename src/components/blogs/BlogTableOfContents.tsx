"use client";

import { useEffect, useRef, useState } from "react";

import { List } from "lucide-react";

type Section = { id: string; label: string; nested: boolean };

export function BlogTableOfContents() {
    const [sections, setSections] = useState<Section[]>([]);
    const [active, setActive] = useState("");
    const panel = useRef<HTMLElement>(null);

    useEffect(() => {
        const content = document.getElementById("blog-content");
        if (!content) return;
        const headings = Array.from(
            content.querySelectorAll<HTMLElement>("h2[id], h3[id]")
        ).filter((node) => node.id && node.textContent?.trim());
        if (!headings.length) return;
        for (const node of headings) node.tabIndex = -1;

        let frame = 0;
        function update() {
            frame = 0;
            const selected = headings.find(
                (node) => "#" + encodeURIComponent(node.id) === location.hash
            );
            if (selected) {
                const top = selected.getBoundingClientRect().top;
                if (
                    top >= 0 &&
                    (top <= 140 ||
                        window.scrollY + window.innerHeight >=
                            document.documentElement.scrollHeight - 1)
                ) {
                    setActive(selected.id);
                    return;
                }
            }
            let current = headings[0];
            for (const node of headings) {
                if (node.getBoundingClientRect().top > 140) break;
                current = node;
            }
            const last = headings[headings.length - 1];
            const atEnd =
                window.scrollY + window.innerHeight >=
                document.documentElement.scrollHeight - 1;
            setActive(atEnd && window.scrollY > 0 ? last.id : current.id);
        }
        function schedule() {
            if (!frame) frame = requestAnimationFrame(update);
        }
        function followFragment() {
            const target = headings.find(
                (node) => "#" + encodeURIComponent(node.id) === location.hash
            );
            if (!target) return;
            target.scrollIntoView({ block: "start" });
            target.focus({ preventScroll: true });
            setActive(target.id);
        }
        const initial = requestAnimationFrame(() => {
            setSections(
                headings.map((node) => ({
                    id: node.id,
                    label: node.textContent!.trim(),
                    nested: node.tagName === "H3",
                }))
            );
            update();
            followFragment();
        });
        const observer = new ResizeObserver(schedule);
        observer.observe(content);
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        window.addEventListener("hashchange", followFragment);
        return () => {
            cancelAnimationFrame(initial);
            cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            window.removeEventListener("hashchange", followFragment);
        };
    }, []);

    if (!sections.length) return null;
    return (
        <>
            <button
                type="button"
                popoverTarget="article-sections"
                aria-label="Table of contents"
                className="bg-background focus-visible:outline-ring mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 text-sm shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 lg:fixed lg:top-8 lg:right-8 lg:z-[51] lg:mt-0 lg:size-11 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none"
            >
                <List aria-hidden="true" className="size-4" />
                <span className="lg:hidden">Table of contents</span>
            </button>
            <nav
                id="article-sections"
                ref={panel}
                popover="auto"
                aria-label="Article sections"
                className="bg-background text-foreground fixed inset-auto top-5 right-4 m-0 max-h-[min(65dvh,calc(100dvh-9rem-env(safe-area-inset-bottom)))] w-[min(25rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-2xl border shadow-xl lg:top-24 lg:right-8 lg:max-h-[min(37.5rem,calc(100dvh-14rem))]"
            >
                <p className="text-muted-foreground border-b px-4 py-3 text-xs font-semibold tracking-widest uppercase">
                    Table of contents
                </p>
                <ul className="p-2">
                    {sections.map(({ id, label, nested }) => (
                        <li key={id}>
                            <a
                                href={`#${encodeURIComponent(id)}`}
                                aria-current={
                                    active === id ? "location" : undefined
                                }
                                className={`hover:bg-muted focus-visible:outline-ring aria-[current=location]:bg-muted aria-[current=location]:text-foreground text-muted-foreground flex items-center justify-between gap-3 rounded-lg py-2.5 pr-3 text-sm wrap-anywhere focus-visible:outline-2 aria-[current=location]:font-semibold ${nested ? "pl-7" : "pl-3"}`}
                                onClick={(event) => {
                                    if (
                                        event.metaKey ||
                                        event.ctrlKey ||
                                        event.altKey ||
                                        event.shiftKey
                                    )
                                        return;
                                    panel.current?.hidePopover();
                                    document
                                        .getElementById(id)
                                        ?.focus({ preventScroll: true });
                                    setActive(id);
                                }}
                            >
                                {label}
                                {active === id && (
                                    <span
                                        aria-hidden="true"
                                        className="bg-foreground size-1.5 shrink-0 rounded-full"
                                    />
                                )}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </>
    );
}
