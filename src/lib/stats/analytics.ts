import { unstable_cache } from "next/cache";

import "server-only";
import { z } from "zod";

import { posthogWeek, publicAnalytics } from "./posthog";

const count = z.number().int().nonnegative();
const totals = z.object({ visitors: count, pageviews: count });
const series = z.array(totals.extend({ timestamp: z.iso.datetime() }));

function change(value: number, baseline?: number) {
    return baseline
        ? Math.round(((value - baseline) / baseline) * 1000) / 10
        : null;
}

const report = unstable_cache(
    async (projectId: string, teamId: string, today: string) => {
        const day = (ago: number) =>
            new Date(Date.parse(today) - ago * 86400000)
                .toISOString()
                .slice(0, 10);

        async function query(daily: boolean, offset = 0) {
            const params = new URLSearchParams({
                projectId,
                since: day(offset + 6),
                until: day(offset),
            });
            if (teamId) params.set("teamId", teamId);
            if (daily) params.set("by", "day");
            const endpoint = daily ? "aggregate" : "count";
            const response = await fetch(
                `https://api.vercel.com/v1/query/web-analytics/visits/${endpoint}?${params}`,
                {
                    headers: {
                        Authorization: `Bearer ${process.env.VERCEL_TOKEN?.trim()}`,
                    },
                    cache: "no-store",
                    signal: AbortSignal.timeout(6000),
                }
            );
            if (!response.ok) throw new Error("Analytics unavailable");
            return (await response.json()).data;
        }

        const [rows, current, previous] = await Promise.all([
            query(true).then((data) => series.parse(data)),
            query(false).then((data) => totals.parse(data)),
            query(false, 7)
                .then((data) => totals.parse(data))
                .catch(() => null),
        ]);

        const dates = Array.from({ length: 7 }, (_, i) => day(6 - i));
        const indexed = new Map(
            rows.map((row) => [row.timestamp.slice(0, 10), row])
        );
        if (
            indexed.size !== rows.length ||
            [...indexed.keys()].some((date) => !dates.includes(date))
        )
            throw new Error("Unexpected analytics dates");

        // A sparse response can omit days with no traffic. Only infer zero
        // when the returned rows already account for every pageview.
        const complete =
            rows.reduce((sum, row) => sum + row.pageviews, 0) ===
            current.pageviews;
        const missing = complete ? 0 : null;
        return {
            source: "vercel" as const,
            current,
            changes: {
                visitors: change(current.visitors, previous?.visitors),
                pageviews: change(current.pageviews, previous?.pageviews),
            },
            days: dates.map((date) => ({
                date,
                visitors: indexed.get(date)?.visitors ?? missing,
                pageviews: indexed.get(date)?.pageviews ?? missing,
            })),
        };
    },
    ["weekly-traffic-v1"],
    { revalidate: 3600 }
);

export type WeeklyReport = NonNullable<
    Awaited<ReturnType<typeof getWeeklyReport>>
>;

export async function getWeeklyReport() {
    const config = publicAnalytics();
    if (config) {
        const { days, current, previous } = await posthogWeek(
            config.endpoint,
            config.today
        );
        return {
            source: "posthog" as const,
            days,
            current,
            changes: {
                visitors: change(current.visitors, previous.visitors),
                pageviews: change(current.pageviews, previous.pageviews),
            },
        };
    }
    const project = process.env.VERCEL_PROJECT_ID?.trim();
    if (!process.env.VERCEL_TOKEN?.trim() || !project) return null;
    return report(
        project,
        process.env.VERCEL_TEAM_ID?.trim() || "",
        new Date().toISOString().slice(0, 10)
    );
}
