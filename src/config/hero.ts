import type { Profile, SocialLink } from "@/types/common";

const profile: Profile = {
    name: "Advaith R Pai",
    description:
        "I am a software engineer with a passion for building web applications and AI solutions.",
    professions: ["Software Engineer", "Full Stack Developer", "AI Engineer"],
    availability: "Available for work",
    email: "advaithdepai26@gmail.com",
};

const profiles: SocialLink[] = [
    { name: "X", href: "https://x.com/rpaiv17" },
    { name: "GitHub", href: "https://github.com/aridepai17/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/advaithrpai/" },
    { name: "Email", href: "mailto:advaithdepai26@gmail.com" },
    { name: "Instagram", href: "https://www.instagram.com/advaithrpai/" },
];

function isPublicProfile({ href }: SocialLink) {
    if (!href.trim()) return false;

    try {
        const url = new URL(href);

        return url.protocol === "https:" && !url.username && !url.password;
    } catch {
        return false;
    }
}

export const heroConfig = {
    ...profile,
    email: profile.email.trim(),
    availability: profile.availability.trim(),
    socialLinks: profiles.filter(isPublicProfile),
};
