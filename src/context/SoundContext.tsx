"use client";

import {
    type ReactNode,
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

const sources = {
    click: "/assets/click.wav",
    glitch: "/assets/glitch.wav",
};

type Effect = keyof typeof sources;

type SoundSettings = {
    soundEnabled: boolean;
    setSoundEnabled: (enabled: boolean) => void;
    playSound: (effect: Effect) => void;
};

const SoundContext = createContext<SoundSettings | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
    const [soundEnabled, setEnabled] = useState(false);
    const active = useRef<HTMLAudioElement | null>(null);

    const stop = useCallback(() => {
        active.current?.pause();
        active.current = null;
    }, []);

    useEffect(() => stop, [stop]);

    const play = useCallback(
        (effect: Effect) => {
            const src = sources[effect];
            if (!src) return;

            stop();

            const audio = new Audio(src);
            active.current = audio;

            if (effect === "click") audio.volume = 0.3;

            void audio.play().catch(() => {
                if (active.current === audio) active.current = null;
            });
        },
        [stop]
    );

    const value = useMemo<SoundSettings>(
        () => ({
            soundEnabled,

            setSoundEnabled(enabled) {
                if (!enabled) stop();
                else if (!soundEnabled) play("click");

                setEnabled(enabled);
            },

            playSound(effect) {
                if (soundEnabled) play(effect);
            },
        }),
        [soundEnabled, play, stop]
    );

    return (
        <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
    );
}

export function useSound() {
    const settings = useContext(SoundContext);

    if (!settings) throw new Error("useSound requires a SoundProvider");

    return settings;
}
