import "server-only";
import { z } from "zod";

import { hasContactLimit } from "@/lib/contact-limit";

const mailSettings = z.object({
    apiKey: z.string().trim().min(1),
    from: z.string().trim().pipe(z.email()),
    to: z.string().trim().pipe(z.email()),
});

let diagnosticsLogged = false;

export function getContactSettings() {
    const result = mailSettings.safeParse({
        apiKey: process.env.RESEND_API_KEY,
        from: process.env.RESEND_FROM_EMAIL,
        to: process.env.CONTACT_EMAIL,
    });

    const limiterReady = hasContactLimit();

    if (result.success && limiterReady) return result.data;
    if (diagnosticsLogged) return null;
    diagnosticsLogged = true;

    const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
    const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

    const header =
        process.env.VERCEL === "1"
            ? "x-vercel-forwarded-for"
            : process.env.CONTACT_TRUSTED_IP_HEADER?.trim();

    console.error("[CONTACT_DIAGNOSTICS]", {
        mailSettingsValid: result.success,
        invalidMailFields: result.success
            ? []
            : result.error.issues.map((issue) => issue.path.join(".")),
        limiterReady,
        redisUrlPresent: Boolean(redisUrl),
        redisUrlValid: Boolean(
            redisUrl && /^https:\/\/[a-z0-9-]+\.upstash\.io\/?$/i.test(redisUrl)
        ),
        redisTokenPresent: Boolean(redisToken),
        isVercel: process.env.VERCEL === "1",
        headerValid: Boolean(header && /^[a-z0-9-]+$/i.test(header)),
        nodeEnv: process.env.NODE_ENV,
        vercelEnv: process.env.VERCEL_ENV,
    });

    return null;
}
