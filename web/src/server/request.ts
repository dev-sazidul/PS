import "server-only"
import { headers } from "next/headers"
import { ServiceError } from "./errors"
import { allow } from "./rate-limit"

/**
 * Caller address for rate limiting. X-Forwarded-For is only trustworthy behind a
 * reverse proxy that sets it, which is how this app is meant to be deployed.
 */
export async function clientAddress() {
  const list = await headers()
  return list.get("x-forwarded-for")?.split(",")[0]?.trim() || list.get("x-real-ip")?.trim() || "unknown"
}

export async function enforceRateLimit(scope: string, limit: number, windowMinutes: number, message = "Too many attempts. Please wait a few minutes and try again.") {
  const key = `${scope}:${await clientAddress()}`
  if (!allow(key, limit, windowMinutes * 60 * 1000)) throw new ServiceError(429, message)
}
