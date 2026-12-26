import type { Reporter } from "./events";

// Keep campaign labels finite. Unknown values might contain email or IDs.
export function context() {
    const query = new URLSearchParams(location.search);
    function channel(key: string, allowed: string[]) {
        const value = query.get(key)?.toLowerCase();
        return value ? (allowed.includes(value) ? value : "other") : undefined;
    }
    return {
        utm_source: channel("utm_source", [
            "linkedin",
            "github",
            "instagram",
            "x",
            "google",
            "resume",
            "email",
        ]),
        utm_medium: channel("utm_medium", [
            "social",
            "email",
            "referral",
            "organic",
            "pdf",
        ]),
        utm_campaign: channel("utm_campaign", [
            "portfolio",
            "job-search",
            "resume",
            "launch",
        ]),
        language: navigator.language.split("-")[0],
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        screen_width: screen.width,
        screen_height: screen.height,
        viewport_width: innerWidth,
        viewport_height: innerHeight,
    };
}

let entered = false;
let measured = false;
export function watch(send: Reporter) {
    if (!entered) {
        entered = true;
        send("document_entered");
    }
    const listeners = new AbortController();
    const options = { signal: listeners.signal, capture: true };
    let started = false;
    let pending = false;
    let visibleSince = document.hidden ? null : performance.now();
    let elapsed = 0;
    let threshold = 25;
    let last: Element | null = null;
    let first = 0;
    let count = 0;
    let timer: number | undefined;
    let finished = false;
    const errors = new Set<string>();

    function visibility() {
        const now = performance.now();
        if (visibleSince !== null) elapsed += now - visibleSince;
        visibleSince = document.hidden ? null : now;
    }
    function depth() {
        const max = document.documentElement.scrollHeight - innerHeight;
        if (max <= 0 || document.hidden) return;
        while (threshold <= 100 && scrollY + 1 >= (max * threshold) / 100) {
            send("scroll_depth", String(threshold));
            threshold += 25;
        }
    }
    function cancelCheck() {
        window.clearTimeout(timer);
    }
    function click(event: MouseEvent) {
        cancelCheck();
        const target = event.target;
        if (
            !(target instanceof Element) ||
            target.closest(
                "form,input,textarea,select,[contenteditable],iframe,[data-private]"
            )
        )
            return;
        const control = target.closest("a,button,[role=button],summary");
        const href = control?.getAttribute("href") ?? "";
        if (href.startsWith("/") && !href.startsWith("//"))
            send("internal_link_clicked", href.split(/[?#]/, 1)[0]);
        const group = control?.closest("#main-navigation")
            ? "navigation"
            : /^\/projects\/[a-z0-9-]+$/.test(href)
              ? "project"
              : control?.matches("a")
                ? "link"
                : control
                  ? "button"
                  : "background";
        const bucket = (n: number, size: number) =>
            Math.max(0, Math.min(9, Math.floor((n * 10) / Math.max(1, size))));
        send(
            "page_clicked",
            event.detail
                ? [
                      group,
                      bucket(event.clientX, innerWidth),
                      bucket(event.clientY, innerHeight),
                  ].join(":")
                : group
        );
        if (!event.detail) return;
        const now = performance.now();
        const item = control ?? target;
        if (last !== item || now - first > 1000) {
            first = now;
            last = item;
            count = 0;
        }
        if (++count === 3) send("repeated_click", group);
        if (
            !control &&
            !target.closest("label,audio,video,[role],[tabindex],dialog")
        ) {
            const url = location.href;
            timer = window.setTimeout(() => {
                if (
                    !document.hidden &&
                    target.isConnected &&
                    url === location.href
                )
                    send("possible_dead_click");
            }, 1000);
        }
    }
    function error(kind: string) {
        if (errors.has(kind)) return;
        errors.add(kind);
        send("browser_error", kind);
    }
    function measure() {
        if (measured) return;
        const nav = performance.getEntriesByType("navigation")[0] as
            PerformanceNavigationTiming | undefined;
        if (!nav?.loadEventEnd) return;
        measured = true;
        send("page_loaded", String(Math.round(nav.loadEventEnd)));
    }
    if (document.readyState === "complete") measure();
    window.addEventListener(
        "load",
        () =>
            window.setTimeout(() => {
                if (!finished) measure();
            }, 0),
        options
    );
    document.addEventListener("visibilitychange", visibility, options);
    document.addEventListener("click", click, options);
    window.addEventListener(
        "scroll",
        () => {
            cancelCheck();
            depth();
        },
        { ...options, capture: false, passive: true }
    );
    window.addEventListener(
        "error",
        (event) => {
            if (event instanceof ErrorEvent) error("runtime");
        },
        options
    );
    window.addEventListener(
        "unhandledrejection",
        () => error("promise"),
        options
    );
    document.addEventListener(
        "input",
        (event) => {
            if (
                !started &&
                event.target instanceof Element &&
                event.target.closest('form[aria-labelledby="contact-title"]')
            ) {
                started = true;
                send("contact_started");
            }
        },
        options
    );
    function finish() {
        if (finished) return;
        finished = true;
        visibility();
        cancelCheck();
        if (started && !pending) send("contact_abandoned");
        send("page_exited", String(Math.round(elapsed / 1000)));
    }
    window.addEventListener("pagehide", finish, options);
    window.addEventListener(
        "pageshow",
        (event) => {
            if (event.persisted) {
                finished = false;
                elapsed = 0;
                visibleSince = document.hidden ? null : performance.now();
                send("page_restored");
            }
        },
        options
    );
    return {
        action(name: string) {
            if (name === "contact_attempted") pending = true;
            if (name === "contact_failed" || name === "contact_submitted")
                pending = false;
            if (name === "contact_submitted") started = false;
        },
        stop() {
            listeners.abort();
            finish();
        },
    };
}
