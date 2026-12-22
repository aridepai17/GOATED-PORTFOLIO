import { getWeeklyReport } from "@/lib/stats/analytics";

const headers = { "Cache-Control": "private, no-store" };

export async function GET() {
    try {
        const report = await getWeeklyReport();
        return report
            ? Response.json(report, { headers })
            : new Response(null, { status: 204, headers });
    } catch {
        return new Response(null, { status: 503, headers });
    }
}
