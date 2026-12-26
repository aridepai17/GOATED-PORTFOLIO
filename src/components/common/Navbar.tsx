"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
    type MotionValue,
    motion,
    useMotionValue,
    useMotionValueEvent,
    useReducedMotion,
    useSpring,
    useTransform,
} from "motion/react";

import { navItems } from "@/config/common";

import { ThemeToggleButton } from "./ThemeToggle";

const spring = { stiffness: 300, damping: 22, mass: 0.2 };
const stops = [0, 40, 80, 120];

type SlotProps = {
    pointer: MotionValue<number | null>;
    children: ReactNode;
    label: string;
    active: string | null;
    show: (label: string | null) => void;
};

function Slot({ pointer, children, label, active, show }: SlotProps) {
    const slot = useRef<HTMLDivElement>(null);
    const distance = useMotionValue(120);
    const scale = useSpring(
        useTransform(distance, stops, [1.5, 1.3, 1.1, 1]),
        spring
    );
    const width = useSpring(
        useTransform(distance, stops, [52, 46, 42, 40]),
        spring
    );
    const reduce = useReducedMotion();

    useMotionValueEvent(pointer, "change", (x) => {
        if (x === null || !slot.current) {
            distance.set(120);
            return;
        }
        const box = slot.current.getBoundingClientRect();
        distance.set(Math.abs(x - box.left - box.width / 2));
    });

    return (
        <motion.div
            ref={slot}
            style={{ width: reduce ? 40 : width }}
            className="group/slot relative flex h-10 shrink-0 justify-center"
            onPointerEnter={(event) => {
                if (event.pointerType === "mouse") show(label);
            }}
            onPointerLeave={() => {
                if (active === label) show(null);
            }}
            onFocus={(event) => {
                if (event.target.matches(":focus-visible")) show(label);
            }}
            onBlur={() => {
                if (active === label) show(null);
            }}
        >
            <motion.div
                style={{ scale: reduce ? 1 : scale }}
                className="relative z-20 size-10 shrink-0 origin-bottom rounded-2xl bg-white text-neutral-500 shadow-[inset_1px_1px_4px_#0000001a] ring ring-neutral-200 transition-colors duration-200 hover:text-orange-500 hover:ring-orange-400 dark:bg-neutral-700 dark:text-neutral-300 dark:ring-neutral-700 dark:hover:text-indigo-400 dark:hover:ring-indigo-400"
            >
                {children}
            </motion.div>
            {active === label && (
                <motion.span
                    aria-hidden="true"
                    initial={reduce ? false : { opacity: 0, y: 5, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.18 }}
                    className="absolute bottom-full z-10 pb-7 text-xs font-medium whitespace-nowrap max-[360px]:group-last/slot:-translate-x-5"
                >
                    <span className="relative block rounded-lg bg-neutral-900 px-3 py-1.5 text-white shadow-lg after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-5 after:border-transparent after:border-t-neutral-900 max-[360px]:group-last/slot:after:ml-5 dark:bg-white dark:text-neutral-900 dark:after:border-t-white">
                        {label}
                    </span>
                </motion.span>
            )}
        </motion.div>
    );
}

export function Navbar() {
    const path = usePathname();
    const pointer = useMotionValue<number | null>(null);
    const [active, show] = useState<string | null>(null);
    const shared = { pointer, active, show };
    const reduce = useReducedMotion();

    useEffect(() => {
        if (!active) return;
        function dismiss(event: KeyboardEvent) {
            if (event.key === "Escape") show(null);
        }
        document.addEventListener("keydown", dismiss);
        return () => document.removeEventListener("keydown", dismiss);
    }, [active]);

    return (
        <nav
            id="main-navigation"
            tabIndex={-1}
            aria-label="Main navigation"
            onPointerMove={(event) => {
                pointer.set(
                    !reduce &&
                        event.pointerType === "mouse" &&
                        window.innerWidth >= 380
                        ? event.clientX
                        : null
                );
            }}
            onPointerLeave={() => pointer.set(null)}
            onPointerCancel={() => {
                pointer.set(null);
                show(null);
            }}
            className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-999 flex h-14 w-max -translate-x-1/2 scale-85 items-center gap-3 rounded-3xl bg-white p-2 shadow-sm ring ring-neutral-200 md:bottom-[calc(2rem+env(safe-area-inset-bottom))] md:scale-100 dark:bg-neutral-800 dark:ring-neutral-700"
        >
            {navItems
                .filter((item) => item.live)
                .map(({ href, label, icon: Icon }) => (
                    <Slot key={href} label={label} {...shared}>
                        <Link
                            href={href}
                            aria-label={label}
                            aria-current={path === href ? "page" : undefined}
                            className="grid size-full place-items-center rounded-2xl"
                        >
                            <Icon aria-hidden="true" className="size-6" />
                        </Link>
                    </Slot>
                ))}
            <span
                aria-hidden="true"
                className="h-full w-[1.5px] bg-linear-to-b from-transparent via-neutral-300 to-transparent dark:via-neutral-600"
            />
            <Slot label="Toggle theme" {...shared}>
                <ThemeToggleButton />
            </Slot>
        </nav>
    );
}
