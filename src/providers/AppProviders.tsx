"use client";

import type { ReactNode } from "react";

import { SoundProvider } from "@/context/SoundContext";
import { ThemeProvider } from "@/providers/ThemeProvider";

export function AppProviders({ children }: { children: ReactNode }) {
    return (
        <ThemeProvider>
            <SoundProvider>{children}</SoundProvider>
        </ThemeProvider>
    );
}
