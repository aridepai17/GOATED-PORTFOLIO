"use client";

import { useSyncExternalStore } from "react";

function subscribe(refresh: () => void) {
    const timer = window.setInterval(refresh, 60_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
        window.clearInterval(timer);
        document.removeEventListener("visibilitychange", refresh);
    };
}

export function CurrentYear() {
    return useSyncExternalStore(
        subscribe,
        () => new Date().getFullYear(),
        () => null
    );
}
