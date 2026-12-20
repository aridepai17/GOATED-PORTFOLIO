import { cn } from "@/lib/utils";
import type { ContainerProps } from "@/types/common";

export function Container({ className, ...props }: ContainerProps) {
    return (
        <div {...props} className={cn("mx-auto w-full max-w-3xl", className)} />
    );
}
