import type { ReactNode } from "react";

import "@/app/globals.css";
import { ThemeToggleButton } from "@/components/common/ThemeToggle";
import { archivo, caveat, instrumentSerif } from "@/config/font";
import { AppProviders } from "@/providers/AppProviders";

const fonts = [archivo.variable, instrumentSerif.variable, caveat.variable];

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className={fonts.join(" ")} suppressHydrationWarning>
            <body className="font-sans antialiased">
                <AppProviders>
                    {children}

                    <div className="bg-card ring-border fixed bottom-4 left-1/2 size-10 -translate-x-1/2 rounded-2xl shadow-sm ring-1">
                        <ThemeToggleButton />
                    </div>
                </AppProviders>
            </body>
        </html>
    );
}
