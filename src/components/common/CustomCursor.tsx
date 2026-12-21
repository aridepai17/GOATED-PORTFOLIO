"use client";

import { useEffect, useRef } from "react";

import { motion, useSpring } from "motion/react";

import { useSound } from "@/context/SoundContext";

const desktop = "(min-width: 48rem) and (hover: hover) and (pointer: fine)";
const follow = { stiffness: 350, damping: 32, mass: 0.35 };
const editable =
    "textarea, input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio],[type=range],[type=color],[type=file],[type=image]), [contenteditable]:not([contenteditable=false]), iframe";
const interactive =
    "a[href], button, label, select, input, summary, [role=button], [role=link], [data-cursor=interactive]";

export function CustomCursor() {
    const cursor = useRef<HTMLDivElement>(null);
    const { playSound } = useSound();
    const x = useSpring(-100, follow);
    const y = useSpring(-100, follow);
    const size = useSpring(12, { stiffness: 300, damping: 24 });

    useEffect(() => {
        const allowed = window.matchMedia(
            desktop +
                " and (prefers-reduced-motion: no-preference) and (forced-colors: none)"
        );
        const root = document.documentElement;
        const dot = cursor.current;
        if (!dot) return;
        let visible = false;
        let lastSize = 12;

        function hide() {
            visible = false;
            dot?.style.setProperty("opacity", "0");
        }

        function track(event: PointerEvent) {
            const target = event.target;
            if (
                !allowed.matches ||
                event.pointerType !== "mouse" ||
                event.buttons ||
                !(target instanceof Element) ||
                target.closest(editable)
            ) {
                hide();
                return;
            }
            const hot = target.closest(interactive);
            const diameter =
                hot && !hot.matches(":disabled,[aria-disabled=true]") ? 56 : 12;
            if (!visible) {
                x.jump(event.clientX);
                y.jump(event.clientY);
                lastSize = diameter;
                size.jump(diameter);
                dot?.style.setProperty("opacity", "1");
                visible = true;
                return;
            }
            x.set(event.clientX);
            y.set(event.clientY);
            if (lastSize !== diameter) {
                lastSize = diameter;
                size.set(diameter);
            }
        }
        const events = new AbortController();
        const options = { signal: events.signal, passive: true, capture: true };
        window.addEventListener("pointermove", track, options);
        window.addEventListener("pointerdown", hide, options);
        window.addEventListener("pointerup", track, options);
        window.addEventListener("pointercancel", hide, options);
        window.addEventListener("blur", hide, { signal: events.signal });
        window.addEventListener("scroll", hide, options);
        root.addEventListener("pointerleave", hide, { signal: events.signal });
        document.addEventListener("visibilitychange", hide, options);
        allowed.addEventListener("change", hide, options);
        return () => events.abort();
    }, [x, y, size]);

    useEffect(() => {
        const fine = window.matchMedia(desktop);
        function click(event: MouseEvent) {
            if (
                !fine.matches ||
                !("pointerType" in event) ||
                event.pointerType !== "mouse" ||
                event.button !== 0
            )
                return;
            playSound("click");
        }
        window.addEventListener("click", click, true);
        return () => window.removeEventListener("click", click, true);
    }, [playSound]);

    return (
        <motion.div
            ref={cursor}
            data-cursor-dot=""
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-white opacity-0 mix-blend-difference transition-opacity duration-150 motion-reduce:hidden"
            style={{
                x,
                y,
                width: size,
                height: size,
                translateX: "-50%",
                translateY: "-50%",
            }}
        />
    );
}
