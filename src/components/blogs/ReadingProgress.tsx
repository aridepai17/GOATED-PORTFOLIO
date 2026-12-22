"use client";

import { useEffect, useState } from "react";

export function ReadingProgress() {
    const [percent, setPercent] = useState(0);
    useEffect(() => {
        const article = document.getElementById("blog-article");
        if (!article) return;
        let frame = 0;
        const schedule = () => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                // Finish at the article's end, before the related cards.
                const distance =
                    article.getBoundingClientRect().bottom +
                    window.scrollY -
                    window.innerHeight;
                setPercent(
                    distance <= 0
                        ? 100
                        : Math.min(
                              100,
                              Math.max(
                                  0,
                                  Math.floor((100 * window.scrollY) / distance)
                              )
                          )
                );
            });
        };
        const observer = new ResizeObserver(schedule);
        observer.observe(article);
        window.addEventListener("resize", schedule);
        window.addEventListener("scroll", schedule, { passive: true });
        schedule();
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            cancelAnimationFrame(frame);
        };
    }, []);
    return (
        <div
            role="progressbar"
            aria-label="Reading progress"
            aria-valuenow={percent}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 lg:top-8 lg:right-8 lg:left-auto"
        >
            <div className="bg-muted h-1 lg:hidden">
                <div
                    className="bg-foreground h-full origin-left"
                    style={{ transform: `scaleX(${percent / 100})` }}
                />
            </div>
            <svg
                aria-hidden="true"
                viewBox="0 0 44 44"
                className="bg-background hidden size-11 -rotate-90 rounded-full border shadow-lg lg:block"
                fill="none"
                stroke="currentColor"
            >
                <circle cx="22" cy="22" r="19" strokeWidth="2" opacity=".12" />
                <circle
                    cx="22"
                    cy="22"
                    r="19"
                    strokeWidth="2.5"
                    pathLength="100"
                    strokeDasharray={`${percent} 100`}
                />
            </svg>
        </div>
    );
}
