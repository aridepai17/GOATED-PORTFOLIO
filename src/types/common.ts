import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ContainerProps = ComponentPropsWithoutRef<"div">;

export type HeadingProps = ComponentPropsWithoutRef<"h1"> & {
    as: "h1" | "h2" | "h3" | "h4";
    Icon?: ReactNode;
};

export type Profile = {
    name: string;
    description: string;
    professions: readonly [string, ...string[]];
    availability: string;
    email: string;
};

export type SocialLink = {
    name: "X" | "GitHub" | "LinkedIn" | "Email" | "Instagram" | "Threads";
    href: string;
};

export type Skill = {
    name: string;
    icon: ReactNode;
};
