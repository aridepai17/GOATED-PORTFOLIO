import type { Activity } from "react-activity-calendar";

export type Contribution = Activity;

export function activityStats(days: Contribution[]) {
    let total = 0;
    let active = 0;
    let run = 0;
    let longest = 0;
    let peak = 0;
    for (const { count } of days) {
        total += count;
        if (count > 0) active++;
        run = count ? run + 1 : 0;
        longest = Math.max(longest, run);
        peak = Math.max(peak, count);
    }
    return { total, active, longest, peak };
}

export function calendarSize(days: Contribution[], width: number, gap: number) {
    const offset = new Date(days[0].date).getUTCDay();
    const columns = Math.ceil((days.length + offset) / 7);
    const size = Math.floor((width + gap) / columns) - gap;
    return Math.max(11, Math.min(22, size));
}

export type Repository = { name: string; date: string; stars: number };

const markers = ["💥", "🌟", "🚀", "⚡", "🪐", "🔥", "🎯", "🌊"];

export function repositoryDays(repos: Repository[]) {
    const groups = new Map<string, Repository[]>();
    for (const repo of repos) {
        const existing = groups.get(repo.date);
        if (existing) existing.push(repo);
        else groups.set(repo.date, [repo]);
    }
    return groups;
}

export function repositoryMarker(date: string) {
    return markers[Math.floor(Date.parse(date) / 86_400_000) % markers.length];
}
