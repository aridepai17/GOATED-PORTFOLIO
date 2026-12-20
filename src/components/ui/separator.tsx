"use client";

import { Separator as BaseSeparator } from "@base-ui/react/separator";

import { cn } from "@/lib/utils";

type SeparatorProps = Omit<BaseSeparator.Props, "className"> & {
    className?: string;
};

export function Separator({
    orientation = "horizontal",
    className,
    ...props
}: SeparatorProps) {
    return (
        <BaseSeparator
            {...props}
            data-slot="separator"
            orientation={orientation}
            className={cn(
                "bg-border shrink-0",
                orientation === "vertical"
                    ? "w-px self-stretch"
                    : "h-px w-full",
                className
            )}
        />
    );
}
