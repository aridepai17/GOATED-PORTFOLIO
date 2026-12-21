"use client";

import type { ReactNode } from "react";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

type RimLinkProps = {
    href: string;
    children: ReactNode;
};

export function RimLink({ href, children }: RimLinkProps) {
    const reduced = useReducedMotion();

    return (
        <motion.a
            href={href}
            initial="rest"
            whileHover="active"
            whileFocus="active"
            whileTap={reduced ? undefined : { scale: 0.96 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="inline-flex min-h-[2.9em] items-center justify-center gap-[0.5em] rounded-[0.8em] border-[1.5px] border-transparent px-[1.15em] text-sm leading-none font-[550] tracking-[-0.01em] text-white shadow-[inset_0_1px_0_#ffffff55,inset_0_-1px_0_#0002,0_6px_16px_-8px_#2f66e0] [--edge:linear-gradient(160deg,#fff,#b9bbc7_28%,#fafafa_50%,#a8aab3_74%,#eee)] [background:linear-gradient(#2f66e0,#21479d)_padding-box,var(--edge)_border-box] hover:brightness-[1.03] motion-safe:transition-[filter] dark:[--edge:linear-gradient(160deg,#ffffff88,#ffffff20,#ffffff55,#0007,#fff3)]"
        >
            {children}
            <motion.span
                aria-hidden="true"
                variants={{ rest: { x: 0 }, active: { x: reduced ? 0 : 2.5 } }}
                transition={{ type: "spring", stiffness: 450, damping: 25 }}
            >
                <ArrowRight className="size-[1em]" strokeWidth={1.8} />
            </motion.span>
        </motion.a>
    );
}
