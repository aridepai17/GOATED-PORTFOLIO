"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

import Image from "next/image";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { createPortal } from "react-dom";

import { Reveal } from "@/components/common/Reveal";
import { heroConfig } from "@/config/hero";
import type { SocialLink } from "@/types/common";

const profileOrder = [
    "X",
    "GitHub",
    "Instagram",
    "LinkedIn",
] as const satisfies readonly SocialLink["name"][];
type Platform = (typeof profileOrder)[number] | "Email";

const images: Record<Platform, string> = {
    X: "/assets/x.png",
    GitHub: "/assets/github.png",
    LinkedIn: "/assets/linkedin.png",
    Instagram: "/assets/instagram.png",
    Email: "/assets/mail.png",
};

const marks = {
    X: <path d="M4 3h5l12 18h-5ZM4 21l6.7-7.6M20 3l-6.6 7.6" />,
    GitHub: (
        <path d="M8.7 21.5v-3c0-1 .3-1.7.9-2.1-3.5-.4-6.5-1.7-6.5-6a6 6 0 0 1 1.6-4.1C4.2 5 4.3 3.5 4.8 2.4c1.5.1 3 .8 4.2 1.6a15 15 0 0 1 6 0c1.4-.9 3-1.5 4.2-1.6.6 1.3.6 2.8.1 3.9a6 6 0 0 1 1.6 4.1c0 4.3-3 5.6-6.5 6 .7.6.9 1.3.9 2.4v2.7M8.7 19c-4 1.2-4.1-2.3-6.3-2.4" />
    ),
    LinkedIn: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="4" />
            <path d="M8 11v5.5M8 7.6v.3M12 16.5V11m0 2.4c0-3.3 4.5-3.3 4.5 0v3.1" />
        </>
    ),
    Instagram: (
        <>
            <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
            <circle cx="12" cy="12" r="3.6" />
            <circle cx="17" cy="7" r=".35" />
        </>
    ),
    Email: (
        <>
            <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
            <path d="m3 7 9 6 9-6" />
        </>
    ),
};

const links: { name: Platform; href: string }[] = [];

for (const name of profileOrder) {
    const profile = heroConfig.socialLinks.find((link) => link.name === name);
    if (profile?.href.trim()) links.push({ name, href: profile.href.trim() });
}

if (heroConfig.email) {
    links.push({ name: "Email", href: `mailto:${heroConfig.email}` });
}

const width = 240;
const height = 148;
const gap = 14;
const edge = 8;

type Card = {
    src: string;
    left: number;
    top: number;
    x: number;
    y: number;
};

function place(link: HTMLAnchorElement, src: string): Card | null {
    const row = link.parentElement;
    if (!row || window.innerWidth < width + edge * 2) return null;
    const bounds = row.getBoundingClientRect();
    const icon = link.getBoundingClientRect();
    const cx = icon.left + icon.width / 2;
    const left = Math.max(
        edge,
        Math.min(cx - width / 2, window.innerWidth - edge - width)
    );
    const above = bounds.top - gap - height;
    const top = above >= edge ? above : bounds.bottom + gap;
    const dock = document.querySelector("nav.fixed")?.getBoundingClientRect();
    if (
        top + height + edge >
        Math.min(window.innerHeight, dock?.top ?? Infinity)
    )
        return null;
    return {
        src,
        left,
        top,
        x: cx - left - width / 2,
        y: icon.top + icon.height / 2 - top - height / 2,
    };
}

function Preview({
    card,
    fail,
    enter,
    leave,
}: {
    card: Card;
    fail: () => void;
    enter: () => void;
    leave: () => void;
}) {
    const id = useId();
    const reduced = useReducedMotion();
    const { left, top, x, y, src } = card;
    const start = { x, y, scale: 0.16, opacity: 0 };
    const pose = {
        initial: reduced ? (false as const) : start,
        animate: { x: 0, y: 0, scale: 1, opacity: 1 },
        exit: { ...start, transition: { duration: reduced ? 0 : 0.18 } },
        transition: reduced
            ? { duration: 0 }
            : {
                  type: "spring" as const,
                  stiffness: 320,
                  damping: 25,
                  mass: 0.85,
              },
    };

    return createPortal(
        <div
            aria-hidden="true"
            data-social-card=""
            style={{ left, top, width, height }}
            className="fixed z-[1000]"
            onPointerEnter={enter}
            onPointerLeave={leave}
        >
            {!reduced && (
                <>
                    <svg className="absolute size-0">
                        <defs>
                            <filter
                                id={id}
                                x="-50%"
                                y="-150%"
                                width="200%"
                                height="400%"
                            >
                                <feGaussianBlur
                                    stdDeviation="5"
                                    result="blurred"
                                />
                                <feColorMatrix
                                    in="blurred"
                                    values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"
                                    result="shape"
                                />
                                <feComposite
                                    in="SourceGraphic"
                                    in2="shape"
                                    operator="atop"
                                />
                            </filter>
                        </defs>
                    </svg>
                    <div
                        style={{ filter: `url(#${id})` }}
                        className="pointer-events-none absolute inset-0 text-neutral-200 dark:text-neutral-800"
                    >
                        <motion.div
                            className="absolute inset-0 rounded-xl bg-current"
                            {...pose}
                        />
                        <motion.div
                            className="absolute size-[26px] rounded-full bg-current"
                            style={{
                                left: width / 2 + x - 13,
                                top: height / 2 + y - 13,
                            }}
                            animate={{
                                y: -Math.sign(y) * 22,
                                scaleX: 0.65,
                                scaleY: 1.9,
                                opacity: [1, 1, 0],
                            }}
                            transition={{ duration: 0.42, ease: "easeOut" }}
                        />
                    </div>
                </>
            )}
            <motion.div
                {...pose}
                className="pointer-events-none absolute inset-0 rounded-xl bg-neutral-200 p-1.5 shadow-[0_12px_32px_-8px_#0004] dark:bg-neutral-800 dark:shadow-[0_14px_36px_-6px_#000a]"
            >
                <div className="relative size-full overflow-hidden rounded-lg">
                    <Image
                        src={src}
                        alt=""
                        fill
                        sizes="240px"
                        className="object-cover object-top"
                        onError={fail}
                    />
                </div>
            </motion.div>
        </div>,
        document.body
    );
}

export function SocialLiquidPreview() {
    const [card, setCard] = useState<Card | null>(null);
    const failed = useRef(new Set<string>());
    const timer = useRef<number | undefined>(undefined);

    const cancel = useCallback(() => window.clearTimeout(timer.current), []);
    const close = useCallback(() => {
        cancel();
        setCard(null);
    }, [cancel]);

    function leave() {
        cancel();
        timer.current = window.setTimeout(close, 100);
    }

    function open(link: HTMLAnchorElement, name: Platform) {
        cancel();
        const src = images[name].trim();
        setCard(src && !failed.current.has(src) ? place(link, src) : null);
    }

    useEffect(() => cancel, [cancel]);
    useEffect(() => {
        if (!card) return;
        function escape(e: KeyboardEvent) {
            if (e.key === "Escape") close();
        }
        document.addEventListener("keydown", escape);
        document.addEventListener("pointerdown", close);
        window.addEventListener("resize", close);
        window.addEventListener("scroll", close, true);
        return () => {
            document.removeEventListener("keydown", escape);
            document.removeEventListener("pointerdown", close);
            window.removeEventListener("resize", close);
            window.removeEventListener("scroll", close, true);
        };
    }, [card, close]);

    if (!links.length) return null;
    return (
        <Reveal delay={0.5} className="my-3">
            <div
                role="group"
                aria-label="Social profiles"
                className="flex flex-wrap justify-center gap-1.5 md:justify-start"
            >
                {links.map(({ name, href }) => (
                    <a
                        key={name}
                        href={href}
                        data-action="social_clicked"
                        data-detail={name}
                        aria-label={
                            name === "Email"
                                ? "Email"
                                : `${name} (opens in a new tab)`
                        }
                        target={name === "Email" ? undefined : "_blank"}
                        rel={
                            name === "Email" ? undefined : "noopener noreferrer"
                        }
                        onPointerEnter={(e) => {
                            if (e.pointerType === "mouse")
                                open(e.currentTarget, name);
                        }}
                        onPointerLeave={leave}
                        onFocus={(e) => {
                            if (e.currentTarget.matches(":focus-visible"))
                                open(e.currentTarget, name);
                        }}
                        onBlur={close}
                        onClick={close}
                        className="grid size-10 place-items-center rounded-lg text-neutral-500 hover:bg-neutral-200 hover:text-neutral-950 focus-visible:bg-neutral-200 focus-visible:text-neutral-950 motion-safe:transition-colors dark:text-[#909092] dark:hover:bg-neutral-800 dark:hover:text-white dark:focus-visible:bg-neutral-800 dark:focus-visible:text-white"
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="size-7"
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.6"
                        >
                            {marks[name]}
                        </svg>
                    </a>
                ))}
            </div>
            <AnimatePresence>
                {card && (
                    <Preview
                        key={card.src}
                        card={card}
                        enter={cancel}
                        leave={leave}
                        fail={() => {
                            failed.current.add(card.src);
                            setCard((current) =>
                                current?.src === card.src ? null : current
                            );
                        }}
                    />
                )}
            </AnimatePresence>
        </Reveal>
    );
}

export function FooterSocialLinks() {
    if (!links.length) return null;
    return (
        <div
            role="group"
            aria-label="Footer social links"
            className="flex flex-wrap justify-center gap-1"
        >
            {links.map(({ name, href }) => {
                const external = name !== "Email";
                return (
                    <a
                        key={name}
                        href={href}
                        data-action="social_clicked"
                        data-detail={name}
                        aria-label={
                            external ? `${name} (opens in a new tab)` : name
                        }
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="grid size-10 place-items-center rounded-lg text-neutral-600 hover:text-neutral-950 motion-safe:transition motion-safe:hover:-translate-y-0.5 dark:text-neutral-400 dark:hover:text-white"
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="size-5"
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.6"
                        >
                            {marks[name]}
                        </svg>
                    </a>
                );
            })}
        </div>
    );
}
