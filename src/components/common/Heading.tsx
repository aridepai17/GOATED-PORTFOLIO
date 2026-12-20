import { cn } from "@/lib/utils";
import type { HeadingProps } from "@/types/common";

const sizes = {
    h1: "text-4xl sm:text-6xl",
    h2: "text-3xl sm:text-4xl",
    h3: "text-2xl sm:text-3xl",
    h4: "text-xl sm:text-2xl",
};

export function Heading({
    as: Tag,
    Icon,
    children,
    className,
    ...props
}: HeadingProps) {
    return (
        <Tag
            {...props}
            className={cn(
                "mt-7 font-serif font-semibold italic",
                sizes[Tag],
                Icon && "flex items-center gap-2",
                className
            )}
        >
            {Icon}
            {children}
        </Tag>
    );
}
