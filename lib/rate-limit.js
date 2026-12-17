// Shared request helpers for API routes: a small in-memory rate limiter and
// the key a route limits by. Plain JavaScript with no imports, so
// scripts/email-check.mjs can load it in plain Node.
//
// The limiter is a per-key sliding window: by default roughly 20 hits per
// 10 minutes per key. It lives in one server instance's memory, so it is a
// brake on scripted use, not an exact quota. It holds timestamps per key for
// the length of the window and forgets them after.

export const RATE_LIMIT = 20
export const RATE_WINDOW_MS = 10 * 60 * 1000
const MAX_KEYS = 10000

export function createRateLimiter({ limit = RATE_LIMIT, windowMs = RATE_WINDOW_MS } = {}) {
  const hits = new Map()

  function prune(now) {
    for (const [key, times] of hits) {
      const recent = times.filter((time) => now - time < windowMs)
      if (recent.length === 0) hits.delete(key)
      else hits.set(key, recent)
    }
  }

  // Returns { allowed, retryAfterSeconds }.
  return function take(key, now = Date.now()) {
    if (hits.size > MAX_KEYS) prune(now)
    const recent = (hits.get(key) || []).filter((time) => now - time < windowMs)
    if (recent.length >= limit) {
      hits.set(key, recent)
      return { allowed: false, retryAfterSeconds: Math.ceil((recent[0] + windowMs - now) / 1000) }
    }
    recent.push(now)
    hits.set(key, recent)
    return { allowed: true, retryAfterSeconds: 0 }
  }
}

// The caller's IP address as the edge reports it: the first entry of
// x-forwarded-for, else x-real-ip, else "unknown" (so every unknown caller
// shares one bucket).
export function clientKey(request) {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0].trim()
  return request.headers.get("x-real-ip") || "unknown"
}
