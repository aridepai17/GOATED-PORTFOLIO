import type { Skill } from "@/types/common";

function initials(label: string, background: string, ink = "white") {
    return (
        <>
            <rect width="24" height="24" rx="3" fill={background} />
            <text
                x="22"
                y="20"
                textAnchor="end"
                fontFamily="Arial, sans-serif"
                fontSize="14"
                fontWeight="700"
                fill={ink}
            >
                {label}
            </text>
        </>
    );
}

export const mySkills: Skill[] = [
    {
        name: "React",
        icon: (
            <>
                <circle cx="12" cy="12" r="2.1" fill="#22bde9" />
                {[0, 60, 120].map((angle) => (
                    <ellipse
                        key={angle}
                        cx="12"
                        cy="12"
                        rx="11"
                        ry="4.4"
                        fill="none"
                        stroke="#22bde9"
                        strokeWidth="1.25"
                        transform={`rotate(${angle} 12 12)`}
                    />
                ))}
            </>
        ),
    },
    { name: "TypeScript", icon: initials("TS", "#3178c6") },
    {
        name: "Next.js",
        icon: (
            <>
                <circle cx="12" cy="12" r="11.5" fill="currentColor" />
                <path
                    d="M7 17V7l12 14M16 7v7"
                    stroke="var(--background)"
                    strokeWidth="1.8"
                    fill="none"
                />
            </>
        ),
    },
    {
        name: "Tailwind CSS",
        icon: (
            <path
                fill="#38bdf8"
                d="M0 16q3-8 10-3c3 2 5 2 8-1q-3 8-10 3c-3-2-5-2-8 1M6 10q3-8 10-3c3 2 5 2 8-1q-3 8-10 3c-3-2-5-2-8 1"
            />
        ),
    },
    { name: "JavaScript", icon: initials("JS", "#f7df1e", "#222") },
    {
        name: "Node.js",
        icon: (
            <>
                <path
                    d="M12 1 22 6.5v11L12 23 2 17.5v-11Z"
                    stroke="#65a447"
                    strokeWidth="1.7"
                    fill="none"
                />
                <path
                    d="M7 15q3 3 3-1V8m8 2c0-3-5-3-5 0s5 1 5 4-5 3-5 0"
                    stroke="#65a447"
                    strokeWidth="1.6"
                    fill="none"
                />
            </>
        ),
    },
    {
        name: "Python",
        icon: (
            <>
                {["#3875a7", "#ffd348"].map((color, i) => (
                    <g key={color} transform={`rotate(${180 * i} 12 12)`}>
                        <path
                            fill={color}
                            d="M6.5 6V4Q6.5 1 12 1t5.5 3v4q0 3.5-3.5 3.5h-4q-4.5 0-4.5 5H4Q1 16.5 1 12t3-5h8V6Z"
                        />
                        <circle cx="9.5" cy="3.7" r="1" fill="white" />
                    </g>
                ))}
            </>
        ),
    },
    {
        name: "PostgreSQL",
        icon: (
            <g
                stroke="white"
                strokeLinejoin="round"
                strokeWidth="1.1"
                fill="#336791"
            >
                <path d="M12 3C2-1-2 4 4 16q1 3 4-1-4 4 3 3l1 4c5 2 4-3 5-5q8 0 4-3C26 2 21 0 12 3Z" />
                <path d="M11 18C10 12 6 15 6 9Q5 0 15 4q4 2 3 6l-2 4 1 3M18 10q-5-3-2 4" />
                <path d="M9 8h2" />
            </g>
        ),
    },
    {
        name: "TensorFlow",
        icon: (
            <g>
                <path fill="#FF6F00" d="M11 1 1 6.8v4.5l6-3.5v13L11 23Z" />
                <path
                    fill="#FFA800"
                    d="M13 1 23 6.8v4.5l-6-3.5V12l5 2.9v4.5l-5-2.9v4.3L13 23Z"
                />
                <path fill="#FF8F00" d="M11 1 1 6.8l4 2.3 6-3.5Z" />
            </g>
        ),
    },
    {
        name: "Git",
        icon: (
            <>
                <rect
                    x="3.5"
                    y="3.5"
                    width="17"
                    height="17"
                    rx="2"
                    transform="rotate(45 12 12)"
                    fill="#F05032"
                />
                <g
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M7.5 4.5 17 14" />
                    <path d="M10 7v10" />
                </g>
                <g fill="#FFFFFF">
                    <circle cx="10" cy="7" r="1.7" />
                    <circle cx="10" cy="17" r="1.7" />
                    <circle cx="17" cy="14" r="1.7" />
                </g>
            </>
        ),
    },
    {
        name: "SQL",
        icon: (
            <g
                fill="none"
                stroke="#3B82F6"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <ellipse cx="12" cy="5" rx="8" ry="3" />
                <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
                <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
            </g>
        ),
    },
];
