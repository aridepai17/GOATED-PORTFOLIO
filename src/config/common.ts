import {
    BookOpen,
    CircleUserRound,
    FolderOpen,
    House,
    ScrollText,
} from "lucide-react";

export const navItems = [
    { label: "Home", href: "/", icon: House, live: true },
    { label: "Projects", href: "/projects", icon: FolderOpen, live: false },
    { label: "Blog", href: "/blog", icon: BookOpen, live: false },
    { label: "Resume", href: "/resume", icon: ScrollText, live: false },
    { label: "Contact", href: "/contact", icon: CircleUserRound, live: false },
] as const;
