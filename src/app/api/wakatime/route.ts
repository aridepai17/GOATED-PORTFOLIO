import { z } from "zod";

import { localDay, priorDay } from "@/lib/stats/wakatimeStats";
import type { CodingSnapshot } from "@/types/wakatime";

const summaries = z.object({
    data: z.array(
        z.object({
            range: z.object({ date: z.iso.date() }),
            grand_total: z.object({ total_seconds: z.number().nonnegative() }),
        })
    ),
});
const heartbeats = z.object({
    timezone: z.string().min(1),
    data: z.array(z.object({ time: z.number(), editor: z.string().nullish() })),
});

const editors = new Map([
    ["cursor", "Cursor"],
    ["vscode", "VS Code"],
    ["vs code", "VS Code"],
    ["visual studio code", "VS Code"],
    ["neovim", "Neovim"],
    ["vim", "Vim"],
    ["intellij idea", "IntelliJ IDEA"],
    ["pycharm", "PyCharm"],
]);

let cache: CodingSnapshot | undefined;
let pending: Promise<CodingSnapshot> | undefined;
let retryAt = 0;

async function read(
    token: string,
    path: string,
    params: Record<string, string>
) {
    const url = new URL(`https://wakatime.com/api/v1/users/current/${path}`);
    url.search = new URLSearchParams(params).toString();
    const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(8000),
    });
    if (response.status === 429) {
        const value = response.headers.get("Retry-After") ?? "";
        const delay = Number(value) * 1000 || Date.parse(value) - Date.now();
        retryAt = Math.max(
            retryAt,
            Date.now() + (delay > 0 && Number.isFinite(delay) ? delay : 60_000)
        );
    }
    if (!response.ok) throw new Error("Activity unavailable");
    return response.json();
}

let accountTimezone: string | undefined;

async function recentHeartbeats(token: string, threshold: number) {
    // Heartbeats use account-local dates. Bootstrap with a non-future date
    // and use the timezone returned by WakaTime for subsequent requests.
    const probeDate = accountTimezone
        ? localDay(Date.now(), accountTimezone)
        : priorDay(localDay(Date.now(), "UTC"));
    const probe = heartbeats.parse(
        await read(token, "heartbeats", { date: probeDate })
    );
    const now = Date.now();
    const last = localDay(now, probe.timezone);
    // Only the current display day can contribute. Bound unusually long
    // thresholds while allowing for daylight saving transitions.
    const first = localDay(
        now - Math.min(threshold, 48 * 3600) * 1000,
        probe.timezone
    );
    accountTimezone = probe.timezone;

    const dates: string[] = [];
    for (let day = last; day >= first; day = priorDay(day)) dates.push(day);
    const pages = await Promise.all(
        dates.map(async (date) => {
            if (date === probeDate) return probe.data;
            const page = heartbeats.parse(
                await read(token, "heartbeats", { date })
            );
            if (page.timezone !== probe.timezone)
                throw new Error("Account timezone changed");
            return page.data;
        })
    );
    return pages.flat();
}

async function sample(
    token: string,
    timezone: string,
    date: string,
    threshold: number
): Promise<CodingSnapshot> {
    const yesterday = priorDay(date);
    const [totals, beats] = await Promise.all([
        read(token, "summaries", {
            start: yesterday,
            end: date,
            timezone,
        }).then((value) => summaries.parse(value).data),
        recentHeartbeats(token, threshold),
    ]);
    const seconds = (day: string) => {
        const entry = totals.find((item) => item.range.date === day);
        if (!entry) throw new Error("Missing daily summary");
        return Math.floor(entry.grand_total.total_seconds);
    };
    const measuredAt = Date.now();
    const latest = beats.reduce<(typeof beats)[number] | undefined>(
        (best, beat) =>
            beat.time * 1000 <= measuredAt && (!best || beat.time > best.time)
                ? beat
                : best,
        undefined
    );
    const timestamp = latest ? latest.time * 1000 : 0;
    const activeUntil =
        timestamp > measuredAt - threshold * 1000 &&
        localDay(timestamp, timezone) === date
            ? Math.floor(timestamp + threshold * 1000)
            : 0;

    // Only expose aggregate times and an allowlisted editor label.
    return {
        date,
        timezone,
        measuredAt,
        activeUntil,
        todaySeconds: seconds(date),
        yesterdaySeconds: seconds(yesterday),
        editor: activeUntil
            ? (editors.get(latest?.editor?.toLowerCase() ?? "") ?? null)
            : null,
    };
}

export async function GET() {
    const headers = new Headers({ "Cache-Control": "private, no-store" });
    const token = process.env.WAKATIME_OAUTH_TOKEN?.trim();
    if (!token) return new Response(null, { status: 204, headers });
    const timezone = process.env.WAKATIME_TIMEZONE?.trim() || "Asia/Kolkata";
    const threshold = Number(
        process.env.WAKATIME_ONLINE_THRESHOLD_SECONDS || 180
    );
    try {
        const now = Date.now();
        const date = localDay(now, timezone);
        if (!Number.isSafeInteger(threshold) || threshold <= 0)
            throw new Error("Invalid threshold");
        if (
            cache &&
            cache.date === date &&
            cache.timezone === timezone &&
            now - cache.measuredAt < 30_000
        ) {
            return Response.json({ ...cache, serverTime: now }, { headers });
        }
        if (now >= retryAt) {
            pending ??= sample(token, timezone, date, threshold).finally(() => {
                pending = undefined;
            });
            const result = await pending;
            if (result.date !== localDay(Date.now(), timezone))
                throw new Error("Date changed");
            cache = result;
            return Response.json(
                { ...result, serverTime: Date.now() },
                { headers }
            );
        }
    } catch {
        // Do not send provider errors, heartbeat payloads or credentials to clients.
    }
    const limited = retryAt > Date.now();
    if (limited)
        headers.set(
            "Retry-After",
            String(Math.max(1, Math.ceil((retryAt - Date.now()) / 1000)))
        );
    return Response.json(
        { error: "Activity unavailable" },
        { status: limited ? 429 : 503, headers }
    );
}
