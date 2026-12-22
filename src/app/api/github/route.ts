import { z } from "zod";

import { githubConfig } from "@/config/github";

const day = z.object({
    date: z.iso.date(),
    count: z.int().nonnegative(),
    level: z.int().min(0).max(4),
});

const payload = z.object({ contributions: z.array(day).max(400) });
const endpoint = `https://github-contributions-api.jogruber.de/v4/${githubConfig.username}?y=last`;

export async function GET() {
    try {
        const response = await fetch(endpoint, {
            cache: "no-store",
            signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) throw new Error("Provider unavailable");
        const data = payload.parse(await response.json());
        const today = new Date().toISOString().slice(0, 10);
        const start = new Date(today);
        start.setUTCFullYear(start.getUTCFullYear() - 1);
        const first = start.toISOString().slice(0, 10);
        const contributions = data.contributions
            .filter(({ date }) => date >= first && date <= today)
            .sort((a, b) => a.date.localeCompare(b.date));

        // An incomplete series could invent a streak or look like inactivity.
        if (
            contributions.length < 364 ||
            contributions.some(
                ({ date }, index) =>
                    index > 0 &&
                    Date.parse(date) -
                        Date.parse(contributions[index - 1].date) !==
                        86400000
            )
        )
            throw new Error("Incomplete calendar");

        return Response.json(
            { contributions },
            {
                headers: {
                    "Cache-Control":
                        "public, s-maxage=3600, stale-while-revalidate=86400",
                },
            }
        );
    } catch {
        return Response.json(
            { error: "GitHub activity is unavailable." },
            {
                status: 502,
                headers: { "Cache-Control": "no-store" },
            }
        );
    }
}
