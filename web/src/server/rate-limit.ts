const globalState = globalThis as unknown as { __fsolutionRateLimits?: Map<string, number[]> }

const MAX_KEYS = 10000

/**
 * Sliding-window limiter held in memory. That is enough because SQLite already
 * means one server process; it resets when the process restarts.
 * Returns true when the call is allowed.
 */
export function allow(key: string, limit: number, windowMs: number, at = Date.now()) {
  const buckets = (globalState.__fsolutionRateLimits ??= new Map<string, number[]>())
  const recent = (buckets.get(key) ?? []).filter((time) => at - time < windowMs)
  const allowed = recent.length < limit
  if (allowed) recent.push(at)
  buckets.delete(key)
  buckets.set(key, recent)
  if (buckets.size > MAX_KEYS) {
    for (const oldest of buckets.keys()) {
      buckets.delete(oldest)
      if (buckets.size <= MAX_KEYS / 2) break
    }
  }
  return allowed
}

export function resetRateLimits() {
  globalState.__fsolutionRateLimits?.clear()
}
