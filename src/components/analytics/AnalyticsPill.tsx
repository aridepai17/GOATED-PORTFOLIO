"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const number = new Intl.NumberFormat("en-US");

function Faces() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 50 24"
            className="h-6 w-[50px] shrink-0"
        >
            {["#ff4144", "#ffda22", "#7876ff"].map((color, index) => (
                <g
                    key={color}
                    transform={`translate(${11 + 14 * index} 12) rotate(${(index - 1) * 9})`}
                >
                    <circle
                        r="10"
                        fill={color}
                        stroke="white"
                        strokeWidth="2"
                    />
                    <g
                        fill="none"
                        stroke="#161616"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                    >
                        <path
                            d={
                                [
                                    "M-3 -4v3 M3 -4v3",
                                    "M-5 -1q1.8 -4 3.5 0 M1.5 -1q1.8 -4 3.5 0",
                                    "M-5 -3q1.8 3 3.5 0 M1.5 -3q1.8 3 3.5 0",
                                ][index]
                            }
                        />
                        <path d="M-5 2 Q0 7 5 2" />
                    </g>
                </g>
            ))}
        </svg>
    );
}

export function AnalyticsPill({ className }: { className?: string }) {
    const [visitors, setVisitors] = useState<number | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        const { signal } = controller;

        async function load() {
            const response = await fetch("/api/analytics/total", { signal });
            if (response.status !== 200) return;
            const count: unknown = (await response.json())?.visitors;
            if (
                !signal.aborted &&
                typeof count === "number" &&
                Number.isSafeInteger(count) &&
                count >= 0
            ) {
                setVisitors(count);
            }
        }

        void load().catch(() => {
            // A failed request leaves the optional counter hidden.
        });
        return () => controller.abort();
    }, []);

    if (visitors === null) return null;

    return (
        <div
            className={cn(
                "inline-flex w-fit max-w-full flex-wrap items-center justify-center gap-x-2.5 rounded-full border border-neutral-200/80 bg-white/80 px-4 py-1.5 font-serif text-sm italic shadow-[0_4px_20px_-4px_rgb(0_0_0/0.08)] backdrop-blur-md sm:text-base dark:border-neutral-800 dark:bg-neutral-900/80 dark:shadow-[0_4px_24px_-4px_rgb(0_0_0/0.5)]",
                className
            )}
        >
            <Faces />
            <span className="sr-only">
                Total since Web Analytics was enabled:{" "}
            </span>
            <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                {visitors > 0 && <span aria-hidden="true">+</span>}
                {number.format(visitors)}
            </span>
            <span className="text-neutral-600 dark:text-neutral-400">
                {visitors === 1 ? "visitor" : "visitors"}
            </span>
        </div>
    );
}
