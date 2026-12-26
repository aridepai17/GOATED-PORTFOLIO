"use client";

import { useId, useState } from "react";

import { useReducedMotion } from "motion/react";
import {
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import type { WeeklyReport } from "@/lib/stats/analytics";

type Props = {
    days: WeeklyReport["days"];
    metrics: readonly { key: "visitors" | "pageviews"; color: string }[];
    describe: (day: WeeklyReport["days"][number]) => string;
};

export default function InsightChart({ days, metrics, describe }: Props) {
    const [focus, setFocus] = useState<number | null>(null);
    const id = useId();
    const reduce = useReducedMotion();

    const center = focus === null ? 0 : focus / (days.length - 1);
    return (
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
                            {[-0.32, -0.06, 0.06, 0.32].map((offset) => (
                                <stop
                                    key={offset}
                                    offset={Math.min(
                                        1,
                                        Math.max(0, center + offset)
                                    )}
                                    stopColor={color}
                                    stopOpacity={
                                        focus === null || Math.abs(offset) < 0.1
                                            ? 1
                                            : 0.25
                                    }
                                    className="motion-safe:transition-[stop-opacity]"
                                />
                            ))}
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
                        const day = days.find((item) => item.date === label);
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
                                className: "stroke-white dark:stroke-zinc-950",
                            }}
                            isAnimationActive={reduce === false}
                            animationDuration={700}
                        />
                    );
                })}
            </LineChart>
        </ResponsiveContainer>
    );
}
