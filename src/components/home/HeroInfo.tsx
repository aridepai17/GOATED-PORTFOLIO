"use client";

import { useEffect, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import { Reveal } from "@/components/common/Reveal";
import { RimLink } from "@/components/common/RimButton";
import { heroConfig } from "@/config/hero";

import { LiquidHoverPreview } from "./LiquidHoverPreview";
import { SocialLiquidPreview } from "./SocialLiquidPreview";

const [primary, ...others] = Array.from(
    new Set(heroConfig.professions.map((role) => role.trim()).filter(Boolean))
);

function OtherRoles() {
    const reduced = useReducedMotion();
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (reduced || paused || others.length < 2) return;
        const timer = window.setInterval(() => {
            setIndex((previous) => (previous + 1) % others.length);
        }, 2000);
        return () => window.clearInterval(timer);
    }, [paused, reduced]);

    if (others.length < 2)
        return <span className="font-medium">&amp; {others[0]}</span>;

    return (
        <>
            <span className="sr-only">&amp; {others.join(", ")}</span>
            <span
                aria-hidden="true"
                className="hidden font-medium motion-reduce:inline"
            >
                &amp; {others.join(", ")}
            </span>
            <button
                type="button"
                aria-label={
                    paused ? "Resume role rotation" : "Pause role rotation"
                }
                title={paused ? "Resume role rotation" : "Pause role rotation"}
                onClick={() => setPaused((value) => !value)}
                className="inline-grid max-w-full min-w-0 cursor-pointer align-middle font-medium hover:underline motion-reduce:hidden md:text-left"
            >
                {others.map((role, position) => (
                    <motion.span
                        key={role}
                        aria-hidden="true"
                        initial={false}
                        animate={{
                            opacity: position === index ? 1 : 0,
                            y: position === index ? 0 : 5,
                            filter:
                                position === index ? "blur(0px)" : "blur(4px)",
                        }}
                        transition={{ duration: 0.3 }}
                        className="col-start-1 row-start-1 self-center wrap-anywhere"
                    >
                        &amp; {role}
                    </motion.span>
                ))}
            </button>
        </>
    );
}

export function HeroInfo() {
    const { name, description, email } = heroConfig;

    return (
        <div className="mt-5 text-center wrap-anywhere md:mt-20 md:text-left">
            <Reveal delay={0.3}>
                <h1 className="font-serif text-3xl font-bold italic">{name}</h1>
            </Reveal>
            {primary && (
                <Reveal delay={0.4}>
                    <p className="my-2 text-sm leading-relaxed md:text-xl">
                        <span className="text-neutral-600 dark:text-neutral-400">
                            I’m {/^[aeiou]/i.test(primary) ? "an" : "a"}
                        </span>{" "}
                        <span className="relative mx-1 inline-block max-w-[calc(100%-0.5rem)] border border-blue-600 px-1 py-0.5 leading-tight">
                            {primary}
                            {[
                                "-top-0.5 -left-0.5",
                                "-top-0.5 -right-0.5",
                                "-bottom-0.5 -left-0.5",
                                "-bottom-0.5 -right-0.5",
                            ].map((corner) => (
                                <span
                                    key={corner}
                                    aria-hidden="true"
                                    className={`absolute size-1 bg-blue-500 ${corner}`}
                                />
                            ))}
                        </span>
                        {others.length > 0 && (
                            <>
                                {" "}
                                <span className="inline-flex max-w-full items-center gap-1.5 align-middle">
                                    <OtherRoles />
                                </span>
                            </>
                        )}
                    </p>
                </Reveal>
            )}
            {description.trim() && (
                <Reveal delay={0.4}>
                    <LiquidHoverPreview description={description} />
                </Reveal>
            )}
            {email && (
                <Reveal
                    delay={0.45}
                    className="my-4 lg:group-has-[[data-avatar]_a[href^=mailto]]/hero:hidden"
                >
                    <RimLink href={`mailto:${email}`}>Get in touch</RimLink>
                </Reveal>
            )}
            <SocialLiquidPreview />
        </div>
    );
}
