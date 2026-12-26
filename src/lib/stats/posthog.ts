import { unstable_cache } from "next/cache";

import "server-only";
import { z } from "zod";

const count = z.number().int().nonnegative();
const responseSchema = z.object({
    results: z.array(z.unknown()),
    hasMore: z.boolean().nullish(),
    error: z.string().nullish(),
});

export function publicAnalytics() {
    const project = process.env.POSTHOG_PROJECT_ID?.trim();
    const key = process.env.POSTHOG_QUERY_KEY?.trim();
    // Leave existing installations on Vercel until explicitly configured.
    if (!project && !key) return null;
    const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
    const region =
        host === "https://eu.i.posthog.com"
            ? "eu"
            : host === "https://us.i.posthog.com"
              ? "us"
              : null;
    if (!region || !project || !/^[1-9]\d*$/.test(project) || !key)
        throw new Error("Invalid analytics configuration");
    return {
        namespace: `portfolio:visits:v1:${region}:${project}`,
        endpoint: `https://${region}.posthog.com/api/projects/${project}/query/`,
        today: Math.floor(Date.now() / 86400000),
    };
}

async function query(endpoint: string, sql: string) {
    const response = await fetch(endpoint, {
        method: "POST",
        redirect: "error",
        headers: {
            Authorization: `Bearer ${process.env.POSTHOG_QUERY_KEY?.trim()}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: { kind: "HogQLQuery", query: sql } }),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Analytics unavailable");
    const data = responseSchema.parse(await response.json());
    if (data.hasMore || data.error) throw new Error("Incomplete analytics");
    return data.results;
}

const daily = z.array(z.tuple([count, count, count])).max(14);
export const posthogWeek = unstable_cache(
    async (endpoint: string, today: number) => {
        // Use epoch days to keep UTC boundaries independent of project timezone.
        const rows = daily.parse(
            await query(
                endpoint,
                `
            SELECT floor(toUnixTimestamp(timestamp) / 86400) AS utc_day,
                   uniqExact(distinct_id), count()
            FROM events
            WHERE event = '$pageview'
              AND timestamp >= toDateTime(${(today - 13) * 86400})
              AND timestamp < toDateTime(${(today + 1) * 86400})
            GROUP BY utc_day ORDER BY utc_day LIMIT 15`
            )
        );
        const days = Array.from({ length: 14 }, (_, index) => ({
            date: new Date((today - 13 + index) * 86400000)
                .toISOString()
                .slice(0, 10),
            visitors: 0,
            pageviews: 0,
        }));
        const seen = new Set<number>();
        for (const [day, visitors, pageviews] of rows) {
            const entry = days[day - today + 13];
            if (!entry || seen.has(day) || visitors > pageviews)
                throw new Error("Invalid analytics day");
            seen.add(day);
            Object.assign(entry, { visitors, pageviews });
        }
        const sum = (start: number) =>
            days.slice(start, start + 7).reduce(
                (total, day) => ({
                    visitors: total.visitors + day.visitors,
                    pageviews: total.pageviews + day.pageviews,
                }),
                { visitors: 0, pageviews: 0 }
            );
        return { days: days.slice(7), current: sum(7), previous: sum(0) };
    },
    ["posthog-week-v1"],
    { revalidate: 3600 }
);

// PostHog can expire old events. Merge daily high-water marks atomically.
// The same snapshot, a concurrent request or a delayed read adds nothing twice.
const merge = `
local key = KEYS[1]
local total = 0
local previous = redis.call("HGETALL", key)
local days = {}
for i = 1, #previous, 2 do
    local n = tonumber(previous[i + 1])
    days[previous[i]] = n
    total = total + n
end
for i = 1, #ARGV, 2 do
    local day = ARGV[i]
    local n = tonumber(ARGV[i + 1])
    local old = days[day] or 0
    if n > old then
        redis.call("HSET", key, day, n)
        total = total + n - old
    end
end
return total
`;

export const posthogVisits = unstable_cache(
    async (endpoint: string, namespace: string, today: number) => {
        const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
        const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
        if (
            !url ||
            !/^https:\/\/[a-z0-9-]+\.upstash\.io\/?$/i.test(url) ||
            !token
        )
            throw new Error("Visit storage unavailable");
        const rows = z
            .array(z.tuple([count, count]))
            .max(9999)
            .parse(
                await query(
                    endpoint,
                    `
                SELECT floor(toUnixTimestamp(timestamp) / 86400) AS utc_day, count()
                FROM events WHERE event = 'document_entered'
                  AND timestamp < toDateTime(${(today + 1) * 86400})
                GROUP BY utc_day ORDER BY utc_day LIMIT 10000`
                )
            );
        const seen = new Set<number>();
        for (const [day, n] of rows) {
            if (day > today || seen.has(day) || !n)
                throw new Error("Invalid visit day");
            seen.add(day);
        }
        const response = await fetch(url, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify([
                "EVAL",
                merge,
                "1",
                namespace,
                ...rows.flat().map(String),
            ]),
            cache: "no-store",
            redirect: "error",
            signal: AbortSignal.timeout(4000),
        });
        if (!response.ok) throw new Error("Visit storage unavailable");
        const { result } = z
            .object({ result: count })
            .parse(await response.json());
        return result;
    },
    ["posthog-visits-v1"],
    { revalidate: 3600 }
);
