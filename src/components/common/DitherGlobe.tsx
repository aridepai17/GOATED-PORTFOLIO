"use client";

import { useEffect, useRef } from "react";

const tau = Math.PI * 2;
const columns = 2048;
const rows = columns / 2;
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const colors: [number, number, number][] = [
    [10, 30, 67], // 0: deep shadow ocean
    [19, 54, 103], // 1: dark ocean
    [28, 81, 151], // 2: mid ocean
    [35, 112, 190], // 3: lit ocean / land shadow
    [79, 158, 221], // 4: land base
    [128, 196, 242], // 5: bright land / coastline
    [169, 220, 249], // 6: rim highlight
    [246, 251, 255], // 7: peak highlight / sparse cloud
];

const palette32 = new Uint32Array(
    colors.map(([r, g, b]) => (255 << 24) | (b << 16) | (g << 8) | r)
);

const SATELLITE_CYCLE_MS = 50000; // 25s each way

let cachedLand: Uint8Array | null = null;
let cachedCoast: Uint8Array | null = null;
let landPromise: Promise<{
    land: Uint8Array;
    coast: Uint8Array;
} | null> | null = null;

// Rasterize Natural Earth polygons accurately with moveTo on every ring and evenodd holes.
function rasterizeLand(polygons: number[][][][]) {
    const map = document.createElement("canvas");
    map.width = columns;
    map.height = rows;
    const pen = map.getContext("2d", { willReadFrequently: true });
    if (!pen) return null;

    pen.fillStyle = "#fff";
    for (const polygon of polygons) {
        pen.beginPath();
        for (const ring of polygon) {
            if (ring.length === 0) continue;
            for (let i = 0; i < ring.length; i++) {
                const [lon, lat] = ring[i];
                const x = ((lon + 180) * columns) / 360;
                const y = ((90 - lat) * rows) / 180;
                if (i === 0) pen.moveTo(x, y);
                else pen.lineTo(x, y);
            }
            pen.closePath();
        }
        pen.fill("evenodd");
    }

    const rgba = pen.getImageData(0, 0, columns, rows).data;
    const land = new Uint8Array(columns * rows);
    for (let i = 0; i < land.length; i++) {
        land[i] = rgba[i * 4 + 3] > 127 ? 1 : 0;
    }
    return land;
}

// 8-neighbor coastline mask keeps thin peninsulas, straits, and island chains connected.
function buildCoastMask(land: Uint8Array) {
    const coast = new Uint8Array(columns * rows);
    const isLand = (x: number, y: number) => {
        if (y < 0 || y >= rows) return false;
        const wrapped = ((x % columns) + columns) % columns;
        return land[y * columns + wrapped] === 1;
    };

    for (let j = 0; j < rows; j++) {
        for (let i = 0; i < columns; i++) {
            const idx = j * columns + i;
            if (land[idx] === 0) continue;
            if (
                !isLand(i - 1, j) ||
                !isLand(i + 1, j) ||
                !isLand(i, j - 1) ||
                !isLand(i, j + 1) ||
                !isLand(i - 1, j - 1) ||
                !isLand(i + 1, j - 1) ||
                !isLand(i - 1, j + 1) ||
                !isLand(i + 1, j + 1)
            ) {
                coast[idx] = 1;
            }
        }
    }
    return coast;
}

function loadTextures() {
    if (cachedLand && cachedCoast) {
        return Promise.resolve({ land: cachedLand, coast: cachedCoast });
    }
    if (!landPromise) {
        landPromise = import("@/lib/ditherEarth.json")
            .then(({ default: polygons }) => {
                const land = rasterizeLand(polygons);
                if (!land) return null;
                const coast = buildCoastMask(land);
                cachedLand = land;
                cachedCoast = coast;
                return { land, coast };
            })
            .catch(() => null);
    }
    return landPromise;
}

function snap4(value: number) {
    return Math.max(4, Math.floor(value / 4) * 4);
}

function easeInOutCubic(t: number) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeInOutCubicDerivative(t: number) {
    return t < 0.5 ? 12 * t * t : 12 * Math.pow(1 - t, 2);
}

function project(width: number, height: number) {
    const surface = document.createElement("canvas");
    surface.width = width;
    surface.height = height;
    const brush = surface.getContext("2d");
    if (!brush) return;

    const pixels = brush.createImageData(width, height);
    const buf32 = new Uint32Array(pixels.data.buffer);

    const samples: {
        idx: number;
        row: number;
        u: number;
        light: number;
        rim: number;
        cloud: boolean;
    }[] = [];

    // Crop the sides on phones so the horizon keeps its desktop height.
    const span = Math.max(width, height * 4);
    const radius = span * 0.68;
    const center =
        height + Math.sqrt(Math.max(0, radius * radius - (span * span) / 4));

    for (let j = 0; j < height; j++) {
        const y = (center - j - 0.5) / radius;
        for (let i = 0; i < width; i++) {
            const x = (i + 0.5 - width / 2) / radius;
            const depth = 1 - x * x - y * y;
            if (depth <= 0) continue;

            const z = Math.sqrt(depth);
            // Tilted forward orthographic sphere projection matching the horizon angle
            const longitude = Math.atan2(x, 0.75 * y + 0.66 * z);
            const latitude = Math.asin(
                Math.max(-1, Math.min(1, 0.66 * y - 0.75 * z))
            );

            const u =
                ((Math.floor(columns * (0.5 + longitude / tau)) % columns) +
                    columns) %
                columns;
            const row =
                Math.min(
                    rows - 1,
                    Math.max(0, Math.floor(rows * (0.5 - latitude / Math.PI)))
                ) * columns;

            const threshold = bayer[(j & 3) * 4 + (i & 3)] / 16;
            const rim = Math.pow(1 - z, 3.0) * 2.0;
            const light = 1.2 + 2.15 * y - 1.95 * z - x + rim + threshold * 1.4;

            // Keep clouds sparse so the exact continents from ditherEarth.json stay crisp
            const swirl = Math.sin(
                latitude * 47 + 3 * Math.sin(longitude * 7 + latitude * 12)
            );
            const cloud =
                swirl + Math.cos(13 * longitude - 18 * latitude) >
                1.65 + threshold * 0.5;

            samples.push({
                idx: j * width + i,
                row,
                u,
                light,
                rim,
                cloud,
            });
        }
    }

    let last = -1;
    return (
        ctx: CanvasRenderingContext2D,
        land: Uint8Array,
        coast: Uint8Array,
        time: number
    ) => {
        const shift = Math.floor((time * 0.000018 * columns) / tau) % columns;
        if (last === shift) return;
        last = shift;

        buf32.fill(0);

        for (const { idx, row, u, light, rim, cloud } of samples) {
            const texIdx = row + ((u + shift) % columns);
            const solid = land[texIdx] === 1;
            const shoreline = solid && coast[texIdx] === 1;

            const shade = Math.floor(
                light +
                    (solid ? 2.4 : 0) +
                    (shoreline ? 0.95 : 0) +
                    (cloud ? 2.5 : 0) +
                    (rim > 1.35 ? 0.45 : 0)
            );

            buf32[idx] =
                palette32[Math.max(0, Math.min(palette32.length - 1, shade))];
        }

        brush.putImageData(pixels, 0, 0);
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.drawImage(surface, 0, 0, ctx.canvas.width, ctx.canvas.height);
    };
}

export function DitherGlobe() {
    const canvas = useRef<HTMLCanvasElement>(null);
    const satellite = useRef<SVGSVGElement>(null);

    useEffect(() => {
        const node = canvas.current;
        const icon = satellite.current;
        const ctx = node?.getContext("2d");
        if (!node || !ctx || !icon) return;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

        let visible = false;
        let disposed = false;
        let globeFrame = 0;
        let satFrame = 0;
        let elapsed = 0;
        let satElapsed = 0;
        let previous = 0;
        let satPrevious = 0;
        let lastW = 0;
        let lastH = 0;
        let land: Uint8Array | null = cachedLand;
        let coast: Uint8Array | null = cachedCoast;
        let render: ReturnType<typeof project>;

        function positionSatellite(time: number, reduced: boolean) {
            const width = node!.clientWidth;
            const height = node!.clientHeight;
            if (width <= 0 || height <= 0) return;

            const padX = Math.min(56, Math.max(28, width * 0.08));
            const usableW = Math.max(0, width - padX * 2);

            if (reduced) {
                const x = padX + usableW * 0.78;
                const y = height * 0.22;
                icon!.style.willChange = "auto";
                icon!.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(-4deg)`;
                icon!.style.opacity = "1";
                return;
            }

            const cycle = (time % SATELLITE_CYCLE_MS) / SATELLITE_CYCLE_MS;
            const goingRight = cycle < 0.5;
            const rawT = goingRight ? cycle * 2 : (1 - cycle) * 2;
            const easedT = easeInOutCubic(rawT);
            const speed = easeInOutCubicDerivative(rawT);
            const signedSpeed = (goingRight ? 1 : -1) * speed;

            const x = padX + easedT * usableW;
            const arch = Math.sin(easedT * Math.PI);
            const stationKeeping = Math.sin(time * 0.0022) * 2.5;
            const y = height * (0.31 - arch * 0.16) + stationKeeping;
            const bank = Math.max(
                -10,
                Math.min(10, signedSpeed * 2.5 - arch * 3)
            );

            icon!.style.willChange = "transform";
            icon!.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${bank}deg)`;
            icon!.style.opacity = "1";
        }

        function tickSatellite(now: number) {
            if (disposed || !visible || document.hidden || motion.matches) {
                satFrame = 0;
                satPrevious = 0;
                return;
            }
            if (satPrevious === 0) satPrevious = now;
            satElapsed += Math.min(now - satPrevious, 100);
            satPrevious = now;
            positionSatellite(satElapsed, false);
            satFrame = requestAnimationFrame(tickSatellite);
        }

        function drawGlobe() {
            if (!land || !coast || !render) return;
            render(ctx!, land, coast, elapsed);
            if (!node!.hasAttribute("data-ready")) {
                node!.dataset.ready = "";
                node!.style.opacity = "1";
            }
        }

        function tickGlobe(now: number) {
            if (previous === 0) previous = now;
            const delta = now - previous;
            if (delta >= 1000 / 30) {
                elapsed += Math.min(delta, 100);
                previous = now;
                drawGlobe();
            }
            globeFrame = requestAnimationFrame(tickGlobe);
        }

        function sync() {
            cancelAnimationFrame(globeFrame);
            cancelAnimationFrame(satFrame);
            globeFrame = 0;
            satFrame = 0;
            previous = 0;
            satPrevious = 0;

            if (disposed || !visible || document.hidden) return;

            resize();
            positionSatellite(satElapsed, motion.matches);

            if (!land || !coast) {
                void loadTextures().then((loaded) => {
                    if (disposed || !loaded) return;
                    land = loaded.land;
                    coast = loaded.coast;
                    sync();
                });
            }
            if (land && coast && render) {
                drawGlobe();
                if (!motion.matches) {
                    globeFrame = requestAnimationFrame(tickGlobe);
                }
            }
            if (!motion.matches) {
                satFrame = requestAnimationFrame(tickSatellite);
            }
        }

        function resize() {
            const rect = node!.getBoundingClientRect();
            if (
                Math.abs(rect.width - lastW) < 2 &&
                Math.abs(rect.height - lastH) < 2
            ) {
                return;
            }
            lastW = rect.width;
            lastH = rect.height;
            const ratio = Math.min(window.devicePixelRatio || 1, 2);
            node!.width = Math.round(rect.width * ratio);
            node!.height = Math.round(rect.height * ratio);
            render =
                rect.width >= 4 && rect.height >= 4
                    ? project(snap4(rect.width / 2), snap4(rect.height / 2))
                    : undefined;
        }

        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
        });
        const size = new ResizeObserver(sync);
        observer.observe(node);
        size.observe(node);
        document.addEventListener("visibilitychange", sync);
        motion.addEventListener("change", sync);
        return () => {
            disposed = true;
            cancelAnimationFrame(globeFrame);
            cancelAnimationFrame(satFrame);
            observer.disconnect();
            size.disconnect();
            document.removeEventListener("visibilitychange", sync);
            motion.removeEventListener("change", sync);
        };
    }, []);

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none relative mx-auto aspect-[4/1] min-h-[calc(12rem+env(safe-area-inset-bottom))] w-full max-w-5xl overflow-hidden md:min-h-[calc(13rem+env(safe-area-inset-bottom))] dark:brightness-90"
        >
            <canvas
                ref={canvas}
                className="peer absolute inset-0 size-full opacity-0"
            />
            <svg
                className="absolute inset-0 size-full peer-data-[ready]:hidden"
                viewBox="0 0 100 25"
                preserveAspectRatio="xMidYMin slice"
            >
                <ellipse
                    cx="50"
                    cy="71"
                    rx="68"
                    ry="68"
                    fill="#133667"
                    stroke="#2370be"
                />
            </svg>
            <svg
                ref={satellite}
                className="absolute top-0 left-0 w-11 opacity-100 drop-shadow-[0_0_6px_rgba(128,196,242,0.45)] sm:w-14"
                viewBox="0 0 40 20"
                shapeRendering="crispEdges"
            >
                <path fill="#0a1e43" d="M0 5h13v4h14V5h13v11H27v-4H13v4H0z" />
                <path fill="#1c5197" d="M1 6h11v9H1zm27 0h11v9H29z" />
                <path
                    fill="#4f9edd"
                    d="M2 7h3v7H2zm4 0h3v7H6zm4 0h1v7h-1zm20 0h3v7h-3zm4 0h3v7h-3zm4 0h1v7h-1z"
                />
                <path
                    fill="#a8dcf9"
                    d="M2 7h3v1H2zm4 0h3v1H6zm30 0h3v1h-3zm-4 0h3v1h-3z"
                />
                <path fill="#7fa2c9" d="M13 9h2v3h-2zm12 0h2v3h-2z" />
                <path
                    fill="#133667"
                    stroke="#80c4f2"
                    strokeWidth="0.75"
                    d="M15 4h10v12H15z"
                />
                <path fill="#2370be" d="M16 5h8v3h-8z" />
                <path fill="#f6fbff" d="M17 6h6v2h-6z" />
                <path fill="#0a1e43" d="M16 10h8v5h-8z" />
                <path
                    fill="#4f9edd"
                    d="M17 11h2v3h-2zm3 0h3v1h-3zm0 2h2v1h-2z"
                />
                <path fill="#a8dcf9" d="M19 1h2v3h-2z" />
                <path fill="#f6fbff" d="M17 0h6v1h-6z" />
                <rect x="23" y="4" width="2" height="2" fill="#7dd3fc" />
            </svg>
        </div>
    );
}
