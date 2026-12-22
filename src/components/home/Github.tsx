"use client";

import { useEffect, useRef, useState } from "react";

import dynamic from "next/dynamic";

import { ArrowUpRight, Star } from "lucide-react";
import { useTheme } from "next-themes";
import type { BlockElement } from "react-activity-calendar";

import { Heading } from "@/components/common/Heading";
import { WakaTimeData } from "@/components/home/WakatimeData";
import { githubConfig } from "@/config/github";
import {
    type Contribution,
    type Repository,
    activityStats,
    calendarSize,
    repositoryDays,
    repositoryMarker,
} from "@/lib/github";

const Calendar = dynamic(
    () => import("react-activity-calendar").then((mod) => mod.ActivityCalendar),
    { ssr: false }
);
const dateFormat = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeZone: "UTC",
});
const { username, profile, gap, theme } = githubConfig;

type Tip = { date: string; text: string; x: number; y: number };

function Chart({ days }: { days: Contribution[] }) {
    const ref = useRef<HTMLDivElement>(null);
    const [size, setSize] = useState(11);
    const [tip, setTip] = useState<Tip | null>(null);
    const [events, setEvents] = useState<Map<string, Repository[]>>(
        () => new Map()
    );
    useEffect(() => {
        const controller = new AbortController();
        async function loadRepositories() {
            try {
                const response = await fetch("/api/github/repos", {
                    signal: controller.signal,
                });
                if (!response.ok) return;
                const data: { repos: Repository[] } = await response.json();
                if (!controller.signal.aborted && Array.isArray(data.repos)) {
                    setEvents(repositoryDays(data.repos));
                }
            } catch {
                // Repository markers are optional. The contribution data stands alone.
            }
        }
        void loadRepositories();
        return () => controller.abort();
    }, []);
    const tipRepos = tip ? (events.get(tip.date) ?? []) : [];
    const hasMarkers = days.some((day) => events.has(day.date));
    const { resolvedTheme } = useTheme();
    const scheme = resolvedTheme === "dark" ? "dark" : "light";
    const { longest, active, peak, total } = activityStats(days);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new ResizeObserver(() => {
            setSize(calendarSize(days, el.clientWidth, gap));
            setTip(null);
        });
        observer.observe(el);
        return () => observer.disconnect();
    }, [days]);

    function renderDay(block: BlockElement, day: Contribution) {
        const { date, count, level } = day;
        const text = `${dateFormat.format(new Date(date))} · ${count.toLocaleString("en-US")} ${count === 1 ? "contribution" : "contributions"}`;
        const repos = events.get(date);
        const marker = repos && repositoryMarker(date);
        const details = repos
            ?.map(
                (repo) =>
                    `${repo.name}, ${repo.stars} ${repo.stars === 1 ? "star" : "stars"}`
            )
            .join("; ");
        function show(el: SVGGElement) {
            const box = ref.current?.getBoundingClientRect();
            if (!box) return;
            const point = el.getBoundingClientRect();
            setTip({
                date,
                text,
                x: Math.max(
                    112,
                    Math.min(
                        box.width - 112,
                        point.left - box.left + point.width / 2
                    )
                ),
                y: point.top - box.top,
            });
        }
        const darkInk = scheme === "light" ? level < 4 : level >= 3;
        return (
            <g
                role="img"
                aria-label={
                    details ? `${text}. New repositories: ${details}` : text
                }
                data-day={date}
                tabIndex={date === days[days.length - 1].date ? 0 : -1}
                className="group cursor-default outline-none"
                onMouseEnter={(event) => show(event.currentTarget)}
                onMouseLeave={() => setTip(null)}
                onClick={(event) => show(event.currentTarget)}
                onFocus={(event) => show(event.currentTarget)}
                onBlur={() => setTip(null)}
                onKeyDown={(event) => {
                    if (event.key === "Escape") setTip(null);
                    const offsets: Record<string, number> = {
                        ArrowLeft: -7,
                        ArrowRight: 7,
                        ArrowUp: -1,
                        ArrowDown: 1,
                    };
                    const offset = offsets[event.key];
                    if (!offset) return;
                    event.preventDefault();
                    const next = days[days.indexOf(day) + offset];
                    if (!next) return;
                    const el = ref.current?.querySelector<SVGGElement>(
                        `[data-day="${next.date}"]`
                    );
                    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
                    el?.focus({ preventScroll: true });
                }}
            >
                {block}
                <rect
                    x={0}
                    y={block.props.y}
                    width={size}
                    height={size}
                    rx={size / 2}
                    fill="transparent"
                    className="stroke-transparent group-hover:stroke-current group-focus-visible:stroke-current"
                />
                {(marker || count > 0) && (
                    <text
                        x={size / 2}
                        y={Number(block.props.y) + size / 2}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontWeight={700}
                        fontSize={
                            marker
                                ? Math.max(10, size * 0.9)
                                : Math.min(
                                      size * 0.55,
                                      (size * 1.45) / String(count).length
                                  )
                        }
                        fill={darkInk ? "#071729" : "#fff"}
                        className="pointer-events-none select-none"
                    >
                        {marker ?? count}
                    </text>
                )}
            </g>
        );
    }

    return (
        <>
            <dl className="divide-border/60 mt-5 grid grid-cols-2 divide-x divide-y sm:grid-cols-4 sm:divide-y-0">
                {[
                    ["Longest streak", longest],
                    ["Active days", active],
                    ["Busiest day", peak],
                    ["Total contributions", total],
                ].map(([label, value]) => (
                    <div
                        key={label}
                        className="px-4 py-3 sm:first:pl-0 sm:last:pr-0"
                    >
                        <dt className="text-muted-foreground text-xs">
                            {label}
                        </dt>
                        <dd className="mt-2 text-2xl font-semibold tracking-tight">
                            {value.toLocaleString("en-US")}
                            {label === "Longest streak" && (
                                <span className="text-muted-foreground ml-1 text-xs font-normal">
                                    {longest === 1 ? "day" : "days"}
                                </span>
                            )}
                        </dd>
                    </div>
                ))}
            </dl>
            <div
                ref={ref}
                className="text-muted-foreground relative mt-5 min-h-32"
                onScrollCapture={() => setTip(null)}
            >
                <Calendar
                    data={days}
                    blockSize={size}
                    blockMargin={gap}
                    blockRadius={size / 2}
                    fontSize={12}
                    theme={theme}
                    colorScheme={scheme}
                    maxLevel={4}
                    showTotalCount={false}
                    showColorLegend={false}
                    renderBlock={renderDay}
                    style={{ margin: "0 auto" }}
                />
                {tip && (
                    <div
                        aria-hidden="true"
                        className="bg-foreground text-background pointer-events-none absolute z-20 w-56 max-w-full -translate-x-1/2 -translate-y-full rounded-xl px-2 py-2 text-center text-xs shadow-lg"
                        style={{ left: tip.x, top: tip.y - 6 }}
                    >
                        {tipRepos.slice(0, 3).map((repo) => (
                            <div
                                key={repo.name}
                                className="mb-1 flex items-center justify-between gap-2 text-left font-semibold"
                            >
                                <span className="min-w-0 truncate">
                                    {repo.name}
                                </span>
                                <span className="inline-flex shrink-0 items-center gap-1">
                                    <Star className="size-3" />
                                    {repo.stars.toLocaleString("en-US")}
                                </span>
                            </div>
                        ))}
                        {tipRepos.length > 3 && (
                            <p className="mb-1">+{tipRepos.length - 3} more</p>
                        )}
                        {tip.text}
                    </div>
                )}
            </div>
            <div
                aria-hidden="true"
                className="text-muted-foreground mt-4 flex items-center justify-center gap-1 text-xs"
            >
                <span className="mr-2">Less</span>
                {theme[scheme].map((color) => (
                    <span
                        key={color}
                        className="size-3 rounded-full"
                        style={{ backgroundColor: color }}
                    />
                ))}
                <span className="ml-2">More</span>
                {hasMarkers && <span className="ml-3">💥 New repo</span>}
            </div>
        </>
    );
}

export function Github() {
    const [days, setDays] = useState<Contribution[] | null | undefined>(
        undefined
    );
    useEffect(() => {
        const controller = new AbortController();
        async function load() {
            try {
                const response = await fetch("/api/github", {
                    signal: controller.signal,
                });
                if (!response.ok) throw new Error();
                const data = await response.json();
                if (
                    !Array.isArray(data.contributions) ||
                    !data.contributions.length
                )
                    throw new Error();
                if (!controller.signal.aborted) setDays(data.contributions);
            } catch {
                if (!controller.signal.aborted) setDays(null);
            }
        }
        void load();
        return () => controller.abort();
    }, []);
    return (
        <section aria-labelledby="github-activity" className="mt-5">
            <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <Heading
                    as="h2"
                    id="github-activity"
                    Icon={
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="size-7"
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.6"
                        >
                            <path d="M8.7 21.5v-3c0-1 .3-1.7.9-2.1-3.5-.4-6.5-1.7-6.5-6a6 6 0 0 1 1.6-4.1C4.2 5 4.3 3.5 4.8 2.4c1.5.1 3 .8 4.2 1.6a15 15 0 0 1 6 0c1.4-.9 3-1.5 4.2-1.6.6 1.3.6 2.8.1 3.9a6 6 0 0 1 1.6 4.1c0 4.3-3 5.6-6.5 6 .7.6.9 1.3.9 2.4v2.7M8.7 19c-4 1.2-4.1-2.3-6.3-2.4" />
                        </svg>
                    }
                >
                    GitHub Activity
                </Heading>
                <a
                    href={profile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 rounded text-xs font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 md:text-lg"
                >
                    View profile{" "}
                    <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                    />
                </a>
            </div>
            <div className="flex flex-col justify-between gap-2 md:flex-row">
                <p>
                    <strong>{username}</strong> · Contributions over the past
                    year
                </p>
                <WakaTimeData />
            </div>
            {days === undefined ? (
                <p
                    role="status"
                    className="text-muted-foreground py-16 text-center text-sm"
                >
                    Loading GitHub activity…
                </p>
            ) : days === null ? (
                <p
                    role="status"
                    className="text-muted-foreground mt-5 rounded-xl border-2 border-dashed p-8 text-center text-sm"
                >
                    Activity is temporarily unavailable.{" "}
                    <a className="underline underline-offset-4" href={profile}>
                        Check GitHub
                    </a>
                </p>
            ) : (
                <Chart days={days} />
            )}
        </section>
    );
}
