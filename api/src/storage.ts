import { createHash, randomUUID } from "crypto"
import { mkdirSync, writeFileSync } from "fs"
import { HttpException } from "@nestjs/common"
import { join } from "path"
import { cloudinaryEnabled, getSettings } from "./config"

const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
}
const PUBLIC_TYPES: Record<string, string> = { ...IMAGE_TYPES, "application/pdf": ".pdf" }

export type UploadFile = { buffer: Buffer; mimetype?: string; size: number }

export function ensureUploadDir() {
  mkdirSync(getSettings().uploadPath, { recursive: true })
}

export async function saveUpload(file: UploadFile | undefined, isPublic: boolean) {
  if (!file?.buffer) throw new HttpException({ detail: "Empty file" }, 400)
  const settings = getSettings()
  const contentType = (file.mimetype || "").split(";")[0].trim().toLowerCase()
  const allowed = isPublic ? PUBLIC_TYPES : IMAGE_TYPES
  const extension = allowed[contentType]
  if (!extension) throw new HttpException({ detail: "Unsupported file type" }, 400)
  if (!file.buffer.length) throw new HttpException({ detail: "Empty file" }, 400)
  if (file.buffer.length > settings.maxUploadMb * 1024 * 1024) {
    throw new HttpException({ detail: `File exceeds ${settings.maxUploadMb} MB` }, 400)
  }
  if (cloudinaryEnabled(settings)) {
    return { url: await uploadCloudinary(file.buffer, contentType), provider: "cloudinary" }
  }
  ensureUploadDir()
  const filename = `${randomUUID().replace(/-/g, "")}${extension}`
  writeFileSync(join(settings.uploadPath, filename), file.buffer)
  return { url: `/uploads/${filename}`, provider: "local" }
}

async function uploadCloudinary(data: Buffer, contentType: string) {
  const settings = getSettings()
  const timestamp = String(Math.floor(Date.now() / 1000))
  const signature = createHash("sha1").update(`timestamp=${timestamp}${settings.cloudinaryApiSecret}`).digest("hex")
  const body = new FormData()
  body.set("api_key", settings.cloudinaryApiKey)
  body.set("timestamp", timestamp)
  body.set("signature", signature)
  body.set("file", new Blob([data], { type: contentType }), "upload")
  let response: Response
  try {
    response = await fetch(`https://api.cloudinary.com/v1_1/${settings.cloudinaryCloudName}/image/upload`, { method: "POST", body })
  } catch {
    throw new HttpException({ detail: "Image storage request failed" }, 502)
  }
  if (!response.ok) throw new HttpException({ detail: "Image storage rejected the upload" }, 502)
  const payload = (await response.json()) as { secure_url?: string }
  if (!payload.secure_url) throw new HttpException({ detail: "Image storage did not return a URL" }, 502)
  return payload.secure_url
}
