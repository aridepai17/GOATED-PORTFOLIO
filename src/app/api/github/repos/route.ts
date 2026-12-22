import { z } from "zod";

import { githubConfig } from "@/config/github";
import type { Repository } from "@/lib/github";

const pageSchema = z.array(
    z.object({
        name: z.string().min(1),
        owner: z.object({ login: z.string() }),
        private: z.boolean(),
        visibility: z.string(),
        fork: z.boolean(),
        created_at: z.iso.datetime(),
        stargazers_count: z.int().nonnegative(),
    })
);

export async function GET() {
    const { username } = githubConfig;
    const headers = new Headers({ Accept: "application/vnd.github+json" });
    const token = process.env.GITHUB_TOKEN?.trim();
    if (token) headers.set("Authorization", `Bearer ${token}`);

    const start = new Date();
    start.setUTCFullYear(start.getUTCFullYear() - 1);
    const first = start.toISOString().slice(0, 10);
    const repos = new Map<string, Repository>();
    const signal = AbortSignal.timeout(8000);

    try {
        // Fetch newest first and stop once a page reaches the calendar boundary.
        for (let page = 1; ; page++) {
            const url = new URL(
                `https://api.github.com/users/${username}/repos`
            );
            url.search = new URLSearchParams({
                type: "owner",
                sort: "created",
                direction: "desc",
                per_page: "100",
                page: String(page),
            }).toString();
            const response = await fetch(url, {
                headers,
                signal,
                redirect: "error",
                cache: "no-store",
            });
            if (!response.ok) throw new Error("Repository lookup failed");
            const rows = pageSchema.parse(await response.json());
            for (const row of rows) {
                const date = row.created_at.slice(0, 10);
                if (
                    row.private ||
                    row.visibility !== "public" ||
                    row.fork ||
                    row.owner.login.toLowerCase() !== username.toLowerCase() ||
                    date < first
                )
                    continue;
                repos.set(row.name, {
                    name: row.name,
                    date,
                    stars: row.stargazers_count,
                });
            }
            if (
                rows.length < 100 ||
                rows[rows.length - 1].created_at.slice(0, 10) < first
            )
                break;
        }
        return Response.json(
            { repos: [...repos.values()] },
            {
                headers: {
                    "Cache-Control":
                        "public, s-maxage=3600, stale-while-revalidate=86400",
                },
            }
        );
    } catch {
        return Response.json(
            { repos: [] },
            { status: 502, headers: { "Cache-Control": "no-store" } }
        );
    }
}
