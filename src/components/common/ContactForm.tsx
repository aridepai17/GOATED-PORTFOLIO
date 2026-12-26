"use client";

import { useRef, useState, useSyncExternalStore } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import {
    ArrowUpRight,
    Loader2,
    Mail,
    MessageCircle,
    Phone,
    User,
} from "lucide-react";
import { useForm, useWatch } from "react-hook-form";

import { track } from "@/components/analytics/events";
import { Reveal } from "@/components/common/Reveal";
import { Button } from "@/components/ui/button";
import {
    type ContactFormValues,
    contactFormSchema,
    messageLimit,
} from "@/validations/contact-schema";

const fields = [
    {
        key: "name",
        label: "Name",
        type: "text",
        placeholder: "Your full name",
        Icon: User,
    },
    {
        key: "phone",
        label: "Phone",
        type: "tel",
        placeholder: "+91 98765 43210",
        Icon: Phone,
    },
    {
        key: "email",
        label: "Email",
        type: "email",
        placeholder: "you@example.com",
        Icon: Mail,
    },
    {
        key: "message",
        label: "Message",
        type: "textarea",
        placeholder: "What would you like to work on together?",
        Icon: MessageCircle,
    },
] as const;

const inputStyle =
    "bg-background/60 border-border/80 placeholder:text-muted-foreground focus-visible:ring-ring w-full rounded-xl border pr-4 pl-10 text-base shadow-sm outline-none focus-visible:ring-2 aria-invalid:border-red-600 sm:text-sm dark:aria-invalid:border-red-400";

const subscribe = () => () => {};

export function ContactForm({
    email,
    enabled,
}: {
    email: string;
    enabled: boolean;
}) {
    const ready = useSyncExternalStore(
        subscribe,
        () => true,
        () => false
    );
    if (!ready) {
        return (
            <p className="text-muted-foreground wrap-anywhere">
                {email ? (
                    <>
                        Email me directly at{" "}
                        <a
                            href={`mailto:${email}`}
                            className="text-foreground underline underline-offset-4"
                        >
                            {email}
                        </a>
                        .
                    </>
                ) : (
                    "Enable JavaScript to use the contact form."
                )}
            </p>
        );
    }
    return (
        <Reveal delay={0.1}>
            <InteractiveForm email={email} enabled={enabled} />
        </Reveal>
    );
}

function InteractiveForm({
    email,
    enabled,
}: {
    email: string;
    enabled: boolean;
}) {
    const locked = useRef(false);
    const [pending, setPending] = useState(false);
    const [feedback, setFeedback] = useState<{
        ok: boolean;
        text: string;
    } | null>(null);
    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormSchema),
        mode: "onTouched",
        defaultValues: { name: "", phone: "", email: "", message: "" },
    });
    const message = useWatch({ control, name: "message" });

    async function send(values: ContactFormValues) {
        if (!enabled || locked.current) return;
        locked.current = true;
        track("contact_attempted");
        setPending(true);
        setFeedback(null);
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values),
                signal: AbortSignal.timeout(18000),
            });
            if (response.status === 429) {
                const wait = Number(response.headers.get("Retry-After")) || 60;
                track("contact_failed");
                setFeedback({
                    ok: false,
                    text: `Too many attempts. Try again in ${wait} seconds.`,
                });
                return;
            }
            if (response.status === 400 || response.status === 413) {
                track("contact_failed");
                setFeedback({
                    ok: false,
                    text: "Check your details and message length, then try again.",
                });
                return;
            }
            if (!response.ok || (await response.json())?.success !== true)
                throw new Error();
            track("contact_submitted");
            reset();
            setFeedback({
                ok: true,
                text: "Thanks! Your message was accepted for delivery.",
            });
        } catch {
            track("contact_failed");
            setFeedback({
                ok: false,
                text: "I couldn’t confirm delivery. Your draft is still here. Try again later or use the email link above.",
            });
        } finally {
            locked.current = false;
            setPending(false);
        }
    }

    return (
        <section
            aria-labelledby="contact-title"
            className="bg-card/80 border-border/70 relative overflow-hidden rounded-2xl border px-5 py-6 shadow-[0_12px_50px_-20px_rgb(0_0_0/0.25)] backdrop-blur-xl sm:p-8"
        >
            <div
                aria-hidden="true"
                className="from-muted/70 via-muted/20 pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b to-transparent"
            />
            <header className="relative space-y-3">
                <p className="text-muted-foreground flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase">
                    <span
                        aria-hidden="true"
                        className={`size-2 rounded-full ${enabled ? "bg-green-500" : "bg-amber-500"}`}
                    />
                    Get in touch
                </p>
                <h2
                    id="contact-title"
                    className="text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                    Send me a message
                </h2>
                <p
                    id="delivery-note"
                    className="text-muted-foreground text-sm leading-6 wrap-anywhere"
                >
                    {enabled
                        ? "Share a few details below."
                        : "This form is temporarily unavailable."}
                    {email && (
                        <>
                            {" "}
                            {enabled ? "Or email me at " : "Email me at "}
                            <a
                                className="text-foreground font-medium underline underline-offset-4"
                                href={`mailto:${email}`}
                            >
                                {email}
                            </a>
                            .
                        </>
                    )}
                </p>
            </header>
            <form
                aria-labelledby="contact-title"
                aria-describedby="delivery-note"
                noValidate
                method="post"
                aria-busy={pending}
                onChange={() => {
                    if (feedback) setFeedback(null);
                }}
                onSubmit={(event) => {
                    if (!enabled || locked.current) {
                        event.preventDefault();
                        return;
                    }
                    void handleSubmit(send)(event);
                }}
                className="relative mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
                {fields.map(({ key, label, placeholder, Icon, type }) => {
                    const id = `contact-${key}`;
                    const error = errors[key]?.message;
                    const multiline = key === "message";
                    const hint = multiline ? "message-count" : undefined;
                    const props = {
                        ...register(key),
                        id,
                        placeholder,
                        required: true,
                        disabled: !enabled,
                        readOnly: pending,
                        "aria-invalid": Boolean(error),
                        "aria-describedby":
                            [hint, error && `${id}-error`]
                                .filter(Boolean)
                                .join(" ") || undefined,
                    };
                    return (
                        <div
                            key={key}
                            className={
                                key === "email" || multiline
                                    ? "min-w-0 sm:col-span-2"
                                    : "min-w-0"
                            }
                        >
                            <div className="mb-2 flex items-center justify-between gap-2">
                                <label
                                    htmlFor={id}
                                    className="text-sm font-medium"
                                >
                                    {label}{" "}
                                    <span
                                        aria-hidden="true"
                                        className="text-red-700 dark:text-red-400"
                                    >
                                        *
                                    </span>
                                </label>
                                {multiline && (
                                    <span
                                        id="message-count"
                                        className="text-muted-foreground text-xs tabular-nums"
                                    >
                                        {message.length}/{messageLimit}
                                    </span>
                                )}
                            </div>
                            <div className="relative">
                                <Icon
                                    aria-hidden="true"
                                    className="text-muted-foreground pointer-events-none absolute top-4 left-3.5 size-4"
                                />
                                {multiline ? (
                                    <textarea
                                        {...props}
                                        maxLength={messageLimit}
                                        className={`${inputStyle} block min-h-36 resize-y py-3`}
                                    />
                                ) : (
                                    <input
                                        {...props}
                                        type={type}
                                        autoComplete={
                                            key === "phone" ? "tel" : key
                                        }
                                        className={`${inputStyle} h-12`}
                                    />
                                )}
                            </div>
                            {error && (
                                <p
                                    role="alert"
                                    id={`${id}-error`}
                                    className="mt-2 text-sm text-red-700 dark:text-red-400"
                                >
                                    {error}
                                </p>
                            )}
                        </div>
                    );
                })}
                <Button
                    disabled={!enabled}
                    aria-disabled={!enabled || pending}
                    type="submit"
                    aria-describedby="delivery-note"
                    className="bg-foreground text-background mt-2 h-12 w-full justify-between rounded-xl px-5 disabled:opacity-60 sm:col-span-2"
                >
                    {pending ? (
                        <>
                            Sending…{" "}
                            <Loader2
                                aria-hidden="true"
                                className="motion-safe:animate-spin"
                            />
                        </>
                    ) : (
                        <>
                            Send message <ArrowUpRight aria-hidden="true" />
                        </>
                    )}
                </Button>
            </form>
            <p
                role="status"
                aria-live="polite"
                className={`relative mt-4 text-sm empty:mt-0 ${feedback?.ok ? "text-green-800 dark:text-green-300" : "text-red-700 dark:text-red-400"}`}
            >
                {feedback?.text}
            </p>
        </section>
    );
}
