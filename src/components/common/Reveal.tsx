"use client";

import type { ReactNode } from "react";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

type RevealProps = {
    children: ReactNode;
    className?: string;
    delay?: number;
};

const visible = { opacity: 1, y: 0 };
const hidden = { opacity: 0, y: 18 };

export function Reveal({ children, className, delay = 0 }: RevealProps) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.div
            data-reveal=""
            className={cn("w-full", className)}
            initial={reduceMotion ? false : hidden}
            whileInView={visible}
            viewport={{ amount: 0.1, once: true }}
            transition={
                reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }
            }
        >
            {children}
        </motion.div>
    );
}
