"use client";

import { Volume2, VolumeX } from "lucide-react";

import { useSound } from "@/context/SoundContext";

export function SoundButton() {
    const { soundEnabled, setSoundEnabled } = useSound();
    const Icon = soundEnabled ? Volume2 : VolumeX;

    return (
        <button
            type="button"
            aria-label="Interface sounds"
            aria-pressed={soundEnabled}
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-neutral-600 shadow-md ring ring-neutral-700 hover:text-black motion-safe:transition motion-safe:hover:scale-110 sm:size-8 dark:bg-black dark:text-neutral-300 dark:hover:text-white"
        >
            <Icon aria-hidden="true" className="size-4" />
        </button>
    );
}
