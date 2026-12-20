"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
    [
        "inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent",
        "text-sm font-medium whitespace-nowrap select-none transition-colors",
        "disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    ],
    {
        variants: {
            variant: {
                default:
                    "bg-primary text-primary-foreground hover:bg-primary/80",
                outline:
                    "border-border bg-background hover:bg-muted dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
                secondary:
                    "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                ghost: "hover:bg-muted hover:text-foreground",
                destructive:
                    "bg-destructive/10 text-destructive hover:bg-destructive/20",
                link: "text-primary underline-offset-4 hover:underline",
            },
            size: {
                default: "h-8 gap-1.5 px-2.5",
                xs: "h-6 gap-1 rounded-md px-2 text-xs",
                sm: "h-7 gap-1 rounded-md px-2.5 text-[0.8rem]",
                lg: "h-9 gap-1.5 px-2.5",
                icon: "size-8",
                "icon-xs": "size-6 rounded-md",
                "icon-sm": "size-7 rounded-md",
                "icon-lg": "size-9",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

type ButtonProps = Omit<BaseButton.Props, "className"> &
    VariantProps<typeof buttonVariants> & {
        className?: string;
    };

export function Button({ variant, size, className, ...props }: ButtonProps) {
    return (
        <BaseButton
            {...props}
            data-slot="button"
            className={cn(buttonVariants({ variant, size }), className)}
        />
    );
}
