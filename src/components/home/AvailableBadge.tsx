import { heroConfig } from "@/config/hero";

export function AvailableBadge() {
    if (!heroConfig.availability) return null;

    return (
        <div className="mx-auto mt-5 flex w-fit max-w-full items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-center font-semibold wrap-anywhere ring ring-neutral-400 md:mx-0 md:ml-auto md:max-w-1/2 dark:bg-neutral-900 dark:ring-neutral-700">
            <span
                aria-hidden="true"
                className="relative size-2 shrink-0 rounded-full bg-emerald-500"
            >
                <span className="absolute inset-0 rounded-full bg-emerald-500 opacity-75 motion-safe:animate-ping" />
            </span>
            {heroConfig.availability}
        </div>
    );
}
