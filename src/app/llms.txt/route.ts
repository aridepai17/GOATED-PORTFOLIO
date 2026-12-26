import { experience } from "@/config/experience";
import { heroConfig } from "@/config/hero";
import { getBlogs } from "@/lib/blog";
import { getProjects } from "@/lib/projects";
import { canonicalOrigin } from "@/lib/stats/seo";

const contentType = "text/plain; charset=utf-8";

// Keep each public field on one line and prevent it from closing a link label.
function text(value: string) {
    return value
        .trim()
        .replace(/\s+/gu, " ")
        .replace(/[\\[\]]/g, "\\$&");
}

function link(label: string, href: string) {
    const url = new URL(href).href
        .replaceAll("(", "%28")
        .replaceAll(")", "%29");
    return `[${text(label)}](${url})`;
}

export async function GET() {
    const origin = canonicalOrigin();
    if (!origin) {
        return new Response("Portfolio index unavailable.\n", {
            status: 503,
            headers: {
                "Content-Type": contentType,
                "Cache-Control": "no-store",
            },
        });
    }

    const [projects, posts] = await Promise.all([getProjects(), getBlogs()]);
    const page = (label: string, path: string) =>
        `- ${link(label, new URL(path, origin).href)}`;

    const lines = [
        `# ${text(heroConfig.name)}`,
        "",
        `> ${heroConfig.professions.map(text).join(" · ")}`,
        "",
        "## About",
        "",
        page("Portfolio", "/"),
        "",
        "## Projects",
        "",
    ];

    for (const project of projects) {
        const details = page(project.shortTitle, `/projects/${project.slug}`);
        const entry = [`${details} — ${text(project.description)}`];
        if (project.live) entry.push(link("Live", project.live));
        if (project.githubLink) entry.push(link("GitHub", project.githubLink));
        lines.push(entry.join(" · "));
    }

    lines.push(page("All projects", "/projects"), "", "## Experience", "");
    for (const role of experience) {
        const dates = [role.previousDuration, role.duration]
            .filter(Boolean)
            .join(", ");
        const location = role.place ? `, ${text(role.place)}` : "";
        lines.push(
            `- ${text(role.post)} at ${text(role.company)}${location} (${text(dates)}) — ${text(role.description)}`
        );
    }

    lines.push(page("Work experience", "/work"), "", "## Blog", "");
    for (const post of posts) {
        lines.push(
            `${page(post.title, `/blog/${post.slug}`)} — ${text(post.desc)}`
        );
    }

    lines.push(
        page("All posts", "/blog"),
        page("RSS feed", "/blog/feed.xml"),
        "",
        "## Pages",
        "",
        page("Résumé", "/resume"),
        page("Books", "/books"),
        page("Movies", "/movies"),
        page("Side quests", "/side-quests"),
        "",
        "## How to Reach Me",
        "",
        page("Contact", "/contact"),
        ...heroConfig.socialLinks.map(
            ({ name, href }) => `- ${link(name, href)}`
        ),
        ""
    );

    return new Response(lines.join("\n"), {
        headers: {
            "Content-Type": contentType,
            "Cache-Control": "public, max-age=3600",
        },
    });
}
