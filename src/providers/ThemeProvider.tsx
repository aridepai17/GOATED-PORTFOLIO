"use client";

import type { ReactNode } from "react";

import { ThemeProvider as Themes } from "next-themes";

export function ThemeProvider({ children }: { children: ReactNode }) {
    return (
        <Themes
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            {children}
        </Themes>
    );
}
