import {
    BookOpen,
    CircleUserRound,
    FolderOpen,
    House,
    ScrollText,
} from "lucide-react";

export const navItems = [
    { label: "Home", href: "/", icon: House, live: true },
    { label: "Projects", href: "/projects", icon: FolderOpen, live: true },
    { label: "Blog", href: "/blog", icon: BookOpen, live: true },
    { label: "Resume", href: "/resume", icon: ScrollText, live: true },
    { label: "Contact", href: "/contact", icon: CircleUserRound, live: true },
] as const;

export const personalConfig = [
    {
        title: "Books",
        href: "/books",
        description: "Browse my reading list by genre.",
    },
    {
        title: "Movies",
        href: "/movies",
        description: "Explore my film and TV recommendations.",
    },
] as const;

export const footerLinks = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "Blog", href: "/blog" },
    { name: "Work", href: "/work" },
    { name: "Resume", href: "/resume" },
    { name: "Contact", href: "/contact" },
    { name: "Side Quests", href: "/side-quests" },
    ...personalConfig.map(({ title, href }) => ({ name: title, href })),
    { name: "Designs", href: "/designs" },
] as const;
