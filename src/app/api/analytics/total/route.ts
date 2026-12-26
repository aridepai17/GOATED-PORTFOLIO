import { unstable_cache } from "next/cache";

import { z } from "zod";

import { posthogVisits, publicAnalytics } from "@/lib/stats/posthog";

const headers = { "Cache-Control": "private, no-store" };
const result = z.object({
    data: z.object({ visitors: z.number().int().nonnegative() }),
});

const getTotal = unstable_cache(
    async (projectId: string, teamId: string) => {
        const url = new URL(
            "https://api.vercel.com/v1/query/web-analytics/visits/count"
        );
        url.searchParams.set("projectId", projectId);
        if (teamId) url.searchParams.set("teamId", teamId);

        const response = await fetch(url, {
            headers: {
                Authorization: `Bearer ${process.env.VERCEL_TOKEN?.trim()}`,
            },
            cache: "no-store",
            signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) throw new Error("Visitor count unavailable");
        return result.parse(await response.json()).data.visitors;
    },
    ["visitor-count-v1"],
    { revalidate: 3600 }
);

export async function GET() {
    try {
        const config = publicAnalytics();
        if (config) {
            const visits = await posthogVisits(
                config.endpoint,
                config.namespace,
                config.today
            );
            return Response.json({ visits }, { headers });
        }
        const project = process.env.VERCEL_PROJECT_ID?.trim();
        if (!project || !process.env.VERCEL_TOKEN?.trim()) {
            return new Response(null, { status: 204, headers });
        }

        const visitors = await getTotal(
            project,
            process.env.VERCEL_TEAM_ID?.trim() || ""
        );
        return Response.json({ visitors }, { headers });
    } catch {
        return new Response(null, { status: 503, headers });
    }
}
