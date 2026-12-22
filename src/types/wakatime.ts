export type CodingSnapshot = {
    date: string;
    timezone: string;
    measuredAt: number;
    activeUntil: number;
    todaySeconds: number;
    yesterdaySeconds: number;
    editor: string | null;
};
