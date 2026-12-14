import { createHash, randomUUID } from "node:crypto";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const recent = new Map<string, number[]>();

function localLimit(key: string) {
  const now = Date.now();
  const cutoff = now - WINDOW_MS;
  const times = (recent.get(key) ?? []).filter((time) => time > cutoff);
  if (times.length >= MAX_PER_WINDOW) return true;
  if (recent.size >= 5000 && !recent.has(key)) {
    for (const [id, entries] of recent) {
      if (entries[entries.length - 1] <= cutoff) recent.delete(id);
    }
    if (recent.size >= 5000) return true;
  }
  recent.set(key, [...times, now]);
  return false;
}

// Count and reserve a slot atomically across instances, using the Redis clock.
const reserve = `
local clock = redis.call("TIME")
local now = clock[1] * 1000 + math.floor(clock[2] / 1000)
redis.call("ZREMRANGEBYSCORE", KEYS[1], "-inf", now - tonumber(ARGV[1]))
if redis.call("ZCARD", KEYS[1]) >= tonumber(ARGV[2]) then return 1 end
redis.call("ZADD", KEYS[1], now, ARGV[3])
redis.call("PEXPIRE", KEYS[1], ARGV[1])
return 0
`;

export async function isContactLimited(ip: string) {
  const key =
    "portfolio:contact:" + createHash("sha256").update(ip).digest("hex");
  const upstash =
    process.env.UPSTASH_REDIS_REST_URL || process.env.UPSTASH_REDIS_REST_TOKEN;
  const url = upstash
    ? process.env.UPSTASH_REDIS_REST_URL
    : process.env.KV_REST_API_URL;
  const token = upstash
    ? process.env.UPSTASH_REDIS_REST_TOKEN
    : process.env.KV_REST_API_TOKEN;
  if (!url && !token) return localLimit(key);
  if (!url || !token) throw new Error("Incomplete Redis configuration");

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      "EVAL",
      reserve,
      1,
      key,
      WINDOW_MS,
      MAX_PER_WINDOW,
      randomUUID(),
    ]),
    cache: "no-store",
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error("Contact limit unavailable");
  const { result } = await response.json();
  if (result !== 0 && result !== 1)
    throw new Error("Invalid contact limit result");
  return result === 1;
}
