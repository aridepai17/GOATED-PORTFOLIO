import type { ReactNode } from "react";

import "@/app/globals.css";
import { archivo, caveat, instrumentSerif } from "@/config/font";

const fonts = [archivo.variable, instrumentSerif.variable, caveat.variable];

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className={fonts.join(" ")}>
            <body className="font-sans antialiased">{children}</body>
        </html>
    );
}
