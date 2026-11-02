import { existsSync } from "fs"
import { resolve } from "path"
import { config as loadEnv } from "dotenv"

for (const file of [resolve(process.cwd(), ".env"), resolve(__dirname, "../.env")]) {
  if (existsSync(file)) {
    loadEnv({ path: file })
    break
  }
}

export type Settings = {
  port: number
  mongodbUri: string
  mongodbDb: string
  jwtSecret: string
  jwtExpireMinutes: number
  adminEmail: string
  adminPassword: string
  adminName: string
  corsOrigins: string[]
  siteUrl: string
  uploadDir: string
  uploadPath: string
  maxUploadMb: number
  cloudinaryCloudName: string
  cloudinaryApiKey: string
  cloudinaryApiSecret: string
}

export function getSettings(): Settings {
  const uploadDir = process.env.UPLOAD_DIR || "uploads"
  const uploadPath = resolve(process.cwd(), uploadDir)
  return {
    port: Number(process.env.PORT || 8000),
    mongodbUri: process.env.MONGODB_URI || "mongodb://localhost:27017",
    mongodbDb: process.env.MONGODB_DB || "fsolution",
    jwtSecret: process.env.JWT_SECRET || "replace-with-a-long-random-string",
    jwtExpireMinutes: Number(process.env.JWT_EXPIRE_MINUTES || 480),
    adminEmail: process.env.ADMIN_EMAIL || "",
    adminPassword: process.env.ADMIN_PASSWORD || "",
    adminName: process.env.ADMIN_NAME || "Site Administrator",
    corsOrigins: (process.env.CORS_ORIGINS || "http://localhost:3000")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    siteUrl: process.env.SITE_URL || "http://localhost:3000",
    uploadDir,
    uploadPath,
    maxUploadMb: Number(process.env.MAX_UPLOAD_MB || 8),
    cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
    cloudinaryApiKey: process.env.CLOUDINARY_API_KEY || "",
    cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET || "",
  }
}

export function cloudinaryEnabled(settings = getSettings()) {
  return Boolean(settings.cloudinaryCloudName && settings.cloudinaryApiKey && settings.cloudinaryApiSecret)
}
