import { z } from "zod";

export const messageLimit = 1000;

export const contactFormSchema = z.object({
    name: z
        .string()
        .regex(
            /^[^\r\n\u0085\u2028\u2029]*$/,
            "Use a single line for your name."
        )
        .trim()
        .min(2, "Enter at least 2 characters.")
        .max(100, "Keep your name within 100 characters."),
    phone: z
        .string()
        .trim()
        .min(10, "Include at least 10 digits.")
        .max(25, "Use at most 25 characters, including spaces.")
        .regex(
            /^\+?[0-9(). -]+$/,
            "Use digits, spaces, parentheses, dots or hyphens. Only a leading + is allowed."
        )
        .refine((value) => {
            const count = value.replace(/\D/g, "").length;
            return count >= 10 && count <= 15;
        }, "Include 10 to 15 digits."),
    email: z
        .string()
        .trim()
        .max(254, "Use at most 254 characters.")
        .pipe(z.email("Enter a valid email address.")),
    message: z
        .string()
        .trim()
        .min(10, "Write at least 10 characters.")
        .max(messageLimit, `Use at most ${messageLimit} characters.`),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
