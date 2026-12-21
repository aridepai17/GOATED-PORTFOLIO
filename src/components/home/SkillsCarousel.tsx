"use client";

import { useState } from "react";

import { CodeXml, Pause, Play } from "lucide-react";

import { Heading } from "@/components/common/Heading";
import { mySkills } from "@/config/skills";

function SkillList({ duplicate = false }: { duplicate?: boolean }) {
    return (
        <ul
            role="list"
            aria-hidden={duplicate || undefined}
            className="flex flex-wrap items-center gap-3"
        >
            {mySkills.map(({ name, icon }) => (
                <li
                    key={name}
                    className="flex h-10 shrink-0 items-center gap-2 rounded-full border border-neutral-300 bg-neutral-100 px-4 text-sm font-medium whitespace-nowrap text-neutral-600 dark:border-neutral-200/10 dark:bg-neutral-900 dark:text-neutral-300"
                >
                    <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="size-5 shrink-0"
                    >
                        {icon}
                    </svg>
                    {name}
                </li>
            ))}
        </ul>
    );
}

export function SkillsCarousel() {
    const [paused, setPaused] = useState(false);
    if (!mySkills.length) return null;
    const loop = mySkills.length > 1;
    return (
        <section aria-labelledby="tech-stack" className="mt-7">
            <div className="flex items-center justify-between">
                <Heading
                    as="h2"
                    id="tech-stack"
                    className="mt-0"
                    Icon={<CodeXml aria-hidden="true" />}
                >
                    Tech Stack
                </Heading>
                {loop && (
                    <button
                        type="button"
                        aria-label={
                            paused
                                ? "Resume skill scrolling"
                                : "Pause skill scrolling"
                        }
                        onClick={() => setPaused((value) => !value)}
                        className="skills-toggle hover:bg-secondary size-10 cursor-pointer items-center justify-center rounded-full text-neutral-600 dark:text-neutral-300"
                    >
                        {paused ? (
                            <Play size={16} aria-hidden="true" />
                        ) : (
                            <Pause size={16} aria-hidden="true" />
                        )}
                    </button>
                )}
            </div>
            <div
                className="overflow-hidden py-8"
                data-skills={!loop ? "static" : paused ? "paused" : "moving"}
            >
                <div className="skills-track">
                    <SkillList />
                    {loop && <SkillList duplicate />}
                </div>
            </div>
        </section>
    );
}
