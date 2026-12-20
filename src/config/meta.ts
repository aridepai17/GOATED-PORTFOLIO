import { heroConfig } from "@/config/hero";

const siteUrl = process.env.SITE_URL?.trim().replace(/\/+$/, "");

export const siteConfig = {
    name: heroConfig.name,
    description: heroConfig.description,
    url: siteUrl || undefined,
};
