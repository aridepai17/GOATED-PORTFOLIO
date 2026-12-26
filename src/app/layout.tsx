import { type ReactNode, Suspense } from "react";

import "@/app/globals.css";
import { VercelAnalytics } from "@/components/analytics/VercelAnalytics";
import { CustomCursor } from "@/components/common/CustomCursor";
import { Footer } from "@/components/common/Footer";
import { Navbar } from "@/components/common/Navbar";
import { NavigationProgress } from "@/components/common/NavigationProgress";
import { Quote } from "@/components/common/Quote";
import { archivo, caveat, instrumentSerif } from "@/config/font";
import { AppProviders } from "@/providers/AppProviders";

const fonts = [archivo.variable, instrumentSerif.variable, caveat.variable];

export default function RootLayout({ children }: { children: ReactNode }) {
    const production =
        process.env.NODE_ENV === "production" &&
        process.env.VERCEL_ENV === "production";
    const web = production && process.env.ENABLE_WEB_ANALYTICS === "true";
    const posthog = production && process.env.ENABLE_POSTHOG === "true";
    const speed = production && process.env.ENABLE_SPEED_INSIGHTS === "true";

    return (
        <html
            lang="en"
            className={[
                ...fonts,
                "scroll-pb-[calc(7rem+env(safe-area-inset-bottom))]",
            ].join(" ")}
            suppressHydrationWarning
        >
            <body className="font-sans antialiased">
                <AppProviders>
                    <a
                        href="#main-navigation"
                        className="bg-background text-foreground fixed top-4 left-4 z-[10000] -translate-y-[200%] focus:translate-y-0 focus:rounded-lg focus:px-4 focus:py-3 focus:shadow-lg"
                    >
                        Skip to navigation
                    </a>
                    <Suspense fallback={null}>
                        <NavigationProgress />
                    </Suspense>
                    {children}
                    <Quote />
                    <Footer />
                    <CustomCursor />
                    <Navbar />
                    {(web || speed || posthog) && (
                        <Suspense fallback={null}>
                            <VercelAnalytics
                                web={web}
                                speed={speed}
                                posthog={posthog}
                            />
                        </Suspense>
                    )}
                </AppProviders>
            </body>
        </html>
    );
}
