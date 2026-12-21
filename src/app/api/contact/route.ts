import { isIP } from "node:net";
import { Resend } from "resend";

import { getContactSettings } from "@/lib/contact";
import { contactFormSchema } from "@/validations/contact-schema";

const windowMs = 60_000;
const attempts = new Map<string, { count: number; expires: number }>();
let sweepAt = 0;

// Per-process only. Outside Vercel no proxy header is trusted.
function retryAfter(request: Request) {
    const now = Date.now();
    if (now >= sweepAt) {
        for (const [key, bucket] of attempts) {
            if (bucket.expires <= now) attempts.delete(key);
        }
        sweepAt = now + windowMs;
    }

    const ip =
        process.env.VERCEL === "1"
            ? request.headers.get("x-vercel-forwarded-for")?.trim()
            : undefined;
    const key = ip && isIP(ip) ? ip : "shared";
    const bucket = attempts.get(key);
    if (!bucket || bucket.expires <= now) {
        if (!bucket && attempts.size >= 10000) return 60;
        attempts.set(key, { count: 1, expires: now + windowMs });
        return 0;
    }
    if (bucket.count >= 5) return Math.ceil((bucket.expires - now) / 1000);
    bucket.count++;
    return 0;
}

function failure(status: number, seconds?: number) {
    return Response.json(
        { success: false },
        {
            status,
            headers: seconds ? { "Retry-After": String(seconds) } : undefined,
        }
    );
}

async function readPayload(request: Request) {
    const limit = 16384;
    if (Number(request.headers.get("content-length")) > limit)
        return failure(413);
    const reader = request.body?.getReader();
    if (!reader) return failure(400);
    const buffer = new Uint8Array(limit);
    let used = 0;
    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (used + value.byteLength > limit) {
                void reader.cancel().catch(() => {});
                return failure(413);
            }
            buffer.set(value, used);
            used += value.byteLength;
        }
        const json: unknown = JSON.parse(
            new TextDecoder("utf-8", { fatal: true }).decode(
                buffer.subarray(0, used)
            )
        );
        const result = contactFormSchema.safeParse(json);
        return result.success ? result.data : failure(400);
    } catch {
        return failure(400);
    } finally {
        reader.releaseLock();
    }
}

export async function POST(request: Request) {
    const settings = getContactSettings();
    if (!settings) return failure(503);

    const seconds = retryAfter(request);
    if (seconds) return failure(429, seconds);
    const type = request.headers
        .get("content-type")
        ?.split(";")[0]
        .trim()
        .toLowerCase();
    if (type !== "application/json") return failure(415);

    const input = await readPayload(request);
    if (input instanceof Response) return input;
    const { name, email, phone, message } = input;
    try {
        const resend = new Resend(settings.apiKey);
        // Plain text keeps submitted markup inert. No visitor text in the subject.
        const { data, error } = await resend.emails.send(
            {
                from: settings.from,
                to: [settings.to],
                replyTo: email,
                subject: "New portfolio enquiry",
                text: [
                    `Name: ${name}`,
                    `Email: ${email}`,
                    `Phone: ${phone}`,
                    "",
                    message,
                ].join("\n"),
            },
            { signal: AbortSignal.timeout(12000) }
        );
        if (error?.statusCode === 429) return failure(429, 60);
        if (error || !data?.id) return failure(502);
        return Response.json({ success: true });
    } catch {
        return failure(502);
    }
}
