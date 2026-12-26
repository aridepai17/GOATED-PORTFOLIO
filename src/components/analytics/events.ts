export const actions = [
    "resume_viewed",
    "resume_download_clicked",
    "resume_open_clicked",
    "project_viewed",
    "project_github_clicked",
    "project_live_clicked",
    "contact_opened",
    "contact_submitted",
    "social_clicked",
    "blog_read_75",
    "theme_changed",
    "sound_toggled",
    "contact_started",
    "contact_attempted",
    "contact_failed",
    "contact_abandoned",
    "document_entered",
    "internal_link_clicked",
    "page_clicked",
    "repeated_click",
    "possible_dead_click",
    "scroll_depth",
    "page_exited",
    "page_restored",
    "page_loaded",
    "browser_error",
] as const;

type Action = (typeof actions)[number];
export type Reporter = (action: Action, detail?: string) => void;
let reporter: Reporter | undefined;

export function track(action: Action, detail?: string) {
    reporter?.(action, detail);
}

export function listen(report: Reporter) {
    reporter = report;
    function linkClick(event: MouseEvent) {
        if (
            event.button !== 0 &&
            !(event.type === "auxclick" && event.button === 1)
        )
            return;
        const anchor =
            event.target instanceof Element
                ? event.target.closest<HTMLAnchorElement>("a[data-action]")
                : null;
        if (!anchor) return;
        const action = actions.find((name) => name === anchor.dataset.action);
        if (action) report(action, anchor.dataset.detail);
    }
    document.addEventListener("click", linkClick, true);
    document.addEventListener("auxclick", linkClick, true);
    return () => {
        document.removeEventListener("click", linkClick, true);
        document.removeEventListener("auxclick", linkClick, true);
        if (reporter === report) reporter = undefined;
    };
}

// Never copy arbitrary SDK properties, link URLs, text or form data.
export function details(
    action: string,
    value: unknown
): Record<string, string | number> {
    if (typeof value !== "string") return {};
    if (
        action === "internal_link_clicked" &&
        /^\/(?:contact|resume|work|books|movies|designs|side-quests|(?:blog|projects)(?:\/[a-z0-9-]+)?)?$/.test(
            value
        )
    )
        return { destination: value };
    if (action === "page_clicked" || action === "repeated_click") {
        const match =
            /^(navigation|project|link|button|background)(?::([0-9]):([0-9]))?$/.exec(
                value
            );
        if (match)
            return {
                target_group: match[1],
                ...(match[2]
                    ? { viewport_cell: match[2] + "-" + match[3] }
                    : {}),
            };
    }
    if (action === "scroll_depth" && /^(25|50|75|100)$/.test(value))
        return { percent: Number(value) };
    if (action === "browser_error" && ["runtime", "promise"].includes(value))
        return { category: value };
    if (/^\d{1,9}$/.test(value)) {
        if (action === "page_loaded") return { load_ms: Number(value) };
        if (action === "page_exited") return { visible_seconds: Number(value) };
    }
    if (
        [
            "project_viewed",
            "project_github_clicked",
            "project_live_clicked",
        ].includes(action) &&
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
    )
        return { project_slug: value };
    if (
        action === "social_clicked" &&
        ["Email", "X", "GitHub", "LinkedIn", "Instagram"].includes(value)
    )
        return { platform: value };
    if (action === "theme_changed" && ["light", "dark"].includes(value))
        return { theme: value };
    if (action === "sound_toggled" && ["on", "off"].includes(value))
        return { sound: value };
    return {};
}
