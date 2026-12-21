import type { Profile, SocialLink } from "@/types/common";

const profile: Profile = {
    name: "Advaith R Pai",
    description:
        "I'm Advaith, a Software Engineer who likes building things that actually feel good to use. Most days I'm split between applied ML research and crafting clean, dark-mode web apps. I care a lot about the small details, whether that's tightening up a UI layout, keeping my commits clean, or dry-running an algorithm on paper until it clicks. \n\n" +
        "Away from my laptop, I'm usually out on a run around Kochi chasing a faster 10K, putting work in the gym, taking my EcoSport for a ride, or slowly grinding through another stack of algorithmic problems. \n\n" +
        "If you'd like the formal version, you can grab my resume here.",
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
