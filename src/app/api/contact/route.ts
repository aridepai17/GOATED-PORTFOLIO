import { Resend } from "resend";

import { getContactSettings } from "@/lib/contact";
import { contactLimit } from "@/lib/contact-limit";
import { contactFormSchema } from "@/validations/contact-schema";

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

    const seconds = await contactLimit(request);
    if (seconds === null) return failure(503);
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
