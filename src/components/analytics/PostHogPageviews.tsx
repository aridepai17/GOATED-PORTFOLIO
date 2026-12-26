"use client";

import { useEffect } from "react";

import { usePathname } from "next/navigation";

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
            if (event.event !== "$pageview") return null;
            // The SDK can enrich pageviews with full URLs and campaign data.
            // Only forward the fields needed for anonymous navigation reports.
            const p = event.properties;
            return {
                uuid: event.uuid,
                event: event.event,
                timestamp: event.timestamp,
                properties: {
                    token: p.token,
                    distinct_id: p.distinct_id,
                    $cookieless_mode: p.$cookieless_mode,
                    $process_person_profile: false,
                    $lib: p.$lib,
                    $lib_version: p.$lib_version,
                    $browser: p.$browser,
                    $device_type: p.$device_type,
                    $os: p.$os,
                    $host: location.host,
                    $pathname: location.pathname,
                    $current_url: location.origin + location.pathname,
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
        void pending
            .then((client) => {
                if (active && pathname === location.pathname)
                    client.capture("$pageview");
            })
            .catch(() => {
                // Analytics is optional. A later navigation can retry a failed import.
            });
        return () => {
            active = false;
        };
    }, [pathname]);
    return null;
}
