"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";

import { cn } from "@/lib/utils";

export const Tooltip = BaseTooltip.Root;
export const TooltipTrigger = BaseTooltip.Trigger;

export function TooltipProvider({
    delay = 0,
    ...props
}: BaseTooltip.Provider.Props) {
    return <BaseTooltip.Provider {...props} delay={delay} />;
}

type ContentProps = Omit<BaseTooltip.Popup.Props, "className"> &
    Pick<
        BaseTooltip.Positioner.Props,
        "side" | "sideOffset" | "align" | "alignOffset"
    > & {
        className?: string;
    };

export function TooltipContent({
    side = "top",
    sideOffset = 4,
    align = "center",
    alignOffset = 0,
    children,
    className,
    ...props
}: ContentProps) {
    return (
        <BaseTooltip.Portal>
            <BaseTooltip.Positioner
                className="isolate z-50"
                side={side}
                sideOffset={sideOffset}
                align={align}
                alignOffset={alignOffset}
            >
                <BaseTooltip.Popup
                    {...props}
                    data-slot="tooltip-content"
                    role="tooltip"
                    className={cn(
                        "bg-foreground text-background max-w-xs rounded-md px-3 py-1.5 text-xs",
                        "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95",
                        "data-closed:animate-out data-closed:fade-out-0 motion-reduce:animate-none",
                        className
                    )}
                >
                    {children}

                    <BaseTooltip.Arrow className="bg-foreground size-2 rotate-45 data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1 data-[side=top]:-bottom-1" />
                </BaseTooltip.Popup>
            </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
    );
}
