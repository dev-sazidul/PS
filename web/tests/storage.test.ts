import assert from "node:assert/strict"
import { test } from "node:test"
import { ServiceError } from "../src/server/errors"
import { allow } from "../src/server/rate-limit"
import { detectFileType, readStoredFile, removeResume, saveImage, saveResume } from "../src/server/storage"
import { useTempData } from "./helpers"

useTempData()

const PNG = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0])
const JPEG = Uint8Array.from([0xff, 0xd8, 0xff, 0xe0, 0, 0])
const PDF = new TextEncoder().encode("%PDF-1.7\n%test")
const WEBP = new TextEncoder().encode("RIFF\0\0\0\0WEBPVP8 ")
const GIF = new TextEncoder().encode("GIF89a....")
const HTML = new TextEncoder().encode("<html><script>alert(1)</script></html>")

function rejectsWith(status: number) {
  return (error: unknown) => error instanceof ServiceError && error.status === status
}

test("file types come from the bytes, not the claimed type", () => {
  assert.equal(detectFileType(PNG)?.ext, "png")
  assert.equal(detectFileType(JPEG)?.ext, "jpg")
  assert.equal(detectFileType(PDF)?.ext, "pdf")
  assert.equal(detectFileType(WEBP)?.ext, "webp")
  assert.equal(detectFileType(GIF)?.ext, "gif")
  assert.equal(detectFileType(HTML), null)
  assert.equal(detectFileType(new Uint8Array()), null)
})

test("HTML labeled as an image is refused", async () => {
  await assert.rejects(saveImage(new Blob([HTML], { type: "image/png" })), rejectsWith(400))
})

test("images are stored and served back by name", async () => {
  const url = await saveImage(new Blob([PNG], { type: "text/plain" }))
  assert.match(url, /^\/uploads\/[a-f0-9]{32}\.png$/)
  const stored = readStoredFile("image", url.slice("/uploads/".length))
  assert.equal(stored?.mime, "image/png")
  assert.deepEqual(new Uint8Array(stored!.buffer), PNG)
})

test("a PDF is accepted as a résumé but not as an image", async () => {
  await assert.rejects(saveImage(new Blob([PDF])), rejectsWith(400))
  const url = await saveResume(new Blob([PDF]))
  assert.match(url, /^\/admin\/files\/[a-f0-9]{32}\.pdf$/)
  const name = url.slice("/admin/files/".length)
  assert.ok(readStoredFile("resume", name))
  assert.equal(readStoredFile("image", name), null, "résumés are not reachable through the public image route")
  removeResume(url)
  assert.equal(readStoredFile("resume", name), null)
})

test("stored file names are strictly checked", () => {
  for (const name of ["../test.db", "..%2Ftest.db", "x.png", "ABCDEF0123456789ABCDEF0123456789.png", "0123456789abcdef0123456789abcdef.html"]) {
    assert.equal(readStoredFile("image", name), null, name)
  }
})

test("empty and oversized uploads are refused", async () => {
  await assert.rejects(saveImage(new Blob([])), rejectsWith(400))
  process.env.MAX_UPLOAD_MB = "1"
  try {
    const big = new Uint8Array(1024 * 1024 + 1)
    big.set(PNG)
    await assert.rejects(saveImage(new Blob([big])), rejectsWith(400))
  } finally {
    delete process.env.MAX_UPLOAD_MB
  }
})

test("the rate limiter blocks after the limit and recovers after the window", () => {
  const start = 1_000_000
  for (let index = 0; index < 3; index += 1) assert.equal(allow("test:ip", 3, 1000, start + index), true)
  assert.equal(allow("test:ip", 3, 1000, start + 10), false)
  assert.equal(allow("test:other-ip", 3, 1000, start + 10), true, "limits are per key")
  assert.equal(allow("test:ip", 3, 1000, start + 1500), true)
})
