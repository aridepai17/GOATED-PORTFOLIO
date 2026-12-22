"use client";

import { useEffect, useState } from "react";

import { codingDisplay, localDay } from "@/lib/stats/wakatimeStats";
import type { CodingSnapshot } from "@/types/wakatime";

type Display = ReturnType<typeof codingDisplay>;

export function WakaTimeData() {
    const [display, setDisplay] = useState<Display | null>(null);
    useEffect(() => {
        let poll: number | undefined;
        let tick: number | undefined;
        let request: AbortController | undefined;
        let disabled = false;
        let resumeAt = 0;

        function stop() {
            request?.abort();
            window.clearTimeout(poll);
            window.clearTimeout(tick);
        }

        function schedule(delay: number) {
            window.clearTimeout(poll);
            poll = window.setTimeout(refresh, Math.min(delay, 2_147_483_647));
        }

        async function refresh() {
            if (disabled || document.hidden) return;
            if (resumeAt > Date.now()) return schedule(resumeAt - Date.now());
            request?.abort();
            const controller = new AbortController();
            request = controller;
            try {
                const response = await fetch("/api/wakatime", {
                    cache: "no-store",
                    signal: controller.signal,
                });
                if (controller.signal.aborted) return;
                if (response.status === 204) {
                    disabled = true;
                    stop();
                    setDisplay(null);
                    return;
                }
                if (response.status === 429)
                    resumeAt =
                        Date.now() +
                        (Number(response.headers.get("Retry-After")) || 60) *
                            1000;
                if (!response.ok) throw new Error();
                const snapshot: CodingSnapshot & { serverTime: number } =
                    await response.json();
                if (controller.signal.aborted) return;
                const offset = snapshot.serverTime - Date.now();
                window.clearTimeout(tick);
                function update() {
                    const now = Date.now() + offset;
                    if (localDay(now, snapshot.timezone) !== snapshot.date) {
                        setDisplay(null);
                        schedule(0);
                        return;
                    }
                    const next = codingDisplay(snapshot, now);
                    setDisplay(next);
                    if (next.live) tick = window.setTimeout(update, 1000);
                }
                schedule(30_000);
                update();
            } catch {
                if (controller.signal.aborted) return;
                window.clearTimeout(tick);
                setDisplay({
                    live: false,
                    label: "Coding activity unavailable",
                    summary: "",
                });
                schedule(Math.max(30_000, resumeAt - Date.now()));
            }
        }

        function visibility() {
            stop();
            setDisplay(null);
            if (!document.hidden) void refresh();
        }
        void refresh();
        document.addEventListener("visibilitychange", visibility);
        return () => {
            document.removeEventListener("visibilitychange", visibility);
            stop();
        };
    }, []);
    if (!display) return null;
    return (
        <div className="text-muted-foreground text-sm md:text-right">
            <p className="text-foreground inline-flex items-center gap-2 font-semibold">
                {display.live && (
                    <span
                        aria-hidden="true"
                        className="size-2 rounded-full bg-emerald-500"
                    />
                )}
                {display.label}
            </p>
            {display.summary && (
                <p className="tabular-nums">{display.summary}</p>
            )}
        </div>
    );
}
