import matter from "gray-matter";
import { readFile, readdir, realpath, stat } from "node:fs/promises";
import path from "node:path";
import "server-only";

import { getStacks } from "@/config/technologies";
import type {
    Project,
    ProjectDetails,
    ProjectPageData,
} from "@/types/projects";

export type { ProjectDetails, ProjectPageData } from "@/types/projects";

const directory = path.join(process.cwd(), "src/data/projects");
const validSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Add each reviewed deployment hostname here, without a scheme or path.
const approvedHosts = new Set([
    "github.com",
    "worldcuporacle-eight.vercel.app",
    "roomify-virid-three.vercel.app",
    "selectraresume.vercel.app",
    "servdai.vercel.app",
    "advaithrpai.tech",
    "averocodebase.vercel.app",
]);

async function validateImage(image: string): Promise<void> {
    const root = path.join(process.cwd(), "public", "projects");
    const candidate = path.join(root, image.slice("/projects/".length));
    try {
        const resolved = await realpath(candidate);
        const relative = path.relative(await realpath(root), resolved);
        if (
            relative === ".." ||
            relative.startsWith(`..${path.sep}`) ||
            path.isAbsolute(relative)
        ) {
            throw new Error(`Project image escapes public/projects: ${image}`);
        }
        if (!(await stat(resolved)).isFile()) {
            throw new Error(`Project image is not a regular file: ${image}`);
        }
    } catch (error) {
        const code = (error as NodeJS.ErrnoException).code;
        if (code === "ENOENT" || code === "ENOTDIR") {
            throw new Error(`Project image is missing: ${image}`);
        }
        throw error;
    }
}

function parse(source: string, slug: string): ProjectPageData | null {
    if (!/^---\r?\n/.test(source))
        throw new Error("Start with a YAML frontmatter block");
    const { data, content } = matter(source);
    function field(key: string): string {
        const value = data[key];
        if (typeof value !== "string" || !value.trim())
            throw new Error(`${key} must be a nonempty string`);
        return value.trim();
    }
    const title = field("title");
    if (data.isPublished === false) return null;
    if (data.isPublished !== true)
        throw new Error("isPublished must be true or false");

    function link(key: string) {
        if (data[key] === undefined || data[key] === "") return;

        const value = field(key);

        let url: URL;

        try {
            url = new URL(value);
        } catch {
            throw new Error(
                `${key} needs an HTTPS URL without embedded credentials`
            );
        }

        if (url.protocol !== "https:" || url.username || url.password) {
            throw new Error(
                `${key} needs an HTTPS URL without embedded credentials`
            );
        }

        if (!approvedHosts.has(url.hostname) || url.port) {
            throw new Error(
                `${key} needs an approved HTTPS hostname on the default port`
            );
        }
        return url.href;
    }

    const date = field("date");
    const timestamp = Date.parse(date);
    if (
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isFinite(timestamp) ||
        new Date(timestamp).toISOString().slice(0, 10) !== date
    )
        throw new Error('date needs a valid quoted "YYYY-MM-DD"');
    const status = field("status");
    if (status !== "Building" && status !== "Working")
        throw new Error("status must be Building or Working");
    const image = field("image");
    if (
        !/^\/projects\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*\.[a-zA-Z0-9]+$/.test(
            image
        )
    )
        throw new Error("image needs a local /projects/filename.ext path");
    if (!Array.isArray(data.stack) || !data.stack.length)
        throw new Error("stack needs at least one technology");
    const stack = data.stack.map((item: unknown) => {
        if (typeof item !== "string" || !item.trim())
            throw new Error("stack entries must be nonempty strings");
        return item.trim();
    });
    if (new Set(stack.map((item) => item.toLowerCase())).size !== stack.length)
        throw new Error("duplicate technology in stack");
    const github = link("github");
    const live = link("live");
    if (!content.trim()) throw new Error("Add an MDX body before publishing");
    return {
        content: content.trim(),
        project: {
            slug,
            title,
            date,
            status,
            image,
            stack,
            isPublished: true,
            shortTitle: field("shortTitle"),
            description: field("description"),
            about: field("about"),
            timeline: field("timeline"),
            role: field("role"),
            team: field("team"),
            ...(github && { github }),
            ...(live && { live }),
        },
    };
}

async function published() {
    const entries = await readdir(directory, { withFileTypes: true });
    const pages: ProjectPageData[] = [];
    const names = new Map<string, string>();
    for (const entry of entries) {
        const file = entry.name;
        if (!entry.isFile() || !file.endsWith(".mdx")) continue;
        const slug = file.slice(0, -4);
        try {
            if (!validSlug.test(slug))
                throw new Error("use lowercase kebab-case for the filename");
            const page = parse(
                await readFile(path.join(directory, file), "utf8"),
                slug
            );
            if (!page) continue;
            await validateImage(page.project.image);
            const key = page.project.title.toLowerCase();
            if (names.has(key))
                throw new Error(
                    `duplicate published title from ${names.get(key)}`
                );
            names.set(key, file);
            pages.push(page);
        } catch (error) {
            throw new Error(
                `${file}: ${error instanceof Error ? error.message : String(error)}`
            );
        }
    }
    return pages.sort(
        ({ project: a }, { project: b }) =>
            b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
    );
}

export async function getProjects(): Promise<Project[]> {
    return (await published()).map(({ project: p }) => ({
        slug: p.slug,
        shortTitle: p.shortTitle,
        description: p.description,
        about: p.about,
        status: p.status,
        tool: p.stack.join(", "),
        stacks: getStacks(p.stack),
        imgUrl: p.image,
        ...(p.github && { githubLink: p.github }),
        ...(p.live && { live: p.live }),
    }));
}

export async function getProjectBySlug(
    slug: string
): Promise<ProjectPageData | null> {
    if (!validSlug.test(slug)) return null;
    return (
        (await published()).find((page) => page.project.slug === slug) ?? null
    );
}

export async function getRelatedProjects(
    currentSlug: string,
    currentStack: string[] | undefined,
    limit = 2
): Promise<ProjectDetails[]> {
    const tags = new Set(currentStack?.map((name) => name.toLowerCase()));
    if (!tags.size || limit <= 0) return [];
    return (await published())
        .filter(({ project }) => project.slug !== currentSlug)
        .map(({ project }) => ({
            project,
            shared: project.stack.filter((name) => tags.has(name.toLowerCase()))
                .length,
        }))
        .filter((item) => item.shared > 0)
        .sort((a, b) => b.shared - a.shared)
        .slice(0, limit)
        .map((item) => item.project);
}
