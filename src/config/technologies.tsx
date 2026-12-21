import { mySkills } from "@/config/skills";
import type { StacksProps } from "@/types/projects";

export const technologies: StacksProps[] = mySkills.map(({ name, icon }) => ({
    name,
    Icon: (
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
            {icon}
        </svg>
    ),
}));

export function getStacks(names: string[]): StacksProps[] {
    return names.map(
        (name) =>
            technologies.find(
                (item) => item.name.toLowerCase() === name.toLowerCase()
            ) ?? { name, Icon: null }
    );
}
