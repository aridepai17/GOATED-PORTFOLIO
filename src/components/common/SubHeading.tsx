import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

export function SubHeading({
    className,
    ...props
}: ComponentPropsWithoutRef<"p">) {
    return (
        <p
            {...props}
            className={cn("text-muted-foreground mt-2 text-base", className)}
        />
    );
}
