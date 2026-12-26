"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { Volume2, VolumeX, Zap } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { track } from "@/components/analytics/events";
import { Reveal } from "@/components/common/Reveal";
import { caveat } from "@/config/font";
import { heroConfig } from "@/config/hero";
import { useSound } from "@/context/SoundContext";

import { AvailableBadge } from "./AvailableBadge";

const media = {
    banner: "/assets/ronaldogif.gif",
    primary: "/assets/unary.png",
    alternate: "/assets/alternate2.png",
    alternateAlt: "Alternate avatar",
    contactLabel: "Contact Me",
};

const control =
    "grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-neutral-600 shadow-md ring ring-neutral-700 hover:text-black motion-safe:transition motion-safe:hover:scale-110 disabled:cursor-default disabled:opacity-60 sm:size-8 dark:bg-black dark:text-neutral-300 dark:hover:text-white";

function SoundButton() {
    const { soundEnabled, setSoundEnabled } = useSound();
    const Icon = soundEnabled ? Volume2 : VolumeX;
    return (
        <button
            type="button"
            aria-label="Interface sounds"
            aria-pressed={soundEnabled}
            onClick={() => {
                setSoundEnabled(!soundEnabled);
                track("sound_toggled", soundEnabled ? "off" : "on");
            }}
            className={control}
        >
            <Icon aria-hidden="true" className="size-4" />
        </button>
    );
}

export function HeroAvatar() {
    const { name } = heroConfig;
    const { playSound } = useSound();
    const reduced = useReducedMotion();
    const [alternate, setAlternate] = useState(false);
    const [ready, setReady] = useState(false);
    const [glitch, setGlitch] = useState(false);
    const [bannerFailed, setBannerFailed] = useState(false);
    const [primaryFailed, setPrimaryFailed] = useState(false);
    const timers = useRef<number[]>([]);
    const initials = name
        .split(/[\s_]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase();
    const primary = primaryFailed ? "" : media.primary;
    const selected = alternate && ready;
    const current = selected ? media.alternate : primary;

    useEffect(() => {
        const ids = timers.current;
        return () => ids.forEach((id) => window.clearTimeout(id));
    }, []);

    function swap() {
        if (!ready || timers.current.length) return;
        playSound("glitch");
        if (reduced) {
            setAlternate((value) => !value);
            return;
        }

        setGlitch(true);
        timers.current.push(
            window.setTimeout(() => setAlternate((value) => !value), 120),
            window.setTimeout(() => {
                setGlitch(false);
                timers.current.length = 0;
            }, 350)
        );
    }

    return (
        <div className="relative z-10">
            <Reveal>
                <div className="relative h-42 overflow-hidden rounded-2xl bg-linear-to-br from-neutral-200 to-neutral-400 shadow-xl sm:h-72 md:h-80 dark:from-neutral-700 dark:to-neutral-900">
                    {media.banner && !bannerFailed && (
                        <picture>
                            <source
                                media="(prefers-reduced-motion: reduce)"
                                srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
                            />
                            <source
                                type="image/webp"
                                srcSet="/assets/banner.webp"
                            />
                            <Image
                                unoptimized
                                src={media.banner}
                                alt=""
                                fill
                                className="object-cover motion-reduce:hidden"
                                onError={() => setBannerFailed(true)}
                            />
                        </picture>
                    )}
                </div>
            </Reveal>

            <div className="relative z-10 -mt-13 flex items-center justify-center gap-3 md:absolute md:-bottom-15 md:left-10 md:mt-0 md:items-end md:gap-4">
                <div className="md:order-0 md:mr-1">
                    <Reveal delay={0.2}>
                        <div className="relative size-32 overflow-hidden rounded-full bg-neutral-100 shadow-xl ring-4 ring-white sm:size-35 sm:ring-5 dark:bg-neutral-900 dark:ring-black">
                            {!primary && !selected && (
                                <span
                                    role="img"
                                    aria-label={name}
                                    className="grid size-full place-items-center text-3xl font-bold"
                                >
                                    {initials}
                                </span>
                            )}
                            {primary && (
                                <Image
                                    src={primary}
                                    fill
                                    sizes="140px"
                                    alt={name}
                                    aria-hidden={selected}
                                    className={
                                        selected
                                            ? "object-cover opacity-0"
                                            : "object-cover"
                                    }
                                    onError={() => setPrimaryFailed(true)}
                                />
                            )}
                            {media.alternate && (
                                <Image
                                    src={media.alternate}
                                    fill
                                    sizes="140px"
                                    alt={media.alternateAlt || name}
                                    aria-hidden={!selected}
                                    className={
                                        selected
                                            ? "object-cover"
                                            : "object-cover opacity-0"
                                    }
                                    onLoad={() => setReady(true)}
                                    onError={() => setReady(false)}
                                />
                            )}
                            {glitch &&
                                !reduced &&
                                current &&
                                [-1, 1].map((side) => (
                                    <motion.div
                                        aria-hidden="true"
                                        key={side}
                                        className="pointer-events-none absolute inset-0 mix-blend-screen"
                                        animate={{
                                            x: [
                                                6 * side,
                                                -6 * side,
                                                3 * side,
                                                0,
                                            ],
                                            opacity: [0, 0.8, 0.5, 0],
                                        }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <Image
                                            src={current}
                                            fill
                                            sizes="140px"
                                            alt=""
                                            className="object-cover"
                                        />
                                    </motion.div>
                                ))}
                            {glitch && !reduced && (
                                <motion.div
                                    aria-hidden="true"
                                    className="absolute inset-0 rounded-full border-2 border-white"
                                    animate={{ opacity: [0, 1, 0] }}
                                    transition={{ duration: 0.3 }}
                                />
                            )}
                        </div>
                    </Reveal>
                </div>
                <div className="order-first md:order-1 md:mb-4">
                    <button
                        type="button"
                        className={control}
                        aria-label="Alternate avatar"
                        aria-pressed={selected}
                        disabled={!ready}
                        aria-disabled={!ready || glitch}
                        onClick={swap}
                    >
                        <Zap
                            aria-hidden="true"
                            className="size-4"
                            fill={selected ? "currentColor" : "none"}
                        />
                    </button>
                </div>
                <div className="md:order-2 md:mb-4">
                    <SoundButton />
                </div>
            </div>
            <div className="md:absolute md:inset-x-0 md:top-full">
                <AvailableBadge />
            </div>
            {media.contactLabel && (
                <Link
                    href="/contact"
                    data-contact-link=""
                    aria-label={`View ${media.contactLabel.toLowerCase()}`}
                    className={`group text-muted-foreground hover:text-foreground focus-visible:text-foreground focus-visible:outline-ring absolute -bottom-6 -left-44 hidden w-36 flex-col items-center rounded-md px-2 py-1 transition-colors duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 lg:flex ${caveat.className}`}
                >
                    <style>{`
                        @keyframes contact-wiggle {
                            0%, 100% { transform: rotate(0deg); }
                            20% { transform: rotate(-4deg); }
                            40% { transform: rotate(4deg); }
                            60% { transform: rotate(-2.5deg); }
                            80% { transform: rotate(2deg); }
                        }
                        .group:hover .contact-wiggle-text,
                        .group:focus-visible .contact-wiggle-text {
                            animation: contact-wiggle 0.45s cubic-bezier(0.22, 1, 0.36, 1);
                        }
                        .group:hover .contact-wiggle-arrow,
                        .group:focus-visible .contact-wiggle-arrow {
                            animation: contact-wiggle 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.06s;
                        }
                        @media (prefers-reduced-motion: reduce) {
                            .group:hover .contact-wiggle-text,
                            .group:focus-visible .contact-wiggle-text,
                            .group:hover .contact-wiggle-arrow,
                            .group:focus-visible .contact-wiggle-arrow {
                                animation: none;
                            }
                        }
                    `}</style>

                    <span className="contact-wiggle-text -rotate-12 text-[36px] leading-none font-medium tracking-wide whitespace-nowrap transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:-rotate-6 motion-safe:group-focus-visible:-translate-y-0.5 motion-safe:group-focus-visible:-rotate-6 motion-reduce:transition-none">
                        {media.contactLabel}
                    </span>

                    <svg
                        aria-hidden="true"
                        focusable="false"
                        viewBox="0 0 80 80"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="contact-wiggle-arrow ml-8 size-20 rotate-12 opacity-75 transition-all duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:group-hover:scale-105 motion-reduce:transition-none"
                    >
                        <path
                            strokeWidth="1.85"
                            d="
                                M70 68
                                C51 70 31 61 34 45
                                C37 29 59 29 55 42
                                C51 55 11 55 18 12
                            "
                        />
                        <path
                            strokeWidth="2"
                            d="M8 22 Q14 17 18 11 Q20 17 26 24"
                        />
                    </svg>
                </Link>
            )}
        </div>
    );
}
