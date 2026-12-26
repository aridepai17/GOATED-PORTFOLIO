import type { ReactNode } from "react";

import { siteConfig } from "@/config/meta";
import { pageMetadata } from "@/lib/stats/seo";

export const metadata = pageMetadata({
    path: "/side-quests",
    title: `Side Quests | ${siteConfig.name}`,
    description: "What I spend time on away from the keyboard.",
});

export default function SideQuestsLayout({
    children,
}: {
    children: ReactNode;
}) {
    return children;
}
