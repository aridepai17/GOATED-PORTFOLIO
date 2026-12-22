"use client";

import { useSyncExternalStore } from "react";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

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
}: {
    web: boolean;
    speed: boolean;
}) {
    const allowed = useSyncExternalStore(
        subscribe,
        allowsMeasurement,
        () => false
    );
    if (!allowed) return null;

    return (
        <>
            {web && <Analytics beforeSend={cleanUrl} />}
            {speed && <SpeedInsights beforeSend={cleanUrl} />}
        </>
    );
}
