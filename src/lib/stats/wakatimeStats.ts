import type { CodingSnapshot } from "@/types/wakatime";

export function localDay(timestamp: number, timezone: string) {
    return new Intl.DateTimeFormat("sv-SE", {
        timeZone: timezone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(timestamp);
}

export function priorDay(date: string) {
    return new Date(Date.parse(date) - 86_400_000).toISOString().slice(0, 10);
}

function duration(seconds: number) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds / 60) % 60;
    return [hours && `${hours} hr`, `${minutes} min`, `${seconds % 60} sec`]
        .filter(Boolean)
        .join(" ");
}

export function codingDisplay(snapshot: CodingSnapshot, now: number) {
    const live = now < snapshot.activeUntil;
    const elapsed = Math.max(0, Math.floor((now - snapshot.measuredAt) / 1000));
    return {
        live,
        label: live
            ? snapshot.editor
                ? `Coding in ${snapshot.editor}`
                : "Coding now"
            : "Offline",
        summary: live
            ? `Today · ${duration(snapshot.todaySeconds + elapsed)}`
            : `Yesterday · ${duration(snapshot.yesterdaySeconds)}`,
    };
}
