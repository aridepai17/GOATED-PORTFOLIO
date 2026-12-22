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
