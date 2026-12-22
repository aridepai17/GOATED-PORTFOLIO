"use client";

import { Dumbbell, Languages, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
    PolarAngleAxis,
    PolarGrid,
    PolarRadiusAxis,
    Radar,
    RadarChart,
    ResponsiveContainer,
} from "recharts";

import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { Separator } from "@/components/ui/separator";

type Lift = { subject: string; weight: number; max: number };
type Activity = { title: string; description: string; icon?: LucideIcon };
type Language = { name: string; level?: string };

// Only include details you want public. Both lift values are in kilograms.
const gymStats: Lift[] = [];
const activities: Activity[] = [];
const languages: Language[] = [];

const lifts = gymStats.filter(
    ({ subject, weight, max }) =>
        subject.trim() &&
        Number.isFinite(weight) &&
        weight >= 0 &&
        Number.isFinite(max) &&
        max > 0
);
const interests = activities.filter((item) => item.title.trim());
const spoken = languages.filter((item) => item.name.trim());
const showRadar = lifts.length >= 3;
const numbered =
    showRadar &&
    (lifts.length > 6 || lifts.some((item) => item.subject.length > 7));
const points = lifts.map(({ subject, weight, max }, index) => ({
    label: numbered ? String(index + 1) : subject,
    percent: Math.min(100, (weight / max) * 100),
}));

const panel =
    "border border-neutral-200 bg-neutral-100/50 dark:border-neutral-800 dark:bg-neutral-900/40";

function Training() {
    const reduce = useReducedMotion();
    return (
        <Reveal delay={0.1}>
            <section aria-labelledby="gym" className="space-y-6">
                <Heading
                    as="h2"
                    id="gym"
                    Icon={<Dumbbell aria-hidden="true" />}
                >
                    Gym
                </Heading>
                <div
                    className={`${panel} grid gap-8 rounded-2xl p-5 md:items-center md:p-8 ${showRadar ? "md:grid-cols-2" : ""}`}
                >
                    {showRadar && (
                        <div
                            aria-hidden="true"
                            className="h-[280px] min-w-0 sm:h-[340px]"
                        >
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart
                                    data={points}
                                    outerRadius={numbered ? "68%" : "58%"}
                                    accessibilityLayer={false}
                                >
                                    <PolarGrid stroke="#404040" />
                                    <PolarAngleAxis
                                        dataKey="label"
                                        tick={{
                                            fontSize: 11,
                                            fill: "currentColor",
                                        }}
                                    />
                                    <PolarRadiusAxis
                                        domain={[0, 100]}
                                        tick={false}
                                        axisLine={false}
                                        angle={90}
                                    />
                                    <Radar
                                        dataKey="percent"
                                        stroke="#0ea5e9"
                                        fill="#0ea5e9"
                                        fillOpacity={0.25}
                                        strokeWidth={2}
                                        dot={{ r: 3, fill: "#0ea5e9" }}
                                        isAnimationActive={reduce === false}
                                        animationBegin={200}
                                        animationDuration={1400}
                                        animationEasing="ease-out"
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                    <dl className="min-w-0 space-y-6">
                        {lifts.map(({ subject, weight, max }, index) => (
                            <div
                                key={`${subject}-${index}`}
                                className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-sm wrap-anywhere"
                            >
                                <dt className="text-neutral-700 dark:text-neutral-300">
                                    {numbered && (
                                        <span aria-hidden="true">
                                            {index + 1}.{" "}
                                        </span>
                                    )}
                                    {subject}
                                </dt>
                                <dd className="font-medium text-sky-700 tabular-nums dark:text-sky-400">
                                    {weight} / {max} kg
                                    <span className="sr-only">
                                        {" "}
                                        ({Math.round(points[index].percent)}% of
                                        target, capped at 100%)
                                    </span>
                                </dd>
                                <dd
                                    aria-hidden="true"
                                    className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800"
                                >
                                    <motion.div
                                        className="h-full rounded-full bg-sky-500"
                                        initial={{ width: 0 }}
                                        animate={{
                                            width: `${points[index].percent}%`,
                                        }}
                                        transition={
                                            reduce === false
                                                ? {
                                                      duration: 1.2,
                                                      delay:
                                                          Math.min(index, 7) *
                                                          0.12,
                                                      ease: "easeOut",
                                                  }
                                                : { duration: 0 }
                                        }
                                    />
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>
        </Reveal>
    );
}

export default function SideQuestsPage() {
    return (
        <main>
            <Container className="mt-5 px-4 pb-12 md:px-6 lg:px-0">
                <Reveal>
                    <Heading as="h1">Side Quests</Heading>
                    <SubHeading>
                        What I spend time on away from the keyboard.
                    </SubHeading>
                    <Separator className="mt-10 mb-5" />
                </Reveal>
                {!lifts.length && !interests.length && !spoken.length && (
                    <p className="text-muted-foreground py-12 text-center text-sm">
                        No side quests shared yet.
                    </p>
                )}
                {lifts.length > 0 && <Training />}
                {lifts.length > 0 && interests.length > 0 && (
                    <Separator className="my-10" />
                )}
                {interests.length > 0 && (
                    <Reveal delay={0.1}>
                        <section
                            className="space-y-6"
                            aria-labelledby="activities"
                        >
                            <Heading as="h2" id="activities">
                                {lifts.length
                                    ? "Outside the gym"
                                    : "Activities"}
                            </Heading>
                            <div className="grid gap-4 sm:grid-cols-2">
                                {interests.map(
                                    (
                                        { title, description, icon: Icon },
                                        index
                                    ) => (
                                        <article
                                            key={`${title}-${index}`}
                                            className={`${panel} min-w-0 rounded-2xl p-6 wrap-anywhere hover:border-neutral-300 motion-safe:transition-colors dark:hover:border-neutral-700`}
                                        >
                                            {Icon && (
                                                <Icon
                                                    aria-hidden="true"
                                                    size={22}
                                                    strokeWidth={1.5}
                                                    className="mb-5 text-neutral-500"
                                                />
                                            )}
                                            <h3 className="font-medium">
                                                {title}
                                            </h3>
                                            {description.trim() && (
                                                <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                                                    {description}
                                                </p>
                                            )}
                                        </article>
                                    )
                                )}
                            </div>
                        </section>
                    </Reveal>
                )}
                {spoken.length > 0 &&
                    (lifts.length > 0 || interests.length > 0) && (
                        <Separator className="my-10" />
                    )}
                {spoken.length > 0 && (
                    <Reveal delay={0.1}>
                        <section
                            className="space-y-6"
                            aria-labelledby="languages"
                        >
                            <Heading
                                as="h2"
                                id="languages"
                                Icon={<Languages aria-hidden="true" />}
                            >
                                Languages
                            </Heading>
                            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                {spoken.map(({ name, level }, index) => (
                                    <li
                                        key={`${name}-${index}`}
                                        className={`${panel} flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-xl p-4 wrap-anywhere`}
                                    >
                                        <span className="text-sm font-medium">
                                            {name}
                                        </span>
                                        {level?.trim() && (
                                            <span className="text-muted-foreground text-xs">
                                                {level}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </Reveal>
                )}
            </Container>
        </main>
    );
}
