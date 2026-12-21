import { isIP } from "node:net";
import "server-only";

// One atomic rolling window per normalized IP. Redis supplies the clock.
const script = `
local t = redis.call("TIME")
local now = tonumber(t[1]) * 1000 + math.floor(tonumber(t[2]) / 1000)
local key = KEYS[1]
local first = redis.call("LINDEX", key, 0)
while first and tonumber(first) <= now - 60000 do
    redis.call("LPOP", key)
    first = redis.call("LINDEX", key, 0)
end
if redis.call("LLEN", key) >= 5 then
    return math.ceil((tonumber(first) + 60000 - now) / 1000)
end
redis.call("RPUSH", key, now)
redis.call("PEXPIRE", key, 60000)
return 0
`;

function settings() {
    const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
    const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
    const header =
        process.env.VERCEL === "1"
            ? "x-vercel-forwarded-for"
            : process.env.CONTACT_TRUSTED_IP_HEADER?.trim();
    if (!url || !token || !header || !/^[a-z0-9-]+$/i.test(header)) return null;
    if (!/^https:\/\/[a-z0-9-]+\.upstash\.io\/?$/i.test(url)) return null;
    return { url, token, header };
}

export function hasContactLimit() {
    return process.env.NODE_ENV === "development" || Boolean(settings());
}

let developmentAttempts: number[] = [];

export async function contactLimit(request: Request): Promise<number | null> {
    if (process.env.NODE_ENV === "development") {
        const now = Date.now();
        developmentAttempts = developmentAttempts.filter(
            (time) => time > now - 60000
        );
        if (developmentAttempts.length >= 5)
            return Math.ceil((developmentAttempts[0] + 60000 - now) / 1000);
        developmentAttempts.push(now);
        return 0;
    }
    const config = settings();
    if (!config) return null;
    const ip = request.headers.get(config.header)?.trim();
    if (!ip || ip.includes("%") || !isIP(ip)) return null;
    const address = isIP(ip) === 6 ? new URL(`http://[${ip}]/`).hostname : ip;
    try {
        const response = await fetch(config.url, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${config.token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify([
                "EVAL",
                script,
                "1",
                `portfolio:contact:v1:${address}`,
            ]),
            signal: AbortSignal.timeout(3000),
            cache: "no-store",
            redirect: "error",
        });
        if (!response.ok) return null;
        const { result, error } = await response.json();
        return !error && Number.isInteger(result) && result >= 0 && result <= 60
            ? result
            : null;
    } catch {
        return null;
    }
}
