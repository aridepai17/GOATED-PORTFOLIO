import { type ReactNode, Suspense } from "react";

import "@/app/globals.css";
import { CustomCursor } from "@/components/common/CustomCursor";
import { Navbar } from "@/components/common/Navbar";
import { NavigationProgress } from "@/components/common/NavigationProgress";
import { archivo, caveat, instrumentSerif } from "@/config/font";
import { AppProviders } from "@/providers/AppProviders";

const fonts = [archivo.variable, instrumentSerif.variable, caveat.variable];

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html
            lang="en"
            className={[
                ...fonts,
                "scroll-pb-[calc(7rem+env(safe-area-inset-bottom))]",
            ].join(" ")}
            suppressHydrationWarning
        >
            <body className="pb-[calc(7rem+env(safe-area-inset-bottom))] font-sans antialiased">
                <AppProviders>
                    <Suspense fallback={null}>
                        <NavigationProgress />
                    </Suspense>
                    {children}
                    <CustomCursor />
                    <Navbar />
                </AppProviders>
            </body>
        </html>
    );
}
