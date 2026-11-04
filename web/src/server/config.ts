import "server-only"
import { randomBytes } from "crypto"
import { resolve } from "path"

const PLACEHOLDER_SECRET = "replace-with"
const PLACEHOLDER_PASSWORD = "change-this"

const globalState = globalThis as unknown as { __fsolutionDevSecret?: string; __fsolutionWarned?: Set<string> }

export function isProduction() {
  return process.env.NODE_ENV === "production"
}

export function warnOnce(key: string, message: string) {
  const warned = (globalState.__fsolutionWarned ??= new Set())
  if (warned.has(key)) return
  warned.add(key)
  console.warn(message)
}

export function serverConfig() {
  // turbopackIgnore: these are runtime data folders, not source files the build should trace.
  const uploadDir = resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.UPLOAD_DIR || "data/uploads")
  return {
    databasePath: resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.DATABASE_PATH || "data/fsolution.db"),
    uploadDir,
    imageDir: resolve(/*turbopackIgnore: true*/ uploadDir, "images"),
    resumeDir: resolve(/*turbopackIgnore: true*/ uploadDir, "resumes"),
    maxUploadBytes: Math.max(1, Number(process.env.MAX_UPLOAD_MB || 8)) * 1024 * 1024,
    sessionMinutes: Math.max(5, Number(process.env.SESSION_MINUTES || process.env.JWT_EXPIRE_MINUTES || 480)),
    adminEmail: (process.env.ADMIN_EMAIL || "").trim().toLowerCase(),
    adminPassword: process.env.ADMIN_PASSWORD || "",
    adminName: process.env.ADMIN_NAME || "Site Administrator",
    cloudinary: {
      cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
      apiKey: process.env.CLOUDINARY_API_KEY || "",
      apiSecret: process.env.CLOUDINARY_API_SECRET || "",
    },
  }
}

export function cloudinaryEnabled() {
  const { cloudinary } = serverConfig()
  return Boolean(cloudinary.cloudName && cloudinary.apiKey && cloudinary.apiSecret)
}

/**
 * Signing key for admin sessions. Production refuses to run without a real
 * secret. Development falls back to a random per-process key, so a forgotten
 * variable never leaves a guessable key in place.
 */
export function sessionSecret(): Uint8Array {
  const value = (process.env.JWT_SECRET || "").trim()
  const weak = !value || value.includes(PLACEHOLDER_SECRET) || value.length < 32
  if (!weak) return new TextEncoder().encode(value)
  if (isProduction()) {
    throw new Error("JWT_SECRET must be set to a random string of at least 32 characters in production.")
  }
  warnOnce("secret", "JWT_SECRET is missing or weak. Using a temporary development key; admin sessions end when the server restarts.")
  globalState.__fsolutionDevSecret ??= randomBytes(32).toString("hex")
  return new TextEncoder().encode(globalState.__fsolutionDevSecret)
}

export function isPlaceholderPassword(password: string) {
  return password.includes(PLACEHOLDER_PASSWORD)
}
