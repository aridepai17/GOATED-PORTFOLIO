import Link from "next/link";

import { caveat } from "@/config/font";

const annotations = {
    projects: {
        label: "All projects",
        href: "/projects",
        // Anchored to the right edge of ProjectsView's <section className="relative">
        position: "-top-2 left-full ml-10",
        // Nudges the label slightly further out while keeping the arrow aimed at the toggle/card
        textOffset: "translate-x-3",
        tilt: "rotate-3 group-hover:-rotate-2",
        arrowPosition: "self-start -mt-1 ml-1",
        underlinePath: "M2 7 Q 28 2, 54 6 T 106 5",
        stroke: "M72 4 C76 17 61 25 46 21 C34 18 35 8 44 9 C57 11 42 34 6 32",
        head: "M15 24 Q10 28 6 32 Q11 36 18 38",
    },
    blogs: {
        label: "All blogs",
        href: "/blog",
        // Anchored to the left edge of Blog's <section className="relative flow-root">
        position: "top-6 right-full mr-10",
        textOffset: "-translate-x-3",
        tilt: "-rotate-3 group-hover:rotate-2",
        arrowPosition: "self-end -mt-1 mr-1",
        underlinePath: "M2 6 Q 24 10, 48 5 T 88 7",
        stroke: "M9 4 C4 18 15 30 32 27 C46 24 51 17 74 25",
        head: "M65 17 Q70 22 74 25 Q69 30 62 32",
    },
} as const;

type Props = {
    section: keyof typeof annotations;
};

export function SectionAnnotation({ section }: Props) {
    const {
        label,
        href,
        position,
        textOffset,
        tilt,
        arrowPosition,
        underlinePath,
        stroke,
        head,
    } = annotations[section];

    return (
        <Link
            href={href}
            aria-label={`View ${label.toLowerCase()}`}
            className={`group text-muted-foreground hover:text-foreground focus-visible:text-foreground focus-visible:outline-ring absolute hidden w-52 flex-col items-center rounded-md px-2 py-1 transition-colors duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 xl:flex ${position} ${caveat.className}`}
        >
            <style>{`
                @keyframes annotation-wiggle {
                    0%, 100% { transform: rotate(0deg); }
                    20% { transform: rotate(-4deg); }
                    40% { transform: rotate(4deg); }
                    60% { transform: rotate(-2.5deg); }
                    80% { transform: rotate(2deg); }
                }
                .group:hover .annotation-wiggle-text,
                .group:focus-visible .annotation-wiggle-text {
                    animation: annotation-wiggle 0.45s cubic-bezier(0.22, 1, 0.36, 1);
                }
                .group:hover .annotation-wiggle-arrow,
                .group:focus-visible .annotation-wiggle-arrow {
                    animation: annotation-wiggle 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.06s;
                }
                @media (prefers-reduced-motion: reduce) {
                    .group:hover .annotation-wiggle-text,
                    .group:focus-visible .annotation-wiggle-text,
                    .group:hover .annotation-wiggle-arrow,
                    .group:focus-visible .annotation-wiggle-arrow {
                        animation: none;
                    }
                }
            `}</style>

            {/* Label + self-drawing hand-drawn underline */}
            <span
                className={`annotation-wiggle-text relative inline-flex flex-col items-center transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.04] group-focus-visible:-translate-y-0.5 group-focus-visible:scale-[1.04] ${tilt}`}
            >
                <span
                    className={`inline-flex flex-col items-center ${textOffset}`}
                >
                    <span className="text-[36px] leading-[0.95] font-medium tracking-wide whitespace-nowrap">
                        {label}
                    </span>

                    <svg
                        aria-hidden="true"
                        focusable="false"
                        viewBox="0 0 108 12"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        className="mt-1 h-3 w-[108%] overflow-visible opacity-0 transition-opacity duration-200 group-hover:opacity-90 group-focus-visible:opacity-90"
                    >
                        <path
                            d={underlinePath}
                            strokeWidth="2.2"
                            pathLength="100"
                            strokeDasharray="100"
                            strokeDashoffset="100"
                            className="transition-[stroke-dashoffset] duration-300 ease-out group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0]"
                        />
                    </svg>
                </span>
            </span>

            {/* Curved pointer arrow with staggered follow-through */}
            <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 80 42"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`annotation-wiggle-arrow h-[46px] w-24 opacity-75 transition-all duration-300 ease-out group-hover:scale-105 group-hover:opacity-100 group-focus-visible:opacity-100 ${arrowPosition}`}
            >
                <path strokeWidth="1.75" d={stroke} />
                <path strokeWidth="2" d={head} />
            </svg>
        </Link>
    );
}
