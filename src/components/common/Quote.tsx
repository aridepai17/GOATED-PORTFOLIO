"use client";

import { useEffect, useState } from "react";

import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { quotes } from "@/config/quote";

const entries = quotes.filter(
    ({ quote, author }) => quote.trim() && author.trim()
);

export function Quote() {
    const [selected, setSelected] = useState<number | null>(
        entries.length > 0 ? 0 : null
    );

    useEffect(() => {
        if (entries.length < 2) return;
        const frame = requestAnimationFrame(() => {
            setSelected(Math.floor(Math.random() * entries.length));
        });
        return () => cancelAnimationFrame(frame);
    }, []);

    if (!entries.length) return null;

    return (
        <Reveal delay={0.2}>
            <Container className="px-4 py-16">
                <aside
                    aria-label="Quote"
                    className="relative isolate grid rounded-xl border px-6 py-10 sm:px-16"
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 105 78"
                        className="absolute top-3 left-4 -z-10 w-20 fill-neutral-200 sm:left-10 sm:w-[105px] dark:fill-neutral-800"
                    >
                        {[0, 54].map((x) => (
                            <path
                                key={x}
                                transform={`translate(${x} 0)`}
                                d="M42 1C16 10 1 29 1 52c0 16 10 25 24 25 12 0 21-8 21-20 0-10-7-18-19-20 3-9 11-17 23-23Z"
                            />
                        ))}
                    </svg>
                    {/* Share one grid cell so selecting a quote never moves the footer. */}
                    {entries.map(({ quote, author }, index) => (
                        <figure
                            key={index}
                            aria-hidden={selected !== index}
                            className="col-start-1 row-start-1 min-w-0 self-center wrap-anywhere aria-hidden:invisible"
                        >
                            <blockquote className="text-center font-serif text-base font-semibold text-pretty text-neutral-700 italic md:text-xl dark:text-neutral-300">
                                “{quote}”
                            </blockquote>
                            <figcaption className="font-handwriting text-right text-base text-neutral-600 md:text-lg dark:text-neutral-400">
                                — {author}
                            </figcaption>
                        </figure>
                    ))}
                </aside>
            </Container>
        </Reveal>
    );
}
