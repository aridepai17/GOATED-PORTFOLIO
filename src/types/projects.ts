import type { ReactNode } from "react";

export type StacksProps = { name: string; Icon: ReactNode };
export type LinksProps = { githubLink?: string; live?: string };

type Summary = {
    slug: string;
    shortTitle: string;
    about: string;
    description: string;
    status: "Working" | "Building";
};

export type Project = Summary &
    LinksProps & {
        imgUrl: string;
        tool: string;
        stacks: StacksProps[];
    };

export type ProjectDetails = Summary & {
    title: string;
    image: string;
    stack: string[];
    timeline: string;
    role: string;
    team: string;
    date: string;
    isPublished: true;
    github?: string;
    live?: string;
};

export type ProjectPageData = { project: ProjectDetails; content: string };
