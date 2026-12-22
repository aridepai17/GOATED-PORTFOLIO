"use client";

import { useEffect, useId, useState } from "react";

import { ChartSpline } from "lucide-react";
import { useReducedMotion } from "motion/react";
import {
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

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
    const [focus, setFocus] = useState<number | null>(null);
    const id = useId();
    const reduce = useReducedMotion();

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
    const center = focus === null ? 0 : focus / (days.length - 1);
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
                                                  : "—"}{" "}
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
                <div className="h-36 min-w-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={days}
                            accessibilityLayer
                            margin={{ top: 12, right: 8, bottom: 8, left: 8 }}
                            onMouseMove={({ activeTooltipIndex }) =>
                                setFocus(
                                    activeTooltipIndex == null
                                        ? null
                                        : Number(activeTooltipIndex)
                                )
                            }
                            onMouseLeave={() => setFocus(null)}
                        >
                            <defs>
                                {metrics.map(({ key, color }) => (
                                    <linearGradient key={key} id={id + key}>
                                        {[-0.32, -0.06, 0.06, 0.32].map(
                                            (offset) => (
                                                <stop
                                                    key={offset}
                                                    offset={Math.min(
                                                        1,
                                                        Math.max(
                                                            0,
                                                            center + offset
                                                        )
                                                    )}
                                                    stopColor={color}
                                                    stopOpacity={
                                                        focus === null ||
                                                        Math.abs(offset) < 0.1
                                                            ? 1
                                                            : 0.25
                                                    }
                                                    className="motion-safe:transition-[stop-opacity]"
                                                />
                                            )
                                        )}
                                    </linearGradient>
                                ))}
                            </defs>
                            <XAxis dataKey="date" hide />
                            <YAxis hide domain={[0, "auto"]} />
                            <Tooltip
                                isAnimationActive={false}
                                cursor={{
                                    stroke: "currentColor",
                                    opacity: 0.3,
                                }}
                                content={({ active, label }) => {
                                    const day = days.find(
                                        (item) => item.date === label
                                    );
                                    return active && day ? (
                                        <div
                                            role="status"
                                            className="max-w-52 rounded-2xl bg-zinc-900 px-3 py-1.5 text-[11px] text-white shadow-lg dark:bg-white dark:text-zinc-900"
                                        >
                                            {describe(day)}
                                        </div>
                                    ) : null;
                                }}
                            />
                            {[...metrics].reverse().map(({ key, color }) => {
                                const values = days
                                    .map((day) => day[key])
                                    .filter((value) => value !== null);
                                return (
                                    <Line
                                        key={key}
                                        dataKey={key}
                                        name={key}
                                        type="monotone"
                                        strokeWidth={2}
                                        stroke={
                                            new Set(values).size > 1
                                                ? `url(#${id + key})`
                                                : color
                                        }
                                        dot={
                                            values.length < days.length
                                                ? { r: 3, fill: color }
                                                : false
                                        }
                                        activeDot={{
                                            r: 5,
                                            fill: color,
                                            strokeWidth: 2,
                                            className:
                                                "stroke-white dark:stroke-zinc-950",
                                        }}
                                        isAnimationActive={reduce === false}
                                        animationDuration={700}
                                    />
                                );
                            })}
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </section>
    );
}
