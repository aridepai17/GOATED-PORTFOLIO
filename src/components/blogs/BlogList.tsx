"use client";

import type { PointerEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

import Image from "next/image";

import { Reveal } from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

type Row = {
    slug: string;
    tags: string[];
    cover: string | null;
    card: ReactNode;
};

function rankTags(rows: Row[]) {
    const topics = new Map<
        string,
        { key: string; label: string; count: number }
    >();
    for (const row of rows) {
        for (const label of row.tags) {
            const key = label.toLowerCase();
            const topic = topics.get(key);
            if (topic) topic.count++;
            else topics.set(key, { key, label, count: 1 });
        }
    }
    return [...topics.values()].sort(
        (a, b) => b.count - a.count || a.key.localeCompare(b.key, "en")
    );
}

export function BlogList({ rows }: { rows: Row[] }) {
    const [selected, select] = useState<string | null>(null);
    const [expanded, expand] = useState(false);
    const [hover, setHover] = useState<Row | null>(null);
    const preview = useRef<HTMLDivElement>(null);
    const topics = rankTags(rows);
    const active = topics.find((topic) => topic.key === selected);
    const visible = expanded
        ? topics
        : active && topics.indexOf(active) >= 5
          ? [...topics.slice(0, 4), active]
          : topics.slice(0, 5);
    const results =
        selected === null
            ? rows
            : rows.filter((row) =>
                  row.tags.some((tag) => tag.toLowerCase() === selected)
              );

    useEffect(() => {
        if (!hover) return;
        function clearPreview() {
            setHover(null);
        }
        function dismiss(event: KeyboardEvent) {
            if (event.key === "Escape") setHover(null);
        }
        window.addEventListener("keydown", dismiss);
        window.addEventListener("resize", clearPreview);
        window.addEventListener("scroll", clearPreview);
        return () => {
            window.removeEventListener("keydown", dismiss);
            window.removeEventListener("resize", clearPreview);
            window.removeEventListener("scroll", clearPreview);
        };
    }, [hover]);

    function position(event: PointerEvent) {
        const card = preview.current;
        if (!card || event.pointerType !== "mouse") return false;
        const { clientX: x, clientY: y } = event;
        const { offsetWidth: width, offsetHeight: height } = card;
        const dock = document.getElementById("main-navigation");
        const bottom = dock?.getBoundingClientRect().top ?? window.innerHeight;
        const maxTop = bottom - height - 12;
        if (!width || !height || maxTop < 12) return false;
        const left =
            x + width + 36 <= window.innerWidth ? x + 24 : x - width - 24;
        if (left < 12) return false;
        const top =
            y + 24 <= maxTop
                ? y + 24
                : Math.min(maxTop, Math.max(12, y - height - 24));
        card.style.transform = `translate3d(${left}px,${top}px,0)`;
        return true;
    }

    const pill =
        "max-w-full rounded-full border px-3 py-1.5 text-sm wrap-anywhere transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";
    const idle =
        "bg-neutral-100 dark:bg-neutral-900 text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white";
    return (
        <>
            {topics.length > 0 && (
                <div
                    role="group"
                    aria-label="Filter articles by tag"
                    className="mb-8 flex flex-wrap items-center gap-2"
                >
                    {[
                        { key: null, label: "All", count: rows.length },
                        ...visible,
                    ].map(({ key, label, count }) => (
                        <button
                            type="button"
                            key={key === null ? "reset" : "tag-" + key}
                            aria-pressed={selected === key}
                            onClick={() => {
                                select(key);
                                setHover(null);
                            }}
                            className={cn(
                                pill,
                                selected === key
                                    ? "bg-foreground text-background border-foreground"
                                    : idle
                            )}
                        >
                            {label}
                            <span className="ml-1.5">{count}</span>
                        </button>
                    ))}
                    {topics.length > 5 && (
                        <button
                            type="button"
                            aria-expanded={expanded}
                            onClick={() => expand(!expanded)}
                            className={cn(pill, idle)}
                        >
                            {expanded ? "Hide extra tags" : "Show all tags"}
                        </button>
                    )}
                </div>
            )}
            <p className="sr-only" role="status">
                {results.length} {results.length === 1 ? "article" : "articles"}
            </p>
            <ul className="flex flex-col gap-10 md:gap-8">
                {results.map((row, i) => (
                    <li
                        key={row.slug}
                        onPointerEnter={(event) => {
                            if (
                                !row.cover ||
                                event.pointerType !== "mouse" ||
                                !window.matchMedia(
                                    "(min-width: 768px) and (any-hover: hover) and (prefers-reduced-motion: no-preference)"
                                ).matches
                            )
                                return;
                            if (position(event)) setHover(row);
                        }}
                        onPointerMove={(event) => {
                            if (hover && !position(event)) setHover(null);
                        }}
                        onPointerLeave={() => setHover(null)}
                        onPointerCancel={() => setHover(null)}
                        className={cn(
                            "motion-safe:transition-opacity",
                            hover &&
                                hover.slug !== row.slug &&
                                "md:motion-safe:opacity-60 md:motion-safe:focus-within:opacity-100"
                        )}
                    >
                        <Reveal delay={Math.min(i, 5) * 0.08}>
                            {row.card}
                        </Reveal>
                    </li>
                ))}
            </ul>
            <div
                aria-hidden="true"
                ref={preview}
                className="pointer-events-none fixed top-0 left-0 z-50 hidden h-44 w-72 overflow-hidden rounded-xl md:motion-safe:block"
            >
                {hover?.cover && (
                    <Image
                        key={hover.cover}
                        src={hover.cover}
                        alt=""
                        fill
                        sizes="288px"
                        className="rounded-xl border object-cover"
                    />
                )}
            </div>
        </>
    );
}
