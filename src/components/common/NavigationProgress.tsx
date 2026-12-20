"use client";

import { useEffect, useRef } from "react";

import { usePathname, useSearchParams } from "next/navigation";

import {
    animate,
    motion,
    useMotionValue,
    useReducedMotion,
} from "motion/react";

const timeoutMs = 10000;

export function NavigationProgress() {
    const pathname = usePathname();
    const search = useSearchParams().toString();
    const reduced = useReducedMotion();
    const opacity = useMotionValue(0);
    const scaleX = useMotionValue(0);
    const pending = useRef(false);
    const timer = useRef<number | undefined>(undefined);

    const current = useRef({ pathname, search });

    useEffect(() => {
        function reset() {
            window.clearTimeout(timer.current);
            pending.current = false;
            opacity.jump(0);
            scaleX.jump(0);
        }

        function start() {
            window.clearTimeout(timer.current);

            if (!pending.current) {
                pending.current = true;
                opacity.jump(1);
                scaleX.jump(reduced ? 0.75 : 0);

                if (!reduced) {
                    animate(scaleX, 0.75, {
                        duration: 0.4,
                        ease: "easeOut",
                    });
                }
            }

            timer.current = window.setTimeout(reset, timeoutMs);
        }

        function handleClick(event: MouseEvent) {
            if (
                event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey ||
                !(event.target instanceof Element)
            )
                return;

            const link = event.target.closest<HTMLAnchorElement>("a[href]");

            if (
                !link ||
                link.hasAttribute("download") ||
                (link.target && link.target !== "_self")
            )
                return;

            let url: URL;

            try {
                url = new URL(link.href, location.href);
            } catch {
                return;
            }

            if (
                url.origin !== location.origin ||
                url.protocol !== location.protocol
            )
                return;

            if (
                url.pathname === location.pathname &&
                url.searchParams.toString() ===
                    new URLSearchParams(location.search).toString()
            )
                return;

            start();
        }

        function handleHistory() {
            if (
                location.pathname === current.current.pathname &&
                new URLSearchParams(location.search).toString() ===
                    current.current.search
            ) {
                reset();
            } else {
                start();
            }
        }

        // Next Link handles the click before it bubbles to document.
        document.addEventListener("click", handleClick, true);
        window.addEventListener("popstate", handleHistory);
        window.addEventListener("pageshow", reset);

        return () => {
            document.removeEventListener("click", handleClick, true);
            window.removeEventListener("popstate", handleHistory);
            window.removeEventListener("pageshow", reset);
            reset();
        };
    }, [opacity, scaleX, reduced]);

    useEffect(() => {
        current.current = { pathname, search };

        if (!pending.current) return;

        pending.current = false;
        window.clearTimeout(timer.current);

        animate(scaleX, 1, {
            duration: reduced ? 0 : 0.15,
            ease: "easeOut",
        });

        timer.current = window.setTimeout(() => {
            animate(opacity, 0, {
                duration: reduced ? 0 : 0.15,
            });
        }, 300);
    }, [pathname, search, opacity, scaleX, reduced]);

    return (
        <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 z-9999 h-0.5 origin-left bg-black shadow-[0_0_8px_#ffffffa6] dark:bg-white"
            style={{ opacity, scaleX }}
        />
    );
}
