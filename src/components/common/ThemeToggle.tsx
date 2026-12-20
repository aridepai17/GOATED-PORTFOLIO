"use client";

import { useEffect, useSyncExternalStore } from "react";

import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";

const subscribe = () => () => {};

function isShortcut(event: KeyboardEvent) {
    const target = event.target;

    if (target instanceof HTMLElement) {
        if (
            target.isContentEditable ||
            target.closest('input, textarea, select, [role="textbox"]')
        ) {
            return false;
        }
    }

    return (
        event.key.toLowerCase() === "d" &&
        !event.defaultPrevented &&
        !event.repeat &&
        !event.isComposing &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !event.shiftKey
    );
}

export function ThemeToggleButton() {
    const mounted = useSyncExternalStore(
        subscribe,
        () => true,
        () => false
    );

    const { resolvedTheme, setTheme } = useTheme();
    const reduceMotion = useReducedMotion();

    const dark = resolvedTheme === "dark";
    const next = dark ? "light" : "dark";
    const Icon = dark ? Sun : Moon;

    useEffect(() => {
        function onKeyDown(event: KeyboardEvent) {
            if (isShortcut(event)) {
                setTheme(next);
            }
        }

        window.addEventListener("keydown", onKeyDown);

        return () => window.removeEventListener("keydown", onKeyDown);
    }, [next, setTheme]);

    function toggle() {
        const root = document.documentElement;

        if (root.classList.contains("theme-transition")) {
            return;
        }

        if (
            reduceMotion ||
            typeof document.startViewTransition !== "function"
        ) {
            setTheme(next);
            return;
        }

        root.classList.add("theme-transition");

        const transition = document.startViewTransition(() => {
            flushSync(() => setTheme(next));
        });

        void transition.finished.finally(() => {
            root.classList.remove("theme-transition");
        });
    }

    return (
        <button
            type="button"
            aria-label="Dark mode"
            aria-pressed={mounted && dark}
            aria-keyshortcuts="D"
            disabled={!mounted}
            onClick={toggle}
            className="group flex size-full cursor-pointer items-center justify-center rounded-2xl"
        >
            {mounted && (
                <AnimatePresence initial={false} mode="wait">
                    <motion.span
                        key={dark ? "sun" : "moon"}
                        initial={{
                            opacity: 0,
                            rotate: dark ? -45 : 45,
                            scale: 0.7,
                        }}
                        animate={{
                            opacity: 1,
                            rotate: 0,
                            scale: 1,
                        }}
                        exit={{
                            opacity: 0,
                            rotate: dark ? 45 : -45,
                            scale: 0.7,
                        }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.2,
                            ease: "easeOut",
                        }}
                    >
                        <Icon
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className={
                                dark
                                    ? "text-neutral-300 group-hover:text-indigo-400"
                                    : "text-neutral-500 group-hover:text-orange-400"
                            }
                        />
                    </motion.span>
                </AnimatePresence>
            )}
        </button>
    );
}
