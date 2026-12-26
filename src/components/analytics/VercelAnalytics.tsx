"use client";

import { useSyncExternalStore } from "react";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { PostHogPageviews } from "./PostHogPageviews";

function subscribe() {
    // Browser privacy preferences are read again on the next page load.
    return () => {};
}

function allowsMeasurement() {
    const browser = navigator as Navigator & { globalPrivacyControl?: boolean };
    return browser.globalPrivacyControl !== true && browser.doNotTrack !== "1";
}

function cleanUrl<T extends { url: string }>(event: T) {
    return { ...event, url: event.url.split(/[?#]/, 1)[0] };
}

export function VercelAnalytics({
    web,
    speed,
    posthog,
}: {
    web: boolean;
    speed: boolean;
    posthog: boolean;
}) {
    const allowed = useSyncExternalStore(
        subscribe,
        allowsMeasurement,
        () => false
    );
    if (!allowed) return null;

    return (
        <>
            {posthog && <PostHogPageviews />}
            {web && <Analytics beforeSend={cleanUrl} />}
            {speed && <SpeedInsights beforeSend={cleanUrl} />}
        </>
    );
}
