import { Archivo, Caveat, Instrument_Serif } from "next/font/google";

export const archivo = Archivo({
    subsets: ["latin"],
    variable: "--font-archivo",
});

export const instrumentSerif = Instrument_Serif({
    subsets: ["latin"],
    weight: "400",
    style: ["normal", "italic"],
    variable: "--font-instrument",
});

export const caveat = Caveat({
    subsets: ["latin"],
    weight: "400",
    variable: "--font-caveat",
    preload: false,
});
