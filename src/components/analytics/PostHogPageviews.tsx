"use client";

import { useEffect } from "react";

import { usePathname } from "next/navigation";

import { context, watch } from "./engagement";
import { actions, details, listen } from "./events";

const token = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim();
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
const hosts = new Set(["https://eu.i.posthog.com", "https://us.i.posthog.com"]);

// Never report arbitrary paths from unknown or malformed URLs.
const publicPath =
    /^\/(?:contact|resume|work|books|movies|designs|side-quests|(?:blog|projects)(?:\/[a-z0-9-]+)?)?$/;

async function initialize(key: string, apiHost: string) {
    const { default: client } =
        await import("posthog-js/dist/module.slim.no-external");
    client.init(key, {
        api_host: apiHost,
        cookieless_mode: "always",
        person_profiles: "never",
        autocapture: false,
        capture_pageview: false,
        capture_pageleave: false,
        capture_performance: false,
        capture_heatmaps: false,
        capture_exceptions: false,
        disable_session_recording: true,
        disable_surveys: true,
        advanced_disable_flags: true,
        disable_external_dependency_loading: true,
        request_batching: false,
        before_send(event) {
            if (
                event.event !== "$pageview" &&
                !actions.some((name) => name === event.event)
            )
                return null;
            // The SDK can enrich pageviews with full URLs and campaign data.
            // Only forward the fields needed for anonymous navigation reports.
            const p = event.properties;
            const path = p.route_path ?? location.pathname;
            if (typeof path !== "string" || !publicPath.test(path)) return null;
            return {
                uuid: event.uuid,
                event: event.event,
                timestamp: event.timestamp,
                properties: {
                    ...details(event.event, p.action_detail),
                    token: p.token,
                    distinct_id: p.distinct_id,
                    $cookieless_mode: p.$cookieless_mode,
                    $raw_user_agent: p.$raw_user_agent,
                    $timezone: p.$timezone,
                    $cookieless_extra: p.$cookieless_extra,
                    $process_person_profile: false,
                    $lib: p.$lib,
                    $lib_version: p.$lib_version,
                    $browser: p.$browser,
                    $device_type: p.$device_type,
                    $os: p.$os,
                    $browser_version: p.$browser_version,
                    $os_version: p.$os_version,
                    ...(event.event === "$pageview" ? context() : {}),
                    $host: location.host,
                    $pathname: path,
                    $current_url: location.origin + path,
                    $referring_domain: p.$referring_domain,
                },
            };
        },
    });
    return client;
}

let pending: ReturnType<typeof initialize> | undefined;

export function PostHogPageviews() {
    const pathname = usePathname();
    useEffect(() => {
        if (
            !token?.startsWith("phc_") ||
            !host ||
            !hosts.has(host) ||
            !publicPath.test(pathname)
        )
            return;
        let active = true;
        pending ??= initialize(token, host).catch((error) => {
            pending = undefined;
            throw error;
        });
        let cleanup: (() => void) | undefined;
        void pending
            .then((client) => {
                if (!active || pathname !== location.pathname) return;
                const monitor = watch((name, detail) => {
                    try {
                        client.capture(
                            name,
                            { action_detail: detail, route_path: pathname },
                            { transport: "sendBeacon" }
                        );
                    } catch {
                        /* Measurement is optional. */
                    }
                });
                const stop = listen((name, detail) => {
                    if (pathname !== location.pathname) return;
                    monitor.action(name);
                    try {
                        client.capture(name, {
                            action_detail: detail,
                            route_path: pathname,
                        });
                    } catch {
                        /* Keep the original interaction working. */
                    }
                });
                cleanup = () => {
                    stop();
                    monitor.stop();
                };
                client.capture("$pageview");
                if (pathname === "/resume") client.capture("resume_viewed");
                if (pathname === "/contact") client.capture("contact_opened");
                if (
                    pathname.startsWith("/projects/") &&
                    document
                        .querySelector("main[data-project]")
                        ?.getAttribute("data-project") ===
                        pathname.split("/")[2]
                )
                    client.capture("project_viewed", {
                        action_detail: pathname.split("/")[2],
                    });
            })
            .catch(() => {
                // Analytics is optional. A later navigation can retry a failed import.
            });
        return () => {
            active = false;
            cleanup?.();
        };
    }, [pathname]);
    return null;
}
