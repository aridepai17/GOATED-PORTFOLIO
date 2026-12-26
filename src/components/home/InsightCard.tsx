"use client";

import { Suspense, lazy, useEffect, useId, useRef, useState } from "react";

import { ChartSpline } from "lucide-react";
import { useInView } from "motion/react";

import { Heading } from "@/components/common/Heading";
import type { WeeklyReport } from "@/lib/stats/analytics";

const metrics = [
    { key: "visitors", label: "Visitors", color: "#1683e8" },
    { key: "pageviews", label: "Views", color: "currentColor" },
] as const;
const format = new Intl.NumberFormat("en-US");
const calendar = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
});

function describe(day: WeeklyReport["days"][number]) {
    const label = calendar.format(new Date(day.date));
    if (day.visitors === null || day.pageviews === null)
        return label + " · No data";
    return `${label} · ${format.format(day.visitors)} visitors · ${format.format(day.pageviews)} views`;
}

export function InsightCard() {
    const [report, setReport] = useState<WeeklyReport | null>(null);
    const id = useId();

    useEffect(() => {
        const controller = new AbortController();
        async function load() {
            const response = await fetch("/api/analytics", {
                signal: controller.signal,
            });
            if (response.status !== 200) return;
            const data: WeeklyReport = await response.json();
            if (!controller.signal.aborted) setReport(data);
        }
        void load().catch(() => {
            // Optional section. Keep the rest of the homepage available offline.
        });
        return () => controller.abort();
    }, []);

    if (!report) return null;
    const { days, current, changes } = report;

    const muted = "text-xs text-zinc-600 dark:text-zinc-400";
    return (
        <section
            aria-labelledby={id}
            className="mt-8 mb-10 min-w-0 text-zinc-900 dark:text-white"
        >
            <div className="flex items-center justify-between py-3">
                <Heading
                    as="h2"
                    id={id}
                    className="mt-0"
                    Icon={<ChartSpline aria-hidden="true" className="size-6" />}
                >
                    Insights
                </Heading>
                <span className={muted}>
                    Last 7 days
                    <span className="sr-only"> including today, UTC</span>
                </span>
            </div>
            <dl className="grid grid-cols-2 divide-x divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                {metrics.map(({ key, label }) => {
                    const delta = changes[key];
                    return (
                        <div key={key} className="px-3 py-4 sm:px-6">
                            <dt className={muted}>{label}</dt>
                            <dd className="mt-1 flex flex-wrap items-baseline gap-x-2">
                                <span className="text-2xl font-medium tracking-tight">
                                    {format.format(current[key])}
                                </span>
                                {delta !== null && (
                                    <span
                                        className={`font-mono text-[11px] ${delta < 0 ? "text-rose-700 dark:text-rose-400" : "text-emerald-700 dark:text-emerald-400"}`}
                                    >
                                        <span aria-hidden="true">
                                            {delta < 0
                                                ? "▼"
                                                : delta > 0
                                                  ? "▲"
                                                  : "-"}{" "}
                                        </span>
                                        <span className="sr-only">
                                            {delta < 0
                                                ? "Down "
                                                : delta > 0
                                                  ? "Up "
                                                  : "Unchanged "}
                                        </span>
                                        {format.format(Math.abs(delta))}%
                                        <span className="sr-only">
                                            {" "}
                                            versus the prior seven days
                                        </span>
                                    </span>
                                )}
                            </dd>
                        </div>
                    );
                })}
            </dl>
            {report.source === "posthog" && (
                <p className={`px-3 pt-2 sm:px-6 ${muted}`}>
                    Visitors are counted once per day. Returning on another day
                    counts again.
                </p>
            )}
            <div className="px-3 pt-3 pb-4 sm:px-6">
                <div className={`mb-2 flex gap-6 ${muted}`}>
                    {metrics.map(({ key, label, color }) => (
                        <span key={key} className="flex items-center gap-2">
                            <span
                                className="h-0.5 w-3 rounded-full text-zinc-900 dark:text-white"
                                style={{ backgroundColor: color }}
                            />
                            {label}
                        </span>
                    ))}
                </div>
                <ol className="sr-only">
                    {days.map((day) => (
                        <li key={day.date}>{describe(day)}</li>
                    ))}
                </ol>
                <ChartSlot days={days} />
            </div>
        </section>
    );
}

const InsightChart = lazy(() => import("./InsightChart"));

function ChartSlot({ days }: Pick<WeeklyReport, "days">) {
    const slot = useRef<HTMLDivElement>(null);
    const near = useInView(slot, { once: true, margin: "400px 0px" });
    return (
        <div ref={slot} className="h-36 min-w-0">
            {near && (
                <Suspense fallback={null}>
                    <InsightChart
                        days={days}
                        metrics={metrics}
                        describe={describe}
                    />
                </Suspense>
            )}
        </div>
    );
}
