"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { createPortal } from "react-dom";

type Phrase = {
    href?: string;
    text: string;
    src: string;
    tilt: number;
    color: string;
};

const phrases: Phrase[] = [
    {
        text: "Advaith",
        src: "/assets/softwareengineer.jpg",
        tilt: -6,
        color: "text-blue-500",
    },
    {
        text: "ML research",
        src: "",
        tilt: -5,
        color: "text-indigo-500",
    },
    {
        text: "dark-mode web apps",
        src: "/assets/darkmodewebapps.png",
        tilt: 5,
        color: "text-emerald-500",
    },
    { text: "work in the gym", src: "", tilt: -2, color: "text-purple-500" },
    {
        text: "faster 10K",
        src: "/assets/10k.jpeg",
        tilt: 3,
        color: "text-cream-500",
    },
    // Added phrases
    {
        text: "Software Engineer",
        src: "",
        tilt: 4,
        color: "text-sky-500",
    },
    {
        text: "UI layout",
        src: "",
        tilt: -3,
        color: "text-amber-500",
    },
    {
        text: "commits clean",
        src: "",
        tilt: 2,
        color: "text-rose-500",
    },
    {
        text: "algorithm on paper",
        src: "",
        tilt: -4,
        color: "text-cyan-500",
    },
    {
        text: "run around Kochi",
        src: "",
        tilt: 6,
        color: "text-orange-500",
    },
    {
        text: "EcoSport",
        src: "",
        tilt: -3,
        color: "text-teal-500",
    },
    {
        text: "algorithmic problems",
        src: "",
        tilt: 4,
        color: "text-pink-500",
    },
    {
        text: "resume here",
        href: "/resume",
        src: "/assets/resume.png",
        tilt: -2,
        color: "text-pink-500",
    },
];

const pattern = new RegExp(
    "(" +
        phrases
            .map(({ text }) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
            .join("|") +
        ")",
    "gi"
);

type Preview = {
    item: Phrase;
    trigger: HTMLElement;
    left: number;
    top: number;
    x: number;
    y: number;
};

function measure(trigger: HTMLElement, item: Phrase): Preview | null {
    const rect = trigger.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const width = 168;
    const height = 136;
    const gap = 14;
    const edge = 16;
    const bottom = Math.min(
        window.innerHeight,
        document.querySelector("nav.fixed")?.getBoundingClientRect().top ??
            window.innerHeight
    );
    if (window.innerWidth < width + 2 * edge) return null;
    const left = Math.max(
        edge,
        Math.min(cx - width / 2, window.innerWidth - width - edge)
    );
    const above = rect.top - gap - height;
    const top = above >= edge ? above : rect.bottom + gap;
    if (top + height > bottom - edge) return null;
    return {
        trigger,
        item,
        left,
        top,
        x: cx - left - width / 2,
        y: rect.top + rect.height / 2 - top - height / 2,
    };
}

function Highlight({ text, color }: { text: string; color: string }) {
    return (
        <span className="group hover:text-foreground relative inline-block max-w-full px-1">
            <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 scale-95 border bg-current/5 opacity-0 group-hover:scale-100 group-hover:opacity-100 motion-safe:transition motion-safe:duration-180 ${color}`}
            >
                {[
                    "-top-0.5 -left-0.5",
                    "-top-0.5 -right-0.5",
                    "-bottom-0.5 -left-0.5",
                    "-bottom-0.5 -right-0.5",
                ].map((pos) => (
                    <span
                        key={pos}
                        className={`absolute size-1 bg-current ${pos}`}
                    />
                ))}
            </span>
            {text}
        </span>
    );
}

type CardProps = {
    preview: Preview;
    onEnter: () => void;
    onLeave: () => void;
    onError: () => void;
};

function Card({ preview, onEnter, onLeave, onError }: CardProps) {
    const id = useId();
    const reduced = useReducedMotion();
    const { item, left, top, x, y } = preview;
    const start = { x, y, scale: 0.2, rotate: 0, opacity: 0 };
    const animation = {
        initial: reduced ? (false as const) : start,
        animate: {
            x: 0,
            y: 0,
            scale: 1,
            rotate: reduced ? 0 : item.tilt,
            opacity: 1,
        },
        exit: reduced ? { opacity: 0 } : start,
        transition: reduced
            ? { duration: 0 }
            : {
                  type: "spring" as const,
                  stiffness: 260,
                  damping: 22,
                  mass: 0.9,
              },
    };

    return createPortal(
        <div
            aria-hidden="true"
            data-liquid-card=""
            style={{ left, top }}
            className="fixed z-[1000] h-[136px] w-[168px]"
            onPointerEnter={onEnter}
            onPointerLeave={onLeave}
        >
            {!reduced && (
                <>
                    <svg className="absolute size-0">
                        <defs>
                            <filter
                                id={id}
                                x="-100%"
                                y="-150%"
                                width="300%"
                                height="400%"
                            >
                                <feGaussianBlur
                                    stdDeviation="8"
                                    result="soft"
                                />
                                <feColorMatrix
                                    in="soft"
                                    values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 26 -12"
                                    result="liquid"
                                />
                                <feComposite
                                    in="SourceGraphic"
                                    in2="liquid"
                                    operator="atop"
                                />
                            </filter>
                        </defs>
                    </svg>
                    <div
                        style={{ filter: `url(#${id})` }}
                        className="pointer-events-none absolute inset-0"
                    >
                        <motion.div
                            className="absolute top-[57px] left-[73px] size-[22px] rounded-full bg-neutral-500 dark:bg-neutral-100"
                            initial={{ x, y, opacity: 0.9 }}
                            animate={{
                                y: y - Math.sign(y) * 12,
                                scale: 0.2,
                                opacity: 0,
                            }}
                            transition={{ duration: 0.35 }}
                        />
                        <motion.div
                            {...animation}
                            className="absolute inset-0 rounded-2xl bg-neutral-900 dark:bg-neutral-100"
                        />
                    </div>
                </>
            )}
            <motion.div
                {...animation}
                className="pointer-events-none absolute inset-0 rounded-2xl bg-neutral-900 p-1.5 dark:bg-neutral-100"
            >
                <div className="relative size-full overflow-hidden rounded-xl">
                    <Image
                        src={item.src}
                        alt=""
                        fill
                        sizes="168px"
                        className="object-cover"
                        unoptimized
                        onError={onError}
                    />
                </div>
            </motion.div>
        </div>,
        document.body
    );
}

export function LiquidHoverPreview({ description }: { description: string }) {
    const [active, setActive] = useState<Preview | null>(null);
    const [failed, setFailed] = useState<string[]>([]);
    const timer = useRef<number | undefined>(undefined);
    const pinned = useRef<HTMLButtonElement | null>(null);

    const cancelClose = useCallback(() => {
        window.clearTimeout(timer.current);
    }, []);
    const close = useCallback(() => {
        cancelClose();
        pinned.current = null;
        setActive(null);
    }, [cancelClose]);
    function leave() {
        if (!active) return;
        cancelClose();
        if (!pinned.current) timer.current = window.setTimeout(close, 160);
    }
    function open(trigger: HTMLElement, item: Phrase) {
        cancelClose();
        if (trigger !== pinned.current) pinned.current = null;
        const next = measure(trigger, item);
        if (!next) return close();
        setActive(next);
    }

    useEffect(() => {
        if (!active) return;
        function escape(event: KeyboardEvent) {
            if (event.key === "Escape") close();
        }
        function outside(event: PointerEvent) {
            if (
                event.target instanceof Node &&
                !active?.trigger.contains(event.target)
            )
                close();
        }
        document.addEventListener("keydown", escape);
        document.addEventListener("pointerdown", outside);
        window.addEventListener("scroll", close, true);
        window.addEventListener("resize", close);
        return () => {
            cancelClose();
            document.removeEventListener("keydown", escape);
            document.removeEventListener("pointerdown", outside);
            window.removeEventListener("scroll", close, true);
            window.removeEventListener("resize", close);
        };
    }, [active, cancelClose, close]);

    return (
        <div className="mt-5 leading-relaxed text-neutral-600 dark:text-neutral-400">
            <p className="mb-2 font-medium text-neutral-900 dark:text-neutral-100">
                About me
            </p>
            <p className="whitespace-pre-line">
                {description.split(pattern).map((part, i) => {
                    if (i % 2 === 0) return part;
                    const item = phrases.find(
                        (entry) =>
                            entry.text.toLowerCase() === part.toLowerCase()
                    );
                    if (!item) return part;
                    const canPreview = item.src && !failed.includes(item.src);
                    if (!canPreview && !item.href)
                        return (
                            <Highlight key={i} text={part} color={item.color} />
                        );

                    const previewProps = {
                        className:
                            "text-foreground max-w-full cursor-pointer font-medium underline decoration-neutral-400/60 decoration-dashed underline-offset-4",
                        onPointerEnter: (
                            event: React.PointerEvent<HTMLElement>
                        ) => {
                            if (canPreview && event.pointerType === "mouse")
                                open(event.currentTarget, item);
                        },
                        onPointerLeave: leave,
                        onFocus: (event: React.FocusEvent<HTMLElement>) => {
                            if (
                                canPreview &&
                                event.currentTarget.matches(":focus-visible")
                            )
                                open(event.currentTarget, item);
                        },
                        onBlur: close,
                    };

                    if (item.href)
                        return (
                            <Link key={i} href={item.href} {...previewProps}>
                                {part}
                            </Link>
                        );

                    return (
                        <button
                            key={i}
                            type="button"
                            {...previewProps}
                            onClick={(e) => {
                                if (pinned.current === e.currentTarget)
                                    return close();
                                pinned.current = e.currentTarget;
                                open(e.currentTarget, item);
                            }}
                        >
                            {part}
                        </button>
                    );
                })}
            </p>
            <AnimatePresence>
                {active && (
                    <Card
                        key={active.item.text}
                        preview={active}
                        onEnter={cancelClose}
                        onLeave={leave}
                        onError={() => {
                            if (pinned.current === active.trigger)
                                pinned.current = null;
                            setFailed((old) => [...old, active.item.src]);
                            setActive((current) =>
                                current?.item.src === active.item.src
                                    ? null
                                    : current
                            );
                        }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
