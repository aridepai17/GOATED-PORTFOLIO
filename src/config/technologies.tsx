import { mySkills } from "@/config/skills";
import type { Skill } from "@/types/common";
import type { StacksProps } from "@/types/projects";

// These badges are available to projects and experience outside the skills carousel.
const dataScience: Skill[] = [
    {
        name: "NumPy",
        icon: (
            <g stroke="#fff" strokeWidth=".65" strokeLinejoin="round">
                <path
                    fill="#4dabcf"
                    d="M1 6 12 .5 23 6 12 11.5Z M6.5 3.25 17.5 8.75 M17.5 3.25 6.5 8.75"
                />
                <path
                    fill="#4dabcf"
                    d="M12 11.5 23 6v12l-11 5.5Z M17.5 8.75v12 M12 17.5 23 12"
                />
                <path fill="#3973a7" d="M1 6 12 11.5v12L1 18Z" />
                <path
                    fill="none"
                    strokeWidth="1.6"
                    d="M3.3 17.5V10l6.4 10v-8"
                />
            </g>
        ),
    },
    {
        name: "Matplotlib",
        icon: (
            <g>
                <circle
                    cx="12"
                    cy="12"
                    r="11"
                    fill="#f7fbff"
                    stroke="#8196aa"
                />
                <g fill="none" stroke="#9faebc" strokeWidth=".6">
                    <circle cx="12" cy="12" r="7.5" />
                    <circle cx="12" cy="12" r="4" />
                    <path d="M1 12h22M12 1v22M4.2 4.2l15.6 15.6M4.2 19.8 19.8 4.2" />
                </g>
                <path fill="#2284bb" d="M12 12 10 2.5a10 10 0 0 1 5.5.5Z" />
                <path fill="#f7ad25" d="M12 12 18 6a8.5 8.5 0 0 1 2.5 6Z" />
                <path fill="#e35843" d="M12 12 18 14a6.4 6.4 0 0 1-3 3.6Z" />
                <path fill="#66b742" d="M12 12 9 21a9.5 9.5 0 0 1-5-4Z" />
                <path fill="#8865c3" d="M12 12 5 11a7 7 0 0 1 2-4Z" />
            </g>
        ),
    },
    {
        name: "Pandas",
        icon: (
            <g>
                <rect width="24" height="24" rx="4" fill="#fff" />
                <path
                    fill="#150458"
                    d="M2 7h3v13H2zM7 2h4v5H7zM7 11h4v5H7zM13 8h4v5h-4zM13 17h4v5h-4zM19 4h3v13h-3z"
                />
                <path fill="#ffca00" d="M7 8h4v2H7z" />
                <path fill="#e70488" d="M13 14h4v2h-4z" />
            </g>
        ),
    },
    {
        name: "scikit-learn",
        icon: (
            <g>
                <ellipse
                    cx="7"
                    cy="14"
                    rx="6.5"
                    ry="5.2"
                    transform="rotate(35 7 14)"
                    fill="#3499cd"
                />
                <ellipse
                    cx="16"
                    cy="10"
                    rx="8.5"
                    ry="6"
                    transform="rotate(-40 16 10)"
                    fill="#f69c24"
                />
                <path
                    fill="none"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    d="M8.6 12.6c-3-1.6-4.7 1.3-1.6 2.1s1.3 3.6-1.8 2M14 7v6m4-6-4 3 4 3"
                />
            </g>
        ),
    },
];

export const technologies: StacksProps[] = [...mySkills, ...dataScience].map(
    ({ name, icon }) => ({
        name,
        Icon: (
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                {icon}
            </svg>
        ),
    })
);

const reactRouterIcon = (
    <svg
        viewBox="0 0 10 10"
        className="size-5"
        aria-hidden="true"
        fill="currentColor"
    >
        <circle cx="1" cy="7" r="1" />
        <circle cx="3" cy="5" r="1" />
        <circle cx="9" cy="7" r="1" />
        <path
            fill="#f44250"
            d="M5 2a1 1 0 0 1 1 1 1 1 0 0 0 1 1 1 1 0 0 1 0 2 1 1 0 0 0-1 1 1 1 0 1 1-1-1 1 1 0 0 0 0-2 1 1 0 0 1 0-2Z"
        />
    </svg>
);

technologies.push(
    { name: "React Router", Icon: reactRouterIcon },
    { name: "React Router v7", Icon: reactRouterIcon }
);

export function getStacks(names: string[]): StacksProps[] {
    return names.map(
        (name) =>
            technologies.find(
                (item) => item.name.toLowerCase() === name.toLowerCase()
            ) ?? { name, Icon: null }
    );
}
