import "server-only";
import { z } from "zod";

const mailSettings = z.object({
    apiKey: z.string().trim().min(1),
    from: z.string().trim().pipe(z.email()),
    to: z.string().trim().pipe(z.email()),
});

export function getContactSettings() {
    const result = mailSettings.safeParse({
        apiKey: process.env.RESEND_API_KEY,
        from: process.env.RESEND_FROM_EMAIL,
        to: process.env.CONTACT_EMAIL,
    });
    return result.success ? result.data : null;
}
