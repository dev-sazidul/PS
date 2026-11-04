import "server-only"
import { createHash, randomUUID } from "crypto"
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "fs"
import { join } from "path"
import { cloudinaryEnabled, serverConfig } from "./config"
import { ServiceError } from "./errors"

export type FileKind = { ext: "jpg" | "png" | "gif" | "webp" | "pdf"; mime: string }

const MIME: Record<FileKind["ext"], string> = {
  jpg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
  pdf: "application/pdf",
}

const IMAGE_TYPES = new Set<FileKind["ext"]>(["jpg", "png", "gif", "webp"])
const RESUME_TYPES = new Set<FileKind["ext"]>(["pdf", "jpg", "png", "webp"])
const STORED_NAME = /^[a-f0-9]{32}\.(jpg|png|gif|webp|pdf)$/

function ascii(bytes: Uint8Array, start: number, end: number) {
  return String.fromCharCode(...bytes.subarray(start, end))
}

/** Identifies a file by its leading bytes. The type a browser claims is ignored. */
export function detectFileType(bytes: Uint8Array): FileKind | null {
  const kind = (ext: FileKind["ext"]): FileKind => ({ ext, mime: MIME[ext] })
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return kind("jpg")
  if (bytes.length >= 8 && [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((byte, index) => bytes[index] === byte)) return kind("png")
  if (bytes.length >= 6 && ["GIF87a", "GIF89a"].includes(ascii(bytes, 0, 6))) return kind("gif")
  if (bytes.length >= 12 && ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WEBP") return kind("webp")
  if (bytes.length >= 5 && ascii(bytes, 0, 5) === "%PDF-") return kind("pdf")
  return null
}

function isBlob(value: unknown): value is Blob {
  return typeof value === "object" && value !== null && "arrayBuffer" in value && "size" in value
}

export function hasFile(value: unknown): value is Blob {
  return isBlob(value) && value.size > 0
}

async function readUpload(value: unknown, allowed: Set<FileKind["ext"]>) {
  if (!hasFile(value)) throw new ServiceError(400, "Choose a file to upload")
  const { maxUploadBytes } = serverConfig()
  if (value.size > maxUploadBytes) throw new ServiceError(400, `File exceeds ${Math.round(maxUploadBytes / 1024 / 1024)} MB`)
  const buffer = Buffer.from(await value.arrayBuffer())
  const kind = detectFileType(buffer)
  if (!kind || !allowed.has(kind.ext)) {
    throw new ServiceError(400, allowed.has("pdf") ? "Upload a PDF, PNG, JPEG, or WebP file" : "Upload a PNG, JPEG, GIF, or WebP image")
  }
  return { buffer, kind }
}

function storeLocally(directory: string, buffer: Buffer, kind: FileKind) {
  mkdirSync(directory, { recursive: true })
  const name = `${randomUUID().replace(/-/g, "")}.${kind.ext}`
  writeFileSync(join(/*turbopackIgnore: true*/ directory, name), buffer, { flag: "wx" })
  return name
}

/** Saves a public image and returns its URL. Uses Cloudinary when it is configured. */
export async function saveImage(value: unknown) {
  const { buffer, kind } = await readUpload(value, IMAGE_TYPES)
  if (cloudinaryEnabled()) return uploadCloudinary(buffer, kind.mime)
  return `/uploads/${storeLocally(serverConfig().imageDir, buffer, kind)}`
}

/** Saves a résumé outside the public folder. Only administrators can download it. */
export async function saveResume(value: unknown) {
  const { buffer, kind } = await readUpload(value, RESUME_TYPES)
  return resumeUrl(storeLocally(serverConfig().resumeDir, buffer, kind))
}

export function resumeUrl(name: string) {
  return `/admin/files/${name}`
}

function resumeName(url: string) {
  const name = url.startsWith("/admin/files/") ? url.slice("/admin/files/".length) : ""
  return STORED_NAME.test(name) ? name : null
}

export function removeResume(url: string) {
  const name = resumeName(url)
  if (name) rmSync(join(/*turbopackIgnore: true*/ serverConfig().resumeDir, name), { force: true })
}

export function readStoredFile(kind: "image" | "resume", name: string) {
  if (!STORED_NAME.test(name)) return null
  const config = serverConfig()
  const path = join(/*turbopackIgnore: true*/ kind === "image" ? config.imageDir : config.resumeDir, name)
  if (!existsSync(path)) return null
  const ext = name.slice(name.lastIndexOf(".") + 1) as FileKind["ext"]
  if (kind === "image" && !IMAGE_TYPES.has(ext)) return null
  return { buffer: readFileSync(path), mime: MIME[ext], ext }
}

async function uploadCloudinary(data: Buffer, contentType: string) {
  const { cloudinary } = serverConfig()
  const timestamp = String(Math.floor(Date.now() / 1000))
  const signature = createHash("sha1").update(`timestamp=${timestamp}${cloudinary.apiSecret}`).digest("hex")
  const body = new FormData()
  body.set("api_key", cloudinary.apiKey)
  body.set("timestamp", timestamp)
  body.set("signature", signature)
  body.set("file", new Blob([new Uint8Array(data)], { type: contentType }), "upload")
  let response: Response
  try {
    response = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudinary.cloudName)}/image/upload`, { method: "POST", body })
  } catch {
    throw new ServiceError(502, "Image storage request failed")
  }
  if (!response.ok) throw new ServiceError(502, "Image storage rejected the upload")
  const payload = (await response.json()) as { secure_url?: string }
  if (!payload.secure_url) throw new ServiceError(502, "Image storage did not return a URL")
  return payload.secure_url
}
