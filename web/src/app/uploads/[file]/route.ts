import { readStoredFile } from "@/server/storage"

// Files written after `next build` are not served from public/, so uploaded images are streamed from here.
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const stored = readStoredFile("image", file)
  if (!stored) return new Response("Not found", { status: 404 })
  return new Response(new Uint8Array(stored.buffer), {
    headers: {
      "Content-Type": stored.mime,
      "Content-Length": String(stored.buffer.length),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  })
}
